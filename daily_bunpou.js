/**
 * SENSEI CBT - BELAJAR BUNPOU HARIAN (N5 & N4 DAILY GRAMMAR COACH)
 * Fitur:
 * - 📅 Misi Bunpou Harian (1 Materi N5 + 1 Materi N4 + 8 Soal Latihan/Hari) + Streak Harian
 * - 📚 24 Unit Kurikulum Inti Bunpou N5 & N4 lengkap dengan Rumus, Arti, Jebakan & Contoh Ber-Kanji + Furigana
 * - 🚨 Koreksi & Pemahaman Sensei Otomatis saat Salah Jawab (menjelaskan spesifik KENAPA opsi yang dipilih salah & KENAPA jawaban benar itu tepat)
 * - 🔥 Bank Soal Salah Tersimpan Otomatis (Drill Ulang sampai paham) + ➕ Simpan ke Anki SRS
 */

window.BUNPOU_DAILY_LESSONS = [
  // ===================== LEVEL N5 (12 UNIT INTI) =====================
  {
    id: "n5_wa_ga",
    level: "N5",
    title: "Partikel は (wa) vs が (ga)",
    formula: "Topik + は + Keterangan  |  Subjek Baru / Kata Tanya / Suka-Bisa + が",
    meaning: "Penanda topik pembicaraan vs penanda subjek/fokus informasi baru",
    summary: "は (wa) menandai TOPIK yang sudah diketahui bersama (fokus ada di belakang は). が (ga) menandai SUBJEK baru, keberadaan (あります/います), kata tanya (だれが/なにが), atau objek dari 好き・上手・わかります・できます.",
    commonTrap: "Sering pakai は setelah kata tanya (だれは ❌ -> だれが ✅) atau sebelum 好き/わかります/あります saat memperkenalkan benda baru.",
    examples: [
      { jp: "<ruby>誰<rt>だれ</rt></ruby><b>が</b> <ruby>来<rt>き</rt></ruby>ましたか。— <ruby>田中<rt>たなか</rt></ruby>さん<b>が</b> <ruby>来<rt>き</rt></ruby>ました。", id: "Siapa yang datang? — Pak Tanaka yang datang. (Fokus subjek = が)" },
      { jp: "<ruby>私<rt>わたし</rt></ruby><b>は</b> <ruby>日本料理<rt>にほんりょうり</rt></ruby><b>が</b> <ruby>好<rt>す</rt></ruby>きです。", id: "Saya suka masakan Jepang. (Topik = は, objek suka = が)" }
    ],
    quiz: [
      {
        q: "A：だれ（　　） その ケーキを <ruby>作<rt>つく</rt></ruby>りましたか。\nB：<ruby>母<rt>はは</rt></ruby>（　　） <ruby>作<rt>つく</rt></ruby>りました。",
        opts: ["が ／ が", "は ／ は", "を ／ が", "に ／ は"],
        ans: 0,
        whyWrong: {
          1: "Kata tanya seperti だれ・なに・どこ TIDAK BOLEH diikuti は! Jawaban atas kata tanya subjek juga wajib pakai が.",
          2: "を menandai objek yang dikenai tindakan, bukan pelaku (siapa yang membuat).",
          3: "に dipakai untuk tujuan/waktu/penerima, bukan pelaku pembuat kue."
        },
        rule: "Kata tanya subjek (だれが / なにが) dan jawabannya selalu memakai partikel が."
      },
      {
        q: "<ruby>私<rt>わたし</rt></ruby>は <ruby>漢字<rt>かんじ</rt></ruby>（　　） あまり わかりません。",
        opts: ["が", "を", "で", "に"],
        ans: 0,
        whyWrong: {
          1: "わかります (mengerti) adalah kata kerja intransitif/keadaan, jadi objeknya memakai が, BUKAN を!",
          2: "で menandai tempat aktivitas atau alat, bukan objek dari わかります.",
          3: "に menandai target/tujuan, bukan hal yang dimengerti."
        },
        rule: "わかります・できます・あります・好きです・上手です selalu berpasangan dengan partikel が."
      }
    ]
  },
  {
    id: "n5_ni_de",
    level: "N5",
    title: "Partikel に (ni) vs で (de) untuk Tempat",
    formula: "Tempat + に + います/あります/住みます/行きます  |  Tempat + で + Aktivitas (食べます/勉強します)",
    meaning: "Lokasi keberadaan & tujuan (に) vs lokasi terjadinya aksi (で)",
    summary: "に dipakai kalau di tempat itu hanya ADA (います/あります), TINGGAL (住んでいます), atau menjadi TUJUAN (行きます/入ります). で dipakai kalau kamu MELAKUKAN AKTIVITAS di dalam tempat itu (makan, belajar, bekerja, membeli).",
    commonTrap: "Sering tertukar 「図書館に勉強します ❌」 — karena belajar adalah aktivitas aktif, wajib pakai で (図書館で勉強します ✅).",
    examples: [
      { jp: "<ruby>部屋<rt>へや</rt></ruby><b>に</b> <ruby>猫<rt>ねこ</rt></ruby>が います。", id: "Di kamar ada kucing. (Keberadaan statis = に)" },
      { jp: "<ruby>図書館<rt>としょかん</rt></ruby><b>で</b> <ruby>日本語<rt>にほんご</rt></ruby>を <ruby>勉強<rt>べんきょう</rt></ruby>します。", id: "Belajar bahasa Jepang di perpustakaan. (Aktivitas = で)" }
    ],
    quiz: [
      {
        q: "<ruby>昨日<rt>きのう</rt></ruby> <ruby>駅前<rt>えきまえ</rt></ruby>の レストラン（　　） <ruby>友達<rt>ともだち</rt></ruby>と <ruby>晩<rt>ばん</rt></ruby>ごはんを <ruby>食<rt>た</rt></ruby>べました。",
        opts: ["で", "に", "へ", "を"],
        ans: 0,
        whyWrong: {
          1: "に hanya untuk keberadaan (います/あります) atau tujuan. 'Makan malam' adalah aktivitas di dalam restoran, jadi wajib で.",
          2: "へ hanya untuk arah pergi/datang (行きます/来ます), tidak bisa untuk makan.",
          3: "を menandai objek makanan (晩ごはんを), bukan lokasi restoran."
        },
        rule: "Lokasi terjadinya aksi/kegiatan (食べる・買う・働く・勉強する) selalu memakai partikel で."
      },
      {
        q: "<ruby>来年<rt>らいねん</rt></ruby>から <ruby>東京<rt>とうきょう</rt></ruby>（　　） <ruby>住<rt>す</rt></ruby>みます。",
        opts: ["に", "で", "を", "へ"],
        ans: 0,
        whyWrong: {
          1: "住みます (tinggal/menetap) adalah kata kerja keberadaan/domisili, jadi pasangannya に, bukan で!",
          2: "を bukan penanda tempat tinggal.",
          3: "へ dipakai untuk arah perjalanan (行きます), bukan tempat menetap."
        },
        rule: "Kata kerja keberadaan & menetap (います・あります・住みます・泊まります) selalu memakai に."
      }
    ]
  },
  {
    id: "n5_wo_kara_made",
    level: "N5",
    title: "Partikel を (wo) • から (kara) • まで (made)",
    formula: "Objek + を + Kata Kerja  |  Awal + から + Akhir + まで",
    meaning: "Objek langsung & rentang waktu/jarak dari... sampai...",
    summary: "を menandai objek tindakan (本を読みます) dan juga tempat yang dilalui/ditinggalkan (公園を散歩します・電車を降ります). から artinya 'dari', まで artinya 'sampai'.",
    commonTrap: "Lupa bahwa 散歩します (jalan-jalan), 渡ります (menyeberang), 降ります (turun kendaraan), dan 出ます (keluar) memakai を, bukan で/に!",
    examples: [
      { jp: "<ruby>毎朝<rt>まいあさ</rt></ruby> <ruby>公園<rt>こうえん</rt></ruby><b>を</b> <ruby>散歩<rt>さんぽ</rt></ruby>します。", id: "Setiap pagi jalan-jalan mengelilingi taman. (Melalui ruang = を)" },
      { jp: "<ruby>仕事<rt>しごと</rt></ruby>は 9<ruby>時<rt>じ</rt></ruby><b>から</b> 5<ruby>時<rt>じ</rt></ruby><b>まで</b> です。", id: "Pekerjaan dari jam 9 sampai jam 5." }
    ],
    quiz: [
      {
        q: "<ruby>次<rt>つぎ</rt></ruby>の <ruby>駅<rt>えき</rt></ruby>で <ruby>電車<rt>でんしゃ</rt></ruby>（　　） <ruby>降<rt>お</rt></ruby>ります。",
        opts: ["を", "に", "で", "へ"],
        ans: 0,
        whyWrong: {
          1: "に dipakai saat NAIK kendaraan (電車に乗ります). Saat TURUN (降ります), wajib pakai を!",
          2: "で menandai tempat stasiunnya (駅で), bukan kendaraannya.",
          3: "へ adalah arah menuju, bukan turun dari kendaraan."
        },
        rule: "Naik = 電車に乗ります (に). Turun = 電車を降ります (を). Jangan sampai tertukar!"
      },
      {
        q: "<ruby>毎朝<rt>まいあさ</rt></ruby> 7<ruby>時<rt>じ</rt></ruby>に <ruby>家<rt>うち</rt></ruby>（　　） <ruby>出<rt>で</rt></ruby>ます。",
        opts: ["を", "に", "で", "まで"],
        ans: 0,
        whyWrong: {
          1: "に dipakai saat MASUK (部屋に入ります). Saat KELUAR meninggalkan tempat (出ます), pakai を!",
          2: "で dipakai untuk aktivitas di dalam rumah, bukan meninggalkan rumah.",
          3: "まで artinya 'sampai', tidak cocok dengan keluar rumah."
        },
        rule: "Meninggalkan titik asal (家を出ます・部屋を出ます・大学を出ます) memakai partikel を."
      }
    ]
  },
  {
    id: "n5_te_imasu",
    level: "N5",
    title: "Pola 〜ています (Sedang vs Status/Kondisi)",
    formula: "Kata Kerja Bentuk て + います",
    meaning: "1) Sedang melakukan (aksi)  2) Status/hasil yang masih berlanjut (menikah, tinggal, kenal, memakai)",
    summary: "Bukan cuma 'sedang'! Untuk kata kerja perubahan seketika seperti 結婚します (menikah), 知ります (tahu), 住みます (tinggal), 持ちます (punya), 着ます (memakai baju), bentuk 〜ています berarti STATUS saat ini.",
    commonTrap: "Menjawab negatif dari 知っています dengan 知りません ✅ (BUKAN 知っていません ❌)! Ini jebakan paling terkenal di N5 & JFT A2.",
    examples: [
      { jp: "<ruby>今<rt>いま</rt></ruby> <ruby>雨<rt>あめ</rt></ruby>が <ruby>降<rt>ふ</rt></ruby>っ<b>ています</b>。", id: "Sekarang sedang turun hujan. (Aksi sedang berlangsung)" },
      { jp: "ミラーさんは <ruby>大阪<rt>おおさか</rt></ruby>に <ruby>住<rt>す</rt></ruby>ん<b>でいます</b>。", id: "Pak Miller tinggal di Osaka. (Status domisili)" }
    ],
    quiz: [
      {
        q: "A：<ruby>山田<rt>やまだ</rt></ruby>さんの <ruby>電話番号<rt>でんわばんごう</rt></ruby>を <ruby>知<rt>し</rt></ruby>っていますか。\nB：いいえ、（　　）。",
        opts: ["知りません", "知っていません", "知ります", "知りました"],
        ans: 0,
        whyWrong: {
          1: "JEBAKAN KLASIK! Negatif dari 知っています (tahu) adalah 知りません, BUKAN 知っていません!",
          2: "知ります adalah kalimat positif, tidak cocok setelah いいえ (tidak).",
          3: "知りました artinya 'sudah jadi tahu' (positif lampau), salah setelah いいえ."
        },
        rule: "Pengecualian wajib hafal: 知っています (tahu) ⇄ 知りません (tidak tahu)."
      },
      {
        q: "あそこに <ruby>赤<rt>あか</rt></ruby>い シャツを （　　） <ruby>人<rt>ひと</rt></ruby>が <ruby>田中<rt>たなか</rt></ruby>さんです。",
        opts: ["着ている", "着る", "着た", "着て"],
        ans: 0,
        whyWrong: {
          1: "着る berarti 'akan memakai' (kebiasaan/masa depan), bukan sedang mengenakan baju sekarang.",
          2: "着た berarti 'sudah memakai' di masa lampau, kurang natural untuk mendeskripsikan pakaian yang sedang dipakai orang itu.",
          3: "着て tanpa いる belum lengkap untuk menerangkan kata benda 人."
        },
        rule: "Status pakaian yang sedang dikenakan (着ている・はいている・かけている) selalu memakai bentuk 〜ている."
      }
    ]
  },
  {
    id: "n5_temoii_tewaikenai",
    level: "N5",
    title: "Izin (〜てもいいですか) vs Larangan (〜てはいけません)",
    formula: "V-て + も いいですか (Bolehkah?)  |  V-て + は いけません (Tidak boleh / Dilarang)",
    meaning: "Meminta/memberi izin & menyatakan larangan keras",
    summary: "Gabungkan bentuk て dengan もいいです untuk izin ('boleh'), dan dengan はいけません untuk larangan ('tidak boleh'). Perhatikan perubahan て/で (contoh: 飲んでもいい・遊んではいけません).",
    commonTrap: "Lupa mengubah て menjadi で untuk kata kerja berakhiran ぶ・む・ぬ・ぐ (contoh: 泳いで ✅, bukan 泳いて ❌).",
    examples: [
      { jp: "ここで <ruby>写真<rt>しゃしん</rt></ruby>を <ruby>撮<rt>と</rt></ruby>っ<b>てもいいですか</b>。", id: "Bolehkah saya mengambil foto di sini?" },
      { jp: "<ruby>美術館<rt>びじゅつかん</rt></ruby>の <ruby>中<rt>なか</rt></ruby>で <ruby>写真<rt>しゃしん</rt></ruby>を <ruby>撮<rt>と</rt></ruby>っ<b>てはいけません</b>。", id: "Di dalam museum tidak boleh mengambil foto." }
    ],
    quiz: [
      {
        q: "ここで たばこを （　　） は いけません。",
        opts: ["吸って", "吸いて", "吸んで", "吸うて"],
        ans: 0,
        whyWrong: {
          1: "吸います (すいます) golongan 1 akhiran い/う berubah menjadi って (吸って), bukan いて.",
          2: "んで hanya untuk akhiran び・み・に (遊びます->遊んで, 飲みます->飲んで).",
          3: "Bentuk て tidak pernah memakai うて dalam bahasa standar."
        },
        rule: "Golongan 1 akhiran い・ち・り -> って (吸います -> 吸って + はいけません = dilarang merokok)."
      },
      {
        q: "A：ここに <ruby>座<rt>すわ</rt></ruby>ってもいいですか。\nB：すみません、ここは ちょっと…。（　　）",
        opts: ["座ってはいけません", "座らなくてもいいです", "座ってもいいです", "座りたいです"],
        ans: 0,
        whyWrong: {
          1: "〜なくてもいいです artinya 'tidak perlu duduk', bukan menolak izin.",
          2: "Konteksnya 'すみません、ここはちょっと…' (penolakan halus), jadi tidak mungkin mengizinkan.",
          3: "座りたいです artinya 'saya ingin duduk', tidak nyambung dengan konteks penolakan."
        },
        rule: "Menolak permintaan izin (〜てもいいですか) menggunakan 〜てはいけません (atau penolakan halus すみません、ちょっと…)."
      }
    ]
  },
  {
    id: "n5_nakereba_nakutemo",
    level: "N5",
    title: "Kewajiban (〜なければなりません) vs Tidak Perlu (〜なくてもいいです)",
    formula: "V-ない (buang い) + ければなりません (Harus)  |  V-ない (buang い) + くてもいいです (Tidak perlu)",
    meaning: "Menyatakan keharusan vs kebebasan tidak perlu melakukan",
    summary: "Keduanya berasal dari bentuk ない! Hapus huruf い di akhir bentuk ない lalu tempelkan ければなりません (= HARUS) atau くてもいいです (= TIDAK PERLU / boleh tidak).",
    commonTrap: "Tertukar antara 'tidak boleh' (〜てはいけません) dengan 'tidak perlu' (〜なくてもいいです)! Kalau dilarang = てはいけません, kalau tidak wajib = なくてもいいです.",
    examples: [
      { jp: "<ruby>薬<rt>くすり</rt></ruby>を <ruby>飲<rt>の</rt></ruby>ま<b>なければなりません</b>。", id: "Harus minum obat." },
      { jp: "<ruby>明日<rt>あした</rt></ruby>は <ruby>休<rt>やす</rt></ruby>みですから、<ruby>早<rt>はや</rt></ruby>く <ruby>起<rt>お</rt></ruby>き<b>なくてもいいです</b>。", id: "Karena besok libur, tidak perlu bangun pagi." }
    ],
    quiz: [
      {
        q: "<ruby>明日<rt>あした</rt></ruby>は <ruby>日曜日<rt>にちようび</rt></ruby>ですから、<ruby>会社<rt>かいしゃ</rt></ruby>へ （　　）。",
        opts: ["行かなくてもいいです", "行ってはいけません", "行かなければなりません", "行くことができます"],
        ans: 0,
        whyWrong: {
          1: "行ってはいけません artinya 'DILARANG pergi'. Hari Minggu artinya 'tidak perlu/tidak wajib pergi', bukan dilarang keras.",
          2: "行かなければなりません artinya 'HARUS pergi', bertolak belakang dengan hari libur Minggu.",
          3: "行くことができます artinya 'bisa pergi', tidak cocok dengan konteks libur."
        },
        rule: "Tidak wajib / tidak perlu = V-ない (buang い) + くてもいいです (行かない -> 行かなくてもいいです)."
      },
      {
        q: "パスポートを （　　） なりません。",
        opts: ["見せなければ", "見せては", "見せないで", "見せなくても"],
        ans: 0,
        whyWrong: {
          1: "〜ては berpasangan dengan いけません, bukan なりません.",
          2: "〜ないで berarti 'tanpa melakukan', tidak cocok dengan なりません.",
          3: "〜なくても berpasangan dengan いいです (tidak perlu), bukan なりません."
        },
        rule: "Pasangan tetap: 〜なければ + なりません (harus). 見せます -> 見せない -> 見せなければなりません."
      }
    ]
  },
  {
    id: "n5_koto_ga_dekiru",
    level: "N5",
    title: "Kemampuan & Hobi (V-辞書形 + ことができます / ことです)",
    formula: "V-辞書形 (Kamus) + ことができます (Bisa)  |  趣味は V-辞書形 + ことです (Hobi saya adalah...)",
    meaning: "Menyatakan kemampuan (bisa) & membendakan kata kerja (hobi)",
    summary: "Untuk menggabungkan kata kerja dengan こと, kata kerja WAJIB dalam bentuk Kamus (辞書形: 読む・泳ぐ・運転する), TIDAK BOLEH bentuk ます!",
    commonTrap: "Sering lupa mengubah ます ke bentuk kamus (contoh: 運転しますことができます ❌ -> 運転することができます ✅).",
    examples: [
      { jp: "<ruby>私<rt>わたし</rt></ruby>は <ruby>車<rt>くるま</rt></ruby>を <ruby>運転<rt>うんてん</rt></ruby><b>することができます</b>。", id: "Saya bisa menyetir mobil." },
      { jp: "<ruby>趣味<rt>しゅみ</rt></ruby>は <ruby>映画<rt>えいが</rt></ruby>を <ruby>見<rt>み</rt></ruby>る<b>ことです</b>。", id: "Hobi saya adalah menonton film." }
    ],
    quiz: [
      {
        q: "<ruby>私<rt>わたし</rt></ruby>は <ruby>漢字<rt>かんじ</rt></ruby>を <ruby>読<rt>よ</rt></ruby>む（　　） できます。",
        opts: ["ことが", "ことを", "のが", "のに"],
        ans: 0,
        whyWrong: {
          1: "できます selalu memakai partikel が (〜ことができます), BUKAN を!",
          2: "Pola baku N5 untuk kemampuan adalah ことができます, bukan のができます.",
          3: "のに artinya 'padahal/untuk', tidak cocok dengan できます."
        },
        rule: "Rumus paten kemampuan: V-辞書形 + ことができます (atau N + ができます)."
      },
      {
        q: "<ruby>山田<rt>やまだ</rt></ruby>さんの <ruby>趣味<rt>しゅみ</rt></ruby>は <ruby>料理<rt>りょうり</rt></ruby>を （　　） ことです。",
        opts: ["作る", "作ります", "作って", "作った"],
        ans: 0,
        whyWrong: {
          1: "Sebelum こと tidak boleh memakai bentuk sopan ます (作ります ❌).",
          2: "Bentuk て tidak bisa langsung diikuti こと.",
          3: "作ったこと berarti 'pengalaman pernah membuat' (〜たことがあります), bukan hobi!"
        },
        rule: "Hobi = 趣味は + V-辞書形 (bentuk kamus) + ことです."
      }
    ]
  },
  {
    id: "n5_ta_koto_ga_aru",
    level: "N5",
    title: "Pengalaman (〜たことがあります)",
    formula: "V-た (Lampau Kasual) + ことがあります / ありません",
    meaning: "Pernah / belum pernah mengalami sesuatu",
    summary: "Memakai kata kerja bentuk た (contoh: 行った・食べた・登った) + ことがあります. Berbeda dengan 〜ました (lampau biasa di waktu tertentu seperti 昨日), 〜たことがあります fokus pada PENGALAMAN hidup secara umum.",
    commonTrap: "Jangan pakai bentuk kamus (行くことがあります ❌ itu artinya 'kadang-kadang pergi', bukan 'pernah pergi'!).",
    examples: [
      { jp: "<ruby>富士山<rt>ふじさん</rt></ruby>に <ruby>登<rt>のぼ</rt></ruby>っ<b>たことがあります</b>。", id: "Saya pernah mendaki Gunung Fuji." },
      { jp: "<ruby>日本<rt>にほん</rt></ruby>へ <ruby>行<rt>い</rt></ruby>っ<b>たことがありません</b>。", id: "Saya belum pernah pergi ke Jepang." }
    ],
    quiz: [
      {
        q: "<ruby>馬<rt>うま</rt></ruby>に （　　） ことがありますか。",
        opts: ["乗った", "乗る", "乗って", "乗ります"],
        ans: 0,
        whyWrong: {
          1: "乗ることがあります berarti 'kadang-kadang naik', bukan bertanya pengalaman 'pernah naik'.",
          2: "Bentuk て tidak bisa disambung ke ことがあります.",
          3: "Bentuk ます tidak boleh diletakkan sebelum こと."
        },
        rule: "Pengalaman hidup ('pernah') wajib pakai bentuk た: V-た + ことがあります."
      },
      {
        q: "A：すしを <ruby>食<rt>た</rt></ruby>べたことがありますか。\nB：いいえ、<ruby>一度<rt>いちど</rt></ruby>も （　　）。",
        opts: ["ありません", "食べません", "いません", "しません"],
        ans: 0,
        whyWrong: {
          1: "Karena pertanyaannya 〜ことがありますか, jawaban negatifnya adalah ありません (belum pernah), bukan 食べません (tidak makan).",
          2: "います/いません dipakai untuk makhluk hidup, sedangkan こと adalah benda abstrak (pakai あります/ありません).",
          3: "しません artinya 'tidak melakukan', tidak cocok dengan pola ことがありますか."
        },
        rule: "Pertanyaan 〜たことがありますか dijawab はい、あります / いいえ、一度もありません."
      }
    ]
  },
  {
    id: "n5_tari_tari",
    level: "N5",
    title: "Contoh Aktivitas (〜たり 〜たり します)",
    formula: "V1-たり + V2-たり + します (atau しました)",
    meaning: "Melakukan ini, itu, dan sebagainya (menyebutkan sebagian contoh)",
    summary: "Bentuk たり dibuat dari bentuk た + り (食べた -> 食べたり, 飲んだ -> 飲んだり, した -> したり). Jangan pernah lupa menutup kalimat dengan します / しました di ujung!",
    commonTrap: "Sering lupa menulis します di akhir kalimat (本を読んだり、テレビを見たりです ❌ -> 見たりします ✅).",
    examples: [
      { jp: "<ruby>日曜日<rt>にちようび</rt></ruby>は <ruby>本<rt>ほん</rt></ruby>を <ruby>読<rt>よ</rt></ruby>ん<b>だり</b>、テレビを <ruby>見<rt>み</rt></ruby><b>たりします</b>。", id: "Hari Minggu saya membaca buku, menonton TV, dan lain-lain." },
      { jp: "<ruby>京都<rt>きょうと</rt></ruby>で <ruby>写真<rt>しゃしん</rt></ruby>を <ruby>撮<rt>と</rt></ruby>っ<b>たり</b>、お<ruby>寺<rt>てら</rt></ruby>を <ruby>見<rt>み</rt></ruby><b>たりしました</b>。", id: "Di Kyoto saya berfoto-foto, melihat kuil, dll." }
    ],
    quiz: [
      {
        q: "<ruby>休<rt>やす</rt></ruby>みの <ruby>日<rt>ひ</rt></ruby>は <ruby>洗濯<rt>せんたく</rt></ruby>を （　　）、<ruby>掃除<rt>そうじ</rt></ruby>を したりします。",
        opts: ["したり", "して", "した", "します"],
        ans: 0,
        whyWrong: {
          1: "Kalau belakangnya sudah memakai 〜たりします, pasangannya di depan juga wajib bentuk 〜たり (bukan て).",
          2: "した saja tanpa り tidak membentuk pola contoh aktivitas.",
          3: "します tidak bisa diletakkan di tengah kalimat sebelum koma seperti ini."
        },
        rule: "Pola berpasangan: V1-たり、V2-たりします (keduanya wajib berakhiran たり/だり)."
      },
      {
        q: "<ruby>昨日<rt>きのう</rt></ruby>は <ruby>友達<rt>ともだち</rt></ruby>と <ruby>買<rt>か</rt></ruby>い<ruby>物<rt>もの</rt></ruby>を したり、<ruby>映画<rt>えいが</rt></ruby>を <ruby>見<rt>み</rt></ruby>たり（　　）。",
        opts: ["しました", "します", "です", "ありました"],
        ans: 0,
        whyWrong: {
          1: "Perhatikan kata keterangan waktu 昨日 (kemarin)! Maka penutupnya wajib lampau: しました.",
          2: "Pola 〜たり〜たり wajib ditutup dengan する (します/しました), BUKAN です!",
          3: "ありました dipakai untuk keberadaan, bukan penutup pola たり."
        },
        rule: "Tense (lampau/sekarang) dari pola 〜たり〜たり ditentukan oleh します / しました di akhir kalimat."
      }
    ]
  },
  {
    id: "n5_to_omoimasu",
    level: "N5",
    title: "Pendapat & Kutipan (〜と思います / 〜と言いました)",
    formula: "Bentuk Biasa (普通形) + と思います / と言いました",
    meaning: "Saya rasa/pikir bahwa... | Berkata bahwa...",
    summary: "Sebelum と 思います atau と 言いました, kalimat di depannya WAJIB Bentuk Biasa (普通形): Kata Kerja kamus/ない/た, Kata Sifat い langsung, Kata Sifat な dan Kata Benda ditambah だ!",
    commonTrap: "Lupa menambahkan だ setelah Kata Benda & Kata Sifat な (雨と思います ❌ -> 雨だと思います ✅) atau malah pakai です (便利ですと思います ❌ -> 便利だと思います ✅).",
    examples: [
      { jp: "<ruby>明日<rt>あした</rt></ruby>は <ruby>雨<rt>あめ</rt></ruby><b>だと <ruby>思<rt>おも</rt></ruby>います</b>。", id: "Saya rasa besok akan hujan. (Kata Benda + だと思います)" },
      { jp: "<ruby>田中<rt>たなか</rt></ruby>さんは <ruby>明日<rt>あした</rt></ruby> <ruby>休<rt>やす</rt></ruby>む<b>と <ruby>言<rt>い</rt></ruby>いました</b>。", id: "Pak Tanaka berkata bahwa besok ia libur." }
    ],
    quiz: [
      {
        q: "この まちは とても <ruby>便利<rt>べんり</rt></ruby>（　　） と <ruby>思<rt>おも</rt></ruby>います。",
        opts: ["だ", "な", "です", "の"],
        ans: 0,
        whyWrong: {
          1: "な hanya dipakai kalau Kata Sifat な menerangkan Kata Benda (便利な町). Sebelum と思います wajib だ!",
          2: "Sebelum と思います gunakan bentuk biasa (普通形), bukan bentuk sopan です.",
          3: "の adalah penghubung antar kata benda, tidak dipakai sebelum と思います."
        },
        rule: "Kata Benda & Kata Sifat な + だ + と思います (便利だと思います / 雨だと思います)."
      },
      {
        q: "<ruby>日本<rt>にほん</rt></ruby>の <ruby>物価<rt>ぶっか</rt></ruby>は <ruby>高<rt>たか</rt></ruby>い（　　） と <ruby>思<rt>おも</rt></ruby>います。",
        opts: ["（何も入れない）", "だ", "な", "の"],
        ans: 0,
        whyWrong: {
          1: "JEBAKAN SUPER SERING! Kata Sifat い (高い・おいしい・安い) TIDAK BOLEH ditambah だ! (高いだ ❌ -> 高いと思います ✅).",
          2: "高い adalah Kata Sifat い, bukan Kata Sifat な.",
          3: "Tidak perlu の sebelum と思います."
        },
        rule: "Kata Sifat い langsung disambung ke と思います TANPA だ (高いと思います ✅)."
      }
    ]
  },
  {
    id: "n5_kara_node",
    level: "N5",
    title: "Alasan: 〜から vs 〜ので",
    formula: "Alasan + から / ので + Akibat  (Perhatian: KB/KS-な + な + ので!)",
    meaning: "Karena... (から = subjektif/langsung, ので = halus/objektif/sopan)",
    summary: "から bisa langsung mengikuti bentuk biasa maupun ます/です. ので lebih sopan/objektif, dan khusus Kata Benda & Kata Sifat な wajib tambah な sebelum ので (雨なので・暇なので)!",
    commonTrap: "Menulis 雨ので ❌ atau 雨だので ❌ — padahal Kata Benda & KS-な sebelum ので WAJIB pakai な (雨なので ✅, 静かなので ✅).",
    examples: [
      { jp: "<ruby>時間<rt>じかん</rt></ruby>が ありません<b>から</b>、タクシーで <ruby>行<rt>い</rt></ruby>きましょう。", id: "Karena tidak ada waktu, ayo naik taksi." },
      { jp: "<ruby>今日<rt>きょう</rt></ruby>は <ruby>雨<rt>あめ</rt></ruby><b>なので</b>、<ruby>家<rt>いえ</rt></ruby>に います。", id: "Karena hari ini hujan, saya di rumah saja. (KB + なので)" }
    ],
    quiz: [
      {
        q: "ここは <ruby>静<rt>しず</rt></ruby>か（　　）ので、よく <ruby>勉強<rt>べんきょう</rt></ruby>できます。",
        opts: ["な", "だ", "の", "に"],
        ans: 0,
        whyWrong: {
          1: "だ hanya dipakai sebelum から (静かだから). Sebelum ので, だ HARUS berubah jadi な (静かなので)!",
          2: "の tidak dipakai untuk menyambung Kata Sifat な ke ので.",
          3: "に mengubah sifat jadi keterangan cara (静かに), bukan penghubung ので."
        },
        rule: "Sambungan ので: V/KS-い + ので  |  KB/KS-な + な + ので (雨なので・静かなので)."
      },
      {
        q: "<ruby>頭<rt>あたま</rt></ruby>が <ruby>痛<rt>いた</rt></ruby>い（　　）、<ruby>早<rt>はや</rt></ruby>く <ruby>帰<rt>かえ</rt></ruby>ってもいいですか。",
        opts: ["ので", "のに", "ても", "ながら"],
        ans: 0,
        whyWrong: {
          1: "のに artinya 'padahal' (kontradiksi), tidak cocok untuk meminta izin pulang karena sakit kepala.",
          2: "ても artinya 'meskipun', kebalikan dari makna kalimat ini.",
          3: "ながら artinya 'sambil', hanya dipakai untuk dua kata kerja."
        },
        rule: "Saat meminta izin atau menolak secara sopan, gunakan 〜ので (alasan yang halus)."
      }
    ]
  },
  {
    id: "n5_maeni_atode",
    level: "N5",
    title: "Urutan Waktu: 〜前に (Sebelum) vs 〜あとで (Sesudah)",
    formula: "V-辞書形 / KBの + 前に  |  V-た / KBの + あとで",
    meaning: "Sebelum melakukan... vs Sesudah melakukan...",
    summary: "Aturan emas urutan waktu: Sebelum (前に) SELALU pakai bentuk KAMUS (寝る前に) meski kalimatnya lampau! Sesudah (あとで) SELALU pakai bentuk た (食べたあとで) meski kalimatnya masa depan!",
    commonTrap: "Terkecoh tense di belakang kalimat! Misalnya 「昨日寝た前に ❌」 salah fatal — harus tetap 「昨日寝る前に ✅」!",
    examples: [
      { jp: "<ruby>寝<rt>ね</rt></ruby>る<b><ruby>前<rt>まえ</rt></ruby>に</b>、<ruby>歯<rt>は</rt></ruby>を <ruby>磨<rt>みが</rt></ruby>きました。", id: "Sebelum tidur, saya menggosok gigi. (Tetap 寝る前に meski lampau!)" },
      { jp: "<ruby>仕事<rt>しごと</rt></ruby>が <ruby>終<rt>お</rt></ruby>わった<b>あとで</b>、<ruby>飲<rt>の</rt></ruby>みに <ruby>行<rt>い</rt></ruby>きます。", id: "Setelah kerja selesai, saya akan pergi minum. (Tetap 終わったあとで meski akan datang!)" }
    ],
    quiz: [
      {
        q: "<ruby>昨日<rt>きのう</rt></ruby>、<ruby>日本<rt>にほん</rt></ruby>へ （　　） <ruby>前<rt>まえ</rt></ruby>に、お<ruby>金<rt>かね</rt></ruby>を <ruby>換<rt>か</rt></ruby>えました。",
        opts: ["来る", "来た", "来て", "来ます"],
        ans: 0,
        whyWrong: {
          1: "JEBAKAN TENSE! Walaupun ada 昨日 (kemarin) dan 換えました (lampau), kata kerja sebelum 前に WAJIB bentuk kamus (来る)!",
          2: "Bentuk て tidak bisa dipakai sebelum 前に.",
          3: "Bentuk ます tidak bisa diletakkan sebelum 前に."
        },
        rule: "前に selalu pakai V-辞書形 (Kamus), TIDAK terpengaruh lampau di akhir kalimat!"
      },
      {
        q: "<ruby>晩<rt>ばん</rt></ruby>ごはんを （　　） あとで、テレビを <ruby>見<rt>み</rt></ruby>ます。",
        opts: ["食べた", "食べる", "食べて", "食べます"],
        ans: 0,
        whyWrong: {
          1: "食べる (kamus) hanya untuk 前に! Untuk あとで (sesudah), wajib pakai bentuk た (食べた)!",
          2: "食べて dipakai bersama から (食べてから), bukan あとで.",
          3: "Bentuk ます tidak bisa sebelum あとで."
        },
        rule: "あとで selalu pakai V-た (食べたあとで), sedangkan から pakai V-て (食べてから)."
      }
    ]
  },

  // ===================== LEVEL N4 (12 UNIT INTI) =====================
  {
    id: "n4_nagara",
    level: "N4",
    title: "Pola 〜ながら (Sambil Melakukan 2 Hal)",
    formula: "V1-ます (buang ます) + ながら + V2 (Aksi Utama)",
    meaning: "Melakukan V2 sambil melakukan V1 secara bersamaan oleh orang yang sama",
    summary: "Tempelkan ながら pada akar bentuk ます (音楽を聞きます -> 聞きながら). Aksi yang di BELAKANG (V2) adalah aksi utamanya!",
    commonTrap: "Memakai bentuk kamus/て (聞くながら ❌ / 聞いてながら ❌) — wajib akar ます (聞きながら ✅)!",
    examples: [
      { jp: "<ruby>音楽<rt>おんがく</rt></ruby>を <ruby>聞<rt>き</rt></ruby>き<b>ながら</b>、<ruby>勉強<rt>べんきょう</rt></ruby>します。", id: "Belajar sambil mendengarkan musik." },
      { jp: "<ruby>働<rt>はたら</rt></ruby>き<b>ながら</b>、<ruby>大学<rt>だいがく</rt></ruby>で <ruby>勉強<rt>べんきょう</rt></ruby>しています。", id: "Kuliah di universitas sambil bekerja." }
    ],
    quiz: [
      {
        q: "スマホを （　　） <ruby>歩<rt>ある</rt></ruby>くのは <ruby>危<rt>あぶ</rt></ruby>ないです。",
        opts: ["見ながら", "見るながら", "見てながら", "見たながら"],
        ans: 0,
        whyWrong: {
          1: "ながら tidak disambung ke bentuk kamus (見る ❌), harus akar ます (見ます -> 見 + ながら).",
          2: "Tidak boleh memakai bentuk て sebelum ながら.",
          3: "Tidak boleh memakai bentuk た sebelum ながら."
        },
        rule: "Rumus: V-ます (hapus ます) + ながら (見ます -> 見ながら)."
      },
      {
        q: "コーヒーを （　　）、<ruby>友達<rt>ともだち</rt></ruby>と <ruby>話<rt>はな</rt></ruby>しました。",
        opts: ["飲みながら", "飲んでながら", "飲むながら", "飲まながら"],
        ans: 0,
        whyWrong: {
          1: "飲んで adalah bentuk て, salah! Harusnya akar ます: 飲みます -> 飲みながら.",
          2: "飲む adalah bentuk kamus, salah sebelum ながら.",
          3: "飲ま adalah akar bentuk ない, bukan akar ます."
        },
        rule: "飲みます (buang ます) + ながら = 飲みながら (sambil minum)."
      }
    ]
  },
  {
    id: "n4_teshimau",
    level: "N4",
    title: "Pola 〜てしまう (Selesai Tuntas / Tak Sengaja & Menyesal)",
    formula: "V-て + しまいます / しまいました  (Kasual: 〜ちゃう / 〜じゃう)",
    meaning: "1) Menyelesaikan sampai tuntas  2) Terlanjur / tidak sengaja terjadi (rasa menyesal)",
    summary: "Punya 2 nuansa penting di N4 & JFT A2: (1) Selesai 100% (本を読んでしまいました = sudah tamat baca bukunya), (2) Penyesalan/tak sengaja (財布を忘れてしまいました = aduh, dompetku ketinggalan!).",
    commonTrap: "Tidak mengenali nuansa penyesalan pada kata kerja seperti 忘れる・なくす・落とす・壊す — padahal soal N4 sangat suka menguji 〜てしまいました untuk kejadian sial.",
    examples: [
      { jp: "<ruby>電車<rt>でんしゃ</rt></ruby>に <ruby>傘<rt>かさ</rt></ruby>を <ruby>忘<rt>わす</rt></ruby>れ<b>てしまいました</b>。", id: "Saya tidak sengaja meninggalkan payung di kereta. (Menyesal)" },
      { jp: "この <ruby>本<rt>ほん</rt></ruby>は もう <ruby>全部<rt>ぜんぶ</rt></ruby> <ruby>読<rt>よ</rt></ruby>ん<b>でしまいました</b>。", id: "Buku ini sudah selesai saya baca semuanya. (Tuntas)" }
    ],
    quiz: [
      {
        q: "あ！<ruby>大切<rt>たいせつ</rt></ruby>な パスポートを <ruby>家<rt>いえ</rt></ruby>に <ruby>忘<rt>わす</rt></ruby>れて（　　）！",
        opts: ["しまいました", "おきました", "みました", "ありました"],
        ans: 0,
        whyWrong: {
          1: "〜ておきました berarti 'sengaja melakukan persiapan sebelumnya', mustahil sengaja lupa paspor!",
          2: "〜てみました berarti 'mencoba melakukan', tidak mungkin 'mencoba lupa'.",
          3: "〜てあります berarti kondisi hasil persiapan yang disengaja."
        },
        rule: "Kejadian tidak sengaja / rasa menyesal (lupa, hilang, rusak, salah) selalu pakai 〜てしまいました."
      },
      {
        q: "お<ruby>腹<rt>なか</rt></ruby>が すいていたので、ケーキを <ruby>全部<rt>ぜんぶ</rt></ruby> （　　）。",
        opts: ["食べてしまいました", "食べておきました", "食べてみました", "食べていきます"],
        ans: 0,
        whyWrong: {
          1: "食べておきました artinya makan untuk persiapan nanti (tidak pas dengan 'habis seluruhnya').",
          2: "食べてみました artinya 'mencoba makan (sedikit)', kontras dengan 全部 (semuanya).",
          3: "食べていきます artinya makan dulu lalu pergi."
        },
        rule: "Menghabiskan/menyelesaikan sampai tuntas (全部) memakai 〜てしまいました."
      }
    ]
  },
  {
    id: "n4_teoku",
    level: "N4",
    title: "Pola 〜ておく (Persiapan Sebelumnya)",
    formula: "V-て + おきます / おきました  (Kasual: 〜とく)",
    meaning: "Melakukan sesuatu terlebih dahulu sebagai persiapan untuk nanti",
    summary: "Dipakai ketika kita melakukan aksi SEKARANG demi kemudahan NANTI (pesan tiket sebelum berangkat, beli minuman sebelum tamu datang, bereskan meja setelah selesai).",
    commonTrap: "Tertukar dengan 〜てみる (mencoba) atau 〜てある (hasil kondisi yang sudah tersedia).",
    examples: [
      { jp: "<ruby>旅行<rt>りょこう</rt></ruby>の <ruby>前<rt>まえ</rt></ruby>に、ホテルを <ruby>予約<rt>よやく</rt></ruby>し<b>ておきます</b>。", id: "Sebelum perjalanan, saya memesan hotel dulu (persiapan)." },
      { jp: "<ruby>お客<rt>きゃく</rt></ruby>さんが <ruby>来<rt>く</rt></ruby>るから、ビールを <ruby>冷<rt>ひ</rt></ruby>やし<b>ておきました</b>。", id: "Karena tamu mau datang, birnya sudah saya dinginkan terlebih dahulu." }
    ],
    quiz: [
      {
        q: "<ruby>会議<rt>かいぎ</rt></ruby>が <ruby>始<rt>はじ</rt></ruby>まる <ruby>前<rt>まえ</rt></ruby>に、<ruby>資料<rt>しりょう</rt></ruby>を コピーして（　　）。",
        opts: ["おきます", "しまいます", "みます", "いきます"],
        ans: 0,
        whyWrong: {
          1: "〜てしまいます memberi kesan selesai/tidak sengaja, padahal kata kuncinya '会議が始まる前に' (persiapan sebelum rapat).",
          2: "〜てみます berarti 'mencoba fotokopi', bukan menyiapkan bahan rapat.",
          3: "〜ていきます berarti melakukan lalu pergi."
        },
        rule: "Kata kunci persiapan (〜の前に・客が来るから・テストのために) selalu berpasangan dengan 〜ておきます."
      },
      {
        q: "<ruby>使<rt>つか</rt></ruby>った <ruby>道具<rt>どうぐ</rt></ruby>は <ruby>元<rt>もと</rt></ruby>の <ruby>場所<rt>ばしょ</rt></ruby>に （　　） ください。",
        opts: ["戻しておいて", "戻してしまって", "戻してみて", "戻してきて"],
        ans: 0,
        whyWrong: {
          1: "〜てしまって dipakai untuk menyesal/tuntas, kurang pas untuk instruksi merapikan agar siap dipakai lagi.",
          2: "〜てみて artinya 'coba kembalikan', tidak cocok untuk aturan kerja.",
          3: "〜てきて artinya 'mengembalikan lalu kembali ke sini'."
        },
        rule: "Merapikan kembali alat agar siap digunakan lagi nanti juga menggunakan pola 〜ておきます (戻しておいてください)."
      }
    ]
  },
  {
    id: "n4_temiru",
    level: "N4",
    title: "Pola 〜てみる (Mencoba Melakukan)",
    formula: "V-て + みます / みました / みたいです",
    meaning: "Mencoba melakukan sesuatu (untuk tahu rasanya/hasilnya)",
    summary: "Tempelkan みます pada kata kerja bentuk て. Sering dipakai saat mencoba makanan baru, mencoba baju di toko, atau mencoba menanyakan sesuatu.",
    commonTrap: "Jangan pakai kanji 見る! Sebagai pola tata bahasa pembantu, みます selalu ditulis hiragana (食べてみます ✅).",
    examples: [
      { jp: "<ruby>日本<rt>にほん</rt></ruby>の <ruby>納豆<rt>なっとう</rt></ruby>を <ruby>食<rt>た</rt></ruby>べ<b>てみました</b>。", id: "Saya sudah mencoba makan natto Jepang." },
      { jp: "この <ruby>靴<rt>くつ</rt></ruby>、はいて<b>みてもいいですか</b>。", id: "Bolehkah saya mencoba memakai sepatu ini?" }
    ],
    quiz: [
      {
        q: "この コート、ちょっと （　　） みてもいいですか。",
        opts: ["着て", "着る", "着た", "着ます"],
        ans: 0,
        whyWrong: {
          1: "Sebelum みます (mencoba) WAJIB bentuk て, bukan bentuk kamus 着る.",
          2: "Bentuk た tidak bisa disambung ke みます.",
          3: "Bentuk ます tidak bisa sebelum みます."
        },
        rule: "Pola mencoba selalu V-て + みます (着てみます・食べてみます・聞いてみます)."
      },
      {
        q: "わからない <ruby>言葉<rt>ことば</rt></ruby>が あったので、<ruby>先生<rt>せんせい</rt></ruby>に <ruby>聞<rt>き</rt></ruby>いて（　　）。",
        opts: ["みました", "おきました", "しまいました", "ありました"],
        ans: 0,
        whyWrong: {
          1: "〜ておきました adalah persiapan sebelumnya, kurang pas dengan konteks langsung mencoba bertanya.",
          2: "〜てしまいました memberi kesan menyesal 'aduh keceplosan tanya', padahal konteksnya positif mencari tahu.",
          3: "〜てありました hanya untuk kondisi benda (transitif + ある)."
        },
        rule: "Mencoba bertanya/mencari tahu agar jelas = 聞いてみました / 調べてみました."
      }
    ]
  },
  {
    id: "n4_ndesu",
    level: "N4",
    title: "Pola 〜んです (のです) — Penjelasan Situasi & Alasan",
    formula: "Bentuk Biasa (普通形) + んです  (KB / KS-な + なんです!)",
    meaning: "Menjelaskan alasan, meminta penjelasan, atau memberi penekanan empati",
    summary: "Super sering keluar di Kaiwa JFT-Basic A2 & N4! Dipakai saat: (1) Melihat situasi lawan bicara lalu bertanya ('どうしたんですか' = ada apa?), (2) Menjawab/menjelaskan alasan ('頭が痛いんです' = soalnya sakit kepala). Ingat: KB & KS-な WAJIB pakai な sebelum んです!",
    commonTrap: "Lupa menyisipkan な untuk Kata Benda & KS-な (病気んです ❌ -> 病気なんです ✅).",
    examples: [
      { jp: "A：どうした<b>んですか</b>。— B：<ruby>熱<rt>ねつ</rt></ruby>が ある<b>んです</b>。", id: "A: Kamu kenapa? — B: Soalnya saya demam." },
      { jp: "<ruby>明日<rt>あした</rt></ruby>は <ruby>試験<rt>しけん</rt></ruby><b>なんです</b>。", id: "Soalnya besok ada ujian. (KB + なんです)" }
    ],
    quiz: [
      {
        q: "A：どうして <ruby>遅<rt>おく</rt></ruby>れたんですか。\nB：バスが <ruby>来<rt>こ</rt></ruby>なかった（　　）。",
        opts: ["んです", "なのです", "だんです", "のですか"],
        ans: 0,
        whyWrong: {
          1: "来なかった adalah bentuk lampau negatif kata kerja, langsung disambung んです tanpa な! (な hanya untuk KB/KS-な).",
          2: "Tidak pernah ada bentuk だんです dalam bahasa Jepang!",
          3: "のですか adalah kalimat tanya, padahal B sedang menjawab."
        },
        rule: "V / KS-い + んです  |  KB / KS-な + なんです."
      },
      {
        q: "<ruby>私<rt>わたし</rt></ruby>は <ruby>魚<rt>さかな</rt></ruby>が <ruby>嫌<rt>きら</rt></ruby>い（　　）んです。",
        opts: ["な", "だ", "の", "に"],
        ans: 0,
        whyWrong: {
          1: "嫌い (tidak suka) adalah Kata Sifat な (meski berakhiran い!). Sebelum んです wajib pakai な, BUKAN だ!",
          2: "の tidak dipakai sebelum んです.",
          3: "に salah untuk pola なんです."
        },
        rule: "Hati-hati jebakan N5/N4: 好き・嫌い・きれい・有名 adalah KS-な -> 嫌いなんです ✅."
      }
    ]
  },
  {
    id: "n4_ba_tara_nara",
    level: "N4",
    title: "Pengandaian 'Kalau': 〜たら • 〜ば • 〜なら",
    formula: "V-た + ら (Paling fleksibel)  |  V-ば (Syarat umum)  |  Topik + なら (Kalau soal itu...)",
    meaning: "Menyatakan syarat/pengandaian 'kalau / jika'",
    summary: "1) 〜たら (V-た + ら) paling aman & bisa dipakai untuk kalimat ajakan/perintah/kejadian setelah selesai ('家に着いたら電話して'). 2) 〜ば untuk syarat umum/fakta (押せば開きます). 3) 〜なら merespons topik lawan bicara ('Kalau mau beli kamera, Akihabara bagus').",
    commonTrap: "Memakai 〜ば saat kejadian di belakang adalah permintaan/harapan dengan subjek sama, atau salah mengubah bentuk ば (安い -> 安ければ ✅, bukan 安いば ❌).",
    examples: [
      { jp: "<ruby>駅<rt>えき</rt></ruby>に <ruby>着<rt>つ</rt></ruby>い<b>たら</b>、<ruby>電話<rt>でんわ</rt></ruby>してください。", id: "Kalau sudah sampai di stasiun, tolong telepon saya. (Setelah selesai = たら)" },
      { jp: "<ruby>安<rt>やす</rt></ruby><b>ければ</b>、<ruby>買<rt>か</rt></ruby>いたいです。", id: "Kalau murah, saya ingin beli. (KS-い: buang い + ければ)" }
    ],
    quiz: [
      {
        q: "この ボタンを （　　）、<ruby>切符<rt>きっぷ</rt></ruby>が <ruby>出<rt>で</rt></ruby>ます。",
        opts: ["押せば", "押すなら", "押したらば", "押しば"],
        ans: 0,
        whyWrong: {
          1: "なら dipakai untuk merespons topik/rencana, bukan tombol mekanik sebab-akibat langsung.",
          2: "押したらば adalah bentuk kuno/tidak baku untuk N4.",
          3: "Bentuk ば dari 押します (おします) mengubah vokal u->e: 押す -> 押せば (bukan 押しば!)."
        },
        rule: "Bentuk ば golongan 1: ubah baris う jadi baris え + ば (押す->押せば, 行く->行けば). KS-い: 安い->安ければ."
      },
      {
        q: "A：<ruby>京都<rt>きょうと</rt></ruby>へ <ruby>旅行<rt>りょこう</rt></ruby>に <ruby>行<rt>い</rt></ruby>きたいんです。\nB：<ruby>京都<rt>きょうと</rt></ruby>（　　）、<ruby>秋<rt>あき</rt></ruby>が いいですよ。",
        opts: ["なら", "たら", "れば", "と"],
        ans: 0,
        whyWrong: {
          1: "京都 adalah Kata Benda; kalau pakai たら harus 京都だったら, dan untuk memberi saran atas topik lawan bicara paling natural なら!",
          2: "れば tidak bisa langsung menempel pada kata benda 京都.",
          3: "と hanya dipakai setelah kata kerja/sifat untuk hukum alam/kebiasaan pasti."
        },
        rule: "Memberi saran/rekomendasi dari topik yang baru disebut lawan bicara: Topik + なら (京都なら秋がいい)."
      }
    ]
  },
  {
    id: "n4_temo",
    level: "N4",
    title: "Pertentangan 'Meskipun': 〜ても",
    formula: "V-て + も  |  KS-い -> くても  |  KS-な / KB + でも",
    meaning: "Meskipun / walaupun..., tetap saja...",
    summary: "Mengungkapkan hasil yang berlawanan dari dugaan ('Meskipun sudah minum obat, tetap belum sembuh'). Perhatikan perubahan: Kata Sifat い -> くても (高くても), Kata Benda & KS-な -> でも (雨でも).",
    commonTrap: "Sering pakai ても untuk Kata Benda (雨ても ❌ -> 雨でも ✅) atau 高いても ❌ -> 高くても ✅.",
    examples: [
      { jp: "<ruby>雨<rt>あめ</rt></ruby>が <ruby>降<rt>ふ</rt></ruby>っ<b>ても</b>、サッカーを します。", id: "Meskipun turun hujan, kami tetap main sepak bola." },
      { jp: "どんなに <ruby>高<rt>たか</rt></ruby><b>くても</b>、<ruby>買<rt>か</rt></ruby>いたいです。", id: "Meskipun semahal apa pun, saya tetap ingin beli. (KS-い -> くても)" }
    ],
    quiz: [
      {
        q: "<ruby>薬<rt>くすり</rt></ruby>を （　　）、なかなか <ruby>熱<rt>ねつ</rt></ruby>が <ruby>下<rt>さ</rt></ruby>がりません。",
        opts: ["飲んでも", "飲んだら", "飲むと", "飲むので"],
        ans: 0,
        whyWrong: {
          1: "飲んだら artinya 'kalau minum', tidak cocok dengan kenyataan berlawanan 'tetap tidak turun'.",
          2: "飲むと artinya 'setiap kali minum pasti...', bertolak belakang dengan なかなか下がりません.",
          3: "飲むので artinya 'karena minum', malah jadi tidak masuk akal!"
        },
        rule: "Pertentangan ('walaupun sudah..., tetap tidak...') memakai V-ても (飲みます -> 飲んでも)."
      },
      {
        q: "<ruby>日曜日<rt>にちようび</rt></ruby>（　　）、この <ruby>店<rt>みせ</rt></ruby>は <ruby>開<rt>あ</rt></ruby>いています。",
        opts: ["でも", "ても", "くても", "ので"],
        ans: 0,
        whyWrong: {
          1: "日曜日 adalah Kata Benda, wajib pakai でも, bukan ても!",
          2: "くても hanya untuk Kata Sifat い (contoh: 寒くても).",
          3: "ので artinya 'karena', tidak cocok dengan kontras buka di hari Minggu."
        },
        rule: "Sambungan 'meskipun': V-ても | KS-い -> くても | KB/KS-な -> でも (日曜日でも ✅)."
      }
    ]
  },
  {
    id: "n4_soudesu",
    level: "N4",
    title: "2 Arti 〜そうです (Kelihatannya vs Katanya)",
    formula: "1) Kelihatannya: V-ます(buang ます) / KS(buang い/な) + そうです\n2) Katanya (Kabar): Bentuk Biasa (普通形) + そうです",
    meaning: "Membedakan 'kelihatannya akan/terlihat...' vs 'katanya (dengar dari berita/orang)'",
    summary: "BEDA SAMBUNGAN = BEDA ARTI! Kalau menempel langsung ke akar (おいしそう = kelihatannya enak, 雨が降りそう = kelihatannya mau hujan). Kalau setelah kalimat lengkap Bentuk Biasa (おいしいそうです = katanya enak, 雨だそうです = katanya hujan)!",
    commonTrap: "Pengecualian いい (bagus): kelihatannya bagus = よさそうです ✅ (BUKAN いそう ❌)! Dan ない -> なさそうです ✅!",
    examples: [
      { jp: "この ケーキは おいし<b>そうです</b>。", id: "Kue ini kelihatannya enak! (Buang い + そうです = pengamatan visual)" },
      { jp: "<ruby>天気予報<rt>てんきよほう</rt></ruby>によると、<ruby>明日<rt>あした</rt></ruby>は <ruby>雨<rt>あめ</rt></ruby>だ<b>そうです</b>。", id: "Menurut prakiraan cuaca, katanya besok hujan. (Bentuk biasa + そうです = kabar)" }
    ],
    quiz: [
      {
        q: "<ruby>空<rt>そら</rt></ruby>が <ruby>暗<rt>くら</rt></ruby>くなってきました。もうすぐ <ruby>雨<rt>あめ</rt></ruby>が （　　） そうです。",
        opts: ["降り", "降る", "降った", "降って"],
        ans: 0,
        whyWrong: {
          1: "降るそうです berarti 'KATANYA hujan' (dengar kabar), padahal konteksnya kita MELIHAT langit mendung (kelihatannya mau hujan -> akar ます: 降りそう)!",
          2: "降ったそうです berarti 'katanya tadi sudah hujan'.",
          3: "Bentuk て tidak dipakai sebelum そうです."
        },
        rule: "Kelihatannya akan terjadi (pengamatan langsung): V-ます (buang ます) + そうです (降ります -> 降りそうです)."
      },
      {
        q: "<ruby>ニュース<rt>にゅーす</rt></ruby>によると、<ruby>来年<rt>らいねん</rt></ruby>から <ruby>電車<rt>でんしゃ</rt></ruby>の <ruby>料金<rt>りょうきん</rt></ruby>が <ruby>高<rt>たか</rt></ruby>く（　　）そうです。",
        opts: ["なる", "なり", "なって", "なったそう"],
        ans: 0,
        whyWrong: {
          1: "Ada kata kunci 'ニュースによると' (menurut berita)! Itu adalah KABAR/INFO, jadi wajib bentuk biasa lengkap (高くなるそうです), bukan akar ます (なりそう)!",
          2: "Bentuk て tidak boleh sebelum そうです.",
          3: "Sudah ada そうです di soal, jangan dobel そう."
        },
        rule: "Kata kunci '〜によると' (menurut berita/orang) = KABAR -> wajib Bentuk Biasa lengkap + そうです."
      }
    ]
  },
  {
    id: "n4_youda_rashii",
    level: "N4",
    title: "Dugaan: 〜ようです vs 〜らしい",
    formula: "V/KS-い + ようです (KB + のようです)  |  Bentuk Biasa (tanpa だ) + らしい",
    meaning: "Sepertinya / tampaknya (berdasarkan indera/bukti vs info sekitar)",
    summary: "ようです dipakai saat kamu menduga dari apa yang kamu lihat/dengar/cium sendiri (sepertinya ada orang di dalam karena lampunya nyala). らしい dipakai saat menduga dari rumor/info orang lain, atau bermakna 'khas/seperti layaknya' (男らしい).",
    commonTrap: "Setelah Kata Benda, ようです wajib memakai の (学生のようです ✅), sedangkan らしい langsung tanpa だ/の (学生らしい ✅)!",
    examples: [
      { jp: "<ruby>電気<rt>でんき</rt></ruby>が ついています。だれか <ruby>部屋<rt>へや</rt></ruby>に いる<b>ようです</b>。", id: "Lampunya menyala. Sepertinya ada seseorang di kamar." },
      { jp: "<ruby>田中<rt>たなか</rt></ruby>さんは <ruby>来月<rt>らいげつ</rt></ruby> <ruby>結婚<rt>けっこん</rt></ruby>する<b>らしいです</b>。", id: "Kabarnya/tampaknya Pak Tanaka akan menikah bulan depan." }
    ],
    quiz: [
      {
        q: "あの <ruby>人<rt>ひと</rt></ruby>は <ruby>医者<rt>いしゃ</rt></ruby>（　　） ようです。",
        opts: ["の", "な", "だ", "と"],
        ans: 0,
        whyWrong: {
          1: "医者 (dokter) adalah Kata Benda, bukan KS-な. KB sebelum ようです wajib pakai の!",
          2: "だ tidak boleh diletakkan sebelum ようです.",
          3: "と dipakai untuk kutipan (と思います), bukan ようです."
        },
        rule: "Kata Benda + の + ようです (医者のようです)  |  Kata Sifat な + な + ようです (元気なようです)."
      },
      {
        q: "<ruby>外<rt>そと</rt></ruby>で <ruby>傘<rt>かさ</rt></ruby>を さしている <ruby>人<rt>ひと</rt></ruby>が います。<ruby>雨<rt>あめ</rt></ruby>が <ruby>降<rt>ふ</rt></ruby>っている（　　）。",
        opts: ["ようです", "そうです", "つもりです", "はずです"],
        ans: 0,
        whyWrong: {
          1: "降っているそうです berarti 'katanya sedang hujan' (dengar kabar), padahal kita melihat langsung orang pakai payung -> ようです lebih tepat!",
          2: "つもりです artinya 'berniat', tidak cocok untuk hujan.",
          3: "はずです adalah keyakinan logis berdasarkan jadwal/aturan, bukan pengamatan langsung."
        },
        rule: "Dugaan berdasarkan bukti yang dilihat/dirasakan langsung = 〜ようです."
      }
    ]
  },
  {
    id: "n4_ageru_morau_kureru",
    level: "N4",
    title: "Memberi & Menerima (あげる・もらう・くれる & 〜て)",
    formula: "Saya beri orang: あげる | Saya terima dari orang: もらう | Orang beri saya: くれる",
    meaning: "Arah pemberian barang atau bantuan tindakan (〜てあげる/もらう/くれる)",
    summary: "Aturan paling krusial di N4: Kalau ORANG LAIN memberi/membantu SAYA (atau keluarga saya), JANGAN PERNAH pakai あげる — WAJIB pakai くれる! Kalau SAYA yang menerima bantuan dari orang lain, pakai もらう (subjek = 私, pemberi + に).",
    commonTrap: "Kesalahan nomor 1 orang Indonesia: 「友達は私にプレゼントをあげました ❌」 — salah total! Harus 「友達は私にプレゼントをくれました ✅」!",
    examples: [
      { jp: "<ruby>友達<rt>ともだち</rt></ruby>が <ruby>日本語<rt>にほんご</rt></ruby>を <ruby>教<rt>おし</rt></ruby>え<b>てくれました</b>。", id: "Teman mengajarkan bahasa Jepang kepada saya. (Orang -> Saya = くれる)" },
      { jp: "<ruby>私<rt>わたし</rt></ruby>は <ruby>先生<rt>せんせい</rt></ruby><b>に</b> <ruby>漢字<rt>かんじ</rt></ruby>を <ruby>教<rt>おし</rt></ruby>え<b>てもらいました</b>。", id: "Saya diajari Kanji oleh guru. (Saya menerima dari guru = もらう)" }
    ],
    quiz: [
      {
        q: "<ruby>誕生日<rt>たんじょうび</rt></ruby>に <ruby>姉<rt>あね</rt></ruby>が <ruby>私<rt>わたし</rt></ruby>に <ruby>時計<rt>とけい</rt></ruby>を （　　）。",
        opts: ["くれました", "あげました", "もらいました", "やりました"],
        ans: 0,
        whyWrong: {
          1: "JEBAKAN PALING FATAL! あげました tidak pernah boleh dipakai kalau penerimanya adalah 私 (saya)! Wajib くれました!",
          2: "Kalau subjeknya 姉が (kakak yang memberi), bukan 私は (saya yang menerima), tidak bisa pakai もらいました.",
          3: "やりました hanya dipakai dari saya ke hewan/tanaman/adik."
        },
        rule: "Orang lain -> 私 (saya) SELALU memakai くれます / 〜てくれます!"
      },
      {
        q: "<ruby>私<rt>わたし</rt></ruby>は <ruby>山田<rt>やまだ</rt></ruby>さん（　　） <ruby>駅<rt>えき</rt></ruby>まで <ruby>送<rt>おく</rt></ruby>ってもらいました。",
        opts: ["に", "が", "を", "で"],
        ans: 0,
        whyWrong: {
          1: "Subjek kalimatnya sudah 私は, maka pemberi kebaikan (山田さん) ditandai に (atau から), bukan が.",
          2: "を menandai objek langsung, bukan orang yang menolong kita.",
          3: "で adalah alat/tempat, bukan orang pemberi bantuan."
        },
        rule: "Pola menerima bantuan: 私は + (Orang pemberi) に + V-てもらいます."
      }
    ]
  },
  {
    id: "n4_ukemi_passive",
    level: "N4",
    title: "Kalimat Pasif / 受身形 (Di-...)",
    formula: "Korban/Penerima は + Pelaku に + V-られる (Gol.1: u->a+れる | Gol.2: られる | する->される | 来る->こられる)",
    meaning: "Menyatakan 'di-...' (terutama saat merasa dirugikan/terganggu atau dipuji/dimarahi)",
    summary: "Dalam kalimat pasif bahasa Jepang, PELAKU selalu ditandai dengan partikel に! Gol.1 ubah vokal u -> a + れる (叱る->叱られる, 踏む->踏まれる). Gol.2 tambah られる (褒める->褒められる).",
    commonTrap: "Lupa mengubah akhiran う menjadi わ (言う -> 言われる ✅, bukan 言あれる ❌), atau lupa bahwa pelakunya pakai に (先生に叱られました).",
    examples: [
      { jp: "<ruby>私<rt>わたし</rt></ruby>は <ruby>先生<rt>せんせい</rt></ruby><b>に</b> <ruby>褒<rt>ほ</rt></ruby>め<b>られました</b>。", id: "Saya dipuji oleh guru." },
      { jp: "<ruby>電車<rt>でんしゃ</rt></ruby>の <ruby>中<rt>なか</rt></ruby>で <ruby>足<rt>あし</rt></ruby>を <ruby>踏<rt>ふ</rt></ruby>ま<b>れました</b>。", id: "Kaki saya terinjak di dalam kereta. (Pasif gangguan)" }
    ],
    quiz: [
      {
        q: "<ruby>遅刻<rt>ちこく</rt></ruby>して、<ruby>部長<rt>ぶちょう</rt></ruby>（　　） <ruby>叱<rt>しか</rt></ruby>られました。",
        opts: ["に", "を", "で", "が"],
        ans: 0,
        whyWrong: {
          1: "を menandai objek, sedangkan 部長 adalah PELAKU yang memarahi dalam kalimat pasif -> wajib に!",
          2: "で menandai tempat/alat, bukan pelaku orang.",
          3: "Subjek yang dimarahi adalah saya (私は), jadi pelaku 部長 pakai に, bukan が."
        },
        rule: "Di kalimat pasif (受身), pelaku yang melakukan aksi terhadap kita selalu pakai partikel に."
      },
      {
        q: "<ruby>昨日<rt>きのう</rt></ruby>、<ruby>犬<rt>いぬ</rt></ruby>に <ruby>手<rt>て</rt></ruby>を （　　）。",
        opts: ["かまれました", "かみました", "かめました", "かまされました"],
        ans: 0,
        whyWrong: {
          1: "かみました adalah kalimat aktif ('saya menggigit'), tidak cocok dengan 犬に (oleh anjing)!",
          2: "かめました adalah bentuk potensial ('bisa menggigit').",
          3: "かまされました adalah pasif-kausatif ('dipaksa menggigit'), terlalu berlebihan."
        },
        rule: "Golongan 1 かむ (menggigit) -> bentuk pasif: かまれる (digigit) -> かまれました."
      }
    ]
  },
  {
    id: "n4_shieki_keigo",
    level: "N4",
    title: "Kausatif (使役: Menyuruh/Mengizinkan) & Keigo Dasar (敬語)",
    formula: "使役: Gol.1 u->a+せる | Gol.2 +させる  ||  敬語: いらっしゃる (Hormat) vs 参る/おる (Merendah)",
    meaning: "Menyuruh/mengizinkan orang lain & membedakan bahasa meninggikan lawan (尊敬語) vs merendahkan diri (謙譲語)",
    summary: "1) 使役 (せる/させる) = menyuruh atau mengizinkan (contoh: 休ませてください = izinkan saya istirahat!). 2) 敬語: 尊敬語 (いらっしゃる・おっしゃる・召し上がる) HANYA untuk orang lain/atasan. 謙譲語 (参る・申す・いただく) HANYA untuk diri sendiri!",
    commonTrap: "Memakai 尊敬語 untuk diri sendiri (私はいらっしゃいます ❌ -> 私は参ります ✅) — kesalahan paling sering di soal kerja Jepang!",
    examples: [
      { jp: "<ruby>熱<rt>ねつ</rt></ruby>が あるので、<ruby>今日<rt>きょう</rt></ruby>は <ruby>休<rt>やす</rt></ruby>ま<b>せてください</b>。", id: "Karena demam, tolong izinkan saya istirahat hari ini. (〜させてください)" },
      { jp: "<ruby>社長<rt>しゃちょう</rt></ruby>は もう お<ruby>帰<rt>かえ</rt></ruby>りに <b>なりました</b>。", id: "Pak Direktur sudah pulang. (尊敬語: お + V-ます + になる)" }
    ],
    quiz: [
      {
        q: "<ruby>頭<rt>あたま</rt></ruby>が <ruby>痛<rt>いた</rt></ruby>いので、<ruby>早<rt>はや</rt></ruby>く <ruby>帰<rt>かえ</rt></ruby>ら（　　） ください。",
        opts: ["せて", "れて", "して", "って"],
        ans: 0,
        whyWrong: {
          1: "帰られて adalah bentuk pasif, bukan meminta izin!",
          2: "帰ります golongan 1 -> bentuk kausatifnya 帰らせる (buang る + て = 帰らせて), bukan 帰らして.",
          3: "帰ってください artinya 'tolong (kamu) pulang', bukan 'izinkan saya pulang'!"
        },
        rule: "Meminta izin dengan sangat sopan di tempat kerja Jepang: V-使役て + ください (帰らせてください / 休ませてください)."
      },
      {
        q: "<ruby>社長<rt>しゃちょう</rt></ruby>は <ruby>今<rt>いま</rt></ruby> <ruby>会議室<rt>かいぎしつ</rt></ruby>に （　　）。",
        opts: ["いらっしゃいます", "おります", "参ります", "申します"],
        ans: 0,
        whyWrong: {
          1: "おります adalah 謙譲語 (merendahkan diri) untuk diri sendiri, TIDAK boleh dipakai untuk 社長 (Direktur)!",
          2: "参ります (謙譲語) artinya 'saya pergi/datang', bukan 'Direktur ada di...'.",
          3: "申します (謙譲語) artinya 'saya bernama/berkata'."
        },
        rule: "Menghormati atasan/tamu (尊敬語): いる・行く・来る -> いらっしゃいます."
      }
    ]
  }
];

