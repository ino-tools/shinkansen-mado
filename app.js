const VER="2027.01.02.30";
const $=id=>document.getElementById(id);
const K=Math.cos(34.6*Math.PI/180)*111.32, xy=p=>[p[1]*K,p[0]*111.32];
const R=ROUTE.map(xy), cum=[0];
for(let i=1;i<R.length;i++)cum[i]=cum[i-1]+Math.hypot(R[i][0]-R[i-1][0],R[i][1]-R[i-1][1]);
const END=cum[cum.length-1];
function project(p){const q=xy(p);let best={off:1e9,km:0};for(let i=1;i<R.length;i++){const a=R[i-1],b=R[i],dx=b[0]-a[0],dy=b[1]-a[1];let t=((q[0]-a[0])*dx+(q[1]-a[1])*dy)/(dx*dx+dy*dy);t=Math.max(0,Math.min(1,t));const off=Math.hypot(q[0]-a[0]-t*dx,q[1]-a[1]-t*dy);if(off<best.off)best={off,km:cum[i-1]+t*(cum[i]-cum[i-1])}}return best}
// 上りは、見える区間の入口と出口が下りと逆になる
SPOTS.forEach(s=>{const a=project(s.p).km,b=s.e?project(s.e).km:null;if(UP){s.km=b!=null?b:Math.max(0,a-1.5);s.end=a;if(s.e)s.o=s.o||s.e}else{s.km=a;s.end=b!=null?b:a+1.5}});SPOTS.sort((a,b)=>a.km-b.km);
const ST=STATIONS.map(s=>({name:s[0],food:s[3],km:project([s[1],s[2]]).km}));
// A席・E席の側は同じで、進む向きによって左右が入れ替わる
const LR=UP?{A:"右",E:"左"}:{A:"左",E:"右"};
const SIDE=LINE==="nippo"?{E:"右の窓",A:"左の窓","":"豆知識"}:{E:LR.E+"側（E席）",A:LR.A+"側（A席）",T:"トンネル小話","":"ご当地の豆知識"};
const esc=s=>s.replace(/&/g,"&amp;").replace(/</g,"&lt;");
const credit=p=>`撮影：${p[4]}　<a href="${p[1]}" target="_blank" rel="noopener">${esc(p[2])} / ${p[3]}</a>`;
const photo=s=>{const p=PHOTOS[s.t];return p?`<figure><img src="${p[0]}" crossorigin="anonymous" loading="lazy" alt="${esc(s.t)}の写真" onerror="this.parentNode.hidden=true"><figcaption><b>どう見える？</b> ${esc(p[5])}<span>${credit(p)}</span></figcaption></figure>`:""};
const body=s=>`<span class="tag">${SIDE[s.s]}</span><div class="big">${esc(s.t)}</div><div>${esc(s.b)}</div>${s.n?`<div class="note">${esc(s.n)}</div>`:""}${s.u?`<div class="m"><a href="${s.u}" target="_blank" rel="noopener">出典</a></div>`:""}`;
let voice=false,spoken=new Set(),shown="";
function say(t){if(!voice||!window.speechSynthesis)return;const u=new SpeechSynthesisUtterance(t);u.lang="ja-JP";speechSynthesis.cancel();speechSynthesis.speak(u)}
let car="",ii=0,manual=false,auto="",closed=false,lastDark=0,itimer;
// 暗くなる場面を自動で判断（画面の明るさはWebアプリから読めないので、位置と時刻から）
function setDark(why){if(LINE==="nippo")return;const now=Date.now();if(why)lastDark=now;else if(auto&&now-lastDark<10000)return; // 短い切れ目では閉じない
 if(!why)closed=false;if(why!==auto){auto=why;showInside()}}
// 太陽の高さ（度）。マイナス4度より下なら窓の外は暗い
function sunAlt(d,lat,lon){const r=Math.PI/180,n=d/86400000-10957.5,L=(280.46+.9856474*n)%360,g=(357.528+.9856003*n)*r,l=(L+1.915*Math.sin(g)+.02*Math.sin(2*g))*r,e=23.439*r,dec=Math.asin(Math.sin(e)*Math.sin(l)),ra=Math.atan2(Math.cos(e)*Math.sin(l),Math.cos(l)),h=((18.697374558+24.06570982441908*n)*15+lon)*r-ra;return Math.asin(Math.sin(lat*r)*Math.sin(dec)+Math.cos(lat*r)*Math.cos(dec)*Math.cos(h))/r}
const items=()=>INSIDE.filter(x=>!x.c||x.c===car);
const inBody=x=>`${x.c?`<span class="tag">N700${x.c}</span>`:""}<div class="big">${esc(x.t)}</div><div>${esc(x.b)}</div><div class="m"><a href="${x.u}" target="_blank" rel="noopener">出典</a></div>`;
function showInside(){const on=manual||(!!auto&&!closed),box=$("inside");
 $("dark").classList.toggle("on",on);$("dark").textContent=on?"車内の小ネタを閉じる":"暗くなった（車内を見る）";if(!on){box.hidden=true;clearInterval(itimer);itimer=null;return}
 const l=items();box.hidden=false;box.innerHTML=`<div class="m">${auto?auto+"　":""}車内を見渡してみよう（${ii%l.length+1}/${l.length}）</div>${inBody(l[ii%l.length])}<div class="row"><button onclick="ii++;showInside()">次の小ネタ</button><button onclick="closeInside()">閉じる</button></div>`;
 if(!itimer)itimer=setInterval(()=>{ii++;showInside()},30000)}
