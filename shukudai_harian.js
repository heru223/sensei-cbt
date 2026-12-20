/**
 * SENSEI CBT - SHUKUDAI CERITA HARIAN (作文 / SAKUBUN KARANGAN CERITA N5 -> N4)
 * Bot membuat karangan cerita dalam Bahasa Indonesia setiap hari (dimulai dari Level N5),
 * pengguna menerjemahkan cerita ke Bahasa Jepang (Kanji / Hiragana / Romaji),
 * lalu Sensei mengoreksi kalimat per kalimat & memberi penjelasan mendalam jika salah!
 */

window.SHUKUDAI_STORIES = [
  // =========================================================================
  // LEVEL N5 DASAR (HARI 1 - 4)
  // =========================================================================
  {
    id: "story_n5_01",
    dayNum: 1,
    level: "N5",
    tier: "N5 Dasar",
    title: "Pagi Hari Saya",
    theme: "Rutinitas Harian (Bab 4–6)",
    intro: "Cerita pendek tentang rutinitas pagi dari bangun tidur sampai berangkat kerja/sekolah. Cocok untuk pemanasan N5!",
    sentences: [
      {
        id: "Saya bangun jam 6 setiap pagi.",
        hint: "毎朝 (まいあさ) • 6時に (ろくじに) • 起きます (おきます)",
        idealJp: "<ruby>毎朝<rt>まいあさ</rt></ruby>、6<ruby>時<rt>じ</rt></ruby>に <ruby>起<rt>お</rt></ruby>きます。",
        idealHira: "まいあさ ろくじに おきます",
        idealRomaji: "maiasa rokuji ni okimasu",
        parts: [
          { label: "Setiap pagi (毎朝 / まいあさ)", any: ["毎朝", "まいあさ"], tip: "'Setiap pagi' = 「毎朝 (まいあさ)」." },
          { label: "Jam 6 + に (6時に / ろくじに)", any: ["6時に", "６時に", "六時に", "ろくじに"], tip: "Waktu spesifik (jam) WAJIB diikuti partikel 「に」 -> 「6時に (ろくじに)」!" },
          { label: "Bangun (起きます / おきます)", any: ["起きます", "起きて", "おきて", "おきます", "起きる", "おきる"], tip: "'Bangun tidur' = 「起きます (おきます)」." }
        ],
        traps: [
          { bad: ["6時で", "ろくじで", "六時で"], msg: "SALAH PARTIKEL WAKTU! Untuk jam/waktu spesifik wajib pakai 「に」 (6時に), BUKAN 「で」!" },
          { bad: ["起きました", "おきました"], msg: "Karena ada 'setiap pagi' (kebiasaan rutin), pakai bentuk sekarang 「起きます」, bukan lampau 「起きました」!" }
        ],
        note: "Waktu spesifik (jam, hari, tanggal) memakai partikel に, sedangkan 毎朝 (setiap pagi) tidak perlu に."
      },
      {
        id: "Saya makan roti dan minum kopi.",
        hint: "パン • 食べて (たべて) atau 食べます • コーヒー • 飲みます (のみます)",
        idealJp: "パンを <ruby>食<rt>た</rt></ruby>べて、コーヒーを <ruby>飲<rt>の</rt></ruby>みます。",
        idealHira: "ぱんを たべて こーひーを のみます",
        idealRomaji: "pan wo tabete koohii wo nomimasu",
        parts: [
          { label: "Roti (パンを)", any: ["パンを", "ぱんを", "パン", "ぱん"], tip: "'Roti' = 「パン (を)」." },
          { label: "Makan (食べて / 食べます)", any: ["食べて", "たべて", "食べます", "たべます"], tip: "'Makan' = 「食べて (たべて)」 (untuk menyambung 2 aksi) atau 「食べます」." },
          { label: "Kopi (コーヒーを)", any: ["コーヒーを", "こーひーを", "コーヒー", "こーひー"], tip: "'Kopi' = 「コーヒー (を)」." },
          { label: "Minum (飲みます / のみます)", any: ["飲みます", "飲んで", "のんで", "のみます", "飲む", "のむ"], tip: "'Minum' = 「飲みます (のみます)」." }
        ],
        traps: [
          { bad: ["パンとコーヒーを食べます", "ぱんとこーひーをたべます"], msg: "Hati-hati! Kopi itu DIMINUM (飲みます), bukan dimakan (食べます)! Pisahkan: 「パンを食べて、コーヒーを飲みます」." }
        ],
        note: "Menyambung 2 kegiatan berurutan ('makan lalu minum') paling natural memakai bentuk て: 食べて、飲みます."
      },
      {
        id: "Jam 7 saya pergi ke perusahaan naik kereta.",
        hint: "7時に (しちじに) • 電車で (でんしゃで) • 会社へ (かいしゃへ) • 行きます (いきます)",
        idealJp: "7<ruby>時<rt>じ</rt></ruby>に <ruby>電車<rt>でんしゃ</rt></ruby>で <ruby>会社<rt>かいしゃ</rt></ruby>へ <ruby>行<rt>い</rt></ruby>きます。",
        idealHira: "しちじに でんしゃで かいしゃへ いきます",
        idealRomaji: "shichiji ni densha de kaisha e ikimasu",
        parts: [
          { label: "Jam 7 (7時に / しちじに)", any: ["7時に", "７時に", "七時に", "しちじに", "ななじに"], tip: "'Jam 7' = 「7時に (しちじに)」." },
          { label: "Naik kereta (電車で / でんしゃで)", any: ["電車で", "でんしゃで"], tip: "Alat transportasi untuk pergi wajib memakai partikel 「で」 -> 「電車で (でんしゃで)」!" },
          { label: "Ke perusahaan (会社へ / 会社に)", any: ["会社へ", "かいしゃへ", "会社に", "かいしゃに"], tip: "'Ke perusahaan/kantor' = 「会社へ」 atau 「会社に」." },
          { label: "Pergi (行きます / いきます)", any: ["行きます", "行って", "いって", "いきます", "行く", "いく"], tip: "'Pergi' = 「行きます (いきます)」." }
        ],
        traps: [
          { bad: ["電車に会社", "でんしゃにかいしゃ"], msg: "SALAH PARTIKEL TRANSPORTASI! 'Pergi naik/menggunakan kereta' memakai 「で」 (電車で行きます), bukan 「に」!" }
        ],
        note: "Pola transportasi: Kendaraan + で + Tujuan + へ/に + 行きます."
      },
      {
        id: "Pekerjaan dimulai dari jam 8 sampai jam 5.",
        hint: "仕事は (しごとは) • 8時から (はちじから) • 5時まで (ごじまで) • です",
        idealJp: "<ruby>仕事<rt>しごと</rt></ruby>は 8<ruby>時<rt>じ</rt></ruby>から 5<ruby>時<rt>じ</rt></ruby>までです。",
        idealHira: "しごとは はちじから ごじまでです",
        idealRomaji: "shigoto wa hachiji kara goji made desu",
        parts: [
          { label: "Pekerjaan (仕事は / しごとは)", any: ["仕事は", "しごとは", "仕事", "しごと"], tip: "'Pekerjaan' = 「仕事は (しごとは)」." },
          { label: "Dari jam 8 (8時から / はちじから)", any: ["8時から", "８時から", "八時から", "はちじから"], tip: "'Dari jam 8' = 「8時から (はちじから)」." },
          { label: "Sampai jam 5 (5時まで / ごじまで)", any: ["5時まで", "５時まで", "五時まで", "ごじまで"], tip: "'Sampai jam 5' = 「5時まで (ごじまで)」." }
        ],
        traps: [
          { bad: ["8時まで5時から", "はちじまでごじから"], msg: "TERBALIK! 「から」 = DARI (awal), 「まで」 = SAMPAI (akhir) -> 「8時から5時まで」!" }
        ],
        note: "Rentang waktu: Awal + から + Akhir + まで + です."
      },
      {
        id: "Saya pulang ke rumah jam 6 sore.",
        hint: "夕方 / 午後6時に • 家へ (うちへ / いえへ) • 帰ります (かえります)",
        idealJp: "<ruby>午後<rt>ごご</rt></ruby>6<ruby>時<rt>じ</rt></ruby>に <ruby>家<rt>うち</rt></ruby>へ <ruby>帰<rt>かえ</rt></ruby>ります。",
        idealHira: "ごごろくじに うちへ かえります",
        idealRomaji: "gogo rokuji ni uchi e kaerimasu",
        parts: [
          { label: "Jam 6 (6時に / ろくじに)", any: ["6時に", "６時に", "六時に", "ろくじに"], tip: "'Jam 6' = 「(午後)6時に」." },
          { label: "Ke rumah (家へ / 家に / うちへ / いえへ)", any: ["家へ", "家に", "うちへ", "うちに", "いえへ", "いえに"], tip: "'Ke rumah' = 「家へ (うちへ / いえへ)」." },
          { label: "Pulang (帰ります / かえります)", any: ["帰ります", "帰って", "かえって", "かえります", "帰る", "かえる"], tip: "'Pulang' = 「帰ります (かえります)」." }
        ],
        traps: [
          { bad: ["行きます", "行って", "いって", "いきます"], msg: "Untuk 'pulang ke rumah' gunakan 「帰ります (かえります)」, bukan 「行きます」 (pergi)!" }
        ],
        note: "帰ります (かえります) khusus untuk pulang ke rumah/negara asal."
      }
    ]
  },

  {
    id: "story_n5_02",
    dayNum: 2,
    level: "N5",
    tier: "N5 Dasar",
    title: "Kemarin di Perpustakaan",
    theme: "Kalimat Lampau & Partikel で/と (Bab 5–7)",
    intro: "Menceritakan kejadian kemarin saat belajar di perpustakaan bersama teman. Latih akhiran lampau 〜ました!",
    sentences: [
      {
        id: "Kemarin adalah hari Minggu.",
        hint: "昨日 (きのう) • 日曜日 (にちようび) • でした (lampau Kata Benda!)",
        idealJp: "<ruby>昨日<rt>きのう</rt></ruby>は <ruby>日曜日<rt>にちようび</rt></ruby>でした。",
        idealHira: "きのうは にちようびでした",
        idealRomaji: "kinou wa nichiyoubi deshita",
        parts: [
          { label: "Kemarin (昨日は / きのうは)", any: ["昨日は", "きのうは", "昨日", "きのう"], tip: "'Kemarin' = 「昨日 (きのう)」." },
          { label: "Hari Minggu (日曜日 / にちようび)", any: ["日曜日", "にちようび"], tip: "'Hari Minggu' = 「日曜日 (にちようび)」." },
          { label: "Bentuk lampau です -> でした", any: ["でした", "だった"], tip: "Karena 'kemarin' (lampau), です wajib berubah menjadi 「でした」!" }
        ],
        traps: [
          { bad: ["日曜日です", "にちようびです"], exceptIf: ["でした"], msg: "SALAH TENSE! Kemarin adalah waktu LAMPAU -> 「です」 wajib jadi 「でした」 (日曜日でした)!" }
        ],
        note: "Lampau dari Kata Benda + です adalah でした (日曜日でした)."
      },
      {
        id: "Saya pergi ke perpustakaan bersama teman.",
        hint: "友達と (ともだちと) • 図書館へ (としょかんへ) • 行きました (いきました)",
        idealJp: "<ruby>友達<rt>ともだち</rt></ruby>と <ruby>図書館<rt>としょかん</rt></ruby>へ <ruby>行<rt>い</rt></ruby>きました。",
        idealHira: "ともだちと としょかんへ いきました",
        idealRomaji: "tomodachi to toshokan e ikimashita",
        parts: [
          { label: "Bersama teman (友達と / ともだちと)", any: ["友達と", "ともだちと"], tip: "'Bersama (orang)' memakai partikel 「と」 -> 「友達と (ともだちと)」." },
          { label: "Ke perpustakaan (図書館へ / 図書館に)", any: ["図書館へ", "としょかんへ", "図書館に", "としょかんに"], tip: "'Ke perpustakaan' = 「図書館へ (としょかんへ)」." },
          { label: "Pergi lampau (行きました / いきました)", any: ["行きました", "行って", "いって", "いきました", "行った", "いった"], tip: "Cerita kemarin -> wajib lampau 「行きました (いきました)」!" }
        ],
        traps: [
          { bad: ["行きます", "行って", "いって", "いきます"], exceptIf: ["行きました", "行って", "いって", "いきました"], msg: "Ingat! Ini cerita KEMARIN, jadi akhiran wajib lampau 「行きました」, bukan 「行きます」!" }
        ],
        note: "Partikel と setelah orang berarti 'bersama dengan ...'."
      },
      {
        id: "Kami belajar bahasa Jepang di perpustakaan.",
        hint: "図書館で (としょかんで) • 日本語を (にほんごを) • 勉強しました (べんきょうしました)",
        idealJp: "<ruby>図書館<rt>としょかん</rt></ruby>で <ruby>日本語<rt>にほんご</rt></ruby>を <ruby>勉強<rt>べんきょう</rt></ruby>しました。",
        idealHira: "としょかんで にほんごを べんきょうしました",
        idealRomaji: "toshokan de nihongo wo benkyou shimashita",
        parts: [
          { label: "Di perpustakaan (図書館で / としょかんで)", any: ["図書館で", "としょかんで"], tip: "Belajar adalah aktivitas di suatu tempat -> wajib 「で」 (図書館で), bukan に!" },
          { label: "Bahasa Jepang (日本語を / にほんごを)", any: ["日本語を", "にほんごを"], tip: "'Bahasa Jepang' = 「日本語を」." },
          { label: "Belajar lampau (勉強しました)", any: ["勉強しました", "勉強して", "べんきょうして", "べんきょうしました", "勉強した", "べんきょうした"], tip: "'Belajar (lampau)' = 「勉強しました (べんきょうしました)」." }
        ],
        traps: [
          { bad: ["図書館に", "としょかんに"], msg: "JEBAKAN PARTIKEL! Untuk aktivitas belajar di dalam perpustakaan, pakai 「で」 (図書館で), BUKAN 「に」!" }
        ],
        note: "Tempat aktivitas = Tempat + で."
      },
      {
        id: "Perpustakaan sangat tenang dan bersih.",
        hint: "図書館は • とても • 静かで (しずかで) • きれいでした",
        idealJp: "<ruby>図書館<rt>としょかん</rt></ruby>は とても <ruby>静<rt>しず</rt></ruby>かで、きれいでした。",
        idealHira: "としょかんは とても しずかで きれいでした",
        idealRomaji: "toshokan wa totemo shizuka de kirei deshita",
        parts: [
          { label: "Tenang (静か / しずか)", any: ["静か", "しずか"], tip: "'Tenang/sepi' = 「静か (しずか)」 (Kata Sifat な)." },
          { label: "Bersih/indah (きれい / 綺麗)", any: ["きれい", "綺麗"], tip: "'Bersih/indah' = 「きれい」 (Kata Sifat な meski berakhiran い!)." },
          { label: "Lampau (でした)", any: ["でした", "だった"], tip: "Karena cerita kemarin, tutup dengan 「きれいでした」!" }
        ],
        traps: [
          { bad: ["きれいかった"], msg: "JEBAKAN KS-な! 「きれい」 BUKAN kata sifat い — lampaunya adalah 「きれいでした ✅」, BUKAN きれいかった ❌!" }
        ],
        note: "Menyambung 2 Kata Sifat な memakai で: 静かで、きれいでした."
      },
      {
        id: "Setelah itu, saya meminjam dua buku.",
        hint: "それから • 本を (ほんを) • 二冊 (にさつ) atau ふたつ • 借りました (かりました)",
        idealJp: "それから、<ruby>本<rt>ほん</rt></ruby>を 2<ruby>冊<rt>さつ</rt></ruby> <ruby>借<rt>か</rt></ruby>りました。",
        idealHira: "それから ほんを にさつ かりました",
        idealRomaji: "sorekara hon wo nisatsu karimashita",
        parts: [
          { label: "Setelah itu (それから / そのあと)", any: ["それから", "そのあと", "あとで"], tip: "'Setelah itu' = 「それから」." },
          { label: "Buku (本を / ほんを)", any: ["本を", "ほんを", "本", "ほん"], tip: "'Buku' = 「本 (ほん)」." },
          { label: "Dua buah (2冊 / 二冊 / にさつ / ふたつ)", any: ["2冊", "２冊", "二冊", "にさつ", "ふたつ", "二つ", "2つ"], tip: "Satuan hitung buku = 「2冊 (にさつ)」 (atau 「ふたつ」)." },
          { label: "Meminjam lampau (借りました / かりました)", any: ["借りました", "借りて", "かりて", "かりました", "借りた", "かりた"], tip: "'Meminjam' = 「借ります -> 借りました (かりました)」." }
        ],
        traps: [
          { bad: ["貸しました", "かしました"], msg: "TERBALIK! 「貸します (かします)」 = MEMINJAMKAN (memberi pinjam). Kalau kita yang MEMINJAM = 「借ります (かります)」!" }
        ],
        note: "Bedakan 借ります (meminjam) vs 貸します (meminjamkan)."
      }
    ]
  },

  {
    id: "story_n5_03",
    dayNum: 3,
    level: "N5",
    tier: "N5 Dasar",
    title: "Belanja di Supermarket",
    theme: "Belanja, Kata Sifat い & Harga (Bab 6–8)",
    intro: "Cerita belanja buah-buahan dan makanan di supermarket dekat stasiun.",
    sentences: [
      {
        id: "Hari ini saya pergi ke supermarket dekat stasiun.",
        hint: "今日 (きょう) • 駅の近くのスーパー • 行きました / 行きます",
        idealJp: "<ruby>今日<rt>きょう</rt></ruby>、<ruby>駅<rt>えき</rt></ruby>の <ruby>近<rt>ちか</rt></ruby>くの スーパーへ <ruby>行<rt>い</rt></ruby>きました。",
        idealHira: "きょう えきの ちかくの すーぱーへ いきました",
        idealRomaji: "kyou eki no chikaku no suupaa e ikimashita",
        parts: [
          { label: "Hari ini (今日 / きょう)", any: ["今日", "きょう"], tip: "'Hari ini' = 「今日 (きょう)」." },
          { label: "Dekat stasiun (駅の近く / えきのちかく)", any: ["駅の近く", "えきのちかく"], tip: "'Dekat stasiun' = 「駅の近くの (えきのちかくの)」." },
          { label: "Ke supermarket (スーパーへ / スーパーに)", any: ["スーパーへ", "すーぱーへ", "スーパーに", "すーぱーに"], tip: "'Ke supermarket' = 「スーパーへ」." },
          { label: "Pergi (行きました / 行きます)", any: ["行きました", "行って", "いって", "いきました", "行きます", "行って", "いって", "いきます"], tip: "'Pergi' = 「行きました」." }
        ],
        traps: [],
        note: "Pola 'dekat X' untuk menerangkan benda: Xの近くの + Benda."
      },
      {
        id: "Buah-buahan di supermarket ini sangat murah.",
        hint: "このスーパーの • 果物は (くだものは) • とても • 安いです (やすいです)",
        idealJp: "この スーパーの <ruby>果物<rt>くだもの</rt></ruby>は とても <ruby>安<rt>やす</rt></ruby>いです。",
        idealHira: "この すーぱーの くだものは とても やすいです",
        idealRomaji: "kono suupaa no kudamono wa totemo yasui desu",
        parts: [
          { label: "Supermarket ini (このスーパー)", any: ["このスーパー", "このすーぱー"], tip: "'Supermarket ini' = 「このスーパーの」." },
          { label: "Buah-buahan (果物 / くだもの)", any: ["果物", "くだもの"], tip: "'Buah-buahan' = 「果物 (くだもの)」." },
          { label: "Murah (安いです / やすいです)", any: ["安い", "やすい"], tip: "'Murah' = 「安いです (やすいです)」." }
        ],
        traps: [
          { bad: ["高い", "たかい"], msg: "「高い (たかい)」 artinya MAHAL/TINGGI! 'Murah' adalah 「安い (やすい)」." }
        ],
        note: "安い (murah) ⇄ 高い (mahal)."
      },
      {
        id: "Saya membeli tiga buah apel dan satu susu.",
        hint: "りんごを3つ (みっつ) • 牛乳を (ぎゅうにゅうを) • 1本 (いっぽん) / 1つ • 買いました",
        idealJp: "りんごを 3つと <ruby>牛乳<rt>ぎゅうにゅう</rt></ruby>を 1つ <ruby>買<rt>か</rt></ruby>いました。",
        idealHira: "りんごを みっつと ぎゅうにゅうを ひとつ かいました",
        idealRomaji: "ringo wo mittsu to gyuunyuu wo hitotsu kaimashita",
        parts: [
          { label: "Apel (りんご / リンゴ)", any: ["りんご", "リンゴ", "林檎"], tip: "'Apel' = 「りんご」." },
          { label: "Tiga buah (3つ / みっつ / 3個)", any: ["3つ", "３つ", "三つ", "みっつ", "3個", "さんこ"], tip: "'3 buah' = 「3つ (みっつ)」 atau 「3個 (さんこ)」." },
          { label: "Susu (牛乳 / ぎゅうにゅう / ミルク)", any: ["牛乳", "ぎゅうにゅう", "ミルク", "みるく"], tip: "'Susu' = 「牛乳 (ぎゅうにゅう)」 atau 「ミルク」." },
          { label: "Membeli lampau (買いました / かいました)", any: ["買いました", "買って", "かって", "かいました", "買った", "かった"], tip: "'Membeli (lampau)' = 「買いました (かいました)」." }
        ],
        traps: [
          { bad: ["売りました", "うりました"], msg: "「売ります」 artinya MENJUAL! 'Membeli' adalah 「買います -> 買いました (かいました)」." }
        ],
        note: "Hitungan benda umum: ひとつ(1), ふたつ(2), みっつ(3), よっつ(4), いつつ(5)."
      },
      {
        id: "Semuanya berharga 500 yen.",
        hint: "全部で (ぜんぶで) • 500円 (ごひゃくえん) • でした / です",
        idealJp: "<ruby>全部<rt>ぜんぶ</rt></ruby>で 500<ruby>円<rt>えん</rt></ruby>でした。",
        idealHira: "ぜんぶで ごひゃくえんでした",
        idealRomaji: "zenbu de gohyakuen deshita",
        parts: [
          { label: "Semuanya / total (全部で / ぜんぶで)", any: ["全部で", "ぜんぶで"], tip: "'Total semuanya' = 「全部で (ぜんぶで)」." },
          { label: "500 yen (500円 / ごひゃくえん)", any: ["500円", "５００円", "五百円", "ごひゃくえん"], tip: "'500 yen' = 「500円 (ごひゃくえん)」." }
        ],
        traps: [],
        note: "Ungkapan belanja penting: 全部で 〜円です (Total semuanya ... yen)."
      },
      {
        id: "Apelnya sangat manis dan enak.",
        hint: "りんごは • とても • 甘くて (あまくて) • おいしかったです",
        idealJp: "りんごは とても <ruby>甘<rt>あま</rt></ruby>くて、おいしかったです。",
        idealHira: "りんごは とても あまくて おいしかったです",
        idealRomaji: "ringo wa totemo amakute oishikatta desu",
        parts: [
          { label: "Manis (甘くて / あまくて / 甘い)", any: ["甘く", "あまく", "甘い", "あまい"], tip: "Menyambung KS-い (甘い) -> buang い + くて = 「甘くて (あまくて)」!" },
          { label: "Enak lampau (おいしかったです / 美味しかった)", any: ["おいしかった", "美味しかった", "おいしい"], tip: "Lampau KS-い (おいしい): buang い + かったです -> 「おいしかったです」!" }
        ],
        traps: [
          { bad: ["おいしいでした", "美味しいでした"], msg: "JEBAKAN KS-い! Kata Sifat い TIDAK BOLEH pakai でした! Ubah い -> かったです: 「おいしかったです ✅」!" }
        ],
        note: "KS-い sambung = 〜くて (甘くて), KS-い lampau = 〜かったです (おいしかったです)."
      }
    ]
  },

  {
    id: "story_n5_04",
    dayNum: 4,
    level: "N5",
    tier: "N5 Dasar",
    title: "Kamar Saya dan Kucing Lucu",
    theme: "Keberadaan あります / います & Posisi (Bab 10)",
    intro: "Mendeskripsikan isi kamar dan kucing peliharaan. Fokus utama: bedakan あります (benda mati) vs います (makhluk hidup)!",
    sentences: [
      {
        id: "Kamar saya tidak terlalu luas, tetapi terang.",
        hint: "私の部屋は • あまり広くないです • でも / が • 明るいです (あかるいです)",
        idealJp: "<ruby>私<rt>わたし</rt></ruby>の <ruby>部屋<rt>へや</rt></ruby>は あまり <ruby>広<rt>ひろ</rt></ruby>くないですが、<ruby>明<rt>あか</rt></ruby>るいです。",
        idealHira: "わたしの へやは あまり ひろくないですが あかるいです",
        idealRomaji: "watashi no heya wa amari hirokunai desu ga akarui desu",
        parts: [
          { label: "Kamar saya (私の部屋は / わたしのへやは)", any: ["私の部屋", "わたしのへや", "部屋は", "へやは"], tip: "'Kamar saya' = 「私の部屋 (わたしのへや)」." },
          { label: "Tidak terlalu luas (あまり広くない / 広くありません)", any: ["広くない", "ひろくない", "広くありません", "ひろくありません"], tip: "あまり selalu berpasangan dengan NEGATIF: 「あまり広くないです」." },
          { label: "Terang (明るいです / あかるいです)", any: ["明るい", "あかるい"], tip: "'Terang' = 「明るいです (あかるいです)」." }
        ],
        traps: [
          { bad: ["あまり広いです", "あまりひろいです"], msg: "JEBAKAN あまり! Kata 「あまり」 (tidak terlalu) WAJIB ditutup bentuk NEGATIF (広くないです), tidak boleh positif!" }
        ],
        note: "あまり + Negatif (あまり広くないです = tidak terlalu luas)."
      },
      {
        id: "Di kamar ada meja dan tempat tidur.",
        hint: "部屋に (へやに) • 机と (つくえと) • ベッドが • あります",
        idealJp: "<ruby>部屋<rt>へや</rt></ruby>に <ruby>机<rt>つくえ</rt></ruby>と ベッドが あります。",
        idealHira: "へやに つくえと べっどが あります",
        idealRomaji: "heya ni tsukue to beddo ga arimasu",
        parts: [
          { label: "Di kamar + に (部屋に / へやに)", any: ["部屋に", "へやに"], tip: "Lokasi keberadaan (あります/います) memakai 「に」 -> 「部屋に」!" },
          { label: "Meja & kasur (机とベッド / つくえとべっど)", any: ["机", "つくえ"], tip: "'Meja' = 「机 (つくえ)」, 'kasur' = 「ベッド」." },
          { label: "Ada benda mati (あります)", any: ["あります", "あって"], tip: "Untuk benda mati (meja & kasur) wajib 「あります」, BUKAN います!" }
        ],
        traps: [
          { bad: ["部屋で", "へやで"], msg: "SALAH PARTIKEL! Untuk keberadaan statis (あります/います) wajib pakai 「に」 (部屋に), BUKAN 「で」!" },
          { bad: ["います", "いて"], msg: "Meja dan kasur adalah BENDA MATI -> wajib pakai 「あります」, bukan 「います」!" }
        ],
        note: "Tempat + に + Benda Mati + が + あります."
      },
      {
        id: "Di atas meja ada komputer dan buku.",
        hint: "机の上に (つくえのうえに) • パソコンと • 本が • あります",
        idealJp: "<ruby>机<rt>つくえ</rt></ruby>の <ruby>上<rt>うえ</rt></ruby>に パソコンと <ruby>本<rt>ほん</rt></ruby>が あります。",
        idealHira: "つくえの うえに ぱそこんと ほんが あります",
        idealRomaji: "tsukue no ue ni pasokon to hon ga arimasu",
        parts: [
          { label: "Di atas meja (机の上に / つくえのうえに)", any: ["机の上に", "つくえのうえに"], tip: "'Di atas meja' = 「机の上に (つくえのうえに)」." },
          { label: "Komputer (パソコン)", any: ["パソコン", "ぱそこん", "コンピューター"], tip: "'Komputer' = 「パソコン」." },
          { label: "Buku + あります (本があります)", any: ["本が", "ほんが", "あります", "あって"], tip: "'Ada buku' = 「本があります」." }
        ],
        traps: [],
        note: "Posisi benda: Benda + の + 上/下/中/横 + に + あります."
      },
      {
        id: "Di bawah meja ada seekor kucing putih.",
        hint: "机の下に (つくえのしたに) • 白い猫が (しろいねこが) • 一匹 (いっぴき) • います!",
        idealJp: "<ruby>机<rt>つくえ</rt></ruby>の <ruby>下<rt>した</rt></ruby>に <ruby>白<rt>しろ</rt></ruby>い <ruby>猫<rt>ねこ</rt></ruby>が 1<ruby>匹<rt>ぴき</rt></ruby> います。",
        idealHira: "つくえの したに しろい ねこが いっぴき います",
        idealRomaji: "tsukue no shita ni shiroi neko ga ippiki imasu",
        parts: [
          { label: "Di bawah meja (机の下に / つくえのしたに)", any: ["机の下に", "つくえのしたに"], tip: "'Di bawah meja' = 「机の下に (つくえのしたに)」." },
          { label: "Kucing putih (白い猫 / しろいねこ)", any: ["白い猫", "しろいねこ"], tip: "'Kucing putih' = 「白い猫 (しろいねこ)」." },
          { label: "Ada makhluk hidup (います)", any: ["います", "いて"], tip: "Kucing adalah MAKHLUK HIDUP -> WAJIB pakai 「います」, BUKAN あります!" }
        ],
        traps: [
          { bad: ["あります", "あって"], msg: "JEBAKAN あります vs います! Kucing adalah hewan (makhluk hidup) -> WAJIB 「います ✅」, bukan 「あります ❌」!" }
        ],
        note: "Hewan & manusia selalu memakai います (1匹 = いっぴき = 1 ekor)."
      },
      {
        id: "Kucing itu sangat lucu dan suka tidur.",
        hint: "その猫は • とても • かわいくて (可愛くて) • 寝るのが好きです (ねるのがすきです)",
        idealJp: "その <ruby>猫<rt>ねこ</rt></ruby>は とても かわいくて、<ruby>寝<rt>ね</rt></ruby>ることが <ruby>好<rt>す</rt></ruby>きです。",
        idealHira: "その ねこは とても かわいくて ねることが すきです",
        idealRomaji: "sono neko wa totemo kawaikute neru koto ga suki desu",
        parts: [
          { label: "Lucu (かわいい / かわいくて)", any: ["かわい", "可愛"], tip: "'Lucu/imut' = 「かわいい -> かわいくて」." },
          { label: "Tidur (寝る / ねる)", any: ["寝る", "ねる"], tip: "'Tidur' = 「寝ること (ねること)」 atau 「寝るの」." },
          { label: "Suka (が好きです / がすきです)", any: ["が好き", "がすき"], tip: "Objek dari 好きです wajib pakai partikel 「が」!" }
        ],
        traps: [
          { bad: ["を好き", "をすき"], msg: "SALAH PARTIKEL! Sebelum 「好きです」 wajib partikel 「が」, bukan 「を」!" }
        ],
        note: "Membendakan kata kerja sebelum 好きです: V-辞書形 + こと/の + が好きです."
      }
    ]
  },

  // =========================================================================
  // LEVEL N5 MENENGAH (HARI 5 - 8)
  // =========================================================================
  {
    id: "story_n5_05",
    dayNum: 5,
    level: "N5",
    tier: "N5 Menengah",
    title: "Makan Malam di Restoran Jepang",
    theme: "Bentuk 〜たい (Ingin) & Lampau (Bab 13)",
    intro: "Cerita makan malam di restoran Jepang bersama teman kerja.",
    sentences: [
      {
        id: "Kemarin malam saya ingin makan sushi.",
        hint: "昨日の夜 (きのうのよる) • すしを • 食べたかったです (lampau dari 食べたい!)",
        idealJp: "<ruby>昨日<rt>きのう</rt></ruby>の <ruby>夜<rt>よる</rt></ruby>、すしを <ruby>食<rt>た</rt></ruby>べたかったです。",
        idealHira: "きのうの よる すしを たべたかったです",
        idealRomaji: "kinou no yoru sushi wo tabetakatta desu",
        parts: [
          { label: "Kemarin malam (昨日の夜 / 昨夜)", any: ["昨日の夜", "きのうのよる", "昨夜", "ゆうべ", "昨日", "きのう"], tip: "'Kemarin malam' = 「昨日の夜 (きのうのよる)」." },
          { label: "Sushi (すし / 寿司)", any: ["すし", "寿司", "スシ"], tip: "'Sushi' = 「すし」." },
          { label: "Ingin makan lampau (食べたかったです)", any: ["食べたかった", "たべたかった", "食べたい", "たべたい"], tip: "Lampau dari 食べたい (sifat い) adalah 「食べたかったです (たべたかったです)」!" }
        ],
        traps: [
          { bad: ["食べたいでした", "たべたいでした"], msg: "〜たい berperilaku seperti Kata Sifat い -> lampaunya 「食べたかったです ✅」, BUKAN 食べたいでした!" }
        ],
        note: "V-ます(buang ます) + たいです (ingin) -> lampau: たかったです."
      },
      {
        id: "Jadi, saya pergi ke restoran Jepang bersama Pak Tanaka.",
        hint: "ですから • 田中さんと (たなかさんと) • 日本料理のレストランへ • 行きました",
        idealJp: "ですから、<ruby>田中<rt>たなか</rt></ruby>さんと <ruby>日本料理<rt>にほんりょうり</rt></ruby>の レストランへ <ruby>行<rt>い</rt></ruby>きました。",
        idealHira: "ですから たなかさんと にほんりょうりの れすとらんへ いきました",
        idealRomaji: "desukara tanakasan to nihon ryouri no resutoran e ikimashita",
        parts: [
          { label: "Bersama Pak Tanaka (田中さんと)", any: ["田中さんと", "たなかさんと"], tip: "'Bersama Pak Tanaka' = 「田中さんと (たなかさんと)」." },
          { label: "Restoran Jepang (日本料理のレストラン / 日本のレストラン)", any: ["レストラン", "れすとらん"], tip: "'Restoran Jepang' = 「日本料理のレストラン」." },
          { label: "Pergi lampau (行きました / いきました)", any: ["行きました", "行って", "いって", "いきました", "行った", "いった"], tip: "'Pergi (lampau)' = 「行きました」." }
        ],
        traps: [],
        note: "ですから di awal kalimat artinya 'oleh karena itu / jadi'."
      },
      {
        id: "Kami memesan sushi dan sup miso di restoran.",
        hint: "レストランで • すしと • みそ汁を (みそしるを) • 注文しました (ちゅうもんしました)",
        idealJp: "レストランで すしと みそ<ruby>汁<rt>しる</rt></ruby>を <ruby>注文<rt>ちゅうもん</rt></ruby>しました。",
        idealHira: "れすとらんで すしと みそしるを ちゅうもんしました",
        idealRomaji: "resutoran de sushi to misoshiru wo chuumon shimashita",
        parts: [
          { label: "Di restoran + で (レストランで)", any: ["レストランで", "れすとらんで"], tip: "Memesan makanan adalah aktivitas -> 「レストランで」!" },
          { label: "Sup miso (みそ汁 / みそしる)", any: ["みそ汁", "みそしる", "味噌汁"], tip: "'Sup miso' = 「みそ汁 (みそしる)」." },
          { label: "Memesan (注文しました / ちゅうもんしました)", any: ["注文しました", "注文して", "ちゅうもんして", "ちゅうもんしました", "頼みました", "たのみました"], tip: "'Memesan' = 「注文しました (ちゅうもんしました)」 atau 「頼みました」." }
        ],
        traps: [
          { bad: ["レストランに", "れすとらんに"], msg: "SALAH PARTIKEL! Aktivitas memesan/makan di restoran wajib pakai 「で」 (レストランで)!" }
        ],
        note: "注文します (ちゅうもんします) = memesan makanan/barang."
      },
      {
        id: "Sushinya agak mahal, tetapi sangat enak.",
        hint: "すしは • ちょっと高かったですが (たかかったですが) • とてもおいしかったです",
        idealJp: "すしは ちょっと <ruby>高<rt>たか</rt></ruby>かったですが、とても おいしかったです。",
        idealHira: "すしは ちょっと たかかったですが とても おいしかったです",
        idealRomaji: "sushi wa chotto takakatta desu ga totemo oishikatta desu",
        parts: [
          { label: "Mahal lampau (高かった / たかかった)", any: ["高かった", "たかかった", "高い", "たかい"], tip: "Lampau dari 高い = 「高かったです (たかかったです)」." },
          { label: "Tetapi (が / でも)", any: ["が", "でも", "けど"], tip: "'Tetapi' = 「〜が、」 atau 「でも」." },
          { label: "Enak lampau (おいしかった / 美味しかった)", any: ["おいしかった", "美味しかった"], tip: "Lampau dari おいしい = 「おいしかったです」." }
        ],
        traps: [
          { bad: ["高いでした", "たかいでした"], msg: "高い adalah KS-い -> lampaunya 「高かったです ✅」, BUKAN 高いでした!" }
        ],
        note: "Menyambung kalimat berlawanan: Kalimat 1 + が、Kalimat 2."
      },
      {
        id: "Saya ingin pergi ke restoran itu lagi.",
        hint: "また • あのレストランへ • 行きたいです (いきたいです)",
        idealJp: "また あの レストランへ <ruby>行<rt>い</rt></ruby>きたいです。",
        idealHira: "また あの れすとらんへ いきたいです",
        idealRomaji: "mata ano resutoran e ikitai desu",
        parts: [
          { label: "Lagi (また)", any: ["また", "もういちど", "もう一度"], tip: "'Lagi' = 「また」." },
          { label: "Restoran itu (あのレストラン / そのレストラン)", any: ["あのレストラン", "あのれすとらん", "そのレストラン", "そのれすとらん"], tip: "'Restoran itu' = 「あのレストラン」 atau 「そのレストラン」." },
          { label: "Ingin pergi (行きたいです / いきたいです)", any: ["行きたい", "いきたい"], tip: "行きます -> 「行きたいです (いきたいです)」." }
        ],
        traps: [],
        note: "また + V-たいです = ingin melakukan ... lagi."
      }
    ]
  },

  {
    id: "story_n5_06",
    dayNum: 6,
    level: "N5",
    tier: "N5 Menengah",
    title: "Aturan di Museum Seni",
    theme: "Izin 〜てもいい & Larangan 〜てはいけません (Bab 15)",
    intro: "Cerita saat berkunjung ke museum seni. Latih membedakan BOLEH, DILARANG, dan SEDANG (〜ています)!",
    sentences: [
      {
        id: "Hari Minggu kemarin saya pergi ke museum seni.",
        hint: "先週の日曜日 / 昨日の日曜日 • 美術館へ (びじゅつかんへ) • 行きました",
        idealJp: "<ruby>日曜日<rt>にちようび</rt></ruby>に <ruby>美術館<rt>びじゅつかん</rt></ruby>へ <ruby>行<rt>い</rt></ruby>きました。",
        idealHira: "にちようびに びじゅつかんへ いきました",
        idealRomaji: "nichiyoubi ni bijutsukan e ikimashita",
        parts: [
          { label: "Hari Minggu (日曜日 / にちようび)", any: ["日曜日", "にちようび"], tip: "'Hari Minggu' = 「日曜日 (にちようび)」." },
          { label: "Museum seni (美術館 / びじゅつかん)", any: ["美術館", "びじゅつかん"], tip: "'Museum seni' = 「美術館 (びじゅつかん)」." },
          { label: "Pergi lampau (行きました / いきました)", any: ["行きました", "行って", "いって", "いきました", "行った", "いった"], tip: "'Pergi (lampau)' = 「行きました」." }
        ],
        traps: [],
        note: "美術館 (びじゅつかん) = museum seni, 博物館 (はくぶつかん) = museum umum/sejarah."
      },
      {
        id: "Di dalam museum tidak boleh mengambil foto.",
        hint: "美術館の中で (びじゅつかんのなかで) • 写真を (しゃしんを) • 撮ってはいけません (とってはいけません)",
        idealJp: "<ruby>美術館<rt>びじゅつかん</rt></ruby>の <ruby>中<rt>なか</rt></ruby>で <ruby>写真<rt>しゃしん</rt></ruby>を <ruby>撮<rt>と</rt></ruby>ってはいけません。",
        idealHira: "びじゅつかんの なかで しゃしんを とってはいけません",
        idealRomaji: "bijutsukan no naka de shashin wo totte wa ikemasen",
        parts: [
          { label: "Di dalam museum (美術館の中で)", any: ["中で", "なかで", "美術館で", "びじゅつかんで"], tip: "Aktivitas di dalam museum -> 「美術館の中で」." },
          { label: "Mengambil foto bentuk て (写真を撮って)", any: ["撮って", "とって"], tip: "撮ります -> bentuk て adalah 「撮って (とって)」." },
          { label: "Larangan (はいけません)", any: ["はいけません", "はだめ", "わいけません"], tip: "'Tidak boleh / dilarang' = 「〜てはいけません」!" }
        ],
        traps: [
          { bad: ["撮らなくてもいい", "とらなくてもいい"], msg: "「〜なくてもいいです」 = tidak perlu (bukan dilarang)! Untuk DILARANG wajib 「撮ってはいけません ✅」!" }
        ],
        note: "V-て + はいけません = dilarang / tidak boleh."
      },
      {
        id: "Di sini juga tidak boleh makan dan minum.",
        hint: "ここで • 食べたり飲んだりしてはいけません atau 食べてはいけません",
        idealJp: "ここで <ruby>食<rt>た</rt></ruby>べたり <ruby>飲<rt>の</rt></ruby>んだりしてはいけません。",
        idealHira: "ここで たべたり のんだりしてはいけません",
        idealRomaji: "koko de tabetari nondari shite wa ikemasen",
        parts: [
          { label: "Di sini (ここで)", any: ["ここで"], tip: "'Di sini' (aktivitas) = 「ここで」." },
          { label: "Makan & minum (食べ & 飲)", any: ["食べ", "たべ"], tip: "Sertakan 'makan' (食べる) dan 'minum' (飲む)." },
          { label: "Minum (飲)", any: ["飲", "のん", "のみ"], tip: "'Minum' = 「飲む -> 飲んで / 飲んだり」." },
          { label: "Larangan (はいけません)", any: ["はいけません", "わいけません"], tip: "Tutup dengan larangan 「〜てはいけません」." }
        ],
        traps: [],
        note: "Bisa pakai 食べたり飲んだりしてはいけません atau 食べてはいけません、飲んでもいけません."
      },
      {
        id: "Tetapi, boleh duduk di kursi dan beristirahat.",
        hint: "でも • いすに座って (すわって) • 休んでもいいです (やすんでもいいです)",
        idealJp: "でも、いすに <ruby>座<rt>すわ</rt></ruby>って、<ruby>休<rt>やす</rt></ruby>んでもいいです。",
        idealHira: "でも いすに すわって やすんでもいいです",
        idealRomaji: "demo isu ni suwatte yasundemo ii desu",
        parts: [
          { label: "Tetapi (でも / しかし)", any: ["でも", "しかし"], tip: "'Tetapi' = 「でも」." },
          { label: "Duduk di kursi (いすに座って / 椅子に座って)", any: ["座って", "すわって"], tip: "'Duduk' bentuk て = 「座って (すわって)」." },
          { label: "Boleh istirahat (休んでもいいです / やすんでもいいです)", any: ["休んでもいい", "やすんでもいい"], tip: "休みます (akhiran み) -> んで + もいいです = 「休んでもいいです」!" }
        ],
        traps: [
          { bad: ["休んてもいい", "やすんてもいい", "休みてもいい"], msg: "SALAH BENTUK て! 休みます (akhiran み) berubah jadi 「んで」 (休んで), BUKAN 休んて/休みて!" }
        ],
        note: "Akhiran び・み・に -> んで (飲みます->飲んで, 休みます->休んで)."
      },
      {
        id: "Sekarang banyak orang sedang melihat lukisan.",
        hint: "今 (いま) • たくさんの人が • 絵を (えを) • 見ています (みています)",
        idealJp: "<ruby>今<rt>いま</rt></ruby>、たくさんの <ruby>人<rt>ひと</rt></ruby>が <ruby>絵<rt>え</rt></ruby>を <ruby>見<rt>み</rt></ruby>ています。",
        idealHira: "いま たくさんの ひとが えを みています",
        idealRomaji: "ima takusan no hito ga e wo mite imasu",
        parts: [
          { label: "Sekarang (今 / いま)", any: ["今", "いま"], tip: "'Sekarang' = 「今 (いま)」." },
          { label: "Banyak orang (たくさんの人 / 大勢の人)", any: ["たくさんの人", "たくさんのひと", "大勢の人"], tip: "'Banyak orang' = 「たくさんの人が」." },
          { label: "Lukisan (絵を / えを)", any: ["絵を", "えを"], tip: "'Lukisan/gambar' = 「絵 (え)」." },
          { label: "Sedang melihat (見ています / みています)", any: ["見ています", "みています", "見ている", "みている"], tip: "'Sedang melihat' wajib pola 「〜ています」 -> 「見ています」!" }
        ],
        traps: [
          { bad: ["見ます", "みます"], exceptIf: ["見ています", "みています"], msg: "Ada kata 'sekarang sedang' (今) -> wajib bentuk 「見ています ✅」, bukan 「見ます」!" }
        ],
        note: "今 + V-ています = sedang melakukan aksi saat ini."
      }
    ]
  },

  {
    id: "story_n5_07",
    dayNum: 7,
    level: "N5",
    tier: "N5 Lanjut",
    title: "Hobi Saya dan Cita-Cita ke Jepang",
    theme: "Kemampuan 〜ことができます & Pengalaman 〜たことがあります (Bab 18–19)",
    intro: "Karangan tentang hobi, kemampuan bahasa Jepang, dan keinginan pergi ke Jepang.",
    sentences: [
      {
        id: "Hobi saya adalah menonton film Jepang.",
        hint: "私の趣味は (わたしのしゅみは) • 日本の映画を (にほんのえいがを) • 見ることです (みることです)",
        idealJp: "<ruby>私<rt>わたし</rt></ruby>の <ruby>趣味<rt>しゅみ</rt></ruby>は <ruby>日本<rt>にほん</rt></ruby>の <ruby>映画<rt>えいが</rt></ruby>を <ruby>見<rt>み</rt></ruby>ることです。",
        idealHira: "わたしの しゅみは にほんの えいがを みることです",
        idealRomaji: "watashi no shumi wa nihon no eiga wo miru koto desu",
        parts: [
          { label: "Hobi saya (私の趣味は / 趣味は)", any: ["趣味は", "しゅみは"], tip: "'Hobi' = 「趣味 (しゅみ)」." },
          { label: "Film Jepang (日本の映画を)", any: ["映画", "えいが"], tip: "'Film Jepang' = 「日本の映画を (にほんのえいがを)」." },
          { label: "Menonton (見ることです / みることです)", any: ["見ることです", "みることです", "見ること", "みること"], tip: "Pola hobi: V-辞書形 (bentuk kamus) + ことです -> 「見ることです」!" }
        ],
        traps: [
          { bad: ["見ますこと", "みますこと"], msg: "Sebelum 「こと」 TIDAK BOLEH pakai bentuk ます (見ますこと ❌) -> wajib bentuk kamus 「見ることです ✅」!" }
        ],
        note: "趣味は + V-辞書形 + ことです."
      },
      {
        id: "Saya bisa membaca Hiragana dan Katakana.",
        hint: "ひらがなとカタカナを • 読むことができます (よむことができます) / 読めます",
        idealJp: "<ruby>私<rt>わたし</rt></ruby>は ひらがなと カタカナを <ruby>読<rt>よ</rt></ruby>むことができます。",
        idealHira: "わたしは ひらがなと かたかなを よむことができます",
        idealRomaji: "watashi wa hiragana to katakana wo yomu koto ga dekimasu",
        parts: [
          { label: "Hiragana & Katakana", any: ["ひらがな", "平仮名"], tip: "Sertakan 'ひらがな' dan 'カタカナ'." },
          { label: "Bisa membaca (読むことができます / 読めます)", any: ["読むことができます", "よむことができます", "読めます", "よめます"], tip: "'Bisa membaca' = 「読むことができます」 atau potensial 「読めます」!" }
        ],
        traps: [
          { bad: ["読むことをできます", "よむことをできます"], msg: "SALAH PARTIKEL! Sebelum 「できます」 WAJIB pakai 「が」 (読むことができます ✅), bukan を!" }
        ],
        note: "V-辞書形 + ことができます = bisa melakukan V."
      },
      {
        id: "Tetapi saya belum pernah pergi ke Jepang.",
        hint: "でも • 日本へ • 行ったことがありません (いったことがありません)",
        idealJp: "でも、<ruby>日本<rt>にほん</rt></ruby>へ <ruby>行<rt>い</rt></ruby>ったことがありません。",
        idealHira: "でも にほんへ いったことがありません",
        idealRomaji: "demo nihon e itta koto ga arimasen",
        parts: [
          { label: "Tetapi (でも / しかし)", any: ["でも", "しかし"], tip: "'Tetapi' = 「でも」." },
          { label: "Ke Jepang (日本へ / 日本に)", any: ["日本へ", "にほんへ", "日本に", "にほんに"], tip: "'Ke Jepang' = 「日本へ」." },
          { label: "Belum pernah pergi (行ったことがありません)", any: ["行ったことがありません", "いったことがありません", "行ったことがない", "いったことがない"], tip: "'Belum pernah pergi' = V-た + ことがありません -> 「行ったことがありません」!" }
        ],
        traps: [
          { bad: ["行くことがありません", "いくことがありません"], msg: "SALAH BENTUK KATA KERJA! Pengalaman 'pernah/belum pernah' WAJIB pakai bentuk た (行ったことがありません ✅), bukan bentuk kamus 行く!" }
        ],
        note: "V-た + ことがありません = belum pernah."
      },
      {
        id: "Saya harus belajar Kanji setiap hari.",
        hint: "毎日 (まいにち) • 漢字を (かんじを) • 勉強しなければなりません",
        idealJp: "<ruby>毎日<rt>まいにち</rt></ruby>、<ruby>漢字<rt>かんじ</rt></ruby>を <ruby>勉強<rt>べんきょう</rt></ruby>しなければなりません。",
        idealHira: "まいにち かんじを べんきょうしなければなりません",
        idealRomaji: "mainichi kanji wo benkyou shinakereba narimasen",
        parts: [
          { label: "Setiap hari (毎日 / まいにち)", any: ["毎日", "まいにち"], tip: "'Setiap hari' = 「毎日 (まいにち)」." },
          { label: "Kanji (漢字 / かんじ)", any: ["漢字", "かんじ"], tip: "'Kanji' = 「漢字 (かんじ)」." },
          { label: "Harus belajar (勉強しなければなりません)", any: ["勉強しなければなりません", "べんきょうしなければなりません", "勉強しなければならない", "べんきょうしなければならない"], tip: "'Harus belajar' = 「勉強しなければなりません」!" }
        ],
        traps: [
          { bad: ["しなくてもいい"], msg: "「〜しなくてもいい」 artinya 'tidak perlu', bukan 'harus'! Untuk 'harus' wajib 「しなければなりません ✅」!" }
        ],
        note: "V-ない(buang い) + ければなりません = harus."
      },
      {
        id: "Tahun depan saya ingin bekerja di Jepang.",
        hint: "来年 (らいねん) • 日本で (にほんで) • 働きたいです (はたらきたいです)",
        idealJp: "<ruby>来年<rt>らいねん</rt></ruby>、<ruby>日本<rt>にほん</rt></ruby>で <ruby>働<rt>はたら</rt></ruby>きたいです。",
        idealHira: "らいねん にほんで はたらきたいです",
        idealRomaji: "rainen nihon de hatarakitai desu",
        parts: [
          { label: "Tahun depan (来年 / らいねん)", any: ["来年", "らいねん"], tip: "'Tahun depan' = 「来年 (らいねん)」." },
          { label: "Di Jepang + で (日本で / にほんで)", any: ["日本で", "にほんで"], tip: "Bekerja adalah aktivitas -> wajib 「で」 (日本で)!" },
          { label: "Ingin bekerja (働きたいです / はたらきたいです)", any: ["働きたい", "はたらきたい"], tip: "'Ingin bekerja' = 「働きたいです (はたらきたいです)」." }
        ],
        traps: [
          { bad: ["日本に働き", "にほんにはたらき"], msg: "SALAH PARTIKEL! Bekerja (働きます) adalah aktivitas di suatu tempat -> wajib 「日本で ✅」, bukan 日本に!" }
        ],
        note: "Semoga cita-cita kerja di Jepang tercapai ya bro! 頑張って！"
      }
    ]
  },

  {
    id: "story_n5_08",
    dayNum: 8,
    level: "N5",
    tier: "N5 Lanjut",
    title: "Akhir Pekan dan Kebiasaan Malam",
    theme: "Pola 〜たり〜たりします & 〜前に (Bab 18–21)",
    intro: "Cerita santai tentang hari libur dan rutinitas sebelum tidur. Hati-hati jebakan bentuk kamus sebelum 前に!",
    sentences: [
      {
        id: "Pada hari libur, saya membaca buku, menonton TV, dan lain-lain.",
        hint: "休みの日は (やすみのひは) • 本を読んだり (よんだり) • テレビを見たりします (みたりします)",
        idealJp: "<ruby>休<rt>やす</rt></ruby>みの <ruby>日<rt>ひ</rt></ruby>は <ruby>本<rt>ほん</rt></ruby>を <ruby>読<rt>よ</rt></ruby>んだり、テレビを <ruby>見<rt>み</rt></ruby>たりします。",
        idealHira: "やすみの ひは ほんを よんだり てれびを みたりします",
        idealRomaji: "yasumi no hi wa hon wo yondari terebi wo mitari shimasu",
        parts: [
          { label: "Hari libur (休みの日 / 休み)", any: ["休み", "やすみ"], tip: "'Hari libur' = 「休みの日 (やすみのひ)」." },
          { label: "Membaca buku (本を読んだり)", any: ["読んだり", "よんだり"], tip: "読みます -> 読んだ + り = 「読んだり (よんだり)」." },
          { label: "Menonton TV + します (見たりします)", any: ["見たりします", "みたりします"], tip: "Jangan lupa menutup pola たり dengan 「します」 -> 「見たりします」!" }
        ],
        traps: [
          { bad: ["見たりです", "みたりです"], msg: "SALAH PENUTUP! Pola 〜たり〜たり WAJIB ditutup dengan 「します」 (見たりします ✅), BUKAN です!" }
        ],
        note: "V1-たり、V2-たりします = melakukan ini, itu, dan sebagainya."
      },
      {
        id: "Kemarin sebelum tidur, saya menelepon ibu.",
        hint: "昨日 (きのう) • 寝る前に (ねるまえに — tetap bentuk kamus!) • 母に (ははに) • 電話しました",
        idealJp: "<ruby>昨日<rt>きのう</rt></ruby>、<ruby>寝<rt>ね</rt></ruby>る<ruby>前<rt>まえ</rt></ruby>に <ruby>母<rt>はは</rt></ruby>に <ruby>電話<rt>でんわ</rt></ruby>しました。",
        idealHira: "きのう ねるまえに ははに でんわしました",
        idealRomaji: "kinou neru mae ni haha ni denwa shimashita",
        parts: [
          { label: "Kemarin (昨日 / きのう)", any: ["昨日", "きのう"], tip: "'Kemarin' = 「昨日 (きのう)」." },
          { label: "Sebelum tidur (寝る前に / ねるまえに)", any: ["寝る前に", "ねるまえに"], tip: "Sebelum 前に WAJIB bentuk kamus: 「寝る前に (ねるまえに)」!" },
          { label: "Kepada ibu (母に / ははに)", any: ["母に", "ははに", "お母さんに", "おかあさんに"], tip: "Menelepon seseorang pakai 「に」 -> 「母に (ははに)」." },
          { label: "Menelepon lampau (電話しました)", any: ["電話しました", "電話して", "でんわして", "でんわしました"], tip: "Akhiran kalimat wajib lampau: 「電話しました」." }
        ],
        traps: [
          { bad: ["寝た前に", "ねたまえに"], msg: "JEBAKAN TENSE 前に! Walaupun 'kemarin', sebelum 「前に」 TIDAK BOLEH bentuk た (寝た前に ❌) -> wajib bentuk kamus 「寝る前に ✅」!" }
        ],
        note: "前に selalu pakai V-辞書形 (bentuk kamus) meski kejadiannya lampau."
      },
      {
        id: "Saya rasa besok cuaca akan cerah.",
        hint: "明日 (あした) • 晴れだと (はれだと) / いい天気だと • 思います (おもいます)",
        idealJp: "<ruby>明日<rt>あした</rt></ruby>は <ruby>晴<rt>は</rt></ruby>れだと <ruby>思<rt>おも</rt></ruby>います。",
        idealHira: "あしたは はれだと おもいます",
        idealRomaji: "ashita wa hare dato omoimasu",
        parts: [
          { label: "Besok (明日 / あした)", any: ["明日", "あした"], tip: "'Besok' = 「明日 (あした)」." },
          { label: "Cerah + だと (晴れだと / いい天気だと)", any: ["晴れだと", "はれだと", "天気だと", "てんきだと", "晴れると", "はれると"], tip: "Kata Benda (晴れ/天気) sebelum と思います wajib tambah 「だと」!" },
          { label: "Saya rasa (思います / おもいます)", any: ["思います", "おもいます"], tip: "'Saya rasa/pikir' = 「と思います (とおもいます)」." }
        ],
        traps: [
          { bad: ["晴れと思います", "はれとおもいます", "晴れですと思います"], msg: "JEBAKAN と思います! Kata Benda (晴れ) sebelum と wajib pakai 「だ」 -> 「晴れだと思います ✅」!" }
        ],
        note: "KB / KS-な + だと思います."
      },
      {
        id: "Karena besok libur, saya tidak perlu bangun pagi.",
        hint: "明日は休みですから • 早く (はやく) • 起きなくてもいいです (おきなくてもいいです)",
        idealJp: "<ruby>明日<rt>あした</rt></ruby>は <ruby>休<rt>やす</rt></ruby>みですから、<ruby>早<rt>はや</rt></ruby>く <ruby>起<rt>お</rt></ruby>きなくてもいいです。",
        idealHira: "あしたは やすみですから はやく おきなくてもいいです",
        idealRomaji: "ashita wa yasumi desu kara hayaku okinakutemo ii desu",
        parts: [
          { label: "Karena libur (休みですから / 休みなので)", any: ["休みですから", "やすみですから", "休みなので", "やすみなので", "休みだから", "やすみだから"], tip: "'Karena libur' = 「休みですから」 atau 「休みなので」." },
          { label: "Cepat/pagi (早く / はやく)", any: ["早く", "はやく"], tip: "'Pagi/cepat' = 「早く (はやく)」." },
          { label: "Tidak perlu bangun (起きなくてもいいです)", any: ["起きなくてもいい", "おきなくてもいい"], tip: "'Tidak perlu bangun' = 「起きなくてもいいです」!" }
        ],
        traps: [
          { bad: ["起きてはいけません", "おきてはいけません"], msg: "「起きてはいけません」 artinya DILARANG bangun! 'Tidak perlu bangun' adalah 「起きなくてもいいです ✅」!" }
        ],
        note: "V-ない(buang い) + くてもいいです = tidak perlu."
      }
    ]
  },

  // =========================================================================
  // LEVEL N4 (HARI 9 - 12 — LANJUTAN SETELAH KUASAI N5!)
  // =========================================================================
  {
    id: "story_n4_01",
    dayNum: 9,
    level: "N4",
    tier: "N4 Dasar",
    title: "Kejadian Sial di Kereta",
    theme: "Pola 〜ながら & 〜てしまいました & 〜てくれました (N4)",
    intro: "Cerita pengalaman nyata di Jepang: dengar musik sambil naik kereta sampai dompet ketinggalan — tapi ada orang baik yang menolong!",
    sentences: [
      {
        id: "Pagi ini saya naik kereta sambil mendengarkan musik.",
        hint: "今朝 (けさ) • 音楽を聞きながら (おんがくをききながら) • 電車に乗りました (でんしゃにのりました)",
        idealJp: "<ruby>今朝<rt>けさ</rt></ruby>、<ruby>音楽<rt>おんがく</rt></ruby>を <ruby>聞<rt>き</rt></ruby>きながら、<ruby>電車<rt>でんしゃ</rt></ruby>に <ruby>乗<rt>の</rt></ruby>りました。",
        idealHira: "けさ おんがくを ききながら でんしゃに のりました",
        idealRomaji: "kesa ongaku wo kikinagara densha ni norimashita",
        parts: [
          { label: "Pagi ini (今朝 / けさ)", any: ["今朝", "けさ"], tip: "'Pagi ini' = 「今朝 (けさ)」." },
          { label: "Sambil dengar musik (音楽を聞きながら)", any: ["聞きながら", "ききながら", "聴きながら"], tip: "聞きます (buang ます) + ながら = 「聞きながら (ききながら)」!" },
          { label: "Naik kereta lampau (電車に乗りました)", any: ["電車に乗りました", "でんしゃにのりました", "乗りました", "乗って", "のって", "のりました"], tip: "Naik kereta memakai partikel 「に」 -> 「電車に乗りました」." }
        ],
        traps: [
          { bad: ["聞くながら", "きくながら", "聞いてながら", "きいてながら"], msg: "SALAH SAMBUNGAN ながら! Wajib akar bentuk ます: 「聞きながら ✅」!" }
        ],
        note: "Naik kereta = 電車に乗ります (に) | Turun kereta = 電車を降ります (を)."
      },
      {
        id: "Saya tidak sengaja meninggalkan dompet di dalam kereta.",
        hint: "電車の中に • 財布を (さいふを) • 忘れてしまいました (わすれてしまいました)",
        idealJp: "<ruby>電車<rt>でんしゃ</rt></ruby>の <ruby>中<rt>なか</rt></ruby>に <ruby>財布<rt>さいふ</rt></ruby>を <ruby>忘<rt>わす</rt></ruby>れてしまいました。",
        idealHira: "でんしゃの なかに さいふを わすれてしまいました",
        idealRomaji: "densha no naka ni saifu wo wasurete shimaimashita",
        parts: [
          { label: "Di kereta (電車の中に / 電車に)", any: ["電車の中に", "でんしゃのなかに", "電車に", "でんしゃに"], tip: "'Di dalam kereta' = 「電車の中に」 atau 「電車に」." },
          { label: "Dompet (財布を / さいふを)", any: ["財布を", "さいふを"], tip: "'Dompet' = 「財布 (さいふ)」." },
          { label: "Tidak sengaja lupa (忘れてしまいました)", any: ["忘れてしまいました", "忘れてしまって", "わすれてしまって", "わすれてしまいました", "忘れてしまった", "わすれてしまった"], tip: "Kejadian tak sengaja / menyesal = 「忘れてしまいました」!" }
        ],
        traps: [
          { bad: ["忘れておきました", "わすれておきました"], msg: "「〜ておきました」 itu persiapan sengaja! Untuk lupa tak sengaja wajib 「忘れてしまいました ✅」!" }
        ],
        note: "〜てしまいました sangat khas untuk cerita menyesal/ketinggalan barang."
      },
      {
        id: "Petugas stasiun membantu mencari dompet saya.",
        hint: "駅員さんが (えきいんさんが) • 財布を • 探してくれました (さがしてくれました)",
        idealJp: "<ruby>駅員<rt>えきいん</rt></ruby>さんが <ruby>財布<rt>さいふ</rt></ruby>を <ruby>探<rt>さが</rt></ruby>してくれました。",
        idealHira: "えきいんさんが さいふを さがしてくれました",
        idealRomaji: "ekiinsan ga saifu wo sagashite kuremashita",
        parts: [
          { label: "Petugas stasiun (駅員 / えきいん)", any: ["駅員", "えきいん"], tip: "'Petugas stasiun' = 「駅員さん (えきいんさん)」." },
          { label: "Mencari untuk saya (探してくれました / さがしてくれました)", any: ["探してくれました", "さがしてくれました", "探してくれた", "さがしてくれた"], tip: "Orang lain menolong SAYA -> WAJIB 「〜てくれました」 (探してくれました)!" }
        ],
        traps: [
          { bad: ["あげました", "あげた"], msg: "JEBAKAN FATAL! Orang lain menolong SAYA tidak boleh pakai あげました -> WAJIB 「探してくれました ✅」!" }
        ],
        note: "Orang lain membantu saya = V-てくれました."
      },
      {
        id: "Untungnya, dompet saya segera ditemukan.",
        hint: "よかったことに / すぐに • 財布が (さいふが) • 見つかりました (みつかりました)",
        idealJp: "すぐに <ruby>財布<rt>さいふ</rt></ruby>が <ruby>見<rt>み</rt></ruby>つかりました。",
        idealHira: "すぐに さいふが みつかりました",
        idealRomaji: "sugu ni saifu ga mitsukarimashita",
        parts: [
          { label: "Segera (すぐに / すぐ)", any: ["すぐ"], tip: "'Segera' = 「すぐに」." },
          { label: "Dompet + が (財布が / さいふが)", any: ["財布が", "さいふが"], tip: "見つかります (ditemukan, intransitif) subjeknya pakai 「が」 -> 「財布が」!" },
          { label: "Ditemukan (見つかりました / みつかりました)", any: ["見つかりました", "みつかりました", "見つかった", "みつかった"], tip: "'Ditemukan' = 「見つかりました (みつかりました)」." }
        ],
        traps: [
          { bad: ["見つけました", "みつけました"], msg: "「見つけます」 (transitif) = menemukan (Saya menemukan -> を). Kalau 'dompetnya ditemukan' (intransitif) = 「財布が見つかりました ✅」!" }
        ],
        note: "Pasangan transitif/intransitif N4: 見つける (menemukan) vs 見つかる (ditemukan)."
      }
    ]
  },

  {
    id: "story_n4_02",
    dayNum: 10,
    level: "N4",
    tier: "N4 Menengah",
    title: "Sakit Kepala dan Izin Kerja di Jepang",
    theme: "Pola 〜ても, 〜ので, 〜させてください (Kerja di Jepang / SSW)",
    intro: "Situasi nyata saat bekerja di Jepang ketika kurang enak badan dan harus meminta izin dengan sopan ke atasan.",
    sentences: [
      {
        id: "Dari pagi kepala saya sakit.",
        hint: "朝から (あさから) • 頭が (あたまが) • 痛いです (いたいです)",
        idealJp: "<ruby>朝<rt>あさ</rt></ruby>から <ruby>頭<rt>あたま</rt></ruby>が <ruby>痛<rt>いた</rt></ruby>いです。",
        idealHira: "あさから あたまが いたいです",
        idealRomaji: "asa kara atama ga itai desu",
        parts: [
          { label: "Dari pagi (朝から / あさから)", any: ["朝から", "あさから"], tip: "'Dari pagi' = 「朝から (あさから)」." },
          { label: "Kepala + が (頭が / あたまが)", any: ["頭が", "あたまが"], tip: "'Kepala' = 「頭が (あたまが)」." },
          { label: "Sakit (痛いです / いたいです)", any: ["痛い", "いたい"], tip: "'Sakit' = 「痛いです (いたいです)」." }
        ],
        traps: [],
        note: "Menyatakan bagian tubuh sakit: Bagian Tubuh + が + 痛いです."
      },
      {
        id: "Meskipun sudah minum obat, demamnya tidak turun.",
        hint: "薬を飲んでも (くすりをのんでも) • 熱が (ねつが) • 下がりません (さがりません)",
        idealJp: "<ruby>薬<rt>くすり</rt></ruby>を <ruby>飲<rt>の</rt></ruby>んでも、<ruby>熱<rt>ねつ</rt></ruby>が <ruby>下<rt>さ</rt></ruby>がりません。",
        idealHira: "くすりを のんでも ねつが さがりません",
        idealRomaji: "kusuri wo nondemo netsu ga sagarimasen",
        parts: [
          { label: "Meskipun minum obat (薬を飲んでも)", any: ["飲んでも", "のんでも"], tip: "'Meskipun minum' = 「飲んでも (のんでも)」." },
          { label: "Demam (熱が / ねつが)", any: ["熱が", "ねつが"], tip: "'Demam' = 「熱が (ねつが)」." },
          { label: "Tidak turun (下がりません / さがりません)", any: ["下がりません", "さがりません", "下がらない", "さがらない"], tip: "'Tidak turun' = 「下がりません (さがりません)」." }
        ],
        traps: [
          { bad: ["飲んだら", "のんだら", "飲むから", "のむから"], msg: "SALAH POLA! 'Meskipun' wajib 「〜ても」 (飲んでも ✅), bukan たら (kalau) atau から (karena)!" }
        ],
        note: "V-ても menyatakan hasil bertentangan dari usaha yang sudah dilakukan."
      },
      {
        id: "Karena demam, tolong izinkan saya pulang lebih cepat hari ini.",
        hint: "熱があるので • 今日は • 早く帰らせてください (はやくかえらせてください)",
        idealJp: "<ruby>熱<rt>ねつ</rt></ruby>が あるので、<ruby>今日<rt>きょう</rt></ruby>は <ruby>早<rt>はや</rt></ruby>く <ruby>帰<rt>かえ</rt></ruby>らせてください。",
        idealHira: "ねつが あるので きょうは はやく かえらせてください",
        idealRomaji: "netsu ga aru node kyou wa hayaku kaerasete kudasai",
        parts: [
          { label: "Karena demam (熱があるので / 熱がありますから)", any: ["熱があるので", "ねつがあるので", "熱がありますから", "ねつがありますから"], tip: "'Karena ada demam' = 「熱があるので」." },
          { label: "Lebih cepat (早く / はやく)", any: ["早く", "はやく"], tip: "'Lebih cepat' = 「早く (はやく)」." },
          { label: "Izinkan pulang (帰らせてください / かえらせてください)", any: ["帰らせてください", "かえらせてください"], tip: "Meminta izin pulang ke atasan = 「帰らせてください」!" }
        ],
        traps: [
          { bad: ["帰ってください", "かえってください"], msg: "HATI-HATI! 「帰ってください」 artinya kamu MENYURUH ATASAN pulang! Untuk minta izin SAYA pulang wajib kausatif: 「帰らせてください ✅」!" }
        ],
        note: "Ungkapan wajib kerja di Jepang: 早く帰らせてください / 休ませてください."
      },
      {
        id: "Kalau sudah sampai rumah, saya akan segera tidur.",
        hint: "家に着いたら (いえについたら) • すぐ • 寝ます (ねます)",
        idealJp: "<ruby>家<rt>うち</rt></ruby>に <ruby>着<rt>つ</rt></ruby>いたら、すぐ <ruby>寝<rt>ね</rt></ruby>ます。",
        idealHira: "うちに ついたら すぐ ねます",
        idealRomaji: "uchi ni tsuitara sugu nemasu",
        parts: [
          { label: "Sampai di rumah (家に着いたら / うちについたら)", any: ["着いたら", "ついたら"], tip: "着きます -> 着いた + ら = 「着いたら (ついたら)」 (kalau sudah sampai)!" },
          { label: "Segera tidur (すぐ寝ます / すぐに寝ます)", any: ["寝ます", "ねます"], tip: "'Segera tidur' = 「すぐ寝ます (すぐねます)」." }
        ],
        traps: [],
        note: "V-たら sangat natural untuk 'begitu A selesai, langsung lakukan B'."
      }
    ]
  },

  {
    id: "story_n4_03",
    dayNum: 11,
    level: "N4",
    tier: "N4 Menengah",
    title: "Persiapan Liburan ke Kyoto",
    theme: "Pola 〜ておきます, 〜てみたいです, 〜そうです (N4)",
    intro: "Karangan persiapan liburan ke Kyoto: booking hotel dulu, mencoba kuliner, dan cek cuaca!",
    sentences: [
      {
        id: "Bulan depan saya berencana pergi liburan ke Kyoto.",
        hint: "来月 (らいげつ) • 京都へ (きょうとへ) • 旅行に行くつもりです (りょこうにいくつもりです)",
        idealJp: "<ruby>来月<rt>らいげつ</rt></ruby>、<ruby>京都<rt>きょうと</rt></ruby>へ <ruby>旅行<rt>りょこう</rt></ruby>に <ruby>行<rt>い</rt></ruby>くつもりです。",
        idealHira: "らいげつ きょうとへ りょこうに いくつもりです",
        idealRomaji: "raigetsu kyouto e ryokou ni iku tsumori desu",
        parts: [
          { label: "Bulan depan (来月 / らいげつ)", any: ["来月", "らいげつ"], tip: "'Bulan depan' = 「来月 (らいげつ)」." },
          { label: "Ke Kyoto (京都へ / 京都に)", any: ["京都へ", "きょうとへ", "京都に", "きょうとに"], tip: "'Ke Kyoto' = 「京都へ (きょうとへ)」." },
          { label: "Berencana pergi (行くつもりです / いくつもりです)", any: ["行くつもり", "いくつもり", "行きます", "行って", "いって", "いきます"], tip: "'Berencana pergi' = V-辞書形 + つもりです -> 「行くつもりです」!" }
        ],
        traps: [],
        note: "V-辞書形 + つもりです = berniat / berencana."
      },
      {
        id: "Sebelum perjalanan, saya akan memesan hotel terlebih dahulu.",
        hint: "旅行の前に (りょこうのまえに) • ホテルを • 予約しておきます (よやくしておきます)",
        idealJp: "<ruby>旅行<rt>りょこう</rt></ruby>の <ruby>前<rt>まえ</rt></ruby>に、ホテルを <ruby>予約<rt>よやく</rt></ruby>しておきます。",
        idealHira: "りょこうの まえに ほてるを よやくしておきます",
        idealRomaji: "ryokou no mae ni hoteru wo yoyaku shite okimasu",
        parts: [
          { label: "Sebelum perjalanan (旅行の前に)", any: ["旅行の前に", "りょこうのまえに"], tip: "'Sebelum perjalanan' = 「旅行の前に」." },
          { label: "Hotel (ホテルを)", any: ["ホテルを", "ほてるを"], tip: "'Hotel' = 「ホテルを」." },
          { label: "Memesan dulu (予約しておきます)", any: ["予約しておきます", "予約しておいて", "よやくしておいて", "よやくしておきます", "予約しておく", "よやくしておく"], tip: "Persiapan sebelumnya = V-ておきます -> 「予約しておきます」!" }
        ],
        traps: [
          { bad: ["予約してしまいます", "よやくしてしまいます"], msg: "Untuk persiapan sebelum liburan wajib pakai 「〜ておきます」 (予約しておきます ✅), bukan 〜てしまいます!" }
        ],
        note: "V-ておきます = melakukan terlebih dahulu sebagai persiapan."
      },
      {
        id: "Di Kyoto, saya ingin mencoba makan kue teh hijau.",
        hint: "京都で • 抹茶のお菓子を (まっちゃのおかしを) • 食べてみたいです (たべてみたいです)",
        idealJp: "<ruby>京都<rt>きょうと</rt></ruby>で <ruby>抹茶<rt>まっちゃ</rt></ruby>の お<ruby>菓子<rt>かし</rt></ruby>を <ruby>食<rt>た</rt></ruby>べてみたいです。",
        idealHira: "きょうとで まっちゃの おかしを たべてみたいです",
        idealRomaji: "kyouto de maccha no okashi wo tabete mitai desu",
        parts: [
          { label: "Di Kyoto + で (京都で)", any: ["京都で", "きょうとで"], tip: "Makan di Kyoto (aktivitas) -> 「京都で」." },
          { label: "Kue / matcha (お菓子 / ケーキ / 抹茶)", any: ["菓子", "かし", "ケーキ", "けーき", "抹茶", "まっちゃ"], tip: "'Kue teh hijau' = 「抹茶のお菓子 (まっちゃのおかし)」." },
          { label: "Ingin mencoba makan (食べてみたいです)", any: ["食べてみたい", "たべてみたい"], tip: "'Ingin mencoba makan' = 「食べてみたいです」!" }
        ],
        traps: [
          { bad: ["食べるみたい", "たべるみたい"], msg: "JEBAKAN! 「食べるみたい」 = seperti makan! Untuk 'ingin mencoba makan' wajib bentuk て: 「食べてみたいです ✅」!" }
        ],
        note: "V-て + みたいです = ingin mencoba melakukan V."
      },
      {
        id: "Menurut prakiraan cuaca, katanya minggu depan akan hangat.",
        hint: "天気予報によると (てんきよほうによると) • 来週は • 暖かいそうです (あたたかいそうです)",
        idealJp: "<ruby>天気予報<rt>てんきよほう</rt></ruby>によると、<ruby>来週<rt>らいしゅう</rt></ruby>は <ruby>暖<rt>あたた</rt></ruby>かいそうです。",
        idealHira: "てんきよほうによると らいしゅうは あたたかいそうです",
        idealRomaji: "tenkiyohou ni yoru to raishuu wa atatakai sou desu",
        parts: [
          { label: "Menurut prakiraan cuaca (天気予報によると)", any: ["天気予報によると", "てんきよほうによると", "によると"], tip: "'Menurut prakiraan cuaca' = 「天気予報によると」." },
          { label: "Minggu depan (来週は / らいしゅうは)", any: ["来週", "らいしゅう"], tip: "'Minggu depan' = 「来週 (らいしゅう)」." },
          { label: "Katanya hangat (暖かいそうです / あたたかいそうです)", any: ["暖かいそうです", "あたたかいそうです", "温かいそうです"], tip: "Kabar/info ('katanya') -> Bentuk Biasa LENGKAP (pertahankan い!) + そうです -> 「暖かいそうです」!" }
        ],
        traps: [
          { bad: ["暖かそうです", "あたたかそうです"], msg: "JEBAKAN 2 ARTI そうです! Karena ada 'Menurut prakiraan cuaca' (KABAR), pertahankan い -> 「暖かいそうです ✅」! (暖かそう artinya 'kelihatannya hangat')." }
        ],
        note: "〜によると + Bentuk Biasa + そうです = Menurut ..., katanya ...."
      }
    ]
  }
];