// =============================================================================
// STATE & STORAGE FOR DAILY BUNPOU
// =============================================================================
window.dailyBunpouState = {
  activeTab: 'daily', // 'daily', 'catalog', 'wrong_drill'
  levelFilter: 'ALL', // 'ALL', 'N5', 'N4'
  expandedLessonId: null,
  dailyQuestions: [],
  dailyAnswers: {},
  catalogAnswers: {},
  wrongDrillQuestions: [],
  wrongDrillAnswers: {}
};

const BUNPOU_DAILY_KEY = 'sensei_daily_bunpou_v1';

function getBunpouTodayWib() {
  const now = new Date(Date.now() + 7 * 3600 * 1000);
  return now.toISOString().slice(0, 10);
}

function bunpouHash(str) {
  let h = 2166136261;
  for (let i = 0; i < str.length; i++) { h ^= str.charCodeAt(i); h = Math.imul(h, 16777619); }
  return h >>> 0;
}

function loadDailyBunpouStore() {
  const today = getBunpouTodayWib();
  const fallback = {
    streak: 0,
    lastCompletedDate: '',
    todayDate: today,
    todayAnswered: 0,
    todayCorrect: 0,
    completedLessonIds: [],
    wrongBank: [] // persistent missed questions until answered correctly!
  };
  try {
    const raw = localStorage.getItem(BUNPOU_DAILY_KEY);
    if (!raw) return fallback;
    const d = JSON.parse(raw);
    if (d.todayDate !== today) {
      d.todayDate = today;
      d.todayAnswered = 0;
      d.todayCorrect = 0;
    }
    if (!Array.isArray(d.wrongBank)) d.wrongBank = [];
    if (!Array.isArray(d.completedLessonIds)) d.completedLessonIds = [];
    return Object.assign(fallback, d);
  } catch (e) { return fallback; }
}