function closeInside(){manual=false;closed=true;showInside()}
$("dark").onclick=()=>{if($("inside").hidden){manual=true;closed=false;showInside()}else closeInside()};
$("car").onchange=e=>{car=e.target.value;ii=0;showInside()};
$("inlist").innerHTML=INSIDE.map(x=>`<div class="card">${inBody(x)}</div>`).join("");
const KIND={"名古屋城とビールのタンク":"tank","清洲城":"castle","彦根城":"castle","明石城の櫓":"castle","姫路城":"castle","福山城":"castle","城跡の上の駅・三原":"castle","伊吹山":"mount","山の中のトトロ岩":"mount","東寺の五重塔":"pagoda","周南コンビナート":"factory","マツダスタジアム":"stadium","阪急が先に走った新幹線の線路":"train","鳥飼車両基地":"train","福岡空港の飛行機":"plane"};
// 車窓のイラスト
const roof=(cx,y,w,c)=>`<path d="M${cx-w/2-12} ${y+3}Q${cx-w/2+4} ${y-2} ${cx-w/2+14} ${y-15}H${cx+w/2-14}Q${cx+w/2-4} ${y-2} ${cx+w/2+12} ${y+3}Z" fill="${c}"/>`;
function scene(k){
 const night=k==="factory";
 let g=`<defs><linearGradient id="sky" x1="0" y1="0" x2="0" y2="1">${night?'<stop offset="0" stop-color="#0b1233"/><stop offset="1" stop-color="#5b4a86"/>':'<stop offset="0" stop-color="#173a82"/><stop offset=".55" stop-color="#6c93d8"/><stop offset="1" stop-color="#f6dcc4"/>'}</linearGradient></defs>`;
 if(k==="tunnel"){g+='<rect width="360" height="460" fill="#04060f"/>';
  for(let i=1;i<6;i++){const s=i*i*13+20;g+=`<path d="M${180-s} ${250+s*.6}V${250}A${s} ${s} 0 0 1 ${180+s} 250V${250+s*.6}" fill="none" stroke="#8fb0ff" stroke-opacity="${.08+i*.04}" stroke-width="2"/>`}
  g+='<path class="run" d="M0 170H360M0 190H360" stroke="#f5c518" stroke-width="5" stroke-dasharray="40 80"/>'}
 else{
  g+=`<rect width="360" height="460" fill="url(#sky)"/><g transform="translate(0 -44)"><circle cx="92" cy="176" r="34" fill="${night?"#e9e6ff":"#fff3d6"}"/>
  <path d="M0 278L60 236L112 262L190 214L262 266L318 240L360 258V330H0Z" fill="#7f96c9" opacity=".65"/>
  <path d="M0 296Q60 262 128 288T262 280T360 290V340H0Z" fill="#3d5a9a"/>`;
  const art={
  mount:'<path d="M40 326L158 176Q180 156 202 176L330 326Z" fill="#2b4580"/><path d="M129 213L158 176Q180 156 202 176L233 214L214 207L200 223L181 205L163 224L148 208Z" fill="#fff"/>',
  castle:`<path d="M106 326L126 290H234L254 326Z" fill="#6d7694"/><path d="M118 310H242M140 290L132 326M180 290V326M220 290L228 326" stroke="#0d1b3d55"/><rect x="132" y="262" width="96" height="28" fill="#fff"/>${roof(180,262,100,"#33415f")}<rect x="146" y="226" width="68" height="24" fill="#fff"/>${roof(180,226,72,"#33415f")}<rect x="160" y="194" width="40" height="20" fill="#fff"/>${roof(180,194,44,"#33415f")}<path d="M166 180q-4-10 4-12M194 180q4-10-4-12" stroke="#f5c518" stroke-width="3" fill="none"/>`+[145,165,188,208].map(x=>`<rect x="${x}" y="270" width="7" height="10" fill="#33415f"/>`).join(""),
  pagoda:[0,1,2,3,4].map(i=>`<rect x="${164+i*2}" y="${298-i*30}" width="${32-i*4}" height="22" fill="#0d1b3d"/>${roof(180,300-i*30,66-i*8,"#0d1b3d")}`).join("")+'<rect x="156" y="300" width="48" height="28" fill="#0d1b3d"/><path d="M180 165V124M174 134H186M174 143H186M174 152H186" stroke="#0d1b3d" stroke-width="3"/>',
  tank:[88,151,214].map(x=>`<rect x="${x}" y="222" width="54" height="104" rx="6" fill="#e9a92b"/><rect x="${x+38}" y="232" width="10" height="94" fill="#00000018"/><path d="M${x-3} 236v-12q2-14 16-10q6-14 20-7q18-8 23 9q6 8 1 20q-7 8-14 0q-6 9-14 1q-7 8-14 0q-10 9-18-1Z" fill="#fff"/>`).join(""),
  plane:'<g transform="translate(40 150) rotate(-7)"><path d="M10 62Q4 46 40 44H238q34 4 40 18q-10 14-42 14H44Q16 74 10 62Z" fill="#fff"/><path d="M34 46L14 4H38L74 46ZM120 66L96 130H122L176 66Z" fill="#dfe6f5"/>'+[...Array(11)].map((_,i)=>`<circle cx="${92+i*13}" cy="58" r="3" fill="#173a82"/>`).join("")+'</g>',
  factory:[70,112,240,272].map((x,i)=>`<rect x="${x}" y="${196+i%2*30}" width="14" height="${130-i%2*30}" fill="#0d1433"/><circle cx="${x+7}" cy="${190+i%2*30}" r="4" fill="#ff8a5c"/>`).join("")+'<rect x="60" y="272" width="240" height="56" fill="#0d1433"/><circle cx="150" cy="272" r="30" fill="#0d1433"/><circle cx="210" cy="272" r="24" fill="#0d1433"/>'+[...Array(30)].map((_,i)=>`<rect x="${68+i%15*15}" y="${286+(i>14)*18}" width="4" height="4" fill="#ffd66b"/>`).join(""),
  stadium:'<path d="M76 326L92 262Q180 232 268 262L284 326Z" fill="#c8334a"/><path d="M92 262Q180 290 268 262Q180 232 92 262Z" fill="#4f9a5b"/>'+[86,274].map(x=>`<path d="M${x} 270V190" stroke="#0d1b3d" stroke-width="4"/><rect x="${x-18}" y="176" width="36" height="18" rx="3" fill="#fff"/>`).join(""),
  train:'<path d="M20 306V276Q20 266 30 266H262Q316 268 344 306Z" fill="#fff"/><path d="M20 294H328" stroke="#173a82" stroke-width="6"/>'+[...Array(9)].map((_,i)=>`<rect x="${38+i*26}" y="274" width="16" height="10" rx="2" fill="#0d1b3d"/>`).join("")};
  g+=art[k]||[[70,40,60],[116,30,96],[152,46,44],[206,28,78],[240,54,52]].map(([x,w,hh])=>`<rect x="${x}" y="${326-hh}" width="${w}" height="${hh}" fill="#2b4580"/>`).join("");
  g+=`<path d="M0 322Q90 310 190 324T360 318V520H0Z" fill="${night?"#171a45":"#1d3670"}"/><path d="M0 356Q120 342 230 358T360 352V520H0Z" fill="#132856"/><path class="run" d="M0 346H360" stroke="#ffffff55" stroke-width="2" stroke-dasharray="50 70"/></g>`}
 return `<svg viewBox="0 0 360 460" preserveAspectRatio="xMidYMid slice">${g}</svg>`}