// =============================================================================
// ROMAJI -> HIRAGANA CONVERTER (tested clean: raamen -> らーめん, keeki -> けーき!)
// =============================================================================
const SHUKUDAI_ROMAJI_TABLE = [
  ["kya","きゃ"],["kyu","きゅ"],["kyo","きょ"],["sha","しゃ"],["shu","しゅ"],["sho","しょ"],
  ["cha","ちゃ"],["chu","ちゅ"],["cho","ちょ"],["nya","にゃ"],["nyu","にゅ"],["nyo","にょ"],
  ["hya","ひゃ"],["hyu","ひゅ"],["hyo","ひょ"],["mya","みゃ"],["myu","みゅ"],["myo","みょ"],
  ["rya","りゃ"],["ryu","りゅ"],["ryo","りょ"],["gya","ぎゃ"],["gyu","ぎゅ"],["gyo","ぎょ"],
  ["ja","じゃ"],["ju","じゅ"],["jo","じょ"],["bya","びゃ"],["byu","びゅ"],["byo","びょ"],
  ["pya","ぴゃ"],["pyu","ぴゅ"],["pyo","ぴょ"],["shi","し"],["chi","ち"],["tsu","つ"],
  ["ka","か"],["ki","き"],["ku","く"],["ke","け"],["ko","こ"],
  ["sa","さ"],["su","す"],["se","せ"],["so","そ"],
  ["ta","た"],["te","て"],["to","と"],
  ["na","な"],["ni","に"],["nu","ぬ"],["ne","ね"],["no","の"],
  ["ha","は"],["hi","ひ"],["fu","ふ"],["hu","ふ"],["he","へ"],["ho","ほ"],
  ["ma","ま"],["mi","み"],["mu","む"],["me","め"],["mo","も"],
  ["ya","や"],["yu","ゆ"],["yo","よ"],
  ["ra","ら"],["ri","り"],["ru","る"],["re","れ"],["ro","ろ"],
  ["wa","わ"],["wo","を"],["ga","が"],["gi","ぎ"],["gu","ぐ"],["ge","げ"],["go","ご"],
  ["za","ざ"],["ji","じ"],["zi","じ"],["zu","ず"],["ze","ぜ"],["zo","ぞ"],
  ["da","だ"],["de","で"],["do","ど"],
  ["ba","ば"],["bi","び"],["bu","ぶ"],["be","べ"],["bo","ぼ"],
  ["pa","ぱ"],["pi","ぴ"],["pu","ぷ"],["pe","ぺ"],["po","ぽ"],
  ["a","あ"],["i","い"],["u","う"],["e","え"],["o","お"]
];