function saveDailyBunpouStore(d) {
  try { localStorage.setItem(BUNPOU_DAILY_KEY, JSON.stringify(d)); } catch (e) {}
}

function getTodayBunpouLessons() {
  const lessons = window.BUNPOU_DAILY_LESSONS || [];
  const n5 = lessons.filter(l => l.level === 'N5');
  const n4 = lessons.filter(l => l.level === 'N4');
  const today = getBunpouTodayWib();
  const dayNum = Math.floor((Date.now() + 7 * 3600 * 1000) / 86400000);
  const pickN5 = n5[dayNum % n5.length];
  const pickN4 = n4[dayNum % n4.length];
  return [pickN5, pickN4].filter(Boolean);
}

function shuffleWithMap(opts, ansIdx, whyWrong) {
  const tagged = opts.map((text, idx) => ({
    text,
    isAns: idx === ansIdx,
    why: (whyWrong && whyWrong[idx]) ? whyWrong[idx] : ''
  }));
  for (let i = tagged.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    const tmp = tagged[i]; tagged[i] = tagged[j]; tagged[j] = tmp;
  }
  const newAns = tagged.findIndex(x => x.isAns);
  const newWhy = {};
  tagged.forEach((x, idx) => { if (x.why) newWhy[idx] = x.why; });
  return { opts: tagged.map(x => x.text), ans: newAns >= 0 ? newAns : 0, whyWrong: newWhy };
}