function view(s){const k=!s?"town":s.s==="T"?"tunnel":KIND[s.t]||"town";const p=s&&PHOTOS[s.t];$("win").innerHTML=p?`<img src="${p[0]}" crossorigin="anonymous" alt="" style="object-position:${p[6]}">`:scene(k);$("hero").classList.toggle("photo",!!p);
 $("cap").innerHTML=p?credit(p):s?"イラストはイメージです":"";
 if(p)$("win").firstChild.onerror=()=>{$("win").innerHTML=scene(k);$("hero").classList.remove("photo");$("cap").textContent="写真を読み込めないため、イラストを表示しています"};document.body.classList.toggle("tun",k==="tunnel");
 $("title").textContent=s?s.t.replace(/（.*）/,""):"旅は車窓から";$("title").classList.toggle("long",!!p||$("title").textContent.length>8);
 $("side").hidden=!s;if(s){$("arrow").textContent=LR[s.s]?(LR[s.s]==="左"?"←":"→"):"・";$("seat").textContent=sideText(s.s,s.t)}}
view();
function clock(sec){sec=Math.max(0,Math.round(sec));const m=Math.floor(sec/60);return m>=10?`<small>約</small>${m}<small>分</small>`:m?`${m}<small>分</small>${String(sec%60).padStart(2,"0")}<small>秒</small>`:`${sec}<small>秒</small>`}
let famous=false;try{famous=localStorage.getItem("famous")==="1"}catch(e){}
$("famous").checked=famous;$("famous").onchange=e=>{famous=e.target.checked;try{localStorage.setItem("famous",famous?"1":"0")}catch(_){}shown=""};
// 地図。今の位置と、次の見どころが見えるあたりを示す
const OBJ={"山の頂上の岐阜城":[35.4339,136.7822],"山の上の丸い展望台":[34.8187,134.6721],"山の上の白いお城「白鳥城」":[34.864,134.622],"田んぼに立つ高い研究塔":[35.283,136.262]};
const at=km=>{let i=1;while(i<ROUTE.length-1&&cum[i]<km)i++;const t=Math.max(0,Math.min(1,(km-cum[i-1])/(cum[i]-cum[i-1])));return [0,1].map(k=>ROUTE[i-1][k]+(ROUTE[i][k]-ROUTE[i-1][k])*t)};
let mapState=null;
// 現在地のマーク（下りは西へ進むので左向き）
// 在来線（日豊本線）用
const LOCAL='<svg viewBox="0 0 64 40" width="56" height="35"><path d="M22 8L27 3L32 8M22 3H32" stroke="#14245c" stroke-width="1.8" fill="none"/><g fill="#3b4252"><circle cx="13" cy="34" r="4"/><circle cx="23" cy="34" r="4"/><circle cx="43" cy="34" r="4"/><circle cx="53" cy="34" r="4"/></g><path d="M4 9H53Q58 9 59 14L61 31Q61 33 58 33H4Q3 33 3 31V11Q3 9 4 9Z" fill="#dfe4ea" stroke="#14245c" stroke-width="2.6" stroke-linejoin="round"/><path d="M48 10.5H53Q56.5 10.5 57.5 14.5L59.5 31.5H48Z" fill="#d8232f"/><path d="M4.5 25.5H48V29H4.5Z" fill="#d8232f"/><path d="M50 14H55.5L57 22H50Z" fill="#1b2f6b"/><g fill="#5fb4f0" stroke="#14245c" stroke-width="1.2"><rect x="8" y="14" width="8" height="8" rx="1"/><rect x="19" y="14" width="7" height="9" rx="1"/><rect x="29" y="14" width="7" height="9" rx="1"/><rect x="39" y="14" width="6" height="8" rx="1"/></g><circle cx="55" cy="27" r="2" fill="#ffd23f"/></svg>';
const TRAIN='<svg viewBox="0 0 80 40" width="68" height="34"><g fill="#3b4252"><circle cx="30" cy="33" r="4"/><circle cx="42" cy="33" r="4"/><circle cx="64" cy="33" r="4"/></g><path d="M3 30C3 26 10 24 20 22C28 20 31 6 46 5L72 5Q77 5 77 11L77 29Q77 33 72 33L12 33Q3 33 3 30Z" fill="#fff" stroke="#14245c" stroke-width="3" stroke-linejoin="round"/><path d="M5 29C22 25 45 23 76 23L76 27C45 27 22 29 7 31Z" fill="#1d5fd1"/><path d="M29 16Q34 9 45 8.5L44 15Q37 18 29 16Z" fill="#1b2f6b"/><path d="M34 12.5Q37 10.5 41 10.5" stroke="#9fd4ff" stroke-width="1.8" fill="none" stroke-linecap="round"/><g fill="#5fb4f0" stroke="#14245c" stroke-width="1.3"><rect x="49" y="11" width="6" height="7" rx="2"/><rect x="58" y="11" width="6" height="7" rx="2"/><rect x="67" y="11" width="6" height="7" rx="2"/></g><ellipse cx="12" cy="27" rx="3.4" ry="1.9" transform="rotate(-18 12 27)" fill="#ffd23f" stroke="#14245c" stroke-width="1"/></svg>';
// 右上の航空写真（国土地理院）。赤丸が目印、新幹線の絵が今の位置
let mini,mme,mobj,mgone,mahead,tiles,whole=false;const miniState={};
let kind="photo";try{kind=localStorage.getItem("mapkind")==="map"?"map":"photo"}catch(e){}
function setTiles(){if(tiles)tiles.remove();const p=kind==="photo";
 tiles=L.tileLayer("https://cyberjapandata.gsi.go.jp/xyz/"+(p?"seamlessphoto/{z}/{x}/{y}.jpg":"pale/{z}/{x}/{y}.png"),{maxZoom:17,attribution:"地理院タイル"}).addTo(mini);
 $("minikind").textContent=p?"地図にする":"写真にする"}