function shukudaiRomajiToHira(input) {
  let s = String(input || '').toLowerCase()
    .replace(/\bwa\b/g, 'は')
    .replace(/\bo\b/g, 'を')
    .replace(/\be\b/g, 'へ')
    .replace(/[^a-z0-9\u3040-\u30ff\u4e00-\u9fafー]/g, '');

  let out = '';
  let i = 0;
  while (i < s.length) {
    if (i + 1 < s.length && s[i] === s[i + 1] && /[bcdfghjklmpqrstvwxyz]/.test(s[i])) {
      out += 'っ';
      i++;
      continue;
    }
    if (s[i] === 'n' && (i + 1 === s.length || !/[aiueoy]/.test(s[i + 1]))) {
      out += 'ん';
      i++;
      continue;
    }
    let matched = false;
    for (const [rom, kana] of SHUKUDAI_ROMAJI_TABLE) {
      if (s.startsWith(rom, i)) {
        out += kana;
        i += rom.length;
        const lastV = rom[rom.length - 1];
        if (i < s.length && s[i] === lastV && ['a', 'i', 'e', 'o'].includes(lastV)) {
          out += (lastV === 'o' && !['ko','so','to','no','ho','mo','yo','ro','go','zo','do','bo','po'].includes(rom)) ? 'う' : 'ー';
          i++;
        }
        matched = true;
        break;
      }
    }
    if (!matched) { out += s[i]; i++; }
  }
  return out;
}

