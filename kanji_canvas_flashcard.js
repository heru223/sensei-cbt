/**
 * SENSEI 5Q - KANJI MASTERY 103: FLASHCARD, INTERACTIVE CANVAS & AUTO-CORRECT ENGINE
 * Dilengkapi AI Computer Vision Client-side untuk Pemeriksaan Goresan Tulisan Tangan Real-Time.
 */

window.KANJI_WRITING_PROMPTS = [
  {
    "k": "食",
    "prompt": "毎朝 パンを 【たべます】。",
    "target": "たべる (Makan)",
    "hint": "9 Coretan • Radikal 飠 • Atap payung lalu garis bawah",
    "bab": "Bab 6",
    "level": "N5"
  },
  {
    "k": "飲",
    "prompt": "冷たい 水を 【のみます】。",
    "target": "のむ (Minum)",
    "hint": "12 Coretan • Radikal 飠 di kiri + 欠 di kanan",
    "bab": "Bab 6",
    "level": "N5"
  },
  {
    "k": "行",
    "prompt": "明日 新幹線で 東京へ 【いきます】。",
    "target": "いく (Pergi)",
    "hint": "6 Coretan • Radikal 彳 (langkah)",
    "bab": "Bab 5",
    "level": "N5"
  },
  {
    "k": "来",
    "prompt": "日曜日、友達が 日本へ 【きます】。",
    "target": "くる (Datang)",
    "hint": "7 Coretan • Horizontal atas, dua titik samping, kait tengah",
    "bab": "Bab 5",
    "level": "N5"
  },
  {
    "k": "帰",
    "prompt": "毎日 ６時に うちへ 【かえります】。",
    "target": "かえる (Pulang)",
    "hint": "10 Coretan • Garis kiri melengkung + kotak di kanan",
    "bab": "Bab 5",
    "level": "N5"
  },
  {
    "k": "見",
    "prompt": "週末に 映画を 【みます】。",
    "target": "みる (Melihat)",
    "hint": "7 Coretan • Mata (目) di atas + dua kaki di bawah",
    "bab": "Bab 6",
    "level": "N5"
  },
  {
    "k": "聞",
    "prompt": "部屋で 好きな 音楽を 【ききます】。",
    "target": "きく (Mendengar)",
    "hint": "14 Coretan • Gerbang (門) di luar + Telinga (耳) di dalam",
    "bab": "Bab 6",
    "level": "N5"
  },
  {
    "k": "読",
    "prompt": "毎晩 寝る前に 本を 【よみます】。",
    "target": "よむ (Membaca)",
    "hint": "14 Coretan • Kata (言) di kiri + 売 di kanan",
    "bab": "Bab 6",
    "level": "N5"
  },
  {
    "k": "書",
    "prompt": "万年筆で 手紙を 【かきます】。",
    "target": "かく (Menulis)",
    "hint": "10 Coretan • Garis kuas atas + kotak 日 di bawah",
    "bab": "Bab 6",
    "level": "N5"
  },
  {
    "k": "話",
    "prompt": "先生と 日本語で 【はなします】。",
    "target": "はなす (Berbicara)",
    "hint": "13 Coretan • Kata (言) di kiri + Lidah (舌) di kanan",
    "bab": "Bab 6",
    "level": "N5"
  },
  {
    "k": "買",
    "prompt": "スーパーで 果物を 【かいます】。",
    "target": "かう (Membeli)",
    "hint": "12 Coretan • Kerang (貝) uang di bawah",
    "bab": "Bab 6",
    "level": "N5"
  },
  {
    "k": "休",
    "prompt": "頭が 痛いですから、仕事を 【やすみます】。",
    "target": "やすむ (Istirahat)",
    "hint": "6 Coretan • Orang (亻) bersandar di pohon (木)",
    "bab": "Bab 4",
    "level": "N5"
  },
  {
    "k": "会",
    "prompt": "駅の前で 田中さんと 【あいます】。",
    "target": "あう (Bertemu)",
    "hint": "6 Coretan • Atap payung (人) di atas",
    "bab": "Bab 6",
    "level": "N5"
  },
  {
    "k": "言",
    "prompt": "田中さんは 明日 休むと 【いいました】。",
    "target": "いう (Berkata)",
    "hint": "7 Coretan • Empat garis horizontal + mulut (口)",
    "bab": "Bab 21",
    "level": "N5"
  },
  {
    "k": "立",
    "prompt": "危ないですから、電車の中で 【たちます】。",
    "target": "たつ (Berdiri)",
    "hint": "5 Coretan • Titik atas + horizontal + dua kaki + tutup",
    "bab": "Bab 14",
    "level": "N5"
  },
  {
    "k": "出",
    "prompt": "毎朝 ７時に うちを 【でます】。",
    "target": "でる (Keluar)",
    "hint": "5 Coretan • Dua gunung (山) bertumpuk",
    "bab": "Bab 16",
    "level": "N5"
  },
  {
    "k": "入",
    "prompt": "喫茶店に 【はいります】。",
    "target": "はいる (Masuk)",
    "hint": "2 Coretan • Garis kanan menembus lebih tinggi dari kiri",
    "bab": "Bab 16",
    "level": "N5"
  },
  {
    "k": "作",
    "prompt": "母は おいしい ケーキを 【つくります】。",
    "target": "つくる (Membuat)",
    "hint": "7 Coretan • Orang (亻) di kiri + 乍 di kanan",
    "bab": "Bab 22",
    "level": "N5"
  },
  {
    "k": "使",
    "prompt": "教室で 辞書を 【つかいます】。",
    "target": "つかう (Menggunakan)",
    "hint": "8 Coretan • Orang (亻) di kiri + 吏 di kanan",
    "bab": "Bab 14",
    "level": "N5"
  },
  {
    "k": "持",
    "prompt": "重い 荷物を 【もちます】。",
    "target": "もつ (Membawa)",
    "hint": "9 Coretan • Tangan (扌) di kiri + Kuil (寺) di kanan",
    "bab": "Bab 14",
    "level": "N5"
  },
  {
    "k": "待",
    "prompt": "ここで 友達を 【まちます】。",
    "target": "まつ (Menunggu)",
    "hint": "9 Coretan • Langkah (彳) di kiri + Kuil (寺) di kanan",
    "bab": "Bab 14",
    "level": "N5"
  },
  {
    "k": "日",
    "prompt": "【にち】ようびに 家族と デパートへ 行きます。",
    "target": "にち (Hari/Matahari)",
    "hint": "4 Coretan • Kotak matahari persegi panjang",
    "bab": "Bab 4",
    "level": "N5"
  },
  {
    "k": "月",
    "prompt": "【げつ】ようびから 会社が 始まります。",
    "target": "げつ (Bulan/Senin)",
    "hint": "4 Coretan • Bulan sabit dengan dua garis dalam",
    "bab": "Bab 4",
    "level": "N5"
  },
  {
    "k": "火",
    "prompt": "【か】ようびに 日本語の テストが あります。",
    "target": "か (Api/Selasa)",
    "hint": "4 Coretan • Dua percikan api samping lalu tengah",
    "bab": "Bab 4",
    "level": "N5"
  },
  {
    "k": "水",
    "prompt": "【すい】ようびは 図書館が 休みです。",
    "target": "すい (Air/Rabu)",
    "hint": "4 Coretan • Vertikal kait tengah dulu",
    "bab": "Bab 4",
    "level": "N5"
  },
  {
    "k": "木",
    "prompt": "【もく】ようびに サッカーを します。",
    "target": "もく (Kayu/Kamis)",
    "hint": "4 Coretan • Horizontal, vertikal tembus, dua kaki",
    "bab": "Bab 4",
    "level": "N5"
  },
  {
    "k": "金",
    "prompt": "【きん】ようびの 夜、友達と 飲みに行きます。",
    "target": "きん (Uang/Emas/Jumat)",
    "hint": "8 Coretan • Atap payung (人) di atas",
    "bab": "Bab 4",
    "level": "N5"
  },
  {
    "k": "土",
    "prompt": "【ど】ようびに 部屋の 掃除を します。",
    "target": "ど (Tanah/Sabtu)",
    "hint": "3 Coretan • Garis atas pendek, garis bawah panjang",
    "bab": "Bab 4",
    "level": "N5"
  },
  {
    "k": "年",
    "prompt": "わたしは きょ【ねん】 日本へ 来ました。",
    "target": "ねん (Tahun)",
    "hint": "6 Coretan • Garis horizontal bertahap lalu vertikal",
    "bab": "Bab 4",
    "level": "N5"
  },
  {
    "k": "時",
    "prompt": "すみません、今 なん【じ】ですか。",
    "target": "じ (Jam/Waktu)",
    "hint": "10 Coretan • Matahari (日) + Kuil (寺)",
    "bab": "Bab 4",
    "level": "N5"
  },
  {
    "k": "分",
    "prompt": "会議は １０【ぷん】後に 始まります。",
    "target": "ふん/ぷん (Menit)",
    "hint": "4 Coretan • Atap 八 di atas + Pedang (刀) di bawah",
    "bab": "Bab 4",
    "level": "N5"
  },
  {
    "k": "半",
    "prompt": "毎朝 ６時【はん】に 起きます。",
    "target": "はん (Setengah)",
    "hint": "5 Coretan • Titik atas, dua horizontal, vertikal tembus",
    "bab": "Bab 4",
    "level": "N5"
  },
  {
    "k": "今",
    "prompt": "【いま】 何時 何分ですか。",
    "target": "いま (Sekarang)",
    "hint": "4 Coretan • Atap payung (人) di atas + horizontal melengkung",
    "bab": "Bab 4",
    "level": "N5"
  },
  {
    "k": "先",
    "prompt": "【せん】しゅう 新しい 車を 買いました。",
    "target": "せん (Lalu/Dahulu)",
    "hint": "6 Coretan • Kaki melengkung di kanan bawah",
    "bab": "Bab 5",
    "level": "N5"
  },
  {
    "k": "毎",
    "prompt": "【まい】にち 漢字の 練習を します。",
    "target": "まい (Setiap)",
    "hint": "6 Coretan • Ibu (母) di bawah atap",
    "bab": "Bab 4",
    "level": "N5"
  },
  {
    "k": "何",
    "prompt": "朝ごはんに 【なに】を 食べましたか。",
    "target": "なに/なん (Apa)",
    "hint": "7 Coretan • Orang (亻) di kiri + 可 di kanan",
    "bab": "Bab 1",
    "level": "N5"
  },
  {
    "k": "朝",
    "prompt": "【あさ】 シャワーを 浴びます。",
    "target": "あさ (Pagi)",
    "hint": "12 Coretan • Sepuluh + 日 + 十 di kiri, 月 di kanan",
    "bab": "Bab 4",
    "level": "N5"
  },
  {
    "k": "昼",
    "prompt": "１２時に 【ひる】ごはんを 食べます。",
    "target": "ひる (Siang)",
    "hint": "9 Coretan • Atap 尺 di atas + 日 di bawah",
    "bab": "Bab 4",
    "level": "N5"
  },
  {
    "k": "晩",
    "prompt": "毎【ばん】 １１時に 寝ます。",
    "target": "ばん (Malam)",
    "hint": "12 Coretan • Matahari (日) di kiri + 免 di kanan",
    "bab": "Bab 4",
    "level": "N5"
  },
  {
    "k": "一",
    "prompt": "りんごを 【ひとつ】 買いました。",
    "target": "いち/ひと (Satu)",
    "hint": "1 Coretan • Garis horizontal lurus",
    "bab": "Bab 11",
    "level": "N5"
  },
  {
    "k": "二",
    "prompt": "ビールを 【ふたつ】 ください。",
    "target": "に/ふた (Dua)",
    "hint": "2 Coretan • Garis atas lebih pendek dari bawah",
    "bab": "Bab 11",
    "level": "N5"
  },
  {
    "k": "三",
    "prompt": "みかんが 【みっつ】 あります。",
    "target": "さん / みっつ (Tiga)",
    "hint": "3 Coretan • Garis tengah paling pendek",
    "bab": "Bab 11",
    "level": "N5"
  },
  {
    "k": "四",
    "prompt": "テーブルの上に パンが 【よっつ】 あります。",
    "target": "よん/し (Empat)",
    "hint": "5 Coretan • Kotak luar dulu, isi dalam, tutup bawah",
    "bab": "Bab 11",
    "level": "N5"
  },
  {
    "k": "五",
    "prompt": "教室に 学生が 【ごにん】 います。",
    "target": "ご (Lima)",
    "hint": "4 Coretan • Horizontal atas, miring, siku, tutup",
    "bab": "Bab 11",
    "level": "N5"
  },
  {
    "k": "六",
    "prompt": "あそこに 車が 【ろくだい】 あります。",
    "target": "ろく (Enam)",
    "hint": "4 Coretan • Titik atas, horizontal, dua kaki",
    "bab": "Bab 11",
    "level": "N5"
  },
  {
    "k": "七",
    "prompt": "【しち】がつに 国へ 帰ります。",
    "target": "なな/しち (Tujuh)",
    "hint": "2 Coretan • Horizontal miring naik lalu potong melengkung",
    "bab": "Bab 5",
    "level": "N5"
  },
  {
    "k": "八",
    "prompt": "ケーキを 【やっつ】 食べました。",
    "target": "はち / やっつ (Delapan)",
    "hint": "2 Coretan • Garis kiri dulu miring, kanan menyusul",
    "bab": "Bab 11",
    "level": "N5"
  },
  {
    "k": "九",
    "prompt": "夜 【く】じに 宿題を します。",
    "target": "きゅう/く (Sembilan)",
    "hint": "2 Coretan • Garis kiri miring turun lalu siku kait",
    "bab": "Bab 4",
    "level": "N5"
  },
  {
    "k": "十",
    "prompt": "みかんを 【とお】 買いました。",
    "target": "じゅう/とお (Sepuluh)",
    "hint": "2 Coretan • Horizontal dulu lalu vertikal tengah",
    "bab": "Bab 11",
    "level": "N5"
  },
  {
    "k": "百",
    "prompt": "この ペンは 【ひゃく】円です。",
    "target": "ひゃく (Ratusan)",
    "hint": "6 Coretan • Horizontal atas + miring + kotak 日",
    "bab": "Bab 3",
    "level": "N5"
  },
  {
    "k": "千",
    "prompt": "あの シャツは 三【ぜん】円です。",
    "target": "せん (Ribuan)",
    "hint": "3 Coretan • Miring pendek atas, horizontal, vertikal",
    "bab": "Bab 3",
    "level": "N5"
  },
  {
    "k": "万",
    "prompt": "この 時計は 一【まん】円でした。",
    "target": "まん (Puluh Ribu)",
    "hint": "3 Coretan • Horizontal, vertikal miring berbelok, serong",
    "bab": "Bab 3",
    "level": "N5"
  },
  {
    "k": "円",
    "prompt": "全部で ５００【えん】に なります。",
    "target": "えん (Yen)",
    "hint": "4 Coretan • Kotak pelindung keliling + horizontal dalam",
    "bab": "Bab 3",
    "level": "N5"
  },
  {
    "k": "人",
    "prompt": "あそこに 【ひと】が たくさん 集まっています。",
    "target": "ひと/にん (Orang)",
    "hint": "2 Coretan • Garis kiri miring turun, garis kanan menopang",
    "bab": "Bab 1",
    "level": "N5"
  },
  {
    "k": "男",
    "prompt": "あの 【おとこ】の 人は 田中さんです。",
    "target": "おとこ/だん (Laki-laki)",
    "hint": "7 Coretan • Sawah (田) di atas + Tenaga (力) di bawah",
    "bab": "Bab 10",
    "level": "N5"
  },
  {
    "k": "女",
    "prompt": "あそこに 【おんな】の 子が います。",
    "target": "おんな/じょ (Perempuan)",
    "hint": "3 Coretan • Siku melintang, serong, horizontal",
    "bab": "Bab 10",
    "level": "N5"
  },
  {
    "k": "子",
    "prompt": "公園で 【こ】どもたちが 遊んでいます。",
    "target": "こ (Anak)",
    "hint": "3 Coretan • Siku melengkung, kait melengkung, horizontal",
    "bab": "Bab 10",
    "level": "N5"
  },
  {
    "k": "父",
    "prompt": "わたしの 【ちち】は 銀行員です。",
    "target": "ちち/ふ (Ayah)",
    "hint": "4 Coretan • Dua titik atas lalu silang memotong",
    "bab": "Bab 1",
    "level": "N5"
  },
  {
    "k": "母",
    "prompt": "わたしの 【はは】は 料理が 上手です。",
    "target": "はは/ぼ (Ibu)",
    "hint": "5 Coretan • Kotak melengkung berisi dua titik kasih sayang",
    "bab": "Bab 1",
    "level": "N5"
  },
  {
    "k": "友",
    "prompt": "日曜日 【とも】だちと 買い物を しました。",
    "target": "とも/ゆう (Teman)",
    "hint": "4 Coretan • Horizontal, miring kiri, kanji 又 di bawah",
    "bab": "Bab 5",
    "level": "N5"
  },
  {
    "k": "目",
    "prompt": "パソコンを 長く 見て、【め】が 痛いです。",
    "target": "め/もく (Mata)",
    "hint": "5 Coretan • Kotak memanjang dengan dua garis dalam",
    "bab": "Bab 16",
    "level": "N5"
  },
  {
    "k": "耳",
    "prompt": "冷たい 風で 【みみ】が 赤く なりました。",
    "target": "みみ/じ (Telinga)",
    "hint": "6 Coretan • Garis horizontal atas, dua vertikal, tutup bawah",
    "bab": "Bab 16",
    "level": "N5"
  },
  {
    "k": "手",
    "prompt": "食べる 前に、【て】を よく 洗います。",
    "target": "て/しゅ (Tangan)",
    "hint": "4 Coretan • Tiga horizontal bertahap, kait melengkung tengah",
    "bab": "Bab 14",
    "level": "N5"
  },
  {
    "k": "足",
    "prompt": "サッカーを して、【あし】を 痛めました。",
    "target": "あし/そく (Kaki)",
    "hint": "7 Coretan • Kotak mulut (口) di atas + garis kaki",
    "bab": "Bab 16",
    "level": "N5"
  },
  {
    "k": "口",
    "prompt": "薬を 飲む とき、【くち】を 大きく 開けます。",
    "target": "くち/こう (Mulut)",
    "hint": "3 Coretan • Vertikal kiri, siku kanan atas, tutup bawah",
    "bab": "Bab 16",
    "level": "N5"
  },
  {
    "k": "名",
    "prompt": "失礼ですが、お【な】まえは 何ですか。",
    "target": "な/めい (Nama)",
    "hint": "6 Coretan • Malam (夕) di atas + Mulut (口) di bawah",
    "bab": "Bab 1",
    "level": "N5"
  },
  {
    "k": "山",
    "prompt": "休みの 日に 高い 【やま】へ 登ります。",
    "target": "やま/さん (Gunung)",
    "hint": "3 Coretan • Vertikal tengah paling tinggi lalu dua sisi",
    "bab": "Bab 12",
    "level": "N5"
  },
  {
    "k": "川",
    "prompt": "休みの 日に 【かわ】で 魚を 釣ります。",
    "target": "かわ/せん (Sungai)",
    "hint": "3 Coretan • Tiga garis vertikal aliran air",
    "bab": "Bab 10",
    "level": "N5"
  },
  {
    "k": "田",
    "prompt": "きれいな 【た】んぼが 広がっています。",
    "target": "た/でん (Sawah)",
    "hint": "5 Coretan • Kotak luar dengan tanda tambah di dalam",
    "bab": "Bab 10",
    "level": "N5"
  },
  {
    "k": "天",
    "prompt": "今日は いい 【てんき】ですね。",
    "target": "てん (Langit/Cuaca)",
    "hint": "4 Coretan • Dua horizontal + orang besar (大)",
    "bab": "Bab 8",
    "level": "N5"
  },
  {
    "k": "気",
    "prompt": "おげん【き】ですか。毎日 よく 寝ています。",
    "target": "き (Hawa/Energi/Semangat)",
    "hint": "6 Coretan • Udara mengalir melengkung",
    "bab": "Bab 1",
    "level": "N5"
  },
  {
    "k": "雨",
    "prompt": "外は 強い 【あめ】が 降っています。",
    "target": "あめ/う (Hujan)",
    "hint": "8 Coretan • Atap awan di atas + empat tetesan air di dalam",
    "bab": "Bab 14",
    "level": "N5"
  },
  {
    "k": "上",
    "prompt": "本は 机の 【うえ】に あります。",
    "target": "うえ/じょう (Atas)",
    "hint": "3 Coretan • Vertikal, horizontal pendek, horizontal panjang alas",
    "bab": "Bab 10",
    "level": "N5"
  },
  {
    "k": "下",
    "prompt": "猫が 椅子の 【した】に います。",
    "target": "した/か (Bawah)",
    "hint": "3 Coretan • Horizontal atas, vertikal, titik penunjuk bawah",
    "bab": "Bab 10",
    "level": "N5"
  },
  {
    "k": "左",
    "prompt": "あの 交差点を 【ひだり】へ 曲がります。",
    "target": "ひだり/さ (Kiri)",
    "hint": "5 Coretan • Silang atas + alat pertukangan (工) bawah",
    "bab": "Bab 23",
    "level": "N5"
  },
  {
    "k": "右",
    "prompt": "郵便局は 銀行の 【みぎ】に あります。",
    "target": "みぎ/う (Kanan)",
    "hint": "5 Coretan • Silang atas + mulut (口) bawah",
    "bab": "Bab 10",
    "level": "N5"
  },
  {
    "k": "前",
    "prompt": "駅の 【まえ】で タクシーに 乗ります。",
    "target": "まえ/ぜん (Depan/Sebelum)",
    "hint": "9 Coretan • Atap mahkota + 月 + pisau (刂)",
    "bab": "Bab 10",
    "level": "N5"
  },
  {
    "k": "後",
    "prompt": "食事の 【あと】で、薬を 飲みます。",
    "target": "うしろ/あと (Belakang/Setelah)",
    "hint": "9 Coretan • Langkah (彳) di kiri",
    "bab": "Bab 10",
    "level": "N5"
  },
  {
    "k": "中",
    "prompt": "かばんの 【なか】に 財布が あります。",
    "target": "なか/ちゅう (Dalam/Tengah)",
    "hint": "4 Coretan • Kotak di tengah ditembus garis vertikal",
    "bab": "Bab 10",
    "level": "N5"
  },
  {
    "k": "外",
    "prompt": "部屋の 【そと】に だれか いますか。",
    "target": "そと/がい (Luar)",
    "hint": "5 Coretan • Malam (夕) di kiri + ト di kanan",
    "bab": "Bab 10",
    "level": "N5"
  },
  {
    "k": "道",
    "prompt": "この 【みち】を まっすぐ 行きます。",
    "target": "みち/どう (Jalan)",
    "hint": "12 Coretan • Kepala (首) + radikal jalan (辶)",
    "bab": "Bab 23",
    "level": "N5"
  },
  {
    "k": "本",
    "prompt": "毎晩 図書館で 【ほん】を 読みます。",
    "target": "ほん (Buku/Asal)",
    "hint": "5 Coretan • Pohon (木) diberi garis akar di bawah",
    "bab": "Bab 2",
    "level": "N5"
  },
  {
    "k": "車",
    "prompt": "父の 新しい 【くるま】で ドライブします。",
    "target": "くるま/しゃ (Mobil/Roda)",
    "hint": "7 Coretan • Rangka kereta roda poros tengah",
    "bab": "Bab 5",
    "level": "N5"
  },
  {
    "k": "電",
    "prompt": "毎朝 【でん】しゃで 会社へ 通います。",
    "target": "でん (Listrik)",
    "hint": "13 Coretan • Hujan (雨) di atas + kilat listrik melengkung",
    "bab": "Bab 5",
    "level": "N5"
  },
  {
    "k": "駅",
    "prompt": "ホテルの 近くに 地下鉄の 【えき】が あります。",
    "target": "えき (Stasiun)",
    "hint": "14 Coretan • Kuda (馬) di kiri + 尺 di kanan",
    "bab": "Bab 3",
    "level": "N5"
  },
  {
    "k": "店",
    "prompt": "あの 【みせ】で おいしい パンを 売っています。",
    "target": "みせ/てん (Toko)",
    "hint": "8 Coretan • Rumah atap miring (广) + 占 di dalam",
    "bab": "Bab 3",
    "level": "N5"
  },
  {
    "k": "学",
    "prompt": "わたしは こちらの 【がく】せいです。",
    "target": "がく (Belajar)",
    "hint": "8 Coretan • Tiga percikan mahkota atas, atap, kanji 子 bawah",
    "bab": "Bab 1",
    "level": "N5"
  },
  {
    "k": "校",
    "prompt": "自転車で がっ【こう】へ 行きます。",
    "target": "こう (Sekolah)",
    "hint": "10 Coretan • Pohon (木) di kiri + 交 di kanan",
    "bab": "Bab 5",
    "level": "N5"
  },
  {
    "k": "先",
    "prompt": "にほんごの 【せん】せいに 質問します。",
    "target": "せん (Dahulu/Guru)",
    "hint": "6 Coretan • Orang yang lahir/mengajar lebih dahulu",
    "bab": "Bab 1",
    "level": "N5"
  },
  {
    "k": "生",
    "prompt": "わたしは インドネシアで 【うまれました】。",
    "target": "せい/う (Lahir/Hidup)",
    "hint": "5 Coretan • Tunas rumput bertumbuh ke atas",
    "bab": "Bab 1",
    "level": "N5"
  },
  {
    "k": "大",
    "prompt": "これは とても 【おおきい】 荷物ですね。",
    "target": "おおきい / だい (Besar)",
    "hint": "3 Coretan • Orang (人) merentangkan kedua tangan",
    "bab": "Bab 8",
    "level": "N5"
  },
  {
    "k": "小",
    "prompt": "あの 【ちいさい】 犬は かわいいです。",
    "target": "ちいさい / しょう (Kecil)",
    "hint": "3 Coretan • Vertikal kait tengah diapit dua titik kecil",
    "bab": "Bab 8",
    "level": "N5"
  },
  {
    "k": "高",
    "prompt": "富士山は とても 【たかい】 山です。",
    "target": "たかい / こう (Tinggi/Mahal)",
    "hint": "10 Coretan • Menara bertingkat beratap",
    "bab": "Bab 8",
    "level": "N5"
  },
  {
    "k": "安",
    "prompt": "この 店の 服は とても 【やすい】です。",
    "target": "やすい / あん (Murah/Aman)",
    "hint": "6 Coretan • Perempuan (女) aman di dalam rumah (宀)",
    "bab": "Bab 8",
    "level": "N5"
  },
  {
    "k": "新",
    "prompt": "【あたらしい】 靴を 買いました。",
    "target": "あたらしい / しん (Baru)",
    "hint": "13 Coretan • Berdiri (立) + Pohon (木) + Kapak (斤)",
    "bab": "Bab 8",
    "level": "N5"
  },
  {
    "k": "古",
    "prompt": "わたしの 辞書は もう 【ふるい】です。",
    "target": "ふるい / こ (Lama/Tua)",
    "hint": "5 Coretan • Sepuluh (十) generasi lewat mulut (口)",
    "bab": "Bab 8",
    "level": "N5"
  },
  {
    "k": "長",
    "prompt": "夏休みは とても 【ながい】です。",
    "target": "ながい / ちょう (Panjang)",
    "hint": "8 Coretan • Rambut orang tua yang terurai panjang",
    "bab": "Bab 8",
    "level": "N5"
  },
  {
    "k": "白",
    "prompt": "雪は 【しろい】です。",
    "target": "しろい / はく (Putih)",
    "hint": "5 Coretan • Titik setetes di atas matahari (日)",
    "bab": "Bab 8",
    "level": "N5"
  },
  {
    "k": "赤",
    "prompt": "公園に 【あかい】 花が 咲いています。",
    "target": "あかい / せき (Merah)",
    "hint": "7 Coretan • Tanah (土) di atas kobaran api (火)",
    "bab": "Bab 8",
    "level": "N5"
  },
  {
    "k": "勉",
    "prompt": "毎晩 日本語を 【べん】きょう します。",
    "target": "べん (Berusaha/Belajar)",
    "hint": "10 Coretan • 免 di kiri + 力 (tenaga) di kanan",
    "bab": "N4",
    "level": "N4"
  },
  {
    "k": "強",
    "prompt": "毎晩 日本語を べん【きょう】 します。",
    "target": "きょう / つよい (Kuat/Belajar)",
    "hint": "11 Coretan • 弓 di kiri + ム dan 虫 di kanan",
    "bab": "N4",
    "level": "N4"
  },
  {
    "k": "漢",
    "prompt": "新しい 【かん】じを １０個 覚えました。",
    "target": "かん (Kanji)",
    "hint": "13 Coretan • Air 氵 di kiri + 漢 kanan",
    "bab": "N4",
    "level": "N4"
  },
  {
    "k": "字",
    "prompt": "きれいな 【じ】を 書きたいです。",
    "target": "じ (Huruf)",
    "hint": "6 Coretan • Atap 宀 + anak 子",
    "bab": "N4",
    "level": "N4"
  },
  {
    "k": "質",
    "prompt": "先生に 【しつ】もんが あります。",
    "target": "しつ (Pertanyaan/Kualitas)",
    "hint": "15 Coretan • Dua 斤 di atas + 貝 di bawah",
    "bab": "N4",
    "level": "N4"
  },
  {
    "k": "問",
    "prompt": "この 【もん】だいは 少し 難しいです。",
    "target": "もん (Soal/Tanya)",
    "hint": "11 Coretan • Gerbang 門 + mulut 口 di dalam",
    "bab": "N4",
    "level": "N4"
  },
  {
    "k": "題",
    "prompt": "今日の しゅく【だい】を 忘れました。",
    "target": "だい (Topik/Soal)",
    "hint": "18 Coretan • 是 di kiri + 頁 di kanan",
    "bab": "N4",
    "level": "N4"
  },
  {
    "k": "習",
    "prompt": "毎日 漢字を れん【しゅう】 します。",
    "target": "しゅう / ならう (Berlatih)",
    "hint": "11 Coretan • Sayap 羽 di atas + 白 di bawah",
    "bab": "N4",
    "level": "N4"
  },
  {
    "k": "教",
    "prompt": "道の 行き方を 【おし】えて ください。",
    "target": "おしえる / きょう (Mengajar)",
    "hint": "11 Coretan • 孝 di kiri + 攵 di kanan",
    "bab": "N4",
    "level": "N4"
  },
  {
    "k": "開",
    "prompt": "暑いので 窓を 【あ】けて ください。",
    "target": "あける / かい (Membuka)",
    "hint": "12 Coretan • Gerbang 門 + 开 di dalam",
    "bab": "N4",
    "level": "N4"
  },
  {
    "k": "閉",
    "prompt": "出る とき ドアを 【し】めて ください。",
    "target": "しめる / へい (Menutup)",
    "hint": "11 Coretan • Gerbang 門 + 才 di dalam",
    "bab": "N4",
    "level": "N4"
  },
  {
    "k": "始",
    "prompt": "９時から 会議が 【はじ】まります。",
    "target": "はじまる / はじめる (Mulai)",
    "hint": "8 Coretan • 女 di kiri + 台 di kanan",
    "bab": "N4",
    "level": "N4"
  },
  {
    "k": "終",
    "prompt": "５時に 仕事が 【お】わります。",
    "target": "おわる / しゅう (Selesai)",
    "hint": "11 Coretan • Benang 糸 + 冬 di kanan",
    "bab": "N4",
    "level": "N4"
  },
  {
    "k": "働",
    "prompt": "日本の 工場で 【はたら】いています。",
    "target": "はたらく (Bekerja)",
    "hint": "13 Coretan • Orang 亻 + 動 (bergerak)",
    "bab": "N4",
    "level": "N4"
  },
  {
    "k": "待",
    "prompt": "駅の 前で 少し 【ま】って ください。",
    "target": "まつ (Menunggu)",
    "hint": "9 Coretan • Langkah 彳 + kuil 寺",
    "bab": "N4",
    "level": "N4"
  },
  {
    "k": "持",
    "prompt": "パスポートを 【も】って きて ください。",
    "target": "もつ (Membawa/Punya)",
    "hint": "9 Coretan • Tangan 扌 + kuil 寺",
    "bab": "N4",
    "level": "N4"
  },
  {
    "k": "使",
    "prompt": "この 機械の 【つか】い方を 教えてください。",
    "target": "つかう (Memakai)",
    "hint": "8 Coretan • Orang 亻 + 吏 di kanan",
    "bab": "N4",
    "level": "N4"
  },
  {
    "k": "作",
    "prompt": "晩ご飯を 【つく】ります。",
    "target": "つくる / さく (Membuat)",
    "hint": "7 Coretan • Orang 亻 + 乍 di kanan",
    "bab": "N4",
    "level": "N4"
  },
  {
    "k": "送",
    "prompt": "国へ 荷物を 【おく】りました。",
    "target": "おくる (Mengirim)",
    "hint": "9 Coretan • 关 + jalan 辶",
    "bab": "N4",
    "level": "N4"
  },
  {
    "k": "借",
    "prompt": "図書館で 本を 【か】りました。",
    "target": "かりる (Meminjam)",
    "hint": "10 Coretan • Orang 亻 + 昔 di kanan",
    "bab": "N4",
    "level": "N4"
  },
  {
    "k": "貸",
    "prompt": "ペンを 【か】して くれませんか。",
    "target": "かす (Meminjamkan)",
    "hint": "12 Coretan • 代 di atas + 貝 di bawah",
    "bab": "N4",
    "level": "N4"
  },
  {
    "k": "売",
    "prompt": "駅前の 店は 安く 【う】っています。",
    "target": "うる / ばい (Menjual)",
    "hint": "7 Coretan • 士 + 冖 + 儿",
    "bab": "N4",
    "level": "N4"
  },
  {
    "k": "払",
    "prompt": "カードで お金を 【はら】います。",
    "target": "はらう (Membayar)",
    "hint": "5 Coretan • Tangan 扌 + ム",
    "bab": "N4",
    "level": "N4"
  },
  {
    "k": "洗",
    "prompt": "食事の 前に 手を 【あら】います。",
    "target": "あらう / せん (Mencuci)",
    "hint": "9 Coretan • Air 氵 + 先",
    "bab": "N4",
    "level": "N4"
  },
  {
    "k": "着",
    "prompt": "寒いので コートを 【き】ます。",
    "target": "きる / つく (Memakai/Tiba)",
    "hint": "12 Coretan • 羊 atas + 目 di bawah",
    "bab": "N4",
    "level": "N4"
  },
  {
    "k": "思",
    "prompt": "明日は 雨が 降ると 【おも】います。",
    "target": "おもう (Berpikir)",
    "hint": "9 Coretan • 田 di atas + 心 di bawah",
    "bab": "N4",
    "level": "N4"
  },
  {
    "k": "考",
    "prompt": "将来の ことを よく 【かんが】えます。",
    "target": "かんがえる (Memikirkan)",
    "hint": "6 Coretan • 耂 di atas + 丂 di bawah",
    "bab": "N4",
    "level": "N4"
  },
  {
    "k": "知",
    "prompt": "あの 人の 名前を 【し】っていますか。",
    "target": "しる (Tahu)",
    "hint": "8 Coretan • Panah 矢 + mulut 口",
    "bab": "N4",
    "level": "N4"
  },
  {
    "k": "覚",
    "prompt": "毎日 ２０個 言葉を 【おぼ】えます。",
    "target": "おぼえる (Menghafal)",
    "hint": "12 Coretan • ⺍ + 冖 + 見 di bawah",
    "bab": "N4",
    "level": "N4"
  },
  {
    "k": "忘",
    "prompt": "電車に 傘を 【わす】れて しまいました。",
    "target": "わすれる (Lupa)",
    "hint": "7 Coretan • 亡 di atas + 心 di bawah",
    "bab": "N4",
    "level": "N4"
  },
  {
    "k": "心",
    "prompt": "母が わたしの ことを 【しん】ぱい しています。",
    "target": "こころ / しん (Hati)",
    "hint": "4 Coretan • Titik kiri, lengkung kait, 2 titik",
    "bab": "N4",
    "level": "N4"
  },
  {
    "k": "急",
    "prompt": "時間が ないので 【いそ】ぎましょう。",
    "target": "いそぐ / きゅう (Bergegas)",
    "hint": "9 Coretan • ⺈ + ヨ + 心",
    "bab": "N4",
    "level": "N4"
  },
  {
    "k": "病",
    "prompt": "風邪を ひいたので 【びょう】いんへ 行きます。",
    "target": "びょう (Sakit)",
    "hint": "10 Coretan • Radikal sakit 疒 + 丙",
    "bab": "N4",
    "level": "N4"
  },
  {
    "k": "薬",
    "prompt": "ご飯の あとで 【くすり】を 飲みます。",
    "target": "くすり (Obat)",
    "hint": "16 Coretan • Rumput 艹 + 楽 di bawah",
    "bab": "N4",
    "level": "N4"
  },
  {
    "k": "痛",
    "prompt": "昨日から 頭が 【いた】いです。",
    "target": "いたい (Sakit/Nyeri)",
    "hint": "12 Coretan • Radikal sakit 疒 + 甬",
    "bab": "N4",
    "level": "N4"
  },
  {
    "k": "体",
    "prompt": "お【からだ】に 気を つけて ください。",
    "target": "からだ / たい (Tubuh)",
    "hint": "7 Coretan • Orang 亻 + 本",
    "bab": "N4",
    "level": "N4"
  },
  {
    "k": "家",
    "prompt": "休みの 日は 【か】ぞくと 過ごします。",
    "target": "いえ / うち / か (Rumah/Keluarga)",
    "hint": "10 Coretan • Atap 宀 + 豕",
    "bab": "N4",
    "level": "N4"
  },
  {
    "k": "便",
    "prompt": "駅に 近くて とても 【べん】りです。",
    "target": "べん / びん (Praktis/Pos)",
    "hint": "9 Coretan • Orang 亻 + 更",
    "bab": "N4",
    "level": "N4"
  },
  {
    "k": "料",
    "prompt": "この 公園は む【りょう】で 入れます。",
    "target": "りょう (Biaya/Bahan)",
    "hint": "10 Coretan • Beras 米 + 斗",
    "bab": "N4",
    "level": "N4"
  },
  {
    "k": "住",
    "prompt": "今は 東京に 【す】んでいます。",
    "target": "すむ / じゅう (Tinggal)",
    "hint": "7 Coretan • Orang 亻 + 主",
    "bab": "N4",
    "level": "N4"
  },
  {
    "k": "予",
    "prompt": "レストランを 【よ】やく しました。",
    "target": "よ (Reservasi/Jadwal)",
    "hint": "4 Coretan • マ + 亅",
    "bab": "N4",
    "level": "N4"
  },
  {
    "k": "近",
    "prompt": "アパートの 【ちか】くに コンビニが あります。",
    "target": "ちかい / きん (Dekat)",
    "hint": "7 Coretan • 斤 + jalan 辶",
    "bab": "N4",
    "level": "N4"
  },
  {
    "k": "遠",
    "prompt": "会社は ここから 少し 【とお】いです。",
    "target": "とおい / えん (Jauh)",
    "hint": "13 Coretan • 袁 + jalan 辶",
    "bab": "N4",
    "level": "N4"
  },
  {
    "k": "早",
    "prompt": "明日は 朝 【はや】く 起きます。",
    "target": "はやい (Awal/Cepat)",
    "hint": "6 Coretan • 日 di atas + 十 di bawah",
    "bab": "N4",
    "level": "N4"
  },
  {
    "k": "遅",
    "prompt": "バスが 【おく】れて しまいました。",
    "target": "おくれる / おそい (Terlambat)",
    "hint": "12 Coretan • 犀 atas + 辶",
    "bab": "N4",
    "level": "N4"
  },
  {
    "k": "合",
    "prompt": "試験に 【ごう】かく しました！",
    "target": "ごう / あう (Lulus/Cocok)",
    "hint": "6 Coretan • 人 + 一 + 口",
    "bab": "N4",
    "level": "N4"
  },
  {
    "k": "禁",
    "prompt": "ここは 【きん】えん です。",
    "target": "きん (Dilarang)",
    "hint": "13 Coretan • 林 di atas + 示 di bawah",
    "bab": "N4",
    "level": "N4"
  },
  {
    "k": "危",
    "prompt": "走ると 【あぶ】ないですよ。",
    "target": "あぶない / き (Bahaya)",
    "hint": "6 Coretan • ⺈ + 厂 + 厄 bawah",
    "bab": "N4",
    "level": "N4"
  },
  {
    "k": "全",
    "prompt": "工場では あん【ぜん】が 第一です。",
    "target": "ぜん / すべて (Aman/Semua)",
    "hint": "6 Coretan • 人 di atas + 王 di bawah",
    "bab": "N4",
    "level": "N4"
  },
  {
    "k": "残",
    "prompt": "今日は １時間 【ざん】ぎょう します。",
    "target": "ざん / のこる (Sisa/Lembur)",
    "hint": "10 Coretan • 歹 di kiri + 戋 di kanan",
    "bab": "N4",
    "level": "N4"
  }
];

