// 車窓ガイド「みんなの写真」の保存先（Google Apps Script）。
// inotoolsapps のアカウントで作り、setup を1回実行してから「ウェブアプリ（自分として実行・全員がアクセス可）」で公開する。
const MAX_PER_DAY = 100;          // 1日の投稿上限（いたずら対策）
const MAX_B64 = 900 * 1024;       // 写真1枚の上限（base64の文字数）
const HEAD = ['id','time','line','lat','lon','km','side','name','comment','file','found','hidden','token'];

function setup() {
  const p = PropertiesService.getScriptProperties();
  if (!p.getProperty('SHEET')) p.setProperty('SHEET', SpreadsheetApp.create('車窓ガイド 投稿一覧').getId());
  if (!p.getProperty('FOLDER')) p.setProperty('FOLDER', DriveApp.createFolder('車窓ガイド 投稿写真').getId());
  const s = sheet();
  if (!s.getLastRow()) s.appendRow(HEAD);
}
function prop(k) { return PropertiesService.getScriptProperties().getProperty(k); }
function sheet() { return SpreadsheetApp.openById(prop('SHEET')).getSheets()[0]; }
function out(o) { return ContentService.createTextOutput(JSON.stringify(o)).setMimeType(ContentService.MimeType.JSON); }

function doGet(e) {
  const line = e.parameter.line === 'nippo' ? 'nippo' : 'shin';
  const posts = sheet().getDataRange().getValues().slice(1)
    .filter(function (r) { return r[2] === line && !r[11]; })
    .slice(-300)
    .map(function (r) {
      return { id: r[0], time: r[1], lat: r[3], lon: r[4], km: r[5], side: r[6], name: r[7], comment: r[8], file: r[9], found: r[10] };
    });
  return out({ ok: true, posts: posts });
}

// 表の式として解釈されないようにする
function text(v, n) { const t = String(v || '').slice(0, n); return /^[=+\-@]/.test(t) ? "'" + t : t; }

function doPost(e) {
  let d;
  try { d = JSON.parse(e.postData.contents); } catch (x) { return out({ ok: false, error: 'bad' }); }
  const lock = LockService.getScriptLock();
  lock.waitLock(20000);
  try {
    const s = sheet();
    if (d.action === 'post') {
      const lat = Number(d.lat), lon = Number(d.lon), km = Number(d.km);
      if (typeof d.img !== 'string' || d.img.length > MAX_B64 || d.img.indexOf('/9j/') !== 0) return out({ ok: false, error: 'image' });
      if (!(lat > 32 && lat < 37 && lon > 129 && lon < 138 && km >= 0)) return out({ ok: false, error: 'place' });
      const day = Utilities.formatDate(new Date(), 'Asia/Tokyo', 'yyyyMMdd');
      const count = Number(prop('N' + day) || 0);
      if (count >= MAX_PER_DAY) return out({ ok: false, error: 'limit' });
      const id = Utilities.getUuid();
      const file = DriveApp.getFolderById(prop('FOLDER'))
        .createFile(Utilities.newBlob(Utilities.base64Decode(d.img), 'image/jpeg', id + '.jpg'));
      file.setSharing(DriveApp.Access.ANYONE_WITH_LINK, DriveApp.Permission.VIEW);
      s.appendRow([id, new Date().toISOString(), d.line === 'nippo' ? 'nippo' : 'shin', lat, lon, km,
        d.side === 'R' ? 'R' : 'L', text(d.name, 20), text(d.comment, 80), file.getId(), 0, '', text(d.token, 40)]);
      PropertiesService.getScriptProperties().setProperty('N' + day, String(count + 1));
      return out({ ok: true, id: id });
    }
    const rows = s.getDataRange().getValues();
    const i = rows.findIndex(function (r, n) { return n > 0 && r[0] === d.id; });
    if (i < 0) return out({ ok: false, error: 'none' });
    if (d.action === 'found') s.getRange(i + 1, 11).setValue(Number(rows[i][10]) + 1);
    else if (d.action === 'report') s.getRange(i + 1, 12).setValue('通報');   // すぐ非表示。戻すには表のこの欄を消す
    else if (d.action === 'delete' && d.token && rows[i][12] === d.token) {
      s.getRange(i + 1, 12).setValue('本人が削除');
      DriveApp.getFileById(rows[i][9]).setTrashed(true);
    } else return out({ ok: false, error: 'bad' });
    return out({ ok: true });
  } finally { lock.releaseLock(); }
}
