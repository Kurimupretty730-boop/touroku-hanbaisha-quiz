let Q = window.QUIZ_BANKS?.okayama || window.QUIZ_QUESTIONS;
const K = 'touroku720_v1';
const OKAYAMA_CHAPTER_ORDER = [1, 2, 4, 3, 5];
const KUMAMOTO_CHAPTER_ORDER = [1, 2, 3, 4, 5];
function regionKey(){ return S?.currentRegion==='kumamoto'?'kumamoto':'okayama'; }
function regionLabel(){ return regionKey()==='kumamoto'?'熊本版':'岡山版'; }
function chapterOrder(){ return regionKey()==='kumamoto'?KUMAMOTO_CHAPTER_ORDER:OKAYAMA_CHAPTER_ORDER; }
function sessionRegion(s){ return s?.region || 'okayama'; }

const KANPO_CATEGORIES = [
  {name:'かぜ',items:[
    ['麻黄湯（まおうとう）','インフルエンザに効くので、体力充実、寒気、体のふしぶしが痛む'],
    ['葛根湯（かっこんとう）','かぜの初期、肩こり、筋肉痛（体力中等度以上）'],
    ['小柴胡湯（しょうさいことう）','食欲不振、口の苦み、舌に白苔（はくたい）（体力中等度）'],
    ['半夏厚朴湯（はんげこうぼくとう）','のどのつかえ（体力中等度をめやす）'],
    ['麦門冬湯（ばくもんどうとう）','喉を潤すイメージ。たんが切れにくいとか咽頭の乾燥感とか。（冬とついているので水で潤すイメージ）（体力中等度以下）'],
    ['柴胡桂枝湯（さいこけいしとう）','かぜの中期以降。体力中等度又はやや虚弱（ケイシときたら体が弱い人）'],
    ['小青竜湯（しょうせいりゅうとう）','うすい水様の痰、アレルギー性鼻炎（体力中等度またはやや虚弱）'],
    ['桂枝湯（けいしとう）','体力虚弱、汗が出る人のかぜの初期（葛根湯と麻黄湯は汗がでていたら使えない）'],
    ['香蘇散（こうそさん）','体力虚弱、神経過敏で気分がふさぐ']
  ]},
  {name:'鎮痛',items:[
    ['芍薬甘草湯（しゃくやくかんぞうとう）','こむらがえり（体力に関わらず）'],
    ['薏苡仁湯（よくいにんとう）','関節や筋肉のはれや痛み（体力中等度）'],
    ['麻杏薏甘湯（まきょうよくかんとう）','いぼ、手足のあれ（体力中等度）'],
    ['疎経活血湯（そけいかっけつとう）','血を活性化させるからしびれに効く。（体力中等度）'],
    ['釣藤散（ちょうとうさん）','慢性高血圧（体力に関わらない）（ちょうとうさん＝とうさんは高血圧）'],
    ['当帰四逆加呉茱萸生姜湯（とうきしぎゃくかごしゅゆしょうきょうとう）','手足の冷えを感じ、下肢の冷え（体力中等度以下）'],
    ['呉茱萸湯（ごしゅゆとう）','しゃっくり（体力中等度以下）'],
    ['桂枝加朮附湯（けいしかじゅつぶとう）','体力虚弱、手足が冷える、尿量が少ない'],
    ['桂枝加苓朮附湯（けいしかりょうじゅつぶとう）','手足が冷えてこわばり（体力虚弱）']
  ]},
  {name:'胃',items:[
    ['平胃散（へいいさん）','胃がもたれて消化が悪い、下痢（体力中等度以上）'],
    ['安中散（あんちゅうさん）','腹部筋肉が弛緩する傾向、神経性胃炎（体力中等度以下）'],
    ['六君子湯（りっくんしとう）','体力中等度以下、食欲がなく、みぞおちがつかえて疲れやすい'],
    ['人参湯（にんじんとう）','体力虚弱、疲れやすくて手足が冷える。']
  ]},
  {name:'腸',items:[
    ['大黄甘草湯（だいおうかんぞうとう）','便秘（大黄牡丹皮湯とひっかけ注意）（大便歓迎とう）（体力に関わらず）'],
    ['大黄牡丹皮湯（だいおうぼたんぴとう）','便秘しがちなものの月経不順（体力中等度以上）'],
    ['桂枝加芍薬湯（けいしかしゃくやくとう）','しぶり腹（体力中等度以下）'],
    ['麻子仁丸（ましにんがん）','ときに便が硬く塊状なものの便秘（コロコロの便、マシンガンで覚える）（体力中等度以下）']
  ]},
  {name:'心臓',items:[
    ['苓桂朮甘湯（りょうけいじゅつかんとう）','めまい、ふらつきがあり（体力中等度以下）']
  ]},
  {name:'血圧',items:[
    ['三黄瀉心湯（さんおうしゃしんとう）','便秘傾向＋高血圧の随伴症状（体力中等度以上）'],
    ['七物降下湯（しちもつこうかとう）','高血圧に伴う随伴症状（体力中等度以下）']
  ]},
  {name:'痔',items:[
    ['乙字湯（おつじとう）','いぼ痔、切れ痔（体力中等度以上）'],
    ['芎帰膠艾湯（きゅうききょうがいとう）','痔出血（体力中等度以下）']
  ]},
  {name:'頻尿・排尿',items:[
    ['猪苓湯（ちょれいとう）','体力にかかわらない、排尿痛'],
    ['竜胆瀉肝湯（りゅうたんしゃかんとう）','尿の濁り（体力中等度以上）'],
    ['牛車腎気丸（ごしゃじんきがん）','四肢が冷えて、尿量減少（体力中等度以下）'],
    ['八味地黄丸（はちみじおうがん）','四肢が冷える、尿量減少や多尿（体力中等度以下）'],
    ['六味丸（ろくみがん）','手足がほてる（体力中等度以下）']
  ]},
  {name:'月経・更年期障害',items:[
    ['桂枝茯苓丸（けいしぶくりょうがん）','のぼせて足冷え。顔は暑いのに足は冷える。（比較的体力あり）'],
    ['桃核承気湯（とうかくじょうきとう）','のぼせて便秘（体力中等度以上）'],
    ['温清飲（うんせいいん）','皮膚はかさかさ（体力中等度）'],
    ['五積散（ごしゃくさん）','感冒に適す（風邪に効く）（体力中等度またはやや虚弱）'],
    ['温経湯（うんけいとう）','月経困難＋こしけ（おりもの）（体力中等度以下）'],
    ['加味逍遙散（かみしょうようさん）','精神系、精神不安やいらだち（体力中等度以下）'],
    ['柴胡桂枝乾姜湯（さいこけいしかんきょうとう）','更年期障害＋かぜの後期（体力中等度以下）'],
    ['当帰芍薬散（とうきしゃくやくさん）','冷えや水分の巡りの悪さに（体力虚弱）'],
    ['四物湯（しもつとう）','体力虚弱、冷え性、皮膚の乾燥、色艶の悪い（血の気が引いている人）']
  ]},
  {name:'皮膚',items:[
    ['茵蔯蒿湯（いんちんこうとう）','便秘するものの蕁麻疹＋口内炎（体力中等度以上）'],
    ['消風散（しょうふうさん）','皮膚疾患＋分泌物が多く＋局所の熱感（体力中等度以上）'],
    ['十味敗毒湯（じゅうみはいどくとう）','化膿性皮膚疾患（体力中等度）'],
    ['当帰飲子（とうきいんし）','分泌物の少ない（体力中等度以下）']
  ]},
  {name:'鼻',items:[
    ['葛根湯加川芎辛夷（かっこんとうかせんきゅうしんい）','鼻づまり、蓄膿症、発汗傾向の著しい人に不向き（比較的体力あり）'],
    ['荊芥連翹湯（けいがいれんぎょうとう）','皮膚の色が浅黒く（体力中等度以上）'],
    ['辛夷清肺湯（しんいせいはいとう）','濃い鼻汁（体力中等度以上）'],
    ['小青竜湯（しょうせいりゅうとう）','うすい水様の痰、アレルギー性鼻炎（体力中等度またはやや虚弱）']
  ]},
  {name:'滋養強壮',items:[
    ['十全大補湯（じゅうぜんたいほとう）','体力虚弱なものの病後・術後の体力低下（体力虚弱）'],
    ['補中益気湯（ほちゅうえっきとう）','体力虚弱で元気がなく、胃腸の働きが衰えて（体力虚弱）']
  ]},
  {name:'神経質など',items:[
    ['柴胡加竜骨牡蛎湯（さいこかりゅうこつぼれいとう）','精神不安があって、便秘（体力中等度以上）'],
    ['抑肝散（よくかんさん）','精神が高ぶり、イライラの不眠症（攻撃的な感情を抑える・カンとついてるから癇癪を抑えるイメージ）（体力中等度をめやす）'],
    ['抑肝散加陳皮半夏（よくかんさんかちんぴはんげ）','イライラ（体力中等度をめやす）'],
    ['酸棗仁湯（さんそうにんとう）','心身が疲れ、精神不安、不眠（疲れているのに寝れない）（体力中等度以下）'],
    ['加味帰脾湯（かみきひとう）','心身が疲れ、血色が悪く、熱感を伴う（体力中等度以下）'],
    ['桂枝加竜骨牡蛎湯（けいしかりゅうこつぼれいとう）','疲れやすく興奮しやすい人の不眠症（寝られない焦り、物音が気になって寝られない）（体力中等度以下）']
  ]},
  {name:'疳',items:[
    ['小建中湯（しょうけんちゅうとう）','小児虚弱体質（体力虚弱）']
  ]},
  {name:'咳と痰',items:[
    ['甘草湯（かんぞうとう）','外用では痔・脱肛の痛み（体力に関わらず）'],
    ['五虎湯（ごことう）','咳が強く出る人。（虎のようにゴホゴホと吠えるイメージ）（体力中等度以上）'],
    ['麻杏甘石湯（まきょうかんせきとう）','喉が乾く人の咳（かん「せき」だから咳）（体力中等度以上）'],
    ['神秘湯（しんぴとう）','痰が少ないものの小児喘息（体力中等度）'],
    ['半夏厚朴湯（はんげこうぼくとう）','のどのつかえ（体力中等度をめやす）'],
    ['柴朴湯（さいぼくとう）','咽喉・食道部の異物感＋のどのつかえの記載なし（体力中等度）'],
    ['麦門冬湯（ばくもんどうとう）','喉を潤すイメージ。たんが切れにくいとか咽頭の乾燥感とか。（冬とついているので水で潤すイメージ）（体力中等度以下）']
  ]},
  {name:'喉の痛み',items:[
    ['桔梗湯（ききょうとう）','ときに咳が出るものの扁桃炎（体力に関わらず）'],
    ['駆風解毒散（くふうげどくさん）・駆風解毒湯（くふうげどくとう）','喉が腫れて痛む扁桃炎（体力に関わらず）'],
    ['響声破笛丸（きょうせいはてきがん）','しわがれ声（体力に関わらず）'],
    ['白虎加人参湯（びゃっこかにんじんとう）','熱感と口渇が強いものの喉の渇き（体力中等度以上）']
  ]},
  {name:'肥満',items:[
    ['防風通聖散（ぼうふうつうしょうさん）','体力充実、腹部に皮下脂肪が多く、便秘（ダイエットの漢方）'],
    ['大柴胡湯（だいさいことう）','体力充実、腹部からみぞおちにかけて苦しい、肥満症（ストレス太り）'],
    ['防已黄耆湯（ぼういおうぎとう）','体力中等度以下、汗をかきやすい、肥満、むくみ（水太り系の人向け）']
  ]},
  {name:'その他',items:[
    ['黄連解毒湯（おうれんげどくとう）','二日酔い、鼻出血（体力中等度以上）'],
    ['清上防風湯（せいじょうぼうふうとう）','赤鼻（酒さ）、にきび（体力中等度以上）']
  ]}
];