function buildDailyBunpouQuestions() {
  const todayLessons = getTodayBunpouLessons();
  const out = [];

  // 4 Curated trap questions from today's 2 lessons
  todayLessons.forEach(lesson => {
    (lesson.quiz || []).forEach((q, qi) => {
      const sh = shuffleWithMap(q.opts, q.ans, q.whyWrong);
      out.push({
        uid: `cur_${lesson.id}_${qi}`,
        source: `${lesson.level} • ${lesson.title}`,
        level: lesson.level,
        q: q.q,
        opts: sh.opts,
        ans: sh.ans,
        whyWrong: sh.whyWrong,
        rule: q.rule,
        formula: lesson.formula,
        commonTrap: lesson.commonTrap
      });
    });
  });

  // + 4 Daily questions from MINNA_PEMAHAMAN_DATA (2 N5 + 2 N4)
  const db = window.MINNA_PEMAHAMAN_DATA || {};
  const n5Pool = [], n4Pool = [];
  Object.keys(db).forEach(b => {
    const num = parseInt(b, 10);
    (db[b] || []).forEach((item, idx) => {
      const wrapped = { ...item, bab: b, uid: `minna_${b}_${idx}`, level: num <= 25 ? 'N5' : 'N4' };
      if (num <= 25) n5Pool.push(wrapped);
      else n4Pool.push(wrapped);
    });
  });

  const seed = bunpouHash('bunpou_daily_' + getBunpouTodayWib());
  function deterministicPick(arr, n, s) {
    if (!arr.length) return [];
    const res = [];
    const used = new Set();
    let cur = s;
    for (let k = 0; k < Math.min(n, arr.length); k++) {
      cur = (Math.imul(cur, 1664525) + 1013904223) >>> 0;
      let idx = cur % arr.length;
      while (used.has(idx)) idx = (idx + 1) % arr.length;
      used.add(idx);
      res.push(arr[idx]);
    }
    return res;
  }

  const extra = [...deterministicPick(n5Pool, 2, seed), ...deterministicPick(n4Pool, 2, seed + 555)];
  extra.forEach(item => {
    const sh = shuffleWithMap(item.opts || [], item.ans || 0, {});
    out.push({
      uid: item.uid,
      source: `${item.level} • Minna Bab ${item.bab}`,
      level: item.level,
      q: item.q,
      opts: sh.opts,
      ans: sh.ans,
      whyWrong: {},
      rule: item.exp || 'Perhatikan konteks kalimat dan partikel/konjugasi yang tepat.',
      formula: `Minna no Nihongo Bab ${item.bab} (${item.level})`,
      commonTrap: ''
    });
  });

  return out;
}

