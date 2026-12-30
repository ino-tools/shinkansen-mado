const VER="2026.12.30.4";
const $=id=>document.getElementById(id);
const K=Math.cos(34.6*Math.PI/180)*111.32, xy=p=>[p[1]*K,p[0]*111.32];
const R=ROUTE.map(xy), cum=[0];
for(let i=1;i<R.length;i++)cum[i]=cum[i-1]+Math.hypot(R[i][0]-R[i-1][0],R[i][1]-R[i-1][1]);
const END=cum[cum.length-1];
function project(p){const q=xy(p);let best={off:1e9,km:0};for(let i=1;i<R.length;i++){const a=R[i-1],b=R[i],dx=b[0]-a[0],dy=b[1]-a[1];let t=((q[0]-a[0])*dx+(q[1]-a[1])*dy)/(dx*dx+dy*dy);t=Math.max(0,Math.min(1,t));const off=Math.hypot(q[0]-a[0]-t*dx,q[1]-a[1]-t*dy);if(off<best.off)best={off,km:cum[i-1]+t*(cum[i]-cum[i-1])}}return best}
SPOTS.forEach(s=>{s.km=project(s.p).km;s.end=s.e?project(s.e).km:s.km+1.5});SPOTS.sort((a,b)=>a.km-b.km);
const ST=STATIONS.map(s=>({name:s[0],food:s[3],km:project([s[1],s[2]]).km}));
const SIDE={E:"右側（E席）",A:"左側（A席）",T:"トンネル小話","":"豆知識"};
const esc=s=>s.replace(/&/g,"&amp;").replace(/</g,"&lt;");
const body=s=>`<span class="tag">${SIDE[s.s]}</span><div class="big">${esc(s.t)}</div><div>${esc(s.b)}</div>${s.n?`<div class="note">${esc(s.n)}</div>`:""}${s.u?`<div class="m"><a href="${s.u}" target="_blank" rel="noopener">出典</a></div>`:""}`;
let voice=false,spoken=new Set(),shown="";
function say(t){if(!voice||!window.speechSynthesis)return;const u=new SpeechSynthesisUtterance(t);u.lang="ja-JP";speechSynthesis.cancel();speechSynthesis.speak(u)}
let car="",ii=0,manual=false,inT=false,itimer;
const items=()=>INSIDE.filter(x=>!x.c||x.c===car);
const inBody=x=>`${x.c?`<span class="tag">N700${x.c}</span>`:""}<div class="big">${esc(x.t)}</div><div>${esc(x.b)}</div><div class="m"><a href="${x.u}" target="_blank" rel="noopener">出典</a></div>`;
function showInside(){const on=manual||inT,box=$("inside");if(!on){box.hidden=true;clearInterval(itimer);itimer=null;return}
 const l=items();box.hidden=false;box.innerHTML=`<div class="m">車内を見渡してみよう（${ii%l.length+1}/${l.length}）</div>${inBody(l[ii%l.length])}<div class="row"><button onclick="ii++;showInside()">次の小ネタ</button></div>`;
 if(!itimer)itimer=setInterval(()=>{ii++;showInside()},30000)}