const SHOYAKU_CATEGORIES = [
  {name:'強心薬', importance:'最重要', stars:'★★★★★', items:[
    ['センソ（蟾酥）','ヒキガエル科のシナヒキガエル等の毒腺の分泌物','微量で強い強心作用があり、1日容量5mgを超えると劇薬'],
    ['ジャコウ（麝香）','シカ科のジャコウジカの雄の麝香腺分泌物','強心作用、呼吸中枢を刺激して呼吸機能を高めたり意識をはっきりさせる。小児の疳にも'],
    ['ゴオウ（牛黄）','ウシ科のウシの胆嚢中に生じた結石','強心作用、末梢血管拡張による血圧低下、興奮を鎮める。小児の疳にも'],
    ['ロクジョウ（鹿茸）','シカ科のマンシュウアカジカ又はマンシュウジカの雄のまだ角化していない、又はわずかに角化した幼角','強心作用、強壮、血行促進'],
    ['シンジュ','ウグイスガイ科のアコヤガイ、シンジュガイ又はクロチョウガイ等の外套膜組成中に病的に形成された顆粒状物質','鎮静作用'],
    ['リュウノウ','フタバガキ科リュウノウジュの樹幹に析出する精油の結晶','中枢神経系の刺激作用による気つけの効果']
  ]},
  {name:'漢方処方製剤の構成生薬', importance:'重要', stars:'★★★★', items:[
    ['カンゾウ','マメ科のGlycyrrhiza uralensis Fischer又はGlycyrrhiza glabra Linnéの根及びストロンで、ときには周皮を除いたもの（皮去りカンゾウ）','グリチルリチン酸による抗炎症作用、気道粘膜の分泌促進作用、健胃作用。\n1日最大服用量がカンゾウとして1g以上となる製品は長期連用を避ける'],
    ['マオウ','マオウ科のEphedra sinica Stapf、Ephedra intermedia Schrenk et C. A. Meyer又はEphedra equisetina Bungeの地上茎','気管支拡張、発汗促進、尿量増加（利尿）。\nエフェドリンの依存性あり、交感神経系への刺激作用'],
    ['ダイオウ','タデ科のRheum palmatum Linné、Rheum tanguticum Maximowicz、Rheum officinale Baillon、Rheum coreanum Nakai又はそれらの種間雑種の、通例、根茎','センノシドを含む大腸刺激性瀉下作用。\n授乳×（乳児に下痢）']
  ]},
  {name:'代表的な生薬8つ', importance:'重要', stars:'★★★★', items:[
    ['ブシ','キンポウゲ科のハナトリカブト又はオクトリカブトの塊根','血液循環改善'],
    ['カッコン','マメ科のクズの周皮を除いた根','解熱、鎮痙'],
    ['サイコ','セリ科のミシマサイコの根','抗炎症、鎮痛、解熱'],
    ['ボウフウ','セリ科のSaposhnikovia divaricata Schischkinの根及び根茎','発汗、解熱、鎮痛、鎮痙'],
    ['ショウマ','キンポウゲ科のCimicifuga dahurica Maximowicz、Cimicifuga heracleifolia Komarov、Cimicifuga foetida Linné又はサラシナショウマの根茎','発汗、解熱、解毒、消炎'],
    ['ブクリョウ','サルノコシカケ科のマツホドの菌核で外層をほとんど除いたもの','利尿、健胃、鎮静'],
    ['レンギョウ','モクセイ科のレンギョウの果実','鎮痛、抗菌'],
    ['サンザシ','バラ科のサンザシ又はオオミサンザシの偽果をそのまま、又は縦切若しくは横切したもの','健胃、消化促進']
  ]},
  {name:'小児鎮静薬', importance:'重要', stars:'★★★★', items:[
    ['レイヨウカク','ウシ科のサイカレイヨウ等の角','緊張興奮を鎮める'],
    ['ジンコウ','ジンチョウゲ科のジンコウ、その他の同属植物の材、特にその辺材の材質中に黒色の樹脂が沈着した部分を採取したもの','鎮静、健胃、強壮']
  ]},
  {name:'婦人薬', importance:'重要', stars:'★★★★', items:[
    ['ボタンピ','ボタン科のボタンの根皮','鎮痛・鎮静・鎮痙作用、内臓の痛みを取る'],
    ['サフラン','あやめ科のサフラン','鎮痛、鎮静作用、月経を促す作用'],
    ['コウブシ','カヤツリグサ科のハマスゲの根茎','鎮静、鎮痛作用、月経を促す作用'],
    ['センキュウ','セリ科のセンキュウの根茎を、通例、湯通ししたもの','血行を改善し、血色不良や冷えの症状を緩和、強壮、鎮静、鎮痛等の作用'],
    ['トウキ','セリ科のトウキ又はホッカイトウキの根を、通例、湯通ししたもの','血行を改善し、血色不良や冷えの症状を緩和、強壮、鎮静、鎮痛などの作用'],
    ['ジオウ','ゴマノハグサ科のアカヤジオウなどの根またはそれを蒸したもの','血行を改善し、血色不良や冷えの症状を緩和、強壮、鎮静、鎮痛等の作用']
  ]},
  {name:'泌尿器の薬', importance:'中', stars:'★★★', items:[
    ['ウワウルシ','ツツジ科のクマコケモモの葉','利尿作用、尿路消毒成分']
  ]},
  {name:'胃腸薬', importance:'中', stars:'★★★', items:[
    ['オウバク','ミカン科のキハダ又はPhellodendron chinense Schneiderの周皮を除いた樹皮','苦みによる健胃'],
    ['オウレン','キンポウゲ科のオウレン、Coptis chinensis Franchet、Coptis deltoidea C. Y. Cheng et Hsiao又はCoptis teeta Wallichの根をほとんど除いた根茎','苦みによる健胃'],
    ['センブリ','リンドウ科のセンブリの開花期の全草','苦みによる健胃'],
    ['ケイヒ','クスノキ科のCinnamomum cassia J. Preslの樹皮又は周皮の一部を除いた樹皮','香りによる健胃'],
    ['センナ、センノシド','マメ科のCassia angustifolia Vahl又はCassia acutifolia Delileの小葉','大腸刺激瀉下作用。センノシドはセンナから抽出'],
    ['シャクヤク','ボタン科のシャクヤクの根','鎮痛・鎮痙作用'],
    ['ケツメイシ','マメ科のエビスグサ又はCassia tora Linnéの種子','整腸'],
    ['ゲンノショウコ','フウロソウ科のゲンノショウコの地上部','整腸']
  ]},
  {name:'鎮咳去痰薬', importance:'中', stars:'★★★', items:[
    ['キョウニン','バラ科のホンアンズ、アンズ等の種子','呼吸中枢、咳嗽中枢を鎮静'],
    ['ナンテンジツ','メギ科のシロミナンテン（シロナンテン）またはナンテンの果実','知覚神経・末梢運動神経に作用（咳止め）'],
    ['ゴミシ','マツブサ科のチョウセンゴミシの果実','鎮咳'],
    ['シャゼンソウ','オオバコ科のオオバコの花期の全草','去痰'],
    ['セキサン','ヒガンバナ科のヒガンバナ鱗茎','去痰'],
    ['バクモンドウ','ユリ科のジャノヒゲの根の膨大部','鎮咳、去痰、滋養強壮']
  ]},
  {name:'解熱鎮痛薬', importance:'中', stars:'★★★', items:[
    ['ジリュウ','フトミミズ科のPheretima aspergillum Perrier又はその近縁動物','熱さまし、解熱']
  ]},
  {name:'歯や口の中に使う生薬', importance:'低', stars:'★★', items:[
    ['カミツレ','キク科のカミツレの頭花','抗炎症、抗菌、発汗'],
    ['ラタニア','クラメリア科のクラメリア・トリアンドラ及びその同属植物の根','収斂作用'],
    ['ミルラ','カンラン科のミルラノキなどの植物の外部の傷口から流出して凝固した樹脂','収斂作用、抗菌作用']
  ]}
];
let shoyakuDraft=null;
let shoyakuSavedIndex=null;
let shoyakuDirty=false;
let shoyakuOnlyNg=false;
let shoyakuRandom=false;
let shoyakuRandomItems=[];
let shoyakuRevealed=new Set();
function shoyakuKey(label){return label.trim();}

let kanpoDraft=null;
let kanpoSavedIndex=null;
let kanpoDirty=false;
let kanpoOnlyNg=false;
let kanpoRandom=false;
let kanpoRandomItems=[];
let kanpoRevealed=new Set();
function kanpoKey(label){ return label.replace(/（.*$/,'').trim(); }
let S = load();
Q = window.QUIZ_BANKS?.[regionKey()] || window.QUIZ_QUESTIONS;
let cur = null;
let page = 'home';
let pendingExit = null;

const $ = s => document.querySelector(s);
const $$ = s => [...document.querySelectorAll(s)];

function blank(){
  return {currentRegion:'okayama',progress:{}, modeSessions:{}, savedSessions:[], active:null, kanpoProgress:{}, shoyakuProgress:{}};
}
function load(){
  try{return Object.assign(blank(), JSON.parse(localStorage.getItem(K)||'{}'));}
  catch{return blank();}
}
function save(){
  try{
    localStorage.setItem(K,JSON.stringify(S));
    return true;
  }catch{
    if(!$('#saveWarning')) document.body.insertAdjacentHTML('afterbegin','<div id="saveWarning" role="alert">保存できませんでした。閉じる前に設定から進捗を書き出してください。</div>');
    return false;
  }
}
// 学習中は active 自体を保存し、再読込時だけホームの再開枠へ移す。
function parkQuiz(){
  if(!S.active) return;
  if(S.active.ids?.length && !S.active.completed) S.resume=S.active;
  S.active=null;
}
function resumeInfo(a){
  const region=sessionRegion(a)==='kumamoto'?'熊本版':'岡山版';
  const name=region+' ｜ '+modeName(a.type);
  if(a.type.endsWith('Memory')){
    const marks=Object.values(a.progress);
    return [name,(a.random?'ランダム':'カテゴリ順')+(a.onlyNg?'・×のみ':''),
      `○ ${marks.filter(x=>x==='ok').length}　× ${marks.filter(x=>x==='ng').length}`];
  }
  const results=Object.values(a.answers||{});
  const correct=results.filter(x=>x.correct).length;
  return [name,savedLabel(a),`${a.index+1} / ${a.ids.length}問目　正解 ${correct}問・不正解 ${results.length-correct}問`];
}
function renderResume(){
  if(!S.resume)return;
  const [name,label,stats]=resumeInfo(S.resume);
  $('#home').insertAdjacentHTML('afterbegin',`<section class="card resumeCard">
    <h2>前回の続きから</h2><b>${esc(name)}</b><div>${esc(label)}</div>
    <p>${esc(stats)}</p><button class="btn primary" id="resumeAuto">▶ 続きから再開する</button>
    <div class="small">このブラウザに最新の1件を自動保存</div></section>`);
  $('#resumeAuto').onclick=()=>restoreSession(S.resume,S.resume.fromSaved);
}
function beforeStart(start){
  const a=S.resume;
  if(!a)return start();
  const modal=document.createElement('div');
  modal.className='modal show';
  modal.innerHTML=`<div class="modalbox" role="dialog" aria-modal="true" aria-label="途中の学習">
    <h2>途中の学習があります</h2><p>${resumeInfo(a).map(esc).join('<br>')}</p>
    <p class="small">保存すると「保存した学習」に別の記録として残ります。破棄しても回答履歴と手動保存は残ります。</p>
    <div class="exitChoices"><button class="btn primary" id="keepGoing">前回の続きから</button>
    <button class="btn" id="archiveAuto">保存して新しく始める</button>
    <button class="btn" id="discardAuto">破棄して新しく始める</button>
    <button class="btn" id="cancelStart">キャンセル</button></div></div>`;
  document.body.appendChild(modal);
  $('#cancelStart').onclick=()=>modal.remove();
  $('#keepGoing').onclick=()=>{modal.remove();restoreSession(a,a.fromSaved);};
  function proceed(){modal.remove();delete S.resume;start();}
  $('#discardAuto').onclick=proceed;
  $('#archiveAuto').onclick=()=>{
    const copy=JSON.parse(JSON.stringify(a));
    delete copy.fromSaved;
    if(copy.type.endsWith('Memory')){
      copy.label=savedLabel(copy);
      copy.positionLabel=resumeInfo(copy).slice(1).join('　');
      copy.savedAt=Date.now();
      S.savedSessions.push(copy);
    }else saveSession(copy);
    if(!save()){S.savedSessions.pop();return;}
    proceed();
  };
  $('#keepGoing').focus();
}

function rememberMemory(){
  if(page!=='kanpo' && page!=='shoyaku')return;
  if(!$('#'+page+' .kanpoTop'))return;
  const k=page==='kanpo';
  S.resume={
    type:page+'Memory',region:regionKey(),progress:k?kanpoDraft:shoyakuDraft,
    fromSaved:k?kanpoSavedIndex:shoyakuSavedIndex,dirty:k?kanpoDirty:shoyakuDirty,
    random:k?kanpoRandom:shoyakuRandom,onlyNg:k?kanpoOnlyNg:shoyakuOnlyNg,
    order:(k?kanpoRandomItems:shoyakuRandomItems).map(x=>x.rid),
    revealed:[...(k?kanpoRevealed:shoyakuRevealed)],scroll:window.scrollY
  };
  return save();
}
function restoreMemory(a,i){
  const k=a.type==='kanpoMemory';
  const entries=new Map((k?allKanpoEntries():allShoyakuEntries()).map(x=>[x.rid,x]));
  const order=a.order.map(id=>entries.get(id)).filter(Boolean);
  const progress={...a.progress};
  if(k){
    kanpoDraft=progress;kanpoSavedIndex=i;kanpoDirty=a.dirty;
    kanpoRandom=a.random;kanpoOnlyNg=a.onlyNg;kanpoRandomItems=order;
    kanpoRevealed=new Set(a.revealed);renderKanpo();
  }else{
    shoyakuDraft=progress;shoyakuSavedIndex=i;shoyakuDirty=a.dirty;
    shoyakuRandom=a.random;shoyakuOnlyNg=a.onlyNg;shoyakuRandomItems=order;
    shoyakuRevealed=new Set(a.revealed);renderShoyaku();
  }
  window.scrollTo(0,a.scroll||0);
  rememberMemory();
}
let scrollTimer;
function rememberScroll(){
  clearTimeout(scrollTimer);
  if((page==='kanpo'||page==='shoyaku') && S.resume?.type===page+'Memory' && S.resume.scroll!==scrollY){
    S.resume.scroll=scrollY;
    save();
  }
}
window.addEventListener('scroll',()=>{
  if(page!=='kanpo'&&page!=='shoyaku')return;
  clearTimeout(scrollTimer);
  scrollTimer=setTimeout(rememberScroll,160);
},{passive:true});
window.addEventListener('pagehide',rememberScroll);
document.addEventListener('visibilitychange',()=>{if(document.hidden)rememberScroll();});