function shukudaiKataToHira(str) {
  return String(str || '').replace(/[\u30a1-\u30f6]/g, ch => String.fromCharCode(ch.charCodeAt(0) - 0x60));
}

function shukudaiNormJp(str) {
  const raw = String(str || '').trim();
  const hasLatin = /[a-zA-Z]{2,}/.test(raw);
  const base = hasLatin ? shukudaiRomajiToHira(raw) : raw;
  return base.replace(/[\s　。、.,!！?？「」『』]/g, '');
}

// =============================================================================
// WHOLE-PARAGRAPH SAKUBUN GRADER (MENDUKUNG 〜て、/ それから / そして / それに / ですから!)
// =============================================================================
const SAKUBUN_CONNECTORS = [
  { label: "それから (setelah itu)", keys: ["それから"] },
  { label: "そして (dan / lalu)", keys: ["そして"] },
  { label: "それに (selain itu)", keys: ["それに"] },
  { label: "ですから / だから / ので (jadi / karena itu)", keys: ["ですから", "だから", "ので", "それで"] },
  { label: "でも / しかし / 〜が、(tetapi)", keys: ["でも", "しかし", "ですが", "ましたが", "けれど"] },
  { label: "まず (pertama-tama)", keys: ["まず"] },
  { label: "あとで / そのあと (setelah itu)", keys: ["あとで", "そのあと", "後で"] },
  { label: "また (lagi / selain itu)", keys: ["また"] },
  { label: "Sambungan bentuk 〜て / 〜で", keys: ["起きて", "おきて", "食べて", "たべて", "飲んで", "のんで", "行って", "いって", "勉強して", "べんきょうして", "買って", "かって", "借りて", "かりて", "座って", "すわって", "静かで", "しずかで", "甘くて", "あまくて", "かわいくて", "乗って", "のって", "忘れて", "わすれて"] }
];

