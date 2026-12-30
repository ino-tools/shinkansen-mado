// 日豊本線（小倉→行橋）。?line=nippo か画面下のボタンで切り替える
const LINE=(()=>{let v=new URLSearchParams(location.search).get("line");try{if(v)localStorage.setItem("line",v);else v=localStorage.getItem("line")}catch(e){}return v==="nippo"?"nippo":"shin"})();
if(LINE==="nippo"){
 const set=(a,b)=>a.splice(0,a.length,...b);
 const stations=[["小倉",33.8867,130.8827],["西小倉",33.8886,130.8739],["南小倉",33.8704,130.8735],["城野",33.8582,130.8863],["安部山公園",33.8440,130.9041],["下曽根",33.8324,130.9348],["朽網",33.8073,130.9551],["苅田",33.7762,130.9798],["小波瀬西工大前",33.7530,130.9719],["行橋",33.7286,130.9703]];
 set(STATIONS,stations.map(s=>[...s,""]));set(ROUTE,stations.map(s=>[s[1],s[2]]));set(TUNNELS,[]);set(FAMOUS,[]);
 const W="https://ja.wikipedia.org/wiki/";
 set(SPOTS,[
  {p:[33.8878,130.8780],e:[33.8886,130.8739],s:"",t:"紫川を渡る",b:"小倉を出てすぐ渡るのが紫川。小倉の街のまん中を流れて関門海峡へ注ぎます。",u:W+"紫川"},
  {p:[33.8840,130.8730],o:[33.8844,130.8743],e:[33.8780,130.8735],s:"A",t:"小倉城",b:"西小倉を過ぎたあたりで、ビルの間に天守がちらり。江戸時代の小倉藩の藩庁です。",u:W+"小倉城"},
  {p:[33.8585,130.8860],o:[33.8582,130.8863],e:[33.8540,130.8920],s:"E",t:"城野で分かれる日田彦山線",b:"城野駅で右へ分かれていくのが日田彦山線。小倉まではこの線路に乗り入れています。",u:W+"城野駅_(JR九州)"},
  {p:[33.8540,130.8920],o:[33.8594,130.9171],e:[33.8400,130.9130],s:"A",t:"足立山",b:"標高598mの山。「霧ヶ岳」という別名があり、冬は山頂が白くなることもあります。",u:W+"足立山"},
  {p:[33.8340,130.9310],o:[33.7806,130.9094],e:[33.8150,130.9490],s:"E",t:"貫山と平尾台",b:"奥の高い山が貫山（712m）。その南に、白い石灰岩が羊の群れのように散らばるカルスト台地・平尾台が広がります。",u:W+"貫山"},
  {p:[33.8200,130.9450],o:[33.8260,130.9750],e:[33.8090,130.9540],s:"A",t:"曽根干潟の方向",b:"この先の海側は、瀬戸内海で最大の約517haの干潟。渡り鳥の名所ですが、線路からは建物に隠れてほぼ見えません。",u:W+"曽根干潟"},
  {p:[33.8073,130.9551],o:[33.8456,131.0350],e:[33.7970,130.9630],s:"A",t:"海の上の北九州空港",b:"朽網は空港の最寄り駅で、ここから連絡バスが出ます。空港は沖の人工島。空に飛行機が見えるかもしれません。",u:W+"北九州空港"},
  {p:[33.7850,130.9795],o:[33.7865,130.9973],e:[33.7775,130.9800],s:"A",t:"苅田の港の工業地帯",b:"海側は発電所や自動車工場が集まる苅田の臨海部。高い煙突が目印です。",u:W+"苅田発電所"},
  {p:[33.7765,130.9798],o:[33.7754,130.9800],e:[33.7710,130.9785],s:"E",t:"石塚山古墳",b:"苅田駅のすぐ近くにある、古墳時代前期の前方後円墳。江戸時代に銅鏡が出た国の史跡です。木の茂った丘を探してみてください。",u:W+"石塚山古墳"},
  {p:[33.7420,130.9710],e:[33.7360,130.9705],s:"",t:"長峡川を渡る",b:"平尾台から流れてくる川。渡ればもうすぐ行橋です。",u:W+"長峡川"},
  {p:[33.7340,130.9704],e:[33.7286,130.9703],s:"",t:"行橋と明治の鉄道",b:"小倉〜行橋は1895年開業で、日豊本線でいちばん古い区間。当時は筑豊の石炭を門司港へ運ぶ道でもありました。",u:"https://www.toretabi.jp/railway_info/entry-20107.html"}
 ]);
 const T="https://thumb.wikimedia.org/wikipedia/commons/thumb/",C="https://commons.wikimedia.org/wiki/File:";
 Object.assign(PHOTOS,{
  "紫川を渡る":["https://upload.wikimedia.org/wikipedia/commons/1/1e/Murasaki_River_from_Murasakigawa_Bridge.jpg",C+"Murasaki_River_from_Murasakigawa_Bridge.jpg","MK Products","CC BY-SA 3.0","近くの橋の上から","川と両岸のビル。","50% 50%"],
  "小倉城":[T+"4/4f/Kokura-jo-teien.jpg/960px-Kokura-jo-teien.jpg",C+"Kokura-jo-teien.jpg","Keramahani","CC BY-SA 4.0","城の庭園から","車窓からはビルの間に一瞬。","50% 50%"],
  "足立山":[T+"a/af/Mount_Adachi-01.jpg/960px-Mount_Adachi-01.jpg",C+"Mount_Adachi-01.jpg","Kugel","CC BY 3.0","市街地側から","左の窓の奥の大きな山。","50% 50%"],
  "貫山と平尾台":[T+"b/b2/Mt.Nuki.jpg/960px-Mt.Nuki.jpg",C+"Mt.Nuki.jpg","Antake","Public domain","山の近くから","車窓では右の奥の山並み。","50% 50%"],
  "曽根干潟の方向":[T+"e/e8/Sone_Higata.JPG/960px-Sone_Higata.JPG",C+"Sone_Higata.JPG","Wiki591801","CC BY 3.0","干潟の岸から","線路からはほぼ見えません。","50% 50%"],
  "海の上の北九州空港":[T+"a/ab/Shin-Kitakyushu_airport_billding1.jpg/960px-Shin-Kitakyushu_airport_billding1.jpg",C+"Shin-Kitakyushu_airport_billding1.jpg","↑PON（ウエポン）","CC BY-SA 3.0","空港の現地で","車窓から空港の建物は見えません。","50% 50%"]});
 document.documentElement.classList.add("nippo");
}