// 目印が変わったとき・距離が約6割に縮むたび・点が画面から出るときだけ表示範囲を変える（近づくほど拡大）
function frame(m,here,o,key,st,zoom){
 const d=o?L.latLng(here).distanceTo(o):0,k=o?key+"/"+Math.floor(Math.log(Math.max(d,300))/Math.log(1.6)):"-";
 if(st.key===k&&m.getBounds().pad(-.05).contains(here))return;st.key=k;
 m._auto=true;if(o)m.fitBounds(L.latLngBounds([here,o]),{paddingTopLeft:[44,64],paddingBottomRight:[44,30],maxZoom:15,animate:false});else m.setView(here,zoom,{animate:false});m._auto=false}
function miniUpdate(here,target,km){
 const box=$("mini");box.hidden=false;
 const o=target?OBJ[target.t]||target.o||target.p:null;
 if(!mini){mini=L.map("minimap",{zoomSnap:.25,zoomControl:false,dragging:false,scrollWheelZoom:false,doubleClickZoom:false,touchZoom:false,attributionControl:true}).setView(here,15);
  mini.attributionControl.setPrefix(false);
  setTiles();
  // 駅名を出して、どこを走っているか分かるようにする
  for(const st of STATIONS)L.circleMarker([st[1],st[2]],{radius:4,color:"#0d1b3d",weight:2,fillColor:"#fff",fillOpacity:1}).bindTooltip(st[0],{permanent:true,direction:"bottom",className:"st-label"+(st[0]==="名古屋"||STOPS.includes(st[0])||LINE==="nippo"?"":" minor")}).addTo(mini);
  // 青い点が今の位置。電車の絵はその真上に置く
  mme=L.marker(here,{icon:L.divIcon({className:LINE==="nippo"?"train-ico local":"train-ico",html:(LINE==="nippo"?LOCAL:TRAIN)+'<i class="here"></i>',iconSize:[56,56],iconAnchor:[28,38]}),zIndexOffset:1000}).addTo(mini);mobj=L.circleMarker(here,{radius:8,color:"#fff",weight:3,fillColor:"#d9342b",fillOpacity:1})
  // 線路。通ってきた区間は灰色、これからは青
  L.polyline(ROUTE,{color:"#fff",weight:10,interactive:false}).addTo(mini);
  mgone=L.polyline([],{color:"#6b7280",weight:6,interactive:false}).addTo(mini);mahead=L.polyline([],{color:"#1668ff",weight:6,interactive:false}).addTo(mini);
  const minor=()=>$("minimap").classList.toggle("far",mini.getZoom()<10);mini.on("zoomend",minor);minor()}
 mme.setLatLng(here);
 let i=1;while(i<ROUTE.length-1&&cum[i]<=km)i++;const cut=at(km);
 mgone.setLatLngs([...ROUTE.slice(0,i),cut]);mahead.setLatLngs([cut,...ROUTE.slice(i)]);
 if(o)mobj.setLatLng(o).addTo(mini);else mobj.remove();
 if(!whole)frame(mini,here,o,target&&target.t,miniState,13);
 const d=target?Math.max(0,target.km-km):0;
 const p0=[...ST].reverse().find(s=>s.km<=km+0.3),p1=ST.find(s=>s.km>km+0.3);
 $("minicap").innerHTML=`<span class="key gone"></span>通過した　<span class="key"></span>これから<br><b>青い点がいま</b>：${p1?(p0?p0.name+"〜"+p1.name+"の間":p1.name+"の手前"):"終点付近"}`+(target?`<br>赤い点：${esc(target.t)}　${d<0.3?"このあたり":`あと約${d<10?d.toFixed(1):Math.round(d)}km`}`:"");
 const c=o||here;$("minig").href=`https://www.google.com/maps/@?api=1&map_action=map&center=${c[0]},${c[1]}&zoom=16&basemap=satellite`}
