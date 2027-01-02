
(function(){
'use strict';
var SYSTEMS={"ダーク・クラシカル系": [["ゴシック", "gothic style"], ["ヴィジュアル系", "visual kei style"], ["グランジ", "grunge style"], ["ダークアカデミア", "dark academia style"], ["ヴァンパイア風", "vampire style"], ["退廃系", "decadent style"], ["クラシカル", "classical style"], ["ヴィクトリアン", "Victorian style"]], "可愛い・甘め系": [["ロリータ", "lolita fashion"], ["量産型", "ryousangata fashion"], ["ガーリー", "girly style"], ["天使界隈", "tenshi kawaii style"], ["セーラー", "sailor style"], ["姫系", "princess style"], ["王子系", "prince style"], ["地雷系", "jirai kei fashion"], ["フェアリー系", "fairy kei fashion"], ["ドーリー系", "dolly style"], ["パステル系", "pastel style"]], "ストリート・カジュアル系": [["ストリート", "street fashion"], ["パンク", "punk style"], ["ロック", "rock style"], ["カジュアル", "casual style"], ["ヒップホップ", "hip hop style"], ["スポーティー", "sporty style"], ["アメカジ", "American casual style"], ["スケーター", "skater style"], ["Y2K", "Y2K fashion"], ["サブカル系", "subculture fashion"], ["ノームコア", "normcore style"], ["アウトドア", "outdoor style"], ["ワーク", "workwear style"], ["アイビー", "Ivy style"], ["トラッド", "traditional style"], ["プレッピー", "preppy style"]], "エレガント・モード系": [["モード", "mode fashion"], ["エレガント", "elegant style"], ["アンティーク", "antique style"], ["フォーマル", "formal style"], ["ミニマル", "minimalist style"], ["アバンギャルド", "avant-garde style"], ["貴族風", "aristocratic style"], ["フェミニン", "feminine style"], ["マスキュリン", "masculine style"], ["ビジネス", "business style"], ["ダンディ", "dandy style"]], "和・中華・民族系": [["和風", "Japanese style"], ["中華風", "Chinese style"], ["民族衣装風", "folk costume style"], ["大正浪漫風", "Taisho romantic style"], ["オリエンタル", "oriental style"], ["和モダン", "Japanese modern style"]], "その他": [["アイドル", "idol style"], ["レトロ", "retro style"], ["近未来風", "futuristic style"], ["自然派", "nature-inspired style"], ["テックウェア", "techwear style"], ["マリン系", "marine style"], ["ボヘミアン", "bohemian style"], ["スチームパンク", "steampunk style"], ["ミリタリー", "military style"], ["サイバー", "cyber style"]]};
var THEMES={"なし": [["なし", ""]], "イベント": [["ハロウィン", "Halloween theme"], ["クリスマス", "Christmas theme"], ["バレンタイン", "Valentine theme"], ["お正月", "New Year theme"], ["夏祭り", "summer festival theme"], ["ひな祭り", "Hinamatsuri theme"], ["七夕", "Tanabata theme"], ["イースター", "Easter theme"], ["節分", "Setsubun theme"]], "季節性": [["お花見", "hanami theme"], ["梅雨", "rainy season theme"], ["花火", "fireworks theme"], ["海水浴", "beach theme"], ["お月見", "moon viewing theme"], ["紅葉", "autumn leaves theme"], ["収穫祭", "harvest festival theme"], ["雪まつり", "snow festival theme"]], "世界観": [["マリン", "marine theme"], ["アンティークドール", "antique doll theme"], ["ロココ", "rococo theme"], ["ブライダル", "bridal theme"], ["フラワー", "flower theme"], ["サーカス", "circus theme"], ["海賊", "pirate theme"], ["現代都市", "modern city setting"], ["現代学園", "modern school setting"], ["近未来都市", "near-future city setting"], ["宇宙文明", "space civilization setting"], ["サイバーパンク都市", "cyberpunk city setting"], ["レトロフューチャー", "retro-future setting"], ["ソーラーパンク都市", "solarpunk city setting"], ["バイオパンク都市", "biopunk city setting"], ["ディストピア都市", "dystopian city setting"], ["ポストアポカリプス", "post-apocalyptic setting"], ["大正浪漫", "Taisho romanticism setting"], ["昭和レトロ", "Showa retro setting"], ["ヴィクトリア朝", "Victorian era setting"], ["中世ヨーロッパ", "medieval European setting"], ["古代文明", "ancient civilization setting"], ["宮廷・王朝", "royal court setting"], ["産業革命都市", "industrial revolution city setting"], ["スチームパンク都市", "steampunk city setting"], ["ディーゼルパンク都市", "dieselpunk city setting"], ["西洋ファンタジー", "western fantasy setting"], ["和風ファンタジー", "Japanese fantasy setting"], ["中華ファンタジー", "Chinese fantasy setting"], ["神話時代", "mythological age setting"], ["魔法都市", "magic city setting"], ["異世界冒険譚", "another-world adventure setting"], ["幻想郷", "fantastical realm setting"], ["ダークファンタジー", "dark fantasy setting"], ["海洋ファンタジー", "ocean fantasy setting"], ["森林ファンタジー", "forest fantasy setting"], ["氷雪ファンタジー", "snow and ice fantasy setting"], ["砂漠ファンタジー", "desert fantasy setting"], ["錬金術都市", "alchemy city setting"], ["和風怪異譚", "Japanese supernatural tale setting"], ["ゴシックホラー", "gothic horror setting"], ["クトゥルフ神話風", "Cthulhu mythos setting"], ["童話世界", "fairy tale world"], ["夢世界", "dream world"], ["悪夢世界", "nightmare world"], ["鏡の世界", "mirror world"], ["人形の国", "doll kingdom setting"], ["お菓子の世界", "sweets world"], ["天界", "heavenly realm"], ["魔界", "demon realm"], ["冥界", "underworld"], ["精霊郷", "spirit realm"], ["海底都市", "underwater city setting"], ["天空都市", "sky city setting"], ["地下都市", "underground city setting"], ["移動都市", "moving city setting"], ["月面都市", "lunar city setting"], ["宝石の国", "gem kingdom setting"], ["カード王国", "card kingdom setting"]]};
var MOTIF_GROUPS=[["装飾・小物", [["リボン", "ribbon motif"], ["鍵と錠前", "key and lock motif"], ["時計", "clock motif"], ["十字架", "cross motif"], ["宝石", "gem motif"], ["王冠", "crown motif"], ["鎖", "chain motif"], ["安全ピン", "safety pin motif"], ["鏡", "mirror motif"], ["トランプ", "playing card motif"], ["チェス", "chess motif"], ["歯車", "gear motif"], ["燭台", "candlestick motif"], ["ランタン", "lantern motif"], ["オルゴール", "music box motif"], ["仮面", "mask motif"], ["羽根", "feather motif"], ["ハート", "heart motif"], ["本", "book motif"], ["ガラス", "glass motif"], ["針と糸", "needle and thread motif"]]], ["お菓子・食べ物", [["キャンディ", "candy motif"], ["マカロン", "macaron motif"], ["チョコレート", "chocolate motif"], ["イチゴ", "strawberry motif"], ["ハチミツ", "honey motif"], ["ケーキ", "cake motif"], ["チェリー", "cherry motif"], ["角砂糖と紅茶", "sugar cube and tea motif"]]], ["動物", [["うさぎ", "rabbit motif"], ["蝶", "butterfly motif"], ["猫", "cat motif"], ["狐", "fox motif"], ["狼", "wolf motif"], ["蛇", "snake motif"], ["コウモリ", "bat motif"], ["カラス", "crow motif"], ["白鳥", "swan motif"], ["クラゲ", "jellyfish motif"], ["金魚", "goldfish motif"], ["竜", "dragon motif"], ["ユニコーン", "unicorn motif"], ["孔雀", "peacock motif"], ["ハチ", "bee motif"]]], ["花・植物", [["花", "flower motif"], ["薔薇", "rose motif"], ["百合", "lily motif"], ["桜", "cherry blossom motif"], ["蓮", "lotus motif"], ["椿", "camellia motif"], ["藤", "wisteria motif"], ["菫", "violet motif"], ["紫陽花", "hydrangea motif"], ["彼岸花", "red spider lily motif"], ["向日葵", "sunflower motif"], ["鈴蘭", "lily of the valley motif"], ["茨", "thorn motif"], ["蔦", "ivy motif"], ["四つ葉のクローバー", "four-leaf clover motif"]]], ["天体・自然", [["月と星", "moon and star motif"], ["太陽", "sun motif"], ["海の泡", "sea foam motif"], ["流星", "shooting star motif"], ["雨", "rain motif"], ["雪", "snow motif"], ["氷", "ice motif"], ["炎", "flame motif"], ["雷", "lightning motif"], ["雲", "cloud motif"], ["霧", "fog motif"], ["虹", "rainbow motif"], ["夜空", "night sky motif"], ["結晶", "crystal motif"], ["貝殻", "seashell motif"]]], ["幻想・怪奇", [["天使", "angel motif"], ["悪魔", "demon motif"], ["幽霊", "ghost motif"], ["人形", "doll motif"], ["魔法陣", "magic circle motif"], ["聖杯", "holy grail motif"], ["眼球", "eyeball motif"], ["骸骨", "skull motif"], ["魂", "soul motif"], ["夢", "dream motif"], ["呪いの紋様", "cursed pattern motif"], ["異形の触手", "tentacle motif"]]]];
var ORDER=['テーマ','系統','系統②','モチーフ','アウター','アウター装飾','アウター柄','トップス','トップス装飾','トップス柄','襟・首元','トップス丈','ボトムス','ボトムス丈','ボトムス装飾','ボトムス柄','シルエット','靴下','靴','小物','特徴①','特徴②'];

/* 一体型はトップス側で引く。kindで内部抽選（丈・形・脚ぐり）を決める */
var ONEPIECE=[
 ['ジャンパースカート','skirt'],
 ['キャミソールドレス','dress'],['シャツワンピース','skirt'],['ニットワンピース','skirt'],
 ['ラップドレス','dress'],['ベビードールドレス','dress'],['サンドレス','dress'],
 ['オーバーオール','pants'],['サロペットスカート','skirt'],['ツーピーススーツ','skirt'],['スリーピーススーツ','skirt'],['パンツスーツ','pants'],['スカートスーツ','skirt'],['タキシード','pants'],['燕尾服','pants'],['甚平','pants'],['トラックスーツ','pants'],['スウェットセットアップ','skirt'],['デニムセットアップ','skirt'],['ジャンプスーツ','pants'],['ショートジャンプスーツ','shortpants'],
 ['レオタード','leotard'],['ボディースーツ','leotard'],['ビキニ型ボディースーツ','leotard'],
 ['着物','wafuku'],['浴衣','wafuku'],['チャイナドレス','dress'],['韓服','wafuku'],['ナース服','skirt'],['修道女の衣装','skirt'],['メイド服','skirt'],['プリンセスドレス','dress'],['マーメイドドレス','dress'],['Aラインドレス','dress'],['バルーンドレス','dress'],['ティアードドレス','dress'],['キャミソールワンピース','skirt'],['フレアワンピース','skirt'],['ティアードワンピース','skirt'],['セーラーワンピース','skirt'],['ウエスト切り替えワンピース','skirt'],['エンパイアワンピース','skirt'],['チュニックワンピース','skirt'],['オーバーサイズワンピース','skirt'],['スウェットワンピース','skirt'],['コルセットワンピース','skirt'],['ペプラムドレス','dress'],['プリンセスラインドレス','dress'],['エンパイアドレス','dress'],['ビスチェドレス','dress'],['ワンショルダードレス','dress'],['コルセットドレス','dress'],['フィッシュテールドレス','dress'],['イブニングドレス','dress'],['ボールドレス','dress'],['ブライダルドレス','dress'],['十二単風衣装','wafuku'],['エプロンワンピース','skirt'],['パーカーワンピース','skirt'],['デニムワンピース','skirt']];
/* セーターはトップス、タートルネックは首元の形。カーディガン・ジャケット・ボレロはアウター側だけに置く */
var TOPS=['シャツ','ブラウス','オーバーサイズシャツ','Tシャツ','タンクトップ','キャミソール','ベアトップ','スウェット','ニットセーター','コルセットトップス','ビスチェ','ポロシャツ','セーラー服の上衣','軍服風の上衣','学ランの上衣','和装の上衣','巫女装束の上衣','中華風の上衣','神官風の上衣','騎士風の上衣','警察服の上衣','執事服の上衣','アイドル衣装の上衣','スチュワーデス風の上衣','パティシエ服の上衣','祭服風の上衣','陰陽師風の上衣','狩衣','直垂','道士風の上衣','漢服の上衣','海賊風の上衣','王子服の上衣','クロップドトップス','リブニットトップス','メッシュトップス','レーストップス','シアートップス','ロングスリーブTシャツ','カットソー','ドレスシャツ','オックスフォードシャツ','オープンカラーシャツ','キューバシャツ','バンドカラーシャツ','ヘンリーネックシャツ','ベースボールシャツ','ボウリングシャツ','ウエスタンシャツ','フランネルシャツ','ニットベスト','ラガーシャツ','ペプラムトップス','チュニック','ラップトップス','アオザイ風上衣','民族風刺繍ブラウス','アラビアン風上衣'];
var BARE_TOPS=['タンクトップ','キャミソール','ベアトップ','ビスチェ','コルセットトップス'];
var BOTTOM_GROUPS={
 'スカート':['ストレートスカート','タイトスカート','Aラインスカート','フレアスカート','サーキュラースカート','プリーツスカート','ティアードスカート','ギャザースカート','バルーンスカート','マーメイドスカート','ラップスカート','アシンメトリースカート','フィッシュテールスカート','パネルスカート','サロンスカート','制服スカート','ボックスプリーツスカート','コクーンスカート','チュールスカート','バッスルスカート'],
 'パンツ':['ショートパンツ','ハーフパンツ','スラックス','スキニーパンツ','ワイドパンツ','バギーパンツ','カーゴパンツ','バルーンパンツ','かぼちゃパンツ','ブルマショーツ','ジョガーパンツ','フレアパンツ','サルエルパンツ','キュロット','制服スラックス','テーパードパンツ','ブーツカットパンツ','パラシュートパンツ','ガウチョパンツ','ニッカーポッカーズ','ボンタン'],
 '伝統衣装':['行灯袴','馬乗袴','ミニ袴','たっつけ袴','もんぺ','袴風スカート','着物風ロングスカート','帯付き巻きスカート','巫女袴','チャイナ風スカート','馬面裙風スカート','漢服風ロングスカート','韓服風スカート','サリー風スカート','アオザイ風パンツ','民族風ロングスカート','アラビアン風サルエルパンツ','砂漠風ロングスカート']};
/* パニエ・ドロワーズ・ペチコート・オーバースカートは補助衣装として内部で引く */
var AUX=['なし','パニエ','ペチコート','ドロワーズ'];
var TOP_LEN=['胸下丈','極短クロップド丈','クロップド丈','ウエスト丈','腰丈','チュニック丈','ロング丈'];
var SKIRT_LEN=['マイクロミニ丈','ミニ丈','膝上丈','膝丈','ミディ丈','ロング丈','マキシ丈','床に届く丈'];
var PANTS_LEN=['極短ショート丈','ショート丈','膝上丈','膝丈','七分丈','足首丈','フルレングス'];
var WAIST=['ローライズ','標準ウエスト','ハイウエスト','超ハイウエスト'];
var DRESS_SHAPE=['Aライン','プリンセスライン','ベルライン','エンパイアライン','マーメイドライン','フィット＆フレア','スレンダーライン','シースライン','バルーンシルエット'];
var LEG_OPENING=['低めの脚ぐり','標準の脚ぐり','ハイレグ','極ハイレグ'];
var OUTER=['なし','ショートコート','ロングコート','トレンチコート','チェスターコート','ダッフルコート','ライダースジャケット','デニムジャケット','ボンバージャケット','ファージャケット','ブレザー','ジャケット','軍服風コート','ボレロ','ケープ','マント','ブルゾン','MA-1','スタジャン','マウンテンパーカー','ウインドブレーカー','カーディガン','羽織','ローブ','ベスト','パーカー','ピーコート','ステンカラーコート','ダウンコート','モッズコート','テールコート','モーニングコート','ケープコート','フード付きコート','テーラードジャケット','ノーカラージャケット','ミリタリージャケット','クロップドジャケット','ロングジャケット','ナポレオンジャケット','ポンチョ','フード付きケープ','ショートケープ','フード付きマント','肩掛けマント','ファーケープ','陣羽織','道行コート','道中着','打掛','ちゃんちゃんこ','フード付きローブ','神官風ローブ','騎士風マント','魔法使い風マント','コックコート','白衣','カフタン','チャイナジャケット','刺繍ベスト'];
var SOCKS=['なし','裸足','アンクルソックス','クルーソックス','ハイソックス','オーバーニーソックス','ルーズソックス','タイツ','ストッキング','レギンス','足袋','シアータイツ','網タイツ','柄タイツ','レースタイツ','カラータイツ','フットカバー','ラインソックス','フリルソックス','レースソックス','ガーターストッキング','トレシカ','グラデーションタイツ'];
var LEG_ADD=['なし','レッグウォーマー','ルーズレッグウォーマー','靴下ガーター','太ももガーター','太ももベルト','ガーターベルト','太ももハーネス','アンクレット','足首リボン','膝当て','すね当て','足首チェーン','レースの足首飾り','膝上リボン','太ももチェーン','すねの編み上げ','足首ファー','レッグリボン'];
var SHOES=['なし','ローファー','メリージェーン','パンプス','バレエシューズ','スニーカー','ハイカットスニーカー','ショートブーツ','ロングブーツ','ニーハイブーツ','オーバーニーブーツ','レースアップブーツ','騎士風ブーツ','サンダル','下駄','草履','オープントゥパンプス','ミュール','ストラップシューズ','オックスフォードシューズ','編み上げシューズ','チャイナシューズ','ミドルブーツ','コンバットブーツ','ウエスタンブーツ','チェルシーブーツ','エンジニアブーツ','ワークブーツ','ファーブーツ','デッキシューズ','グラディエーターサンダル'];
var SHOE_SOLE=['フラットソール','ローヒール','厚底','極厚底','ウェッジソール'];
var SHOE_FASTEN=['ストラップ','靴紐','バックル','ファスナー','留め具なし'];
var ACCESSORY_GROUPS={
 '頭・髪':['ベレー帽','シルクハット','キャスケット','制帽','キャップ','バケットハット','ニット帽','麦わら帽子','ボンネット','ヘッドドレス','ティアラ','王冠','カチューシャ','ヘアバンド','ヘアリボン','大きなヘアボウ','ヘアクリップ','ヘアピン','かんざし','花冠','ヴェール','ゴーグル','額飾り','ミニハット','バレッタ'],
 '首・胸元':['チョーカー','リボンタイ','ネクタイ','蝶ネクタイ','クラバット','スカーフ','ペンダント','ネックレス','重ね付けネックレス','ロケットペンダント','ブローチ','カメオブローチ','付け襟','胸元の大きなリボン','マフラー','ファーティペット','アスコットタイ','ボロタイ','クロスタイ','ネッカチーフ','ジャボ','ポケットチーフ','タイピン','ブートニエール'],
 '肩・腕・手':['ロンググローブ','ショートグローブ','指なし手袋','レース手袋','ミトン','アームカバー','カフス','ブレスレット','バングル','腕章','アームバンド','肩飾り','肩章','指輪','手甲','オペラグローブ','ガントレット','アームウォーマー','腕時計','カフリンクス'],
 '腰':['細い腰ベルト','太い腰ベルト','コルセットベルト','帯','腰リボン','サッシュベルト','チェーンベルト','サスペンダー','ボディーハーネス','ウエストポーチ','腰に下げる飾り紐','腰に下げるタッセル','腰に巻く飾り布','カマーバンド','ウエストチェーン'],
 '顔・耳':['丸眼鏡','細フレーム眼鏡','モノクル','眼帯','装飾付き眼帯','マスク','ピアス','イヤーカフ','チェーンピアス','ヘッドフォン','耳当て','メガネチェーン'],
 'バッグ・持ち物':['ハンドバッグ','ショルダーバッグ','ミニバッグ','リュック','巾着','がま口バッグ','腰下げポーチ','本','魔導書','懐中時計','扇子','和傘','レースの日傘','ステッキ','魔法の杖','ランタン','ぬいぐるみ','ぬいぐるみチャーム','キーホルダー','ポシェット','クラッチバッグ','傘','日傘','花束','剣','マイク','カメラ']};
var SIL_FIT=['スリムフィット','タイト','リラックスフィット','オーバーサイズ','上半身にボリューム','下半身にボリューム'];
var SIL_LINE=['Aライン','Xライン','Iライン','Hライン','Yライン','フィット＆フレア','プリンセスライン','ベルライン','マーメイドライン','トランペットライン','バルーン','コクーン'];
var COLLAR=['襟なし','丸襟','大きな丸襟','シャツ襟','ボタンダウン襟','立ち襟','セーラー襟','ノッチドラペル','ピークドラペル','ショールカラー','ケープカラー','フリル襟','レース襟','ラッフルカラー','ジャボ付き襟','アシンメトリーカラー'];
/* オフショルダーは襟・首元、オープンショルダーは特徴①②（2027-01-02の決定） */
var NECKLINE=['クルーネック','Uネック','Vネック','スクエアネック','ハートネック','ボートネック','ハイネック','タートルネック','モックネック','ホルターネック','ワンショルダー','ストレートネック','オフショルダー'];
var SLEEVE_LEN=['袖なし','キャップスリーブ','半袖','五分袖','七分袖','長袖','手の甲まで覆う袖'];
var SLEEVE_SHAPE=['ストレートスリーブ','パフスリーブ','バルーンスリーブ','ベルスリーブ','フレアスリーブ','レッグオブマトンスリーブ','ランタンスリーブ','ギャザースリーブ','ラグランスリーブ','ドロップショルダー','着物袖','振袖','スリットスリーブ','ケープスリーブ','フリルスリーブ','レーススリーブ'];
var HEM=['ストレートヘム','フレアヘム','スカラップヘム','ペタルヘム','ハンカチーフヘム','ハイローヘム','フィッシュテール','左右非対称の裾','ティアード','裾絞り','折り返し','切りっぱなし','トレーン付き','フリル裾','レース裾','バルーン裾','ドレープ裾','スリット裾','ペプラム裾','ラッフル裾','ギャザー裾','リボン裾','ファー裾'];
var COLOR_COMBO=['黒×白','黒×ピンク','黒×赤','黒×紫','黒×銀','黒×金','白×水色','白×ピンク','白×金','白×銀','紫×銀','ラベンダー×白','茶×クリーム','紺×白','濃紺×金','深緑×金','紅×白×金','朱×黒×金','藍×白','翡翠×白','ボルドー×金','ミント×クリーム','ベージュ×オリーブ','生成り×淡桃','茶×橙','灰×黒','ピンク×黒×白','赤×青','紫×黄色','オレンジ×青'];
var COLOR_SINGLE=['漆黒','黒','青黒','黒灰','灰','銀灰','銀','白','乳白色','黒茶','こげ茶','栗色','茶','赤茶','琥珀色','キャラメル','ミルクティー','灰茶','金','白金','淡金','亜麻色','蜂蜜色','山吹色','黄色','レモンイエロー','赤','深紅','朱色','茜色','ワインレッド','ボルドー','ピンク','淡いピンク','桜色','桃色','ローズピンク','サーモンピンク','くすみピンク','マゼンタ','オレンジ','淡いオレンジ','杏色','柿色','緑','深緑','若草色','黄緑','ミントグリーン','翡翠色','青緑','オリーブ','抹茶色','水色','空色','氷青','青','群青','紺','藍色','瑠璃色','ターコイズ','くすみ青','紫','濃紫','藤色','ラベンダー','青紫','赤紫','菫色','葡萄色','虹色'];
var COLOR_GROUPS={'モノトーン':COLOR_SINGLE.slice(0,9),'茶系':COLOR_SINGLE.slice(9,18),'金・黄色系':COLOR_SINGLE.slice(18,26),'赤系':COLOR_SINGLE.slice(26,32),'ピンク系':COLOR_SINGLE.slice(32,40),'オレンジ系':COLOR_SINGLE.slice(40,44),'緑系':COLOR_SINGLE.slice(44,53),'青・水色系':COLOR_SINGLE.slice(53,63),'紫系':COLOR_SINGLE.slice(63,71),'特殊':COLOR_SINGLE.slice(71)};
var COLOR_PATTERN=['単色','同系色','ツートン','三色配色','補色','パステル配色','モノトーン配色','差し色入り'];
var COLOR_PLACE=['上下で色分け','襟・袖口を別色にする','裏地を別色にする','裾を別色にする','切り替え部分を別色にする','左右で色分け','グラデーション','縁取りを別色にする'];
var MATERIAL=['綿','麻','シルク','サテン','ベルベット','レース','シフォン','オーガンジー','チュール','ニット','デニム','革','合皮','エナメル','メッシュ','ツイード','ウール','ファー','フェイクファー','フリース','透明ビニール','メタリック生地','ホログラム生地','オーロラ素材','ジャカード','ブロケード','コーデュロイ'];
/* 柄は素材と分けて内部で引く */
var PATTERN=['チェック柄','タータンチェック','ストライプ柄','水玉柄','千鳥格子','アーガイル柄','ダマスク柄','花柄','薔薇柄','市松模様','麻の葉模様','青海波','唐草模様','幾何学模様','星柄','ハート柄','トランプ柄','アニマル柄','縞模様','鱗模様','雲模様','波模様'];
var DECOR=['フリル','ラッフル','レース縁取り','リボン結び','大きなリボン','編み上げ','チェーン','金ボタン','飾りボタン','バックル','スタッズ','ハトメ','刺繍','金糸刺繍','銀糸刺繍','ワッペン','アップリケ','ビジュー','パール','ビーズ刺繍','クリスタル','ラインストーン','タッセル','飾り紐','組紐','パイピング','飾りテープ','勲章','飾り肩紐','チャイナボタン','金属チャーム','配色ライン','胸元の飾り布','二列ボタン','くるみボタン','フリンジ','ピンタック','スモッキング','胸当て布','フリルビブ','プリーツビブ','胸元のクロスストラップ','タック','ボックスプリーツ','アコーディオンプリーツ','肩のリボン結び','カフスボタン','折り返しカフス','袖口リボン','比翼仕立て','飾りポケット','フラップポケット','背中のリボン結び','Dリング','トグルボタン','水引飾り','蝶結び','発光する刺繍','羽根飾り','ウエストリボン','大きなバックリボン','サイドリボン','二重ベルト','帯風の腰布','腰から垂れるタッセル','段重ねのフリル','裾の刺繍','サイドライン','カーゴポケット','配色ステッチ','帯締め','帯留め','装飾プレート','クロスストラップ','大きな腰リボン','バックリボン','房付きの帯飾り','宝石付きブローチ','花型の金属飾り','飾りチェーン','チェーン付きハーネス','花枝の刺繍','帯風の布飾り','腰から垂れる飾り紐','シアーオーバースカート','オーバースカート','ギャザー','キルティング'];
var DECOR_POS=['襟','首元','胸元','肩','袖','袖口','腰','背中','裾'];
/* 特徴は構造・着方だけ。丈・柄・脚ぐり・巻きスカート等は各項目の内部抽選へ */
var FEATURE=['オープンショルダー','左右非対称','重ね着','背中開き','お腹の一部が見えるデザイン','胸元のカットアウト','肩のカットアウト','腰のカットアウト','サイドスリット','フロントスリット','バックスリット','取り外せる袖','取り外せる襟','ペプラム付き','コルセット風の腰まわり','ドレープ','シャーリング','ラップ構造','斜め合わせ','異素材の切り替え','透け生地の切り替え','前開き','腰から垂れる飾り布','オーバースカート付き','ケープ付き','背中の編み上げ','ダメージ加工','透け感'];

var state={},locked={};
function pick(a){return a[Math.floor(Math.random()*a.length)];}
function pickEx(a,ex){var p=a.filter(function(x){return ex.indexOf(x)<0;});return pick(p.length?p:a);}
/* 日本語候補→英語タグの対応表。候補を増やしたらここにも英語を足す */
var EN={"ジャンパースカート":"jumper skirt","キャミソールドレス":"camisole dress","シャツワンピース":"shirt dress","ニットワンピース":"knit dress","ラップドレス":"wrap dress","ベビードールドレス":"babydoll dress","サンドレス":"sundress","オーバーオール":"overalls","サロペットスカート":"salopette skirt","ジャンプスーツ":"jumpsuit","ショートジャンプスーツ":"short jumpsuit","レオタード":"leotard","ボディースーツ":"bodysuit","ビキニ型ボディースーツ":"bikini-style bodysuit","着物":"kimono","浴衣":"yukata","チャイナドレス":"cheongsam dress","韓服":"hanbok","ナース服":"nurse uniform","修道女の衣装":"nun outfit","メイド服":"maid outfit","プリンセスドレス":"princess dress","マーメイドドレス":"mermaid dress","Aラインドレス":"A-line dress","バルーンドレス":"balloon dress","ティアードドレス":"tiered dress","キャミソールワンピース":"camisole dress","フレアワンピース":"flared dress","ティアードワンピース":"tiered dress","セーラーワンピース":"sailor dress","ウエスト切り替えワンピース":"waist-seamed dress","エンパイアワンピース":"empire waist dress","チュニックワンピース":"tunic dress","オーバーサイズワンピース":"oversized dress","スウェットワンピース":"sweatshirt dress","コルセットワンピース":"corset dress","ペプラムドレス":"peplum dress","プリンセスラインドレス":"princess-line dress","エンパイアドレス":"empire dress","ビスチェドレス":"bustier dress","ワンショルダードレス":"one-shoulder dress","コルセットドレス":"corset dress","フィッシュテールドレス":"fishtail dress","イブニングドレス":"evening dress","ボールドレス":"ball gown","ブライダルドレス":"bridal dress","十二単風衣装":"junihitoe-style outfit","エプロンワンピース":"apron dress","パーカーワンピース":"hoodie dress","デニムワンピース":"denim dress","シャツ":"shirt","ブラウス":"blouse","オーバーサイズシャツ":"oversized shirt","Tシャツ":"t-shirt","タンクトップ":"tank top","キャミソール":"camisole","ベアトップ":"strapless top","スウェット":"sweatshirt","ニットセーター":"knit sweater","コルセットトップス":"corset top","ビスチェ":"bustier","ポロシャツ":"polo shirt","セーラー服の上衣":"sailor uniform top","軍服風の上衣":"military-style uniform top","学ランの上衣":"gakuran school uniform top","和装の上衣":"Japanese-style top","巫女装束の上衣":"miko outfit top","中華風の上衣":"Chinese-style top","神官風の上衣":"priest-style top","騎士風の上衣":"knight-style top","警察服の上衣":"police uniform top","執事服の上衣":"butler uniform top","アイドル衣装の上衣":"idol outfit top","スチュワーデス風の上衣":"flight attendant-style top","パティシエ服の上衣":"patissier uniform top","祭服風の上衣":"ritual garment top","陰陽師風の上衣":"onmyoji-style top","狩衣":"kariginu hunting robe","直垂":"hitatare robe","道士風の上衣":"Taoist priest-style top","漢服の上衣":"hanfu top","海賊風の上衣":"pirate-style top","王子服の上衣":"prince outfit top","クロップドトップス":"cropped top","リブニットトップス":"ribbed knit top","メッシュトップス":"mesh top","レーストップス":"lace top","シアートップス":"sheer top","ロングスリーブTシャツ":"long-sleeve t-shirt","カットソー":"cut-and-sew top","ラガーシャツ":"rugby shirt","ペプラムトップス":"peplum top","チュニック":"tunic","ラップトップス":"wrap top","スカート":"skirt","ストレートスカート":"straight skirt","タイトスカート":"tight skirt","Aラインスカート":"A-line skirt","フレアスカート":"flared skirt","サーキュラースカート":"circle skirt","プリーツスカート":"pleated skirt","ティアードスカート":"tiered skirt","ギャザースカート":"gathered skirt","バルーンスカート":"balloon skirt","マーメイドスカート":"mermaid skirt","ラップスカート":"wrap skirt","アシンメトリースカート":"asymmetrical skirt","フィッシュテールスカート":"fishtail skirt","パネルスカート":"paneled skirt","サロンスカート":"sarong skirt","制服スカート":"school uniform skirt","制服スラックス":"school uniform slacks","パンツ":"pants","ショートパンツ":"short pants","ハーフパンツ":"half pants","スラックス":"slacks","スキニーパンツ":"skinny pants","ワイドパンツ":"wide pants","バギーパンツ":"baggy pants","カーゴパンツ":"cargo pants","バルーンパンツ":"balloon pants","かぼちゃパンツ":"pumpkin pants","ブルマショーツ":"bloomer shorts","ジョガーパンツ":"jogger pants","フレアパンツ":"flared pants","サルエルパンツ":"harem pants","キュロット":"culottes","和装":"Japanese-style clothing","行灯袴":"andon hakama","馬乗袴":"umanori hakama","ミニ袴":"mini hakama","たっつけ袴":"tattsuke hakama pants","もんぺ":"monpe work pants","袴風スカート":"hakama-style skirt","着物風ロングスカート":"kimono-style long skirt","帯付き巻きスカート":"wrap skirt with obi sash","巫女袴":"miko hakama","チャイナ風スカート":"Chinese-style skirt","馬面裙風スカート":"mamianqun-style skirt","漢服風ロングスカート":"hanfu-style long skirt","韓服風スカート":"hanbok-style skirt","サリー風スカート":"sari-style skirt","アオザイ風パンツ":"ao dai-style pants","民族風ロングスカート":"ethnic-style long skirt","アラビアン風サルエルパンツ":"Arabian-style harem pants","砂漠風ロングスカート":"desert-style long skirt","パニエ":"pannier petticoat","ペチコート":"petticoat","ドロワーズ":"drawers","胸下丈":"underbust length","極短クロップド丈":"extra-short cropped length","クロップド丈":"cropped length","ウエスト丈":"waist length","腰丈":"hip length","チュニック丈":"tunic length","ロング丈":"long length","マイクロミニ丈":"micro mini length","超ミニ丈":"super mini length","ミニ丈":"mini length","膝上丈":"above-knee length","膝丈":"knee length","膝下丈":"below-knee length","ミディ丈":"midi length","マキシ丈":"maxi length","床に届く丈":"floor length","極短ショート丈":"extra-short length","ショート丈":"short length","七分丈":"three-quarter length","足首丈":"ankle length","フルレングス":"full length","ローライズ":"low-rise waist","標準ウエスト":"regular waist","標準":"regular waist","ハイウエスト":"high waist","超ハイウエスト":"super high waist","Aライン":"A-line silhouette","プリンセスライン":"princess-line silhouette","ベルライン":"bell-line silhouette","エンパイアライン":"empire-line silhouette","マーメイドライン":"mermaid-line silhouette","フィット＆フレア":"fit-and-flare silhouette","スレンダーライン":"slender-line silhouette","シースライン":"sheath-line silhouette","バルーンシルエット":"balloon silhouette","低めの脚ぐり":"low-cut leg openings","標準の脚ぐり":"regular leg openings","ハイレグ":"high-cut leg openings","極ハイレグ":"extremely high-cut leg openings","ショートコート":"short coat","ロングコート":"long coat","トレンチコート":"trench coat","チェスターコート":"chesterfield coat","ダッフルコート":"duffle coat","ライダースジャケット":"biker jacket","デニムジャケット":"denim jacket","ボンバージャケット":"bomber jacket","ファージャケット":"fur jacket","ブレザー":"blazer","ジャケット":"jacket","軍服風コート":"military-style coat","ボレロ":"bolero","ケープ":"cape","マント":"cloak","カーディガン":"cardigan","羽織":"haori jacket","ローブ":"robe","ベスト":"vest","パーカー":"hoodie","ピーコート":"pea coat","ステンカラーコート":"balmacaan coat","ダウンコート":"down coat","モッズコート":"mods coat","テールコート":"tailcoat","モーニングコート":"morning coat","ケープコート":"cape coat","フード付きコート":"hooded coat","テーラードジャケット":"tailored jacket","ノーカラージャケット":"collarless jacket","ミリタリージャケット":"military jacket","クロップドジャケット":"cropped jacket","ロングジャケット":"long jacket","ナポレオンジャケット":"Napoleon jacket","ポンチョ":"poncho","フード付きケープ":"hooded cape","ショートケープ":"short cape","フード付きマント":"hooded cloak","肩掛けマント":"shoulder cape","ファーケープ":"fur cape","陣羽織":"jinbaori surcoat","道行コート":"michiyuki coat","道中着":"dochugi coat","打掛":"uchikake kimono coat","ちゃんちゃんこ":"chanchanko padded vest","フード付きローブ":"hooded robe","神官風ローブ":"priest-style robe","騎士風マント":"knight-style cloak","魔法使い風マント":"wizard-style cloak","コックコート":"chef's coat","白衣":"white lab coat","カフタン":"kaftan robe","チャイナジャケット":"Chinese-style jacket","刺繍ベスト":"embroidered vest","アオザイ風上衣":"ao dai-style top","民族風刺繍ブラウス":"ethnic embroidered blouse","アラビアン風上衣":"Arabian-style top","コート":"coat","裸足":"bare feet","アンクルソックス":"ankle socks","クルーソックス":"crew socks","ハイソックス":"knee-high socks","オーバーニーソックス":"over-knee socks","ルーズソックス":"loose socks","タイツ":"tights","ストッキング":"stockings","レギンス":"leggings","足袋":"tabi socks","シアータイツ":"sheer tights","網タイツ":"fishnet tights","柄タイツ":"patterned tights","レースタイツ":"lace tights","カラータイツ":"colored tights","グラデーションタイツ":"gradient tights","レッグウォーマー":"leg warmers","ルーズレッグウォーマー":"loose leg warmers","靴下ガーター":"calf garters","靴下ガーター":"sock garters","太ももガーター":"thigh garter","太ももベルト":"thigh belt","ガーターベルト":"garter belt","太ももハーネス":"thigh harness","アンクレット":"anklet","足首リボン":"ankle ribbon","膝当て":"knee pads","すね当て":"shin guards","レッグリボン":"leg ribbon","足首ファー":"ankle fur trim","すねの編み上げ":"shin lace-up","太ももチェーン":"thigh chain","膝上リボン":"above-knee ribbon","レースの足首飾り":"lace ankle ornament","足首チェーン":"ankle chain","ニーハイ":"thigh-high socks","ローファー":"loafers","メリージェーン":"Mary Jane shoes","パンプス":"pumps","バレエシューズ":"ballet flats","スニーカー":"sneakers","ハイカットスニーカー":"high-top sneakers","ショートブーツ":"short boots","ロングブーツ":"long boots","ニーハイブーツ":"knee-high boots","オーバーニーブーツ":"over-knee boots","レースアップブーツ":"lace-up boots","騎士風ブーツ":"knight-style boots","サンダル":"sandals","下駄":"geta sandals","草履":"zori sandals","厚底ブーツ":"platform boots","編み上げシューズ":"lace-up shoes","ファーブーツ":"fur boots","チャイナシューズ":"Chinese-style shoes","オックスフォードシューズ":"oxford shoes","ミュール":"mules","厚底サンダル":"platform sandals","厚底スニーカー":"platform sneakers","ストラップシューズ":"strap shoes","オープントゥパンプス":"open-toe pumps","ブーツ":"boots","フラットソール":"flat sole","ローヒール":"low heels","ハイヒール":"high heels","厚底":"platform sole","極厚底":"extra-thick platform sole","ウェッジソール":"wedge sole","ストラップ":"strap fastening","靴紐":"shoelaces","バックル":"buckle","ファスナー":"zipper fastening","留め具なし":"slip-on","ベレー帽":"beret","シルクハット":"top hat","キャスケット":"newsboy cap","制帽":"uniform cap","キャップ":"cap","バケットハット":"bucket hat","ニット帽":"knit cap","麦わら帽子":"straw hat","ボンネット":"bonnet","ヘッドドレス":"headdress","ティアラ":"tiara","王冠":"crown","カチューシャ":"headband","ヘアバンド":"hair band","ヘアリボン":"hair ribbon","大きなヘアボウ":"large hair bow","ヘアクリップ":"hair clip","ヘアピン":"hairpin","かんざし":"kanzashi hairpin","花冠":"flower crown","ヴェール":"veil","ゴーグル":"goggles","額飾り":"forehead ornament","チョーカー":"choker","リボンタイ":"ribbon tie","ネクタイ":"necktie","蝶ネクタイ":"bow tie","クラバット":"cravat","スカーフ":"scarf","ペンダント":"pendant","ネックレス":"necklace","重ね付けネックレス":"layered necklaces","ロケットペンダント":"locket pendant","ブローチ":"brooch","カメオブローチ":"cameo brooch","付け襟":"detachable collar","胸元の大きなリボン":"large chest ribbon","マフラー":"muffler scarf","ファーティペット":"fur tippet","ロンググローブ":"long gloves","ショートグローブ":"short gloves","指なし手袋":"fingerless gloves","レース手袋":"lace gloves","ミトン":"mittens","アームカバー":"arm covers","カフス":"cuffs","ブレスレット":"bracelet","バングル":"bangle","腕章":"armband","アームバンド":"arm band","肩飾り":"shoulder ornament","肩章":"epaulettes","指輪":"ring","手甲":"hand guards","細い腰ベルト":"thin waist belt","太い腰ベルト":"wide waist belt","コルセットベルト":"corset belt","帯":"obi sash","腰リボン":"waist ribbon","サッシュベルト":"sash belt","チェーンベルト":"chain belt","サスペンダー":"suspenders","ボディーハーネス":"body harness","ウエストポーチ":"waist pouch","腰に下げる飾り紐":"hanging decorative waist cord","腰に下げるタッセル":"hanging waist tassel","腰に巻く飾り布":"decorative waist cloth","丸眼鏡":"round glasses","細フレーム眼鏡":"thin-frame glasses","モノクル":"monocle","眼帯":"eyepatch","装飾付き眼帯":"decorative eyepatch","マスク":"mask","ピアス":"earrings","イヤーカフ":"ear cuff","チェーンピアス":"chain earrings","ヘッドフォン":"headphones","耳当て":"earmuffs","ハンドバッグ":"handbag","ショルダーバッグ":"shoulder bag","ミニバッグ":"mini bag","リュック":"backpack","巾着":"drawstring pouch","がま口バッグ":"clasp purse","腰下げポーチ":"hanging waist pouch","本":"book","魔導書":"grimoire","懐中時計":"pocket watch","扇子":"folding fan","和傘":"Japanese umbrella","レースの日傘":"lace parasol","ステッキ":"walking cane","魔法の杖":"magic wand","ランタン":"lantern","ぬいぐるみ":"plush toy","ぬいぐるみチャーム":"plush charm","キーホルダー":"keychain","帽子":"hat","リボン":"ribbon","スリムフィット":"slim fit","タイト":"tight fit","リラックスフィット":"relaxed fit","オーバーサイズ":"oversized fit","上半身にボリューム":"voluminous upper body","下半身にボリューム":"voluminous lower body","Xライン":"X-line silhouette","Iライン":"I-line silhouette","Hライン":"H-line silhouette","Yライン":"Y-line silhouette","トランペットライン":"trumpet-line silhouette","バルーン":"balloon silhouette","コクーン":"cocoon silhouette","襟なし":"collarless","丸襟":"round collar","大きな丸襟":"large round collar","シャツ襟":"shirt collar","ボタンダウン襟":"button-down collar","立ち襟":"stand collar","セーラー襟":"sailor collar","ノッチドラペル":"notch lapels","ピークドラペル":"peak lapels","ショールカラー":"shawl collar","ケープカラー":"cape collar","フリル襟":"frilled collar","レース襟":"lace collar","ラッフルカラー":"ruffle collar","ジャボ付き襟":"jabot collar","アシンメトリーカラー":"asymmetrical collar","クルーネック":"crew neckline","Uネック":"U-neckline","Vネック":"V-neckline","スクエアネック":"square neckline","ハートネック":"sweetheart neckline","ボートネック":"boat neckline","ハイネック":"high neckline","タートルネック":"turtleneck","モックネック":"mock neckline","ホルターネック":"halter neckline","ワンショルダー":"one-shoulder neckline","ストレートネック":"straight neckline","オフショルダー":"off-shoulder","オープンショルダー":"open-shoulder","袖なし":"sleeveless","キャップスリーブ":"cap sleeves","半袖":"short sleeves","五分袖":"elbow-length sleeves","七分袖":"three-quarter sleeves","長袖":"long sleeves","手の甲まで覆う袖":"extra-long sleeves covering the hands","ストレートスリーブ":"straight sleeves","パフスリーブ":"puff sleeves","バルーンスリーブ":"balloon sleeves","ベルスリーブ":"bell sleeves","フレアスリーブ":"flared sleeves","レッグオブマトンスリーブ":"leg-of-mutton sleeves","ランタンスリーブ":"lantern sleeves","ギャザースリーブ":"gathered sleeves","ラグランスリーブ":"raglan sleeves","ドロップショルダー":"drop shoulders","着物袖":"kimono sleeves","振袖":"long furisode sleeves","スリットスリーブ":"slit sleeves","ケープスリーブ":"cape sleeves","フリルスリーブ":"frilled sleeves","レーススリーブ":"lace sleeves","ストレートヘム":"straight hem","フレアヘム":"flared hem","スカラップヘム":"scalloped hem","ペタルヘム":"petal hem","ハンカチーフヘム":"handkerchief hem","ハイローヘム":"high-low hem","フィッシュテール":"fishtail hem","左右非対称の裾":"asymmetrical hem","ティアード":"tiered hem","裾絞り":"gathered hem","折り返し":"folded hem","切りっぱなし":"raw-cut hem","トレーン付き":"train hem","フリル裾":"frilled hem","レース裾":"lace hem","バルーン裾":"balloon hem","ドレープ裾":"draped hem","スリット裾":"slit hem","ペプラム裾":"peplum hem","ラッフル裾":"ruffle hem","ギャザー裾":"gathered hem","リボン裾":"ribbon hem","ファー裾":"fur hem","漆黒":"jet black","黒":"black","青黒":"blue-black","黒灰":"dark gray","灰":"gray","銀灰":"silver gray","銀":"silver","白":"white","乳白色":"milky white","黒茶":"dark brown","こげ茶":"dark chestnut brown","栗色":"chestnut brown","茶":"brown","赤茶":"reddish brown","琥珀色":"amber","キャラメル":"caramel","ミルクティー":"milk tea beige","灰茶":"ash brown","金":"gold","白金":"platinum","淡金":"pale gold","亜麻色":"flaxen","蜂蜜色":"honey","山吹色":"golden yellow","黄色":"yellow","レモンイエロー":"lemon yellow","赤":"red","深紅":"crimson","朱色":"vermilion","茜色":"madder red","ワインレッド":"wine red","ボルドー":"bordeaux","ピンク":"pink","淡いピンク":"pale pink","桜色":"sakura pink","桃色":"peach pink","ローズピンク":"rose pink","サーモンピンク":"salmon pink","くすみピンク":"dusty pink","マゼンタ":"magenta","オレンジ":"orange","淡いオレンジ":"pale orange","杏色":"apricot","柿色":"persimmon orange","緑":"green","深緑":"dark green","若草色":"light grass green","黄緑":"yellow-green","ミントグリーン":"mint green","翡翠色":"jade green","青緑":"teal","オリーブ":"olive","抹茶色":"matcha green","水色":"light blue","空色":"sky blue","氷青":"ice blue","青":"blue","群青":"ultramarine","紺":"navy","藍色":"indigo","瑠璃色":"lapis lazuli blue","ターコイズ":"turquoise","くすみ青":"dusty blue","紫":"purple","濃紫":"deep purple","藤色":"wisteria purple","ラベンダー":"lavender","青紫":"blue-violet","赤紫":"red-violet","菫色":"violet","葡萄色":"grape purple","虹色":"rainbow","クリーム":"cream","濃紺":"dark navy","紅":"crimson red","朱":"vermilion","藍":"indigo","翡翠":"jade green","ミント":"mint","ベージュ":"beige","生成り":"ecru","淡桃":"pale peach","橙":"orange","グラデーション":"gradient","単色":"solid color","同系色":"tone-on-tone colors","ツートン":"two-tone colors","三色配色":"three-color scheme","補色":"complementary colors","パステル配色":"pastel color scheme","モノトーン配色":"monochrome color scheme","差し色入り":"accent color","上下で色分け":"different colors for top and bottom","襟・袖口を別色にする":"contrasting collar and cuffs","裏地を別色にする":"contrasting lining","裾を別色にする":"contrasting hem","切り替え部分を別色にする":"contrasting panels","左右で色分け":"left-right color blocking","縁取りを別色にする":"contrasting trim","綿":"cotton","麻":"linen","シルク":"silk","サテン":"satin","ベルベット":"velvet","レース":"lace","シフォン":"chiffon","オーガンジー":"organza","チュール":"tulle","ニット":"knit","デニム":"denim","革":"leather","合皮":"faux leather","エナメル":"patent leather","メッシュ":"mesh","ツイード":"tweed","ウール":"wool","ファー":"fur","フェイクファー":"faux fur","フリース":"fleece","透明ビニール":"clear vinyl","メタリック生地":"metallic fabric","ホログラム生地":"holographic fabric","オーロラ素材":"aurora iridescent fabric","ジャカード":"jacquard","ブロケード":"brocade","コーデュロイ":"corduroy","チェック柄":"check pattern","タータンチェック":"tartan check pattern","ストライプ柄":"striped pattern","水玉柄":"polka dot pattern","千鳥格子":"houndstooth pattern","アーガイル柄":"argyle pattern","ダマスク柄":"damask pattern","花柄":"floral pattern","薔薇柄":"rose pattern","市松模様":"checkerboard pattern","麻の葉模様":"asanoha hemp-leaf pattern","青海波":"seigaiha wave pattern","唐草模様":"arabesque pattern","幾何学模様":"geometric pattern","星柄":"star pattern","ハート柄":"heart pattern","トランプ柄":"playing card pattern","アニマル柄":"animal print","縞模様":"striped pattern","鱗模様":"scale pattern","雲模様":"cloud pattern","波模様":"wave pattern","チェック":"check pattern","ストライプ":"stripes","ドット":"polka dots","フリル":"frills","ラッフル":"ruffles","レース縁取り":"lace trim","リボン結び":"ribbon bow","大きなリボン":"large ribbon","編み上げ":"lace-up detailing","チェーン":"chain","金ボタン":"gold buttons","飾りボタン":"decorative buttons","スタッズ":"studs","ハトメ":"eyelets","刺繍":"embroidery","金糸刺繍":"gold thread embroidery","銀糸刺繍":"silver thread embroidery","ワッペン":"patch","アップリケ":"applique","ビジュー":"bijoux jewels","パール":"pearls","ビーズ刺繍":"bead embroidery","クリスタル":"crystals","ラインストーン":"rhinestones","タッセル":"tassel","飾り紐":"decorative cord","組紐":"braided cord","パイピング":"piping trim","飾りテープ":"decorative tape trim","勲章":"medal","飾り肩紐":"decorative shoulder straps","チャイナボタン":"Chinese frog buttons","金属チャーム":"metal charm","配色ライン":"contrasting color lines","胸元の飾り布":"decorative chest cloth","二列ボタン":"double row of buttons","くるみボタン":"covered buttons","フリンジ":"fringe","ピンタック":"pintucks","スモッキング":"smocking","胸当て布":"chest panel cloth","フリルビブ":"frilled bib front","プリーツビブ":"pleated bib front","胸元のクロスストラップ":"crossed chest straps","タック":"tucks","ボックスプリーツ":"box pleats","アコーディオンプリーツ":"accordion pleats","肩のリボン結び":"shoulder ribbon bows","カフスボタン":"cufflinks","折り返しカフス":"folded cuffs","袖口リボン":"cuff ribbons","比翼仕立て":"concealed button placket","飾りポケット":"decorative pockets","フラップポケット":"flap pockets","背中のリボン結び":"back ribbon bow","Dリング":"D-rings","トグルボタン":"toggle buttons","水引飾り":"mizuhiki cord ornament","蝶結び":"bow knot","発光する刺繍":"glowing embroidery","羽根飾り":"feather ornament","ウエストリボン":"waist ribbon","大きなバックリボン":"large back ribbon","サイドリボン":"side ribbon","二重ベルト":"double belt","帯風の腰布":"obi-style waist cloth","腰から垂れるタッセル":"hanging waist tassel","段重ねのフリル":"layered frills","裾の刺繍":"hem embroidery","サイドライン":"side stripes","カーゴポケット":"cargo pockets","配色ステッチ":"contrasting stitching","帯締め":"obijime cord","帯留め":"obidome ornament","装飾プレート":"decorative plate","クロスストラップ":"cross straps","大きな腰リボン":"large waist ribbon","バックリボン":"back ribbon","房付きの帯飾り":"tasseled sash ornament","ガーターストラップ":"garter straps","宝石付きブローチ":"jeweled brooch","花型の金属飾り":"flower-shaped metal ornament","飾りチェーン":"decorative chain","チェーン付きハーネス":"chain harness","花枝の刺繍":"floral branch embroidery","帯風の布飾り":"obi-style cloth ornament","腰から垂れる飾り紐":"hanging decorative waist cord","シアーオーバースカート":"sheer overskirt","オーバースカート":"overskirt","襟":"collar","首元":"neckline","胸元":"chest","肩":"shoulder","袖":"sleeves","袖口":"cuffs","背中":"back","裾":"hem","腰":"waist","太もも":"thigh","左右非対称":"asymmetrical design","重ね着":"layered clothing","背中開き":"open back","お腹の一部が見えるデザイン":"partially exposed midriff","胸元のカットアウト":"chest cutout","肩のカットアウト":"shoulder cutouts","腰のカットアウト":"waist cutouts","サイドスリット":"side slit","フロントスリット":"front slit","バックスリット":"back slit","取り外せる袖":"detachable sleeves","取り外せる襟":"detachable collar","ペプラム付き":"peplum","コルセット風の腰まわり":"corset-style waist","ドレープ":"draping","シャーリング":"shirring","ラップ構造":"wrap construction","斜め合わせ":"diagonal wrap front","異素材の切り替え":"mixed-material panels","透け生地の切り替え":"sheer fabric panels","前開き":"front opening","腰から垂れる飾り布":"hanging decorative waist cloth","オーバースカート付き":"overskirt","ケープ付き":"attached cape","背中の編み上げ":"back lace-up","サスペンダー付き":"suspenders","ダメージ加工":"distressed detailing","透け感":"sheer fabric","ワンピース":"dress","ドレス":"dress","靴下":"socks","指定なし":"","ブルゾン":"blouson jacket","MA-1":"MA-1 flight jacket","スタジャン":"varsity jacket","マウンテンパーカー":"mountain parka","ウインドブレーカー":"windbreaker","ドレスシャツ":"dress shirt","オックスフォードシャツ":"oxford shirt","オープンカラーシャツ":"open-collar shirt","キューバシャツ":"Cuban shirt","バンドカラーシャツ":"band-collar shirt","ヘンリーネックシャツ":"henley shirt","ベースボールシャツ":"baseball shirt","ボウリングシャツ":"bowling shirt","ウエスタンシャツ":"western shirt","フランネルシャツ":"flannel shirt","ニットベスト":"knit vest","ボックスプリーツスカート":"box pleat skirt","コクーンスカート":"cocoon skirt","チュールスカート":"tulle skirt","バッスルスカート":"bustle skirt","テーパードパンツ":"tapered pants","ブーツカットパンツ":"bootcut pants","パラシュートパンツ":"parachute pants","ガウチョパンツ":"gaucho pants","ニッカーポッカーズ":"knickerbockers","ボンタン":"baggy school pants","フットカバー":"foot covers","ラインソックス":"line socks","フリルソックス":"frill socks","レースソックス":"lace socks","ガーターストッキング":"garter stockings","トレシカ":"stirrup leggings","グラディエーターサンダル":"gladiator sandals","ミドルブーツ":"mid-calf boots","コンバットブーツ":"combat boots","ウエスタンブーツ":"cowboy boots","チェルシーブーツ":"Chelsea boots","エンジニアブーツ":"engineer boots","ワークブーツ":"work boots","デッキシューズ":"deck shoes","ツーピーススーツ":"two-piece suit","スリーピーススーツ":"three-piece suit","パンツスーツ":"pantsuit","スカートスーツ":"skirt suit","タキシード":"tuxedo","燕尾服":"tailcoat","甚平":"jinbei","トラックスーツ":"tracksuit","スウェットセットアップ":"sweatshirt set","デニムセットアップ":"denim set","アスコットタイ":"ascot tie","ボロタイ":"bolo tie","ストリングタイ":"string tie","クロスタイ":"cross tie","ネッカチーフ":"neckerchief","ジャボ":"jabot","ミニハット":"mini hat","バレッタ":"barrette","イヤリング":"earrings","カマーバンド":"cummerbund","ウエストチェーン":"waist chain","ウォレットチェーン":"wallet chain","ポケットチーフ":"pocket square","カフリンクス":"cufflinks","タイピン":"tie pin","カラーピン":"collar pin","ラペルピン":"lapel pin","ブートニエール":"boutonniere","腕時計":"wristwatch","バッジ":"badge","メガネチェーン":"glasses chain","オペラグローブ":"opera gloves","ハンドカバー":"hand covers","シースルー手袋":"sheer gloves","メッシュ手袋":"mesh gloves","レザー手袋":"leather gloves","ガントレット":"gauntlets","アームウォーマー":"arm warmers","付け袖":"detachable sleeves","ポシェット":"pochette bag","クラッチバッグ":"clutch bag","傘":"umbrella","日傘":"parasol","花束":"bouquet","剣":"sword","銃":"gun","マイク":"microphone","カメラ":"camera","ギャザー":"gathering","プリーツ":"pleats","キルティング":"quilting","カットアウト":"cutout","メッシュ切り替え":"mesh panels","なし":""};
function enOf(ja){
  if(!ja||ja==='なし'||ja==='指定なし')return '';
  if(Object.prototype.hasOwnProperty.call(EN,ja))return EN[ja];
  if(ja.indexOf('×')>=0)return ja.split('×').map(function(x){return enOf(x)||x;}).join(' and ')+' color scheme';
  return /[\u3040-\u30ff\u3400-\u9fff]/.test(ja)?'':ja;
}
function S(ja,sub,en,main){return {ja:ja,sub:sub||'',en:(en!==undefined&&en!==null&&en!=='')?en:enOf(ja),main:main||ja};}
function isOnepiece(){return state['トップス']&&state['トップス'].onepiece;}
function topKind(){return state['トップス']?state['トップス'].kind:null;}

function drawTheme(){
  var cat=pick(Object.keys(THEMES));var v=pick(THEMES[cat]);
  return {ja:v[0],sub:cat==='なし'?'':cat,en:v[1],main:cat,subJa:v[0]};
}
function drawSystem(exclude){
  var flat=[];Object.keys(SYSTEMS).forEach(function(g){SYSTEMS[g].forEach(function(s){flat.push(s);});});
  var pool=flat.filter(function(s){return exclude.indexOf(s[0])<0;});
  var v=pick(pool.length?pool:flat);
  return {ja:v[0],sub:'',en:v[1],main:v[0]};
}
function drawMotif(){
  var g=pick(MOTIF_GROUPS);var v=pick(g[1]);
  return {ja:v[0],sub:g[0],en:v[1],main:v[0]};
}
function drawTops(force){
  /* force: 'onepiece' | 'separate' | null。グループ均等→内部均等 */
  var branch=force||pick(['onepiece','separate']);
  if(branch==='onepiece'){
    var o=pick(ONEPIECE),name=o[0],kind=o[1],subs=[];
    if(kind==='dress'){subs.push(pick(DRESS_SHAPE));subs.push(pick(SKIRT_LEN));}
    else if(kind==='skirt'){subs.push(pick(SKIRT_LEN));}
    else if(kind==='pants'){subs.push(pick(PANTS_LEN.slice(2)));subs.push(pick(WAIST));}
    else if(kind==='shortpants'){subs.push(pick(PANTS_LEN.slice(0,4)));subs.push(pick(WAIST));}
    else if(kind==='leotard'){subs.push(pick(LEG_OPENING));}
    else if(kind==='wafuku'){subs.push(pick(SKIRT_LEN.slice(3)));}
    var r=S(name,'一体型衣装／'+subs.join('・'));r.onepiece=true;r.kind=kind;return r;
  }
  var pool=TOPS.slice();
  if(locked['襟・首元']&&state['襟・首元']&&['タートルネック','ハイネック','モックネック'].indexOf(state['襟・首元'].main)>=0){
    pool=pool.filter(function(t){return BARE_TOPS.indexOf(t)<0;});
  }
  var t=pick(pool);
  var lenPool=TOP_LEN;
  if(BARE_TOPS.indexOf(t)>=0)lenPool=TOP_LEN.slice(0,5);
  if(/上衣|パーカー|スウェット|ニットセーター/.test(t))lenPool=TOP_LEN.slice(3,6);
  var r2=S(t,'上下別衣装／'+pick(lenPool));r2.onepiece=false;r2.kind='tops';return r2;
}
function drawBottoms(){
  if(isOnepiece()){
    var aux=(topKind()==='pants'||topKind()==='shortpants'||topKind()==='leotard')?'なし':pick(AUX);
    return S(aux==='なし'?'なし':'補助衣装：'+aux,'一体型のためボトムスなし',enOf(aux),aux);
  }
  var gr=Math.random();var g=gr<0.45?'スカート':gr<0.85?'パンツ':'伝統衣装';var name=pick(BOTTOM_GROUPS[g]);var subs=[g];
  if(g==='スカート'){subs.push(pick(SKIRT_LEN));subs.push(pick(WAIST));}
  else if(g==='パンツ'){
    var lp=/ショート|ブルマ|かぼちゃ/.test(name)?PANTS_LEN.slice(0,3):/ハーフ|キュロット/.test(name)?PANTS_LEN.slice(1,5):PANTS_LEN.slice(3);
    subs.push(pick(lp));subs.push(pick(WAIST));
  }
  var aux2=g==='パンツ'?'なし':pick(AUX);if(aux2!=='なし')subs.push('補助：'+aux2);
  var r=S(name,subs.join('／'));r.aux=aux2;return r;
}
function drawShoes(){
  var name=pick(SHOES),sole,fasten;
  if(name==='なし')return S('なし','');
  if(name==='下駄'||name==='草履'){sole='フラットソール';fasten='留め具なし';}
  else if(name==='サンダル'||name==='グラディエーターサンダル'){sole=pick(SHOE_SOLE);fasten=pick(['ストラップ','バックル','留め具なし']);}
  else if(name==='バレエシューズ'){sole=pick(['フラットソール','ローヒール']);fasten=pick(['ストラップ','留め具なし']);}
  else if(/スニーカー/.test(name)){sole=pick(['フラットソール','厚底','極厚底']);fasten=pick(['靴紐','留め具なし']);}
  else if(name==='レースアップブーツ'){sole=pick(SHOE_SOLE);fasten='靴紐';}
  else{sole=pick(SHOE_SOLE);fasten=pick(SHOE_FASTEN);}
  var sr=S(name,sole+'／'+fasten);sr.sole=sole;sr.fasten=fasten;return sr;
}
function drawSilhouette(){
  /* ドレスの形と重ならないよう、一体型ドレス時はフィット感だけ引く */
  if(topKind()==='dress')return S(pick(SIL_FIT),'全体のフィット感');
  return S(pick(SIL_FIT.concat(SIL_LINE)),'全体の形');
}
function drawCollar(){
  var bare=isOnepiece()?['キャミソールドレス','キャミソールワンピース','サンドレス','ベビードールドレス','ビスチェドレス','ワンショルダードレス','レオタード','ボディースーツ','ビキニ型ボディースーツ'].indexOf(state['トップス'].main)>=0
    :BARE_TOPS.indexOf(state['トップス'].main)>=0;
  if(pick(['collar','neckline'])==='collar'&&!bare){
    var c=pick(COLLAR);return S(c,'襟の種類');
  }
  var pool=NECKLINE.filter(function(n){
    if(bare&&['タートルネック','ハイネック','モックネック','ホルターネック'].indexOf(n)>=0)return false;
    return true;
  });
  var n=pick(pool.length?pool:NECKLINE);return S(n,'首元の形');
}
function drawSleeve(){
  if(state['アウター']&&state['アウター'].main!=='なし')return S('指定なし','アウターで隠れる');
  var len=pick(SLEEVE_LEN);
  if(len==='袖なし')return S('袖なし','袖丈');
  var wafuku=topKind()==='wafuku'||(state['ボトムス']&&/袴/.test(state['ボトムス'].main));
  var pool=SLEEVE_SHAPE.filter(function(s){
    if((s==='着物袖'||s==='振袖')&&!wafuku)return false;
    if(len==='キャップスリーブ'&&['ベルスリーブ','ランタンスリーブ','着物袖','振袖'].indexOf(s)>=0)return false;
    return true;
  });
  return S(len,pick(pool));
}
function drawHem(){
  var longOk=topKind()==='dress'||topKind()==='skirt'||topKind()==='wafuku'||
    (state['ボトムス']&&/ロング|マキシ|床/.test(state['ボトムス'].sub||''));
  var pool=HEM.filter(function(h){return h!=='トレーン付き'||longOk;});
  return S(pick(pool),'裾の形');
}
function drawColor(){
  var pat=pick(COLOR_PATTERN),main;
  if(pat==='単色'||pat==='同系色'||pat==='モノトーン配色'){
    main=pat==='モノトーン配色'?pick(['黒','白','灰']):pick(COLOR_SINGLE);
    return S(main,pat);
  }
  main=pick(COLOR_COMBO);
  return S(main,pat+'／'+pick(COLOR_PLACE));
}
function drawMaterial(){
  var main=pick(MATERIAL);
  var sub=pick(['なし'].concat(MATERIAL.filter(function(m){return m!==main;})));
  return S(main,'衣装全体の柄：'+pick(PATTERN)+(sub==='なし'?'':'／補助素材：'+sub));
}
function drawDecor(exclude,posPool){
  var pool=DECOR.filter(function(d){return !exclude||exclude.indexOf(d)<0;});
  var name=pick(pool);
  var positions=posPool||DECOR_POS;
  /* 装飾名に部位が含まれるものは、その部位に寄せる（例: ガーターストラップが首元に出ない） */
  var hint=/袖口|カフス/.test(name)?['袖口']
    :/肩/.test(name)?['肩']
    :/胸|ビブ|チャイナボタン|勲章|ブローチ/.test(name)?['胸元']
    :/背中|バック/.test(name)?['背中','腰']
    :/腰|ウエスト|帯|ベルト|ガーター|オーバースカート/.test(name)?['腰','裾']
    :/裾/.test(name)?['裾']
    :/サイド/.test(name)?['腰','裾']
    :positions;
  var usable=hint.filter(function(x){return positions.indexOf(x)>=0;});
  var pos=pick(usable.length?usable:positions);
  var r=S(name,'衣装の装飾位置：'+pos);r.pos=pos;return r;
}
function featurePool(){
  var ex=[];
  var bottom=state['ボトムス'],outer=state['アウター'],acc=state['小物'],collar=state['襟・首元'];
  var decors=[state['アウター装飾'],state['トップス装飾'],state['ボトムス装飾']].filter(function(d){return d;});
  if(bottom&&(bottom.main==='オーバースカート'||bottom.aux==='オーバースカート'))ex.push('オーバースカート付き');
  if(decors.some(function(d){return d.main==='オーバースカート'||d.main==='シアーオーバースカート';}))ex.push('オーバースカート付き');
  if(outer&&/ケープ|マント|ポンチョ/.test(outer.main))ex.push('ケープ付き');
  if(acc&&acc.main==='サスペンダー')ex.push('サスペンダー付き');
  if(acc&&acc.main==='付け襟')ex.push('取り外せる襟');
  if(decors.some(function(d){return d.main==='編み上げ';}))ex.push('背中の編み上げ');
  if(collar&&['タートルネック','ハイネック','モックネック'].indexOf(collar.main)>=0){ex.push('オープンショルダー','オフショルダー');}
  if(collar&&['オープンショルダー','オフショルダー'].indexOf(collar.main)>=0)ex.push(collar.main);
  if(topKind()==='pants'||topKind()==='shortpants'||topKind()==='leotard')ex.push('サイドスリット','フロントスリット','バックスリット','オーバースカート付き');
  if(state['トップス']&&state['トップス'].sleeve==='袖なし')ex.push('取り外せる袖');
  return FEATURE.filter(function(f){return ex.indexOf(f)<0;});
}
function drawFeature(other){
  var pool=featurePool().filter(function(f){return f!==other;});
  return S(pick(pool),'構造・着方');
}
var DECOR_EXCLUDE_UPPER=['ウエストリボン','大きなバックリボン','サイドリボン','大きな腰リボン','バックリボン','カーゴポケット','サイドライン','帯締め','帯留め','二重ベルト','帯風の腰布','腰から垂れるタッセル','腰から垂れる飾り紐','房付きの帯飾り','帯風の布飾り','オーバースカート','シアーオーバースカート'];
var DECOR_POS_UPPER=['襟','首元','胸元','肩','袖','袖口','背中','裾'];
var DECOR_EXCLUDE_BOTTOM=['胸元の飾り布','胸当て布','フリルビブ','プリーツビブ','胸元のクロスストラップ','肩のリボン結び','カフスボタン','折り返しカフス','袖口リボン','背中のリボン結び','勲章','飾り肩紐','宝石付きブローチ'];
var DECOR_POS_BOTTOM=['腰','裾','太もも'];
function drawCard(k){
  switch(k){
    case 'テーマ':return drawTheme();
    case '系統':return drawSystem(state['系統②']?[state['系統②'].main]:[]);
    case '系統②':return drawSystem(state['系統']?[state['系統'].main]:[]);
    case 'モチーフ':return drawMotif();
    case 'トップス':{
      var force=null;
      if(locked['ボトムス']&&state['ボトムス']){
        force=AUX.indexOf(state['ボトムス'].main)>=0?'onepiece':'separate';
      }
      return drawTops(force);
    }
    case 'ボトムス':return drawBottoms();
    case 'アウター':return S(pick(OUTER),'');
    case '靴下':{var s=pick(SOCKS),add=s==='足袋'?pick(['なし','アンクレット','足首リボン']):pick(LEG_ADD);
      var sr=S(s,add==='なし'?'':'脚まわり：'+add);sr.legAdd=add;return sr;}
    case '靴':return drawShoes();
    case '小物':{var g=pick(Object.keys(ACCESSORY_GROUPS));return S(pick(ACCESSORY_GROUPS[g]),g);}
    case 'シルエット':return drawSilhouette();
    case '襟・首元':return drawCollar();
    case 'トップス丈':return S(pick(state['トップス']&&ONEPIECE.some(function(o){return o[0]===state['トップス'].main;})?['チュニック丈','ロング丈']:TOP_LEN),'トップスの丈');
    case 'ボトムス丈':return S(pick(['超ミニ丈','ミニ丈','膝上丈','膝丈','膝下丈','ロング丈']),'ボトムスの丈');
    case '袖':return drawSleeve();
    case '裾':return drawHem();
    case 'アウター装飾':case 'トップス装飾':return drawDecor(DECOR_EXCLUDE_UPPER,DECOR_POS_UPPER);
    case 'ボトムス装飾':return drawDecor(DECOR_EXCLUDE_BOTTOM,DECOR_POS_BOTTOM);
    case 'アウター柄':case 'トップス柄':case 'ボトムス柄':return S(pick(['指定なし','無地'].concat(PATTERN)),'柄'); /* 「無地」はroll()で「指定なし」に統一表示（柄の枠は占有するので出現率は不変） */
    case '配色':return drawColor();
    case '素材':return drawMaterial();
    case '装飾':return drawDecor();
    case '特徴①':return drawFeature(state['特徴②']&&locked['特徴②']?state['特徴②'].main:null);
    case '特徴②':return drawFeature(state['特徴①']?state['特徴①'].main:null);
  }
}
/* 依存関係の順に引く。ロック中は触らない */
var DRAW_ORDER=['テーマ','系統','系統②','モチーフ','アウター','アウター装飾','アウター柄','トップス','トップス装飾','トップス柄','襟・首元','トップス丈','ボトムス','ボトムス丈','ボトムス装飾','ボトムス柄','シルエット','靴下','靴','小物','特徴①','特徴②'];

/* 内部選択（色・素材・袖・長さ・腰位置・裾・装飾位置等）の未設定分を抽選で埋める。
   手動で選んだ値（指定なし含む）は上書きしない。 */
function applyDefaults(){
  var outer=state['アウター'],tops=state['トップス'],bottom=state['ボトムス'];
  ['アウター','トップス','ボトムス'].forEach(function(k){
    var v=state[k];if(!v)return;
    if(!v.color)v.color=pick(COLOR_SINGLE);
    if(!v.material)v.material=pick(MATERIAL);
  });
  if(outer&&!outer.sleeve){
    outer.sleeve=(outer.main==='なし'||/ケープ|マント|ポンチョ|ベスト/.test(outer.main))?'袖なし':pick(SLEEVE_LEN.slice(1));
  }
  if(outer&&outer.main!=='なし'&&!outer.length){
    outer.length=pick(['極短クロップド丈','クロップド丈','ウエスト丈','腰丈','膝丈','膝下丈','足首丈']);
  }
  if(tops&&!tops.sleeve){
    if(outer&&outer.main!=='なし')tops.sleeve='指定なし';
    else if(BARE_TOPS.indexOf(tops.main)>=0||['キャミソールドレス','キャミソールワンピース','サンドレス','ベビードールドレス','ビスチェドレス','ワンショルダードレス','レオタード','ボディースーツ','ビキニ型ボディースーツ','オーバーオール','サロペットスカート'].indexOf(tops.main)>=0)tops.sleeve='袖なし';
    else if(tops.kind==='wafuku')tops.sleeve='長袖';
    else tops.sleeve=pick(SLEEVE_LEN);
  }
  if(bottom&&!bottom.waist){
    var wm=WAIST.filter(function(w){return (bottom.sub||'').split('／').indexOf(w)>=0;})[0];
    bottom.waist=wm||pick(['ハイウエスト','標準ウエスト','ローライズ']);
  }
  ['アウター装飾','トップス装飾','ボトムス装飾'].forEach(function(k){
    var v=state[k];if(!v||v.main==='指定なし'||v.pos)return;
    var m=/装飾位置：(.+)$/.exec(v.sub||'');
    v.pos=m?m[1]:pick(k==='ボトムス装飾'?['腰','裾','太もも']:['襟','首元','胸元','肩','袖','袖口','背中','裾']);
  });
  ['トップス丈','ボトムス丈'].forEach(function(k){
    var v=state[k];if(!v||v.hem)return;
    var longOk=/ロング|マキシ|床|チュニック/.test(v.main);
    v.hem=pick(HEM.filter(function(h){return h!=='トレーン付き'||longOk;}));
  });
  var socks=state['靴下'];
  if(socks){
    if((socks.main==='カラータイツ'||socks.main==='グラデーションタイツ')&&!socks.color)socks.color=pick(COLOR_SINGLE);
    if(socks.main==='柄タイツ'&&!socks.pattern)socks.pattern=pick(PATTERN.filter(function(x){return x!=='無地';}));
  }
}
function roll(){
  DRAW_ORDER.forEach(function(k){if(!locked[k])state[k]=drawCard(k);});
  /* ロックされた特徴と新しく引いた側が重なったら、ロックされていない側を引き直す */
  if(state['特徴①']&&state['特徴②']&&state['特徴①'].main===state['特徴②'].main){
    if(!locked['特徴②'])state['特徴②']=drawFeature(state['特徴①'].main);
    else if(!locked['特徴①'])state['特徴①']=drawFeature(state['特徴②'].main);
  }
  /* 存在しない衣装の装飾・柄は出さない（ロック中はユーザーの指定を優先） */
  if(state['アウター']&&state['アウター'].main==='なし'){
    if(!locked['アウター装飾'])state['アウター装飾']=S('指定なし','アウターなし');
    if(!locked['アウター柄'])state['アウター柄']=S('指定なし','柄');
  }
  /* アウターで隠れる特徴は引き直す */
  if(state['アウター']&&state['アウター'].main!=='なし'){
    ['特徴①','特徴②'].forEach(function(k){
      if(state[k]&&!locked[k]&&['オープンショルダー','背中開き','肩のカットアウト','背中の編み上げ','取り外せる袖'].indexOf(state[k].main)>=0){
        var other=k==='特徴①'?state['特徴②'].main:state['特徴①'].main;
        var tries=0;
        do{state[k]=drawFeature(other);tries++;}while(tries<20&&['オープンショルダー','背中開き','肩のカットアウト','背中の編み上げ','取り外せる袖'].indexOf(state[k].main)>=0);
      }
    });
  }
  /* ブーツで隠れる靴下は指定なしにする（ニーハイ等は見えるので残す） */
  if(state['靴']&&/ロングブーツ|ニーハイブーツ|オーバーニーブーツ/.test(state['靴'].main)&&state['靴下']&&!locked['靴下']){
    if(['足袋','アンクルソックス','クルーソックス','裸足'].indexOf(state['靴下'].main)>=0)state['靴下']=S('なし','ブーツで隠れる');
  }
  if(state['ボトムス']&&state['ボトムス'].main==='なし'){
    if(!locked['ボトムス装飾'])state['ボトムス装飾']=S('指定なし','ボトムスなし');
    if(!locked['ボトムス柄'])state['ボトムス柄']=S('指定なし','柄');
  }
  /* 装飾3枚で同じ装飾が重なったら、ロックされていない側を他の装飾を除いて引き直す */
  var decorKeys=['アウター装飾','トップス装飾','ボトムス装飾'],seenDecor={};
  decorKeys.forEach(function(k){
    var v=state[k];if(!v||v.main==='指定なし')return;
    if(seenDecor[v.main]){
      var prev=seenDecor[v.main],target=!locked[k]?k:(!locked[prev]?prev:null);
      if(target){
        var others=decorKeys.filter(function(o){return o!==target&&state[o];}).map(function(o){return state[o].main;});
        var feats=[state['特徴①'],state['特徴②']].filter(function(f){return f;}).map(function(f){return f.main;});
        if(feats.indexOf('オーバースカート付き')>=0)others=others.concat(['オーバースカート','シアーオーバースカート']);
        if(feats.indexOf('背中の編み上げ')>=0)others.push('編み上げ');
        state[target]=target==='ボトムス装飾'?drawDecor(DECOR_EXCLUDE_BOTTOM.concat(others),DECOR_POS_BOTTOM)
                                              :drawDecor(DECOR_EXCLUDE_UPPER.concat(others),DECOR_POS_UPPER);
        if(target===prev)seenDecor[state[target].main]=target;
        v=state[k];
      }
    }
    seenDecor[v.main]=k;
  });
  var patKeys=['アウター柄','トップス柄','ボトムス柄'].filter(function(k){return state[k]&&state[k].main!=='指定なし'&&!locked[k];});
  if(patKeys.length>1){var keep=pick(patKeys);patKeys.forEach(function(k){if(k!==keep)state[k]=S('指定なし','柄');});}
  ['アウター柄','トップス柄','ボトムス柄'].forEach(function(k){if(state[k]&&state[k].main==='無地'&&!locked[k])state[k]=S('指定なし','柄');});
  applyDefaults();
  if(typeof document!=='undefined')render();
}
function promptText(){
  var seen={},tags=[];
  function add(tag){
    tag=(tag||'').trim();
    if(tag&&!/^[\u3040-\u30ff\u3400-\u9fff]/.test(tag)&&!/[\u3040-\u30ff\u3400-\u9fff]/.test(tag)&&!seen[tag]){seen[tag]=1;tags.push(tag);}
  }
  /* subのうち分類名・説明ラベルはプロンプトに出さない */
  var skipSub={'一体型衣装':1,'上下別衣装':1,'襟の種類':1,'首元の形':1,'全体の形':1,'全体のフィット感':1,
    '構造・着方':1,'トップスの丈':1,'ボトムスの丈':1,'柄':1,'袖丈':1,'裾の形':1,'一体型のためボトムスなし':1,
    'アウターなし':1,'ボトムスなし':1,'スカート':1,'パンツ':1,'伝統衣装':1,'和装':1,
    '装飾・小物':1,'お菓子・食べ物':1,'動物':1,'花・植物':1,'天体・自然':1,'幻想・怪奇':1,
    '頭・髪':1,'首・胸元':1,'肩・腕・手':1,'顔・耳':1,'バッグ・持ち物':1,
    'イベント':1,'季節性':1,'世界観':1,'首':1,'胸元':1,'肩':1,'腕':1,'手':1,'腰':1,'頭':1,'髪':1,'顔':1,'耳':1,'バッグ':1,'持ち物':1,'花':1,'植物':1,'装飾':1,'小物':1,'お菓子':1,'食べ物':1,'天体':1,'自然':1,'幻想':1,'怪奇':1};
  var lengthTokens={};
  TOP_LEN.concat(SKIRT_LEN,PANTS_LEN,['膝下丈']).forEach(function(x){lengthTokens[x]=1;});
  ORDER.forEach(function(k){
    var v=state[k];if(!v)return;
    var mainJa=v.main||v.ja;
    if(mainJa!=='なし'&&mainJa!=='指定なし'){
      var base=(v.en&&!/[\u3040-\u30ff\u3400-\u9fff]/.test(v.en))?v.en:(enOf(v.ja)||enOf(mainJa));
      if(base){
        if(k==='アウター柄')base=base+' outerwear';
        else if(k==='トップス柄')base=base+' top';
        else if(k==='ボトムス柄')base=base+' bottoms';
        if((k==='アウター'||k==='トップス'||k==='ボトムス')&&v.color&&v.color!=='指定なし'){
          base=(v.color==='グラデーション'?'gradient':enOf(v.color))+' '+base;
        }
        if(k==='靴下'&&v.color)base=enOf(v.color)+' '+base;
        if(k.indexOf('装飾')>=0&&v.pos){
          var posEn=enOf(v.pos);
          if(posEn&&base.split(' ').indexOf(posEn)<0)base=posEn+' '+base;
        }
        add(base);
      }
      /* 内部選択の反映 */
      if(k==='アウター'||k==='トップス'||k==='ボトムス'){
        if(v.color==='グラデーション'&&v.color2)add(enOf(v.color2)+' gradient');
        if(v.material&&v.material!=='指定なし'){
          var matEn=enOf(v.material);
          add((/fabric$/.test(matEn)?matEn:matEn+' fabric')+' '+(k==='アウター'?'outerwear':k==='トップス'?'top':'bottoms'));
        }
        if(v.sleeve&&v.sleeve!=='指定なし')add(enOf(v.sleeve));
      }
      if(k==='アウター'&&v.length)add(enOf(v.length)+' outerwear');
      if(k==='ボトムス'&&v.waist&&AUX.indexOf(mainJa)<0)add(enOf(v.waist));
      if(k==='ボトムス'&&v.aux&&v.aux!=='なし')add(enOf(v.aux));
      if((k==='トップス丈'||k==='ボトムス丈')&&v.hem&&v.hem!=='指定なし')add(enOf(v.hem));
      if(k==='靴下'&&v.pattern)add(enOf(v.pattern));
    }
    if(k==='テーマ')return; /* 大分類は出さない。テーマ名はenで出ている */
    (v.sub?v.sub.split('／'):[]).forEach(function(part){
      part.split('・').forEach(function(token){
        token=token.replace(/^(補助衣装：|補助：|脚まわり：|衣装の装飾位置：|衣装全体の柄：|補助素材：|位置：)/,'').trim();
        if(!token||skipSub[token]||token==='なし'||token==='指定なし')return;
        if(k.indexOf('装飾')>=0&&DECOR_POS.concat(['太もも']).indexOf(token)>=0)return; /* 位置は装飾タグに含めた */
        /* 丈はトップス丈/ボトムス丈カードが正。衣装sub内の丈と二重・矛盾させない */
        if((k==='トップス'||k==='ボトムス')&&lengthTokens[token])return;
        if(k==='ボトムス'&&v.waist&&WAIST.indexOf(token)>=0)return; /* 腰位置は内部選択が正 */
        add(enOf(token));
      });
    });
  });
  return tags.join(', ');
}
/* 選んで固定：メイン候補だけ出す。内部は引き直す */
function mainOptions(k){
  switch(k){
    case 'テーマ':return Object.keys(THEMES);
    case '系統':case '系統②':{var f=[];Object.keys(SYSTEMS).forEach(function(g){SYSTEMS[g].forEach(function(s){f.push(s[0]);});});return k==='系統②'?['なし'].concat(f):f;}
    case 'モチーフ':{var m=[];MOTIF_GROUPS.forEach(function(g){g[1].forEach(function(v){m.push(v[0]);});});return m;}
    case 'トップス':return ONEPIECE.map(function(o){return o[0];}).concat(TOPS);
    case 'ボトムス':{var b=AUX.slice();Object.keys(BOTTOM_GROUPS).forEach(function(g){b=b.concat(BOTTOM_GROUPS[g]);});return b;}
    case 'アウター':return OUTER;
    case '靴下':return SOCKS;
    case '靴':return SHOES;
    case '小物':{var a=[];Object.keys(ACCESSORY_GROUPS).forEach(function(g){a=a.concat(ACCESSORY_GROUPS[g]);});return a;}
    case 'シルエット':return SIL_FIT.concat(SIL_LINE);
    case '襟・首元':return COLLAR.concat(NECKLINE);
    case 'トップス丈':return TOP_LEN;
    case 'ボトムス丈':return ['超ミニ丈','ミニ丈','膝上丈','膝丈','膝下丈','ロング丈'];
    case '袖':return SLEEVE_LEN;
    case '裾':return HEM;
    case 'アウター装飾':case 'トップス装飾':case 'ボトムス装飾':return ['指定なし'].concat(DECOR);
    case 'アウター柄':case 'トップス柄':case 'ボトムス柄':return ['指定なし'].concat(PATTERN);
    case '配色':return COLOR_SINGLE.concat(COLOR_COMBO);
    case '素材':return MATERIAL;
    case '装飾':return DECOR;
    case '特徴①':case '特徴②':return ['なし'].concat(FEATURE);
  }
  return [];
}
function setMain(k,name){
  if(name==='なし'||name==='指定なし'){
    state[k]=S(name,k.indexOf('柄')>=0?'柄':'');locked[k]=true;applyDefaults();render();return;
  }
  var guard=0;
  do{state[k]=drawCard(k);guard++;}while(state[k].main!==name&&guard<4000);
  if(state[k].main!==name){state[k]=S(name,'');}
  applyDefaults();
  locked[k]=true;
  /* 依存する側がロックされていなければ合わせ直す */
  if(k==='トップス'&&!locked['ボトムス'])state['ボトムス']=drawCard('ボトムス');
  if(k==='ボトムス'&&!locked['トップス'])state['トップス']=drawCard('トップス');
  if((k==='特徴①'||k==='特徴②')){
    var other=k==='特徴①'?'特徴②':'特徴①';
    if(state[other]&&state[other].main===name&&!locked[other])state[other]=drawFeature(name);
  }
  render();
}
function fillColorOptions(sel,prefix,current,extra){
  if(extra)extra.forEach(function(c){var op=document.createElement('option');op.value=c;op.textContent=prefix+c;if(current===c)op.selected=true;sel.appendChild(op);});
  Object.keys(COLOR_GROUPS).forEach(function(g){
    var og=document.createElement('optgroup');og.label=g;
    COLOR_GROUPS[g].forEach(function(c){var op=document.createElement('option');op.value=c;op.textContent=prefix+c;if(current===c)op.selected=true;og.appendChild(op);});
    sel.appendChild(og);
  });
}
function render(){
  var grid=document.getElementById('gachaGrid');grid.innerHTML='';
  ORDER.forEach(function(k){
    var d=document.createElement('div');
    d.className='gacha-item'+(locked[k]?' locked':'');
    d.innerHTML='<div class="gacha-label">'+k+'</div><div class="gacha-value">'+state[k].ja+'</div>'+
      '<div class="gacha-sub">'+(state[k].sub||'')+'</div>'+
      '<div class="gacha-controls"><select class="gacha-select" aria-label="'+k+'を選択"></select></div><div class="gacha-controls gacha-internal"></div>'+
      '<div class="gacha-lockrow"><button type="button" class="pill gacha-lock">'+(locked[k]?'🔒 ロック中':'ロック')+'</button></div>';
    var sel=d.querySelector('.gacha-select');
    var ph=document.createElement('option');ph.value='';ph.textContent='選んで固定';ph.disabled=true;sel.appendChild(ph);
    if(k==='トップス'){
      var topCats={
        'ワンピース':ONEPIECE.filter(function(o){return /ワンピース|ジャンパースカート/.test(o[0]);}).map(function(o){return o[0];}),
        'ドレス':ONEPIECE.filter(function(o){return /ドレス/.test(o[0]);}).map(function(o){return o[0];}),
        '制服':TOPS.filter(function(name){return /上衣/.test(name)&&!/和装の上衣|巫女装束の上衣|中華風の上衣|漢服の上衣|道士風の上衣|アオザイ風上衣/.test(name);}).concat(['ナース服','修道女の衣装','メイド服']),
        'トップス':TOPS.filter(function(name){return !/上衣|狩衣|直垂/.test(name);}),
        '伝統衣装':TOPS.filter(function(name){return /和装の上衣|巫女装束の上衣|中華風の上衣|狩衣|直垂|漢服の上衣|道士風の上衣|アオザイ風上衣|民族風刺繍ブラウス|アラビアン風上衣/.test(name);}),
        '一体型その他':ONEPIECE.filter(function(o){return !/ワンピース|ジャンパースカート|ドレス/.test(o[0])&&['ナース服','修道女の衣装','メイド服'].indexOf(o[0])<0;}).map(function(o){return o[0];})
      };
      var curCat=Object.keys(topCats).filter(function(c){return topCats[c].indexOf(state[k].main)>=0;})[0]||'トップス';
      if(window._topCat&&topCats[window._topCat])curCat=window._topCat;
      sel.innerHTML='';
      Object.keys(topCats).forEach(function(c){var op=document.createElement('option');op.value='cat:'+c;op.textContent='分類：'+c;if(c===curCat)op.selected=true;sel.appendChild(op);});
      sel.addEventListener('change',function(){if(sel.value.indexOf('cat:')===0){window._topCat=sel.value.slice(4);render();}});
      var kindSel=document.createElement('select');kindSel.className='gacha-select';kindSel.setAttribute('aria-label','トップス種類を選択');
      topCats[curCat].forEach(function(name){var op=document.createElement('option');op.value=name;op.textContent=name;if(state[k].main===name)op.selected=true;kindSel.appendChild(op);});
      kindSel.addEventListener('change',function(){if(kindSel.value)setMain(k,kindSel.value);});
      d.querySelector('.gacha-controls').appendChild(kindSel);
    } else if(k==='モチーフ'){
      MOTIF_GROUPS.forEach(function(g){
        var og=document.createElement('optgroup');og.label=g[0];
        g[1].forEach(function(v){var op=document.createElement('option');op.value=v[0];op.textContent=v[0];if(state[k].main===v[0])op.selected=true;og.appendChild(op);});
        sel.appendChild(og);
      });
    } else if(k==='系統'||k==='系統②'){
      if(k==='系統②'){var nop=document.createElement('option');nop.value='なし';nop.textContent='なし';if(state[k].main==='なし')nop.selected=true;sel.appendChild(nop);}
      Object.keys(SYSTEMS).forEach(function(g){
        var og=document.createElement('optgroup');og.label=g;
        SYSTEMS[g].forEach(function(s){var op=document.createElement('option');op.value=s[0];op.textContent=s[0];if(state[k].main===s[0])op.selected=true;og.appendChild(op);});
        sel.appendChild(og);
      });
    } else if(k==='アウター'){
      var outerAll=mainOptions(k);
      var tradOuter=['羽織','陣羽織','道行コート','道中着','打掛','ちゃんちゃんこ','カフタン','チャイナジャケット','刺繍ベスト'];
      var uniformOuter=['ブレザー','軍服風コート','白衣','コックコート'];var ogroups={'制服':outerAll.filter(function(n){return uniformOuter.indexOf(n)>=0;}),'伝統衣装':outerAll.filter(function(n){return tradOuter.indexOf(n)>=0;}),'その他':outerAll.filter(function(n){return tradOuter.indexOf(n)<0&&uniformOuter.indexOf(n)<0;})};
      Object.keys(ogroups).forEach(function(g){
        var og=document.createElement('optgroup');og.label=g;
        ogroups[g].forEach(function(name){var op=document.createElement('option');op.value=name;op.textContent=name;if(state[k].main===name)op.selected=true;og.appendChild(op);});
        sel.appendChild(og);
      });
    } else if(k==='靴'){
      var shoeGroups={'なし':['なし'],'パンプス・ヒール':['パンプス','オープントゥパンプス','ミュール','メリージェーン','ストラップシューズ'],'フラット・普段靴':['ローファー','バレエシューズ','オックスフォードシューズ','編み上げシューズ','チャイナシューズ','デッキシューズ'],'スニーカー':['スニーカー','ハイカットスニーカー'],'ブーツ':['ショートブーツ','ロングブーツ','ニーハイブーツ','オーバーニーブーツ','レースアップブーツ','騎士風ブーツ','ミドルブーツ','コンバットブーツ','ウエスタンブーツ','チェルシーブーツ','エンジニアブーツ','ワークブーツ','ファーブーツ'],'サンダル・和靴':['サンダル','グラディエーターサンダル','下駄','草履']};
      Object.keys(shoeGroups).forEach(function(g){
        var og=document.createElement('optgroup');og.label=g;
        shoeGroups[g].forEach(function(name){var op=document.createElement('option');op.value=name;op.textContent=name;if(state[k].main===name)op.selected=true;og.appendChild(op);});
        sel.appendChild(og);
      });
    } else if(k==='小物'){
      Object.keys(ACCESSORY_GROUPS).forEach(function(g){
        var og=document.createElement('optgroup');og.label=g;
        ACCESSORY_GROUPS[g].forEach(function(name){var op=document.createElement('option');op.value=name;op.textContent=name;if(state[k].main===name)op.selected=true;og.appendChild(op);});
        sel.appendChild(og);
      });
    } else if(k==='ボトムス'){
      Object.keys(BOTTOM_GROUPS).forEach(function(g){
        var og=document.createElement('optgroup');og.label=g;
        BOTTOM_GROUPS[g].filter(function(name){return ['制服スカート','制服スラックス'].indexOf(name)<0;}).forEach(function(name){var op=document.createElement('option');op.value=name;op.textContent=name;if(state[k].main===name)op.selected=true;og.appendChild(op);});
        sel.appendChild(og);
      });
      var ogu=document.createElement('optgroup');ogu.label='制服';['制服スカート','制服スラックス'].forEach(function(name){var op=document.createElement('option');op.value=name;op.textContent=name;if(state[k].main===name)op.selected=true;ogu.appendChild(op);});sel.appendChild(ogu);
      var og2=document.createElement('optgroup');og2.label='補助衣装';
      AUX.forEach(function(name){var op=document.createElement('option');op.value=name;op.textContent=name;if(state[k].main===name)op.selected=true;og2.appendChild(op);});
      sel.appendChild(og2);
    } else mainOptions(k).forEach(function(name){
      var op=document.createElement('option');op.value=name;op.textContent=name;
      if(state[k].main===name)op.selected=true;
      sel.appendChild(op);
    });
    sel.addEventListener('change',function(){if(sel.value)setMain(k,sel.value);});
    var internal=d.querySelector('.gacha-internal');
    if(k==='テーマ'&&state[k].sub){
      var cat=state[k].main;
      if(THEMES[cat]){var isel=document.createElement('select');isel.className='gacha-select';isel.setAttribute('aria-label','テーマ内部を選択');
        THEMES[cat].forEach(function(v){var op=document.createElement('option');op.value=v[0];op.textContent='内部：'+v[0];if(state[k].ja===v[0])op.selected=true;isel.appendChild(op);});
        isel.addEventListener('change',function(){var v=THEMES[cat].filter(function(x){return x[0]===isel.value;})[0];state[k]={ja:v[0],sub:cat,en:v[1],main:cat,subJa:v[0]};locked[k]=true;render();});
        internal.appendChild(isel);}
    }
    if(k==='トップス'||k==='アウター'){
      var ssel=document.createElement('select');ssel.className='gacha-select';ssel.setAttribute('aria-label',k+'の袖を選択');
      var sleeveOpts=(k==='トップス'&&state['アウター']&&state['アウター'].main!=='なし')?['指定なし']:SLEEVE_LEN;
      sleeveOpts.forEach(function(c){var op=document.createElement('option');op.value=c;op.textContent='袖：'+c;if(state[k].sleeve===c)op.selected=true;ssel.appendChild(op);});
      ssel.addEventListener('change',function(){state[k].sleeve=ssel.value;locked[k]=true;render();});
      internal.appendChild(ssel);
    }
    if(k.indexOf('装飾')>=0){
      var posel=document.createElement('select');posel.className='gacha-select';posel.setAttribute('aria-label','装飾の位置を選択');
      (k==='ボトムス装飾'?['腰','裾','太もも']:['襟','首元','胸元','肩','袖','袖口','背中','裾']).forEach(function(c){var op=document.createElement('option');op.value=c;op.textContent='位置：'+c;if(state[k].pos===c)op.selected=true;posel.appendChild(op);});
      posel.addEventListener('change',function(){state[k].pos=posel.value;locked[k]=true;render();});
      internal.appendChild(posel);
    }
    if(k==='アウター'||k==='ボトムス'||k==='トップス'){
      var msel=document.createElement('select');msel.className='gacha-select';msel.setAttribute('aria-label',k+'の素材を選択');
      ['指定なし'].concat(MATERIAL).forEach(function(c){var op=document.createElement('option');op.value=c;op.textContent='素材：'+c;if(state[k].material===c)op.selected=true;msel.appendChild(op);});
      msel.addEventListener('change',function(){state[k].material=msel.value;locked[k]=true;render();});
      internal.appendChild(msel);
    }
    if(k==='アウター'||k==='ボトムス'||k==='トップス'){
      var csel=document.createElement('select');csel.className='gacha-select';csel.setAttribute('aria-label',k+'の色を選択');
      fillColorOptions(csel,'色：',state[k].color,(k==='トップス'&&ONEPIECE.some(function(o){return o[0]===state[k].main;}))?['指定なし','グラデーション']:['指定なし']);
      csel.addEventListener('change',function(){state[k].color=csel.value;locked[k]=true;render();});
      internal.appendChild(csel);
      if(state[k].color==='グラデーション'){
        var gsel=document.createElement('select');gsel.className='gacha-select';gsel.setAttribute('aria-label',k+'のグラデーション2色目を選択');
        fillColorOptions(gsel,'2色目：',state[k].color2);
        gsel.addEventListener('change',function(){state[k].color2=gsel.value;locked[k]=true;render();});
        internal.appendChild(gsel);
      }
    }
    if(k==='アウター'){
      var lsel=document.createElement('select');lsel.className='gacha-select';lsel.setAttribute('aria-label','アウターの長さを選択');
      ['極短クロップド丈','クロップド丈','ウエスト丈','腰丈','膝丈','膝下丈','足首丈'].forEach(function(c){var op=document.createElement('option');op.value=c;op.textContent='長さ：'+c;if(state[k].length===c)op.selected=true;lsel.appendChild(op);});
      lsel.addEventListener('change',function(){state[k].length=lsel.value;locked[k]=true;render();});
      internal.appendChild(lsel);
    }
    if(k==='トップス丈'||k==='ボトムス丈'){
      var hsel=document.createElement('select');hsel.className='gacha-select';hsel.setAttribute('aria-label',k+'の裾を選択');
      ['指定なし'].concat(HEM).forEach(function(c){var op=document.createElement('option');op.value=c;op.textContent='裾：'+c;if(state[k].hem===c)op.selected=true;hsel.appendChild(op);});
      hsel.addEventListener('change',function(){state[k].hem=hsel.value;locked[k]=true;render();});
      internal.appendChild(hsel);
    }
    if(k==='ボトムス'){
      var wsel=document.createElement('select');wsel.className='gacha-select';wsel.setAttribute('aria-label','ボトムスの腰位置を選択');
      WAIST.forEach(function(c){var op=document.createElement('option');op.value=c;op.textContent='腰位置：'+c;if(state[k].waist===c)op.selected=true;wsel.appendChild(op);});
      wsel.addEventListener('change',function(){state[k].waist=wsel.value;locked[k]=true;render();});
      internal.appendChild(wsel);
    }
    if(k==='靴'&&state[k].main!=='なし'){
      var solesel=document.createElement('select');solesel.className='gacha-select';solesel.setAttribute('aria-label','靴底を選択');
      SHOE_SOLE.forEach(function(c){var op=document.createElement('option');op.value=c;op.textContent='靴底：'+c;if(state[k].sole===c)op.selected=true;solesel.appendChild(op);});
      solesel.addEventListener('change',function(){state[k].sole=solesel.value;locked[k]=true;render();});
      internal.appendChild(solesel);
      var fsel=document.createElement('select');fsel.className='gacha-select';fsel.setAttribute('aria-label','留め具を選択');
      SHOE_FASTEN.forEach(function(c){var op=document.createElement('option');op.value=c;op.textContent='留め具：'+c;if(state[k].fasten===c)op.selected=true;fsel.appendChild(op);});
      fsel.addEventListener('change',function(){state[k].fasten=fsel.value;locked[k]=true;render();});
      internal.appendChild(fsel);
    }
    if(k==='ボトムス'){
      var asel=document.createElement('select');asel.className='gacha-select';asel.setAttribute('aria-label','補助衣装を選択');
      AUX.forEach(function(c){var op=document.createElement('option');op.value=c;op.textContent='補助：'+c;if((state[k].aux||'なし')===c)op.selected=true;asel.appendChild(op);});
      asel.addEventListener('change',function(){state[k].aux=asel.value;locked[k]=true;render();});
      internal.appendChild(asel);
    }
    if(k==='靴下'){
      var lsel=document.createElement('select');lsel.className='gacha-select';lsel.setAttribute('aria-label','脚まわりを選択');
      var legPool=state[k].main==='足袋'?['なし','アンクレット','足首リボン']:LEG_ADD;
      legPool.forEach(function(c){var op=document.createElement('option');op.value=c;op.textContent='脚まわり：'+c;if(state[k].legAdd===c)op.selected=true;lsel.appendChild(op);});
      lsel.addEventListener('change',function(){state[k].legAdd=lsel.value;state[k].sub=lsel.value==='なし'?'':'脚まわり：'+lsel.value;locked[k]=true;render();});
      internal.appendChild(lsel);
    }
    if(k==='靴下'&&(state[k].main==='カラータイツ'||state[k].main==='グラデーションタイツ')){
      var tsel=document.createElement('select');tsel.className='gacha-select';tsel.setAttribute('aria-label','タイツの色を選択');
      fillColorOptions(tsel,'色：',state[k].color);
      tsel.addEventListener('change',function(){state[k].color=tsel.value;locked[k]=true;render();});
      internal.appendChild(tsel);
    }
    if(k==='靴下'&&state[k].main==='柄タイツ'){
      var psel=document.createElement('select');psel.className='gacha-select';psel.setAttribute('aria-label','タイツの柄を選択');
      PATTERN.forEach(function(c){var op=document.createElement('option');op.value=c;op.textContent='柄：'+c;if(state[k].pattern===c)op.selected=true;psel.appendChild(op);});
      psel.addEventListener('change',function(){state[k].pattern=psel.value;locked[k]=true;render();});
      internal.appendChild(psel);
    }
    d.querySelector('.gacha-lock').addEventListener('click',function(){locked[k]=!locked[k];render();});
    grid.appendChild(d);
  });
  document.getElementById('gachaPrompt').value=promptText();
}
if(typeof document!=='undefined'){
  document.getElementById('gachaRoll').addEventListener('click',roll);
  document.getElementById('gachaUnlock').addEventListener('click',function(){locked={};render();});
  document.getElementById('gachaCopy').addEventListener('click',function(){
    var out=document.getElementById('gachaPrompt'),btn=this;
    function done(ok){btn.textContent=ok?'コピーしたよ':'選択したから長押しでコピーしてね';setTimeout(function(){btn.textContent='コピー';},2400);}
    out.focus();out.select();out.setSelectionRange(0,out.value.length);
    var ok=false;try{ok=document.execCommand('copy');}catch(e){}
    if(ok){done(true);return;}
    if(navigator.clipboard&&navigator.clipboard.writeText){navigator.clipboard.writeText(out.value).then(function(){done(true);},function(){done(false);});}
    else done(false);
  });
  roll();
}
if(typeof module!=='undefined'&&module.exports){
  module.exports={roll:roll,getState:function(){return state;},promptText:promptText,FEATURE:FEATURE,ONEPIECE:ONEPIECE,TOPS:TOPS,AUX:AUX};
}
})();