window.kanjiCardConfig = {
  levelFilter: 'ALL', // 'ALL', 'N5', 'N4', 'DAILY'
  category: 'ALL',
  statusFilter: 'ALL', // 'ALL', 'need_review', 'hesitant', 'mastered'
  currentIndex: 0,
  isFlipped: false,
  showGhost: true,
  showReference: false,
  activeView: 'flashcard' // 'flashcard', 'quick_quiz', 'writing_quiz'
};

window.kanjiCardPool = [];
window.kanjiStrokesHistory = [];
window.kanjiUserStatus = {};

window.kanjiWritingQuizState = {
  questions: [],
  currentIndex: 0,
  userAnswers: {},
  numQuestions: 15,
  levelFilter: 'ALL',
  isUnlocked: false,
  submitted: false
};

window.kanjiQuickQuizState = {
  questions: [],
  userAnswers: {},
  levelFilter: 'DAILY',
  count: 10,
  onlyWrongMode: false,
  wrongQuestions: []
};

const KANJI_STORAGE_KEY = 'sensei_kanji_mastery_status_v1';
const KANJI_DAILY_KEY = 'sensei_daily_kanji_progress_v1';

function getTodayWibDateStr() {
  const now = new Date(Date.now() + 7 * 3600 * 1000);
  return now.toISOString().slice(0, 10);
}