window.initDailyBunpou = function(tabOverride) {
  if (tabOverride) window.dailyBunpouState.activeTab = tabOverride;
  if (!window.dailyBunpouState.dailyQuestions.length) {
    window.dailyBunpouState.dailyQuestions = buildDailyBunpouQuestions();
  }
  window.renderDailyBunpouUI();
};

window.switchDailyBunpouTab = function(tab) {
  window.dailyBunpouState.activeTab = tab;
  if (tab === 'wrong_drill') {
    const store = loadDailyBunpouStore();
    window.dailyBunpouState.wrongDrillQuestions = JSON.parse(JSON.stringify(store.wrongBank || []));
    window.dailyBunpouState.wrongDrillAnswers = {};
  }
  window.renderDailyBunpouUI();
};

window.refreshDailyBunpouQuiz = function() {
  window.dailyBunpouState.dailyQuestions = buildDailyBunpouQuestions();
  window.dailyBunpouState.dailyAnswers = {};
  window.renderDailyBunpouUI();
};

window.setDailyBunpouLevelFilter = function(lvl) {
  window.dailyBunpouState.levelFilter = lvl;
  window.renderDailyBunpouUI();
};

window.toggleBunpouLessonCard = function(lessonId) {
  window.dailyBunpouState.expandedLessonId = (window.dailyBunpouState.expandedLessonId === lessonId) ? null : lessonId;
  window.renderDailyBunpouUI();
};