$("miniall").onclick=()=>{whole=!whole;$("miniall").textContent=whole?"今の場所へ":"全体を見る";if(whole)mini.fitBounds(L.latLngBounds(ROUTE),{paddingTopLeft:[24,56],paddingBottomRight:[24,34],animate:false});else{miniState.key=null;if(mapState)mapUpdate(...mapState)}};
$("minikind").onclick=()=>{kind=kind==="photo"?"map":"photo";try{localStorage.setItem("mapkind",kind)}catch(e){}setTiles()};
$("minibig").onclick=()=>{const big=$("mini").classList.toggle("big");$("minibig").textContent=big?"閉じる":"拡大";mini.invalidateSize();miniState.key=null;if(mapState)mapUpdate(...mapState)};
function mapUpdate(km,target){
 mapState=[km,target];if(!window.L)return;$("mapbox").hidden=false;
 const here=mode==="gps"&&fix?[fix.lat,fix.lon]:at(km);
 miniUpdate(here,target,km);
 const st2=[...ST].reverse().find(s=>s.km<=km+0.3),nx=ST.find(s=>s.km>km+0.3);
 let text=`いまは<b>${nx?(st2?st2.name+"〜"+nx.name+"の間":nx.name+"の手前"):"終点付近"}</b>です。`;
 if(target){const d=target.km-km,side=LR[target.s]?LR[target.s]+"の窓":"";
  text+=d>0.3?`<br>次の「${esc(target.t)}」は<b>約${d<10?d.toFixed(1):Math.round(d)}km先</b>${side?"、<b>"+side+"</b>":""}。`:`<br>「${esc(target.t)}」の<b>あたりです</b>${side?"（"+side+"）":""}。`}
 $("maptext").innerHTML=text}
