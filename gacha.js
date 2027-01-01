// オリキャラ外見ガチャ
// Design: workspace design/original-character-appearance-gacha.md (not published)
(function(){
  var grid=document.getElementById('gachaGrid');
  if(!grid) return;
  function E(ja,en){return {ja:ja,en:en};}
  var POOLS={
    '世界観':[E('現代都市','modern city setting'),E('現代学園','modern school setting'),E('近未来都市','near-future city setting'),E('宇宙文明','space civilization setting'),E('サイバーパンク都市','cyberpunk city setting'),E('レトロフューチャー','retro-future setting'),E('ソーラーパンク都市','solarpunk city setting'),E('バイオパンク都市','biopunk city setting'),E('ディストピア都市','dystopian city setting'),E('ポストアポカリプス','post-apocalyptic setting'),E('大正浪漫','Taisho romanticism setting'),E('昭和レトロ','Showa retro setting'),E('ヴィクトリア朝','Victorian era setting'),E('中世ヨーロッパ','medieval European setting'),E('古代文明','ancient civilization setting'),E('宮廷・王朝','royal court setting'),E('産業革命都市','industrial revolution city setting'),E('スチームパンク都市','steampunk city setting'),E('ディーゼルパンク都市','dieselpunk city setting'),E('西洋ファンタジー','western fantasy setting'),E('和風ファンタジー','Japanese fantasy setting'),E('中華ファンタジー','Chinese fantasy setting'),E('神話時代','mythological age setting'),E('魔法都市','magic city setting'),E('異世界冒険譚','another-world adventure setting'),E('幻想郷','fantastical realm setting'),E('ダークファンタジー','dark fantasy setting'),E('海洋ファンタジー','ocean fantasy setting'),E('森林ファンタジー','forest fantasy setting'),E('氷雪ファンタジー','snow and ice fantasy setting'),E('砂漠ファンタジー','desert fantasy setting'),E('錬金術都市','alchemy city setting'),E('和風怪異譚','Japanese supernatural tale setting'),E('ゴシックホラー','gothic horror setting'),E('クトゥルフ神話風','Cthulhu mythos setting'),E('童話世界','fairy tale world'),E('夢世界','dream world'),E('悪夢世界','nightmare world'),E('鏡の世界','mirror world'),E('人形の国','doll kingdom setting'),E('お菓子の世界','sweets world'),E('天界','heavenly realm'),E('魔界','demon realm'),E('冥界','underworld'),E('精霊郷','spirit realm'),E('海底都市','underwater city setting'),E('天空都市','sky city setting'),E('地下都市','underground city setting'),E('移動都市','moving city setting'),E('月面都市','lunar city setting'),E('宝石の国','gem kingdom setting'),E('カード王国','card kingdom setting')],
    '系統':[E('ゴシック','gothic style'),E('ゴシックロリータ','gothic lolita style'),E('ヴィジュアル系','visual kei style'),E('グランジ','grunge style'),E('ダークアカデミア','dark academia style'),E('ヴァンパイア風','vampire style'),E('退廃系','decadent style'),E('クラシカル','classical style'),E('ロリータ','lolita fashion'),E('甘ロリ','sweet lolita fashion'),E('姫系','princess style'),E('王子系','prince style'),E('地雷系','jirai kei fashion'),E('量産型','ryousangata fashion'),E('病みかわ系','dark cute fashion'),E('フェアリー系','fairy kei fashion'),E('ドーリー系','dolly style'),E('パステル系','pastel style'),E('ストリート','street fashion'),E('パンク','punk style'),E('ロック','rock style'),E('カジュアル','casual style'),E('ヒップホップ','hip hop style'),E('スポーティー','sporty style'),E('アメカジ','American casual style'),E('スケーター','skater style'),E('Y2K','Y2K fashion'),E('サブカル系','subculture fashion'),E('モード','mode fashion'),E('エレガント','elegant style'),E('アンティーク','antique style'),E('フォーマル','formal style'),E('ミニマル','minimalist style'),E('アバンギャルド','avant-garde style'),E('貴族風','aristocratic style'),E('フェミニン','feminine style'),E('マスキュリン','masculine style'),E('和風','Japanese style'),E('中華風','Chinese style'),E('民族衣装風','folk costume style'),E('和モダン','modern Japanese style'),E('和ゴシック','Japanese gothic style'),E('和ロリータ','Japanese lolita fashion'),E('チャイナロリータ','Chinese lolita fashion'),E('大正浪漫風','Taisho romantic style'),E('オリエンタル','oriental style'),E('アイドル','idol style'),E('レトロ','retro style'),E('近未来風','futuristic style'),E('自然派','nature-inspired style'),E('テックウェア','techwear style'),E('マリン系','marine style'),E('ボヘミアン','bohemian style'),E('スチームパンク','steampunk style')],

    '雰囲気':[E('可愛い','cute'),E('元気','energetic'),E('無邪気','innocent'),E('おっとり','gentle and calm'),E('優しげ','kind-looking'),E('無垢','pure'),E('眠たげ','sleepy-looking'),E('人懐っこい','friendly'),E('ふわふわ','fluffy and soft'),E('素朴','simple and natural'),E('かっこいい','cool'),E('凛々しい','dignified'),E('高貴','noble'),E('威圧的','intimidating'),E('冷淡','cold'),E('クール','cool and composed'),E('堂々としている','confident'),E('野性的','wild'),E('不敵','fearless'),E('気難しげ','hard to please'),E('儚い','fragile and ethereal'),E('神秘的','mysterious'),E('妖艶','alluring'),E('中性的','androgynous'),E('幻想的','fantastical'),E('清楚','neat and pure'),E('透明感のある','translucent and clear'),E('気品のある','graceful'),E('神聖','sacred'),E('人形のような','doll-like'),E('病みかわいい','dark cute'),E('不穏','ominous'),E('ミステリアス','mysterious aura'),E('無表情','expressionless'),E('いたずらっぽい','mischievous'),E('生意気','cheeky'),E('怪しげ','suspicious'),E('気怠げ','languid'),E('退廃的','decadent'),E('影のある','shadowy'),E('爽やか','fresh and bright'),E('華やか','glamorous'),E('上品','refined'),E('明るい','cheerful'),E('落ち着いた','calm'),E('繊細','delicate'),E('不思議','enigmatic'),E('独特な','unique')],

    'モチーフ':[E('リボン','ribbon motif'),E('鍵と錠前','key and lock motif'),E('時計','clock motif'),E('十字架','cross motif'),E('宝石','gem motif'),E('王冠','crown motif'),E('鎖','chain motif'),E('安全ピン','safety pin motif'),E('鏡','mirror motif'),E('トランプ','playing card motif'),E('チェス','chess motif'),E('歯車','gear motif'),E('燭台','candlestick motif'),E('ランタン','lantern motif'),E('オルゴール','music box motif'),E('仮面','mask motif'),E('羽根','feather motif'),E('ハート','heart motif'),E('本','book motif'),E('ガラス','glass motif'),E('針と糸','needle and thread motif'),E('キャンディ','candy motif'),E('マカロン','macaron motif'),E('チョコレート','chocolate motif'),E('イチゴ','strawberry motif'),E('ハチミツ','honey motif'),E('ケーキ','cake motif'),E('チェリー','cherry motif'),E('角砂糖と紅茶','sugar cube and tea motif'),E('うさぎ','rabbit motif'),E('蝶','butterfly motif'),E('猫','cat motif'),E('狐','fox motif'),E('狼','wolf motif'),E('蛇','snake motif'),E('コウモリ','bat motif'),E('カラス','crow motif'),E('白鳥','swan motif'),E('クラゲ','jellyfish motif'),E('金魚','goldfish motif'),E('竜','dragon motif'),E('ユニコーン','unicorn motif'),E('孔雀','peacock motif'),E('ハチ','bee motif'),E('花','flower motif'),E('薔薇','rose motif'),E('百合','lily motif'),E('桜','cherry blossom motif'),E('蓮','lotus motif'),E('椿','camellia motif'),E('藤','wisteria motif'),E('菫','violet motif'),E('紫陽花','hydrangea motif'),E('彼岸花','red spider lily motif'),E('向日葵','sunflower motif'),E('鈴蘭','lily of the valley motif'),E('茨','thorn motif'),E('蔦','ivy motif'),E('四つ葉のクローバー','four-leaf clover motif'),E('月と星','moon and star motif'),E('太陽','sun motif'),E('海の泡','sea foam motif'),E('流星','shooting star motif'),E('雨','rain motif'),E('雪','snow motif'),E('氷','ice motif'),E('炎','flame motif'),E('雷','lightning motif'),E('雲','cloud motif'),E('霧','fog motif'),E('虹','rainbow motif'),E('夜空','night sky motif'),E('結晶','crystal motif'),E('貝殻','seashell motif'),E('天使','angel motif'),E('悪魔','demon motif'),E('幽霊','ghost motif'),E('人形','doll motif'),E('魔法陣','magic circle motif'),E('聖杯','holy grail motif'),E('眼球','eyeball motif'),E('骸骨','skull motif'),E('魂','soul motif'),E('夢','dream motif'),E('呪いの紋様','cursed pattern motif'),E('異形の触手','tentacle motif')],

    '性別':[E('男性','male'),E('女性','female'),E('無性','genderless'),E('性別不明','unknown gender')],
    '年齢':[E('10代前半','early teens'),E('10代後半','late teens'),E('20代前半','early twenties'),E('20代後半','late twenties'),E('30代','in their thirties'),E('年齢不詳','ageless appearance')],
    '体格':[E('小柄','petite build'),E('平均くらい','average build'),E('高身長','tall'),E('華奢','slender build'),E('ふんわり柔らかい','soft build'),E('筋肉質','muscular build'),E('細身でしなやか','slim and graceful build'),E('健康的','healthy build')],
    '髪色':[E('漆黒','jet black hair'),E('黒','black hair'),E('青黒','blue-black hair'),E('黒灰','dark gray hair'),E('灰','gray hair'),E('銀灰','silver gray hair'),E('銀','silver hair'),E('白','white hair'),E('乳白色','milky white hair'),E('黒茶','dark brown hair'),E('こげ茶','dark chestnut hair'),E('栗色','chestnut hair'),E('茶','brown hair'),E('赤茶','reddish brown hair'),E('琥珀色','amber hair'),E('キャラメル','caramel hair'),E('ミルクティー','milk tea hair'),E('灰茶','ash brown hair'),E('金','blonde hair'),E('白金','platinum blonde hair'),E('淡金','pale blonde hair'),E('亜麻色','flaxen hair'),E('蜂蜜色','honey blonde hair'),E('山吹色','golden yellow hair'),E('黄色','yellow hair'),E('レモンイエロー','lemon yellow hair'),E('赤','red hair'),E('深紅','crimson hair'),E('朱色','vermilion hair'),E('茜色','madder red hair'),E('ワインレッド','wine red hair'),E('ボルドー','bordeaux hair'),E('ピンク','pink hair'),E('淡いピンク','pale pink hair'),E('桜色','sakura pink hair'),E('桃色','peach pink hair'),E('ローズピンク','rose pink hair'),E('サーモンピンク','salmon pink hair'),E('くすみピンク','dusty pink hair'),E('マゼンタ','magenta hair'),E('オレンジ','orange hair'),E('淡いオレンジ','pale orange hair'),E('杏色','apricot hair'),E('柿色','persimmon hair'),E('緑','green hair'),E('深緑','dark green hair'),E('若草色','light grass green hair'),E('黄緑','yellow-green hair'),E('ミントグリーン','mint green hair'),E('翡翠色','jade green hair'),E('青緑','teal hair'),E('オリーブ','olive hair'),E('抹茶色','matcha hair'),E('水色','light blue hair'),E('空色','sky blue hair'),E('氷青','ice blue hair'),E('青','blue hair'),E('群青','ultramarine hair'),E('紺','navy hair'),E('藍色','indigo hair'),E('瑠璃色','lapis lazuli hair'),E('ターコイズ','turquoise hair'),E('くすみ青','dusty blue hair'),E('紫','purple hair'),E('濃紫','deep purple hair'),E('藤色','wisteria hair'),E('ラベンダー','lavender hair'),E('青紫','blue-violet hair'),E('赤紫','red-violet hair'),E('菫色','violet hair'),E('葡萄色','grape purple hair'),E('虹色','rainbow hair')],
    '目の色':[E('黒','black eyes'),E('漆黒','jet black eyes'),E('黒灰','dark gray eyes'),E('灰','gray eyes'),E('銀','silver eyes'),E('黒茶','dark brown eyes'),E('こげ茶','dark chestnut eyes'),E('茶','brown eyes'),E('栗色','chestnut eyes'),E('琥珀','amber eyes'),E('蜂蜜色','honey eyes'),E('ヘーゼル','hazel eyes'),E('金','golden eyes'),E('淡金','pale gold eyes'),E('黄','yellow eyes'),E('山吹色','golden yellow eyes'),E('赤','red eyes'),E('深紅','crimson eyes'),E('茜色','madder red eyes'),E('ワインレッド','wine red eyes'),E('ルビー','ruby eyes'),E('ピンク','pink eyes'),E('淡いピンク','pale pink eyes'),E('ローズピンク','rose pink eyes'),E('桜色','sakura pink eyes'),E('マゼンタ','magenta eyes'),E('オレンジ','orange eyes'),E('杏色','apricot eyes'),E('柿色','persimmon eyes'),E('緑','green eyes'),E('深緑','dark green eyes'),E('翡翠色','jade green eyes'),E('黄緑','yellow-green eyes'),E('若草色','light grass green eyes'),E('エメラルド','emerald eyes'),E('青緑','teal eyes'),E('オリーブ','olive eyes'),E('水色','light blue eyes'),E('空色','sky blue eyes'),E('氷青','ice blue eyes'),E('青','blue eyes'),E('群青','ultramarine eyes'),E('紺','navy eyes'),E('藍色','indigo eyes'),E('瑠璃色','lapis lazuli eyes'),E('ターコイズ','turquoise eyes'),E('紫','purple eyes'),E('藤色','wisteria eyes'),E('ラベンダー','lavender eyes'),E('青紫','blue-violet eyes'),E('赤紫','red-violet eyes'),E('菫色','violet eyes'),E('葡萄色','grape purple eyes'),E('虹色','rainbow eyes')],
    '服装':[E('パーカー＋ミニスカート','hoodie and mini skirt'),E('ジャケット＋パンツ','jacket and pants'),E('ニット＋スラックス','knit sweater and slacks'),E('カーディガン＋シャツ＋スカート','cardigan, shirt and skirt'),E('オーバーサイズシャツ＋ショートパンツ','oversized shirt and shorts'),E('タートルネック＋ロングコート＋パンツ','turtleneck, long coat and pants'),E('スーツ','suit'),E('ジャージ','tracksuit'),E('セットアップ','matching set outfit'),E('ストリートファッション','street fashion outfit'),E('学園の制服','school uniform'),E('着崩した制服','loosely worn school uniform'),E('セーラー服','sailor uniform'),E('学ラン','gakuran uniform'),E('ブレザー制服','blazer school uniform'),E('軍服','military uniform'),E('メイド服','maid outfit'),E('執事服','butler outfit'),E('ナース服','nurse outfit'),E('白いワンピース','white dress'),E('ゴシックなドレス','gothic dress'),E('ロリータワンピース','lolita dress'),E('ロングドレス','long dress'),E('ミニドレス','mini dress'),E('貴族風衣装','aristocratic outfit'),E('王子風衣装','prince outfit'),E('宮廷衣装','royal court outfit'),E('アイドル衣装','idol outfit'),E('黒×ピンクのリボンとレースの服','black and pink dress with ribbons and lace'),E('着物','kimono'),E('袴','hakama outfit'),E('巫女装束','shrine maiden outfit'),E('和風アレンジ衣装','Japanese-inspired outfit'),E('浴衣','yukata'),E('チャイナ服','cheongsam'),E('中華風衣装','Chinese-style outfit'),E('中華宮廷衣装','Chinese royal court outfit'),E('魔法使いのローブ','wizard robe outfit'),E('騎士風の軽装鎧','knight light armor outfit'),E('重装鎧','heavy armor outfit'),E('冒険者の旅装','adventurer outfit'),E('神官装束','priest outfit'),E('修道女の衣装','nun outfit'),E('聖女風衣装','saintess outfit'),E('聖職者の衣装','clergy outfit'),E('海賊衣装','pirate outfit'),E('錬金術師風衣装','alchemist outfit'),E('妖精風衣装','fairy outfit'),E('サーカス衣装','circus outfit'),E('怪盗衣装','phantom thief outfit'),E('人形風衣装','doll-like outfit'),E('バレエ衣装','ballet outfit'),E('スチームパンク衣装','steampunk outfit'),E('サイバー衣装','cyber outfit'),E('ウエディング衣装','wedding outfit'),E('喪服風衣装','mourning outfit'),E('宇宙服風衣装','spacesuit-inspired outfit')],
  };
  var SKIN_NORMAL=[E('色白','pale skin'),E('普通肌','fair skin'),E('小麦肌','tanned skin'),E('褐色','brown skin'),E('濃い褐色','dark brown skin')];
  var SKIN_SPECIAL=[E('青肌','blue skin'),E('紫肌','purple skin'),E('緑肌','green skin'),E('灰肌','gray skin')];
  function F(ja,en,subs,color){return {ja:ja,en:en,subs:subs||[],color:!!color};}
  function S(ja,en){return [ja,en];}
  var FEATURE_GROUPS=[
    [F('ほくろ','mole',[S('目元','near eye'),S('口元','near mouth'),S('頬','on cheek'),S('顎','on chin'),S('首','on neck')]),
     F('そばかす','freckles',[S('鼻周り','around nose'),S('頬','on cheeks'),S('顔全体','across face'),S('肩にもある','on shoulders too')]),
     F('傷跡','scar',[S('眉','on eyebrow'),S('頬','on cheek'),S('口元','near mouth'),S('首','on neck'),S('腕','on arm')]),
     F('八重歯','double tooth',[S('片側','one side'),S('両側','both sides')]),
     F('目元の隈','dark circles under eyes',[S('青系','bluish'),S('紫系','purplish'),S('赤系','reddish'),S('灰系','grayish')]),
     F('顔の紋様','facial markings',[S('目元','around eyes'),S('額','on forehead'),S('頬','on cheek'),S('左右非対称','asymmetrical')]),
     F('絆創膏','adhesive bandage',[S('鼻','on nose'),S('頬','on cheek'),S('眉','on eyebrow'),S('指','on finger')])],
    [F('角','horns',[S('1本','single'),S('2本','pair of'),S('4本','four'),S('枝分かれ','branched')]),
     F('翼','wings',[S('羽毛','feathered'),S('膜状','membranous'),S('蝶の翅','butterfly'),S('結晶','crystal')]),
     F('尻尾','tail',[S('細長い','long thin'),S('ふさふさ','fluffy'),S('鱗に覆われた','scaled'),S('悪魔風','demon')]),
     F('獣耳','animal ears',[S('猫','cat'),S('犬','dog'),S('狐','fox'),S('兎','rabbit'),S('狼','wolf'),S('熊','bear'),S('コウモリ','bat')]),
     F('長い耳','long ears',[S('横に伸びる','sideways'),S('上向き','upward'),S('下向き','drooping')]),
     F('鱗','scales',[S('頬','on cheek'),S('首','on neck'),S('腕','on arm'),S('脚','on leg')]),
     F('光輪','halo',[S('円形','circular'),S('二重','double'),S('王冠型','crown-shaped'),S('星形','star-shaped')]),
     F('発光する紋様','glowing markings',[S('顔','on face'),S('首','on neck'),S('腕','on arm'),S('手の甲','on back of hand')]),
     F('結晶化した身体','crystallized body part',[S('指先','fingertips'),S('片腕','one arm'),S('頬','cheek'),S('脚','leg')]),
     F('球体関節','ball joints',[S('手首','wrists'),S('指','fingers'),S('肘','elbows'),S('膝','knees')]),
     F('機械化した身体','mechanical body part',[S('片腕','one arm'),S('両腕','both arms'),S('片脚','one leg'),S('片目','one eye')]),
     F('半透明の身体','translucent body part',[S('指先','fingertips'),S('腕','arm'),S('脚','leg'),S('身体の一部','part of body')]),
     F('左右非対称の身体模様','asymmetrical body pattern',[S('顔','on face'),S('腕','on arm'),S('脚','on leg'),S('身体','on body')])],
    [F('ピアス','piercings',[S('片耳','one ear'),S('両耳','both ears'),S('複数','multiple'),S('リップ','lip'),S('眉','eyebrow')],true),
     F('チョーカー','choker',[S('レース','lace'),S('革','leather'),S('リボン','ribbon'),S('金属','metal')],true),
     F('首輪','collar',[S('革','leather'),S('ベルト型','belt'),S('南京錠付き','padlock')],true),
     F('ネックレス','necklace',[S('宝石','gem'),S('十字架','cross'),S('ロケット','locket'),S('チェーン','chain')]),
     F('指輪','ring',[S('シンプル','simple'),S('宝石付き','gem'),S('複数','multiple rings')],true),
     F('ブレスレット','bracelet',[S('革','leather'),S('金属','metal'),S('ビーズ','beaded'),S('チェーン','chain')],true),
     F('ブローチ','brooch',[S('花','flower'),S('宝石','gem'),S('蝶','butterfly'),S('紋章','crest')]),
     F('チェーンアクセサリー','chain accessory',[S('耳','ear'),S('腰','waist'),S('肩','shoulder'),S('衣服','clothing')]),
     F('足首の鈴','ankle bell',[S('片足','one ankle'),S('両足','both ankles')]),
     F('懐中時計','pocket watch',[S('金色','gold'),S('銀色','silver'),S('アンティーク風','antique')])],
    [F('ヘッドドレス','headdress',[S('レース','lace'),S('リボン','ribbon'),S('フリル','frilled'),S('クラシカル','classical')],true),
     F('帽子','hat',[S('ベレー帽','beret'),S('シルクハット','top hat'),S('キャップ','cap'),S('軍帽','military cap')],true),
     F('リボン','hair ribbon',[S('大きなリボン','large'),S('小さなリボン','small'),S('左右非対称','asymmetrical')],true),
     F('ヘアピン','hairpin',[S('金属','metal'),S('宝石付き','gem'),S('安全ピン風','safety pin')],true),
     F('花飾り','flower hair ornament',[S('生花風','fresh flower'),S('布花','fabric flower'),S('一輪','single flower'),S('花束風','bouquet')]),
     F('王冠','crown',[S('金','gold'),S('銀','silver'),S('宝石付き','gem-studded')]),
     F('ティアラ','tiara',[S('繊細','delicate'),S('宝石付き','gem-studded'),S('花形','flower-shaped')]),
     F('ベール','veil',[S('レース','lace'),S('薄布','sheer'),S('短め','short'),S('長め','long')],true),
     F('簪','kanzashi hairpin',[S('花簪','flower'),S('玉簪','bead'),S('飾り房付き','with tassel')]),
     F('カチューシャ','headband',[S('リボン','ribbon'),S('レース','lace'),S('金属','metal')],true),
     F('ヘッドフォン','headphones',[S('猫耳付き','cat-ear'),S('大きな','large'),S('首掛け','around neck')],true),
     F('ゴーグル','goggles',[S('レトロ','retro'),S('機械風','mechanical'),S('近未来風','futuristic')])],
    [F('眼帯','eyepatch',[S('右目・革','right eye, leather'),S('左目・革','left eye, leather'),S('右目・布','right eye, cloth'),S('左目・布','left eye, cloth'),S('右目・装飾付き','right eye, decorated'),S('左目・装飾付き','left eye, decorated')],true),
     F('包帯','bandages',[S('手','on hand'),S('腕','on arm'),S('首','around neck'),S('顔の一部','on part of face')]),
     F('手袋','gloves',[S('指なし','fingerless'),S('短い','short'),S('ロング','long'),S('レース','lace')],true),
     F('眼鏡','glasses',[S('丸眼鏡','round'),S('四角','square'),S('細いフレーム','thin frame'),S('半縁','half-rim')],true),
     F('マスク','face mask',[S('布','cloth'),S('白','white'),S('黒','black'),S('装飾付き','decorated')]),
     F('ネイル','painted nails',[S('単色','solid color'),S('グラデーション','gradient'),S('フレンチ','french'),S('宝石付き','gem-decorated')]),
     F('肩掛けマント','cape',[S('ショート','short'),S('ロング','long'),S('片肩','one shoulder')],true),
     F('ガーター','garter',[S('革','leather'),S('リボン','ribbon'),S('レース','lace')],true),
     F('アームカバー','arm covers',[S('ニット','knit'),S('レース','lace'),S('半透明','translucent')],true),
     F('レッグカバー','leg covers',[S('ニット','knit'),S('ファー','fur'),S('編み上げ','lace-up')],true)],
    [F('金継ぎ風のひび割れ','kintsugi-like cracks',[S('金','gold'),S('銀','silver'),S('銅','copper')]),
     F('金属質の皮膚','metallic skin',[S('金','gold'),S('銀','silver'),S('黒鉄','black iron')]),
     F('ガラスのような皮膚','glass-like skin',[S('透明','transparent'),S('乳白色','milky white'),S('色付き','tinted')]),
     F('星屑のような肌模様','stardust skin pattern',[S('金','gold'),S('銀','silver'),S('青白い光','pale blue light')]),
     F('花びら状の身体装飾','petal body decoration',[S('薔薇','rose'),S('蓮','lotus'),S('百合','lily'),S('桜','cherry blossom')]),
     F('墨が滲んだような模様','ink-like pattern',[S('黒','black'),S('藍','indigo'),S('紫','purple')]),
     F('ホログラム状の装飾','holographic decoration',[S('水色','light blue'),S('紫','purple'),S('虹色','rainbow')]),
     F('宝石が埋め込まれた身体','embedded gem',[S('目元','near eye'),S('額','on forehead'),S('鎖骨','on collarbone'),S('手の甲','on back of hand')]),
     F('刺繍のような身体模様','embroidery-like body pattern',[S('花','flower'),S('蔦','ivy'),S('幾何学模様','geometric'),S('星','star')])]
  ];
  var FEATURE_COLORS=[E('黒','black'),E('白','white'),E('灰','gray'),E('銀','silver'),E('金','gold'),E('赤','red'),E('ピンク','pink'),E('オレンジ','orange'),E('黄','yellow'),E('緑','green'),E('水色','light blue'),E('青','blue'),E('紫','purple'),E('茶','brown')];
  var FEATURES=[].concat.apply([],FEATURE_GROUPS);
  function HS(ja,en,subs,color){return {ja:ja,en:en,subs:subs||[],color:!!color};}
  var HAIR_SPECIAL_GROUPS=[
    [HS('メッシュ','streaks',[S('前髪','in bangs'),S('顔周り','around face'),S('全体の一部','in part of hair')],true),
     HS('インナーカラー','underlayer hair',[],true),
     HS('ツートンカラー','split-colored hair',[S('上下','top and bottom'),S('左右','left and right'),S('前髪と後ろ髪','bangs and back hair')],true),
     HS('グラデーション','gradient hair',[],true)],
    [HS('発光する髪','glowing hair',[S('全体','all over'),S('毛先','glowing hair tips'),S('一部の毛束','glowing strands'),S('髪の縁','glowing hair edges')]),
     HS('ガラスのような髪','glass-like hair',[S('透明ガラス','transparent glass'),S('乳白ガラス','milky glass'),S('色付きガラス','tinted glass')]),
     HS('結晶化した髪','crystalline hair',[S('毛先','crystalline hair tips'),S('一部の毛束','crystalline strands'),S('髪の一部','partially crystallized'),S('小さな結晶','small crystals'),S('大きな結晶','large crystals'),S('複数の結晶','multiple crystals')]),
     HS('金属光沢のある髪','metallic sheen hair',[S('金属的な光沢','metallic shine'),S('鏡面のような光沢','mirror-like shine'),S('淡い金属光沢','soft metallic shine')]),
     HS('羽毛のような髪','feather-like hair',[S('毛先が羽毛状','feathered tips'),S('一部が羽根状','partially feathered'),S('全体が羽毛状','fully feathered'),S('顔周りが羽根状','feathered around face'),S('後ろ髪が羽根状','feathered back hair')])],
    [HS('炎のように揺らぐ髪','flame-like flowing hair',[S('毛先のみ','flame-like tips'),S('一部の毛束','flame-like strands'),S('全体','fully flame-like')]),
     HS('水のように流れる髪','water-like flowing hair',[S('毛先のみ','water-like tips'),S('一部の毛束','water-like strands'),S('全体','fully water-like')]),
     HS('煙のように漂う髪','smoke-like drifting hair',[S('毛先のみ','smoke-like tips'),S('一部の毛束','smoke-like strands'),S('全体','fully smoke-like'),S('毛先がほどける','tips dissolving like smoke'),S('外側がほどける','outer layer dissolving like smoke')]),
     HS('糸のようにほどける髪','thread-like unraveling hair',[S('毛先','thread-like tips'),S('一部の毛束','thread-like strands'),S('細い糸が混ざる','fine threads mixed in')])],
    [HS('浮遊する髪','floating hair',[S('毛先が浮く','floating tips'),S('一部の毛束が浮く','floating strands'),S('全体が浮く','fully floating')]),
     HS('一部が輪を描く髪','hair forming loops',[S('一房','one lock'),S('左右一房ずつ','one lock on each side'),S('複数の毛束','multiple locks')])]
  ];
  var HAIR_SPECIAL=[].concat.apply([],HAIR_SPECIAL_GROUPS);
  function makeHairSpecial(s,subJa,colJa){
    var sub=subJa?s.subs.filter(function(x){return x[0]===subJa;})[0]:(s.subs.length?pick(s.subs):null);
    var extra='';
    if(s.ja==='メッシュ') extra=pick(['細い毛束','太い毛束','複数の細い毛束']);
    var col=null;
    if(s.color){
      var hairCols=POOLS['髪色'].map(function(x){return {ja:x.ja,en:x.en.replace(/ hair$/,'')};});
      col=colJa?hairCols.filter(function(x){return x.ja===colJa;})[0]:pickExcept(hairCols,[state['髪色']?state['髪色'].ja:'']);
    }
    var jaParts=[s.ja];
    if(sub) jaParts.push(sub[0]);
    if(extra) jaParts.push(extra);
    if(col) jaParts.push(col.ja);
    var en=(col?col.en+' ':'')+s.en+(sub&&s.color?' '+sub[1]:'');
    if(sub&&!s.color) en=sub[1].indexOf('hair')>=0||sub[1].indexOf('tips')>=0||sub[1].indexOf('strands')>=0?sub[1]+', '+s.en:s.en+', '+sub[1];
    return {ja:jaParts.join('・'),en:en,base:s.ja,colorJa:col?col.ja:null,subInfo:{kind:'hairSpecial',entry:s,subJa:sub?sub[0]:null,colorJa:col?col.ja:null}};
  }
  function ES(ja,en,subs,color){return {ja:ja,en:en,subs:subs||[],color:!!color};}
  var EYE_SPECIAL_GROUPS=[
    [ES('オッドアイ','heterochromia',[],true),
     ES('グラデーションの虹彩','gradient iris',[S('中心から外側','center to edge'),S('上から下','top to bottom')],true),
     ES('波打つ虹彩','wavy iris'),
     ES('特殊な白目の色','colored sclera',[S('黒','black'),S('灰','gray'),S('赤','red'),S('紫','purple'),S('青','blue')]),
     ES('左右で白目の色が異なる','different sclera colors'),
     ES('発光する瞳','glowing eyes',[S('瞳孔','glowing pupils'),S('虹彩','glowing iris'),S('虹彩の縁','glowing iris edges'),S('虹色','rainbow glowing eyes')])],
    [ES('特殊な瞳孔','unusual pupils',[S('縦長','vertical slit pupils'),S('横長','horizontal pupils'),S('星形','star-shaped pupils'),S('ハート形','heart-shaped pupils'),S('菱形','diamond-shaped pupils'),S('十字形','cross-shaped pupils'),S('花形','flower-shaped pupils'),S('リング形','ring-shaped pupils'),S('三日月形','crescent-shaped pupils')])],
    [ES('二重虹彩','double iris',[],true),
     ES('同心円状の虹彩','concentric circle iris'),
     ES('特殊な虹彩模様','patterned iris',[S('星屑','stardust iris pattern'),S('花模様','flower iris pattern'),S('時計盤','clock face iris pattern'),S('歯車模様','gear iris pattern'),S('ひび割れ','cracked iris'),S('結晶','crystalline iris'),S('波紋','ripple iris pattern'),S('渦巻き模様','spiral iris pattern')])],
    [ES('ガラスのような瞳','glass-like eyes'),
     ES('宝石のような瞳','gem-like eyes'),
     ES('液体のように揺らぐ瞳','liquid-like eyes'),
     ES('霧がかった瞳','misty eyes'),
     ES('ハイライトなし','no eye highlights'),
     ES('特殊なハイライト','special eye highlights',[S('星形','star-shaped eye highlights'),S('ハート形','heart-shaped eye highlights')]),
     ES('大きな黒目','large irises'),
     ES('三白眼','sanpaku eyes'),
     ES('黒目なし','no irises',[S('白目だけ','white sclera only'),S('黒い白目だけ','black sclera only'),S('赤い白目だけ','red sclera only'),S('紫の白目だけ','purple sclera only'),S('青い白目だけ','blue sclera only'),S('灰色の白目だけ','gray sclera only')])]
  ];
  var EYE_SPECIAL=[].concat.apply([],EYE_SPECIAL_GROUPS);
  function makeEyeSpecial(s,subJa,colJa){
    var sub=subJa?s.subs.filter(function(x){return x[0]===subJa;})[0]:(s.subs.length?pick(s.subs):null);
    var col=null;
    if(s.color){
      var eyeCols=POOLS['目の色'].map(function(x){return {ja:x.ja,en:x.en.replace(/ eyes$/,'')};});
      col=colJa?eyeCols.filter(function(x){return x.ja===colJa;})[0]:pickExcept(eyeCols,[state['目の色']?state['目の色'].ja:'']);
    }
    var jaParts=[s.ja];
    if(sub) jaParts.push(sub[0]);
    if(col) jaParts.push(col.ja);
    var en=s.en;
    if(s.ja==='オッドアイ'&&col) en='heterochromia, one '+col.en+' eye';
    else if(col) en=col.en+' '+s.en;
    if(sub&&s.ja!=='オッドアイ') en=sub[1]+', '+en;
    return {ja:jaParts.join('・'),en:en,base:s.ja,colorJa:col?col.ja:null,subInfo:{kind:'eyeSpecial',entry:s,subJa:sub?sub[0]:null,colorJa:col?col.ja:null}};
  }
  var COLORS=[E('白','white'),E('黒','black'),E('ピンク','pink'),E('赤','red'),E('青','blue'),E('水色','light blue'),E('紫','purple'),E('金','gold'),E('銀','silver'),E('緑','green')];
  // 獣人: [基本種, 英語trait, [派生...]]
  var BEASTS=[
    ['猫','cat ears, cat tail',['白猫','黒猫','三毛猫','茶トラ']],['山猫','wild cat ears, wild cat tail',['サーバル','カラカル','オオヤマネコ','マヌルネコ']],
    ['虎','tiger ears, tiger tail, striped pattern',['白虎','黄虎','黒虎']],['獅子','lion ears, lion tail',['金獅子','白獅子']],
    ['豹','leopard ears, leopard tail, spotted pattern',['黒豹','雪豹','ジャガー','チーター']],
    ['犬','dog ears, dog tail',['柴犬','ドーベルマン','ハスキー','コーギー']],['狼','wolf ears, wolf tail',['白狼','灰狼','黒狼']],
    ['狐','fox ears, fox tail',['白狐','赤狐','黒狐','フェネック']],['兎','rabbit ears, rabbit tail',['白兎','黒兎','垂れ耳兎']],
    ['鼠','mouse ears, mouse tail',['ハツカネズミ','ドブネズミ','ハムスター']],['熊','bear ears, bear tail',['ヒグマ','白熊','パンダ']],
    ['鹿','deer ears, antlers, deer tail',['日本鹿','白鹿','トナカイ']],['羊','sheep ears, curved horns, fluffy wool',['白羊','黒羊']],
    ['山羊','goat ears, goat horns',['白山羊','黒山羊']],['馬','horse ears, horse tail',['白馬','黒馬','栗毛馬']],
    ['イタチ','weasel ears, weasel tail',['オコジョ','フェレット']],['リス','squirrel ears, fluffy squirrel tail',['シマリス','モモンガ','ムササビ']],
    ['コウモリ','large bat ears, membranous bat wings',['コウモリ','オオコウモリ']],['レッサーパンダ','red panda ears, striped red panda tail',[]],
    ['カワウソ','otter ears, otter tail',['カワウソ','ラッコ']],['ハリネズミ','hedgehog spines',[]],['アルマジロ','armadillo armor pattern on back and arms',[]],
    ['ラクダ','camel ears, camel tail',['ラクダ','アルパカ']],['ロバ','donkey ears, donkey tail',[]],['キリン','giraffe ossicones, spotted pattern',[]],
    ['シマウマ','zebra ears, zebra stripes',[]],['カンガルー','kangaroo ears, kangaroo tail',[]],['コアラ','koala ears',[]],
    ['アライグマ','raccoon ears, striped raccoon tail',[]],['猪','boar ears, boar tusks',[]],['ハイエナ','hyena ears, hyena tail',[]],
    ['キツネザル','lemur ears, striped lemur tail',[]],['モグラ','mole claws',[]],['ビーバー','beaver ears, flat beaver tail',[]],
    ['カラス','crow wings, black feathers',['黒カラス','白カラス']],['フクロウ','owl wings, feathered ears',['シロフクロウ','ミミズク']],
    ['猛禽類','raptor wings, sharp talons',['鷹','鷲']],['白鳥','swan wings',['白鳥','黒鳥']],['孔雀','peacock tail feathers',['青孔雀','白孔雀']],
    ['インコ','parrot wings, colorful feathers',['セキセイインコ','コンゴウインコ']],['ツバメ','swallow wings, forked tail',[]],
    ['ペンギン','penguin flippers',[]],['鶴','crane wings',[]],['ハチドリ','hummingbird wings',[]],['キジ','pheasant tail feathers',[]],
    ['カナリア','canary wings, yellow feathers',[]],['ニワトリ','chicken comb, chicken tail feathers',[]],['オオハシ','toucan beak accessory, colorful feathers',[]],
    ['フラミンゴ','flamingo wings, pink feathers',[]],
    ['蛇','snake scales, forked tongue',['コブラ','ニシキヘビ','白蛇']],['トカゲ','lizard tail, lizard scales',['ヤモリ','イグアナ','コモドドラゴン']],
    ['カメレオン','chameleon tail, color-changing skin',[]],['亀','turtle shell',['陸亀','海亀']],['ワニ','crocodile tail, crocodile scales',[]],
    ['蛙','frog eyes accessory, webbed fingers',['アマガエル','ヒキガエル']],['サンショウウオ','axolotl gills, salamander tail',['ウーパールーパー','イモリ']],
    ['サメ','shark fins, shark tail, sharp teeth',['ホオジロザメ','ジンベエザメ']],['クジラ','whale tail, whale fins',['シロナガスクジラ','シャチ']],
    ['イルカ','dolphin fins, dolphin tail',[]],['アザラシ','seal flippers',[]],['セイウチ','walrus tusks',[]],
    ['クラゲ','jellyfish tentacles, translucent jellyfish umbrella',[]],['タコ','octopus tentacles',[]],['イカ','squid tentacles, squid fins',[]],
    ['金魚','goldfish fins, flowing goldfish tail',['琉金','出目金']],['エイ','manta ray fins',['マンタ','エイ']],
    ['エビ','shrimp antennae, shrimp tail',[]],['カニ','crab claws, crab shell pattern',[]],['タツノオトシゴ','seahorse tail, seahorse fins',[]],
    ['ウミウシ','sea slug cerata, colorful patterns',[]],['ウナギ','eel tail, eel fins',[]],
    ['蝶','butterfly wings, antennae',['アゲハチョウ','モルフォチョウ','モンシロチョウ']],['蜂','bee wings, bee stinger tail, striped pattern',['ミツバチ','スズメバチ']],
    ['トンボ','dragonfly wings',[]],['テントウムシ','ladybug shell pattern',['赤いテントウムシ','黄色いテントウムシ','黒いテントウムシ']],['ホタル','glowing firefly abdomen, insect wings',[]],
    ['サソリ','scorpion tail, armored shell pattern',[]]
  ];
  function R(ja,en,subs){return {ja:ja,en:en,subs:subs||[]};}
  var RACE_GROUPS=[
    {label:'人間',weight:20,races:[R('人間','human')]},
    {label:'亜人',weight:25,races:[
      R('エルフ','elf',[S('短い尖り耳','short pointed ears'),S('長い尖り耳','long pointed ears'),S('横に伸びる耳','sideways pointed ears')]),
      R('ダークエルフ','dark elf',[S('短い尖り耳','short pointed ears'),S('長い尖り耳','long pointed ears')]),
      R('ドワーフ','dwarf'),
      R('獣人','beastfolk'),
      R('竜人','dragon humanoid',[S('竜の角と尾','dragon horns and tail'),S('鱗と翼','dragon scales and wings'),S('角と鱗','dragon horns and scales')])]},
    {label:'魔族',weight:10,races:[
      R('悪魔','demon',[S('角と翼と尾','demon horns, wings and tail'),S('角と尾','demon horns and tail'),S('翼と尾','demon wings and tail')]),
      R('インプ','imp',[S('小さな角と尾','small horns and tail'),S('尖り耳と尾','pointed ears and tail')]),
      R('夢魔','succubus/incubus',[S('小さな翼と角','small wings and horns'),S('ハート型の尾','heart-shaped tail tip')]),
      R('吸血鬼','vampire, vampire fangs')]},
    {label:'魔物',weight:8,races:[
      R('スライム','slime humanoid',[S('半透明の身体','translucent body'),S('液状化する腕','liquid arm'),S('液状化する髪','liquid hair')]),
      R('ミミック','mimic humanoid',[S('宝箱の擬態','treasure chest mimic'),S('宝石の擬態','gem mimic'),S('器物の擬態','object mimic')]),
      R('植物生命体','plant humanoid',[S('花と蔦','flowers and ivy'),S('葉と樹皮','leaves and bark'),S('マンドラゴラ風','mandrake-like, leaves and roots')]),
      R('結晶生命体','crystal humanoid',[S('結晶化した腕','crystallized arm'),S('結晶の髪','crystal hair'),S('結晶の装飾','crystal ornaments')])]},
    {label:'上位存在',weight:12,races:[
      R('神','god'),
      R('天使','angel',[S('白い翼と光輪','white angel wings and halo'),S('複数の翼','multiple angel wings'),S('金色の翼','golden angel wings')]),
      R('堕天使','fallen angel',[S('黒い翼','black angel wings'),S('傷ついた翼','damaged angel wings'),S('片翼','single angel wing')]),
      R('精霊','spirit',[S('火の精霊','fire spirit'),S('水の精霊','water spirit'),S('風の精霊','wind spirit'),S('土の精霊','earth spirit'),S('光の精霊','light spirit'),S('闇の精霊','darkness spirit'),S('雷の精霊','lightning spirit'),S('氷の精霊','ice spirit'),S('植物の精霊','plant spirit'),S('霧の精霊','mist spirit'),S('星の精霊','star spirit')]),
      R('妖精','fairy',[S('花の妖精','flower fairy, fairy wings'),S('森の妖精','forest fairy, fairy wings'),S('水の妖精','water fairy, fairy wings'),S('光の妖精','light fairy, fairy wings'),S('星の妖精','star fairy, fairy wings'),S('夜の妖精','night fairy, fairy wings'),S('氷の妖精','ice fairy, fairy wings')]),
      R('聖獣・神獣','sacred beast humanoid',[S('ユニコーン','unicorn humanoid, unicorn horn'),S('ペガサス','pegasus humanoid, feathered wings'),S('麒麟','kirin humanoid'),S('鳳凰','phoenix humanoid, phoenix feathers'),S('玄武','genbu humanoid'),S('青龍','seiryu humanoid, dragon features'),S('朱雀','suzaku humanoid, vermilion feathers'),S('九色鹿','nine-colored deer humanoid'),S('グリフォン','griffin humanoid'),S('スフィンクス','sphinx humanoid'),S('ケルベロス','cerberus humanoid'),S('キメラ','chimera humanoid')])]},
    {label:'怪異',weight:10,races:[
      R('鬼','oni',[S('1本角','single oni horn'),S('2本角','pair of oni horns')]),
      R('妖狐','youko',[S('狐耳と複数の尾','fox ears and multiple fox tails'),S('九尾','fox ears and nine tails')]),
      R('猫又','nekomata',[S('猫耳と二尾','cat ears and two tails')]),
      R('天狗','tengu',[S('烏天狗','karasu tengu, crow wings'),S('天狗面のモチーフ','tengu mask motif, feathered wings')]),
      R('雪女・雪男','yuki-onna/yuki-otoko, snow spirit'),
      R('河童','kappa humanoid'),
      R('付喪神','tsukumogami'),
      R('キョンシー','jiangshi')]},
    {label:'不死・霊体',weight:7,races:[
      R('幽霊','ghost',[S('半透明の身体','translucent body'),S('霧状の下半身','mist-like lower body')]),
      R('リッチ','lich',[S('骨の露出','exposed bones'),S('装飾の多い骨格','ornate skeletal features')]),
      R('ゾンビ','zombie',[S('縫合跡','stitched scars'),S('青白い肌','pale gray skin')]),
      R('スケルトン','skeleton humanoid',[S('骨格の露出','exposed skeleton'),S('装飾付きの骨','decorated bones')]),
      R('デュラハン','dullahan, headless horseman')]},
    {label:'人工生命体',weight:8,races:[
      R('アンドロイド','android',[S('機械部品の露出','exposed mechanical parts'),S('人工皮膚','artificial skin')]),
      R('ホムンクルス','homunculus',[S('身体模様','body markings'),S('素材感のある肌','artificial-looking skin')]),
      R('人形','living doll',[S('陶器','porcelain doll'),S('布','cloth doll'),S('木','wooden doll'),S('球体関節','ball-jointed doll')]),
      R('ゴーレム','golem humanoid',[S('石','stone golem'),S('土','clay golem'),S('金属','metal golem')]),
      R('サイボーグ','cyborg',[S('機械化した腕','mechanical arm'),S('機械化した脚','mechanical leg'),S('機械化した目','mechanical eye')])]}
  ];
  var RACES=[].concat.apply([],RACE_GROUPS.map(function(g){return g.races;}));
  function makeRace(r,subJa){
    if(r.ja==='獣人'){
      var b=pick(BEASTS);
      var name=b[2].length?pick(b[2]):b[0];
      var trait=b[1];
      if(name==='赤いテントウムシ') trait='red ladybug shell pattern';
      if(name==='黄色いテントウムシ') trait='yellow ladybug shell pattern';
      if(name==='黒いテントウムシ') trait='black ladybug shell pattern';
      return {ja:'獣人（'+name+'）',en:'beastfolk, '+trait,race:'獣人',subInfo:{kind:'beast',subJa:name,colorJa:null}};
    }
    if(r.ja==='神'){
      var attr=pick(GOD_ATTR),cul=pick(GOD_CULTURE);
      return {ja:'神（'+cul.ja+'・'+attr.ja+'の神）',en:attr.en+', '+cul.en,race:'神',subInfo:{kind:'god',subJa:attr.ja,colorJa:cul.ja}};
    }
    var sub=subJa?r.subs.filter(function(x){return x[0]===subJa;})[0]:(r.subs.length?pick(r.subs):null);
    return {ja:sub?r.ja+'（'+sub[0]+'）':r.ja,en:sub?r.en+', '+sub[1]:r.en,race:r.ja,subInfo:r.subs.length?{kind:'race',entry:r,subJa:sub?sub[0]:null,colorJa:null}:null};
  }
  var GOD_ATTR=[E('愛','god of love'),E('太陽','sun god'),E('月','moon god'),E('星','star god'),E('海','sea god'),E('大地','earth god'),E('風','wind god'),E('雷','thunder god'),E('炎','fire god'),E('氷','ice god'),E('戦','war god'),E('死','god of death'),E('冥界','god of the underworld'),E('創造','god of creation'),E('破壊','god of destruction'),E('豊穣','god of fertility'),E('知恵','god of wisdom'),E('運命','god of fate'),E('時間','god of time'),E('夢','god of dreams'),E('美','god of beauty'),E('生命','god of life'),E('魔法','god of magic'),E('闇','god of darkness'),E('光','god of light')];
  var GOD_CULTURE=[E('日本風','Japanese mythology inspired'),E('中国風','Chinese mythology inspired'),E('エジプト風','Egyptian mythology inspired'),E('ギリシャ風','Greek mythology inspired'),E('ローマ風','Roman mythology inspired'),E('北欧風','Norse mythology inspired'),E('インド風','Indian mythology inspired'),E('メソポタミア風','Mesopotamian mythology inspired'),E('ケルト風','Celtic mythology inspired'),E('マヤ風','Maya mythology inspired'),E('アステカ風','Aztec mythology inspired'),E('スラヴ風','Slavic mythology inspired'),E('ポリネシア風','Polynesian mythology inspired'),E('クトゥルフ神話風','Cthulhu mythos inspired')];
  var HAIR_GROUPS=[
    [E('ベリーショート','very short hair'),E('ショート','short hair'),E('ショートボブ','short bob'),E('ショートウルフ','short wolf cut'),E('マッシュ','mushroom cut'),E('ピクシーカット','pixie cut'),E('ショートレイヤー','short layered hair')],
    [E('ミディアム','medium hair'),E('ボブ','bob cut'),E('ミディアムウルフ','medium wolf cut'),E('外ハネミディアム','medium hair with outward flicks'),E('レイヤーミディアム','medium layered hair'),E('ロブ','lob haircut'),E('姫カットミディアム','medium hime cut')],
    [E('セミロング','semi-long hair'),E('ロング','long hair'),E('スーパーロング','very long hair'),E('ロングウルフ','long wolf cut'),E('ウェーブロング','long wavy hair'),E('ストレートロング','long straight hair'),E('レイヤーロング','long layered hair'),E('姫カットロング','long hime cut')],
    [E('ポニーテール','ponytail'),E('ツインテール','twintails'),E('ハーフアップ','half updo'),E('お団子','hair bun'),E('ツインお団子','double buns'),E('サイドポニー','side ponytail'),E('ローポニー','low ponytail'),E('ハーフツイン','half twintails'),E('編み込み','braided hair'),E('三つ編み','braid'),E('片側三つ編み','side braid'),E('三つ編みお団子','braided bun'),E('編み込みハーフアップ','braided half updo')]
  ];
  var HAIR_LENGTHS=[E('ミディアム','medium hair'),E('セミロング','semi-long hair'),E('ロング','long hair'),E('スーパーロング','very long hair')];
  var HAIR_LENGTHS_ALL=[E('ベリーショート','very short hair'),E('ショート','short hair')].concat(HAIR_LENGTHS);
  var HAIR_TEXTURE=[E('ストレート','straight hair'),E('ふんわり','fluffy hair'),E('ゆるいウェーブ','soft wavy hair'),E('巻き髪','curly hair'),E('くせ毛','wavy messy hair'),E('さらさら','silky hair')];
  var BANGS=[E('ぱっつん','blunt bangs'),E('センター分け','center part'),E('斜め分け','side part'),E('シースルー','see-through bangs'),E('かき上げ','swept-up bangs'),E('左目を覆う','bangs covering left eye'),E('右目を覆う','bangs covering right eye'),E('アシンメトリー','asymmetrical bangs'),E('両目を覆う','bangs covering both eyes'),E('オールバック','slicked back hair'),E('ポンパドール','pompadour'),E('前髪なし','no bangs')];
  function makeHairstyle(gi,base){
    var partsJa=[],partsEn=[];
    if(gi===3){ var len=pick(HAIR_LENGTHS); partsJa.push(len.ja); partsEn.push(len.en); }
    if(gi===4){ var len2=pick(HAIR_LENGTHS_ALL); partsJa.push(len2.ja); partsEn.push(len2.en); }
    partsJa.push(base.ja); partsEn.push(base.en);
    var texPool=HAIR_TEXTURE;
    if(base.ja==='ストレートロング') texPool=HAIR_TEXTURE.filter(function(x){return ['ストレート','ふんわり','さらさら'].indexOf(x.ja)>=0;});
    if(base.ja==='ウェーブロング') texPool=HAIR_TEXTURE.filter(function(x){return ['ふんわり','ゆるいウェーブ','巻き髪','くせ毛'].indexOf(x.ja)>=0;});
    var tex=pick(texPool); partsJa.push(tex.ja); partsEn.push(tex.en);
    var bangsPool=BANGS;
    if(state['髪の特殊要素']&&/^(メッシュ|ツートンカラー)・前髪/.test(state['髪の特殊要素'].ja)){
      bangsPool=BANGS.filter(function(x){return ['前髪なし','オールバック','ポンパドール'].indexOf(x.ja)<0;});
    }
    var b=null; if(gi!==4){ b=pick(bangsPool); partsJa.push(b.ja); partsEn.push(b.en); }
    var dispJa=b?[b.ja].concat(partsJa.slice(0,partsJa.length-1)):partsJa; var dispEn=b?[b.en].concat(partsEn.slice(0,partsEn.length-1)):partsEn; return {ja:dispJa.join('・'),en:dispEn.join(', '),base:base.ja,texture:tex.ja,bangs:b?b.ja:null,partsJa:partsJa,partsEn:partsEn,texIndex:partsJa.length-(gi!==4?2:1),bangsIndex:gi!==4?partsJa.length-1:-1};
  }
  function drawHairstyle(){
    var gi=Math.floor(Math.random()*HAIR_GROUPS.length);
    return makeHairstyle(gi,pick(HAIR_GROUPS[gi]));
  }
  var ORDER=['世界観','系統','雰囲気','モチーフ','性別','種族','年齢','体格','肌色','髪色','髪型','髪の特殊要素','目の色','目の特殊要素','服装','特徴①','特徴②'];
  var state={},locked={};
  function pick(a){return a[Math.floor(Math.random()*a.length)];}
  function pickExcept(a,excludeJa){var c=a.filter(function(x){return excludeJa.indexOf(x.ja)<0;});return pick(c.length?c:a);}
  var SPECIAL_SKIN_RACES=['獣人','ダークエルフ','竜人','鬼','幽霊','悪魔','精霊','神','スライム','結晶生命体','ゾンビ','リッチ'];
  function drawRace(){
    var skinLockedSpecial=locked['肌色']&&state['肌色']&&state['肌色'].special;
    var fangLocked=['特徴①','特徴②'].some(function(k){return locked[k]&&state[k]&&(state[k].base||state[k].ja)==='八重歯';});
    var groups=RACE_GROUPS.map(function(g){
      return {weight:g.weight,races:g.races.filter(function(r){
        if(skinLockedSpecial&&SPECIAL_SKIN_RACES.indexOf(r.ja)<0) return false;
        if(fangLocked&&r.ja==='吸血鬼') return false;
        return true;
      })};
    }).filter(function(g){return g.races.length;});
    var total=groups.reduce(function(n,g){return n+g.weight;},0);
    var rollN=Math.random()*total,chosen=groups[0];
    for(var i=0;i<groups.length;i++){ rollN-=groups[i].weight; if(rollN<0){chosen=groups[i];break;} }
    return makeRace(pick(chosen.races));
  }
  function drawSkin(){
    var race=state['種族']?state['種族'].race:'';
    var specialOk=SPECIAL_SKIN_RACES.indexOf(race)>=0;
    if(specialOk&&Math.random()<0.2){ var s=pick(SKIN_SPECIAL); return {ja:s.ja,en:s.en,special:true}; }
    var n=pick(SKIN_NORMAL); return {ja:n.ja,en:n.en,special:false};
  }
  function drawHairSpecial(){
    if(Math.random()>=0.25) return {ja:'なし',en:''};
    return makeHairSpecial(pick(pick(HAIR_SPECIAL_GROUPS)));
  }
  function drawEyeSpecial(){
    if(Math.random()>=0.15) return {ja:'なし',en:''};
    var groups=EYE_SPECIAL_GROUPS.map(function(g){
      return g.filter(function(s){ return !(s.ja==='黒目なし'&&locked['目の色']); });
    }).filter(function(g){return g.length;});
    var result=makeEyeSpecial(pick(pick(groups)));
    if(result.base==='黒目なし'){
      state['目の色']={ja:'なし',en:''};
      locked['目の色']=false;
    }
    return result;
  }
  function makeFeature(f,subJa,colJa){
    var sub=subJa?f.subs.filter(function(x){return x[0]===subJa;})[0]:(f.subs.length?pick(f.subs):null);
    var col=colJa?FEATURE_COLORS.filter(function(x){return x.ja===colJa;})[0]:(f.color?pick(FEATURE_COLORS):null);
    var ja=(col?col.ja+'の':'')+(sub?sub[0]+'の':'')+f.ja;
    if(f.ja==='リボン'&&sub) ja=(col?col.ja+'の':'')+sub[0];
    var en=[col?col.en:'',sub?sub[1]:'',f.en].filter(Boolean).join(' ');
    return {ja:ja,en:en,base:f.ja,subInfo:{kind:'feature',entry:f,subJa:sub?sub[0]:null,colorJa:col?col.ja:null}};
  }
  function drawFeature(otherBase){
    var raceEn=state['種族']?state['種族'].en:'';
    function excluded(f){
      if(f.ja===otherBase) return true;
      if(f.ja==='角'&&/horns/.test(raceEn)) return true;
      if(f.ja==='翼'&&/wings/.test(raceEn)) return true;
      if(f.ja==='尻尾'&&/tail/.test(raceEn)) return true;
      if(f.ja==='獣耳'&&/ears/.test(raceEn)) return true;
      if(f.ja==='八重歯'&&/fangs/.test(raceEn)) return true;
      return false;
    }
    var groups=FEATURE_GROUPS.map(function(g){return g.filter(function(f){return !excluded(f);});})
      .filter(function(g){return g.length;});
    return makeFeature(pick(pick(groups)));
  }

  // グループ抽選: 先にグループを均等に引き、その中から候補を引く
  var GROUP_SIZES={
    '世界観':[10,9,13,9,11],
    '系統':[8,10,10,9,9,8],
    'モチーフ':[21,8,15,15,15,12],
    '服装':[10,9,10,8,8,9]
  };
  function drawGrouped(key){
    var pool=POOLS[key],sizes=GROUP_SIZES[key];
    if(!sizes) return pick(pool);
    var gi=Math.floor(Math.random()*sizes.length),start=0;
    for(var i=0;i<gi;i++) start+=sizes[i];
    return pool[start+Math.floor(Math.random()*sizes[gi])];
  }
  function draw(key){
    if(key==='目の色'&&locked['目の特殊要素']&&state['目の特殊要素']&&state['目の特殊要素'].base==='黒目なし') return {ja:'なし',en:''};
    if(key==='髪型') return drawHairstyle();
    if(key==='種族') return drawRace();
    if(key==='肌色') return drawSkin();
    if(key==='髪の特殊要素') return drawHairSpecial();
    if(key==='目の特殊要素') return drawEyeSpecial();
    if(key==='特徴①') return drawFeature(state['特徴②']?(state['特徴②'].base||state['特徴②'].ja):'');
    if(key==='特徴②') return drawFeature(state['特徴①']?(state['特徴①'].base||state['特徴①'].ja):'');
    // 特殊要素をロックしたまま色だけ引き直しても、色が被らないようにする
    if(key==='髪色'&&locked['髪の特殊要素']&&state['髪の特殊要素']&&state['髪の特殊要素'].colorJa){
      return pickExcept(POOLS[key],[state['髪の特殊要素'].colorJa]);
    }
    if(key==='目の色'&&locked['目の特殊要素']&&state['目の特殊要素']&&state['目の特殊要素'].colorJa){
      return pickExcept(POOLS[key],[state['目の特殊要素'].colorJa]);
    }
    return drawGrouped(key);
  }
  function roll(){
    ORDER.forEach(function(k){ if(!locked[k]) state[k]=draw(k); });
    render();
  }
  function promptText(exclude){
    var seen={},tags=[];
    ORDER.forEach(function(k){
      if(k===exclude) return;
      var v=state[k]; if(!v||!v.en) return;
      v.en.split(',').forEach(function(t){ t=t.trim(); if(t&&!seen[t]){seen[t]=1;tags.push(t);} });
    });
    return tags.join(', ');
  }

  function optionsFor(key){
    if(key==='髪型'){ var outH=[]; HAIR_GROUPS.forEach(function(g,gi){ g.forEach(function(h){ outH.push({ja:h.ja,en:h.en,base:h.ja,hair:{gi:gi,base:h}}); }); }); return outH; }
    if(POOLS[key]) return POOLS[key];
    if(key==='肌色') return SKIN_NORMAL.map(function(s){return {ja:s.ja,en:s.en,special:false};})
      .concat(SKIN_SPECIAL.map(function(s){return {ja:s.ja,en:s.en,special:true};}));
    if(key==='特徴①'||key==='特徴②') return [{ja:'なし',en:'',base:'なし'}].concat(FEATURES.map(function(f){return {ja:f.ja,en:f.en,base:f.ja,feature:f};}));
    if(key==='髪の特殊要素') return [{ja:'なし',en:''}].concat(HAIR_SPECIAL.map(function(s){return {ja:s.ja,en:s.en,base:s.ja,hairSpecial:s};}));
    if(key==='目の特殊要素') return [{ja:'なし',en:''}].concat(EYE_SPECIAL.map(function(s){return {ja:s.ja,en:s.en,base:s.ja,eyeSpecial:s};}));
    if(key==='種族'){
      var out3=[];
      RACE_GROUPS.forEach(function(g){ g.races.forEach(function(r){
        out3.push({ja:r.ja,en:r.en,race:r.ja,raceEntry:r});
      }); });
      return out3;
    }
    return [];
  }
  // 「選んで固定」で矛盾する組み合わせが残らないようにする。
  // 新しく選んだ項目を優先し、ぶつかる側だけ引き直してロックを外す。
  function reconcile(key){
    var race=state['種族']?state['種族'].race:'';
    if(key==='種族'){
      if(state['肌色']&&state['肌色'].special&&SPECIAL_SKIN_RACES.indexOf(race)<0){
        var n=pick(SKIN_NORMAL); state['肌色']={ja:n.ja,en:n.en,special:false}; locked['肌色']=false;
      }
      if(race==='吸血鬼'){
        ['特徴①','特徴②'].forEach(function(k){
          if(state[k]&&(state[k].base||state[k].ja)==='八重歯'){ state[k]=drawFeature(state[k==='特徴①'?'特徴②':'特徴①']?state[k==='特徴①'?'特徴②':'特徴①'].ja:''); locked[k]=false; }
        });
      }
    }
    if(key==='肌色'&&state['肌色'].special&&SPECIAL_SKIN_RACES.indexOf(race)<0){
      state['種族']=drawRace(); locked['種族']=false;
    }
    if((key==='特徴①'||key==='特徴②')){
      var other=key==='特徴①'?'特徴②':'特徴①';
      if(state[key].ja==='牙'&&race==='吸血鬼'){ state['種族']=drawRace(); locked['種族']=false; }
      if(state[other]&&state[other].ja===state[key].ja){ state[other]=drawFeature(state[key].ja); locked[other]=false; }
    }
    if(key==='髪色'&&state['髪の特殊要素']&&state['髪の特殊要素'].colorJa===state['髪色'].ja){
      var hs=state['髪の特殊要素'],hc=pickExcept(COLORS,[state['髪色'].ja]);
      var base=HAIR_SPECIAL.filter(function(s){return hs.ja.indexOf(s.ja)===0;})[0];
      if(base){ state['髪の特殊要素']={ja:base.ja+'（'+hc.ja+'）',en:hc.en+' '+base.en,colorJa:hc.ja}; locked['髪の特殊要素']=false; }
    }
    if(key==='髪の特殊要素'&&state['髪の特殊要素'].colorJa&&state['髪色']&&state['髪の特殊要素'].colorJa===state['髪色'].ja){
      state['髪色']=pickExcept(POOLS['髪色'],[state['髪の特殊要素'].colorJa]); locked['髪色']=false;
    }
    if(key==='目の色'&&state['目の特殊要素']&&state['目の特殊要素'].colorJa===state['目の色'].ja){
      var ec=pickExcept(COLORS,[state['目の色'].ja]);
      state['目の特殊要素']={ja:'オッドアイ（'+ec.ja+'）',en:'heterochromia, one '+ec.en+' eye',colorJa:ec.ja}; locked['目の特殊要素']=false;
    }
    if(key==='目の特殊要素'&&state['目の特殊要素'].colorJa&&state['目の色']&&state['目の特殊要素'].colorJa===state['目の色'].ja){
      state['目の色']=pickExcept(POOLS['目の色'],[state['目の特殊要素'].colorJa]); locked['目の色']=false;
    }
  }
  function render(){
    grid.innerHTML='';
    ORDER.forEach(function(k){
      var d=document.createElement('div');
      d.className='gacha-item'+(locked[k]?' locked':'');
      d.innerHTML='<div class="gacha-label">'+k+'</div><div class="gacha-value">'+(state[k]?state[k].ja:'？？？')+'</div>'+
        '<div class="gacha-controls"><select class="gacha-select" aria-label="'+k+'を選択"></select>'+
        '<button type="button" class="pill gacha-lock" aria-pressed="'+!!locked[k]+'">'+(locked[k]?'🔒 ロック中':'ロック')+'</button></div>';
      var sel=d.querySelector('.gacha-select');
      var opts=optionsFor(k);
      var placeholder=document.createElement('option');
      placeholder.value=''; placeholder.textContent='選んで固定'; placeholder.disabled=true; placeholder.selected=true;
      sel.appendChild(placeholder);
      var beastCount=BEASTS.reduce(function(n,b){return n+(b[2].length||1);},0);
      var groupLabels={
        '世界観':['現代・未来','時代・文明','ファンタジー','怪異・幻想','特殊な舞台'],
        '系統':['ダーク・クラシカル系','可愛い・甘め系','ストリート・カジュアル系','エレガント・モード系','和・中華・民族系','その他'],
        '雰囲気':['可愛い・柔らかい系','かっこいい・強い系','幻想的・美しい系','個性的・ダーク系','その他'],
        'モチーフ':['装飾・小物','お菓子・食べ物','動物','花・植物','天体・自然','幻想・怪奇'],
        '服装':['普段着・現代衣装','制服・仕事着','ドレス・華やかな衣装','和風・中華衣装','ファンタジー衣装','特殊な衣装'],
        '目の特殊要素':['なし','配色系','瞳孔系','虹彩・模様系','質感・幻想系'],
        '髪の特殊要素':['なし','配色系','質感系','自然現象・幻想系','特殊造形系'],
        '髪色':['モノトーン','茶系','金・黄色系','赤系','ピンク系','オレンジ系','緑系','青・水色系','紫系','特殊'],
        '目の色':['黒・灰系','茶系','金・黄系','赤系','ピンク系','オレンジ系','緑系','青系','紫系','特殊'],
        '種族':['人間','亜人','魔族','魔物','上位存在','怪異','不死・霊体','人工生命体'],
        '髪型':['ショート系','ミディアム系','ロング系','結び髪系'],
        '特徴①':['なし','顔・肌','身体的特徴','装飾品','頭・髪の装飾','身につけるもの','特殊な質感・模様'],
        '特徴②':['なし','顔・肌','身体的特徴','装飾品','頭・髪の装飾','身につけるもの','特殊な質感・模様']};
      var groupSizes={
        '世界観':GROUP_SIZES['世界観'],'系統':GROUP_SIZES['系統'],'雰囲気':[10,10,10,10,8],
        'モチーフ':GROUP_SIZES['モチーフ'],'服装':GROUP_SIZES['服装'],
        '目の特殊要素':[1,6,1,3,9],'髪の特殊要素':[1,4,5,4,2],'髪色':[9,9,8,6,8,4,9,10,8,1],'目の色':[5,7,4,5,5,3,8,9,7,1],
        '種族':[1,5,4,4,6,8,5,5],
        '髪型':HAIR_GROUPS.map(function(g){return g.length;}),
        '特徴①':[1].concat(FEATURE_GROUPS.map(function(g){return g.length;})),
        '特徴②':[1].concat(FEATURE_GROUPS.map(function(g){return g.length;}))};
      if(groupLabels[k]){
        var idx=0;
        groupLabels[k].forEach(function(label,gi){
          var og=document.createElement('optgroup'); og.label=label;
          for(var j=0;j<groupSizes[k][gi];j++){
            var o=opts[idx],op=document.createElement('option');
            op.value=idx; op.textContent=o.ja;
            if(state[k]&&(state[k].base||state[k].ja)===o.ja) op.selected=true;
            og.appendChild(op); idx++;
          }
          sel.appendChild(og);
        });
      } else {
        opts.forEach(function(o,i){
          var op=document.createElement('option');
          op.value=i; op.textContent=o.ja;
          if(state[k]&&o.ja===state[k].ja) op.selected=true;
          sel.appendChild(op);
        });
      }
      sel.addEventListener('change',function(){
        if(sel.value==='') return;
        var chosen=opts[Number(sel.value)]; state[k]=chosen.feature?makeFeature(chosen.feature):(chosen.hair?makeHairstyle(chosen.hair.gi,chosen.hair.base):(chosen.hairSpecial?makeHairSpecial(chosen.hairSpecial):(chosen.eyeSpecial?makeEyeSpecial(chosen.eyeSpecial):(chosen.raceEntry?makeRace(chosen.raceEntry):chosen))));
        locked[k]=true;
        reconcile(k);
        render();
      });
      if(k==='髪型'&&state[k]&&state[k].texture){
        var tsel=document.createElement('select');
        tsel.className='gacha-select'; tsel.setAttribute('aria-label','髪質を選択');
        HAIR_TEXTURE.forEach(function(tx){
          var op=document.createElement('option');
          op.value=tx.ja; op.textContent='髪質：'+tx.ja;
          if(tx.ja===state[k].texture) op.selected=true;
          tsel.appendChild(op);
        });
        tsel.addEventListener('change',function(){
          var tx=HAIR_TEXTURE.filter(function(x){return x.ja===tsel.value;})[0];
          var s=state[k];
          s.partsJa[s.texIndex]=tx.ja; s.partsEn[s.texIndex]=tx.en; s.texture=tx.ja;
          s.ja=(s.bangs?[s.partsJa[s.bangsIndex]].concat(s.partsJa.slice(0,s.bangsIndex)):s.partsJa).join('・'); s.en=(s.bangs?[s.partsEn[s.bangsIndex]].concat(s.partsEn.slice(0,s.bangsIndex)):s.partsEn).join(', ');
          locked[k]=true; render();
        });
        if(state[k].bangs){
          var bsel2=document.createElement('select');
          bsel2.className='gacha-select'; bsel2.setAttribute('aria-label','前髪を選択');
          BANGS.forEach(function(b){
            var op=document.createElement('option');
            op.value=b.ja; op.textContent='前髪：'+b.ja;
            if(b.ja===state[k].bangs) op.selected=true;
            bsel2.appendChild(op);
          });
          bsel2.addEventListener('change',function(){
            var b=BANGS.filter(function(x){return x.ja===bsel2.value;})[0];
            var s=state[k];
            s.partsJa[s.bangsIndex]=b.ja; s.partsEn[s.bangsIndex]=b.en; s.bangs=b.ja;
            s.ja=(s.bangs?[s.partsJa[s.bangsIndex]].concat(s.partsJa.slice(0,s.bangsIndex)):s.partsJa).join('・'); s.en=(s.bangs?[s.partsEn[s.bangsIndex]].concat(s.partsEn.slice(0,s.bangsIndex)):s.partsEn).join(', ');
            locked[k]=true; render();
          });
          d.querySelector('.gacha-controls').insertBefore(bsel2,sel);
        }
        d.querySelector('.gacha-controls').appendChild(tsel);
      }
      if(state[k]&&state[k].subInfo){
        var info=state[k].subInfo;
        function rebuild(subJa,colJa){
          if(info.kind==='feature') state[k]=makeFeature(info.entry,subJa,colJa);
          else if(info.kind==='hairSpecial') state[k]=makeHairSpecial(info.entry,subJa,colJa);
          else if(info.kind==='eyeSpecial') state[k]=makeEyeSpecial(info.entry,subJa,colJa);
          else if(info.kind==='race') state[k]=makeRace(info.entry,subJa);
          locked[k]=true; render();
        }
        if(info.kind==='beast'){
          var bsel=document.createElement('select');
          bsel.className='gacha-select'; bsel.setAttribute('aria-label','獣人の動物を選択');
          BEASTS.forEach(function(b){
            var names=b[2].length?b[2]:[b[0]];
            names.forEach(function(name){
              var op=document.createElement('option'); op.value=name; op.textContent='動物：'+name;
              if(name===info.subJa) op.selected=true;
              bsel.appendChild(op);
            });
          });
          bsel.addEventListener('change',function(){
            var found=null;
            BEASTS.forEach(function(b){ var names=b[2].length?b[2]:[b[0]]; if(names.indexOf(bsel.value)>=0) found=b; });
            var trait=found[1];
            if(bsel.value==='赤いテントウムシ') trait='red ladybug shell pattern';
            if(bsel.value==='黄色いテントウムシ') trait='yellow ladybug shell pattern';
            if(bsel.value==='黒いテントウムシ') trait='black ladybug shell pattern';
            state[k]={ja:'獣人（'+bsel.value+'）',en:'beastfolk, '+trait,race:'獣人',subInfo:{kind:'beast',subJa:bsel.value,colorJa:null}};
            locked[k]=true; render();
          });
          d.querySelector('.gacha-controls').appendChild(bsel);
        }
        if(info.kind==='god'){
          [['属性',GOD_ATTR,info.subJa],['文化',GOD_CULTURE,info.colorJa]].forEach(function(cfg){
            var gsel=document.createElement('select');
            gsel.className='gacha-select'; gsel.setAttribute('aria-label','神の'+cfg[0]+'を選択');
            cfg[1].forEach(function(x){
              var op=document.createElement('option'); op.value=x.ja; op.textContent=cfg[0]+'：'+x.ja;
              if(x.ja===cfg[2]) op.selected=true;
              gsel.appendChild(op);
            });
            gsel.addEventListener('change',function(){
              var attrJa=cfg[0]==='属性'?gsel.value:info.subJa;
              var culJa=cfg[0]==='文化'?gsel.value:info.colorJa;
              var attr=GOD_ATTR.filter(function(x){return x.ja===attrJa;})[0];
              var cul=GOD_CULTURE.filter(function(x){return x.ja===culJa;})[0];
              state[k]={ja:'神（'+cul.ja+'・'+attr.ja+'の神）',en:attr.en+', '+cul.en,race:'神',subInfo:{kind:'god',subJa:attr.ja,colorJa:cul.ja}};
              locked[k]=true; render();
            });
            d.querySelector('.gacha-controls').appendChild(gsel);
          });
        }
        if(info.entry&&info.entry.subs&&info.entry.subs.length){
          var ssel=document.createElement('select');
          ssel.className='gacha-select'; ssel.setAttribute('aria-label',k+'の内部候補を選択');
          info.entry.subs.forEach(function(sb){
            var op=document.createElement('option');
            op.value=sb[0]; op.textContent='内部：'+sb[0];
            if(sb[0]===info.subJa) op.selected=true;
            ssel.appendChild(op);
          });
          ssel.addEventListener('change',function(){ rebuild(ssel.value,info.colorJa); });
          d.querySelector('.gacha-controls').appendChild(ssel);
        }
        if(info.colorJa&&info.kind!=='god'&&info.kind!=='beast'){
          var colorPool=info.kind==='feature'?FEATURE_COLORS:(info.kind==='hairSpecial'?POOLS['髪色']:POOLS['目の色']);
          var csel=document.createElement('select');
          csel.className='gacha-select'; csel.setAttribute('aria-label',k+'の色を選択');
          colorPool.forEach(function(c){
            var op=document.createElement('option');
            op.value=c.ja; op.textContent='色：'+c.ja;
            if(c.ja===info.colorJa) op.selected=true;
            csel.appendChild(op);
          });
          csel.addEventListener('change',function(){ rebuild(info.subJa,csel.value); });
          d.querySelector('.gacha-controls').appendChild(csel);
        }
      }
      d.querySelector('.gacha-lock').addEventListener('click',function(){ locked[k]=!locked[k]; render(); });
      d.querySelector('.gacha-controls').appendChild(d.querySelector('.gacha-lock'));
      grid.appendChild(d);
    });
    var out=document.getElementById('gachaPrompt');
    if(out) out.value=promptText();
  }
  document.getElementById('gachaRoll').addEventListener('click',roll);
  document.getElementById('gachaUnlock').addEventListener('click',function(){ locked={}; render(); });
  document.getElementById('gachaCopy').addEventListener('click',function(){
    var out=document.getElementById('gachaPrompt'),btn=this;
    function done(ok){ btn.textContent=ok?'コピーしたよ':'選択したから長押しでコピーしてね'; setTimeout(function(){btn.textContent='コピー';},2400); }
    out.focus(); out.select(); out.setSelectionRange(0,out.value.length);
    var ok=false;
    try{ ok=document.execCommand('copy'); }catch(e){}
    if(ok){ done(true); return; }
    if(navigator.clipboard&&navigator.clipboard.writeText){
      navigator.clipboard.writeText(out.value).then(function(){done(true);},function(){done(false);});
    } else done(false);
  });
  var noClothesBtn=document.getElementById('gachaCopyNoClothes');
  if(noClothesBtn) noClothesBtn.addEventListener('click',function(){
    var out=document.getElementById('gachaPrompt'),btn=this;
    var text=promptText('服装');
    function done(ok){ btn.textContent=ok?'コピーしたよ':'選択したから長押しでコピーしてね'; setTimeout(function(){btn.textContent='服装なしでコピー';},2400); }
    var original=out.value;
    out.value=text; out.focus(); out.select(); out.setSelectionRange(0,text.length);
    var ok=false; try{ ok=document.execCommand('copy'); }catch(e){}
    if(ok){ out.value=original; done(true); return; }
    if(navigator.clipboard&&navigator.clipboard.writeText){
      navigator.clipboard.writeText(text).then(function(){ out.value=original; done(true); },function(){ done(false); });
    } else done(false);
  });
  roll();
})();