window.answerDailyBunpouQ = function(mode, key, optIdx) {
  const st = window.dailyBunpouState;
  const store = loadDailyBunpouStore();
  let q = null;

  if (mode === 'daily') {
    if (st.dailyAnswers[key] !== undefined) return;
    st.dailyAnswers[key] = optIdx;
    q = st.dailyQuestions[key];
    store.todayAnswered = Object.keys(st.dailyAnswers).length;
    if (q && optIdx === q.ans) store.todayCorrect++;
    if (store.todayAnswered >= st.dailyQuestions.length && store.lastCompletedDate !== getBunpouTodayWib()) {
      const yest = new Date(Date.now() + 7 * 3600 * 1000 - 86400000).toISOString().slice(0, 10);
      store.streak = (store.lastCompletedDate === yest) ? (store.streak + 1) : 1;
      store.lastCompletedDate = getBunpouTodayWib();
    }
  } else if (mode === 'wrong_drill') {
    if (st.wrongDrillAnswers[key] !== undefined) return;
    st.wrongDrillAnswers[key] = optIdx;
    q = st.wrongDrillQuestions[key];
    if (q && optIdx === q.ans) {
      // Mastered! Remove from persistent wrongBank
      store.wrongBank = store.wrongBank.filter(w => w.uid !== q.uid);
    }
  } else if (mode === 'catalog') {
    if (st.catalogAnswers[key] !== undefined) return;
    st.catalogAnswers[key] = optIdx;
    const [lessonId, qiStr] = key.split('::');
    const lesson = (window.BUNPOU_DAILY_LESSONS || []).find(l => l.id === lessonId);
    if (lesson && lesson.quiz[parseInt(qiStr, 10)]) {
      const rawQ = lesson.quiz[parseInt(qiStr, 10)];
      q = {
        uid: `cat_${lessonId}_${qiStr}`,
        source: `${lesson.level} • ${lesson.title}`,
        level: lesson.level,
        q: rawQ.q,
        opts: rawQ.opts,
        ans: rawQ.ans,
        whyWrong: rawQ.whyWrong || {},
        rule: rawQ.rule,
        formula: lesson.formula,
        commonTrap: lesson.commonTrap
      };
      if (optIdx === rawQ.ans && !store.completedLessonIds.includes(lessonId)) {
        store.completedLessonIds.push(lessonId);
      }
    }
  }

  // If wrong in daily or catalog, save into persistent wrongBank so user can drill it later!
  if (q && optIdx !== q.ans && mode !== 'wrong_drill') {
    if (!store.wrongBank.some(w => w.uid === q.uid)) {
      store.wrongBank.push(q);
    }
  }

  saveDailyBunpouStore(store);
  const scrollY = window.scrollY;
  window.renderDailyBunpouUI();
  window.scrollTo(0, scrollY);
};

