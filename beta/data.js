// 線路の目安点 [緯度,経度]（おおよそ。実車で補正する）
const ROUTE=[[35.1707,136.8816],[35.200,136.860],[35.230,136.815],[35.285,136.745],[35.3156,136.6856],[35.362,136.470],[35.340,136.380],[35.3146,136.2899],[35.250,136.265],[35.150,136.230],[35.050,136.130],[34.990,136.000],[34.9855,135.7588],[34.940,135.720],[34.890,135.675],[34.850,135.625],[34.790,135.560],[34.7335,135.5000],[34.750,135.420],[34.762,135.345],[34.7063,135.1960],[34.690,135.120],[34.6665,134.9610],[34.760,134.850],[34.8267,134.6906],[34.820,134.474],[34.770,134.250],[34.6664,133.9186],[34.590,133.760],[34.570,133.680],[34.520,133.520],[34.4895,133.3623],[34.430,133.200],[34.4008,133.0830],[34.420,132.900],[34.388,132.759],[34.365,132.570],[34.3975,132.4757],[34.400,132.380],[34.250,132.210],[34.165,132.175],[34.100,132.000],[34.0513,131.8022],[34.075,131.650],[34.0940,131.3970],[34.070,131.270],[34.054,131.160],[34.040,131.050],[34.0050,130.9490],[33.950,130.930],[33.883,130.898],[33.8869,130.8826],[33.830,130.780],[33.740,130.650],[33.730,130.560],[33.660,130.490],[33.5897,130.4207]];
const STATIONS=[["名古屋",35.1707,136.8816,"きしめん・ひつまぶし・天むす"],["岐阜羽島",35.3156,136.6856,""],["米原",35.3146,136.2899,"駅弁の町。井筒屋の「湖北のおはなし」"],["京都",34.9855,135.7588,"生八ッ橋・漬物"],["新大阪",34.7335,135.5,"551の豚まん・八角弁当"],["新神戸",34.7063,135.196,"神戸牛の駅弁"],["西明石",34.6665,134.961,"明石のひっぱりだこ飯"],["姫路",34.8267,134.6906,"えきそば"],["相生",34.82,134.474,""],["岡山",34.6664,133.9186,"祭ずし・きびだんご"],["新倉敷",34.57,133.68,""],["福山",34.4895,133.3623,""],["新尾道",34.43,133.2,"尾道ラーメン"],["三原",34.4008,133.083,"タコ料理"],["東広島",34.388,132.759,"酒どころ西条の日本酒"],["広島",34.3975,132.4757,"あなごめし・もみじ饅頭"],["新岩国",34.165,132.175,"岩国寿司"],["徳山",34.0513,131.8022,""],["新山口",34.094,131.397,""],["厚狭",34.054,131.16,""],["新下関",34.005,130.949,"ふく（ふぐ）"],["小倉",33.8869,130.8826,"かしわめし・焼うどん"],["博多",33.5897,130.4207,"明太子・博多ラーメン"]];
// side: E=進行方向右(山側) A=左(海側) T=トンネル ""=両方/話
const M='https://news.mynavi.jp/article/20150320-tokaido/',TN='https://trafficnews.jp/post/93280';
const SPOTS=[
{p:[35.200,136.858],s:"E",t:"名古屋城とビールのタンク",b:"ビルの谷間に名古屋城がちらり。続いてキリンビール名古屋工場の、ジョッキ風に塗られたタンクが並びます。",n:"タンクの「泡」の量が1本ずつ同じか見比べてみてください。",u:"https://toyokeizai.net/articles/-/137154?display=b"},
{p:[35.222,136.828],s:"E",t:"清洲城",b:"線路のすぐそばに立つ天守。織田信長ゆかりの城跡です。",u:M},
{p:[35.362,136.480],s:"E",t:"伊吹山",b:"関ケ原の先で見える滋賀県の最高峰。このあたりは雪が多いことで知られます。",n:"冬は線路脇のスプリンクラーに注目。雪が舞い上がらないように水をまいています。",u:TN+'/8'},
{p:[35.335,136.345],s:"A",t:"山の中のトトロ岩",b:"米原の手前、山の岩にトトロのような絵が描かれています。地域の人が子どもたちと塗ったものです。",u:TN+'/8'},
{p:[35.270,136.270],s:"E",t:"彦根城",b:"市街地の小高い丘に天守があります。手前の佐和山は石田三成の城があった山です。",u:M},
{p:[34.975,135.745],s:"A",t:"東寺の五重塔",b:"京都を出てすぐ左。木造の塔としては日本一の高さです。"},
{p:[34.890,135.675],s:"",t:"阪急が先に走った新幹線の線路",b:"大山崎の付近では、開業前の1963年に阪急京都線の電車が新幹線の線路を走っていました。阪急の高架工事のための仮線でした。",n:"並んで走る阪急の線路を探してみてください。",u:"https://www.tetsudo.com/column/834/"},
{p:[34.775,135.540],s:"",t:"鳥飼車両基地",b:"東海道新幹線の車両基地のひとつ。運がよければ黄色い検測車に出会えるかも。"},
{p:[34.762,135.355],e:[34.7063,135.196],s:"T",t:"六甲トンネル（約16km）",b:"1972年の開業当時、日本の鉄道で最も長いトンネルでした。当時は世界でも3番目の長さです。",n:"2017年には、中に温泉由来とみられる湯気がこもって新幹線が止まったことがあります。近くには有馬温泉があります。",u:"https://www.j-cast.com/2017/03/02292116.html"},
{p:[34.7063,135.196],s:"",t:"新神戸駅の下は名水の里",b:"周辺のトンネルからは六甲の湧き水が大量に出ていて、一部は水道水にも使われています。",n:"駅の近くでは、かつて天然の炭酸水も湧いていました。",u:"https://www.city.kobe.lg.jp/documents/87359/theme1_water.pdf"},
{p:[34.700,135.185],e:[34.672,135.060],s:"T",t:"神戸トンネル（約8km）",b:"新神戸駅は、六甲トンネルと神戸トンネルに挟まれた、わずかな明かり区間にあります。",u:"https://www.gsj.jp/data/chishitsunews/68_11_02.pdf"},
{p:[34.660,134.985],s:"E",t:"明石城の櫓",b:"白い櫓が2つ並んで見えます。天守は建てられませんでした。"},
{p:[34.825,134.705],s:"E",t:"姫路城",b:"白鷺城の名で知られる世界遺産。姫路駅の前後で北側に見えます。",u:"https://trafficnews.jp/post/119680/2"},
{p:[34.492,133.375],s:"E",t:"福山城",b:"駅の目の前にある城。ホームの高さから天守と石垣がよく見えます。",u:"https://trafficnews.jp/post/119680/2"},
{p:[34.4008,133.083],s:"",t:"城跡の上の駅・三原",b:"三原駅は三原城の城跡に建っています。ホームのすぐそばに古い石垣があります。",u:"https://www.westjr.co.jp/company/info/issue/bsignal/15_vol_160/area/"},
{p:[34.388,132.720],e:[34.372,132.585],s:"T",t:"安芸トンネル（約13km）",b:"東広島から広島へ抜ける長いトンネル。1975年の全線開業を支えた1本です。",n:"山陽新幹線は東海道の反省からカーブを減らして直線的に造ったため、トンネルが多くなりました。",u:"https://bunshun.jp/articles/-/71537"},
{p:[34.393,132.490],s:"A",t:"マツダスタジアム",b:"広島駅の手前で、グラウンドがちらりと見えることがあります。"},
{p:[34.056,131.790],s:"A",t:"周南コンビナート",b:"徳山の海側に工場群が広がります。夜景も見どころです。"},
{p:[34.003,130.949],e:[33.885,130.899],s:"T",t:"新関門トンネル（約18.7km）",b:"本州から九州へ、海の下をくぐります。1975年の開通当時は日本一長い鉄道トンネルで、1988年の青函トンネルまで首位でした。",n:"海の下は約880mだけ。ところがそこに軟らかく砕けた断層があり、工事の難所でした。",u:"https://www.jstage.jst.go.jp/article/jjseg1960/16/2/16_2_45/_article/-char/en"},
{p:[33.940,130.928],s:"T",e:[33.900,130.907],t:"もう1本の関門トンネル",b:"在来線の関門トンネルは、戦時中の1942年に開通した世界初の海底鉄道トンネルとされています。橋より爆撃に強いことも理由でした。",u:"https://www.mlit.go.jp/tagengo-db/common/001781688.pdf"},
{p:[33.840,130.795],e:[33.770,130.700],s:"T",t:"トンネルを点検する理由",b:"1999年、この先の区間でトンネルのコンクリートがはがれ落ちる事故が起き、全トンネルの点検につながりました。けが人はありませんでした。",u:"https://shippai.org/fkd/hf/HD0000130.pdf"},
{p:[33.630,130.455],s:"A",t:"福岡空港の飛行機",b:"街の中に空港があるので、着陸する飛行機がとても低く見えます。まもなく終点です。"}

,{"p": [35.31, 136.72], "s": "", "t": "謎の数字「727」の看板", "b": "田んぼの中に立つ赤い「727」の看板。美容室向けの化粧品会社「セブンツーセブン」の広告です。", "n": "1979年から新幹線沿いに出しています。何枚見つけられるか数えてみてください。", "u": "https://trafficnews.jp/post/93280/3"}
,{"p": [35.33, 136.66], "s": "E", "t": "解体が始まった「太陽の船」", "b": "長さ300mを超える黒い弓形の建物「ソーラーアーク」。旧三洋電機の太陽光発電施設です。", "n": "2026年9月ごろから約1年かけて解体する予定です。見られるのは今のうち。すでに形が変わっているかもしれません。", "u": "https://www.nagoyatv.com/news/?id=036372"}
,{"p": [35.375, 136.55], "s": "E", "t": "削られた白い山・金生山", "b": "白い岩肌がむき出しの山。大理石の産地として削られてきました。", "u": "https://trafficnews.jp/post/93280/8"}
,{"p": [35.3, 136.287], "s": "A", "t": "時速443kmを出した新幹線が眠る場所", "b": "米原駅のすぐ先の研究所に、試験車両3両の先頭車が屋外展示されています。300Xは1996年に時速443kmを記録しました。", "n": "在来線の下りでは左手に見えるという声があります。新幹線からの見え方は未確認です。", "u": "https://tabi-mag.jp/sg0446/"}
,{"p": [34.766, 135.385], "s": "E", "t": "阪神競馬場", "b": "六甲トンネルに入る前、右手に競馬場があります。", "u": "https://detail.chiebukuro.yahoo.co.jp/qa/question_detail/q13276683708"}
,{"p": [34.756, 135.425], "s": "E", "t": "伊丹空港に降りる飛行機", "b": "運がよければ、右の窓に着陸していく旅客機が見えます。", "u": "https://detail.chiebukuro.yahoo.co.jp/qa/question_detail/q13276683708"}
,{"p": [34.672, 134.999], "s": "", "t": "日本の時刻を決める線をまたぐ", "b": "明石のあたりで、日本標準時の基準になる東経135度の線を越えます。", "n": "明石には、この線の上に建つ天文科学館があります。"}
,{"p": [34.6715, 133.923], "s": "E", "t": "国鉄色の気動車がいる車庫", "b": "岡山駅の手前、右手に気動車の車庫があります。", "n": "昔ながらの色の車両が並んでいたら当たりです。", "u": "https://trafficnews.jp/questions/926"}
,{"p": [34.39, 132.75], "s": "", "t": "急に増える赤い瓦の屋根", "b": "東広島のあたりは、赤い瓦の民家が目立ちます。", "n": "トンネルの合間に、屋根の色を見てみてください。", "u": "https://yagiken.cocolog-nifty.com/yagiken_web_site/2008/11/post-cfa7.html"}
,{"p": [34.094, 131.412], "s": "E", "t": "新山口の車両基地", "b": "新山口駅の手前、右手に車両がずらりと並びます。", "n": "かつては扇形の車庫がありました。", "u": "https://www.toretabi.jp/railway_info/entry-4806.html"}
,{"p": [33.886, 130.896], "s": "A", "t": "小倉の赤い観覧車", "b": "九州に入ってすぐ、左の窓に赤い大観覧車。商業施設「チャチャタウン小倉」です。", "n": "これが見えたら、もうすぐ小倉駅です。"},
{"p": [35.322, 136.735], "s": "", "t": "木曽三川を続けて渡る", "b": "木曽川、長良川、揖斐川。大きな鉄橋を短い間に3回渡ります。", "n": "鉄橋の「ゴーッ」という音が合図です。"},
{"p": [35.325, 136.76], "s": "E", "t": "山の頂上の岐阜城", "b": "右手の遠く、金華山のてっぺんに小さく天守が見えます。", "n": "空気が澄んだ日ほど見つけやすいです。"},
{"p": [35.27, 136.265], "s": "", "t": "田んぼに立つ高い研究塔", "b": "彦根の近くに、ひょろりと高い塔。エレベーターを試験するフジテックの研究塔です。", "n": "窓のほとんどない細長い形が目印です。"},
{"p": [34.765, 134.84], "s": "", "t": "加古川の鉄橋", "b": "兵庫を代表する川のひとつ、加古川を渡ります。"},
{"p": [34.822, 134.672], "s": "A", "t": "山の上の丸い展望台", "b": "姫路駅を出てすぐ、左の小山（手柄山）の上に変わった形の展望台があります。", "n": "公園の再整備で、様子が変わっているかもしれません。"},
{"p": [34.845, 134.625], "s": "E", "t": "山の上の白いお城「白鳥城」", "b": "姫路城を過ぎたあと、右の山の上に西洋風の白いお城が現れます。テーマパーク「太陽公園」の建物です。", "n": "ドイツのノイシュバンシュタイン城がモデルで、2009年にできました。", "u": "https://www.kobe-np.co.jp/news/seiban/202304/0016294971.shtml"},
{"p": [34.59, 133.72], "s": "", "t": "高梁川を渡る", "b": "岡山県を代表する大きな川、高梁川を渡ります。"},
{"p": [34.478, 133.34], "s": "", "t": "福山の芦田川", "b": "福山の町を流れる芦田川を渡ります。"},
{"p": [34.4, 132.43], "s": "", "t": "広島の太田川放水路", "b": "広島駅を出たあと渡る広い川は、洪水を防ぐために造られた人工の川です。"},
{"p": [33.775, 130.705], "s": "", "t": "筑豊を流れる遠賀川", "b": "小倉と博多の間で、遠賀川を渡ります。", "n": "トンネルの合間の一瞬です。"}
];