function detectUsedConnectors(norm, normHira) {
  const found = [];
  SAKUBUN_CONNECTORS.forEach(c => {
    const hit = c.keys.some(k => {
      const kn = shukudaiNormJp(k);
      return norm.includes(kn) || normHira.includes(shukudaiKataToHira(kn));
    });
    if (hit) found.push(c.label);
  });
  return found;
}

function gradeStoryPointAgainstParagraph(sent, normFull, normHiraFull) {
  if (!normFull) {
    return {
      score: 0, ok: false,
      issues: ['⚠️ Karangan masih kosong!'],
      positives: []
    };
  }

  const positives = [];
  const issues = [];
  let matched = 0;

  (sent.parts || []).forEach(p => {
    const hit = p.any.some(v => {
      const vn = shukudaiNormJp(v);
      return normFull.includes(vn) || normHiraFull.includes(shukudaiKataToHira(vn));
    });
    if (hit) { matched++; positives.push(`✓ ${p.label}`); }
    else { issues.push(`❌ ${p.tip}`); }
  });

  const totalP = (sent.parts || []).length || 1;
  // Generic verbs/words that can legitimately appear in OTHER sentences of the same paragraph
  const CROSS_SENTENCE_SAFE_IF_COMPLETE = new Set(['行きます','いきます','います','あります','見ます','みます','起きました','おきました','高い','たかい','売りました','うりました','貸しました','かしました']);
  let penalty = 0;
  (sent.traps || []).forEach(t => {
    const isGenericCross = matched === totalP && t.bad.some(b => CROSS_SENTENCE_SAFE_IF_COMPLETE.has(b));
    if (isGenericCross) return;
    const hasEx = (t.exceptIf || []).some(ex => {
      const en = shukudaiNormJp(ex);
      return normFull.includes(en) || normHiraFull.includes(shukudaiKataToHira(en));
    });
    if (!hasEx) {
      const hitBad = t.bad.some(b => {
        const bn = shukudaiNormJp(b);
        return normFull.includes(bn) || normHiraFull.includes(shukudaiKataToHira(bn));
      });
      if (hitBad) {
        penalty += 25;
        issues.unshift(`🚨 ${t.msg}`);
      }
    }
  });

  const score = Math.max(0, Math.round((matched / totalP) * 100) - penalty);
  return { score, ok: score >= 80 && penalty === 0, issues, positives };
}