$("dark").onclick=()=>{manual=!manual;$("dark").classList.toggle("on",manual);$("dark").textContent=manual?"明るくなった（閉じる）":"暗くなった（車内を見る）";showInside()};
$("car").onchange=e=>{car=e.target.value;ii=0;showInside()};
$("inlist").innerHTML=INSIDE.map(x=>`<div class="card">${inBody(x)}</div>`).join("");
const KIND={"名古屋城とビールのタンク":"tank","清洲城":"castle","彦根城":"castle","明石城の櫓":"castle","姫路城":"castle","福山城":"castle","城跡の上の駅・三原":"castle","伊吹山":"mount","山の中のトトロ岩":"mount","東寺の五重塔":"pagoda","周南コンビナート":"tank","福岡空港の飛行機":"plane"};
// 車窓のイラスト
function scene(k){const night=k==="tunnel";let g=`<rect width="360" height="170" fill="${night?"#070a18":"url(#sky)"}"/>`;
 if(night){for(let x=20;x<360;x+=95)g+=`<rect x="${x}" y="46" width="42" height="7" rx="3.5" fill="#ffc94d" opacity=".9"/><rect x="${x-34}" y="47" width="34" height="5" fill="#ffc94d" opacity=".18"/>`;
  g+='<path d="M0 135H360M0 150H360" stroke="#ffffff22" stroke-width="2"/>'}
 else{g+='<circle cx="295" cy="42" r="17" fill="#ffe3a1"/><path d="M0 128Q70 92 140 118T290 108T360 116V170H0Z" fill="#2c4a86"/>';
  const art={mount:'<path d="M70 140L180 45l110 95Z" fill="#48639f"/><path d="M155 67l25-22 25 22-12-4-12 9-12-9Z" fill="#f5f7fc"/>',
  castle:'<path d="M135 135h90l-8-24h-74Z" fill="#8d99b8"/><path d="M150 111h60V92h-60Z M162 82h36V68h-36Z" fill="#f5f7fc"/><path d="M135 94l45-14 45 14Z M150 70l30-18 30 18Z" fill="#33406b"/>',
  pagoda:[0,1,2,3,4].map(i=>`<path d="M${150+i*4} ${126-i*18}h${60-i*8}l-9-9h${-(42-i*8)}Z" fill="#101a3a"/><rect x="${166+i*2}" y="${126-i*18}" width="${28-i*4}" height="10" fill="#101a3a"/>`).join("")+'<path d="M180 45V22" stroke="#101a3a" stroke-width="3"/>',
  tank:[95,150,205].map(x=>`<rect x="${x}" y="72" width="42" height="68" rx="8" fill="#e6a93a"/><rect x="${x}" y="68" width="42" height="18" rx="9" fill="#f5f7fc"/>`).join(""),
  plane:'<path d="M100 72l92-6 34-34h13l-18 34 36-2 13-17h9l-7 27-45 6-5 30h-13l-12-29-78-2q-30-5-19-7Z" fill="#f5f7fc"/>'};
  g+=art[k]||'<path d="M120 140V98h22v42Zm30 0V80h28v60Zm36 0v-30h24v30Zm30 0V92h20v48Z" fill="#8d99b8"/>';
  g+='<path d="M0 140Q120 128 220 142T360 138V170H0Z" fill="#1c2f5e"/><path d="M0 158H360" stroke="#dfe5f2" stroke-width="3"/>'}
 return `<svg viewBox="0 0 360 170"><defs><linearGradient id="sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#4f7fd6"/><stop offset="1" stop-color="#cfe0ff"/></linearGradient></defs>${g}<path d="M40 0H95L35 170H0V120Z" fill="#fff" opacity=".07"/></svg>`}
function view(s){$("win").innerHTML=scene(!s?"town":s.s==="T"?"tunnel":KIND[s.t]||"town");$("sA").className=s&&s.s==="A"?"lit":"";$("sE").className=s&&s.s==="E"?"lit":""}
view();
function render(km,speed,note){
 $("dot").style.left=$("done").style.width=Math.min(100,km/END*100)+"%";
 const v=speed>60?speed:250;
 const cur=[...SPOTS].reverse().find(s=>km>=s.km-0.8&&km<=s.end);
 const up=SPOTS.find(s=>s.km-0.8>km);
 const st=ST.find(s=>s.km>km+0.3);
 $("status").textContent=`${note}　${Math.round(speed)}km/h　${st?`次は${st.name} 約${Math.round(st.km-km)}km`:"まもなく終点"}`;
 const t=!!(cur&&cur.s==="T");if(t!==inT){inT=t;showInside()}
 const key=cur?cur.t:"-"+(st&&st.name);
 if(key!==shown){shown=key;view(cur);$("now").className="card"+(cur&&cur.s==="T"?" tun":"");
  $("now").innerHTML=cur?body(cur):`<span class="m">次の見どころまで少しお待ちください</span>${st&&st.food?`<div class="note">次の${st.name}の名物：${st.food}</div>`:""}`}
 $("next").hidden=!up;
 if(up){const sec=(up.km-km)/v*3600;$("next").innerHTML=`<div class="m">次は ${sec<90?"まもなく":"約"+Math.round(sec/60)+"分後"}・${SIDE[up.s]}</div><b>${esc(up.t)}</b>`;
  if(sec<75&&!spoken.has(up.t)){spoken.add(up.t);say(`まもなく、${up.s==="E"?"右側に":up.s==="A"?"左側に":""}${up.t}。${up.b}`);navigator.vibrate&&navigator.vibrate(200)}}
}
let mode="",timer,watch,dkm=0,playing=true,fix=null,lock;
const STOPS=["京都","新大阪","新神戸","岡山","広島","小倉","博多"];
function clearView(){shown="";inT=false;showInside();view();$("now").className="card";$("now").innerHTML='<span class="m">ここに今の見どころが出ます</span>';$("next").hidden=true}
function stop(){clearInterval(timer);if(watch!=null)navigator.geolocation.clearWatch(watch);watch=null;fix=null;spoken.clear();clearView();$("gps").classList.remove("on");$("demo").classList.remove("on");$("demoBox").hidden=true}
async function awake(){try{lock=await navigator.wakeLock.request("screen")}catch(e){}}
$("demo").onclick=()=>{stop();mode="demo";$("demo").classList.add("on");$("demoBox").hidden=false;dkm=0;playing=true;$("play").textContent="⏸ 一時停止";
 timer=setInterval(()=>{if(playing){dkm=Math.min(END,dkm+270/3600*10*0.5);$("pos").value=dkm/END*1000}render(dkm,270,"体験中（10倍速）")},500)};