// 車内の小ネタ。car: ""=N700系共通, S=N700S, A=N700A
const TN2='https://trafficnews.jp/post/';
const INSIDE=[
{c:"",t:"3人掛けの真ん中は少し広い",b:"N700系のB席は幅460mm。両隣より20mm広く、挟まれる窮屈さを和らげています。",u:TN2+'93034/2'},
{c:"",t:"窓と座席の並び",b:"窓は座席の間隔に合わせて並んでいます。先頭車は中間車より座席の間隔が少し詰まっています。数えてみてください。",u:"https://www.tetsudo.com/column/887/"},
{c:"",t:"列車番号は下りが奇数",b:"きっぷや車内表示の号数を見てください。博多方面の下りは奇数、東京方面の上りは偶数です。",u:"https://shinkansen.tabiris.com/trainnumber.html"},
{c:"A",t:"窓際の小さな吹き出し口",b:"壁と荷棚の間の奥まった所に、自分で開け閉めできる空調の吹き出し口があります。",u:"https://news.mynavi.jp/article/shinkansen-14/"},
{c:"A",t:"コンセントがある席",b:"普通車では窓側と、車両の一番前・一番後ろの席にあります。",u:"https://www.jr-odekake.net/railroad/shinkansen/nozomi/"},
{c:"S",t:"駅の手前で荷棚が明るくなる",b:"停車駅が近づくと荷棚の照明が強くなります。忘れ物に気づかせる工夫です。次の到着前に見上げてみてください。",u:TN2+'79935/2'},
{c:"S",t:"全部の席にコンセント",b:"ひじ掛けに付いています。座席を向かい合わせにしても使えます。",u:TN2+'78744'},
{c:"S",t:"天井の照明とスピーカー",b:"照明は天井を照らす間接照明。スピーカーは天井から客室の前後の壁に移りました。",u:TN2+'97259'},
{c:"S",t:"天井の小さな黒い窓",b:"増やされた防犯カメラです。非常ボタンが扱われると、映像が指令所にも送られます。",u:TN2+'97259'},
{c:"S",t:"リクライニングすると座面も沈む",b:"普通車でも、背もたれに合わせて座面が沈み込む作りです。",u:TN2+'78744/2'}
];