// トンネル予告。入口の位置は駅からの目安
const TNL=TUNNELS.map(t=>{const down=n=>{const k=ST.find(s=>s.name===n).km;return UP?END-k:k};let km=down(t[2])+t[3],end=t[0]==="新関門"?down("小倉")-0.3:km+t[1]/1000;if(UP)[km,end]=[END-end,END-km];return {name:t[0],m:t[1],km,end,story:t[4],u:t[5]}}).sort((a,b)=>a.km-b.km);
const len=m=>`約${(m/1000).toFixed(1)}km`;
function tunnelUpdate(km,v){const i=TNL.findIndex(t=>t.end>km),t=TNL[i],box=$("tunbox");
 if(!t||t.km-km>v/60*6){box.hidden=true;return} // 6分前から
 const run=[t];for(let j=i+1;j<TNL.length&&TNL[j].km-run[run.length-1].end<4;j++)run.push(TNL[j]);
 const inside=km>=t.km,min=Math.max(1,Math.round(((inside?t.end:t.km)-km)/v*60));
 box.hidden=false;box.innerHTML=`<span class="tag">トンネル</span><div class="big">${inside?"いま":"まもなく"}${esc(t.name)}トンネル（${len(t.m)}）</div><div>${inside?`出口まで約${min}分`:`約${min}分後に入ります`}</div>${run.length>1?`<div class="note">ここから連続トンネル区間：${run.map(r=>`${r.name}（${len(r.m)}）`).join(" → ")}</div>`:""}<div>${esc(t.story)}</div><div class="m">入口の位置は目安です。短いトンネルは省いています。${t.u?`　<a href="${t.u}" target="_blank" rel="noopener">出典</a>`:""}</div>`;
 const id="tun"+t.name;if(!inside&&min<=2&&!spoken.has(id)){spoken.add(id);say(`まもなく、${run.length>1?"連続トンネル区間です。最初は":""}${t.name}トンネル、長さ${len(t.m)}です。${t.story}`)}}
function render(km,speed,note,why){
 const list=famous?SPOTS:SPOTS.filter(s=>!FAMOUS.includes(s.t));
 $("dot").style.left=$("done").style.width=Math.min(100,km/END*100)+"%";
 const v=LINE==="nippo"?(speed>20?speed:55):(speed>60?speed:250);
 const cur=[...list].reverse().find(s=>km>=s.km&&km<=s.end);
 const ups=list.filter(s=>s.km>km);
 const target=cur||ups[0];
 const st=ST.find(s=>s.km>km+0.3);
 $("status").textContent=`${note}　${Math.round(speed)}km/h　${st?`次は${st.name} 約${Math.round(st.km-km)}km`:"まもなく終点"}`;
 setDark(cur&&cur.s==="T"?"トンネルに入りました。":why||"");
 const sec=target&&!cur?(target.km-km)/v*3600:0,soon=!cur&&target&&sec<=180;
 const key=target?target.t+(cur?1:0):"-";
 if(key!==shown){shown=key;view(target);
  $("now").hidden=!target&&!(st&&st.food);
  $("now").innerHTML=(target?body(target)+photo(target):"")+(st&&st.food?`<div class="m">次の${st.name}の名物：${st.food}</div>`:"")}
 $("hero").classList.toggle("now",!!cur);$("hero").classList.toggle("soon",!!soon);
 mapUpdate(km,target);tunnelUpdate(km,v);
 const see=target&&(target.s==="E"||target.s==="A"),tun=target&&target.s==="T";
 $("when").textContent=!target?"この先の見どころはありません":cur?(see?"このあたりで見えるはず":tun?"いまトンネルの中です":"いまこの辺りです"):soon?(see?"もうすぐ見えます":tun?"もうすぐトンネルです":"もうすぐこの辺りです"):(see?"次に見えるまで":"次の話まで");
 $("eta").innerHTML=target&&!cur?clock(sec):"";
 $("bar").firstChild.style.width=cur?"100%":soon?(1-sec/180)*100+"%":"0";
 $("next").innerHTML=ups.filter(s=>s!==target).slice(0,4).map(s=>`<li><time>約${Math.max(1,Math.round((s.km-km)/v*60))}分後</time><span>${esc(s.t)}</span><em>${LR[s.s]?LR[s.s]+"の窓":s.s==="T"?"トンネル":"豆知識"}</em></li>`).join("");
 if(soon){const lead=LR[target.s]?LR[target.s]+"側に":"";
  const tell=(id,text)=>{if(spoken.has(id))return;spoken.add(id);say(text);navigator.vibrate&&navigator.vibrate(200)};
  if(sec<=45){spoken.add(target.t+"3");tell(target.t+"1",`まもなく、${lead}${target.t}。${target.b}`)}
  else tell(target.t+"3",`もうすぐ、${lead}${target.t}${see?"が見えます":"です"}`)}
}
let mode="",timer,watch,dkm=0,playing=true,fix=null,lock;
const STOPS=["名古屋","京都","新大阪","新神戸","岡山","広島","小倉","博多"];
// 席は自分で入力。列車は停車・通過した駅から推定する
let myseat="";try{myseat=localStorage.getItem("seat")||""}catch(e){}
$("myseat").value=myseat;
$("myseat").onchange=e=>{myseat=e.target.value;try{localStorage.setItem("seat",myseat)}catch(_){}shown=""};
// 左右の区別がない豆知識のうち、窓から探せるもの
const LOOK=["木曽三川を続けて渡る","田んぼに立つ高い研究塔","加古川の鉄橋","高梁川を渡る","福山の芦田川","広島の太田川放水路","筑豊を流れる遠賀川","謎の数字「727」の看板","急に増える赤い瓦の屋根","鳥飼車両基地","阪急が先に走った新幹線の線路","城跡の上の駅・三原"];
function sideText(s,t){if(LINE==="nippo")return s==="A"?"左の窓（海側）":s==="E"?"右の窓（山側）":"豆知識";if(s==="T")return "トンネル";if(s!=="A"&&s!=="E")return LOOK.includes(t)?"ご当地の豆知識":"ご当地の豆知識（窓からは見えません）";const w=LR[s]+"の窓";
 if(!myseat)return w+(s==="A"?"（A席側）":"（E席側）");
 return ("ABC".includes(myseat)?s==="A":s==="E")?`${w}（あなたの側）`:`${w}（反対側）`}