$("pos").oninput=e=>{dkm=e.target.value/1000*END;spoken.clear();render(dkm,270,"体験中")};
$("play").onclick=()=>{playing=!playing;$("play").textContent=playing?"⏸ 一時停止":"▶ 再開"};
$("gps").onclick=()=>{stop();mode="gps";$("gps").classList.add("on");awake();
 if(!navigator.geolocation){$("status").textContent="この端末では位置情報が使えません";return}
 $("status").textContent="位置を取得中…";
 watch=navigator.geolocation.watchPosition(p=>{if(p.coords.accuracy>2000)return;const r=project([p.coords.latitude,p.coords.longitude]);
  if(r.off>5){fix=null;clearView();$("status").textContent=`路線から約${Math.round(r.off)}km離れています（体験モードをお試しください）`;return}
  const now=Date.now();let v=p.coords.speed!=null?p.coords.speed*3.6:(fix?(r.km-fix.km)/((now-fix.t)/3600000):0);
  fix={km:r.km,t:now,v:Math.max(0,Math.min(320,v))}},
  e=>{$("status").textContent=e.code===1?"位置情報が許可されていません。端末の設定で許可してください":"GPSを受信できません"},{enableHighAccuracy:true,maximumAge:1000});
 timer=setInterval(()=>{if(!fix)return;const age=(Date.now()-fix.t)/1000;
  // トンネル中は直前の速度で推定（のぞみの停車駅より先へは進めない。通過駅では止めない）
  let km=fix.km,note="GPS受信中";if(age>5){const lim=(ST.find(s=>STOPS.includes(s.name)&&s.km>fix.km+0.5)||{km:END}).km;km=Math.min(lim,fix.km+fix.v*Math.min(age,600)/3600);note="位置を推定中"}
  render(km,fix.v,note)},1000)};
$("voice").onclick=()=>{voice=!voice;$("voice").textContent=voice?"読み上げ ON":"読み上げ OFF";$("voice").classList.toggle("on",voice);say("読み上げを始めます")};
$("list").innerHTML=SPOTS.map(s=>`<div class="card${s.s==="T"?" tun":""}">${body(s)}</div>`).join("");
document.addEventListener("visibilitychange",()=>{if(!document.hidden&&mode==="gps")awake()});
$("ver").textContent="使用中ver "+VER;
const FILES=["./","index.html","data.js","app.js","manifest.json","icon.png"];
let latest=VER;
async function check(byHand){try{
  const r=await fetch("version.json?"+Date.now(),{cache:"no-store"});if(!r.ok)throw 0;latest=(await r.json()).version;
  const isNew=latest!==VER;$("newver").hidden=!isNew;
  if(isNew)$("newtext").textContent=`最新ver ${latest} があります（使用中ver ${VER}）`;
  $("ver").textContent=`使用中ver ${VER}`+(byHand?`（最新ver ${latest}）`:"");
 }catch(e){if(byHand)$("ver").textContent=`使用中ver ${VER}（確認できません。電波の良い所で試してください）`}}
async function update(){const btn=$("doupd");btn.disabled=true;btn.textContent="更新中…";
 try{ // 全部取り直せたときだけ保存分を差し替える（圏外で壊れないように）
  const got=await Promise.all(FILES.map(async f=>{const r=await fetch(f+"?u="+latest,{cache:"reload"});if(!r.ok)throw 0;return [f,r]}));
  if(window.caches){const c=await caches.open("mado-app");
   // スクリプトは版つきの新しいURLにする（ブラウザ内の古い控えを使わせない）
   for(const [f,r] of got){if(f.endsWith(".js"))await c.put(f+"?u="+latest,r);else if(f==="./"||f==="index.html"){const h=(await r.text()).replace(/src="(data|app)\.js[^"]*"/g,`src="$1.js?u=${latest}"`);await c.put(f,new Response(h,{headers:{"Content-Type":"text/html; charset=utf-8"}}))}else await c.put(f,r)}}
  // 保存の仕組みが使えないブラウザでも切り替わるよう、元のURLも取り直す
  await Promise.all(FILES.map(f=>fetch(f,{cache:"reload"}).catch(()=>{})));
  location.reload()
 }catch(e){btn.disabled=false;btn.textContent="更新する";$("newtext").textContent="更新できませんでした。電波の良い所でもう一度試してください"}}
$("upd").onclick=()=>check(true);$("doupd").onclick=update;
check(false);document.addEventListener("visibilitychange",()=>{if(!document.hidden)check(false)});
if("serviceWorker"in navigator&&window.isSecureContext)navigator.serviceWorker.register("sw.js").catch(()=>{});