// 写真（Wikimedia Commons）
const PHOTOS={
"名古屋城とビールのタンク": [
"https://upload.wikimedia.org/wikipedia/commons/0/0b/Kirin_Brewery_in_Nagoya%2C_view_from_T%C5%8Dkaid%C5%8D_Shinkansen_%281967-05-08_by_Roger_W%29.jpg",
"https://commons.wikimedia.org/wiki/File:Kirin_Brewery_in_Nagoya,_view_from_T%C5%8Dkaid%C5%8D_Shinkansen_(1967-05-08_by_Roger_W).jpg",
"Roger W",
"CC BY-SA 2.0",
"新幹線の車窓（1967年）",
"これは半世紀以上前の車窓。線路のすぐ先にキリンの工場が見えます。今の建物やタンクとは違います。",
"50% 50%"
],
"清洲城": [
"https://upload.wikimedia.org/wikipedia/commons/b/b9/Kiyosu_Castle.JPG",
"https://commons.wikimedia.org/wiki/File:Kiyosu_Castle.JPG",
"Oliver Mayer",
"CC BY-SA 3.0",
"地上（城の近く）",
"黒い壁に重なる屋根の天守。車窓からは離れるぶん小さく、一瞬で通り過ぎます。",
"50% 30%"
],
"伊吹山": [
"https://thumb.wikimedia.org/wikipedia/commons/thumb/7/73/Mount_Ibuki_and_N700_Series_Shinkansen.jpg/960px-Mount_Ibuki_and_N700_Series_Shinkansen.jpg",
"https://commons.wikimedia.org/wiki/File:Mount_Ibuki_and_N700_Series_Shinkansen.jpg",
"kazu2011",
"CC BY-SA 3.0",
"線路の外（沿線）",
"田畑の向こうに、どっしりした山が大きく広がります。冬は白い雪の山になります。",
"50% 40%"
],
"彦根城": [
"https://thumb.wikimedia.org/wikipedia/commons/thumb/9/93/Hikone_Castle%2C_%E5%BD%A6%E6%A0%B9%E5%9F%8E_%E5%A4%A9%E5%AE%88_-_panoramio.jpg/960px-Hikone_Castle%2C_%E5%BD%A6%E6%A0%B9%E5%9F%8E_%E5%A4%A9%E5%AE%88_-_panoramio.jpg",
"https://commons.wikimedia.org/wiki/File:Hikone_Castle,_%E5%BD%A6%E6%A0%B9%E5%9F%8E_%E5%A4%A9%E5%AE%88_-_panoramio.jpg",
"z tanuki",
"CC BY 3.0",
"地上（城内）",
"天守を近くで見た姿。車窓からは丘の上の小さな白い点なので、早めに探してください。",
"50% 30%"
],
"東寺の五重塔": [
"https://upload.wikimedia.org/wikipedia/commons/e/ee/Toji-temple-kyoto.jpg",
"https://commons.wikimedia.org/wiki/File:Toji-temple-kyoto.jpg",
"Wikimedia Commons 投稿者",
"CC BY-SA 3.0",
"地上（境内付近）",
"黒っぽい五重の塔。街並みの上に突き出るので、見つけやすい形です。",
"50% 30%"
],
"鳥飼車両基地": [
"https://thumb.wikimedia.org/wikipedia/commons/thumb/f/fb/Torikai_Rail_Yard_from_Tokaido_Shinkansen_window_view.jpg/960px-Torikai_Rail_Yard_from_Tokaido_Shinkansen_window_view.jpg",
"https://commons.wikimedia.org/wiki/File:Torikai_Rail_Yard_from_Tokaido_Shinkansen_window_view.jpg",
"Indiana jo",
"CC BY-SA 4.0",
"新幹線の車窓",
"たくさんの線路に新幹線が並ぶ、実際の車窓からの眺めです。",
"50% 50%"
],
"六甲トンネル（約16km）": [
"https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c5/Rokko_Tunnel_02.jpg/960px-Rokko_Tunnel_02.jpg",
"https://commons.wikimedia.org/wiki/File:Rokko_Tunnel_02.jpg",
"ノボホショコロトソ",
"CC BY 4.0",
"外からトンネルの入口",
"車内からは見られない入口の姿。ここに入ると長い暗闇が続きます。",
"50% 60%"
],
"新神戸駅の下は名水の里": [
"https://thumb.wikimedia.org/wikipedia/commons/thumb/3/36/%E6%96%B0%E7%A5%9E%E6%88%B8%E9%A7%85.jpg/960px-%E6%96%B0%E7%A5%9E%E6%88%B8%E9%A7%85.jpg",
"https://commons.wikimedia.org/wiki/File:%E6%96%B0%E7%A5%9E%E6%88%B8%E9%A7%85.jpg",
"Route171",
"CC BY-SA 3.0",
"駅の外",
"山のすぐ手前にある新神戸駅。背後の緑が六甲の山です。",
"50% 50%"
],
"明石城の櫓": [
"https://thumb.wikimedia.org/wikipedia/commons/thumb/3/3d/Akashi_Castle_20200623.jpg/960px-Akashi_Castle_20200623.jpg",
"https://commons.wikimedia.org/wiki/File:Akashi_Castle_20200623.jpg",
"KishujiRapid",
"CC BY-SA 4.0",
"地上（公園）",
"石垣の左右に白い櫓が1つずつ。この「2つ並び」が目印です。",
"50% 50%"
],
"姫路城": [
"https://thumb.wikimedia.org/wikipedia/commons/thumb/b/ba/View_of_Himeji_Castle_from_Himeji_Station_2025.jpg/960px-View_of_Himeji_Castle_from_Himeji_Station_2025.jpg",
"https://commons.wikimedia.org/wiki/File:View_of_Himeji_Castle_from_Himeji_Station_2025.jpg",
"ノボホショコロトソ",
"CC BY 4.0",
"姫路駅",
"大通りのまっすぐ先に白い城。駅を通る前後の短い間が勝負です。",
"50% 50%"
],
"福山城": [
"https://thumb.wikimedia.org/wikipedia/commons/thumb/b/bb/Fushimi-Yagura_of_Fukuyama_Castle_from_platform_of_Fukuyama_Station_%28Sanyo_Shinkansen%29.jpg/960px-Fushimi-Yagura_of_Fukuyama_Castle_from_platform_of_Fukuyama_Station_%28Sanyo_Shinkansen%29.jpg",
"https://commons.wikimedia.org/wiki/File:Fushimi-Yagura_of_Fukuyama_Castle_from_platform_of_Fukuyama_Station_(Sanyo_Shinkansen).jpg",
"そらみみ",
"CC BY-SA 4.0",
"福山駅の新幹線ホーム",
"ホームから見た石垣と櫓。驚くほど近くにあります。",
"50% 40%"
],
"城跡の上の駅・三原": [
"https://thumb.wikimedia.org/wikipedia/commons/thumb/0/0d/Mihara_Station_from_site_of_Tenshu_of_Mihara_Castle_2.jpg/960px-Mihara_Station_from_site_of_Tenshu_of_Mihara_Castle_2.jpg",
"https://commons.wikimedia.org/wiki/File:Mihara_Station_from_site_of_Tenshu_of_Mihara_Castle_2.jpg",
"そらみみ",
"CC BY-SA 4.0",
"三原城の天主台跡",
"三原駅の隣にある城跡からの眺め。車窓では駅のそばの石垣を探してください。",
"50% 50%"
],
"マツダスタジアム": [
"https://thumb.wikimedia.org/wikipedia/commons/thumb/2/2d/MAZDA_Zoom-Zoom_Stadium_Hiroshima_from_the_Shinkansen.jpg/960px-MAZDA_Zoom-Zoom_Stadium_Hiroshima_from_the_Shinkansen.jpg",
"https://commons.wikimedia.org/wiki/File:MAZDA_Zoom-Zoom_Stadium_Hiroshima_from_the_Shinkansen.jpg",
"m-louis",
"CC BY-SA 2.0",
"新幹線の車窓",
"照明塔と赤いスタンドが目印。実際の車窓からの眺めです。",
"50% 50%"
],
"阪急が先に走った新幹線の線路": [
"https://thumb.wikimedia.org/wikipedia/commons/thumb/e/ea/Hankyu-Kyoto_line_on_Tokaido_Shinkansen_Bi_01.jpg/960px-Hankyu-Kyoto_line_on_Tokaido_Shinkansen_Bi_01.jpg",
"https://commons.wikimedia.org/wiki/File:Hankyu-Kyoto_line_on_Tokaido_Shinkansen_Bi_01.jpg",
"ウィキ新幹線画像プロジェクト参加中年男",
"CC BY-SA 4.0",
"地上（高架の下）",
"新幹線の高架と、あずき色の阪急電車。車窓では阪急の電車を探してください。",
"50% 60%"
],
"新関門トンネル（約18.7km）": [
"https://thumb.wikimedia.org/wikipedia/commons/thumb/2/23/Shin-Kanmon_Tunnel_Shin-SHimonoseki.JPG/960px-Shin-Kanmon_Tunnel_Shin-SHimonoseki.JPG",
"https://commons.wikimedia.org/wiki/File:Shin-Kanmon_Tunnel_Shin-SHimonoseki.JPG",
"Bsx",
"CC BY-SA 3.0",
"新下関駅",
"新下関から見たトンネル。ここから海の下へ向かいます。",
"50% 50%"
]
};
// 追加の写真
Object.assign(PHOTOS,{
"解体が始まった「太陽の船」": [
"https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e8/Solar_Ark_-_2025_Jan_1_various_17_39_51_299000.jpeg/960px-Solar_Ark_-_2025_Jan_1_various_17_39_51_299000.jpeg",
"https://commons.wikimedia.org/wiki/File:Solar_Ark_-_2025_Jan_1_various_17_39_51_299000.jpeg",
"Nesnad",
"CC BY 4.0",
"新幹線の車窓（2025年1月・解体前）",
"弓のように反った黒い壁が田んぼの向こうに現れます。解体が進み、今はこの姿ではない可能性があります。",
"50% 50%"
],
"削られた白い山・金生山": [
"https://thumb.wikimedia.org/wikipedia/commons/thumb/4/42/%E9%87%91%E7%94%9F%E5%B1%B1_-_panoramio_%281%29.jpg/960px-%E9%87%91%E7%94%9F%E5%B1%B1_-_panoramio_%281%29.jpg",
"https://commons.wikimedia.org/wiki/File:%E9%87%91%E7%94%9F%E5%B1%B1_-_panoramio_%281%29.jpg",
"shikabane taro",
"CC BY 3.0",
"地上",
"緑の山並みの中で、削られた白い部分が目立ちます。",
"50% 50%"
],
"時速443kmを出した新幹線が眠る場所": [
"https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b4/Shinkansen955-1-2.jpg/960px-Shinkansen955-1-2.jpg",
"https://commons.wikimedia.org/wiki/File:Shinkansen955-1-2.jpg",
"Orangelunchbox",
"CC BY-SA 3.0",
"展示場の敷地",
"屋根の下に、長い鼻の先頭車。一瞬なので、屋根を目印に。",
"50% 50%"
],
"謎の数字「727」の看板": [
"https://thumb.wikimedia.org/wikipedia/commons/thumb/c/cb/727_Cosmetics_Board_20160803.jpg/960px-727_Cosmetics_Board_20160803.jpg",
"https://commons.wikimedia.org/wiki/File:727_Cosmetics_Board_20160803.jpg",
"円周率3パーセント",
"CC BY-SA 4.0",
"地上（場所は別の地点）",
"白地に赤い「727」。この形を覚えておくと見つけられます。",
"50% 50%"
],
"国鉄色の気動車がいる車庫": [
"https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f7/JRW_Okayama_Diesel_Train_Ward.JPG/960px-JRW_Okayama_Diesel_Train_Ward.JPG",
"https://commons.wikimedia.org/wiki/File:JRW_Okayama_Diesel_Train_Ward.JPG",
"W0746203-1",
"CC BY-SA 3.0",
"地上（高い所から）",
"何本もの線路に、赤やクリーム色の車両が休んでいます。",
"50% 50%"
],
"小倉の赤い観覧車": [
"https://thumb.wikimedia.org/wikipedia/commons/thumb/a/ac/CHaCHa_TOWN_KOKURA.JPG/960px-CHaCHa_TOWN_KOKURA.JPG",
"https://commons.wikimedia.org/wiki/File:CHaCHa_TOWN_KOKURA.JPG",
"Kugel",
"CC BY-SA 3.0",
"地上（施設の前）",
"赤い観覧車は街の中でよく目立ちます。",
"50% 30%"
],
"日本の時刻を決める線をまたぐ": [
"https://thumb.wikimedia.org/wikipedia/commons/thumb/3/3e/2025%E5%B9%B49%E6%9C%8830%E6%97%A5%E3%81%AE%E6%98%8E%E7%9F%B3%E5%B8%82%E7%AB%8B%E5%A4%A9%E6%96%87%E7%A7%91%E5%AD%A6%E9%A4%A8%E3%81%AE%E9%A7%85%E3%81%8B%E3%82%89%E8%A6%8B%E3%81%88%E3%82%8B%E5%A4%96%E8%A6%B3.jpg/960px-2025%E5%B9%B49%E6%9C%8830%E6%97%A5%E3%81%AE%E6%98%8E%E7%9F%B3%E5%B8%82%E7%AB%8B%E5%A4%A9%E6%96%87%E7%A7%91%E5%AD%A6%E9%A4%A8%E3%81%AE%E9%A7%85%E3%81%8B%E3%82%89%E8%A6%8B%E3%81%88%E3%82%8B%E5%A4%96%E8%A6%B3.jpg",
"https://commons.wikimedia.org/wiki/File:2025%E5%B9%B49%E6%9C%8830%E6%97%A5%E3%81%AE%E6%98%8E%E7%9F%B3%E5%B8%82%E7%AB%8B%E5%A4%A9%E6%96%87%E7%A7%91%E5%AD%A6%E9%A4%A8%E3%81%AE%E9%A7%85%E3%81%8B%E3%82%89%E8%A6%8B%E3%81%88%E3%82%8B%E5%A4%96%E8%A6%B3.jpg",
"どがさん",
"CC0",
"明石の駅",
"時計のついた塔が天文科学館。新幹線の窓から見えるかは未確認です。",
"50% 50%"
],
"阪神競馬場": [
"https://thumb.wikimedia.org/wikipedia/commons/thumb/c/ca/Hanshin_race_course_07.jpg/960px-Hanshin_race_course_07.jpg",
"https://commons.wikimedia.org/wiki/File:Hanshin_race_course_07.jpg",
"Cake6",
"CC BY-SA 3.0",
"競馬場の中",
"大きなスタンドが目印です。",
"50% 50%"
],
"伊丹空港に降りる飛行機": [
"https://thumb.wikimedia.org/wikipedia/commons/thumb/0/04/ANA%E2%80%99s_A321ceo_Landing_to_Itami_Airport.jpg/960px-ANA%E2%80%99s_A321ceo_Landing_to_Itami_Airport.jpg",
"https://commons.wikimedia.org/wiki/File:ANA%E2%80%99s_A321ceo_Landing_to_Itami_Airport.jpg",
"Inahohara315",
"CC BY-SA 4.0",
"空港の近く",
"低い高さを飛ぶ機体を探してください。",
"50% 50%"
],
"新山口の車両基地": [
"https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a0/JRW_Shimonoseki-Shinyamaguchi_Train_Ward.jpg/960px-JRW_Shimonoseki-Shinyamaguchi_Train_Ward.jpg",
"https://commons.wikimedia.org/wiki/File:JRW_Shimonoseki-Shinyamaguchi_Train_Ward.jpg",
"W0746203-1",
"CC BY-SA 4.0",
"地上",
"広い線路の群れと車両が目印です。",
"50% 50%"
],
"周南コンビナート": [
"https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c2/Tokuyama_Nanyo_Plant.jpg/960px-Tokuyama_Nanyo_Plant.jpg",
"https://commons.wikimedia.org/wiki/File:Tokuyama_Nanyo_Plant.jpg",
"Gohachiyasu1214",
"CC BY-SA 4.0",
"海の側から",
"煙突とタンクが海沿いに並びます。車窓からの向きとは違います。",
"50% 50%"
],
"福岡空港の飛行機": [
"https://thumb.wikimedia.org/wikipedia/commons/thumb/8/82/Fukuoka_Airport_and_Hakata_Station_areas_Aerial_photograph.jpg/960px-Fukuoka_Airport_and_Hakata_Station_areas_Aerial_photograph.jpg",
"https://commons.wikimedia.org/wiki/File:Fukuoka_Airport_and_Hakata_Station_areas_Aerial_photograph.jpg",
"国土交通省",
"出典表示",
"上空（航空写真）",
"博多駅と滑走路はこんなに近く、低く飛ぶ飛行機が見えます。",
"50% 50%"
]
});
// 多くの人が知っている名所（初期設定では案内しない）
const FAMOUS=["清洲城", "伊吹山", "彦根城", "東寺の五重塔", "姫路城", "福山城"];
Object.assign(PHOTOS,{
"木曽三川を続けて渡る": [
"https://thumb.wikimedia.org/wikipedia/commons/thumb/1/1e/Kisogawa_Bridge_of_T%C5%8Dkaid%C5%8D_Shinkansen_and_Meishin_Expressway.JPG/960px-Kisogawa_Bridge_of_T%C5%8Dkaid%C5%8D_Shinkansen_and_Meishin_Expressway.JPG",
"https://commons.wikimedia.org/wiki/File:Kisogawa_Bridge_of_T%C5%8Dkaid%C5%8D_Shinkansen_and_Meishin_Expressway.JPG",
"Alpsdake",
"CC BY-SA 4.0",
"地上",
"長いトラスの鉄橋が続きます。",
"50% 50%"
],
"山の頂上の岐阜城": [
"https://thumb.wikimedia.org/wikipedia/commons/thumb/0/01/Gifu_Castle.jpg/960px-Gifu_Castle.jpg",
"https://commons.wikimedia.org/wiki/File:Gifu_Castle.jpg",
"Alpsdake",
"CC BY-SA 3.0",
"地上",
"車窓からは山の上の小さな点です。とがった山を目印に。",
"50% 50%"
],
"田んぼに立つ高い研究塔": [
"https://thumb.wikimedia.org/wikipedia/commons/thumb/c/cd/Fujitec_and_T%C5%8Dkaid%C5%8D_Shinkansen.jpg/960px-Fujitec_and_T%C5%8Dkaid%C5%8D_Shinkansen.jpg",
"https://commons.wikimedia.org/wiki/File:Fujitec_and_T%C5%8Dkaid%C5%8D_Shinkansen.jpg",
"Gohachiyasu1214",
"CC BY-SA 4.0",
"地上（新幹線と一緒に撮影）",
"新幹線のすぐそばに塔がそびえます。",
"50% 50%"
],
"加古川の鉄橋": [
"https://thumb.wikimedia.org/wikipedia/commons/thumb/7/7c/Kakogawa-Bridge-N700A.jpg/960px-Kakogawa-Bridge-N700A.jpg",
"https://commons.wikimedia.org/wiki/File:Kakogawa-Bridge-N700A.jpg",
"MaedaAkihiko",
"CC BY-SA 4.0",
"地上",
"広い河原と鉄橋が目印です。",
"50% 50%"
],
"山の上の丸い展望台": [
"https://thumb.wikimedia.org/wikipedia/commons/thumb/6/6c/Rotation_observatory_in_Tegarayama_02.jpg/960px-Rotation_observatory_in_Tegarayama_02.jpg",
"https://commons.wikimedia.org/wiki/File:Rotation_observatory_in_Tegarayama_02.jpg",
"Corpse Reviver",
"CC BY-SA 3.0",
"地上",
"円盤のような形を探してください。",
"50% 50%"
],
"山の上の白いお城「白鳥城」": [
"https://thumb.wikimedia.org/wikipedia/commons/thumb/d/dd/HAKUCHO-CASTLE1.JPG/960px-HAKUCHO-CASTLE1.JPG",
"https://commons.wikimedia.org/wiki/File:HAKUCHO-CASTLE1.JPG",
"Chen4",
"CC BY-SA 3.0",
"地上",
"緑の山に白い城壁と尖った屋根が目立ちます。",
"50% 50%"
],
"高梁川を渡る": [
"https://thumb.wikimedia.org/wikipedia/commons/thumb/8/8d/%E9%AB%98%E6%A2%81%E5%B7%9D_-_panoramio.jpg/960px-%E9%AB%98%E6%A2%81%E5%B7%9D_-_panoramio.jpg",
"https://commons.wikimedia.org/wiki/File:%E9%AB%98%E6%A2%81%E5%B7%9D_-_panoramio.jpg",
"OS6",
"CC BY-SA 3.0",
"地上",
"川幅の広い流れが左右に開けます。",
"50% 50%"
],
"福山の芦田川": [
"https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b9/Ashidagawa_Fukuyama.jpg/960px-Ashidagawa_Fukuyama.jpg",
"https://commons.wikimedia.org/wiki/File:Ashidagawa_Fukuyama.jpg",
"Own work",
"CC BY-SA 3.0",
"地上",
"広い河川敷が目印です。",
"50% 50%"
],
"広島の太田川放水路": [
"https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a2/%E5%A4%AA%E7%94%B0%E5%B7%9D%E6%94%BE%E6%B0%B4%E8%B7%AF%E3%81%AE%E5%A4%95%E6%97%A5_-_panoramio.jpg/960px-%E5%A4%AA%E7%94%B0%E5%B7%9D%E6%94%BE%E6%B0%B4%E8%B7%AF%E3%81%AE%E5%A4%95%E6%97%A5_-_panoramio.jpg",
"https://commons.wikimedia.org/wiki/File:%E5%A4%AA%E7%94%B0%E5%B7%9D%E6%94%BE%E6%B0%B4%E8%B7%AF%E3%81%AE%E5%A4%95%E6%97%A5_-_panoramio.jpg",
"菅野崇",
"CC BY-SA 3.0",
"地上（夕方）",
"まっすぐで幅の広い水面が見えます。",
"50% 50%"
],
"筑豊を流れる遠賀川": [
"https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d3/%E9%81%A0%E8%B3%80%E5%B7%9D_-_panoramio.jpg/960px-%E9%81%A0%E8%B3%80%E5%B7%9D_-_panoramio.jpg",
"https://commons.wikimedia.org/wiki/File:%E9%81%A0%E8%B3%80%E5%B7%9D_-_panoramio.jpg",
"shikabane taro",
"CC BY 3.0",
"地上",
"ゆったりした川と広い河原が目印です。",
"50% 50%"
]
});
// 長いトンネル [名前, 長さm, 目印の駅, 駅からのkm（入口の目安）, 苦労や小話, 出典]
const TUNNELS=[
["六甲",16250,"新大阪",13,"六甲山地の花崗岩と断層を貫く工事は、軟らかい岩と湧き水で難航しました。1970年に貫通し、当時の鉄道トンネル日本一でした。","https://gauss0.livedoor.blog/archives/30731889.html"],
["神戸",7970,"新神戸",0.3,"新神戸駅を出るとすぐに入ります。六甲の山すそを抜けます。",""],
["備後",8900,"新尾道",0.8,"安芸トンネルに次ぐ、広島県内で2番目に長い新幹線トンネルです。","https://www.hatosan.com/utc/tnk50.html"],
["安芸",13030,"東広島",5,"地下の断層でもろくなった地層があり、9通りのルートを比べて場所を決めました。5つの工区に分けて掘り、1975年の博多開業にぎりぎり間に合いました。","https://ja.wikipedia.org/wiki/%E5%AE%89%E8%8A%B8%E3%83%88%E3%83%B3%E3%83%8D%E3%83%AB"],
["己斐",6000,"広島",2.5,"広島の街を出ると、西の山へ入っていきます。","https://www.jstage.jst.go.jp/article/jjseg1960/12/1/12_1_51/_pdf"],
["五日市",6700,"広島",9.5,"己斐トンネルに続く長いトンネルです。","https://www.jstage.jst.go.jp/article/jjseg1960/12/1/12_1_51/_pdf"],
["新欽明路",6000,"新岩国",1,"山口県の山を抜けるトンネルです。","https://www.jstage.jst.go.jp/article/jjseg1960/12/1/12_1_51/_pdf"],
["新関門",18713,"新下関",1,"関門海峡の下を通る海底トンネル。山陽新幹線でいちばん長く、1975年に開通しました。","https://www.hatosan.com/utc/tnk50.html"],
["北九州",11747,"小倉",0.5,"小倉を出るとすぐの長いトンネル。1970年に着工し、1975年に使い始めました。","https://www.japan-tunnel.org/files/images/data_longest_tunnel.pdf"],
["福岡",8488,"博多",-20,"1999年、このトンネルでコンクリートの塊が走行中の列車に落ち、全線で緊急点検が行われました。","https://ja.wikipedia.org/wiki/%E5%B1%B1%E9%99%BD%E6%96%B0%E5%B9%B9%E7%B7%9A"]];