function rec(id){
  const r=S.progress[id] || (S.progress[id]={attempts:[], weakState:null});
  if(!Array.isArray(r.attempts)) r.attempts=[];
  if(!('weakState' in r)) r.weakState=null;
  return r;
}
function effWeak(q){
  const r=S.progress[q.id];
  if(!r) return false;
  if(typeof r.weakState==='boolean') return r.weakState;
  // 旧版データからの移行用。新しく解答した時点で weakState に置き換わる。
  return !!(r.manualWeak || r.manualStatus==='unmastered' || r.attempts.some(a=>a.type!=='correct'));
}
function lastCorrect(q){
  const r=S.progress[q.id];
  return !!(r?.attempts?.length && r.attempts.at(-1).type==='correct');
}
function renderStats(){
  let seen=0,cor=0,w=0;
  Q.forEach(q=>{
    const r=S.progress[q.id];
    if(r?.attempts?.length){seen++; if(r.attempts.at(-1).type==='correct') cor++;}
    if(effWeak(q)) w++;
  });
  $('#seen').textContent=seen;
  $('#correct').textContent=cor;
  $('#weak').textContent=w;
  $('#pbar').style.width=(seen/Q.length*100)+'%';
}
function chapterName(ch){ return ['','第1章','第2章','第3章','第4章','第5章'][ch]; }
function setPage(p){
  page=p;
  ['home','quiz','listPage','kanpo','shoyaku'].forEach(x=>$('#'+x).classList.add('hidden'));
  $('#'+p).classList.remove('hidden');
  $('#regionSwitch')?.classList.toggle('hidden',p!=='home');
  $('#tabHome').classList.toggle('active',p==='home');
  $('#tabWeak').classList.toggle('active',p==='listPage');
}
function courseKey(type,year,chapter){ return `${type}|${year}|${chapter}`; }
function availableYears(){ return [...new Set(Q.map(q=>q.year))].sort((a,b)=>a-b); }

function syncRegionUI(){
  $('.brand h1').textContent=`登録販売者｜${availableYears().length}年${Q.length}問`;
  const r=regionKey();
  $('#regionOkayama')?.classList.toggle('active',r==='okayama');
  $('#regionKumamoto')?.classList.toggle('active',r==='kumamoto');
  if($('#verifyStatus')){
    $('#verifyStatus').textContent=r==='kumamoto'
      ?`✓ 熊本版：九州・沖縄エリアの提供テキストから${Q.length}問を収録。問題・正答・解説は提供テキストを使用。`
      :'✓ 岡山版：公式解答PDFから作成：720 / 720問。起動時に正答キーを自動照合。';
  }
}
function switchRegion(r){
  if(r!=='okayama'&&r!=='kumamoto')return;
  if(r===regionKey())return;
  S.currentRegion=r;
  S.active=null;
  Q=window.QUIZ_BANKS[r];
  save();
  syncRegionUI();
  renderHome();
}
function renderHome(){
  parkQuiz();
  window.scrollTo(0,0);
  setPage('home'); syncRegionUI(); renderStats(); $('#scope').textContent=`${regionLabel()}・全${Q.length}問`;
  $('#home').innerHTML=`
    <div class="card">
      <h2 style="margin-top:0">学習モード</h2>
      <div class="homegrid">
        <button class="modecard" id="normal"><h3>通常学習</h3><p>年度・章を選んで順番に学習。ここから開始した場合は毎回1問目から始まります。</p></button>
        <button class="modecard" id="parallel"><h3>平行モード</h3><p>選んだ年度の同じ章・同じ問番号を続けて比較します。</p></button>
        <button class="modecard" id="test"><h3>テストモード</h3><p>選んだ年度を本番順に解き、年度ごとに章別正答率と合格判定を確認できます。</p></button>
        <button class="modecard kanpoModeCard" id="kanpoMode"><h3>🌿 漢方暗記モード</h3><p>漢方を一覧で確認。解説をタップで表示し、○・×を自分で付けて反復できます。</p></button>
        <button class="modecard shoyakuModeCard" id="shoyakuMode"><h3>🌱 生薬暗記モード</h3><p>生薬を一覧で確認。起源と作用を別々に開き、○・×で反復できます。</p></button>
      </div>
    </div>
    <div class="card"><h3 style="margin-top:0">保存した学習</h3><div id="saved"></div></div>`;
  renderResume();
  $('#normal').onclick=chooseNormal;
  $('#parallel').onclick=chooseParallel;
  $('#test').onclick=chooseTest;
  $('#kanpoMode').onclick=()=>beforeStart(startKanpo);
  $('#shoyakuMode').onclick=()=>beforeStart(startShoyaku);
  renderSaved();
}

function modeName(type){
  return ({normal:'通常',parallel:'平行',test:'テスト',review:'復習',kanpoMemory:'漢方暗記',shoyakuMemory:'生薬暗記'})[type]||type;
}
function savedLabel(a){
  if(['normal','parallel','test'].includes(a.type)){
    const years=a.years || (a.year && a.year!=='all' ? [+a.year] : []);
    const label=years.length ? `令和${years.map(y=>y===1?'元':y).join('・')}年度` : '全年度';
    if(a.type==='test') return label;
    return label+'・'+(a.chapter==='all'?'全章':chapterName(+a.chapter));
  }
  if(a.type==='review') return a.reviewLabel||'復習';
  if(a.type==='kanpoMemory') return '漢方暗記・保存記録';
  if(a.type==='shoyakuMemory') return '生薬暗記・保存記録';
  return '';
}
function renderSaved(){
  const el=$('#saved');
  const rows=S.savedSessions.map((s,i)=>({s,i})).filter(({s})=>
    s.type==='kanpoMemory'||s.type==='shoyakuMemory'||sessionRegion(s)===regionKey()
  );
  if(!rows.length){el.innerHTML='<p class="small">保存した学習はありません。</p>';return;}
  el.innerHTML=rows.map(({s,i})=>`
    <div class="savedRow">
      <button class="listItem savedOpen" data-i="${i}"><b>${modeName(s.type)}｜${esc(s.label||savedLabel(s))}</b><div class="small">${esc(s.positionLabel||(s.type==='kanpoMemory'||s.type==='shoyakuMemory'?'○×の保存記録':''))}</div></button>
      <button class="savedDelete" data-i="${i}" aria-label="削除">削除</button>
    </div>`).join('');
  el.querySelectorAll('.savedOpen').forEach(b=>b.onclick=()=>resumeSaved(+b.dataset.i));
  el.querySelectorAll('.savedDelete').forEach(b=>b.onclick=()=>{
    const i=+b.dataset.i;
    if(confirm('この保存データを削除しますか？')){S.savedSessions.splice(i,1);
      if(Number.isInteger(S.resume?.fromSaved)){
        if(S.resume.fromSaved===i)delete S.resume.fromSaved;
        else if(S.resume.fromSaved>i)S.resume.fromSaved--;
      }
      save();renderSaved();}
  });
}
function selectorCard(title,body){
  $('#home').innerHTML=`<div class="card"><h2>${title}</h2>${body}<div class="savebar"><button class="btn" id="backHome">← 戻る</button><button class="btn primary" id="startMode">開始</button></div></div>`;
  $('#backHome').onclick=renderHome;
}
function chooseNormal(){
  chooseCourse('normal','通常学習','年度順に、選んだ章の最初の問題から始めます。');
}
function chooseParallel(){
  chooseCourse('parallel','平行モード','同じ章・問番号を選んだ年度順に解いてから、次の問番号に進みます。');
}
function chooseTest(){
  chooseCourse('test','テストモード','古い年度から各120問を本番順に出題し、最後に年度別の結果を表示します。');
}
function chooseCourse(type,title,description){
  const options=availableYears();
  const chapters=type==='test'?'':`<label>章 <select id="cSel" class="select"><option value="all">全章</option>${chapterOrder().map(c=>`<option value="${c}">第${c}章</option>`).join('')}</select></label>`;
  selectorCard(title,`<p class="small">${description}</p>
    <fieldset class="yearPicker"><legend>年度（複数選択可）</legend>
      <div><button class="btn" id="allYears">全年度</button>
      ${options.map(y=>`<button class="btn" data-year="${y}">令和${y===1?'元':y}年度</button>`).join('')}</div>
    </fieldset>${chapters}<p id="courseCount" role="status"></p>`);
  const buttons=[...document.querySelectorAll('.yearPicker [data-year]')];
  const selected=new Set();
  let all=type!=='test';
  let years,chapter,ids;
  function update(){
    $('#allYears').setAttribute('aria-pressed',all);
    buttons.forEach(b=>b.setAttribute('aria-pressed',selected.has(+b.dataset.year)));
    years=options.filter(y=>all||selected.has(y));
    chapter=$('#cSel')?.value || 'all';
    const items=Q.filter(q=>years.includes(q.year)&&(chapter==='all'||q.chapter==chapter));
    if(type==='parallel'){
      const order=chapterOrder();
      items.sort((a,b)=>order.indexOf(a.chapter)-order.indexOf(b.chapter) ||
        a.chapterQuestion-b.chapterQuestion || a.year-b.year);
    }else{
      items.sort((a,b)=>a.year-b.year || a.globalNumber-b.globalNumber);
    }
    ids=items.map(q=>q.id);
    $('#courseCount').textContent=ids.length?`${years.length}年度分・全${ids.length}問`:'年度を選択してください';
    $('#startMode').disabled=!ids.length;
  }
  $('#allYears').onclick=()=>{selected.clear();all=true;update();};
  buttons.forEach(b=>b.onclick=()=>{
    all=false;
    const y=+b.dataset.year;
    if(selected.has(y)) selected.delete(y);
    else selected.add(y);
    update();
  });
  if($('#cSel')) $('#cSel').onchange=update;
  $('#startMode').onclick=()=>beforeStart(()=>{
    S.active={type,region:regionKey(),years,chapter,ids,index:0,dirty:false,visited:[]};
    S.active.answers={};
    showActive();
  });
  update();
}
function findq(id){return Q.find(q=>q.id===id);}
function showActive(){
  setPage('quiz');
  const a=S.active;
  if(!a) return renderHome();
  if(a.index>=a.ids.length){
    if(a.type!=='review'||a.retry) return renderCompletionSummary();
    return finishSession();
  }
  delete a.completed;
  cur=findq(a.ids[a.index]);
  a.visited=Array.isArray(a.visited)?a.visited:[];
  if(cur && !a.visited.includes(cur.id)) a.visited.push(cur.id);
  save();
  renderQuestion();
  requestAnimationFrame(()=>window.scrollTo({top:0,left:0,behavior:'auto'}));
}