function getDailySeed(str) {
  let h = 2166136261;
  for (let i = 0; i < str.length; i++) {
    h ^= str.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return (h >>> 0);
}

function seededPick(arr, count, seed) {
  const a = arr.slice();
  let s = seed || 1;
  for (let i = a.length - 1; i > 0; i--) {
    s = (Math.imul(s, 1664525) + 1013904223) >>> 0;
    const j = s % (i + 1);
    const tmp = a[i]; a[i] = a[j]; a[j] = tmp;
  }
  return a.slice(0, Math.min(count, a.length));
}

function getKanjiLevel(item) {
  return (item && item.level === 'N4') ? 'N4' : 'N5';
}

window.getDailyKanjiItems = function() {
  const all = window.KANJI_103_DATA || [];
  const n5 = all.filter(x => getKanjiLevel(x) === 'N5');
  const n4 = all.filter(x => getKanjiLevel(x) === 'N4');
  const today = getTodayWibDateStr();
  const seed = getDailySeed('kanji_daily_' + today);
  const pickedN5 = seededPick(n5, 5, seed);
  const pickedN4 = seededPick(n4, 5, seed + 777);
  return [...pickedN5, ...pickedN4];
};

function loadDailyKanjiStore() {
  const today = getTodayWibDateStr();
  const fallback = { streak: 0, lastCompletedDate: '', todayDate: today, doneKanji: [] };
  try {
    const raw = localStorage.getItem(KANJI_DAILY_KEY);
    if (!raw) return fallback;
    const d = JSON.parse(raw);
    if (d.todayDate !== today) {
      d.todayDate = today;
      d.doneKanji = [];
    }
    return Object.assign(fallback, d);
  } catch (e) { return fallback; }
}

function markDailyKanjiDone(kanjiChar) {
  const d = loadDailyKanjiStore();
  const dailySet = new Set(window.getDailyKanjiItems().map(x => x.k));
  if (!dailySet.has(kanjiChar)) return;
  if (!d.doneKanji.includes(kanjiChar)) d.doneKanji.push(kanjiChar);
  const today = getTodayWibDateStr();
  if (d.doneKanji.length >= Math.min(10, dailySet.size) && d.lastCompletedDate !== today) {
    const yest = new Date(Date.now() + 7 * 3600 * 1000 - 86400000).toISOString().slice(0, 10);
    d.streak = (d.lastCompletedDate === yest) ? (d.streak + 1) : 1;
    d.lastCompletedDate = today;
  }
  try { localStorage.setItem(KANJI_DAILY_KEY, JSON.stringify(d)); } catch (e) {}
}

function loadKanjiStorage() {
  try {
    const raw = localStorage.getItem(KANJI_STORAGE_KEY);
    if (raw) window.kanjiUserStatus = JSON.parse(raw);
  } catch (e) {
    console.error("Failed to load kanji storage", e);
  }
}

function saveKanjiStorage() {
  try {
    localStorage.setItem(KANJI_STORAGE_KEY, JSON.stringify(window.kanjiUserStatus));
  } catch (e) {
    console.error("Failed to save kanji storage", e);
  }
}

/**
 * Helper: Push item to Anki SRS Custom Deck
 */
window.saveItemToAnkiSRS = function(jp, reading, meaning, note) {
  try {
    if (window.SenseiAnki && typeof window.SenseiAnki.addExternalCard === 'function') {
      const added = window.SenseiAnki.addExternalCard(jp, reading, meaning, note);
      if (typeof window.showToastNotification === 'function') {
        window.showToastNotification(added ? `🧠 Disimpan ke Anki SRS: ${jp}` : `ℹ️ Sudah ada di Anki SRS: ${jp}`);
      }
      return true;
    }
    const params = new URLSearchParams(window.location.search);
    const u = params.get('user') ? decodeURIComponent(params.get('user')).trim() : 'Heru';
    const key = 'SENSEI_ANKI_SRS_V1_' + u.toLowerCase().replace(/[^a-z0-9_\u3000-\u30ff\u4e00-\u9faf]/g, '_');
    const raw = localStorage.getItem(key);
    const store = raw ? JSON.parse(raw) : { cards: {}, customCards: [], dailyLimitNew: 20, stats: {} };
    if (!Array.isArray(store.customCards)) store.customCards = [];
    const exists = store.customCards.some(c => c.jp === jp && c.meaning === meaning);
    if (!exists) {
      store.customCards.push({
        id: 'custom_' + Date.now() + '_' + Math.floor(Math.random() * 999),
        jp: jp,
        reading: reading || jp,
        meaning: meaning || '',
        note: note || 'Disimpan dari Latihan Sensei CBT'
      });
      localStorage.setItem(key, JSON.stringify(store));
    }
    if (typeof window.showToastNotification === 'function') {
      window.showToastNotification(exists ? `ℹ️ Sudah ada di Anki SRS: ${jp}` : `🧠 Disimpan ke Anki SRS: ${jp}`);
    }
    return true;
  } catch (e) {
    console.error('saveItemToAnkiSRS error', e);
    return false;
  }
};

/**
 * AUTO-CORRECT ENGINE (Client-Side Computer Vision & Stroke Matching)
 */
window.evaluateKanjiHandwriting = function(userStrokes, userCanvas, targetKanji, targetStrokeCount) {
  if (!userStrokes || userStrokes.length === 0) {
    return {
      isCorrect: false, score: 0, accuracy: 0, coverage: 0, strokeMatch: false,
      feedback: 'Kanvas masih kosong! Silakan tulis kanjinya terlebih dahulu.',
      statusText: '⚠️ Kanvas Kosong', badgeColor: 'amber'
    };
  }
  const userStrokeCount = userStrokes.length;
  const strokeDiff = Math.abs(userStrokeCount - (targetStrokeCount || 5));
  let strokeScore = 0, strokeFeedback = '';
  if (strokeDiff === 0) { strokeScore = 100; strokeFeedback = `Sempurna (${userStrokeCount} coretan pas)`; }
  else if (strokeDiff === 1) { strokeScore = 75; strokeFeedback = `Mendekati (${userStrokeCount} dari target ${targetStrokeCount} coretan)`; }
  else if (strokeDiff === 2) { strokeScore = 45; strokeFeedback = `Selisih ${strokeDiff} coretan (${userStrokeCount} vs target ${targetStrokeCount})`; }
  else { strokeScore = 20; strokeFeedback = `Coretan kurang pas (${userStrokeCount} coretan vs target ${targetStrokeCount})`; }

  const GRID_SIZE = 64;
  const targetCanvas = document.createElement('canvas');
  targetCanvas.width = GRID_SIZE; targetCanvas.height = GRID_SIZE;
  const tCtx = targetCanvas.getContext('2d');
  tCtx.fillStyle = '#000000'; tCtx.fillRect(0, 0, GRID_SIZE, GRID_SIZE);
  tCtx.fillStyle = '#ffffff';
  tCtx.font = `bold ${Math.round(GRID_SIZE * 0.72)}px "Noto Sans JP", sans-serif`;
  tCtx.textAlign = 'center'; tCtx.textBaseline = 'middle';
  tCtx.fillText(targetKanji, GRID_SIZE / 2, GRID_SIZE / 2 + 2);
  const tImgData = tCtx.getImageData(0, 0, GRID_SIZE, GRID_SIZE).data;

  const drawCanvas = document.createElement('canvas');
  drawCanvas.width = GRID_SIZE; drawCanvas.height = GRID_SIZE;
  const dCtx = drawCanvas.getContext('2d');
  dCtx.fillStyle = '#000000'; dCtx.fillRect(0, 0, GRID_SIZE, GRID_SIZE);
  const rectW = window.currentCanvasWidth || 310;
  const rectH = window.currentCanvasHeight || 310;
  const scaleX = GRID_SIZE / rectW;
  const scaleY = GRID_SIZE / rectH;
  dCtx.lineCap = 'round'; dCtx.lineJoin = 'round';
  dCtx.lineWidth = Math.max(3.5, Math.round(GRID_SIZE * 0.085));
  dCtx.strokeStyle = '#ffffff';
  userStrokes.forEach(stroke => {
    if (!stroke.length) return;
    dCtx.beginPath();
    dCtx.moveTo(stroke[0].x * scaleX, stroke[0].y * scaleY);
    for (let i = 1; i < stroke.length; i++) dCtx.lineTo(stroke[i].x * scaleX, stroke[i].y * scaleY);
    dCtx.stroke();
  });
  const dImgData = dCtx.getImageData(0, 0, GRID_SIZE, GRID_SIZE).data;

  const targetMask = new Uint8Array(GRID_SIZE * GRID_SIZE);
  for (let y = 0; y < GRID_SIZE; y++) {
    for (let x = 0; x < GRID_SIZE; x++) {
      if (tImgData[(y * GRID_SIZE + x) * 4] > 80) {
        for (let dy = -2; dy <= 2; dy++) {
          for (let dx = -2; dx <= 2; dx++) {
            const ny = y + dy, nx = x + dx;
            if (ny >= 0 && ny < GRID_SIZE && nx >= 0 && nx < GRID_SIZE) targetMask[ny * GRID_SIZE + nx] = 1;
          }
        }
      }
    }
  }
  let overlapCount = 0, userDrawCount = 0, rawTargetCount = 0;
  for (let i = 0; i < GRID_SIZE * GRID_SIZE; i++) {
    const isUser = dImgData[i * 4] > 60 ? 1 : 0;
    const isTargetRaw = tImgData[i * 4] > 80 ? 1 : 0;
    if (isUser) userDrawCount++;
    if (isTargetRaw) rawTargetCount++;
    if (isUser && targetMask[i]) overlapCount++;
  }
  if (userDrawCount < 10 || rawTargetCount === 0) {
    return {
      isCorrect: false, score: 10, accuracy: 10, coverage: 10, strokeMatch: false,
      userStrokeCount, targetStrokeCount, strokeDiff, strokeFeedback,
      feedback: 'Coretan terlalu tipis atau singkat. Tulis kanji dengan jelas.',
      statusText: '⚠️ Coretan Terlalu Sedikit', badgeColor: 'amber'
    };
  }
  const precision = overlapCount / userDrawCount;
  const recall = Math.min(1.0, (overlapCount / rawTargetCount) * 1.2);
  const f1 = (precision + recall) > 0 ? (2 * precision * recall) / (precision + recall) : 0;
  const shapeScore = Math.round(f1 * 100);
  const totalScore = Math.round((shapeScore * 0.70) + (strokeScore * 0.30));
  const isCorrect = totalScore >= 55;
  let statusText = '', badgeColor = '';
  if (totalScore >= 80) { statusText = '🎉 LUAR BIASA! Tulisan Sangat Rapi & Tepat'; badgeColor = 'emerald'; }
  else if (totalScore >= 55) { statusText = '✅ TEPAT! Bentuk & Coretan Sesuai Standar (Lolos)'; badgeColor = 'emerald'; }
  else if (totalScore >= 40) { statusText = '🟡 HAMPIR BENAR! Perhatikan kerapian & garis yang meleset'; badgeColor = 'amber'; }
  else { statusText = '🔴 BELUM SESUAI! Bentuk atau jumlah coretan belum tepat'; badgeColor = 'red'; }
  return {
    isCorrect, score: totalScore, accuracy: Math.min(100, Math.round(precision * 100)),
    coverage: Math.min(100, Math.round(recall * 100)), userStrokeCount, targetStrokeCount,
    strokeDiff, strokeFeedback, strokeMatch: strokeDiff <= 1, statusText, badgeColor
  };
};

window.initKanjiFlashcardMode = function(view = 'flashcard') {
  loadKanjiStorage();
  window.kanjiCardConfig.activeView = view;
  if (view === 'writing_quiz') {
    window.startWritingChallengeQuiz(15, window.kanjiCardConfig.levelFilter || 'ALL');
  } else if (view === 'quick_quiz') {
    window.startKanjiQuickQuiz(window.kanjiCardConfig.levelFilter || 'DAILY', 10);
  } else {
    window.filterKanjiCards();
    window.renderKanjiFlashcardUI();
  }
  window.setupKanjiKeyboardShortcuts();
};

window.filterKanjiCards = function() {
  const allKanji = window.KANJI_103_DATA || [];
  const cfg = window.kanjiCardConfig;
  let filtered = allKanji;

  if (cfg.levelFilter === 'DAILY') {
    filtered = window.getDailyKanjiItems();
  } else if (cfg.levelFilter === 'N5') {
    filtered = filtered.filter(k => getKanjiLevel(k) === 'N5');
  } else if (cfg.levelFilter === 'N4') {
    filtered = filtered.filter(k => getKanjiLevel(k) === 'N4');
  }

  if (cfg.category !== 'ALL' && cfg.levelFilter !== 'DAILY') {
    filtered = filtered.filter(k => k.cat === cfg.category);
  }
  if (cfg.statusFilter !== 'ALL') {
    filtered = filtered.filter(k => (window.kanjiUserStatus[k.k] || 'unseen') === cfg.statusFilter);
  }

  window.kanjiCardPool = filtered;
  if (cfg.currentIndex >= window.kanjiCardPool.length) cfg.currentIndex = 0;
  cfg.isFlipped = false;
  cfg.showReference = false;
};

window.setKanjiLevelFilter = function(lvl) {
  window.kanjiCardConfig.levelFilter = lvl;
  window.kanjiCardConfig.category = 'ALL';
  window.kanjiCardConfig.currentIndex = 0;
  window.kanjiCardConfig.activeView = 'flashcard';
  window.filterKanjiCards();
  window.renderKanjiFlashcardUI();
};

window.setKanjiCategory = function(cat) {
  window.kanjiCardConfig.category = cat;
  window.kanjiCardConfig.currentIndex = 0;
  window.filterKanjiCards();
  window.renderKanjiFlashcardUI();
};

window.setKanjiStatusFilter = function(st) {
  window.kanjiCardConfig.statusFilter = st;
  window.kanjiCardConfig.currentIndex = 0;
  window.filterKanjiCards();
  window.renderKanjiFlashcardUI();
};

window.shuffleKanjiCards = function() {
  window.kanjiCardPool = window.kanjiCardPool.slice().sort(() => 0.5 - Math.random());
  window.kanjiCardConfig.currentIndex = 0;
  window.kanjiCardConfig.isFlipped = false;
  window.renderKanjiCardContent();
  window.clearKanjiCanvas();
  if (typeof window.showToastNotification === 'function') {
    window.showToastNotification('🎲 Urutan Flashcard Kanji Diacak!');
  }
};

window.rateCurrentKanji = function(status) {
  const currentItem = window.kanjiCardPool[window.kanjiCardConfig.currentIndex];
  if (!currentItem) return;
  window.kanjiUserStatus[currentItem.k] = status;
  saveKanjiStorage();
  if (status === 'mastered' || status === 'hesitant') {
    markDailyKanjiDone(currentItem.k);
  }
  window.renderKanjiFlashcardUI();
  setTimeout(() => { window.nextKanjiCard(); }, 180);
};

window.nextKanjiCard = function() {
  if (!window.kanjiCardPool.length) return;
  const cfg = window.kanjiCardConfig;
  cfg.currentIndex = (cfg.currentIndex + 1) % window.kanjiCardPool.length;
  cfg.isFlipped = false;
  cfg.showReference = false;
  window.renderKanjiCardContent();
  window.clearKanjiCanvas();
};

window.prevKanjiCard = function() {
  if (!window.kanjiCardPool.length) return;
  const cfg = window.kanjiCardConfig;
  cfg.currentIndex = (cfg.currentIndex - 1 + window.kanjiCardPool.length) % window.kanjiCardPool.length;
  cfg.isFlipped = false;
  cfg.showReference = false;
  window.renderKanjiCardContent();
  window.clearKanjiCanvas();
};

window.flipKanjiCard = function() {
  window.kanjiCardConfig.isFlipped = !window.kanjiCardConfig.isFlipped;
  const inner = document.getElementById('kanjiCardInner');
  if (inner) {
    if (window.kanjiCardConfig.isFlipped) inner.classList.add('rotate-y-180');
    else inner.classList.remove('rotate-y-180');
  }
};

window.autoCorrectFlashcardDrawing = function() {
  const canvas = document.getElementById('kanjiCanvas');
  const currentItem = window.kanjiCardPool[window.kanjiCardConfig.currentIndex];
  const feedbackBox = document.getElementById('kanjiAutoCorrectResultBox');
  if (!canvas || !currentItem) return;

  const result = window.evaluateKanjiHandwriting(window.kanjiStrokesHistory, canvas, currentItem.k, currentItem.strokes);
  const overlay = document.getElementById('kanjiCompareOverlay');
  if (overlay) overlay.classList.replace('opacity-0', 'opacity-100');

  if (feedbackBox) {
    feedbackBox.className = `p-3.5 rounded-2xl border ${result.isCorrect ? 'bg-emerald-950/40 border-emerald-500/50 text-emerald-200' : 'bg-red-950/40 border-red-500/50 text-red-200'} space-y-2`;
    feedbackBox.innerHTML = `
      <div class="flex items-center justify-between border-b ${result.isCorrect ? 'border-emerald-500/30' : 'border-red-500/30'} pb-2">
        <div class="font-extrabold text-xs">${result.statusText}</div>
        <div class="text-sm font-black text-white">${result.score}<span class="text-[10px] text-slate-400 font-normal">/100</span></div>
      </div>
      <div class="grid grid-cols-2 gap-2 text-[11px] text-slate-300">
        <div>• Presisi Goresan: <b class="text-white">${result.accuracy}%</b></div>
        <div>• Coretan: <b class="text-white">${result.userStrokeCount || 0} / ${currentItem.strokes}</b></div>
      </div>
      <div class="text-[11px] text-slate-400">${result.strokeFeedback}</div>
      ${!result.isCorrect ? `<div class="text-[11px] text-amber-300 bg-slate-950/70 p-2 rounded-lg border border-amber-500/30">💡 Tips Goresan (${currentItem.k}): ${currentItem.tip || 'Perhatikan urutan atas-ke-bawah & kiri-ke-kanan.'}</div>` : ''}
      <div class="flex items-center justify-end gap-2 pt-1 border-t border-slate-800">
        <button onclick="window.rateCurrentKanji('mastered')" class="px-2.5 py-1 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-[11px] shadow">✓ Tandai Hafal</button>
      </div>
    `;
    feedbackBox.classList.remove('hidden');
  }

  if (result.isCorrect) {
    window.kanjiUserStatus[currentItem.k] = 'mastered';
    saveKanjiStorage();
    markDailyKanjiDone(currentItem.k);
    if (typeof window.showToastNotification === 'function') {
      window.showToastNotification(`🎉 Auto-Correct Lolos (${result.score} Poin)!`);
    }
  }
};

/**
 * RENDER FLASHCARD MODE UI (N5 + N4 + MISI HARIAN)
 */
window.renderKanjiFlashcardUI = function() {
  const container = document.getElementById('kanjiFlashcardContainer');
  if (!container) return;

  const cfg = window.kanjiCardConfig;
  if (cfg.activeView === 'writing_quiz') { window.renderWritingQuizUI(); return; }
  if (cfg.activeView === 'quick_quiz') { window.renderKanjiQuickQuizUI(); return; }

  const allKanji = window.KANJI_103_DATA || [];
  const totalAll = allKanji.length;
  const n5All = allKanji.filter(k => getKanjiLevel(k) === 'N5');
  const n4All = allKanji.filter(k => getKanjiLevel(k) === 'N4');

  const scopeArr = cfg.levelFilter === 'N5' ? n5All : (cfg.levelFilter === 'N4' ? n4All : (cfg.levelFilter === 'DAILY' ? window.getDailyKanjiItems() : allKanji));
  const scopeTotal = scopeArr.length || 1;
  let countMastered = 0, countHesitant = 0, countNeedReview = 0;
  scopeArr.forEach(k => {
    const s = window.kanjiUserStatus[k.k];
    if (s === 'mastered') countMastered++;
    else if (s === 'hesitant') countHesitant++;
    else if (s === 'need_review') countNeedReview++;
  });
  const countUnseen = scopeArr.length - (countMastered + countHesitant + countNeedReview);
  const percentMastered = Math.round((countMastered / scopeTotal) * 100);

  const dailyStore = loadDailyKanjiStore();
  const dailyDone = dailyStore.doneKanji.length;

  const levelTabs = [
    { id: 'ALL', label: `🌟 Semua (${totalAll})`, activeCls: 'bg-amber-500 text-slate-950 ring-1 ring-amber-300' },
    { id: 'N5', label: `📗 Kanji N5 (${n5All.length})`, activeCls: 'bg-emerald-500 text-slate-950 ring-1 ring-emerald-300' },
    { id: 'N4', label: `📘 Kanji N4 (${n4All.length})`, activeCls: 'bg-sky-500 text-slate-950 ring-1 ring-sky-300' },
    { id: 'DAILY', label: `📅 Misi Hari Ini (${dailyDone}/10)`, activeCls: 'bg-rose-500 text-white ring-1 ring-rose-300' }
  ];

  const categories = [
    { id: 'ALL', label: 'Semua Topik' },
    { id: 'ANGKA', label: '🔢 Angka' },
    { id: 'WAKTU', label: '📅 Waktu' },
    { id: 'ALAM', label: '🏔️ Alam & Arah' },
    { id: 'MANUSIA', label: '👤 Manusia' },
    { id: 'KERJA', label: '🚶 Kata Kerja' },
    { id: 'BENDA', label: '📦 Benda & Sifat' }
  ];

  const statuses = [
    { id: 'ALL', label: 'Semua Status' },
    { id: 'need_review', label: `🔴 Belum (${countNeedReview})` },
    { id: 'hesitant', label: `🟡 Ragu (${countHesitant})` },
    { id: 'mastered', label: `🟢 Hafal (${countMastered})` }
  ];

  container.innerHTML = `
    <div class="space-y-5 max-w-6xl mx-auto">
      <div class="bg-slate-900/95 border border-slate-800 rounded-2xl overflow-hidden shadow-2xl">
        <div class="h-3 bg-gradient-to-r from-amber-500 via-rose-500 to-sky-500"></div>
        <div class="p-5 md:p-6 space-y-4">
          <div class="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
            <div>
              <div class="flex flex-wrap items-center gap-2 mb-1">
                <span class="px-2.5 py-0.5 rounded-full text-[11px] font-black uppercase tracking-wider bg-amber-500/20 text-amber-300 border border-amber-500/40">${totalAll} KANJI RESMI N5 + N4</span>
                <span class="px-2.5 py-0.5 rounded-full text-[11px] font-black bg-rose-500/20 text-rose-300 border border-rose-500/40">🔥 Streak Kanji: ${dailyStore.streak} Hari</span>
              </div>
              <h1 class="text-xl md:text-2xl font-black text-white tracking-tight">🈴 Latihan Kanji N5 &amp; N4: Flashcard, Kanvas &amp; Kuis Auto-Koreksi</h1>
              <p class="text-xs md:text-sm text-slate-400 mt-1">
                Hafalkan 103 Kanji N5 + 181 Kanji N4 lengkap dengan Onyomi, Kunyomi, kosakata, Kakijun, dan kuis cepat dengan penjelasan otomatis jika salah.
              </p>
            </div>

            <div class="flex flex-wrap items-center gap-2 shrink-0">
              <button onclick="window.startKanjiQuickQuiz(window.kanjiCardConfig.levelFilter || 'DAILY', 10)" class="px-4 py-2.5 rounded-xl bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-500 hover:to-teal-500 text-white font-black text-xs shadow-lg transition-all flex items-center gap-1.5 active:scale-95 border border-emerald-400/40">
                <span>⚡ Kuis Cepat Kanji (Auto-Koreksi)</span>
              </button>
              <button onclick="window.startWritingChallengeQuiz(15, window.kanjiCardConfig.levelFilter || 'ALL')" class="px-4 py-2.5 rounded-xl bg-gradient-to-r from-red-600 to-amber-600 hover:from-red-500 hover:to-amber-500 text-white font-black text-xs shadow-lg transition-all flex items-center gap-1.5 active:scale-95 border border-amber-400/40">
                <span>✍️ Test Nulis Kanvas</span>
              </button>
              <button onclick="window.switchKanjiSubView('cbt')" class="px-3.5 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 border border-slate-700 text-amber-300 font-bold text-xs transition-all active:scale-95">
                <span>📝 CBT 35 Soal</span>
              </button>
            </div>
          </div>

          <!-- Level Filter Bar -->
          <div class="flex flex-wrap items-center gap-2 pt-1">
            ${levelTabs.map(t => `
              <button onclick="window.setKanjiLevelFilter('${t.id}')" class="px-3.5 py-2 rounded-xl text-xs font-black transition-all ${cfg.levelFilter === t.id ? t.activeCls + ' shadow-md' : 'bg-slate-800 text-slate-300 hover:bg-slate-700 border border-slate-700'}">
                ${t.label}
              </button>
            `).join('')}
          </div>

          <!-- Progress Stats Bar -->
          <div class="p-4 rounded-xl bg-slate-950/70 border border-slate-800/90 flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div class="space-y-1.5 flex-1">
              <div class="flex items-center justify-between text-xs">
                <span class="text-slate-400 font-semibold">Progres Hafalan (${cfg.levelFilter === 'ALL' ? 'N5+N4' : cfg.levelFilter}): <b class="text-emerald-400">${countMastered}</b> / ${scopeArr.length} Kanji</span>
                <span class="text-amber-400 font-bold">${percentMastered}% Hafal</span>
              </div>
              <div class="h-2.5 bg-slate-800 rounded-full overflow-hidden flex border border-slate-700/60">
                <div class="bg-emerald-500 transition-all duration-300" style="width: ${(countMastered / scopeTotal) * 100}%"></div>
                <div class="bg-amber-500 transition-all duration-300" style="width: ${(countHesitant / scopeTotal) * 100}%"></div>
                <div class="bg-red-500 transition-all duration-300" style="width: ${(countNeedReview / scopeTotal) * 100}%"></div>
              </div>
            </div>
            <div class="flex flex-wrap items-center gap-3 text-xs shrink-0">
              <div class="flex items-center gap-1.5 text-emerald-400"><span class="w-2.5 h-2.5 rounded-full bg-emerald-500"></span> Hafal: <b>${countMastered}</b></div>
              <div class="flex items-center gap-1.5 text-amber-400"><span class="w-2.5 h-2.5 rounded-full bg-amber-500"></span> Ragu: <b>${countHesitant}</b></div>
              <div class="flex items-center gap-1.5 text-red-400"><span class="w-2.5 h-2.5 rounded-full bg-red-500"></span> Belum: <b>${countNeedReview}</b></div>
              <div class="flex items-center gap-1.5 text-slate-400"><span class="w-2.5 h-2.5 rounded-full bg-slate-600"></span> Baru: <b>${countUnseen}</b></div>
            </div>
          </div>

          <!-- Category & Status Toolbar -->
          <div class="flex flex-wrap items-center justify-between gap-2 pt-1">
            <div class="flex flex-wrap items-center gap-1.5">
              ${cfg.levelFilter !== 'DAILY' ? categories.map(c => `
                <button onclick="window.setKanjiCategory('${c.id}')" class="px-2.5 py-1.5 rounded-lg text-[11px] font-bold transition-all ${cfg.category === c.id ? 'bg-amber-500 text-slate-950' : 'bg-slate-800 text-slate-300 hover:bg-slate-700 border border-slate-700'}">${c.label}</button>
              `).join('') : `<span class="text-xs text-rose-300 font-bold">📅 Misi Harian ${getTodayWibDateStr()}: 5 Kanji N5 + 5 Kanji N4 wajib hari ini!</span>`}
            </div>
            <div class="flex flex-wrap items-center gap-1.5">
              ${statuses.map(s => `
                <button onclick="window.setKanjiStatusFilter('${s.id}')" class="px-2.5 py-1.5 rounded-lg text-[11px] font-bold transition-all ${cfg.statusFilter === s.id ? 'bg-indigo-500 text-white' : 'bg-slate-800 text-slate-400 hover:bg-slate-700 border border-slate-700'}">${s.label}</button>
              `).join('')}
              <button onclick="window.shuffleKanjiCards()" class="px-2.5 py-1.5 rounded-lg border border-slate-700 bg-slate-800 hover:bg-slate-700 text-slate-200 text-[11px] font-bold">🎲 Acak</button>
            </div>
          </div>
        </div>
      </div>

      <div id="kanjiCardMainStage" class="grid grid-cols-1 lg:grid-cols-2 gap-5 items-stretch"></div>
    </div>
  `;

  window.renderKanjiCardContent();
};

window.renderKanjiCardContent = function() {
  const stage = document.getElementById('kanjiCardMainStage');
  if (!stage) return;
  const pool = window.kanjiCardPool;
  const cfg = window.kanjiCardConfig;
  const totalAll = (window.KANJI_103_DATA || []).length;

  if (!pool.length) {
    stage.innerHTML = `
      <div class="col-span-full p-8 text-center bg-slate-900 rounded-2xl border border-slate-800 text-slate-300 space-y-3">
        <div class="text-3xl">📭</div>
        <div class="font-bold text-base">Tidak ada kartu kanji dalam filter ini.</div>
        <button onclick="window.kanjiCardConfig.statusFilter='ALL'; window.setKanjiLevelFilter('ALL');" class="px-4 py-2 bg-amber-500 text-slate-950 font-bold text-xs rounded-xl">
          Reset Filter ke Semua (${totalAll} Kanji N5-N4)
        </button>
      </div>`;
    return;
  }

  const item = pool[cfg.currentIndex];
  const lvl = getKanjiLevel(item);
  const lvlBadge = lvl === 'N4'
    ? `<span class="px-2 py-0.5 rounded-md text-[11px] font-black bg-sky-500/20 text-sky-300 border border-sky-500/40">📘 N4</span>`
    : `<span class="px-2 py-0.5 rounded-md text-[11px] font-black bg-emerald-500/20 text-emerald-300 border border-emerald-500/40">📗 N5</span>`;

  const userStatus = window.kanjiUserStatus[item.k] || 'unseen';
  let statusBadge = `<span class="px-2.5 py-0.5 rounded-md text-[11px] font-semibold bg-slate-800 text-slate-400 border border-slate-700">⚪ Baru</span>`;
  if (userStatus === 'mastered') statusBadge = `<span class="px-2.5 py-0.5 rounded-md text-[11px] font-black bg-emerald-500/20 text-emerald-400 border border-emerald-500/40">🟢 Hafal</span>`;
  else if (userStatus === 'hesitant') statusBadge = `<span class="px-2.5 py-0.5 rounded-md text-[11px] font-black bg-amber-500/20 text-amber-300 border border-amber-500/40">🟡 Ragu</span>`;
  else if (userStatus === 'need_review') statusBadge = `<span class="px-2.5 py-0.5 rounded-md text-[11px] font-black bg-red-500/20 text-red-400 border border-red-500/40">🔴 Belum</span>`;

  const vocabHtml = (item.vocab || []).map(v => `
    <div class="p-2.5 rounded-xl bg-slate-950/60 border border-slate-800 text-xs text-slate-200 font-medium nihongo flex items-center gap-2">
      <span class="text-amber-400 font-bold">•</span><span>${v}</span>
    </div>`).join('');

  const safeReading = (`On: ${item.on || '-'} | Kun: ${item.kun || '-'}`).replace(/'/g, '');
  const safeMeaning = String(item.m || '').replace(/'/g, '');
  const safeNote = String(item.trap || item.tip || '').replace(/'/g, '');

  stage.innerHTML = `
    <div class="space-y-4 flex flex-col justify-between">
      <div class="perspective w-full h-[440px] cursor-pointer" onclick="window.flipKanjiCard()" title="Klik atau tekan Spasi untuk membalik kartu">
        <div id="kanjiCardInner" class="relative w-full h-full transition-transform duration-500 transform-style-3d ${cfg.isFlipped ? 'rotate-y-180' : ''}">
          <!-- FRONT -->
          <div class="absolute inset-0 backface-hidden bg-gradient-to-b from-slate-900 to-slate-950 border border-slate-800 hover:border-amber-500/50 rounded-3xl p-6 shadow-2xl flex flex-col justify-between transition-all">
            <div class="flex items-center justify-between border-b border-slate-800/80 pb-3">
              <div class="flex items-center gap-2">
                <span class="px-2.5 py-1 rounded-lg text-xs font-mono font-bold bg-slate-800 text-slate-300 border border-slate-700">No. ${cfg.currentIndex + 1} / ${pool.length}</span>
                ${lvlBadge}
                <span class="px-2 py-0.5 rounded-lg text-[11px] font-bold bg-amber-500/10 text-amber-300 border border-amber-500/30">${item.cat}</span>
              </div>
              <div class="flex items-center gap-2">
                ${statusBadge}
                <span class="px-2 py-1 rounded-lg text-[11px] font-bold bg-slate-800/80 text-slate-400">${item.strokes} Coretan</span>
              </div>
            </div>
            <div class="text-center py-6">
              <div class="text-8xl md:text-9xl font-black text-white nihongo tracking-tight drop-shadow-md select-none">${item.k}</div>
              <div class="text-xs text-slate-400 mt-3 font-medium">Klik kartu / tekan <kbd class="px-1.5 py-0.5 rounded bg-slate-800 text-amber-300 font-mono text-[11px] border border-slate-700">Spasi</kbd> untuk lihat bacaan &amp; arti</div>
            </div>
            <div class="p-3.5 rounded-2xl bg-slate-950/80 border border-slate-800/80 text-xs text-slate-300 space-y-1">
              <div class="text-[11px] font-bold text-amber-400">💡 Panduan Menulis (Kakijun):</div>
              <div class="text-xs text-slate-300 leading-relaxed">${item.tip || 'Ikuti urutan baku: atas ke bawah, kiri ke kanan.'}</div>
            </div>
          </div>

          <!-- BACK -->
          <div class="absolute inset-0 backface-hidden rotate-y-180 bg-gradient-to-b from-slate-900 to-slate-950 border border-amber-500/50 rounded-3xl p-6 shadow-2xl flex flex-col justify-between overflow-y-auto custom-scrollbar">
            <div class="space-y-3">
              <div class="flex items-center justify-between border-b border-slate-800 pb-3">
                <div class="flex items-center gap-3">
                  <span class="text-3xl font-black text-white nihongo">${item.k}</span>
                  <div>
                    <div class="flex items-center gap-2">${lvlBadge}<span class="text-xs text-slate-400 font-semibold">Arti:</span></div>
                    <div class="text-base font-extrabold text-amber-400">${item.m}</div>
                  </div>
                </div>
                <div class="flex items-center gap-1.5">
                  <button onclick="event.stopPropagation(); window.saveItemToAnkiSRS('${item.k}', '${safeReading}', '${safeMeaning}', '${safeNote}')" class="px-2.5 py-1.5 rounded-xl bg-indigo-600/30 hover:bg-indigo-600 text-indigo-200 hover:text-white text-[11px] font-bold border border-indigo-500/40">➕ Anki</button>
                  <button onclick="event.stopPropagation(); window.flipKanjiCard()" class="px-2.5 py-1.5 rounded-xl bg-slate-800 text-slate-300 hover:text-white text-xs font-bold border border-slate-700">↩ Balik</button>
                </div>
              </div>
              <div class="grid grid-cols-2 gap-2.5">
                <div class="p-3 rounded-xl bg-slate-950/70 border border-slate-800">
                  <div class="text-[10px] uppercase font-bold text-slate-400">訓読み (Kunyomi)</div>
                  <div class="text-sm font-bold text-emerald-300 nihongo mt-0.5">${item.kun || '-'}</div>
                </div>
                <div class="p-3 rounded-xl bg-slate-950/70 border border-slate-800">
                  <div class="text-[10px] uppercase font-bold text-slate-400">音読み (Onyomi)</div>
                  <div class="text-sm font-bold text-sky-300 nihongo mt-0.5">${item.on || '-'}</div>
                </div>
              </div>
              <div class="space-y-1.5">
                <div class="text-[11px] font-bold text-slate-400 uppercase tracking-wider">📚 Contoh Kosakata:</div>
                <div class="space-y-1.5">${vocabHtml}</div>
              </div>
              <div class="p-3 rounded-xl bg-red-950/30 border border-red-500/30 text-xs text-red-200">
                <div class="font-bold text-red-400 mb-0.5">⚠️ Catatan &amp; Jebakan ${lvl}:</div>
                <div class="text-xs text-slate-300 leading-relaxed">${item.trap || 'Perhatikan perubahan bunyi pada kata gabungan.'}</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div class="p-3.5 rounded-2xl bg-slate-900 border border-slate-800 flex items-center justify-between gap-2 shadow-lg">
        <button onclick="window.rateCurrentKanji('need_review')" class="flex-1 py-2.5 px-3 rounded-xl bg-red-600/20 hover:bg-red-600/40 border border-red-500/40 text-red-300 font-bold text-xs transition-all active:scale-95">🔴 Susah (1)</button>
        <button onclick="window.rateCurrentKanji('hesitant')" class="flex-1 py-2.5 px-3 rounded-xl bg-amber-500/20 hover:bg-amber-500/40 border border-amber-500/40 text-amber-300 font-bold text-xs transition-all active:scale-95">🟡 Ragu (2)</button>
        <button onclick="window.rateCurrentKanji('mastered')" class="flex-1 py-2.5 px-3 rounded-xl bg-emerald-600/20 hover:bg-emerald-600/40 border border-emerald-500/40 text-emerald-300 font-bold text-xs transition-all active:scale-95">🟢 Hafal (3)</button>
      </div>

      <div class="flex items-center justify-between gap-3">
        <button onclick="window.prevKanjiCard()" class="flex-1 py-2.5 rounded-xl border border-slate-700 bg-slate-800 hover:bg-slate-700 text-slate-200 font-bold text-xs active:scale-95">⬅️ Sebelumnya (A)</button>
        <button onclick="window.flipKanjiCard()" class="px-4 py-2.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-black text-xs active:scale-95">👁️ Balik (Spasi)</button>
        <button onclick="window.nextKanjiCard()" class="flex-1 py-2.5 rounded-xl border border-slate-700 bg-slate-800 hover:bg-slate-700 text-slate-200 font-bold text-xs active:scale-95">Selanjutnya (D) ➔</button>
      </div>
    </div>

    <!-- Right Column: Canvas -->
    <div class="bg-slate-900/95 border border-slate-800 rounded-3xl p-5 md:p-6 shadow-2xl flex flex-col justify-between space-y-4">
      <div>
        <div class="flex items-center justify-between border-b border-slate-800 pb-3">
          <div>
            <div class="text-xs text-amber-400 font-bold">🖌️ Kanvas Latihan Menulis (Genkouyoushi ⊞)</div>
            <div class="text-xs text-slate-400 mt-0.5">Tulis pakai Mouse / Jari, lalu tekan Auto-Correct.</div>
          </div>
          <div class="flex items-center gap-2">
            <button onclick="window.toggleGhostGuide()" id="btnToggleGhost" class="px-3 py-1.5 rounded-xl text-xs font-bold border ${cfg.showGhost ? 'bg-amber-500/20 text-amber-300 border-amber-500/40' : 'bg-slate-800 text-slate-400 border-slate-700'}">${cfg.showGhost ? '👻 Bayangan: ON' : '👻 Bayangan: OFF'}</button>
            <button onclick="window.clearKanjiCanvas()" class="px-3 py-1.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 border border-slate-700 text-xs font-bold">🧹 Bersihkan</button>
          </div>
        </div>
        <div class="flex items-center justify-center pt-4 pb-2">
          <div class="relative w-[280px] h-[280px] sm:w-[310px] sm:h-[310px] rounded-2xl overflow-hidden border-2 border-red-500/40 bg-slate-950 shadow-inner">
            <div id="kanjiGhostUnderlay" class="absolute inset-0 flex items-center justify-center pointer-events-none select-none transition-opacity duration-300 ${cfg.showGhost ? 'opacity-20' : 'opacity-0'}">
              <span class="text-[200px] sm:text-[230px] font-black text-red-400 nihongo leading-none">${item.k}</span>
            </div>
            <div id="kanjiCompareOverlay" class="absolute inset-0 flex items-center justify-center pointer-events-none select-none transition-opacity duration-300 opacity-0 bg-slate-950/70">
              <span class="text-[200px] sm:text-[230px] font-black text-emerald-400 nihongo leading-none">${item.k}</span>
            </div>
            <canvas id="kanjiCanvas" width="310" height="310" class="absolute inset-0 w-full h-full cursor-crosshair touch-none z-10"></canvas>
          </div>
        </div>
      </div>
      <div id="kanjiAutoCorrectResultBox" class="hidden"></div>
      <div class="space-y-3 pt-2 border-t border-slate-800">
        <div class="flex flex-wrap items-center justify-between gap-2">
          <div class="flex items-center gap-2">
            <button onclick="window.undoKanjiStroke()" class="px-3 py-1.5 rounded-xl bg-slate-800 hover:bg-slate-700 border border-slate-700 text-slate-300 text-xs font-bold">↩️ Undo</button>
            <button onclick="window.toggleKanjiComparison()" id="btnCompareKanji" class="px-3 py-1.5 rounded-xl bg-slate-800 hover:bg-slate-700 border border-slate-700 text-slate-300 text-xs font-bold">👁️ Cetakan</button>
          </div>
          <button onclick="window.autoCorrectFlashcardDrawing()" class="px-4 py-2 rounded-xl bg-gradient-to-r from-red-600 via-rose-600 to-amber-600 hover:from-red-500 hover:to-amber-500 text-white font-extrabold text-xs shadow-lg active:scale-95 border border-amber-400/40">🤖 Periksa Otomatis (Auto-Correct)</button>
        </div>
      </div>
    </div>
  `;

  setTimeout(() => { window.setupKanjiCanvas('kanjiCanvas'); }, 50);
};

/**
 * =========================================================================
 * MODE 1B: KUIS CEPAT KANJI (INSTANT AUTO-KOREKSI + PEMAHAMAN SAAT SALAH)
 * =========================================================================
 */
window.startKanjiQuickQuiz = function(levelFilter = 'DAILY', count = 10, onlyWrong = false) {
  window.kanjiCardConfig.activeView = 'quick_quiz';
  const all = window.KANJI_103_DATA || [];
  let source = all;
  if (onlyWrong && window.kanjiQuickQuizState.wrongQuestions.length > 0) {
    window.kanjiQuickQuizState.questions = JSON.parse(JSON.stringify(window.kanjiQuickQuizState.wrongQuestions));
    window.kanjiQuickQuizState.userAnswers = {};
    window.kanjiQuickQuizState.onlyWrongMode = true;
    window.renderKanjiQuickQuizUI();
    return;
  }

  if (levelFilter === 'DAILY') source = window.getDailyKanjiItems();
  else if (levelFilter === 'N5') source = all.filter(x => getKanjiLevel(x) === 'N5');
  else if (levelFilter === 'N4') source = all.filter(x => getKanjiLevel(x) === 'N4');

  const picked = source.slice().sort(() => 0.5 - Math.random()).slice(0, Math.min(count, source.length));
  const questions = picked.map((item, idx) => {
    const mode = idx % 2 === 0 ? 'meaning' : 'reading';
    const distPool = all.filter(x => x.k !== item.k && getKanjiLevel(x) === getKanjiLevel(item)).sort(() => 0.5 - Math.random());
    const distractors = [];
    for (const d of distPool) {
      const label = mode === 'meaning' ? d.m : `${d.kun !== '-' && d.kun ? d.kun : d.on}`;
      const correctLabel = mode === 'meaning' ? item.m : `${item.kun !== '-' && item.kun ? item.kun : item.on}`;
      if (label && label !== correctLabel && !distractors.some(x => x.label === label)) {
        distractors.push({ label, kanji: d.k, meaning: d.m, on: d.on, kun: d.kun });
      }
      if (distractors.length >= 3) break;
    }
    const correctLabel = mode === 'meaning' ? item.m : `${item.kun !== '-' && item.kun ? item.kun : item.on}`;
    const opts = [{ label: correctLabel, kanji: item.k, meaning: item.m, on: item.on, kun: item.kun, isAns: true }, ...distractors.map(x => Object.assign({}, x, { isAns: false }))].sort(() => 0.5 - Math.random());
    const ansIdx = opts.findIndex(o => o.isAns);
    return {
      idx, mode, item, opts, ans: ansIdx, level: getKanjiLevel(item)
    };
  });

  window.kanjiQuickQuizState = {
    questions, userAnswers: {}, levelFilter, count, onlyWrongMode: false, wrongQuestions: []
  };
  window.renderKanjiQuickQuizUI();
};

window.answerKanjiQuickQuiz = function(qIdx, optIdx) {
  const st = window.kanjiQuickQuizState;
  if (st.userAnswers[qIdx] !== undefined) return; // locked after instant check
  st.userAnswers[qIdx] = optIdx;
  const q = st.questions[qIdx];
  if (optIdx === q.ans) {
    window.kanjiUserStatus[q.item.k] = 'mastered';
    markDailyKanjiDone(q.item.k);
  } else {
    window.kanjiUserStatus[q.item.k] = 'need_review';
    if (!st.wrongQuestions.some(w => w.item.k === q.item.k)) st.wrongQuestions.push(q);
  }
  saveKanjiStorage();
  window.renderKanjiQuickQuizUI();
};

window.renderKanjiQuickQuizUI = function() {
  const container = document.getElementById('kanjiFlashcardContainer');
  if (!container) return;
  const st = window.kanjiQuickQuizState;
  const total = st.questions.length;
  const answered = Object.keys(st.userAnswers).length;
  let correct = 0, wrong = 0;
  st.questions.forEach((q, i) => {
    if (st.userAnswers[i] !== undefined) {
      if (st.userAnswers[i] === q.ans) correct++;
      else wrong++;
    }
  });
  const score = total > 0 ? Math.round((correct / total) * 100) : 0;

  const letters = ['A', 'B', 'C', 'D'];
  const cardsHtml = st.questions.map((q, qIdx) => {
    const choice = st.userAnswers[qIdx];
    const isAnswered = choice !== undefined;
    const isCorrect = isAnswered && choice === q.ans;
    const chosenObj = isAnswered ? q.opts[choice] : null;
    const correctObj = q.opts[q.ans];
    const borderCls = !isAnswered ? 'border-slate-800' : (isCorrect ? 'border-emerald-500/60 bg-emerald-950/15' : 'border-red-500/60 bg-red-950/15');

    const optsHtml = q.opts.map((o, oi) => {
      let cls = 'border-slate-800 hover:border-amber-500/50 bg-slate-900/70 text-slate-200 cursor-pointer';
      let badgeCls = 'bg-slate-800 text-slate-400';
      if (isAnswered) {
        cls = 'border-slate-800 bg-slate-900/40 text-slate-500 cursor-default';
        if (oi === q.ans) {
          cls = 'border-emerald-500 bg-emerald-950/50 text-emerald-200 font-bold ring-1 ring-emerald-500/50';
          badgeCls = 'bg-emerald-500 text-slate-950 font-black';
        } else if (oi === choice) {
          cls = 'border-red-500 bg-red-950/50 text-red-300 line-through';
          badgeCls = 'bg-red-500 text-white font-black';
        }
      }
      return `
        <button ${isAnswered ? 'disabled' : ''} onclick="window.answerKanjiQuickQuiz(${qIdx}, ${oi})" class="flex items-center gap-3 p-3.5 rounded-xl border ${cls} text-left transition-all">
          <span class="w-6 h-6 rounded-lg ${badgeCls} flex items-center justify-center text-xs shrink-0">${letters[oi]}</span>
          <span class="text-sm md:text-base ${q.mode === 'reading' ? 'nihongo' : ''}">${o.label}</span>
        </button>`;
    }).join('');

    let feedbackHtml = '';
    if (isAnswered) {
      const safeRead = (`On: ${q.item.on || '-'} | Kun: ${q.item.kun || '-'}`).replace(/'/g, '');
      const safeMean = String(q.item.m || '').replace(/'/g, '');
      const safeNote = String(q.item.trap || q.item.tip || '').replace(/'/g, '');
      if (isCorrect) {
        feedbackHtml = `
          <div class="mt-3 p-3 rounded-xl bg-emerald-950/40 border border-emerald-500/30 text-xs text-emerald-200 flex flex-wrap items-center justify-between gap-2">
            <div>✅ <b>Tepat!</b> 「${q.item.k}」 = <b>${q.item.m}</b> • On: <span class="nihongo text-sky-300">${q.item.on || '-'}</span> | Kun: <span class="nihongo text-emerald-300">${q.item.kun || '-'}</span></div>
          </div>`;
      } else {
        feedbackHtml = `
          <div class="mt-3 p-4 rounded-xl bg-red-950/40 border border-red-500/40 text-xs space-y-2">
            <div class="font-black text-red-300 text-sm">🚨 Koreksi &amp; Pemahaman Sensei (Biar Gak Salah Lagi!)</div>
            <div class="p-2.5 rounded-lg bg-slate-950/80 border border-red-500/30 text-red-200">
              ❌ <b>Kenapa pilihanmu salah?</b> Kamu memilih <b>「${chosenObj.label}」</b> — itu sebenarnya milik kanji <b class="nihongo text-amber-300 text-sm">「${chosenObj.kanji}」</b> (Arti: ${chosenObj.meaning} | Kun: ${chosenObj.kun || '-'} | On: ${chosenObj.on || '-'}).
            </div>
            <div class="p-2.5 rounded-lg bg-emerald-950/50 border border-emerald-500/30 text-emerald-200 space-y-1">
              <div>✅ <b>Jawaban Benar untuk 「${q.item.k}」 (${q.level}):</b> <b>${correctObj.label}</b></div>
              <div>• Arti: <b class="text-white">${q.item.m}</b> • Kunyomi: <b class="nihongo text-emerald-300">${q.item.kun || '-'}</b> • Onyomi: <b class="nihongo text-sky-300">${q.item.on || '-'}</b></div>
              ${(q.item.vocab && q.item.vocab.length) ? `<div>• Contoh kata: <span class="nihongo text-amber-200">${q.item.vocab.slice(0, 2).join(' • ')}</span></div>` : ''}
              ${q.item.trap ? `<div class="text-amber-300">⚠️ Tips Ingat: ${q.item.trap}</div>` : ''}
            </div>
            <div class="flex justify-end">
              <button onclick="window.saveItemToAnkiSRS('${q.item.k}', '${safeRead}', '${safeMean}', '${safeNote}')" class="px-3 py-1.5 rounded-lg bg-indigo-600 hover:bg-indigo-500 text-white font-bold text-[11px]">➕ Simpan ke Anki SRS</button>
            </div>
          </div>`;
      }
    }

    return `
      <div class="bg-slate-900/95 border ${borderCls} rounded-2xl p-5 shadow-xl space-y-3">
        <div class="flex items-center justify-between border-b border-slate-800 pb-2.5">
          <div class="flex items-center gap-2">
            <span class="text-xs font-mono font-bold bg-slate-800 text-slate-300 px-2.5 py-1 rounded-lg">No. ${qIdx + 1}/${total}</span>
            <span class="text-xs font-black px-2 py-0.5 rounded ${q.level === 'N4' ? 'bg-sky-500/20 text-sky-300' : 'bg-emerald-500/20 text-emerald-300'}">${q.level}</span>
            <span class="text-xs text-slate-400">${q.mode === 'meaning' ? 'Tebak Arti Kanji' : 'Tebak Cara Baca Kanji'}</span>
          </div>
          ${isAnswered ? (isCorrect ? '<span class="text-xs font-bold text-emerald-400">✓ Benar</span>' : '<span class="text-xs font-bold text-red-400">✗ Salah • Masuk Daftar Review</span>') : '<span class="text-xs text-amber-400">⚡ Cek Otomatis</span>'}
        </div>
        <div class="flex items-center gap-4 py-1">
          <div class="text-6xl font-black text-white nihongo bg-slate-950 border border-slate-800 rounded-2xl w-24 h-24 flex items-center justify-center shrink-0">${q.item.k}</div>
          <div class="space-y-1">
            <div class="text-sm font-bold text-slate-200">${q.mode === 'meaning' ? 'Apa arti dari Kanji di samping?' : 'Bagaimana cara baca (Kunyomi/Onyomi) Kanji ini?'}</div>
            <div class="text-xs text-slate-400">Kategori: ${q.item.cat} • ${q.item.strokes} coretan</div>
          </div>
        </div>
        <div class="grid grid-cols-1 sm:grid-cols-2 gap-2.5">${optsHtml}</div>
        ${feedbackHtml}
      </div>`;
  }).join('');

  container.innerHTML = `
    <div class="space-y-5 max-w-4xl mx-auto">
      <div class="bg-slate-900/95 border border-slate-800 rounded-2xl overflow-hidden shadow-2xl">
        <div class="h-3 bg-gradient-to-r from-emerald-500 via-teal-500 to-sky-500"></div>
        <div class="p-5 md:p-6 space-y-4">
          <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div>
              <span class="px-2.5 py-0.5 rounded-full text-[11px] font-black bg-emerald-500/20 text-emerald-300 border border-emerald-500/40">⚡ MODE KOREKSI OTOMATIS</span>
              <h1 class="text-xl md:text-2xl font-black text-white mt-1">⚡ Kuis Cepat Kanji N5 &amp; N4 ${st.onlyWrongMode ? '(Drill Salah Saja)' : ''}</h1>
              <p class="text-xs text-slate-400">Setiap jawaban langsung dikoreksi &amp; dijelaskan perbedaannya biar tidak ketukar lagi.</p>
            </div>
            <button onclick="window.kanjiCardConfig.activeView='flashcard'; window.renderKanjiFlashcardUI();" class="px-3.5 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 border border-slate-700 text-amber-300 font-bold text-xs shrink-0">🎴 Kembali ke Flashcard</button>
          </div>
          <div class="flex flex-wrap items-center gap-2">
            <button onclick="window.startKanjiQuickQuiz('DAILY', 10)" class="px-3 py-1.5 rounded-xl text-xs font-bold ${st.levelFilter === 'DAILY' ? 'bg-rose-600 text-white' : 'bg-slate-800 text-slate-300 border border-slate-700'}">📅 Misi Harian (10)</button>
            <button onclick="window.startKanjiQuickQuiz('N5', 15)" class="px-3 py-1.5 rounded-xl text-xs font-bold ${st.levelFilter === 'N5' ? 'bg-emerald-600 text-white' : 'bg-slate-800 text-slate-300 border border-slate-700'}">📗 Kuis N5 (15)</button>
            <button onclick="window.startKanjiQuickQuiz('N4', 15)" class="px-3 py-1.5 rounded-xl text-xs font-bold ${st.levelFilter === 'N4' ? 'bg-sky-600 text-white' : 'bg-slate-800 text-slate-300 border border-slate-700'}">📘 Kuis N4 (15)</button>
            <button onclick="window.startKanjiQuickQuiz('ALL', 20)" class="px-3 py-1.5 rounded-xl text-xs font-bold ${st.levelFilter === 'ALL' ? 'bg-amber-500 text-slate-950' : 'bg-slate-800 text-slate-300 border border-slate-700'}">🌟 Campuran N5+N4 (20)</button>
            ${st.wrongQuestions.length > 0 ? `<button onclick="window.startKanjiQuickQuiz(window.kanjiQuickQuizState.levelFilter, 10, true)" class="px-3 py-1.5 rounded-xl text-xs font-black bg-red-600 hover:bg-red-500 text-white">🔥 Latih Ulang ${st.wrongQuestions.length} Yang Salah</button>` : ''}
          </div>
          <div class="flex items-center justify-between text-xs bg-slate-950/70 p-3 rounded-xl border border-slate-800">
            <span class="text-slate-300">Terjawab: <b>${answered}/${total}</b> • Benar: <b class="text-emerald-400">${correct}</b> • Salah: <b class="text-red-400">${wrong}</b></span>
            <span class="text-amber-400 font-black">Skor: ${score}/100</span>
          </div>
        </div>
      </div>
      <div class="space-y-4">${cardsHtml}</div>
    </div>
  `;
};

/**
 * =========================================================================
 * MODE 2: TEST PEMAHAMAN & CARA NULIS KANJI (N5 + N4 WRITING CHALLENGE)
 * =========================================================================
 */
window.startWritingChallengeQuiz = function(numQuestions = 15, levelFilter = 'ALL') {
  window.kanjiCardConfig.activeView = 'writing_quiz';
  const allPrompts = window.KANJI_WRITING_PROMPTS || [];
  const db = window.KANJI_103_DATA || [];

  let filteredPrompts = allPrompts;
  if (levelFilter === 'N5') {
    filteredPrompts = allPrompts.filter(p => (p.level || 'N5') === 'N5');
  } else if (levelFilter === 'N4') {
    filteredPrompts = allPrompts.filter(p => p.level === 'N4');
  } else if (levelFilter === 'DAILY') {
    const dailyKeys = new Set(window.getDailyKanjiItems().map(x => x.k));
    const matched = allPrompts.filter(p => dailyKeys.has(p.k));
    filteredPrompts = matched.length >= 5 ? matched : allPrompts;
  }

  const count = numQuestions === 'all' ? filteredPrompts.length : Math.min(parseInt(numQuestions) || 15, filteredPrompts.length);
  const shuffled = filteredPrompts.slice().sort(() => 0.5 - Math.random()).slice(0, count);

  const questions = shuffled.map((q, idx) => {
    const meta = db.find(item => item.k === q.k) || { strokes: 5, tip: 'Ikuti urutan baku Kakijun', m: '', on: '', kun: '', vocab: [], level: q.level || 'N5' };
    return {
      id: idx + 1, k: q.k, prompt: q.prompt, target: q.target, hint: q.hint, bab: q.bab,
      level: q.level || meta.level || 'N5',
      strokes: meta.strokes, tip: meta.tip, vocab: meta.vocab || [],
      m: meta.m || '', on: meta.on || '', kun: meta.kun || ''
    };
  });

  window.kanjiWritingQuizState = {
    questions, currentIndex: 0, userAnswers: {}, numQuestions: count, levelFilter, isUnlocked: false, submitted: false
  };
  window.renderWritingQuizUI();
};

window.renderWritingQuizUI = function() {
  const container = document.getElementById('kanjiFlashcardContainer');
  if (!container) return;
  const st = window.kanjiWritingQuizState;
  const total = st.questions.length;
  if (st.submitted) { window.renderWritingQuizSummary(); return; }
  if (!total) { window.startWritingChallengeQuiz(15, 'ALL'); return; }

  const currentQ = st.questions[st.currentIndex];
  const userAns = st.userAnswers[st.currentIndex];
  const isUnlocked = st.isUnlocked || (userAns !== undefined);

  const answeredCount = Object.keys(st.userAnswers).length;
  const correctCount = Object.values(st.userAnswers).filter(a => a.isCorrect).length;
  const totalScoreEarned = Math.round((correctCount / total) * 100);

  let progressBarsHtml = st.questions.map((q, idx) => {
    const a = st.userAnswers[idx];
    let col = a ? (a.isCorrect ? 'bg-emerald-500' : 'bg-red-500') : (idx === st.currentIndex ? 'bg-amber-400 ring-2 ring-amber-300' : 'bg-slate-700');
    return `<div class="h-2 flex-1 rounded-full ${col} transition-all"></div>`;
  }).join('');

  let unlockedCardHtml = '';
  if (isUnlocked) {
    const autoResult = userAns ? userAns.autoResult : null;
    const evalText = autoResult ? `
      <div class="p-3.5 rounded-xl border ${autoResult.isCorrect ? 'bg-emerald-950/40 border-emerald-500/40 text-emerald-200' : 'bg-amber-950/40 border-amber-500/40 text-amber-200'} space-y-1">
        <div class="flex items-center justify-between text-xs font-bold">
          <span>🤖 AI Auto-Correct: ${autoResult.statusText}</span>
          <span class="text-white">${autoResult.score} Poin (${autoResult.accuracy}%)</span>
        </div>
        <div class="text-[11px] text-slate-300">• Tarikan coretan: <b class="text-white">${autoResult.userStrokeCount || 0} / ${currentQ.strokes}</b> (${autoResult.strokeFeedback})</div>
      </div>` : '';

    unlockedCardHtml = `
      <div class="p-5 rounded-2xl bg-slate-950/90 border-2 border-emerald-500/50 space-y-4 shadow-2xl">
        <div class="flex items-center justify-between border-b border-slate-800 pb-3">
          <div class="flex items-center gap-3">
            <span class="text-4xl font-black text-emerald-400 nihongo">「 ${currentQ.k} 」</span>
            <div>
              <div class="text-xs text-slate-400 font-semibold">Kanji Benar (${currentQ.level}):</div>
              <div class="text-base font-extrabold text-white">${currentQ.target}</div>
            </div>
          </div>
          <span class="px-2.5 py-1 rounded-lg text-xs font-bold bg-emerald-500/10 text-emerald-300 border border-emerald-500/30">${currentQ.strokes} Coretan</span>
        </div>
        ${evalText}
        <div class="p-3.5 rounded-xl bg-slate-900 border border-slate-800 space-y-1.5">
          <div class="text-xs font-bold text-amber-400">🔢 Panduan Urutan Goresan (Kakijun):</div>
          <div class="text-xs text-slate-200 leading-relaxed">${currentQ.tip}</div>
          <div class="grid grid-cols-2 gap-2 pt-2 text-[11px] text-slate-400 border-t border-slate-800">
            <div>訓読み: <b class="text-emerald-300 nihongo">${currentQ.kun || '-'}</b></div>
            <div>音読み: <b class="text-sky-300 nihongo">${currentQ.on || '-'}</b></div>
          </div>
        </div>
        <div class="grid grid-cols-2 gap-3 pt-1">
          <button onclick="window.rateWritingQuizAnswer(true)" class="py-3 px-4 rounded-xl ${userAns && userAns.isCorrect ? 'bg-emerald-600 ring-2 ring-emerald-300' : 'bg-emerald-600/80 hover:bg-emerald-500'} text-white font-black text-xs active:scale-95">✓ Tulisan Gw Bener</button>
          <button onclick="window.rateWritingQuizAnswer(false)" class="py-3 px-4 rounded-xl ${userAns && !userAns.isCorrect ? 'bg-red-600 ring-2 ring-red-300' : 'bg-red-600/80 hover:bg-red-500'} text-white font-black text-xs active:scale-95">✗ Masih Kurang / Salah</button>
        </div>
      </div>`;
  }

  container.innerHTML = `
    <div class="space-y-5 max-w-5xl mx-auto">
      <div class="bg-slate-900/95 border border-slate-800 rounded-2xl overflow-hidden shadow-2xl">
        <div class="h-3 bg-gradient-to-r from-red-600 via-rose-500 to-amber-500"></div>
        <div class="p-5 md:p-6 space-y-4">
          <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <span class="px-2.5 py-0.5 rounded-full text-[11px] font-black uppercase bg-red-500/20 text-red-300 border border-red-500/40">TEST NULIS KANJI N5 &amp; N4 (149 SOAL)</span>
              <h1 class="text-xl md:text-2xl font-black text-white mt-1">✍️ Test Pemahaman &amp; Nulis Kanji di Kanvas</h1>
              <p class="text-xs text-slate-400">Tulis murni dari ingatan ➔ Buka Kunci &amp; Cek AI Auto-Correct!</p>
            </div>
            <div class="flex flex-wrap items-center gap-2 shrink-0">
              <button onclick="window.startWritingChallengeQuiz(15, 'N5')" class="px-3 py-1.5 rounded-xl text-xs font-bold ${st.levelFilter === 'N5' ? 'bg-emerald-600 text-white' : 'bg-slate-800 text-slate-300 border border-slate-700'}">📗 N5</button>
              <button onclick="window.startWritingChallengeQuiz(15, 'N4')" class="px-3 py-1.5 rounded-xl text-xs font-bold ${st.levelFilter === 'N4' ? 'bg-sky-600 text-white' : 'bg-slate-800 text-slate-300 border border-slate-700'}">📘 N4</button>
              <button onclick="window.startWritingChallengeQuiz(15, 'ALL')" class="px-3 py-1.5 rounded-xl text-xs font-bold ${st.levelFilter === 'ALL' ? 'bg-amber-500 text-slate-950' : 'bg-slate-800 text-slate-300 border border-slate-700'}">🌟 N5+N4</button>
              <button onclick="window.kanjiCardConfig.activeView='flashcard'; window.renderKanjiFlashcardUI();" class="px-3 py-1.5 rounded-xl bg-slate-800 hover:bg-slate-700 border border-slate-700 text-amber-300 font-bold text-xs">🎴 Flashcard</button>
            </div>
          </div>
          <div class="space-y-1.5 pt-1 border-t border-slate-800">
            <div class="flex items-center justify-between text-xs text-slate-400">
              <span>Soal <b class="text-white">${st.currentIndex + 1}</b> / <b class="text-white">${total}</b></span>
              <span>Skor: <b class="text-emerald-400">${totalScoreEarned}</b>/100 (${answeredCount} terjawab)</span>
            </div>
            <div class="flex items-center gap-1.5">${progressBarsHtml}</div>
          </div>
        </div>
      </div>

      <div class="grid grid-cols-1 lg:grid-cols-2 gap-5 items-stretch">
        <div class="bg-slate-900/95 border border-slate-800 rounded-3xl p-6 shadow-2xl flex flex-col justify-between space-y-4">
          <div class="space-y-4">
            <div class="flex items-center justify-between border-b border-slate-800 pb-3">
              <span class="px-2.5 py-1 rounded-lg text-xs font-mono font-bold bg-slate-800 text-slate-300">Soal ${st.currentIndex + 1}/${total}</span>
              <div class="flex items-center gap-2">
                <span class="text-xs font-black px-2 py-0.5 rounded ${currentQ.level === 'N4' ? 'bg-sky-500/20 text-sky-300' : 'bg-emerald-500/20 text-emerald-300'}">${currentQ.level}</span>
                <span class="text-xs font-bold text-red-400 bg-red-500/10 border border-red-500/30 px-2 py-0.5 rounded">${currentQ.bab}</span>
              </div>
            </div>
            <div class="space-y-1.5">
              <div class="text-xs text-slate-400 font-semibold">Tuliskan Kanji untuk bagian dalam kurung:</div>
              <div class="p-4 rounded-2xl bg-slate-950/80 border border-slate-800 text-xl md:text-2xl font-bold text-white nihongo leading-relaxed">${currentQ.prompt}</div>
            </div>
            <div class="p-4 rounded-2xl bg-slate-950/60 border border-slate-800/80 space-y-2">
              <div class="text-lg font-extrabold text-amber-400">Target: ${currentQ.target}</div>
              <div class="text-xs text-slate-400"><b class="text-amber-400">💡 Petunjuk:</b> ${currentQ.hint}</div>
            </div>
            ${unlockedCardHtml}
          </div>
          <div class="flex items-center justify-between gap-3 pt-4 border-t border-slate-800">
            <button onclick="window.prevQuizQuestion()" class="flex-1 py-2.5 rounded-xl border border-slate-700 bg-slate-800 hover:bg-slate-700 text-slate-200 font-bold text-xs">⬅️ Sebelumnya</button>
            <button onclick="window.nextQuizQuestion()" class="flex-1 py-2.5 rounded-xl bg-gradient-to-r from-red-600 to-amber-600 text-white font-extrabold text-xs">${st.currentIndex === total - 1 ? '🏁 Selesai' : 'Berikutnya ➔'}</button>
          </div>
        </div>

        <div class="bg-slate-900/95 border border-slate-800 rounded-3xl p-6 shadow-2xl flex flex-col justify-between space-y-4">
          <div>
            <div class="flex items-center justify-between border-b border-slate-800 pb-3">
              <div>
                <div class="text-xs text-amber-400 font-bold">🖌️ Papan Tulis Uji Mandiri</div>
                <div class="text-xs text-slate-400 mt-0.5">Tulis dari ingatan pakai Mouse / Jari!</div>
              </div>
              <button onclick="window.clearKanjiCanvas()" class="px-3 py-1.5 rounded-xl bg-slate-800 hover:bg-slate-700 border border-slate-700 text-slate-300 text-xs font-bold">🧹 Bersihkan</button>
            </div>
            <div class="flex items-center justify-center pt-4 pb-2">
              <div class="relative w-[280px] h-[280px] sm:w-[310px] sm:h-[310px] rounded-2xl overflow-hidden border-2 border-red-500/40 bg-slate-950 shadow-inner">
                <div id="quizCompareOverlay" class="absolute inset-0 flex items-center justify-center pointer-events-none select-none transition-opacity duration-300 ${isUnlocked ? 'opacity-40' : 'opacity-0'} bg-slate-950/70">
                  <span class="text-[200px] sm:text-[230px] font-black text-emerald-400 nihongo leading-none">${currentQ.k}</span>
                </div>
                <canvas id="quizKanjiCanvas" width="310" height="310" class="absolute inset-0 w-full h-full cursor-crosshair touch-none z-10"></canvas>
              </div>
            </div>
          </div>
          <div class="flex items-center justify-between gap-2 pt-2 border-t border-slate-800">
            <button onclick="window.undoKanjiStroke()" class="px-3.5 py-2.5 rounded-xl bg-slate-800 border border-slate-700 text-slate-300 text-xs font-bold">↩️ Undo</button>
            <button onclick="window.unlockAndEvaluateQuizAnswer()" class="flex-1 py-3 px-4 rounded-xl bg-gradient-to-r from-red-600 via-rose-600 to-amber-600 text-white font-black text-xs shadow-lg border border-amber-400/40">🔓 Buka Kunci &amp; Cek Goresan</button>
          </div>
        </div>
      </div>
    </div>
  `;

  setTimeout(() => { window.setupKanjiCanvas('quizKanjiCanvas'); }, 50);
};

window.unlockAndEvaluateQuizAnswer = function() {
  const canvas = document.getElementById('quizKanjiCanvas');
  const st = window.kanjiWritingQuizState;
  const currentQ = st.questions[st.currentIndex];
  if (!canvas || !currentQ) return;
  const autoResult = window.evaluateKanjiHandwriting(window.kanjiStrokesHistory, canvas, currentQ.k, currentQ.strokes);
  st.isUnlocked = true;
  if (!st.userAnswers[st.currentIndex]) {
    st.userAnswers[st.currentIndex] = { isCorrect: autoResult.isCorrect, score: autoResult.isCorrect ? 10 : 0, accuracy: autoResult.accuracy, autoResult };
    if (autoResult.isCorrect) {
      window.kanjiUserStatus[currentQ.k] = 'mastered';
      markDailyKanjiDone(currentQ.k);
      saveKanjiStorage();
    }
  }
  const overlay = document.getElementById('quizCompareOverlay');
  if (overlay) overlay.classList.replace('opacity-0', 'opacity-40');
  window.renderWritingQuizUI();
};

window.rateWritingQuizAnswer = function(isCorrect) {
  const st = window.kanjiWritingQuizState;
  const currentQ = st.questions[st.currentIndex];
  if (!currentQ) return;
  const prev = st.userAnswers[st.currentIndex] || {};
  st.userAnswers[st.currentIndex] = {
    isCorrect, score: isCorrect ? 10 : 0, accuracy: isCorrect ? (prev.accuracy || 85) : (prev.accuracy || 40),
    autoResult: prev.autoResult || null, manualChoice: isCorrect
  };
  window.kanjiUserStatus[currentQ.k] = isCorrect ? 'mastered' : 'need_review';
  if (isCorrect) markDailyKanjiDone(currentQ.k);
  saveKanjiStorage();
  window.renderWritingQuizUI();
};

window.nextQuizQuestion = function() {
  const st = window.kanjiWritingQuizState;
  if (st.currentIndex < st.questions.length - 1) {
    st.currentIndex++; st.isUnlocked = false; window.kanjiStrokesHistory = [];
    window.renderWritingQuizUI();
  } else {
    st.submitted = true;
    window.renderWritingQuizSummary();
  }
};

window.prevQuizQuestion = function() {
  const st = window.kanjiWritingQuizState;
  if (st.currentIndex > 0) {
    st.currentIndex--; st.isUnlocked = false; window.kanjiStrokesHistory = [];
    window.renderWritingQuizUI();
  }
};

window.renderWritingQuizSummary = function() {
  const container = document.getElementById('kanjiFlashcardContainer');
  if (!container) return;
  const st = window.kanjiWritingQuizState;
  const total = st.questions.length;
  let correctCount = 0;
  const wrongQuestions = [];
  st.questions.forEach((q, idx) => {
    const a = st.userAnswers[idx];
    if (a && a.isCorrect) correctCount++;
    else wrongQuestions.push(q);
  });
  const finalScore = total ? Math.round((correctCount / total) * 100) : 0;
  const isPassed = finalScore >= 70;
  const wrongListHtml = wrongQuestions.length ? `
    <div class="space-y-2 pt-2">
      <div class="text-xs font-bold text-red-400">Daftar Kanji yang Perlu Dilatih Ulang:</div>
      <div class="grid grid-cols-1 sm:grid-cols-2 gap-2">
        ${wrongQuestions.map(q => `
          <div class="p-3 rounded-xl bg-slate-950/80 border border-slate-800 flex items-center justify-between gap-2">
            <div class="flex items-center gap-2.5">
              <span class="text-2xl font-black text-white nihongo">「${q.k}」</span>
              <div class="text-xs"><div class="font-bold text-slate-200">${q.target}</div><div class="text-[11px] text-slate-400">${q.level} • ${q.strokes} coretan • ${q.bab}</div></div>
            </div>
          </div>`).join('')}
      </div>
    </div>` : '';

  container.innerHTML = `
    <div class="max-w-3xl mx-auto">
      <div class="bg-slate-900 border border-slate-800 rounded-3xl overflow-hidden shadow-2xl">
        <div class="h-3.5 bg-gradient-to-r ${isPassed ? 'from-emerald-600 to-amber-500' : 'from-red-600 to-amber-500'}"></div>
        <div class="p-6 md:p-8 space-y-5 text-center">
          <div class="text-5xl">${isPassed ? '💮' : '💪'}</div>
          <h2 class="text-2xl font-black text-white">Hasil Test Nulis Kanji (${st.levelFilter})</h2>
          <div class="text-5xl font-black ${isPassed ? 'text-emerald-400' : 'text-amber-400'}">${finalScore} <span class="text-base text-slate-400">/ 100</span></div>
          <div class="text-xs text-slate-300">Benar: <b class="text-emerald-400">${correctCount}</b> • Salah: <b class="text-red-400">${wrongQuestions.length}</b> • Total: ${total}</div>
          <div class="text-left">${wrongListHtml}</div>
          <div class="flex flex-wrap justify-center gap-3 pt-3 border-t border-slate-800">
            <button onclick="window.startWritingChallengeQuiz(15, window.kanjiWritingQuizState.levelFilter)" class="px-5 py-2.5 rounded-xl bg-gradient-to-r from-red-600 to-amber-600 text-white font-bold text-xs">🎲 Ujian Nulis Baru</button>
            <button onclick="window.kanjiCardConfig.activeView='flashcard'; window.renderKanjiFlashcardUI();" class="px-4 py-2.5 rounded-xl bg-slate-800 border border-slate-700 text-slate-200 font-bold text-xs">🎴 Kembali ke Flashcard N5-N4</button>
          </div>
        </div>
      </div>
    </div>`;
};

window.setupKanjiCanvas = function(canvasId = 'kanjiCanvas') {
  const canvas = document.getElementById(canvasId);
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  let isDrawing = false, currentStroke = [];
  const rect = canvas.getBoundingClientRect();
  const dpr = window.devicePixelRatio || 1;
  const w = rect.width || 310, h = rect.height || 310;
  canvas.width = w * dpr; canvas.height = h * dpr;
  ctx.scale(dpr, dpr);
  window.drawGenkouyoushiGrid(ctx, w, h);
  function getPos(e) {
    const r = canvas.getBoundingClientRect();
    const cx = e.clientX || (e.touches && e.touches[0] ? e.touches[0].clientX : 0);
    const cy = e.clientY || (e.touches && e.touches[0] ? e.touches[0].clientY : 0);
    return { x: cx - r.left, y: cy - r.top };
  }
  canvas.addEventListener('pointerdown', e => {
    e.preventDefault(); isDrawing = true; currentStroke = [getPos(e)];
    ctx.beginPath(); ctx.moveTo(currentStroke[0].x, currentStroke[0].y);
    ctx.lineCap = 'round'; ctx.lineJoin = 'round'; ctx.lineWidth = 7; ctx.strokeStyle = '#ef4444';
  });
  canvas.addEventListener('pointermove', e => {
    if (!isDrawing) return; e.preventDefault();
    const p = getPos(e); currentStroke.push(p); ctx.lineTo(p.x, p.y); ctx.stroke();
  });
  const endDraw = e => {
    if (!isDrawing) return; e.preventDefault(); isDrawing = false;
    if (currentStroke.length) window.kanjiStrokesHistory.push(currentStroke);
  };
  canvas.addEventListener('pointerup', endDraw);
  canvas.addEventListener('pointercancel', endDraw);
  window.currentKanjiCanvasCtx = ctx;
  window.currentCanvasWidth = w;
  window.currentCanvasHeight = h;
};

window.drawGenkouyoushiGrid = function(ctx, w, h) {
  ctx.save(); ctx.clearRect(0, 0, w, h);
  ctx.strokeStyle = 'rgba(239, 68, 68, 0.2)'; ctx.lineWidth = 2; ctx.strokeRect(1, 1, w - 2, h - 2);
  ctx.beginPath(); ctx.setLineDash([5, 5]); ctx.strokeStyle = 'rgba(148, 163, 184, 0.15)'; ctx.lineWidth = 1.5;
  ctx.moveTo(0, h / 2); ctx.lineTo(w, h / 2); ctx.moveTo(w / 2, 0); ctx.lineTo(w / 2, h);
  ctx.stroke(); ctx.restore();
};

window.clearKanjiCanvas = function() {
  const canvas = document.getElementById('kanjiCanvas') || document.getElementById('quizKanjiCanvas');
  if (!canvas || !window.currentKanjiCanvasCtx) return;
  window.kanjiStrokesHistory = [];
  window.drawGenkouyoushiGrid(window.currentKanjiCanvasCtx, window.currentCanvasWidth, window.currentCanvasHeight);
  const overlay = document.getElementById('kanjiCompareOverlay') || document.getElementById('quizCompareOverlay');
  if (overlay) { overlay.classList.remove('opacity-100', 'opacity-40'); overlay.classList.add('opacity-0'); }
  const fb = document.getElementById('kanjiAutoCorrectResultBox');
  if (fb) fb.classList.add('hidden');
};

window.undoKanjiStroke = function() {
  if (!window.kanjiStrokesHistory.length || !window.currentKanjiCanvasCtx) return;
  window.kanjiStrokesHistory.pop();
  const ctx = window.currentKanjiCanvasCtx;
  window.drawGenkouyoushiGrid(ctx, window.currentCanvasWidth, window.currentCanvasHeight);
  ctx.save(); ctx.lineCap = 'round'; ctx.lineJoin = 'round'; ctx.lineWidth = 7; ctx.strokeStyle = '#ef4444';
  window.kanjiStrokesHistory.forEach(s => {
    if (!s.length) return;
    ctx.beginPath(); ctx.moveTo(s[0].x, s[0].y);
    for (let i = 1; i < s.length; i++) ctx.lineTo(s[i].x, s[i].y);
    ctx.stroke();
  });
  ctx.restore();
};

window.toggleGhostGuide = function() {
  const cfg = window.kanjiCardConfig;
  cfg.showGhost = !cfg.showGhost;
  const underlay = document.getElementById('kanjiGhostUnderlay');
  const btn = document.getElementById('btnToggleGhost');
  if (underlay) {
    underlay.classList.toggle('opacity-20', cfg.showGhost);
    underlay.classList.toggle('opacity-0', !cfg.showGhost);
  }
  if (btn) {
    btn.className = `px-3 py-1.5 rounded-xl text-xs font-bold border ${cfg.showGhost ? 'bg-amber-500/20 text-amber-300 border-amber-500/40' : 'bg-slate-800 text-slate-400 border-slate-700'}`;
    btn.innerHTML = cfg.showGhost ? '👻 Bayangan: ON' : '👻 Bayangan: OFF';
  }
};

window.toggleKanjiComparison = function() {
  const overlay = document.getElementById('kanjiCompareOverlay');
  const btn = document.getElementById('btnCompareKanji');
  if (!overlay) return;
  const isVis = overlay.classList.contains('opacity-100');
  overlay.classList.toggle('opacity-100', !isVis);
  overlay.classList.toggle('opacity-0', isVis);
  if (btn) btn.className = isVis ? 'px-3 py-1.5 rounded-xl bg-slate-800 border border-slate-700 text-slate-300 text-xs font-bold' : 'px-3 py-1.5 rounded-xl bg-emerald-600 text-white border border-emerald-400 text-xs font-bold';
};

window.switchKanjiSubView = function(view) {
  const fcContainer = document.getElementById('kanjiFlashcardContainer');
  const cbtHeader = document.getElementById('cbtHeaderBar');
  const cbtWork = document.getElementById('cbtWorkspace');
  if (view === 'flashcard' || view === 'writing_quiz' || view === 'quick_quiz') {
    window.kanjiCardConfig.activeView = view;
    if (fcContainer) { fcContainer.classList.remove('hidden'); fcContainer.style.display = 'block'; }
    if (cbtHeader) cbtHeader.style.display = 'none';
    if (cbtWork) cbtWork.style.display = 'none';
    window.initKanjiFlashcardMode(view);
  } else if (view === 'cbt') {
    if (fcContainer) { fcContainer.classList.add('hidden'); fcContainer.style.display = 'none'; }
    if (cbtHeader) cbtHeader.style.display = 'grid';
    if (cbtWork) cbtWork.style.display = 'grid';
    window.currentExamMode = 'kanji_cbt';
    window.timerSeconds = 30 * 60;
    const palHeader = document.getElementById('paletteHeader');
    if (palHeader) {
      palHeader.innerHTML = 'Daftar Soal (35 Soal Kanji) <button onclick="window.switchKanjiSubView(\'writing_quiz\')" class="ml-2 px-2.5 py-1 rounded-lg bg-red-600 hover:bg-red-500 text-white font-black text-xs shadow-md">✍️ Test Nulis Kanji</button>';
    }
    if (typeof window.updateHeaderBadges === 'function') window.updateHeaderBadges();
    if (typeof window.randomizeFreshExam === 'function') window.randomizeFreshExam();
  }
};

window.setupKanjiKeyboardShortcuts = function() {
  if (window.kanjiKeyShortcutsBound) return;
  window.kanjiKeyShortcutsBound = true;
  window.addEventListener('keydown', function(e) {
    const fcContainer = document.getElementById('kanjiFlashcardContainer');
    if (!fcContainer || fcContainer.classList.contains('hidden') || fcContainer.style.display === 'none') return;
    if (['INPUT', 'SELECT', 'TEXTAREA'].includes(e.target.tagName)) return;
    if (window.kanjiCardConfig.activeView === 'flashcard') {
      if (e.code === 'Space' || e.key === 'f' || e.key === 'F') { e.preventDefault(); window.flipKanjiCard(); }
      else if (e.code === 'ArrowRight' || e.key === 'd' || e.key === 'D') { e.preventDefault(); window.nextKanjiCard(); }
      else if (e.code === 'ArrowLeft' || e.key === 'a' || e.key === 'A') { e.preventDefault(); window.prevKanjiCard(); }
      else if (e.key === '1') { e.preventDefault(); window.rateCurrentKanji('need_review'); }
      else if (e.key === '2') { e.preventDefault(); window.rateCurrentKanji('hesitant'); }
      else if (e.key === '3') { e.preventDefault(); window.rateCurrentKanji('mastered'); }
      else if (e.key === 'c' || e.key === 'C') { e.preventDefault(); window.clearKanjiCanvas(); }
      else if (e.key === 'g' || e.key === 'G') { e.preventDefault(); window.toggleGhostGuide(); }
    }
  });
};