const stopped=new Set(),passed=new Set();
function trainGuess(){
 const minor=[...stopped].filter(n=>!STOPS.includes(n)&&n!=="名古屋");
 if(passed.size)return minor.length?"ひかり・さくら系（推定）":"のぞみ・みずほ系（推定）";
 return minor.length?"こだま系（推定）":"判定中（駅を通ると分かります）"}
function detect(km,speed){const s=ST.find(s=>Math.abs(s.km-km)<0.5);if(!s)return;
 if(speed<30){stopped.add(s.name);passed.delete(s.name)}else if(speed>150&&!stopped.has(s.name))passed.add(s.name);
 $("train").textContent="列車："+trainGuess()}
function resetTrain(){stopped.clear();passed.clear();$("train").textContent="列車：GPSの現在地で案内すると推定します"}
resetTrain();
function clearView(){miniState.key=null;$("mini").hidden=true;$("tunbox").hidden=true;$("mapbox").hidden=true;follow=true;shown="";auto="";closed=false;lastDark=0;showInside();view();$("hero").classList.remove("now","soon");$("when").textContent="下のボタンで案内が始まります";$("eta").innerHTML="";$("bar").firstChild.style.width="0";$("now").hidden=true;$("next").innerHTML=""}
function stop(){resetTrain();clearInterval(timer);if(watch!=null)navigator.geolocation.clearWatch(watch);watch=null;fix=null;spoken.clear();clearView();$("gps").classList.remove("on");$("demo").classList.remove("on");$("demoBox").hidden=true}
async function awake(){try{lock=await navigator.wakeLock.request("screen")}catch(e){}}
$("demo").onclick=()=>{stop();mode="demo";$("demo").classList.add("on");$("demoBox").hidden=false;dkm=0;playing=true;$("play").textContent="⏸ 一時停止";
 timer=setInterval(()=>{if(playing){dkm=Math.min(END,dkm+(LINE==="nippo"?60:270)/3600*10*0.5);$("pos").value=dkm/END*1000}render(dkm,LINE==="nippo"?60:270,"体験中（10倍速）")},500)};
$("pos").oninput=e=>{dkm=e.target.value/1000*END;spoken.clear();render(dkm,LINE==="nippo"?60:270,"体験中")};
$("play").onclick=()=>{playing=!playing;$("play").textContent=playing?"⏸ 一時停止":"▶ 再開"};
$("gps").onclick=()=>{stop();mode="gps";$("gps").classList.add("on");awake();
 if(!navigator.geolocation){$("status").textContent="この端末では位置情報が使えません";return}
 $("status").textContent="位置を取得中…";let base=0;
 watch=navigator.geolocation.watchPosition(p=>{if(p.coords.accuracy>2000)return;const r=project([p.coords.latitude,p.coords.longitude]);
  if(r.off>5){fix=null;clearView();$("status").textContent=`路線から約${Math.round(r.off)}km離れています（体験モードをお試しください）`;return}
  const now=Date.now();let v=p.coords.speed!=null?p.coords.speed*3.6:(fix?(r.km-fix.km)/((now-fix.t)/3600000):0);
  if(LINE==="shin"){if(!base)base=r.km;else if(Math.abs(v)>60&&base-r.km>1.5){location.replace("./?line=shin&dir="+(UP?"down":"up"));return}else if(r.km>base)base=r.km}
  detect(r.km,v);$("train").textContent="列車："+trainGuess();fix={lat:p.coords.latitude,lon:p.coords.longitude,km:r.km,t:now,v:Math.max(0,Math.min(320,v))}},
  e=>{$("status").textContent=e.code===1?"位置情報が許可されていません。端末の設定で許可してください":"GPSを受信できません"},{enableHighAccuracy:true,maximumAge:1000});
 timer=setInterval(()=>{if(!fix)return;const age=(Date.now()-fix.t)/1000;
  // トンネル中は直前の速度で推定（のぞみの停車駅より先へは進めない。通過駅では止めない）
  let km=fix.km,note="GPS受信中";if(age>5){const lim=(ST.find(s=>STOPS.includes(s.name)&&s.km>fix.km+0.5)||{km:END}).km;km=Math.min(lim,fix.km+fix.v*Math.min(age,600)/3600);note="位置を推定中"}
  const why=age>8&&fix.v>60?"GPSが途切れました（トンネルかも）。":sunAlt(Date.now(),fix.lat,fix.lon)<-4?"外は暗くなりました。":"";
  render(km,fix.v,note,why)},1000)};