function splitDisplayQuestion(text){
  const s=String(text??'').replace(/\r/g,'').trim();
  const fw=['１','２','３','４','５'], hw=['1','2','3','4','5'];
  const boundaryPrev=ch=>!ch || /[\s。．.!！?？）」】\]]/.test(ch);
  const isChoiceNext=ch=>!ch || /[\s　（(]/.test(ch);
  function positionsFor(labels){
    const all=[];
    for(let i=0;i<s.length;i++){
      if(s[i]!==labels[0]||!(boundaryPrev(s[i-1])||/[（(]/.test(s[i+1]||''))||!isChoiceNext(s[i+1])) continue;
      const pos=[i];let cursor=i+1,ok=true;
      for(let n=1;n<4;n++){
        let found=-1;
        for(let j=cursor;j<s.length;j++){
          if(s[j]===labels[n]&&(boundaryPrev(s[j-1])||/[（(]/.test(s[j+1]||''))&&isChoiceNext(s[j+1])){found=j;break;}
        }
        if(found<0){ok=false;break;}
        pos.push(found);cursor=found+1;
      }
      if(!ok) continue;
      let fifth=-1;
      for(let j=cursor;j<s.length;j++) if(s[j]===labels[4]&&(boundaryPrev(s[j-1])||/[（(]/.test(s[j+1]||''))&&isChoiceNext(s[j+1])){fifth=j;break;}
      if(fifth>=0) pos.push(fifth);
      all.push(pos);
    }
    return all;
  }
  const seqs=[...positionsFor(fw),...positionsFor(hw)].sort((a,b)=>b[0]-a[0]);
  for(const pos of seqs){
    let stem=s.slice(0,pos[0]).trim();
    const choices=[];
    for(let n=0;n<pos.length;n++){
      const start=pos[n]+1,end=n<pos.length-1?pos[n+1]:s.length;
      const value=s.slice(start,end).trim();
      if(!value){choices.length=0;break;}
      choices.push(value);
    }
    if(choices.length<4) continue;
    let headers=null,colHeaders=null;
    // 正誤組合せの列見出し（ア イ ウ エ / ａ ｂ ｃ ｄ 等）を選択肢側へ移す。
    // 見出しだけが問題文末尾に浮いて見えないよう、回答候補と同じ表の上に配置する。
    const hm=stem.match(/(?:^|\n)\s*([アイウエオａｂｃｄｅa-e](?:[ \t　]+[アイウエオａｂｃｄｅa-e]){1,4})\s*$/i);
    if(hm){headers=hm[1].trim().split(/[ \t　]+/);stem=stem.slice(0,hm.index).trim();}
    const chm=stem.match(/((?:【[^】]+】\s*){2,4})\s*$/);
    if(chm){colHeaders=[...chm[1].matchAll(/【([^】]+)】/g)].map(m=>m[1]);stem=stem.slice(0,chm.index).trim();}
    return {stem,choices,headers,colHeaders};
  }
  return {stem:s,choices:null,headers:null,colHeaders:null};
}
function prettyStem(stem){
  let s=String(stem||'').replace(/\r/g,'').trim();
  // 穴埋め記号の（ａ）〜（ｅ）は、PDF抽出で括弧内に改行や空白が入っても1つに戻す。
  // 例: 「（\nａ ）」→「（ａ）」。「a/b/c の記述行」と誤認して改行祭りになるのを防ぐ。
  s=s.replace(/[（(]\s*([ａｂｃｄｅa-e])\s*[）)]/gi,(m,x)=>`（${x}）`);
  // a/b/c/d/e の各“記述ラベル”だけを独立行へ。
  // 開き括弧直後の ａ などは穴埋め記号なので対象外。
  s=s.replace(/(^|[^（(])([ \t　]*)([ａｂｃｄｅ])\s+/gm,(m,pre,sp,label)=>`${pre}\n${label} `);
  // 穴埋め問題の導入文と本文を分離。
  // 例: 「…いずれも同じ字句が入る。消化管の運動は…」→ 導入文の後に空行を入れる。
  // 「それぞれ同じ字句が入る。」にも対応する。
  s=s.replace(/((?:いずれも|それぞれ)同じ字句が入る。)\s*(?=\S)/g,'$1\n\n');
  // 穴埋め問題で「正しい組み合わせはどれか。」の直後から本文が始まる場合も分離。
  // 「なお、…同じ字句が入る。」が続く問題は上の専用ルールでまとめて扱う。
  s=s.replace(/(正しい組み合わせはどれか。)\s*(?!(?:なお|但し|ただし))(?=\S)/g,'$1\n\n');
  // 「どれか。」等の直後に配合量が続くPDF抽出崩れを強制的に改行。
  s=s.replace(/。\s*(?=[０-９0-9]+\s*(?:錠|カプセル|包|粒|枚|mL|ｍL|ｍＬ|ML|g|ｇ)\s*中)/g,'。\n');
  // 「9錠中アセトアミノフェン」「60mL 中ジヒドロ...」を見出しと成分で分離。
  s=s.replace(/([０-９0-9]+\s*(?:錠|カプセル|包|粒|枚|mL|ｍL|ｍＬ|ML|g|ｇ)\s*中)\s*/g,'$1\n');
  s=s.replace(/\n{3,}/g,'\n\n').trim();
  // 記述式の問題は、導入文とア・イ・ウ・エ等の各記述を視覚的に分離する。
  // 内容そのものは変更せず、改行だけを追加する。
  {
    const lines=s.split('\n').map(x=>x.trim());
    const out=[];
    for(const line of lines){
      const isStatement=/^[アイウエオ](?:[ \t　]+|(?=\S))/.test(line) || /^[ａｂｃｄｅ](?:[ \t　]+|(?=\S))/.test(line);
      if(isStatement && out.length && out[out.length-1]!=='' ) out.push('');
      out.push(line);
    }
    s=out.join('\n').replace(/\n{3,}/g,'\n\n').trim();
  }
  // 配合量の羅列は、単位の直後で次の成分名が続く場合のみ改行。
  s=s.replace(/([０-９0-9]+(?:[.．][０-９0-9]+)?\s*(?:mg|ｍｇ|g|ｇ|mL|ｍL|ｍＬ|μg|µg))\s*(?=[ァ-ヶ一-龠々A-Za-zｄｌＤＬ])/g,'$1\n');
  return s;
}
function parseChoiceParts(t,headers){
  if(!headers?.length) return null;
  let parts=String(t).trim().split(/[ \t　]+/).filter(Boolean);
  if(parts.length>headers.length) parts=[...parts.slice(0,headers.length-1),parts.slice(headers.length-1).join(' ')];
  return parts.length===headers.length?parts:null;
}
const CIRCLED=['','①','②','③','④','⑤'];
function splitTableCells(text,count=2){
  let t=String(text||'').trim();
  // 明示的なダッシュがあれば最優先で左右に分ける。
  const dm=t.match(/^(.*?)\s*[－―—–-]\s*(.+)$/);
  if(dm && count===2) return [dm[1].trim(),dm[2].trim()];
  // PDF抽出で列間が空白1個だけになるケース。2列なら最初の空白境界で分ける。
  if(count===2){
    const m=t.match(/^(\S+(?:、\S+)*)[ \t　]+(.+)$/);
    if(m) return [m[1].trim(),m[2].trim()];
  }
  // 3列以上は2個以上の空白を優先して分割。
  let parts=t.split(/[ \t　]{2,}/).filter(Boolean);
  if(parts.length===count) return parts;
  return null;
}
// 連続した記述ラベルだけを対象にし、穴埋めの（ａ）などは分割しない。
function statementHtml(s){
  const labels=[...s.matchAll(/^([アイウエオａ-ｅa-e１-５])[ \t　]+(?=\S)/gm)];
  const sequence=labels.map(m=>m[1]).join('');
  if(labels.length<2 || !['アイウエオ','ａｂｃｄｅ','abcde','１２３４５'].some(order=>order.startsWith(sequence))) return esc(s);
  const intro=esc(s.slice(0,labels[0].index).trimEnd());
  return intro+labels.map((m,i)=>{
    const text=s.slice(m.index,labels[i+1]?.index).trimEnd();
    return `<div class="memoStatement">${esc(text)}</div>`;
  }).join('');
}

function setupMemos(a,id){
  const statements=$$('#quiz .memoStatement, #quiz .stemTableRow');
  const rows=statements.length ? statements : $$('#quiz .choiceRefLine, #quiz .choiceRefTableRow, #quiz .comboChoiceRow');
  const bar=$('#memoBar');
  if(!rows.length){bar.hidden=true;return;}
  const marks=a.memos?.[id] || {};
  const reset=$('#memoClear');
  function paint(){
    reset.disabled=!Object.keys(marks).length;
    rows.forEach((row,i)=>{
      const mark=marks[i]||'－';
      row.dataset.mark=mark;
      row.setAttribute('aria-label',`メモ ${mark==='－'?'未判定':mark}　${row.textContent}`);
    });
  }
  function persist(){
    a.memos??={};
    if(Object.keys(marks).length) a.memos[id]=marks;
    else delete a.memos[id];
    a.dirty=true;
    paint();
    save();
  }
  rows.forEach((row,i)=>{
    row.classList.add('memoRow');
    // 連続クリックによる単語・段落選択だけを抑え、ドラッグと長押しは残す。
    row.onmousedown=e=>{
      if(!S.memoOff && e.button===0 && e.detail>1 && !e.sourceCapabilities?.firesTouchEvents) e.preventDefault();
    };
    row.onclick=e=>{
      if(S.memoOff)return;
      const selection=window.getSelection();
      if(e.detail && selection && !selection.isCollapsed && selection.containsNode(row,true)) return;
      if(!marks[i]) marks[i]='○';
      else if(marks[i]==='○') marks[i]='×';
      else delete marks[i];
      persist();
    };
    row.onkeydown=e=>{
      if(!S.memoOff && (e.key==='Enter'||e.key===' ')){
        e.preventDefault();
        if(!e.repeat) row.click();
      }
    };
  });
  reset.onclick=()=>{for(const key of Object.keys(marks)) delete marks[key];persist();};
  paint();
  syncMemoSetting();
}
function syncMemoSetting(){
  const enabled=!S.memoOff;
  if($('#memoToggle')) $('#memoToggle').checked=enabled;
  $('#quiz').classList.toggle('memoEnabled',enabled);
  $$('#quiz .memoRow').forEach(row=>{
    if(enabled){row.tabIndex=0;row.setAttribute('role','button');}
    else{row.removeAttribute('tabindex');row.removeAttribute('role');}
  });
}
function stemHtml(stem){
  const s=prettyStem(stem);
  const headers=[...s.matchAll(/【([^】]+)】/g)].map(m=>m[1]);
  if(headers.length<2) return statementHtml(s);
  const first=s.indexOf('【');
  const lineEnd=s.indexOf('\n',first);
  const headerBlock=(lineEnd>=0?s.slice(first,lineEnd):s.slice(first));
  const hs=[...headerBlock.matchAll(/【([^】]+)】/g)].map(m=>m[1]);
  if(hs.length<2) return statementHtml(s);
  const intro=s.slice(0,first).trim();
  const rest=(lineEnd>=0?s.slice(lineEnd+1):'').trim();
  const lines=rest.split('\n').map(x=>x.trim()).filter(Boolean);
  const rows=[]; const leftovers=[];
  for(const line of lines){
    const m=line.match(/^([ａｂｃｄｅa-e])\s+(.+)$/i);
    if(!m){leftovers.push(line);continue;}
    const cells=splitTableCells(m[2],hs.length);
    if(cells) rows.push({label:m[1],cells}); else leftovers.push(line);
  }
  if(!rows.length) return statementHtml(s);
  const table=`<div class="stemTable"><div class="stemTableHead"><span></span>${hs.map(h=>`<b>${esc(h)}</b>`).join('')}</div>${rows.map(r=>`<div class="stemTableRow"><b class="stemRowLabel">${esc(r.label)}</b>${r.cells.map(c=>`<span>${esc(c)}</span>`).join('')}</div>`).join('')}</div>`;
  return `${intro?`<div class="stemIntro">${esc(intro)}</div>`:''}${table}${leftovers.length?`<div class="stemLeftover">${esc(leftovers.join('\n'))}</div>`:''}`;
}
function attemptHistoryText(q){
  const a=S.progress[q.id]?.attempts||[];
  return a.map(x=>x.type==='correct'?'○':'×').join('');
}
function updateAttemptHistory(){
  const el=$('#attemptHistory'); if(!el||!cur)return;
  const t=attemptHistoryText(cur);
  const wrap=$('#attemptHistoryWrap');
  el.textContent=t;
  if(wrap) wrap.style.display=t?'':'none';
}
function choiceReferenceHtml(choices,headers,colHeaders){
  if(!choices?.length) return '';
  if(colHeaders?.length>=2){
    const rows=choices.map((t,i)=>({i,cells:splitTableCells(t,colHeaders.length),raw:t}));
    if(rows.every(r=>r.cells)){
      return `<div class="choiceReference choiceRefTable" aria-label="選択肢一覧"><div class="choiceRefTableHead"><span></span>${colHeaders.map(h=>`<b>${esc(h)}</b>`).join('')}</div>${rows.map(r=>`<div class="choiceRefTableRow"><b class="refNo">${CIRCLED[r.i+1]}</b>${r.cells.map(c=>`<span>${esc(c)}</span>`).join('')}</div>`).join('')}</div>`;
    }
  }
  // 「ア イ ウ エ」+「正 誤 …」の組合せは、見出しと各値を同じ列に固定して表示する。
  // 元の文字列は一切変更せず、表示上だけ表形式にする。
  if(headers?.length>=2){
    const rows=choices.map((t,i)=>({i,parts:parseChoiceParts(t,headers),raw:t}));
    if(rows.every(r=>r.parts)){
      return `<div class="choiceReference comboChoiceTable" style="--combo-cols:${headers.length}" aria-label="選択肢一覧"><div class="comboChoiceHead"><span></span>${headers.map(h=>`<b>${esc(h)}</b>`).join('')}</div>${rows.map(r=>`<div class="comboChoiceRow"><b class="refNo">${CIRCLED[r.i+1]}</b>${r.parts.map(v=>`<span>${esc(v)}</span>`).join('')}</div>`).join('')}</div>`;
    }
  }
  return `<div class="choiceReference" aria-label="選択肢一覧">${choices.map((t,i)=>`<div class="choiceRefLine"><b class="refNo">${CIRCLED[i+1]}</b><span>${esc(t)}</span></div>`).join('')}</div>`;
}
function answerButtons(count=5){
  return Array.from({length:count},(_,i)=>i+1).map(n=>`<button class="ans" data-n="${n}" aria-label="選択肢${n}">${CIRCLED[n]}</button>`).join('');
}
function scopeName(a){
  if(a.type==='normal') return '通常学習';
  if(a.type==='parallel') return '平行モード';
  if(a.type==='test') return 'テスト';
  if(a.type==='review') return a.reviewLabel||'復習';
  if(a.type==='kanpoMemory') return '漢方暗記・保存記録';
  if(a.type==='shoyakuMemory') return '生薬暗記・保存記録';
  return '';
}
function renderQuestion(){
  const a=S.active,q=cur,r=rec(q.id),disp=splitDisplayQuestion(q.text);
  $('#scope').textContent=scopeName(a);
  const result=a.answers?.[q.id];
  $('#quiz').innerHTML=`<div class="card">
    <div class="meta questionMeta"><span class="tag">${q.regionLabel||'岡山版'}</span><span class="tag">${q.yearLabel}</span>${q.region==='kumamoto'?`<span class="tag">${chapterName(q.chapter)}・問${q.chapterQuestion}</span>`:`<span class="tag">${q.partLabel} 問${q.partNumber}</span><span class="tag">${chapterName(q.chapter)}・章内問${q.chapterQuestion}</span>`}<span class="badge">${a.index+1}/${a.ids.length}</span><span id="attemptHistoryWrap" class="attemptHistoryWrap" style="${attemptHistoryText(q)?'':'display:none'}">過去 <b id="attemptHistory" class="attemptHistory">${attemptHistoryText(q)}</b></span></div>
    ${a.legacyResume?'<p class="small">旧版の保存データです。再開後の回答のみ採点します。以前の問題は「一覧」から解き直せます。</p>':''}
    <div id="memoBar"><span>文をタップでメモ　○ → × → 解除</span><button id="memoClear">メモを全消去</button></div>
    <div class="qtext">${stemHtml(disp.stem)}</div>
    ${choiceReferenceHtml(disp.choices,disp.headers,disp.colHeaders)}
    <div class="answers fixedAnswers" style="--n:${disp.choices?.length||5}">${answerButtons(disp.choices?.length||5)}</div>
    <button class="unknown">わからない</button>
    <div id="result" class="result"></div>
    <div id="weakChoice" class="statusChoice hidden"><div class="small">次へ進む前に、この問題をどう扱うか選べます。</div><div class="statusChoiceBtns"><button id="statusCorrect" class="statusCorrect">✓ 正解</button><button id="statusWeak" class="statusWeak">★ 弱点</button></div></div>
    <div class="controls four"><button id="prev" ${a.index===0?'disabled':''}>← 前へ</button><button id="questionList">一覧</button><button id="saveOnly">💾 保存</button><button id="next" class="primary">次へ →</button></div>
    <div id="sessionSaveMsg" class="small sessionSaveMsg" aria-live="polite"></div>
    <button id="exit" class="btn" style="width:100%;margin-top:8px">終了・一覧へ戻る</button>
  </div>`;
  setupMemos(a,q.id);
  $$('.ans').forEach(b=>b.onclick=()=>answer(+b.dataset.n));
  $('.unknown').onclick=()=>answer(null);
  $('#prev').onclick=()=>{a.index--;showActive();};
  $('#questionList').onclick=showQuestionGrid;
  $('#saveOnly').onclick=saveActiveAndContinue;
  if(a.index===a.ids.length-1 && nextUnvisitedIndex(a)<0 && (a.type!=='review'||a.retry)) $('#next').textContent='結果を見る';
  $('#next').onclick=goNext;
  $('#exit').onclick=()=>requestExit({kind:a.type==='review'&&!a.retry?'list':'home',filter:a.reviewFilter||'all'});
  $('#statusCorrect').onclick=()=>setWeakState(false);
  $('#statusWeak').onclick=()=>setWeakState(true);
  if(result) reveal(result.selected,result.correct,result.unknown);
}

function answer(n){
  const a=S.active,q=cur,unk=n===null,ok=q.allCorrect?true:n===q.answer,r=rec(q.id);
  r.attempts.push({type:unk?'unknown':ok?'correct':'wrong',selected:n,ts:Date.now()});
  // 不正解・わからないは自動で弱点。正解は既定で弱点解除。
  r.weakState=!(ok&&!unk);
  a.answers??={};
  a.answers[q.id]={selected:n,correct:ok,unknown:unk};
  a.dirty=true;save();renderStats();updateAttemptHistory();reveal(n,ok,unk);
}
function setWeakState(isWeak){
  const r=rec(cur.id);
  r.weakState=!!isWeak;
  delete r.manualWeak;
  save();renderStats();renderWeakChoice();
}
function renderWeakChoice(){
  const box=$('#weakChoice');
  if(!box) return;
  const r=rec(cur.id);
  box.classList.remove('hidden');
  $('#statusWeak')?.classList.toggle('on',effWeak(cur));
  $('#statusCorrect')?.classList.toggle('on',!effWeak(cur));
}
function reveal(n,ok,unk){
  $$('.ans').forEach(b=>{
    const x=+b.dataset.n;b.disabled=true;
    if(cur.allCorrect){
      if(!unk&&x===n)b.classList.add('correct'); else b.classList.add('dim');
    }else if(x===cur.answer)b.classList.add('correct');
    else if(!unk&&x===n)b.classList.add('wrong');
    else b.classList.add('dim');
  });
  $('.unknown').disabled=true;
  const res=$('#result');
  res.className='result show '+(unk?'unk':ok?'ok':'ng');
  const answerText=cur.allCorrect?'正解なし（採点上は受験者全員を正解として加点）':`${CIRCLED[cur.answer]||cur.answer}`;
  const head=cur.allCorrect?(unk?'採点上：':'⭕ 採点上：'):(unk?'正解：':ok?'⭕ 正解：':'❌ 不正解　正解：');
  res.innerHTML=`${head}${answerText}<div class="explain"><b>解説</b>\n${esc(cur.explanation||'（提供テキストに解説の記載なし）')}${cur.explanationSource?`<div class="sourceLink"><a href="${cur.explanationSource}" target="_blank" rel="noopener">詳しい解説元（35189.jp）を開く ↗</a></div>`:''}</div>`;
  renderWeakChoice();
}

function activeAnswer(a,id){
  if(a.answers || a.type!=='review'||a.retry) return a.answers?.[id]||null;
  const r=S.progress[id];
  if(!r?.attempts?.length) return null;
  const x=r.attempts.at(-1);
  return {correct:x.type==='correct',unknown:x.type==='unknown',selected:x.selected};
}
function isAnsweredActive(a,id){ return !!activeAnswer(a,id); }
function nextUnvisitedIndex(a){
  const seen=new Set(Array.isArray(a.visited)?a.visited:[]);
  return a.ids.findIndex(id=>!seen.has(id));
}
function goNext(){
  const a=S.active;if(!a)return;
  if(a.type==='review'&&!a.retry){
    if(a.index<a.ids.length-1){a.index++;showActive();}
    else finishSession();
    return;
  }
  // 過去の回答履歴とは無関係に、今の出題順を必ず1問ずつ進む。
  // 以前に解答済みの問題も飛ばさない。
  if(a.index<a.ids.length-1){
    a.index++;
    showActive();return;
  }
  // 一覧から途中へジャンプした場合だけ、今回のセッションでまだ表示していない問題へ戻る。
  const ni=nextUnvisitedIndex(a);
  if(ni>=0){a.index=ni;showActive();return;}
  renderCompletionSummary();
}
function answerMark(a,id){
  const x=activeAnswer(a,id);
  if(!x) return '';
  return x.correct?'○':'×';
}
function ensureQuestionGridModal(){
  if($('#qGridModal')) return;
  const d=document.createElement('div');d.id='qGridModal';d.className='modal';
  d.innerHTML=`<div class="modalbox gridModalBox"><div class="gridHead"><h2>問題一覧</h2><button id="qGridClose" class="btn">閉じる</button></div><p class="small">○＝正解、×＝不正解・わからない、白＝未回答。番号を押すとその問題へ移動します。</p><div id="qGrid" class="questionGrid"></div></div>`;
  document.body.appendChild(d);
  $('#qGridClose').onclick=()=>d.classList.remove('show');
}
function showQuestionGrid(){
  const a=S.active;if(!a)return;
  ensureQuestionGridModal();
  const g=$('#qGrid');
  g.innerHTML=a.ids.map((id,i)=>{
    const m=answerMark(a,id),cls=m==='○'?'qDoneOk':m==='×'?'qDoneNg':'';
    return `<button class="qJump ${cls} ${i===a.index?'current':''}" data-i="${i}"><span>${i+1}</span>${m?`<b>${m}</b>`:''}</button>`;
  }).join('');
  g.querySelectorAll('.qJump').forEach(b=>b.onclick=()=>{
    a.index=+b.dataset.i;$('#qGridModal').classList.remove('show');showActive();
  });
  $('#qGridModal').classList.add('show');
}
function renderCompletionSummary(){
  const a=S.active;if(!a)return;
  a.completed=true;save();
  const items=a.ids.map(findq).filter(Boolean);
  const answers=items.map(q=>({q,x:activeAnswer(a,q.id)}));
  const total=items.length,correct=answers.filter(z=>z.x?.correct).length,rate=total?correct/total*100:0;
  const years=[...new Set(items.map(q=>q.year))];
  const extra=years.map(year=>{
    const group=answers.filter(z=>z.q.year===year);
    if(group.length!==120 || new Set(group.map(z=>z.q.globalNumber)).size!==120) return '';
    const correct=group.filter(z=>z.x?.correct).length;
    const by={};chapterOrder().forEach(ch=>by[ch]={n:0,c:0});
    group.forEach(({q,x})=>{by[q.chapter].n++;if(x?.correct)by[q.chapter].c++;});
    const rows=chapterOrder().map(ch=>{const x=by[ch],p=x.n?x.c/x.n*100:0,need=Math.max(0,Math.ceil(x.n*.4)-x.c);return `<tr><td>${chapterName(ch)}</td><td>${x.c}/${x.n}</td><td>${p.toFixed(1)}%</td><td>${need?`40%まであと${need}問`:'40%以上'}</td></tr>`;}).join('');
    const need70=Math.max(0,84-correct),pass=correct>=84&&Object.values(by).every(x=>x.n&&x.c/x.n>=.4);
    return `<h3>令和${year===1?"元":year}年度　${correct}/120（${(correct/120*100).toFixed(1)}%）</h3><p>${need70?`70%（84問）まであと${need70}問`:'総合70%以上'}</p><table><tr><th>章</th><th>正解</th><th>率</th><th>基準</th></tr>${rows}</table><h3>${pass?'合格基準クリア':'基準未達'}</h3><p class="small">判定基準：総合70%以上かつ各章40%以上。</p>`;
  }).join('');
  const missed=answers.filter(({x})=>x&&!x.correct).map(({q})=>q.id);
  const skipped=answers.filter(({x})=>!x).map(({q})=>q.id);
  const target=Math.ceil(total*7/10);
  const verdict=extra?'年度別の合格判定は下の表で確認できます。':
    correct>=target?'合格範囲内です（練習の目安 70%以上）':`合格の目安（70%）まであと${target-correct}問です。`;
  const rows=answers.map(({q,x},i)=>{
    const mark=!x?'未回答':x.correct?'○ 正解':x.unknown?'× わからない':'× 不正解';
    const selected=!x?'未回答':x.unknown?'わからない':CIRCLED[x.selected];
    return `<details class="resultRow ${!x?'skipped':x.correct?'passed':'missed'}">
      <summary><strong>${i+1}. ${mark}</strong> ${q.yearLabel}・第${q.chapter}章 問${q.chapterQuestion}
        <span class="resultTitle">${esc(q.title || q.text.split("\n")[0])}</span>
      </summary>
      <p>${esc(q.text)}</p><b>回答 ${selected}　正解 ${q.allCorrect?'全員正解':CIRCLED[q.answer]}</b>
      <p>${esc(q.explanation||'')}</p></details>`;
  }).join('');
  $('#quiz').innerHTML=`<div class="card testSummary">
    <h2>${a.retry?'復習':'今回の学習'}結果</h2>
    <div class="resultScore">${correct}/${total} 正解　${+rate.toFixed(1)}%</div>
    <p>${verdict}</p>
    ${a.legacyResume?'<p class="small">旧版での回答は今回の採点に含まれません。</p>':''}
    <p>不正解 ${missed.length}問（わからない含む）・未回答 ${skipped.length}問</p>
    ${missed.length?`<button class="btn primary retryBtn" id="retryWrong">間違えた問題を復習（${missed.length}問）</button>`:''}
    ${skipped.length?`<button class="btn retryBtn" id="retrySkipped">未回答の問題を解く（${skipped.length}問）</button>`:''}
    <div class="savebar"><button class="btn" id="summaryList">番号で移動</button><button class="btn" id="done">ホームへ</button></div>
    ${extra}<h3>全問の結果</h3><p class="small">タップすると問題・回答・解説が開きます。</p>
    ${rows}</div>`;
  function retry(ids,reviewLabel){
    S.active={type:'review',retry:true,region:regionKey(),reviewLabel,ids,index:0,answers:{},visited:[],dirty:false};
    showActive();
  }
  if(missed.length) $('#retryWrong').onclick=()=>retry(missed,'間違えた問題の復習');
  if(skipped.length) $('#retrySkipped').onclick=()=>retry(skipped,'未回答の問題');
  $('#summaryList').onclick=showQuestionGrid;
  $('#done').onclick=()=>{S.active=null;save();renderHome();};
  requestAnimationFrame(()=>window.scrollTo({top:0,left:0,behavior:'auto'}));
}

function ensureExitModal(){
  if($('#exitModal')) return;
  const d=document.createElement('div');d.id='exitModal';d.className='modal';
  d.innerHTML=`<div class="modalbox"><h2>この学習を終了しますか？</h2><p class="small">回答履歴・弱点指定は常に保存されます。「保存して戻る」は、この位置を保存して戻ります。保存データから再開中の場合は同じ保存枠を上書きします。</p><div class="exitChoices"><button id="pauseQuiz" class="btn primary">自動保存して戻る</button><button id="exitSave" class="btn">保存して戻る</button><button id="exitNoSave" class="btn">自動保存を破棄して戻る</button><button id="exitCancel" class="btn">問題に戻る</button></div></div>`;
  document.body.appendChild(d);
  $('#pauseQuiz').onclick=()=>{S.resume=S.active;completeExit(false);};
  $('#exitSave').onclick=()=>completeExit(true);
  $('#exitNoSave').onclick=()=>completeExit(false);
  $('#exitCancel').onclick=()=>{$('#exitModal').classList.remove('show');pendingExit=null;};
}
function requestExit(destination={kind:'home'}){
  if(!S.active){return goDestination(destination);}
  pendingExit=destination;ensureExitModal();$('#exitModal').classList.add('show');
}
function saveSession(a){
  const snap=JSON.parse(JSON.stringify(a));
  snap.label=savedLabel(a);
  snap.positionLabel=`${Math.min(a.index+1,a.ids.length)}/${a.ids.length}問目から再開`;
  snap.savedAt=Date.now();
  snap.region=snap.region||regionKey();
  delete snap.fromSaved;

  // 「保存した学習」から再開した学習は、同じ保存枠へ上書きする。
  // 新規学習も一度保存した後は、そのまま続けて再保存すると同じ枠を更新する。
  const i=Number.isInteger(a.fromSaved) ? a.fromSaved : -1;
  if(i>=0 && S.savedSessions[i]){
    S.savedSessions[i]=snap;
    a.fromSaved=i;
    return {index:i,updated:true};
  }
  S.savedSessions.push(snap);
  a.fromSaved=S.savedSessions.length-1;
  return {index:a.fromSaved,updated:false};
}
function saveActiveAndContinue(){
  const a=S.active;if(!a)return;

  const result=saveSession(a);
  if(!save())return;
  const msg=$('#sessionSaveMsg');
  if(msg){
    msg.textContent=result.updated?'上書き保存しました。':'保存しました。';
    clearTimeout(saveActiveAndContinue._t);
    saveActiveAndContinue._t=setTimeout(()=>{const m=$('#sessionSaveMsg');if(m)m.textContent='';},1800);
  }
}
function completeExit(doSave){
  const dest=pendingExit||{kind:'home'};
  const current=S.active;
  if(doSave&&current) saveSession(current);
  S.active=null;
  if(!save()){S.active=current;delete S.resume;return;}
  $('#exitModal')?.classList.remove('show');pendingExit=null;
  goDestination(dest);
}
function goDestination(dest){
  if(dest?.kind==='list') renderList(dest.filter||'all',dest.chapter||'all');
  else renderHome();
}
function resumeSaved(i){
  const src=S.savedSessions[i];if(!src)return;
  beforeStart(()=>restoreSession(src,i));
}
function restoreSession(src,i){
  delete S.resume;
  if(src.type.endsWith('Memory') && src.order){
    S.currentRegion=sessionRegion(src);
    Q=window.QUIZ_BANKS[S.currentRegion];
    syncRegionUI();
    return restoreMemory(src,i);
  }
  if(src.type!=='kanpoMemory'&&src.type!=='shoyakuMemory'){
    S.currentRegion=sessionRegion(src);
    Q=window.QUIZ_BANKS[S.currentRegion];
    syncRegionUI();
  }
  if(src.type==='kanpoMemory'){
    kanpoSavedIndex=i;kanpoDraft=JSON.parse(JSON.stringify(src.progress||{}));kanpoDirty=false;kanpoOnlyNg=false;kanpoRandom=false;kanpoRandomItems=[];resetKanpoReveal();renderKanpoModeSelect();return;
  }
  if(src.type==='shoyakuMemory'){
    shoyakuSavedIndex=i;shoyakuDraft=JSON.parse(JSON.stringify(src.progress||{}));shoyakuDirty=false;shoyakuOnlyNg=false;shoyakuRandom=false;shoyakuRandomItems=[];resetShoyakuReveal();renderShoyakuModeSelect();return;
  }
  S.active=JSON.parse(JSON.stringify(src));
  if(['normal','parallel'].includes(src.type)&&!src.answers){
    S.active.answers={};
    S.active.legacyResume=true;
  }
  S.active.dirty=false;S.active.fromSaved=i;
  S.active.visited=Array.isArray(S.active.visited)?S.active.visited:[];
  showActive();
}
function finishSession(){
  S.active=null;save();
  $('#quiz').innerHTML='<div class="card"><h2>完了しました</h2><button class="btn primary" id="done">ホームへ</button></div>';
  $('#done').onclick=renderHome;
}
function listMatch(q,f){
  const r=S.progress[q.id];
  if(f==='all') return true;
  if(f==='answered') return !!r?.attempts?.length;
  if(f==='correct') return lastCorrect(q);
  if(f==='weak') return effWeak(q);
  return false;
}
function filterLabel(f){return ({all:'全問題',answered:'回答済み',correct:'正解',weak:'弱点'})[f]||'一覧';}
function renderList(initialFilter='all',initialChapter='all'){
  setPage('listPage');renderStats();$('#scope').textContent=filterLabel(initialFilter);
  $('#listPage').innerHTML=`<div class="card"><h2>問題一覧</h2><div class="row"><select id="lf" class="select"><option value="all">全問題</option><option value="answered">回答済み</option><option value="correct">正解</option><option value="weak">弱点</option></select><select id="lc" class="select"><option value="all">全章</option>${chapterOrder().map(c=>`<option value="${c}">第${c}章</option>`).join('')}</select></div><div id="li"></div></div>`;
  $('#lf').value=initialFilter;$('#lc').value=String(initialChapter);
  function draw(){
    const f=$('#lf').value,c=$('#lc').value;
    const arr=Q.filter(q=>(c==='all'||q.chapter==c)&&listMatch(q,f));
    $('#scope').textContent=filterLabel(f);
    $('#li').innerHTML=arr.length?arr.map((q,i)=>`<button class="listItem" data-i="${i}"><b>${q.yearLabel}｜${chapterName(q.chapter)}｜章内問${q.chapterQuestion}</b><div class="small">${esc(q.title)}</div></button>`).join(''):'<p class="small">該当なし</p>';
    $('#li').querySelectorAll('.listItem').forEach(b=>b.onclick=()=>beforeStart(()=>{
      const ids=arr.map(x=>x.id),idx=+b.dataset.i;
      S.active={type:'review',region:regionKey(),reviewFilter:f,reviewChapter:c,reviewLabel:`${filterLabel(f)}復習`,ids,index:idx,dirty:false,answers:{}};
      showActive();
    }));
  }
  $('#lf').onchange=draw;$('#lc').onchange=draw;draw();
}

function allKanpoEntries(){
  return KANPO_CATEGORIES.flatMap((cat,ci)=>cat.items.map((item,ii)=>({
    label:item[0],desc:item[1],key:kanpoKey(item[0]),rid:`k${ci}_${ii}`,cat:cat.name,ci,ii
  })));
}
function shuffledKanpo(entries){
  const a=[...entries];
  for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]];}
  return a;
}
function resetKanpoReveal(){ kanpoRevealed=new Set(); }
function startKanpo(){
  kanpoSavedIndex=null;
  if(!S.kanpoProgress || typeof S.kanpoProgress!=='object') S.kanpoProgress={};
  kanpoDraft=JSON.parse(JSON.stringify(S.kanpoProgress));
  kanpoDirty=false;kanpoOnlyNg=false;kanpoRandom=false;kanpoRandomItems=[];resetKanpoReveal();
  renderKanpoModeSelect();
}
function renderKanpoModeSelect(){
  save();setPage('kanpo');renderStats();$('#scope').textContent='漢方暗記';
  const st=kanpoStats();
  $('#kanpo').innerHTML=`<div class="card"><h2>🌿 漢方暗記モード</h2><p class="small">○ ${st.ok}　× ${st.ng}　未選択 ${st.blank}　/ ${st.total}種類</p><p>表示方法を選んでください。</p><div class="kanpoModeChoices"><button id="kanpoCategoryStart" class="modecard"><h3>カテゴリ順</h3><p>かぜ・胃・鼻など、カテゴリ別に一覧表示します。</p></button><button id="kanpoRandomStart" class="modecard kanpoRandomCard"><h3>🔀 完全ランダム</h3><p>カテゴリ名を表示せず、漢方を完全にランダムな順番で並べます。</p></button></div><div style="margin-top:12px;display:flex;gap:8px;flex-wrap:wrap"><button id="kanpoResetProgress" class="btn">記録をリセット</button><button id="kanpoSelectExit" class="btn">ホームへ</button></div></div>`;
  $('#kanpoResetProgress').onclick=requestKanpoReset;
  $('#kanpoCategoryStart').onclick=()=>{kanpoRandom=false;kanpoOnlyNg=false;resetKanpoReveal();renderKanpo();};
  $('#kanpoRandomStart').onclick=()=>{kanpoRandom=true;kanpoOnlyNg=false;resetKanpoReveal();kanpoRandomItems=shuffledKanpo(allKanpoEntries());renderKanpo();};
  $('#kanpoSelectExit').onclick=requestKanpoExit;
}
function kanpoStats(){
  const keys=[...new Set(KANPO_CATEGORIES.flatMap(c=>c.items.map(x=>kanpoKey(x[0]))))];
  let ok=0,ng=0;
  keys.forEach(k=>{if(kanpoDraft?.[k]==='ok')ok++;else if(kanpoDraft?.[k]==='ng')ng++;});
  return {total:keys.length,ok,ng,blank:keys.length-ok-ng};
}
function kanpoItemHtml(x){
  const state=kanpoDraft?.[x.key]||'';
  const open=kanpoRevealed.has(x.rid);
  return `<article class="kanpoItem" data-key="${esc(x.key)}" data-rid="${x.rid}">
    <div class="kanpoHead"><div class="kanpoName">${esc(x.label)}</div><div class="kanpoJudge"><button class="kanpoOk ${state==='ok'?'on':''}" data-state="ok">○</button><button class="kanpoNg ${state==='ng'?'on':''}" data-state="ng">×</button></div></div>
    <button class="kanpoAnswer ${open?'open':''}" data-reveal="${x.rid}" aria-expanded="${open?'true':'false'}"><span class="kanpoPlaceholder">${open?esc(x.desc):'ここを押すと解説を表示'}</span></button>
  </article>`;
}
function renderKanpo(){
  setPage('kanpo');renderStats();
  const modeLabel=kanpoRandom?'ランダム':'カテゴリ順';
  $('#scope').textContent=`漢方 ${kanpoOnlyNg?'×のみ / ':''}${modeLabel}`;
  const st=kanpoStats();
  let body='';
  if(kanpoRandom){
    let items=kanpoRandomItems.length?kanpoRandomItems:shuffledKanpo(allKanpoEntries());
    if(kanpoOnlyNg) items=items.filter(x=>kanpoDraft?.[x.key]==='ng');
    body=items.length?`<section class="kanpoCategory kanpoRandomList">${items.map(kanpoItemHtml).join('')}</section>`:'<div class="card"><p>×の漢方はありません。</p></div>';
  }else{
    body=KANPO_CATEGORIES.map((cat,ci)=>{
      const items=cat.items.map((item,ii)=>({label:item[0],desc:item[1],key:kanpoKey(item[0]),rid:`k${ci}_${ii}`,cat:cat.name,ci,ii}))
        .filter(x=>!kanpoOnlyNg||kanpoDraft?.[x.key]==='ng');
      if(!items.length) return '';
      return `<section class="kanpoCategory"><h2>${esc(cat.name)}</h2>${items.map(kanpoItemHtml).join('')}</section>`;
    }).join('') || '<div class="card"><p>×の漢方はありません。</p></div>';
  }
  $('#kanpo').innerHTML=`<div class="kanpoTop card"><div><h2 style="margin:0">🌿 漢方暗記モード</h2><p class="small" style="margin-bottom:0">○ ${st.ok}　× ${st.ng}　未選択 ${st.blank}　/ ${st.total}種類</p><p class="small" style="margin:4px 0 0">表示：${kanpoOnlyNg?'×のみ・':''}${modeLabel}</p></div><div class="kanpoTopBtns"><button id="kanpoCategoryMode" class="btn ${!kanpoRandom?'primary':''}">カテゴリ順</button><button id="kanpoRandomMode" class="btn ${kanpoRandom?'primary':''}">🔀 ランダム</button><button id="kanpoSaveTop" class="btn">保存</button><button id="kanpoResetTop" class="btn">記録リセット</button><button id="kanpoExitTop" class="btn">ホームへ</button></div></div>${body}<div class="card kanpoBottom"><button id="kanpoNgMode" class="btn primary">${kanpoOnlyNg?'×のみを再整列':'×のみモード'}</button>${kanpoOnlyNg?'<button id="kanpoAllMode" class="btn">全件表示</button>':''}${kanpoRandom?'<button id="kanpoReshuffle" class="btn">🔀 再シャッフル</button>':''}<button id="kanpoSaveBottom" class="btn">保存</button><button id="kanpoExitBottom" class="btn">ホームへ</button><div id="kanpoSaveMsg" class="small"></div></div>`;
  $$('#kanpo .kanpoJudge button').forEach(b=>b.onclick=e=>{
    const item=e.currentTarget.closest('.kanpoItem'),key=item.dataset.key,state=e.currentTarget.dataset.state;
    kanpoDraft[key]=state;kanpoDirty=true;
    item.querySelector('.kanpoOk').classList.toggle('on',state==='ok');
    item.querySelector('.kanpoNg').classList.toggle('on',state==='ng');
    const st2=kanpoStats();const p=$('#kanpo .kanpoTop .small');if(p)p.textContent=`○ ${st2.ok}　× ${st2.ng}　未選択 ${st2.blank}　/ ${st2.total}種類`;
  });
  $$('#kanpo .kanpoAnswer').forEach(b=>b.onclick=e=>{
    const btn=e.currentTarget,rid=btn.dataset.reveal;
    const m=rid.match(/^k(\d+)_(\d+)$/); if(!m)return;
    const desc=KANPO_CATEGORIES[+m[1]].items[+m[2]][1];
    if(kanpoRevealed.has(rid)){kanpoRevealed.delete(rid);btn.classList.remove('open');btn.setAttribute('aria-expanded','false');btn.querySelector('.kanpoPlaceholder').textContent='ここを押すと解説を表示';}
    else{kanpoRevealed.add(rid);btn.classList.add('open');btn.setAttribute('aria-expanded','true');btn.querySelector('.kanpoPlaceholder').textContent=desc;}
  });
  const doSave=()=>saveKanpo();
  $('#kanpoSaveTop').onclick=doSave;$('#kanpoSaveBottom').onclick=doSave;$('#kanpoResetTop').onclick=requestKanpoReset;
  $('#kanpoExitTop').onclick=requestKanpoExit;$('#kanpoExitBottom').onclick=requestKanpoExit;
  $('#kanpoCategoryMode').onclick=()=>{kanpoRandom=false;kanpoOnlyNg=false;resetKanpoReveal();renderKanpo();window.scrollTo({top:0,behavior:'auto'});};
  $('#kanpoRandomMode').onclick=()=>{kanpoRandom=true;kanpoOnlyNg=false;resetKanpoReveal();kanpoRandomItems=shuffledKanpo(allKanpoEntries());renderKanpo();window.scrollTo({top:0,behavior:'auto'});};
  $('#kanpoNgMode').onclick=()=>{kanpoOnlyNg=true;resetKanpoReveal();if(kanpoRandom)kanpoRandomItems=shuffledKanpo(allKanpoEntries().filter(x=>kanpoDraft?.[x.key]==='ng'));renderKanpo();window.scrollTo({top:0,behavior:'auto'});};
  if($('#kanpoAllMode')) $('#kanpoAllMode').onclick=()=>{kanpoOnlyNg=false;resetKanpoReveal();if(kanpoRandom)kanpoRandomItems=shuffledKanpo(allKanpoEntries());renderKanpo();window.scrollTo({top:0,behavior:'auto'});};
  if($('#kanpoReshuffle')) $('#kanpoReshuffle').onclick=()=>{resetKanpoReveal();kanpoRandomItems=shuffledKanpo(allKanpoEntries().filter(x=>!kanpoOnlyNg||kanpoDraft?.[x.key]==='ng'));renderKanpo();window.scrollTo({top:0,behavior:'auto'});};
  rememberMemory();
}
function saveKanpo(){
  const data=JSON.parse(JSON.stringify(kanpoDraft||{}));
  if(Number.isInteger(kanpoSavedIndex)&&S.savedSessions[kanpoSavedIndex]?.type==='kanpoMemory'){
    S.savedSessions[kanpoSavedIndex].progress=data;S.savedSessions[kanpoSavedIndex].savedAt=Date.now();
  }else{
    S.kanpoProgress=data;
  }
  kanpoDirty=false;
  if(!rememberMemory()){kanpoDirty=true;return false;}

  const msg=$('#kanpoSaveMsg');if(msg){msg.textContent=Number.isInteger(kanpoSavedIndex)?'保存記録を上書きしました。':'保存しました。';setTimeout(()=>{if($('#kanpoSaveMsg'))$('#kanpoSaveMsg').textContent='';},1800);}
}
function archiveKanpoProgress(){
  const data=JSON.parse(JSON.stringify(kanpoDraft||S.kanpoProgress||{}));
  if(Number.isInteger(kanpoSavedIndex)&&S.savedSessions[kanpoSavedIndex]?.type==='kanpoMemory'){
    S.savedSessions[kanpoSavedIndex].progress=data;S.savedSessions[kanpoSavedIndex].savedAt=Date.now();
  }else{
    S.savedSessions.push({type:'kanpoMemory',label:'漢方暗記・保存記録',progress:data,savedAt:Date.now(),positionLabel:'○×の保存記録'});
  }
}
function ensureKanpoResetModal(){
  if($('#kanpoResetModal'))return;
  const d=document.createElement('div');d.id='kanpoResetModal';d.className='modal';
  d.innerHTML=`<div class="modalbox"><h2>漢方暗記の記録をリセットしますか？</h2><p class="small">現在の○×を「保存した学習」に残してからリセットすることもできます。リセット後、漢方暗記モードを開くと未選択の状態から始まります。</p><div class="exitChoices"><button id="kanpoResetSave" class="btn primary">今の状態を保存してリセット</button><button id="kanpoResetNoSave" class="btn">保存せずリセット</button><button id="kanpoResetCancel" class="btn">やめる</button></div></div>`;
  document.body.appendChild(d);
  $('#kanpoResetSave').onclick=()=>performKanpoReset(true);
  $('#kanpoResetNoSave').onclick=()=>performKanpoReset(false);
  $('#kanpoResetCancel').onclick=()=>$('#kanpoResetModal').classList.remove('show');
}
function requestKanpoReset(){ensureKanpoResetModal();$('#kanpoResetModal').classList.add('show');}
function performKanpoReset(archive){
  delete S.resume;
  if(archive)archiveKanpoProgress();
  S.kanpoProgress={};kanpoDraft={};kanpoSavedIndex=null;kanpoDirty=false;kanpoOnlyNg=false;kanpoRandom=false;kanpoRandomItems=[];resetKanpoReveal();
  save();$('#kanpoResetModal')?.classList.remove('show');renderHome();
}
function ensureKanpoExitModal(){
  if($('#kanpoExitModal')) return;
  const d=document.createElement('div');d.id='kanpoExitModal';d.className='modal';
  d.innerHTML=`<div class="modalbox"><h2>漢方暗記を終了しますか？</h2><p class="small">「自動保存して戻る」で、次回も同じ位置から再開できます。</p><div class="exitChoices"><button id="kanpoPause" class="btn primary">自動保存して戻る</button><button id="kanpoExitSave" class="btn">保存して戻る</button><button id="kanpoExitDiscard" class="btn">自動保存を破棄して戻る</button><button id="kanpoExitCancel" class="btn">漢方暗記に戻る</button></div></div>`;
  document.body.appendChild(d);
  $('#kanpoPause').onclick=()=>{if(!rememberMemory())return;$('#kanpoExitModal').classList.remove('show');renderHome();};
  $('#kanpoExitSave').onclick=()=>{if(saveKanpo()===false)return;$('#kanpoExitModal').classList.remove('show');kanpoDraft=null;kanpoSavedIndex=null;kanpoDirty=false;renderHome();};
  $('#kanpoExitDiscard').onclick=()=>{delete S.resume;save();$('#kanpoExitModal').classList.remove('show');kanpoDraft=null;kanpoSavedIndex=null;kanpoDirty=false;renderHome();};
  $('#kanpoExitCancel').onclick=()=>$('#kanpoExitModal').classList.remove('show');
}
function requestKanpoExit(){
  if(!kanpoDirty){kanpoDraft=null;kanpoSavedIndex=null;renderHome();return;}
  ensureKanpoExitModal();$('#kanpoExitModal').classList.add('show');
}


function allShoyakuEntries(){
  return SHOYAKU_CATEGORIES.flatMap((cat,ci)=>cat.items.map((item,ii)=>({
    label:item[0],origin:item[1],action:item[2],key:shoyakuKey(item[0]),rid:`s${ci}_${ii}`,cat:cat.name,importance:cat.importance,stars:cat.stars,ci,ii
  })));
}
function shuffledShoyaku(a){const x=[...a];for(let i=x.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[x[i],x[j]]=[x[j],x[i]];}return x;}
function resetShoyakuReveal(){shoyakuRevealed=new Set();}
function startShoyaku(){
  shoyakuSavedIndex=null;
  if(!S.shoyakuProgress||typeof S.shoyakuProgress!=='object')S.shoyakuProgress={};
  shoyakuDraft=JSON.parse(JSON.stringify(S.shoyakuProgress));
  shoyakuDirty=false;shoyakuOnlyNg=false;shoyakuRandom=false;shoyakuRandomItems=[];resetShoyakuReveal();
  renderShoyakuModeSelect();
}
function renderShoyakuModeSelect(){
  save();setPage('shoyaku');renderStats();$('#scope').textContent='生薬暗記';
  const st=shoyakuStats();
  $('#shoyaku').innerHTML=`<div class="card"><h2>🌱 生薬暗記モード</h2><p class="small">○ ${st.ok}　× ${st.ng}　未選択 ${st.blank}　/ ${st.total}種類</p><p>表示方法を選んでください。</p><div class="kanpoModeChoices"><button id="shoyakuCategoryStart" class="modecard"><h3>カテゴリ順</h3><p>カテゴリと重要度ごとに一覧表示します。</p></button><button id="shoyakuRandomStart" class="modecard kanpoRandomCard"><h3>🔀 完全ランダム</h3><p>カテゴリ名を隠して完全ランダム。名前の後ろに重要度の★だけ表示します。</p></button></div><div style="margin-top:12px;display:flex;gap:8px;flex-wrap:wrap"><button id="shoyakuResetProgress" class="btn">記録をリセット</button><button id="shoyakuSelectExit" class="btn">ホームへ</button></div></div>`;
  $('#shoyakuResetProgress').onclick=requestShoyakuReset;
  $('#shoyakuCategoryStart').onclick=()=>{shoyakuRandom=false;shoyakuOnlyNg=false;resetShoyakuReveal();renderShoyaku();};
  $('#shoyakuRandomStart').onclick=()=>{shoyakuRandom=true;shoyakuOnlyNg=false;resetShoyakuReveal();shoyakuRandomItems=shuffledShoyaku(allShoyakuEntries());renderShoyaku();};
  $('#shoyakuSelectExit').onclick=requestShoyakuExit;
}
function shoyakuStats(){
  const keys=[...new Set(SHOYAKU_CATEGORIES.flatMap(c=>c.items.map(x=>shoyakuKey(x[0]))))];let ok=0,ng=0;
  keys.forEach(k=>{if(shoyakuDraft?.[k]==='ok')ok++;else if(shoyakuDraft?.[k]==='ng')ng++;});
  return {total:keys.length,ok,ng,blank:keys.length-ok-ng};
}
function shoyakuItemHtml(x){
  const state=shoyakuDraft?.[x.key]||'';
  const originOpen=shoyakuRevealed.has(x.rid+':origin'), actionOpen=shoyakuRevealed.has(x.rid+':action');
  const displayName=shoyakuRandom?`${x.label}　${x.stars}`:x.label;
  return `<article class="kanpoItem shoyakuItem" data-key="${esc(x.key)}" data-rid="${x.rid}">
    <div class="kanpoHead"><div class="kanpoName">${esc(displayName)}</div><div class="kanpoJudge"><button class="kanpoOk ${state==='ok'?'on':''}" data-state="ok">○</button><button class="kanpoNg ${state==='ng'?'on':''}" data-state="ng">×</button></div></div>
    <div class="shoyakuAnswers">
      <button class="kanpoAnswer shoyakuAnswer ${originOpen?'open':''}" data-kind="origin" data-reveal="${x.rid}" aria-expanded="${originOpen?'true':'false'}"><b class="shoyakuLabel">起源</b><span class="kanpoPlaceholder">${originOpen?esc(x.origin):'ここを押すと起源を表示'}</span></button>
      <button class="kanpoAnswer shoyakuAnswer ${actionOpen?'open':''}" data-kind="action" data-reveal="${x.rid}" aria-expanded="${actionOpen?'true':'false'}"><b class="shoyakuLabel">作用</b><span class="kanpoPlaceholder">${actionOpen?esc(x.action):'ここを押すと作用を表示'}</span></button>
    </div>
  </article>`;
}
function renderShoyaku(){
  setPage('shoyaku');renderStats();const modeLabel=shoyakuRandom?'ランダム':'カテゴリ順';$('#scope').textContent=`生薬 ${shoyakuOnlyNg?'×のみ / ':''}${modeLabel}`;
  const st=shoyakuStats();let body='';
  if(shoyakuRandom){
    let items=shoyakuRandomItems.length?shoyakuRandomItems:shuffledShoyaku(allShoyakuEntries());
    if(shoyakuOnlyNg)items=items.filter(x=>shoyakuDraft?.[x.key]==='ng');
    body=items.length?`<section class="kanpoCategory kanpoRandomList">${items.map(shoyakuItemHtml).join('')}</section>`:'<div class="card"><p>×の生薬はありません。</p></div>';
  }else{
    body=SHOYAKU_CATEGORIES.map((cat,ci)=>{
      const items=cat.items.map((item,ii)=>({label:item[0],origin:item[1],action:item[2],key:shoyakuKey(item[0]),rid:`s${ci}_${ii}`,cat:cat.name,importance:cat.importance,stars:cat.stars,ci,ii})).filter(x=>!shoyakuOnlyNg||shoyakuDraft?.[x.key]==='ng');
      if(!items.length)return '';
      return `<section class="kanpoCategory shoyakuCategory"><h2>${esc(cat.name)} <span class="importanceText">${esc(cat.importance)}　${esc(cat.stars)}</span></h2>${items.map(shoyakuItemHtml).join('')}</section>`;
    }).join('')||'<div class="card"><p>×の生薬はありません。</p></div>';
  }
  $('#shoyaku').innerHTML=`<div class="kanpoTop card"><div><h2 style="margin:0">🌱 生薬暗記モード</h2><p class="small" style="margin-bottom:0">○ ${st.ok}　× ${st.ng}　未選択 ${st.blank}　/ ${st.total}種類</p><p class="small" style="margin:4px 0 0">表示：${shoyakuOnlyNg?'×のみ・':''}${modeLabel}</p></div><div class="kanpoTopBtns"><button id="shoyakuCategoryMode" class="btn ${!shoyakuRandom?'primary':''}">カテゴリ順</button><button id="shoyakuRandomMode" class="btn ${shoyakuRandom?'primary':''}">🔀 ランダム</button><button id="shoyakuSaveTop" class="btn">保存</button><button id="shoyakuResetTop" class="btn">記録リセット</button><button id="shoyakuExitTop" class="btn">ホームへ</button></div></div>${body}<div class="card kanpoBottom"><button id="shoyakuNgMode" class="btn primary">${shoyakuOnlyNg?'×のみを再整列':'×のみモード'}</button>${shoyakuOnlyNg?'<button id="shoyakuAllMode" class="btn">全件表示</button>':''}${shoyakuRandom?'<button id="shoyakuReshuffle" class="btn">🔀 再シャッフル</button>':''}<button id="shoyakuSaveBottom" class="btn">保存</button><button id="shoyakuExitBottom" class="btn">ホームへ</button><div id="shoyakuSaveMsg" class="small"></div></div>`;
  $$('#shoyaku .kanpoJudge button').forEach(b=>b.onclick=e=>{const item=e.currentTarget.closest('.shoyakuItem'),key=item.dataset.key,state=e.currentTarget.dataset.state;shoyakuDraft[key]=state;shoyakuDirty=true;item.querySelector('.kanpoOk').classList.toggle('on',state==='ok');item.querySelector('.kanpoNg').classList.toggle('on',state==='ng');const st2=shoyakuStats();const p=$('#shoyaku .kanpoTop .small');if(p)p.textContent=`○ ${st2.ok}　× ${st2.ng}　未選択 ${st2.blank}　/ ${st2.total}種類`;});
  $$('#shoyaku .shoyakuAnswer').forEach(b=>b.onclick=e=>{const btn=e.currentTarget,rid=btn.dataset.reveal,kind=btn.dataset.kind,key=rid+':'+kind;const m=rid.match(/^s(\d+)_(\d+)$/);if(!m)return;const item=SHOYAKU_CATEGORIES[+m[1]].items[+m[2]],txt=kind==='origin'?item[1]:item[2];if(shoyakuRevealed.has(key)){shoyakuRevealed.delete(key);btn.classList.remove('open');btn.setAttribute('aria-expanded','false');btn.querySelector('.kanpoPlaceholder').textContent=kind==='origin'?'ここを押すと起源を表示':'ここを押すと作用を表示';}else{shoyakuRevealed.add(key);btn.classList.add('open');btn.setAttribute('aria-expanded','true');btn.querySelector('.kanpoPlaceholder').textContent=txt;}});
  $('#shoyakuSaveTop').onclick=saveShoyaku;$('#shoyakuSaveBottom').onclick=saveShoyaku;$('#shoyakuResetTop').onclick=requestShoyakuReset;$('#shoyakuExitTop').onclick=requestShoyakuExit;$('#shoyakuExitBottom').onclick=requestShoyakuExit;
  $('#shoyakuCategoryMode').onclick=()=>{shoyakuRandom=false;shoyakuOnlyNg=false;resetShoyakuReveal();renderShoyaku();window.scrollTo({top:0,behavior:'auto'});};
  $('#shoyakuRandomMode').onclick=()=>{shoyakuRandom=true;shoyakuOnlyNg=false;resetShoyakuReveal();shoyakuRandomItems=shuffledShoyaku(allShoyakuEntries());renderShoyaku();window.scrollTo({top:0,behavior:'auto'});};
  $('#shoyakuNgMode').onclick=()=>{shoyakuOnlyNg=true;resetShoyakuReveal();if(shoyakuRandom)shoyakuRandomItems=shuffledShoyaku(allShoyakuEntries().filter(x=>shoyakuDraft?.[x.key]==='ng'));renderShoyaku();window.scrollTo({top:0,behavior:'auto'});};
  if($('#shoyakuAllMode'))$('#shoyakuAllMode').onclick=()=>{shoyakuOnlyNg=false;resetShoyakuReveal();if(shoyakuRandom)shoyakuRandomItems=shuffledShoyaku(allShoyakuEntries());renderShoyaku();window.scrollTo({top:0,behavior:'auto'});};
  if($('#shoyakuReshuffle'))$('#shoyakuReshuffle').onclick=()=>{resetShoyakuReveal();shoyakuRandomItems=shuffledShoyaku(allShoyakuEntries().filter(x=>!shoyakuOnlyNg||shoyakuDraft?.[x.key]==='ng'));renderShoyaku();window.scrollTo({top:0,behavior:'auto'});};
  rememberMemory();
}
function saveShoyaku(){
  const data=JSON.parse(JSON.stringify(shoyakuDraft||{}));
  if(Number.isInteger(shoyakuSavedIndex)&&S.savedSessions[shoyakuSavedIndex]?.type==='shoyakuMemory'){S.savedSessions[shoyakuSavedIndex].progress=data;S.savedSessions[shoyakuSavedIndex].savedAt=Date.now();}
  else S.shoyakuProgress=data;
  shoyakuDirty=false;
  if(!rememberMemory()){shoyakuDirty=true;return false;}
  const msg=$('#shoyakuSaveMsg');if(msg){msg.textContent=Number.isInteger(shoyakuSavedIndex)?'保存記録を上書きしました。':'保存しました。';setTimeout(()=>{if($('#shoyakuSaveMsg'))$('#shoyakuSaveMsg').textContent='';},1800);}
}
function archiveShoyakuProgress(){
  const data=JSON.parse(JSON.stringify(shoyakuDraft||S.shoyakuProgress||{}));
  if(Number.isInteger(shoyakuSavedIndex)&&S.savedSessions[shoyakuSavedIndex]?.type==='shoyakuMemory'){S.savedSessions[shoyakuSavedIndex].progress=data;S.savedSessions[shoyakuSavedIndex].savedAt=Date.now();}
  else S.savedSessions.push({type:'shoyakuMemory',label:'生薬暗記・保存記録',progress:data,savedAt:Date.now(),positionLabel:'○×の保存記録'});
}
function ensureShoyakuResetModal(){
  if($('#shoyakuResetModal'))return;const d=document.createElement('div');d.id='shoyakuResetModal';d.className='modal';
  d.innerHTML=`<div class="modalbox"><h2>生薬暗記の記録をリセットしますか？</h2><p class="small">現在の○×を「保存した学習」に残してからリセットすることもできます。リセット後、生薬暗記モードを開くと未選択の状態から始まります。</p><div class="exitChoices"><button id="shoyakuResetSave" class="btn primary">今の状態を保存してリセット</button><button id="shoyakuResetNoSave" class="btn">保存せずリセット</button><button id="shoyakuResetCancel" class="btn">やめる</button></div></div>`;document.body.appendChild(d);
  $('#shoyakuResetSave').onclick=()=>performShoyakuReset(true);$('#shoyakuResetNoSave').onclick=()=>performShoyakuReset(false);$('#shoyakuResetCancel').onclick=()=>$('#shoyakuResetModal').classList.remove('show');
}
function requestShoyakuReset(){ensureShoyakuResetModal();$('#shoyakuResetModal').classList.add('show');}
function performShoyakuReset(archive){
  delete S.resume;
  if(archive)archiveShoyakuProgress();
  S.shoyakuProgress={};shoyakuDraft={};shoyakuSavedIndex=null;shoyakuDirty=false;shoyakuOnlyNg=false;shoyakuRandom=false;shoyakuRandomItems=[];resetShoyakuReveal();
  save();$('#shoyakuResetModal')?.classList.remove('show');renderHome();
}
function ensureShoyakuExitModal(){
  if($('#shoyakuExitModal'))return;const d=document.createElement('div');d.id='shoyakuExitModal';d.className='modal';
  d.innerHTML=`<div class="modalbox"><h2>生薬暗記を終了しますか？</h2><p class="small">「自動保存して戻る」で、次回も同じ位置から再開できます。</p><div class="exitChoices"><button id="shoyakuPause" class="btn primary">自動保存して戻る</button><button id="shoyakuExitSave" class="btn">保存して戻る</button><button id="shoyakuExitDiscard" class="btn">自動保存を破棄して戻る</button><button id="shoyakuExitCancel" class="btn">生薬暗記に戻る</button></div></div>`;document.body.appendChild(d);
  $('#shoyakuPause').onclick=()=>{if(!rememberMemory())return;$('#shoyakuExitModal').classList.remove('show');renderHome();};
  $('#shoyakuExitSave').onclick=()=>{if(saveShoyaku()===false)return;$('#shoyakuExitModal').classList.remove('show');shoyakuDraft=null;shoyakuSavedIndex=null;shoyakuDirty=false;renderHome();};
  $('#shoyakuExitDiscard').onclick=()=>{delete S.resume;save();$('#shoyakuExitModal').classList.remove('show');shoyakuDraft=null;shoyakuSavedIndex=null;shoyakuDirty=false;renderHome();};
  $('#shoyakuExitCancel').onclick=()=>$('#shoyakuExitModal').classList.remove('show');
}
function requestShoyakuExit(){if(!shoyakuDirty){shoyakuDraft=null;shoyakuSavedIndex=null;renderHome();return;}ensureShoyakuExitModal();$('#shoyakuExitModal').classList.add('show');}

function integrity(){
  const errs=[];
  for(const r of ['okayama','kumamoto']){
    const bank=window.QUIZ_BANKS?.[r]||[];
    const key=window.ANSWER_KEYS?.[r]||{};
    if(bank.length!==(r==='kumamoto'?840:720))errs.push(`${r}:問題数`);
    if(new Set(bank.map(q=>q.id)).size!==bank.length)errs.push(`${r}:ID重複`);
    bank.forEach(q=>{
      const expected=q.allCorrect?'ALL':q.answer;
      if(key[q.id]!==expected)errs.push(`${r}:${q.id}`);
    });
  }
  return errs;
}
function esc(s){return String(s??'').replace(/[&<>"']/g,m=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[m]));}
function exportData(){
  const b=new Blob([JSON.stringify(S,null,2)],{type:'application/json'}),a=document.createElement('a');
  a.href=URL.createObjectURL(b);a.download='登録販売者_進捗.json';a.click();
}
function importData(f){
  const r=new FileReader();r.onload=()=>{try{
    S=Object.assign(blank(),JSON.parse(r.result));
    Q=window.QUIZ_BANKS?.[regionKey()]||window.QUIZ_QUESTIONS;
    parkQuiz();save();renderHome();$('#modal').classList.remove('show');
  }catch{alert('読み込めません');}};r.readAsText(f);
}
function statDestination(filter){
  const dest={kind:'list',filter};
  if(page==='kanpo'){ if(kanpoDirty){requestKanpoExit();} else goDestination(dest); return; }
  if(page==='shoyaku'){ if(shoyakuDirty){requestShoyakuExit();} else goDestination(dest); return; }
  if(S.active) requestExit(dest); else goDestination(dest);
}

window.addEventListener('DOMContentLoaded',()=>{
  const e=integrity();
  if(e.length){document.body.innerHTML='<pre>正答データ検証エラー\n'+e.slice(0,20).join('\n')+'</pre>';return;}
  syncRegionUI();
  $('#kanpo').addEventListener('click',e=>{
    if(e.target.closest('.kanpoJudge button,.kanpoAnswer,.shoyakuAnswer'))rememberMemory();
  });
  $('#regionOkayama').onclick=()=>switchRegion('okayama');
  $('#shoyaku').addEventListener('click',e=>{
    if(e.target.closest('.kanpoJudge button,.kanpoAnswer,.shoyakuAnswer'))rememberMemory();
  });
  $('#regionKumamoto').onclick=()=>switchRegion('kumamoto');
  $('#tabHome').onclick=()=>page==='kanpo'?requestKanpoExit():page==='shoyaku'?requestShoyakuExit():(S.active?requestExit({kind:'home'}):renderHome());
  $('#tabWeak').onclick=()=>{if(page==='kanpo'){if(kanpoDirty){requestKanpoExit();}else renderList('weak');}else if(page==='shoyaku'){if(shoyakuDirty){requestShoyakuExit();}else renderList('weak');}else S.active?requestExit({kind:'list',filter:'weak'}):renderList('weak');};
  $('#settings').onclick=()=>{syncMemoSetting();$('#modal').classList.add('show');};
  if($('#memoToggle')) $('#memoToggle').onchange=e=>{S.memoOff=!e.target.checked;syncMemoSetting();save();};
  $('#close').onclick=()=>$('#modal').classList.remove('show');
  $('#reset').onclick=()=>{if(confirm('全記録を消しますか？')){const r=regionKey();S=blank();S.currentRegion=r;Q=window.QUIZ_BANKS[r];save();renderHome();$('#modal').classList.remove('show');}};
  $('#export').onclick=exportData;
  $('#import').onchange=e=>e.target.files[0]&&importData(e.target.files[0]);
  $('#seen').closest('.stat').onclick=()=>statDestination('answered');
  $('#correct').closest('.stat').onclick=()=>statDestination('correct');
  $('#weak').closest('.stat').onclick=()=>statDestination('weak');
  $$('.stat').forEach(x=>{x.classList.add('statLink');x.setAttribute('role','button');x.tabIndex=0;});
  renderHome();
  if('serviceWorker'in navigator&&location.protocol.startsWith('http')) navigator.serviceWorker.register('./sw.js').catch(()=>{});
});