// =============================================================================
// STORAGE & STATE (1 PARAGRAF KARANGAN UTUH — MULAI DARI N5 HARI 1!)
// =============================================================================
const STORY_STORE_KEY = 'sensei_shukudai_sakubun_v2';

window.shukudaiStoryState = {
  activeStoryId: null,
  showHints: true,
  showFurigana: true,
  showCatalog: false,
  paragraphInput: '',
  gradedReport: null
};

function getStoryTodayWib() {
  const now = new Date(Date.now() + 7 * 3600 * 1000);
  return now.toISOString().slice(0, 10);
}

function loadStoryStore() {
  const fallback = {
    streak: 0,
    lastCompletedDate: '',
    completedStoryIds: [],
    bestScores: {},
    todayAssignedDate: '',
    todayStoryId: ''
  };
  try {
    const raw = localStorage.getItem(STORY_STORE_KEY);
    if (!raw) return fallback;
    const d = JSON.parse(raw);
    if (!Array.isArray(d.completedStoryIds)) d.completedStoryIds = [];
    if (!d.bestScores) d.bestScores = {};
    return Object.assign(fallback, d);
  } catch (e) { return fallback; }
}

function saveStoryStore(d) {
  try { localStorage.setItem(STORY_STORE_KEY, JSON.stringify(d)); } catch (e) {}
}