$("voice").onclick=()=>{voice=!voice;$("voice").textContent=voice?"読み上げ ON":"読み上げ OFF";$("voice").classList.toggle("on",voice);say("読み上げを始めます")};
// 実際に見えた場所を記録して、タイミングのズレを直す材料にする
let saws=[];try{saws=JSON.parse(localStorage.getItem("saws")||"[]")}catch(e){}
function sawShow(){$("sawbox").hidden=!saws.length;$("sawn").textContent=`記録 ${saws.length}件`}
$("saw").onclick=()=>{if(!fix)return;const d=new Date();saws.push(`${d.getMonth()+1}/${d.getDate()} ${d.toTimeString().slice(0,8)} 表示=${$("title").textContent} ${fix.lat.toFixed(5)},${fix.lon.toFixed(5)} km=${fix.km.toFixed(2)} ${Math.round(fix.v)}km/h 測位から${Math.round((Date.now()-fix.t)/1000)}秒`);
 try{localStorage.setItem("saws",JSON.stringify(saws))}catch(e){}sawShow();navigator.vibrate&&navigator.vibrate(80);$("saw").textContent="記録しました";setTimeout(()=>$("saw").textContent="👀 いま見えた！（ズレを記録）",1500)};
$("sawcopy").onclick=async()=>{try{await navigator.clipboard.writeText(saws.join("\n"));$("sawcopy").textContent="コピーしました"}catch(e){prompt("長押しでコピーしてください",saws.join(" / "))}};
sawShow();setInterval(()=>{$("saw").hidden=!(mode==="gps"&&fix&&$("gps").classList.contains("on"))},1000);
$("list").innerHTML=SPOTS.map(s=>`<div class="card${s.s==="T"?" tun":""}">${body(s)}${photo(s)}</div>`).join("");
// 写真は先に保存しておく（圏外でも見られるように）
if(window.caches)caches.open("mado-img").then(async c=>{for(const p of Object.values(PHOTOS)){try{if(!await c.match(p[0]))await c.add(new Request(p[0],{mode:"cors"}))}catch(e){}}});
document.addEventListener("visibilitychange",()=>{if(!document.hidden&&mode==="gps")awake()});
$("ver").textContent="使用中ver "+VER;
const FILES=["./","index.html","data.js","app.js","manifest.json","icon.png","leaflet.js","leaflet.css","track.js","nippo.js","photos.js"];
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
   for(const [f,r] of got){if(f==="data.js"||f==="app.js")await c.put(f+"?u="+latest,r);else if(f==="./"||f==="index.html"){const h=(await r.text()).replace(/src="(data|app)\.js[^"]*"/g,`src="$1.js?u=${latest}"`);await c.put(f,new Response(h,{headers:{"Content-Type":"text/html; charset=utf-8"}}))}else await c.put(f,r)}}
  // 保存の仕組みが使えないブラウザでも切り替わるよう、元のURLも取り直す
  await Promise.all(FILES.map(f=>fetch(f,{cache:"reload"}).catch(()=>{})));
  location.reload()
 }catch(e){btn.disabled=false;btn.textContent="更新する";$("newtext").textContent="更新できませんでした。電波の良い所でもう一度試してください"}}
$("upd").onclick=()=>check(true);$("doupd").onclick=update;
check(false);document.addEventListener("visibilitychange",()=>{if(!document.hidden)check(false)});
if("serviceWorker"in navigator&&window.isSecureContext&&!location.pathname.includes("/beta/"))navigator.serviceWorker.register("sw.js").catch(()=>{});
// 開いたらすぐGPSで始める（体験ボタンを押すと切り替わる）
$("gps").onclick();
// 路線の切り替え
$("l_shin").classList.toggle("on",LINE==="shin"&&!UP);$("l_up").classList.toggle("on",UP);$("l_nippo").classList.toggle("on",LINE==="nippo");
$("l_shin").onclick=()=>{location.href="./?line=shin&dir=down"};$("l_up").onclick=()=>{location.href="./?line=shin&dir=up"};$("l_nippo").onclick=()=>{location.href="./?line=nippo"};
if(UP){document.querySelector("header span").textContent="博多 → 名古屋（試作）";$("status").textContent="進行方向の左側がE席、右側がA席です。";
 const sp=$("route").querySelectorAll("span");[["博多"],["広島","33%"],["新大阪","76%"],["名古屋"]].forEach(([n,x],i)=>{sp[i].textContent=n;if(x)sp[i].style.left=x});
 for(const o of $("myseat").options)if(o.value)o.textContent=o.textContent.replace(/左|右/,c=>c==="左"?"右":"左")}
if(LINE==="nippo")document.querySelector("header span").textContent="日豊本線 小倉 → 行橋";