function renderBunpouCorrectionBox(q, choice) {
  const isCorrect = choice === q.ans;
  const chosenText = q.opts[choice] || '';
  const correctText = q.opts[q.ans] || '';
  const specificWhy = (q.whyWrong && q.whyWrong[choice]) ? q.whyWrong[choice] : '';
  const plainQ = String(q.q || '').replace(/<[^>]+>/g, '').replace(/'/g, '').slice(0, 80);
  const safeAns = String(correctText).replace(/'/g, '');
  const safeRule = String(q.rule || '').replace(/'/g, '').slice(0, 140);

  if (isCorrect) {
    return `
      <div class="mt-3 p-3.5 rounded-xl bg-emerald-950/40 border border-emerald-500/40 text-xs text-emerald-200 space-y-1">
        <div>✅ <b>Tepat sekali!</b> Jawaban: <b class="nihongo text-white">${correctText}</b></div>
        <div class="text-slate-300">💡 <b>Konsep:</b> ${q.rule}</div>
      </div>`;
  }

  return `
    <div class="mt-3 p-4 rounded-xl bg-red-950/45 border-2 border-red-500/50 text-xs space-y-2.5">
      <div class="flex items-center justify-between gap-2">
        <span class="font-black text-red-300 text-sm">🚨 Koreksi &amp; Pemahaman Sensei (Supaya Gak Salah Lagi!)</span>
        <span class="px-2 py-0.5 rounded bg-red-500/20 text-red-200 text-[10px] font-bold">Disimpan ke Drill Salah</span>
      </div>
      <div class="p-3 rounded-lg bg-slate-950/85 border border-red-500/35 text-red-200 space-y-1">
        <div>❌ <b>Pilihanmu:</b> <span class="nihongo font-bold text-white">「${chosenText}」</span></div>
        <div class="text-red-200/95 leading-relaxed">${specificWhy || `Opsi 「${chosenText}」 tidak sesuai dengan rumus atau konteks kalimat ini.`}</div>
      </div>
      <div class="p-3 rounded-lg bg-emerald-950/55 border border-emerald-500/40 text-emerald-200 space-y-1.5">
        <div>✅ <b>Jawaban yang Benar:</b> <span class="nihongo font-black text-white text-sm">「${correctText}」</span></div>
        <div class="leading-relaxed">📐 <b>Pemahaman &amp; Rumus:</b> ${q.rule}</div>
        ${q.formula ? `<div class="text-[11px] text-amber-300 bg-slate-950/60 px-2.5 py-1.5 rounded border border-amber-500/25">🔑 <b>Pola:</b> ${q.formula}</div>` : ''}
        ${q.commonTrap ? `<div class="text-[11px] text-rose-200">⚠️ <b>Ingat Jebakan:</b> ${q.commonTrap}</div>` : ''}
      </div>
      <div class="flex justify-end">
        <button onclick="window.saveItemToAnkiSRS && window.saveItemToAnkiSRS('${plainQ}', '${safeAns}', '${safeRule}', '${q.source}')" class="px-3 py-1.5 rounded-lg bg-indigo-600 hover:bg-indigo-500 text-white font-bold text-[11px] shadow">➕ Simpan ke Anki SRS</button>
      </div>
    </div>`;
}

function renderSingleBunpouQuestionCard(q, idx, total, mode, key, userChoice) {
  const letters = ['A', 'B', 'C', 'D'];
  const isAnswered = userChoice !== undefined;
  const isCorrect = isAnswered && userChoice === q.ans;
  const borderCls = !isAnswered ? 'border-slate-800' : (isCorrect ? 'border-emerald-500/60 bg-emerald-950/15' : 'border-red-500/60 bg-red-950/15');

  const optsHtml = q.opts.map((opt, oi) => {
    let cls = 'border-slate-800 hover:border-teal-500/60 hover:bg-slate-800/60 bg-slate-900/70 text-slate-200 cursor-pointer';
    let badgeCls = 'bg-slate-800 text-slate-400';
    if (isAnswered) {
      cls = 'border-slate-800 bg-slate-900/40 text-slate-500 cursor-default';
      if (oi === q.ans) {
        cls = 'border-emerald-500 bg-emerald-950/50 text-emerald-200 font-bold ring-1 ring-emerald-500/50';
        badgeCls = 'bg-emerald-500 text-slate-950 font-black';
      } else if (oi === userChoice) {
        cls = 'border-red-500 bg-red-950/50 text-red-300 line-through';
        badgeCls = 'bg-red-500 text-white font-black';
      }
    }
    const keyArg = typeof key === 'string' ? `'${key}'` : key;
    return `
      <button ${isAnswered ? 'disabled' : ''} onclick="window.answerDailyBunpouQ('${mode}', ${keyArg}, ${oi})" class="flex items-center gap-3 p-3.5 rounded-xl border ${cls} text-left transition-all">
        <span class="w-6 h-6 rounded-lg ${badgeCls} flex items-center justify-center text-xs shrink-0">${letters[oi]}</span>
        <span class="text-sm md:text-base nihongo font-semibold">${opt}</span>
      </button>`;
  }).join('');

  return `
    <div class="bg-slate-900/95 border ${borderCls} rounded-2xl p-5 shadow-xl space-y-3">
      <div class="flex items-center justify-between border-b border-slate-800 pb-2.5">
        <div class="flex items-center gap-2">
          <span class="text-xs font-mono font-bold bg-slate-800 text-slate-300 px-2.5 py-1 rounded-lg">Soal ${idx + 1}/${total}</span>
          <span class="text-xs font-black px-2 py-0.5 rounded ${q.level === 'N4' ? 'bg-sky-500/20 text-sky-300' : 'bg-emerald-500/20 text-emerald-300'}">${q.source}</span>
        </div>
        ${isAnswered ? (isCorrect ? '<span class="text-xs font-bold text-emerald-400">✓ Benar</span>' : '<span class="text-xs font-bold text-red-400">✗ Salah • Lihat Koreksi</span>') : '<span class="text-xs text-teal-400 font-semibold">⚡ Cek Otomatis</span>'}
      </div>
      <div class="text-lg md:text-xl font-bold text-white nihongo whitespace-pre-line leading-relaxed bg-slate-950/70 p-4 rounded-xl border border-slate-800">${q.q}</div>
      <div class="grid grid-cols-1 sm:grid-cols-2 gap-2.5">${optsHtml}</div>
      ${isAnswered ? renderBunpouCorrectionBox(q, userChoice) : ''}
    </div>`;
}

function renderLessonCardHtml(lesson, includeInlineQuiz = false) {
  const isN4 = lesson.level === 'N4';
  const examplesHtml = (lesson.examples || []).map(ex => `
    <div class="p-3 rounded-xl bg-slate-950/80 border border-slate-800 space-y-0.5">
      <div class="text-base md:text-lg font-bold text-white nihongo leading-relaxed">${ex.jp}</div>
      <div class="text-xs text-slate-400">🇮🇩 ${ex.id}</div>
    </div>`).join('');

  let inlineQuizHtml = '';
  if (includeInlineQuiz) {
    inlineQuizHtml = `
      <div class="space-y-3 pt-3 border-t border-slate-800">
        <div class="text-xs font-black text-teal-300 uppercase tracking-wider">⚡ Latihan Langsung Materi Ini (Koreksi Otomatis):</div>
        ${(lesson.quiz || []).map((q, qi) => {
          const k = `${lesson.id}::${qi}`;
          const wrapped = {
            uid: `cat_${lesson.id}_${qi}`,
            source: `${lesson.level} • ${lesson.title}`,
            level: lesson.level,
            q: q.q, opts: q.opts, ans: q.ans, whyWrong: q.whyWrong || {},
            rule: q.rule, formula: lesson.formula, commonTrap: lesson.commonTrap
          };
          return renderSingleBunpouQuestionCard(wrapped, qi, lesson.quiz.length, 'catalog', k, window.dailyBunpouState.catalogAnswers[k]);
        }).join('')}
      </div>`;
  }

  return `
    <div class="bg-slate-900/95 border ${isN4 ? 'border-sky-500/40' : 'border-emerald-500/40'} rounded-2xl p-5 md:p-6 shadow-xl space-y-4">
      <div class="flex flex-wrap items-center justify-between gap-2 border-b border-slate-800 pb-3">
        <div class="flex items-center gap-2.5">
          <span class="px-2.5 py-1 rounded-lg text-xs font-black ${isN4 ? 'bg-sky-500/20 text-sky-300 border border-sky-500/40' : 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/40'}">${lesson.level}</span>
          <h3 class="text-lg md:text-xl font-black text-white">${lesson.title}</h3>
        </div>
        <span class="text-xs font-semibold text-amber-300">${lesson.meaning}</span>
      </div>

      <div class="p-3.5 rounded-xl bg-teal-950/35 border border-teal-500/35 text-xs md:text-sm text-teal-200 whitespace-pre-line font-bold">
        📐 Rumus: ${lesson.formula}
      </div>

      <p class="text-xs md:text-sm text-slate-300 leading-relaxed">${lesson.summary}</p>

      <div class="p-3 rounded-xl bg-red-950/30 border border-red-500/35 text-xs text-red-200 leading-relaxed">
        <b class="text-red-400">⚠️ Jebakan yang Sering Bikin Salah:</b> ${lesson.commonTrap}
      </div>

      <div class="space-y-2">
        <div class="text-[11px] font-bold text-slate-400 uppercase tracking-wider">🗣️ Contoh Kalimat (Kanji N5/N4 + Furigana):</div>
        ${examplesHtml}
      </div>

      ${inlineQuizHtml}
    </div>`;
}

window.renderDailyBunpouUI = function() {
  const container = document.getElementById('dailyBunpouContainer');
  if (!container) return;

  const st = window.dailyBunpouState;
  const store = loadDailyBunpouStore();
  const todayStr = getBunpouTodayWib();
  const todayLessons = getTodayBunpouLessons();
  const wrongBankCount = (store.wrongBank || []).length;

  const answeredDaily = Object.keys(st.dailyAnswers).length;
  const totalDaily = st.dailyQuestions.length;
  let correctDaily = 0;
  st.dailyQuestions.forEach((q, i) => { if (st.dailyAnswers[i] === q.ans) correctDaily++; });

  let bodyHtml = '';
  if (st.activeTab === 'daily') {
    bodyHtml = `
      <!-- Today's 2 Curated Lessons -->
      <div class="space-y-3">
        <div class="flex items-center justify-between">
          <h2 class="text-base md:text-lg font-black text-teal-300">📚 Step 1: Pahami 2 Materi Bunpou Hari Ini (${todayStr})</h2>
          <span class="text-xs text-slate-400">1 Materi N5 + 1 Materi N4</span>
        </div>
        <div class="grid grid-cols-1 gap-4">
          ${todayLessons.map(l => renderLessonCardHtml(l, false)).join('')}
        </div>
      </div>

      <!-- Today's 8 Practice Questions -->
      <div class="space-y-4 pt-2">
        <div class="flex flex-wrap items-center justify-between gap-2">
          <div>
            <h2 class="text-base md:text-lg font-black text-amber-300">✍️ Step 2: Latihan Bunpou Harian (${answeredDaily}/${totalDaily} Terjawab • Benar ${correctDaily})</h2>
            <p class="text-xs text-slate-400">Langsung klik jawaban — kalau salah, Sensei langsung jelaskan kenapa salah &amp; rumus benarnya!</p>
          </div>
          <button onclick="window.refreshDailyBunpouQuiz()" class="px-3.5 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 border border-slate-700 text-slate-200 font-bold text-xs">🔄 Acak Ulang Latihan</button>
        </div>
        ${st.dailyQuestions.map((q, idx) => renderSingleBunpouQuestionCard(q, idx, totalDaily, 'daily', idx, st.dailyAnswers[idx])).join('')}
      </div>
    `;
  } else if (st.activeTab === 'catalog') {
    const allLessons = window.BUNPOU_DAILY_LESSONS || [];
    const filtered = st.levelFilter === 'ALL' ? allLessons : allLessons.filter(l => l.level === st.levelFilter);
    bodyHtml = `
      <div class="space-y-4">
        <div class="flex flex-wrap items-center justify-between gap-2">
          <div class="flex items-center gap-2">
            <button onclick="window.setDailyBunpouLevelFilter('ALL')" class="px-3 py-1.5 rounded-xl text-xs font-bold ${st.levelFilter === 'ALL' ? 'bg-teal-500 text-slate-950' : 'bg-slate-800 text-slate-300 border border-slate-700'}">🌟 Semua (${allLessons.length})</button>
            <button onclick="window.setDailyBunpouLevelFilter('N5')" class="px-3 py-1.5 rounded-xl text-xs font-bold ${st.levelFilter === 'N5' ? 'bg-emerald-500 text-slate-950' : 'bg-slate-800 text-slate-300 border border-slate-700'}">📗 N5 (12)</button>
            <button onclick="window.setDailyBunpouLevelFilter('N4')" class="px-3 py-1.5 rounded-xl text-xs font-bold ${st.levelFilter === 'N4' ? 'bg-sky-500 text-slate-950' : 'bg-slate-800 text-slate-300 border border-slate-700'}">📘 N4 (12)</button>
          </div>
          <span class="text-xs text-slate-400">Klik materi untuk buka rumus, contoh &amp; soal latihan langsung.</span>
        </div>
        <div class="space-y-3">
          ${filtered.map(l => {
            const isOpen = st.expandedLessonId === l.id;
            const isDone = store.completedLessonIds.includes(l.id);
            if (isOpen) {
              return `<div class="space-y-2">
                <div class="flex justify-end"><button onclick="window.toggleBunpouLessonCard('${l.id}')" class="text-xs text-slate-400 hover:text-white px-2.5 py-1 rounded bg-slate-800 border border-slate-700">▲ Tutup Materi</button></div>
                ${renderLessonCardHtml(l, true)}
              </div>`;
            }
            return `
              <button onclick="window.toggleBunpouLessonCard('${l.id}')" class="w-full text-left p-4 rounded-2xl bg-slate-900/95 hover:bg-slate-800/80 border border-slate-800 hover:border-teal-500/50 transition-all flex items-center justify-between gap-3">
                <div class="flex items-center gap-3">
                  <span class="px-2 py-0.5 rounded text-xs font-black ${l.level === 'N4' ? 'bg-sky-500/20 text-sky-300' : 'bg-emerald-500/20 text-emerald-300'}">${l.level}</span>
                  <div>
                    <div class="font-black text-white text-sm md:text-base">${l.title} ${isDone ? '<span class="text-emerald-400 text-xs ml-1">✓</span>' : ''}</div>
                    <div class="text-xs text-slate-400 mt-0.5">${l.meaning}</div>
                  </div>
                </div>
                <span class="text-xs text-teal-400 font-bold shrink-0">Buka ▼</span>
              </button>`;
          }).join('')}
        </div>
      </div>
    `;
  } else if (st.activeTab === 'wrong_drill') {
    if (!st.wrongDrillQuestions.length) {
      bodyHtml = `
        <div class="p-10 text-center bg-slate-900/95 border border-emerald-500/30 rounded-2xl space-y-3">
          <div class="text-5xl">🎉</div>
          <div class="text-lg font-black text-emerald-300">Mantap! Belum ada tunggakan soal Bunpou yang salah!</div>
          <p class="text-xs text-slate-400">Setiap kali kamu salah menjawab di Misi Harian atau Katalog Materi, soalnya otomatis masuk ke sini buat dilatih ulang sampai paham.</p>
          <button onclick="window.switchDailyBunpouTab('daily')" class="px-4 py-2 rounded-xl bg-teal-600 hover:bg-teal-500 text-white font-bold text-xs">📅 Kerjakan Misi Hari Ini</button>
        </div>`;
    } else {
      bodyHtml = `
        <div class="space-y-4">
          <div class="p-4 rounded-xl bg-red-950/35 border border-red-500/40 text-xs text-red-200">
            🔥 <b>Mode Tuntas Kesalahan:</b> Jawab benar soal di bawah ini untuk otomatis menghapusnya dari daftar kelemahanmu!
          </div>
          ${st.wrongDrillQuestions.map((q, idx) => renderSingleBunpouQuestionCard(q, idx, st.wrongDrillQuestions.length, 'wrong_drill', idx, st.wrongDrillAnswers[idx])).join('')}
        </div>`;
    }
  }

  container.innerHTML = `
    <div class="bg-slate-900/95 border border-slate-800 rounded-2xl overflow-hidden shadow-2xl">
      <div class="h-3.5 bg-gradient-to-r from-teal-500 via-emerald-500 to-sky-500"></div>
      <div class="p-6 md:p-7 space-y-5">
        <div class="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div>
            <div class="flex flex-wrap items-center gap-2 mb-1">
              <span class="px-2.5 py-0.5 rounded-full text-[11px] font-black bg-teal-500/20 text-teal-300 border border-teal-500/40">📖 BELAJAR BUNPOU SETIAP HARI (N5 &amp; N4)</span>
              <span class="px-2.5 py-0.5 rounded-full text-[11px] font-black bg-amber-500/20 text-amber-300 border border-amber-500/40">🔥 Streak: ${store.streak} Hari</span>
            </div>
            <h1 class="text-2xl md:text-3xl font-black text-white tracking-tight">📖 Bunpou Harian &amp; Koreksi Pemahaman</h1>
            <p class="text-xs md:text-sm text-slate-400 mt-1">Pelajari 2 pola kalimat N5+N4 setiap hari + langsung latihan soal dengan koreksi otomatis &amp; penjelasan mendalam saat salah.</p>
          </div>
          <div class="flex flex-wrap items-center gap-2 shrink-0">
            <button onclick="window.switchExamMode('pemahaman')" class="px-3.5 py-2 rounded-xl border border-slate-700 bg-slate-800 hover:bg-slate-700 text-amber-300 font-bold text-xs">🎯 Test Bab 1–50 (552 Soal)</button>
            <button onclick="window.switchExamMode('kotoba')" class="px-3.5 py-2 rounded-xl border border-slate-700 bg-slate-800 hover:bg-slate-700 text-purple-300 font-bold text-xs">📅 Kotoba Harian</button>
          </div>
        </div>

        <div class="flex flex-wrap items-center gap-2 pt-1 border-t border-slate-800">
          <button onclick="window.switchDailyBunpouTab('daily')" class="px-4 py-2 rounded-xl text-xs font-black transition-all ${st.activeTab === 'daily' ? 'bg-teal-500 text-slate-950 shadow-md' : 'bg-slate-800 text-slate-300 hover:bg-slate-700 border border-slate-700'}">📅 Misi Hari Ini (${answeredDaily}/${totalDaily})</button>
          <button onclick="window.switchDailyBunpouTab('catalog')" class="px-4 py-2 rounded-xl text-xs font-black transition-all ${st.activeTab === 'catalog' ? 'bg-sky-500 text-slate-950 shadow-md' : 'bg-slate-800 text-slate-300 hover:bg-slate-700 border border-slate-700'}">📚 Semua 24 Materi N5 &amp; N4</button>
          <button onclick="window.switchDailyBunpouTab('wrong_drill')" class="px-4 py-2 rounded-xl text-xs font-black transition-all ${st.activeTab === 'wrong_drill' ? 'bg-red-600 text-white shadow-md' : 'bg-slate-800 text-red-300 hover:bg-slate-700 border border-red-500/40'}">🔥 Drill Soal Salah (${wrongBankCount})</button>
        </div>
      </div>
    </div>

    ${bodyHtml}
  `;
};