function pickTodayStory(store) {
  const stories = window.SHUKUDAI_STORIES || [];
  const today = getStoryTodayWib();
  if (store.todayAssignedDate === today && store.todayStoryId) {
    const found = stories.find(s => s.id === store.todayStoryId);
    if (found) return found;
  }
  const nextUnfinished = stories.find(s => !store.completedStoryIds.includes(s.id));
  const chosen = nextUnfinished || stories[Math.floor((Date.now() + 7 * 3600 * 1000) / 86400000) % stories.length];
  store.todayAssignedDate = today;
  store.todayStoryId = chosen.id;
  saveStoryStore(store);
  return chosen;
}

window.initShukudaiHarian = function() {
  const store = loadStoryStore();
  if (!window.shukudaiStoryState.activeStoryId) {
    const todayStory = pickTodayStory(store);
    window.shukudaiStoryState.activeStoryId = todayStory.id;
  }
  window.renderShukudaiUI();
};

window.selectShukudaiStory = function(storyId) {
  window.shukudaiStoryState.activeStoryId = storyId;
  window.shukudaiStoryState.paragraphInput = '';
  window.shukudaiStoryState.gradedReport = null;
  window.shukudaiStoryState.showCatalog = false;
  window.renderShukudaiUI();
  window.scrollTo({ top: 0, behavior: 'smooth' });
};

window.toggleShukudaiHints = function() {
  window.shukudaiStoryState.showHints = !window.shukudaiStoryState.showHints;
  window.renderShukudaiUI();
};

window.toggleShukudaiFurigana = function() {
  window.shukudaiStoryState.showFurigana = !window.shukudaiStoryState.showFurigana;
  window.renderShukudaiUI();
};

window.toggleShukudaiCatalog = function() {
  window.shukudaiStoryState.showCatalog = !window.shukudaiStoryState.showCatalog;
  window.renderShukudaiUI();
};

window.updateStoryParagraphInput = function(val) {
  window.shukudaiStoryState.paragraphInput = val;
};

window.insertSakubunConnector = function(text) {
  const el = document.getElementById('shukudaiParagraphInput');
  if (!el) return;
  const start = el.selectionStart || el.value.length;
  const end = el.selectionEnd || el.value.length;
  el.value = el.value.slice(0, start) + text + el.value.slice(end);
  window.shukudaiStoryState.paragraphInput = el.value;
  el.focus();
  el.selectionStart = el.selectionEnd = start + text.length;
};

window.retryCurrentStory = function() {
  window.shukudaiStoryState.gradedReport = null;
  window.renderShukudaiUI();
  setTimeout(() => {
    const el = document.getElementById('shukudaiParagraphInput');
    if (el) el.focus();
  }, 50);
};

window.gradeCurrentStory = function() {
  const st = window.shukudaiStoryState;
  const story = (window.SHUKUDAI_STORIES || []).find(s => s.id === st.activeStoryId);
  if (!story) return;

  const pEl = document.getElementById('shukudaiParagraphInput');
  const rawPara = String(pEl ? pEl.value : st.paragraphInput || '').trim();
  st.paragraphInput = rawPara;

  if (!rawPara) {
    if (typeof window.showToastNotification === 'function') {
      window.showToastNotification('⚠️ Tulis dulu karangan bahasa Jepangmu sebelum dikoreksi ya!');
    }
    return;
  }

  const normFull = shukudaiNormJp(rawPara);
  const normHiraFull = shukudaiKataToHira(normFull);
  const converted = /[a-zA-Z]{2,}/.test(rawPara) ? normFull : '';
  const connectorsUsed = detectUsedConnectors(normFull, normHiraFull);

  // Evaluasi setiap poin cerita terhadap KESELURUHAN paragraf (bebas gabung pakai 〜て、/ それから / そして / それに!)
  const sentenceResults = story.sentences.map((sent, idx) => {
    const g = gradeStoryPointAgainstParagraph(sent, normFull, normHiraFull);
    return { idx, sent, grade: g };
  });

  const baseScore = Math.round(sentenceResults.reduce((acc, r) => acc + r.grade.score, 0) / (sentenceResults.length || 1));
  const connectorBonus = (baseScore >= 50 && connectorsUsed.length >= 2) ? 5 : 0;
  const avgScore = Math.min(100, baseScore + connectorBonus);

  let grade = 'C', verdict = '💪 Jangan menyerah! Baca poin yang terlewat / salah partikel di bawah lalu perbaiki karanganmu!';
  if (avgScore >= 92) { grade = 'S'; verdict = '💮 Luar Biasa! Sakubun bahasa Jepangmu mengalir natural dan sangat tepat!'; }
  else if (avgScore >= 80) { grade = 'A'; verdict = '✅ Bagus Sekali! Cerita & pola bahasamu sudah sangat baik!'; }
  else if (avgScore >= 60) { grade = 'B'; verdict = '🟡 Lumayan! Ada beberapa partikel atau detail cerita yang perlu dipoles.'; }

  st.gradedReport = { avgScore, grade, verdict, rawPara, converted, connectorsUsed, connectorBonus, sentenceResults };

  const store = loadStoryStore();
  const today = getStoryTodayWib();
  if (!store.bestScores[story.id] || avgScore > store.bestScores[story.id]) {
    store.bestScores[story.id] = avgScore;
  }
  if (avgScore >= 70 && !store.completedStoryIds.includes(story.id)) {
    store.completedStoryIds.push(story.id);
  }
  if (store.lastCompletedDate !== today) {
    const yest = new Date(Date.now() + 7 * 3600 * 1000 - 86400000).toISOString().slice(0, 10);
    store.streak = (store.lastCompletedDate === yest) ? (store.streak + 1) : 1;
    store.lastCompletedDate = today;
  }
  saveStoryStore(store);

  window.renderShukudaiUI();
  const repEl = document.getElementById('shukudaiReportSection');
  if (repEl) repEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
};

