// みんなの写真。保存先（server/Code.gs）のURLを入れると表示される
const API="https://script.google.com/macros/s/AKfycbwi8Tmf3MUaced2ae78UZ5s-9_H9yNuWXTjKqu-39VO_325-mWGTlo3_nCk0NeNmo2s/exec";
if(API){
 const box=$("mina");box.hidden=false;
 const store=(k,v)=>{try{if(v===undefined)return localStorage.getItem(k);localStorage.setItem(k,v)}catch(e){return null}};
 let token=store("ptoken");if(!token){token=(crypto.randomUUID?crypto.randomUUID():String(Math.random()).slice(2)+Date.now()).slice(0,40);store("ptoken",token)}
 let posts=[];try{posts=JSON.parse(store("posts-"+LINE)||"[]")}catch(e){}
 const mine=new Set((store("myposts")||"").split(",").filter(Boolean)),seen=new Set();
 const nowKm=()=>mode==="gps"&&fix?fix.km:mapState?mapState[0]:null;
 const send=async o=>{const r=await fetch(API,{method:"POST",body:JSON.stringify(o)});const j=await r.json();if(!j.ok)throw new Error(j.error);return j};
 const flip=s=>s==="R"?"L":"R";
 function draw(){
  const km=nowKm(),view=posts.map(p=>({...p,km:+p.lat?project([+p.lat,+p.lon]).km:UP?END-p.km:+p.km,side:UP?flip(p.side):p.side}));
  const list=(km==null?[...view].reverse():view.filter(p=>p.km>km-1).sort((a,b)=>a.km-b.km)).slice(0,12);
  $("plist").innerHTML=list.map(p=>{const d=km==null?null:p.km-km,side=p.side==="R"?"右の窓":"左の窓";
   return `<figure class="post" data-id="${esc(p.id)}"><img src="https://drive.google.com/thumbnail?id=${encodeURIComponent(p.file)}&sz=w800" loading="lazy" referrerpolicy="no-referrer" alt="投稿された写真"><figcaption><b>${d==null?side:d>0.5?`あと約${d<10?d.toFixed(1):Math.round(d)}km・${side}`:`このあたり・${side}`}</b>
   <span>${esc(String(p.comment||"どこか探してみてください"))}${p.name?"（"+esc(String(p.name))+"）":""}</span>
   <span class="row"><button data-a="found">見つけた！ ${Number(p.found)||0}</button><button data-a="${mine.has(p.id)?"delete":"report"}">${mine.has(p.id)?"削除":"通報"}</button></span></figcaption></figure>`}).join("")
   ||'<p class="m">この先の写真はまだありません。最初の1枚を投稿してください。</p>';
 }
 async function load(){try{const j=await(await fetch(API+"?line="+LINE)).json();if(j.ok){posts=j.posts;store("posts-"+LINE,JSON.stringify(posts));draw()}}catch(e){}}
 $("plist").onclick=async e=>{const b=e.target.closest("button[data-a]");if(!b)return;const id=b.closest("figure").dataset.id,a=b.dataset.a;
  if(a==="report"&&!confirm("この写真を通報して非表示にしますか？"))return;
  if(a==="delete"&&!confirm("自分の写真を削除しますか？"))return;
  if(a==="found"){if(seen.has(id))return;seen.add(id)}
  b.disabled=true;try{await send({action:a,id,token});const p=posts.find(x=>x.id===id);if(a==="found")p.found=Number(p.found)+1;else posts=posts.filter(x=>x!==p);draw()}
  catch(x){b.disabled=false;seen.delete(id);$("pmsg").textContent="送れませんでした。電波の良い所で試してください"}};
 // 撮った場所は、写真を選んだ時点の位置を使う
 let shot=null;
 $("pfile").onchange=async e=>{const f=e.target.files[0];e.target.value="";if(!f)return;
  if(!(mode==="gps"&&fix)){$("pmsg").textContent="現在地が取れていないため投稿できません（路線の近くでGPSを受信すると投稿できます）";return}
  const at={lat:+fix.lat.toFixed(5),lon:+fix.lon.toFixed(5),km:+fix.km.toFixed(2)};
  try{const u=URL.createObjectURL(f),im=new Image();await new Promise((ok,ng)=>{im.onload=ok;im.onerror=ng;im.src=u});
   const c=document.createElement("canvas"),s=Math.min(1,1280/Math.max(im.width,im.height));c.width=Math.round(im.width*s);c.height=Math.round(im.height*s);
   c.getContext("2d").drawImage(im,0,0,c.width,c.height);URL.revokeObjectURL(u);
   let q=.8,d=c.toDataURL("image/jpeg",q);while(d.length>800000&&q>.3){q-=.1;d=c.toDataURL("image/jpeg",q)}
   shot={...at,img:d.split(",")[1]};$("pprev").src=d;$("pform").hidden=false;$("pmsg").textContent=""}
  catch(x){$("pmsg").textContent="この写真は読み込めませんでした"}};
 $("pname").value=store("pname")||"";
 $("pcancel").onclick=()=>{shot=null;$("pform").hidden=true};
 $("psend").onclick=async()=>{if(!shot)return;const b=$("psend");b.disabled=true;b.textContent="送信中…";store("pname",$("pname").value);
  try{const j=await send({action:"post",line:LINE,...shot,km:UP?+(END-shot.km).toFixed(2):shot.km,side:UP?flip($("pside").value):$("pside").value,name:$("pname").value,comment:$("pcom").value,token});
   mine.add(j.id);store("myposts",[...mine].join(","));shot=null;$("pform").hidden=true;$("pcom").value="";$("pmsg").textContent="投稿しました";load()}
  catch(x){$("pmsg").textContent=x.message==="limit"?"今日の投稿の上限に達しました":"投稿できませんでした。電波の良い所でもう一度試してください"}
  b.disabled=false;b.textContent="投稿する"};
 draw();load();setInterval(draw,15000);setInterval(load,120000);
}
