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
{p:[34.745,135.440],e:[34.7063,135.196],s:"T",t:"六甲トンネル（約16km）",b:"1972年の開業当時、日本の鉄道で最も長いトンネルでした。当時は世界でも3番目の長さです。",n:"2017年には、中に温泉由来とみられる湯気がこもって新幹線が止まったことがあります。近くには有馬温泉があります。",u:"https://www.j-cast.com/2017/03/02292116.html"},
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