window.renderShukudaiUI = function() {
  const container = document.getElementById('shukudaiHarianContainer');
  if (!container) return;

  const st = window.shukudaiStoryState;
  const store = loadStoryStore();
  const stories = window.SHUKUDAI_STORIES || [];
  const story = stories.find(s => s.id === st.activeStoryId) || stories[0];
  if (!story) return;

  const isN4 = story.level === 'N4';
  const fullIndoStory = story.sentences.map(s => s.id).join(' ');
  const fullIdealJpPlain = story.sentences.map(s => s.idealJp.replace(/<rt>.*?<\/rt>/g, '').replace(/<[^>]+>/g, '')).join(' ');
  const fullIdealJpHtml = story.sentences.map(s => st.showFurigana ? s.idealJp : s.idealJp.replace(/<rt>.*?<\/rt>/g, '')).join(' ');

  const currentIdx = stories.findIndex(s => s.id === story.id);
  const nextStory = stories[(currentIdx + 1) % stories.length];

  const quickConnectors = [
    { txt: 'それから、', label: 'それから (setelah itu)' },
    { txt: 'そして、', label: 'そして (dan/lalu)' },
    { txt: 'それに、', label: 'それに (selain itu)' },
    { txt: 'ですから、', label: 'ですから (jadi)' },
    { txt: 'でも、', label: 'でも (tetapi)' },
    { txt: 'まず、', label: 'まず (pertama)' }
  ];

  let catalogHtml = '';
  if (st.showCatalog) {
    catalogHtml = `
      <div class="bg-slate-900/95 border border-pink-500/40 rounded-2xl p-5 shadow-2xl space-y-3">
        <div class="flex items-center justify-between border-b border-slate-800 pb-2.5">
          <div class="font-black text-white text-sm">📚 Kurikulum Sakubun Harian (Mulai N5 Hari 1 ➔ N4)</div>
          <button onclick="window.toggleShukudaiCatalog()" class="text-xs text-slate-400 hover:text-white px-2 py-1 rounded bg-slate-800">✕ Tutup</button>
        </div>
        <div class="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
          ${stories.map(s => {
            const done = store.completedStoryIds.includes(s.id);
            const best = store.bestScores[s.id];
            const isAct = s.id === story.id;
            return `
              <button onclick="window.selectShukudaiStory('${s.id}')" class="text-left p-3.5 rounded-xl border transition-all ${isAct ? 'border-pink-500 bg-pink-950/35 ring-1 ring-pink-500/50' : 'border-slate-800 bg-slate-950/70 hover:border-slate-600'}">
                <div class="flex items-center justify-between gap-2">
                  <span class="text-[11px] font-black px-2 py-0.5 rounded ${s.level === 'N4' ? 'bg-sky-500/20 text-sky-300' : 'bg-emerald-500/20 text-emerald-300'}">Hari ${s.dayNum} • ${s.tier}</span>
                  ${done ? `<span class="text-[11px] font-bold text-emerald-400">✓ Lulus (${best}/100)</span>` : (best !== undefined ? `<span class="text-[11px] text-amber-400">Skor: ${best}</span>` : '<span class="text-[11px] text-slate-500">Baru</span>')}
                </div>
                <div class="font-black text-white text-sm mt-1.5">${s.title}</div>
                <div class="text-[11px] text-slate-400 mt-0.5">${s.theme}</div>
              </button>`;
          }).join('')}
        </div>
      </div>`;
  }

  let reportHtml = '';
  if (st.gradedReport) {
    const rep = st.gradedReport;
    const isPassed = rep.avgScore >= 75;
    reportHtml = `
      <div id="shukudaiReportSection" class="space-y-4">
        <div class="p-6 rounded-2xl border-2 ${isPassed ? 'bg-gradient-to-r from-emerald-950/80 to-slate-900 border-emerald-500/50' : 'bg-gradient-to-r from-red-950/80 to-slate-900 border-red-500/50'} shadow-2xl space-y-4">
          <div class="flex flex-wrap items-center justify-between gap-4 border-b border-slate-800 pb-4">
            <div>
              <span class="px-2.5 py-1 rounded-lg text-xs font-black ${isPassed ? 'bg-emerald-500/20 text-emerald-300' : 'bg-red-500/20 text-red-300'}">📋 RAPOR KOREKSI SAKUBUN SENSEI • GRADE ${rep.grade}</span>
              <div class="text-3xl md:text-4xl font-black text-white mt-2">${rep.avgScore} <span class="text-base text-slate-400 font-normal">/ 100 Poin ${rep.connectorBonus ? '<span class="text-xs text-emerald-400 font-bold">(+5 Bonus Alur &amp; Kata Sambung!)</span>' : ''}</span></div>
              <p class="text-xs md:text-sm text-slate-200 mt-1">${rep.verdict}</p>
            </div>
            <div class="flex flex-wrap gap-2">
              <button onclick="window.retryCurrentStory()" class="px-4 py-2.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-black text-xs shadow">🔄 Edit &amp; Perbaiki Sakubun</button>
              <button onclick="window.selectShukudaiStory('${nextStory.id}')" class="px-4 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-black text-xs shadow">⏭️ Cerita Berikutnya (Hari ${nextStory.dayNum})</button>
            </div>
          </div>

          <!-- Your Submitted Sakubun + Connector Praise -->
          <div class="p-4 rounded-xl bg-slate-950/80 border border-slate-800 space-y-2 text-xs">
            <div class="font-bold text-slate-300">✍️ Karangan Sakubun Kamu:</div>
            <div class="text-sm md:text-base text-white nihongo leading-relaxed whitespace-pre-line">${rep.rawPara}</div>
            ${rep.converted ? `<div class="text-[11px] text-sky-300">🔤 Romaji terbaca sebagai: <span class="nihongo text-sm font-bold">${rep.converted}</span></div>` : ''}
            ${rep.connectorsUsed.length
              ? `<div class="pt-1.5 flex flex-wrap items-center gap-1.5"><span class="text-emerald-400 font-bold">✨ Kata Sambung &amp; Alur Bagus Terdeteksi:</span>${rep.connectorsUsed.map(c => `<span class="px-2 py-0.5 rounded bg-emerald-950/80 border border-emerald-500/40 text-emerald-200 text-[11px]">${c}</span>`).join('')}</div>`
              : `<div class="pt-1.5 text-amber-300">💡 <b>Tips Alur Sakubun:</b> Coba sambung kalimatmu pakai bentuk <b>〜て、</b> atau kata sambung seperti <b>それから / そして / それに / ですから</b> biar cerita makin mengalir natural!</div>`
            }
          </div>

          <!-- Full Ideal Japanese Story -->
          <div class="p-4 rounded-xl bg-slate-950/90 border border-emerald-500/40 space-y-2">
            <div class="flex flex-wrap items-center justify-between gap-2">
              <span class="text-xs font-black text-emerald-300">📖 Contoh Karangan Jepang Ideal Sensei (Utuh 1 Paragraf):</span>
              <button onclick="playNativeSpeech && playNativeSpeech('${encodeURIComponent(fullIdealJpPlain)}')" class="px-3 py-1 rounded-lg bg-sky-600 hover:bg-sky-500 text-white text-xs font-bold shadow">🔊 Dengarkan Seluruh Cerita</button>
            </div>
            <div class="text-lg md:text-xl font-bold text-white nihongo leading-loose">${fullIdealJpHtml}</div>
          </div>
        </div>

        <!-- Detailed Check per Story Point -->
        <div class="space-y-3">
          <div class="text-sm font-black text-amber-300">🔍 Cek Poin Cerita &amp; Koreksi Kesalahan Sensei:</div>
          ${rep.sentenceResults.map(r => {
            const ok = r.grade.ok;
            const idealHtml = st.showFurigana ? r.sent.idealJp : r.sent.idealJp.replace(/<rt>.*?<\/rt>/g, '');
            const safePlain = r.sent.idealJp.replace(/<rt>.*?<\/rt>/g, '').replace(/<[^>]+>/g, '').replace(/'/g, '');
            const safeId = r.sent.id.replace(/'/g, '');
            const safeNote = r.sent.note.replace(/'/g, '');
            return `
              <div class="p-4 md:p-5 rounded-2xl border ${ok ? 'border-emerald-500/50 bg-emerald-950/20' : 'border-red-500/55 bg-red-950/25'} space-y-2.5 text-xs">
                <div class="flex flex-wrap items-center justify-between gap-2 border-b border-slate-800 pb-2">
                  <div class="font-black text-white text-sm">Poin ${r.idx + 1}: 🇮🇩 "${r.sent.id}"</div>
                  <span class="px-2.5 py-0.5 rounded font-black ${ok ? 'bg-emerald-500/20 text-emerald-300' : 'bg-red-500/20 text-red-300'}">${ok ? '✓ Tercakup Tepat' : '🚨 Ada yang Salah / Terlewat'} (${r.grade.score}/100)</span>
                </div>
                ${r.grade.issues.length ? `
                  <div class="p-3 rounded-xl bg-slate-950/85 border border-red-500/35 space-y-1">
                    <div class="font-black text-red-300">🚨 Koreksi &amp; Penjelasan Sensei:</div>
                    ${r.grade.issues.map(iss => `<div class="text-red-200 leading-relaxed">${iss}</div>`).join('')}
                  </div>` : ''}
                ${r.grade.positives.length ? `<div class="flex flex-wrap gap-1.5">${r.grade.positives.map(p => `<span class="px-2 py-0.5 rounded bg-emerald-950/70 border border-emerald-500/30 text-emerald-300 text-[11px]">${p}</span>`).join('')}</div>` : ''}
                <div class="p-3 rounded-xl bg-emerald-950/45 border border-emerald-500/30 space-y-1">
                  <div class="font-bold text-emerald-300">✅ Referensi Sensei:</div>
                  <div class="text-base font-black text-white nihongo">${idealHtml}</div>
                  <div class="text-[11px] text-amber-300 nihongo">Hiragana: ${r.sent.idealHira} <span class="text-slate-400 font-mono ml-2">(${r.sent.idealRomaji})</span></div>
                  <div class="text-[11px] text-sky-300 pt-1">📐 <b>Pemahaman:</b> ${r.sent.note}</div>
                </div>
                ${!ok ? `<div class="flex justify-end"><button onclick="window.saveItemToAnkiSRS && window.saveItemToAnkiSRS('${safePlain}', '${r.sent.idealHira.replace(/'/g,'')}', '${safeId}', '${safeNote}')" class="px-2.5 py-1 rounded-lg bg-indigo-600 hover:bg-indigo-500 text-white font-bold text-[11px]">➕ Simpan ke Anki SRS</button></div>` : ''}
              </div>`;
          }).join('')}
        </div>
      </div>`;
  }

  container.innerHTML = `
    <div class="bg-slate-900/95 border border-slate-800 rounded-2xl overflow-hidden shadow-2xl">
      <div class="h-3.5 bg-gradient-to-r from-pink-600 via-rose-500 to-amber-500"></div>
      <div class="p-6 md:p-7 space-y-5">
        <div class="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div>
            <div class="flex flex-wrap items-center gap-2 mb-1">
              <span class="px-2.5 py-0.5 rounded-full text-[11px] font-black ${isN4 ? 'bg-sky-500/20 text-sky-300 border-sky-500/40' : 'bg-emerald-500/20 text-emerald-300 border-emerald-500/40'} border">📝 SAKUBUN HARI ${story.dayNum} • ${story.tier}</span>
              <span class="px-2.5 py-0.5 rounded-full text-[11px] font-black bg-amber-500/20 text-amber-300 border border-amber-500/40">🔥 Streak: ${store.streak} Hari</span>
              <span class="text-xs text-slate-400">Lulus: <b>${store.completedStoryIds.length}/${stories.length}</b> Cerita</span>
            </div>
            <h1 class="text-2xl md:text-3xl font-black text-white tracking-tight">📝 Sakubun Harian: "${story.title}"</h1>
            <p class="text-xs md:text-sm text-slate-400 mt-1">${story.intro} (${story.theme})</p>
          </div>
          <div class="flex flex-wrap items-center gap-2 shrink-0">
            <button onclick="window.toggleShukudaiCatalog()" class="px-3.5 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 border border-pink-500/40 text-pink-300 font-black text-xs shadow">📚 Pilih Cerita (${stories.length} N5–N4)</button>
            <button onclick="window.toggleShukudaiHints()" class="px-3 py-2 rounded-xl border text-xs font-bold ${st.showHints ? 'bg-amber-500/20 border-amber-500/40 text-amber-300' : 'bg-slate-800 border-slate-700 text-slate-400'}">${st.showHints ? '💡 Clue: ON' : '🙈 Clue: OFF'}</button>
            <button onclick="window.toggleShukudaiFurigana()" class="px-3 py-2 rounded-xl border text-xs font-bold ${st.showFurigana ? 'bg-sky-500/20 border-sky-500/40 text-sky-300' : 'bg-slate-800 border-slate-700 text-slate-400'}">${st.showFurigana ? '👁️ Furigana: ON' : '🙈 Furigana: OFF'}</button>
          </div>
        </div>

        <!-- Cohesive Indonesian Story Card -->
        <div class="p-5 rounded-2xl bg-gradient-to-br from-slate-950 via-slate-950 to-pink-950/25 border-2 border-pink-500/40 space-y-2.5 shadow-inner">
          <div class="flex flex-wrap items-center justify-between gap-2">
            <span class="text-xs font-black uppercase tracking-wider text-pink-300">📖 Cerita Sakubun Bahasa Indonesia (${getStoryTodayWib()}):</span>
            <span class="text-[11px] text-slate-400">Tulis 1 paragraf utuh ke Bahasa Jepang — bebas gabung pakai 〜て / それから / そして / それに!</span>
          </div>
          <p class="text-base md:text-lg font-bold text-amber-100 leading-relaxed">${fullIndoStory}</p>
        </div>

        <!-- Single Cohesive Sakubun Writing Box -->
        <div class="space-y-3">
          <div class="flex flex-wrap items-center justify-between gap-2">
            <span class="text-xs font-bold text-slate-300">✍️ Tulis Karangan Sakubun Utuhmu di Sini (Kanji / Hiragana / Romaji):</span>
            <span class="text-[11px] text-emerald-300 font-semibold">✨ Bonus +5 poin jika pakai kata sambung natural!</span>
          </div>

          <!-- Quick Connector Chips -->
          <div class="flex flex-wrap items-center gap-1.5">
            <span class="text-[11px] text-slate-400 font-bold mr-1">➕ Sisipkan Sambungan:</span>
            ${quickConnectors.map(c => `
              <button type="button" onclick="window.insertSakubunConnector('${c.txt}')" class="px-2.5 py-1 rounded-lg bg-slate-800 hover:bg-pink-600/40 border border-slate-700 hover:border-pink-400/50 text-slate-200 text-[11px] font-bold nihongo transition-all">${c.label}</button>
            `).join('')}
          </div>

          <textarea id="shukudaiParagraphInput" rows="6" oninput="window.updateStoryParagraphInput(this.value)" placeholder="Tulis seluruh cerita jadi 1 paragraf mengalir di sini bro!&#10;Bebas sambung pakai bentuk 〜て、 atau それから / そして / それに / ですから / でも.&#10;Contoh: 毎朝、6時に起きて、パンを食べて、コーヒーを飲みます。それから、7時に電車で会社へ行きます。..." class="w-full rounded-2xl bg-slate-950 border-2 border-slate-700 focus:border-pink-500 focus:ring-2 focus:ring-pink-500/30 text-white text-base md:text-lg p-4 outline-none nihongo leading-relaxed">${st.paragraphInput || ''}</textarea>

          ${st.showHints ? `
            <div class="p-3.5 rounded-xl bg-slate-950/75 border border-amber-500/25 text-xs text-amber-200/90 space-y-1">
              <div class="font-bold text-amber-300">💡 Bank Clue Kosakata Cerita Ini (Klik "🙈 Clue: OFF" di atas kalau mau tes murni):</div>
              ${story.sentences.map((s, i) => `<div>• ${s.hint}</div>`).join('')}
            </div>` : ''}

          <div class="flex flex-wrap items-center justify-between gap-3 pt-1">
            <span class="text-xs text-slate-400">Sensei akan memeriksa semua poin cerita, partikel, tense, dan alur sambunganmu sekaligus.</span>
            <button onclick="window.gradeCurrentStory()" class="px-6 py-3 rounded-xl bg-gradient-to-r from-pink-600 via-rose-600 to-amber-600 hover:from-pink-500 hover:to-amber-500 text-white font-black text-sm shadow-lg active:scale-95">
              🤖 Kirim &amp; Koreksi Sakubun Sensei
            </button>
          </div>
        </div>
      </div>
    </div>

    ${catalogHtml}

    ${reportHtml}
  `;
};
