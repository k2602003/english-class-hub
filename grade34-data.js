// 3・4年 単語データ
// 2026-12-24 読めない漢字はひらがなに（3年は全て読める表記、4年は5年配当・小学校外をひらがなに）。
// 英語・訳はvocab-data.jsと統一（library=図書館、teachers' office、the USA、South Korea、Z=ジー等）。
// 3年: 聞いて話して楽しく（アルファベット・色・形・数1〜20）
// 4年: 5年生に向けて少しレベルアップ（大文字/小文字・天気・文房具・教室名など）
window.GRADE_WORDS = {
'3': [
 {name:'アルファベット（大文字と読み方）', words:[['A','エー'],['B','ビー'],['C','シー'],['D','ディー'],['E','イー'],['F','エフ'],['G','ジー'],['H','エイチ'],['I','アイ'],['J','ジェー'],['K','ケー'],['L','エル'],['M','エム'],['N','エヌ'],['O','オー'],['P','ピー'],['Q','キュー'],['R','アール'],['S','エス'],['T','ティー'],['U','ユー'],['V','ブイ'],['W','ダブリュー'],['X','エックス'],['Y','ワイ'],['Z','ジー']]},
 {name:'色', words:[['red','赤'],['blue','青'],['yellow','黄色'],['green','みどり'],['orange','オレンジ色'],['pink','ピンク'],['purple','紫'],['brown','茶色'],['black','黒'],['white','白'],['gray','はいいろ']]},
 {name:'形', words:[['circle','丸'],['square','四角'],['triangle','三角'],['rectangle','長方形'],['star','星／星形'],['heart','ハート形'],['diamond','ひし形'],['cross','十字形']]},
 {name:'数 1〜20', words:[['one','1'],['two','2'],['three','3'],['four','4'],['five','5'],['six','6'],['seven','7'],['eight','8'],['nine','9'],['ten','10'],['eleven','11'],['twelve','12'],['thirteen','13'],['fourteen','14'],['fifteen','15'],['sixteen','16'],['seventeen','17'],['eighteen','18'],['nineteen','19'],['twenty','20']]},
 {name:'あいさつ・きもち', words:[['Hello','こんにちは'],['Good morning','おはよう'],['Thank you','ありがとう'],['happy','うれしい'],['sad','かなしい'],['hungry','おなかがすいた'],['sleepy','ねむい'],['good','よい'],['great','すごい'],['fun','楽しい']]}
],
'4': [
 {name:'大文字と小文字', words:'ABCDEFGHIJKLMNOPQRSTUVWXYZ'.split('').map(c=>[c,c.toLowerCase()])},
 {name:'天気', words:[['sunny','晴れ'],['rainy','雨'],['cloudy','くもり'],['snowy','雪'],['windy','風が強い'],['hot','暑い'],['cold','寒い'],['warm','あたたかい'],['cool','すずしい／かっこいい'],['stormy','あらし']]},
 {name:'ぶんぼうぐ', words:[['pencil','えんぴつ'],['eraser','消しゴム'],['ruler','じょうぎ'],['scissors','はさみ'],['glue','のり'],['notebook','ノート'],['pen','ペン'],['marker','マーカー'],['crayon','クレヨン'],['stapler','ホッチキス'],['pencil case','筆箱'],['school bag','ランドセル／かばん']]},
 {name:'教室・学校', words:[['classroom','教室'],['library','図書館'],['gym','体育館／ジム'],['music room','音楽室'],['science room','理科室'],['computer room','パソコン室'],['cooking room','調理室／家庭科室'],['arts and crafts room','図工室'],['playground','こうてい'],['entrance','げんかん'],["teachers' office",'しょくいんしつ'],["principal's office",'校長室']]},
 {name:'曜日・月', words:[['Monday','月曜日'],['Tuesday','火曜日'],['Wednesday','水曜日'],['Thursday','木曜日'],['Friday','金曜日'],['Saturday','土曜日'],['Sunday','日曜日'],['January','1月'],['February','2月'],['March','3月'],['April','4月'],['May','5月'],['June','6月'],['July','7月'],['August','8月'],['September','9月'],['October','10月'],['November','11月'],['December','12月']]},
 {name:'できること', words:[['swim','泳ぐ'],['run','走る'],['jump','とぶ'],['sing','歌う'],['dance','おどる'],['cook','料理する'],['read','読む'],['write','書く'],['draw','かく'],['play soccer','サッカーをする'],['ride a bicycle','自転車に乗る'],['play the piano','ピアノをひく']]},
 {name:'教科', words:[['Japanese','国語'],['math','算数'],['science','理科'],['social studies','社会'],['music','音楽'],['arts and crafts','図工'],['P.E.','体育'],['English','英語'],['home economics','家庭科'],['moral education','どうとく']]}
]
};

// 国旗と国名クイズ（3・4年向け）
window.FLAG_QUIZ = [
 ['jp','Japan','日本'],['us','the USA','アメリカ'],['ca','Canada','カナダ'],['au','Australia','オーストラリア'],
 ['cn','China','中国'],['kr','South Korea','韓国'],['in','India','インド'],['th','Thailand','タイ'],
 ['fr','France','フランス'],['de','Germany','ドイツ'],['it','Italy','イタリア'],['es','Spain','スペイン'],
 ['br','Brazil','ブラジル'],['mx','Mexico','メキシコ'],['eg','Egypt','エジプト'],['ke','Kenya','ケニア']
];
