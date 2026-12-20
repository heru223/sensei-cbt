/**
 * SENSEI CBT - DOKKAI HARIAN (読解 / PEMAHAMAN BACAAN N5 & N4 + JFT-BASIC A2)
 * Fitur:
 * - 📅 Misi Dokkai Hari Ini (1 Bacaan N5 + 1 Bacaan N4 otomatis berganti setiap hari WIB + 🔥 Streak Dokkai)
 * - 📚 12 Bacaan Autentik N5 & N4 (Memo, Pengumuman, Email, Jadwal Kerja, Aturan Apartemen, Budaya Jepang)
 * - 👁️ Toggle Furigana ON/OFF + 🔊 Audio Bacaan (Shadowing) + 📖 Terjemahan & Kosakata Kunci (anti-spoiler)
 * - 🚨 Koreksi & Pemahaman Sensei dengan BUKTI KALIMAT KUNCI dari teks & penjelasan spesifik kenapa opsi salah!
 * - 🔥 Drill Soal Salah Tersimpan Otomatis
 */

window.DOKKAI_DAILY_PASSAGES = [
  // ===================== LEVEL N5 (6 BACAAN) =====================
  {
    id: "dk_n5_01",
    level: "N5",
    genre: "📝 Memo di Meja (メモ)",
    title: "Pesan Ibu Sebelum Pergi",
    passageHtml: "ヘルへ<br><br><ruby>今日<rt>きょう</rt></ruby>は <ruby>夕方<rt>ゆうがた</rt></ruby>まで <ruby>仕事<rt>しごと</rt></ruby>が あるので、<ruby>家<rt>いえ</rt></ruby>に <ruby>帰<rt>かえ</rt></ruby>るのが <ruby>遅<rt>おそ</rt></ruby>くなります。<ruby>晩<rt>ばん</rt></ruby>ごはんの カレーは <ruby>冷蔵庫<rt>れいぞうこ</rt></ruby>の <ruby>中<rt>なか</rt></ruby>に ありますから、<ruby>電子<rt>でんし</rt></ruby>レンジで <ruby>温<rt>あたた</rt></ruby>めて <ruby>食<rt>た</rt></ruby>べてください。テーブルの <ruby>上<rt>うえ</rt></ruby>の りんごも <ruby>食<rt>た</rt></ruby>べてもいいですよ。<ruby>私<rt>わたし</rt></ruby>は 8<ruby>時<rt>じ</rt></ruby>ごろ <ruby>帰<rt>かえ</rt></ruby>ります。<br><br><ruby>母<rt>はは</rt></ruby>より",
    translationId: "Untuk Heru,\nHari ini saya ada kerja sampai sore, jadi pulangnya akan terlambat. Kari untuk makan malam ada di dalam kulkas, jadi tolong hangatkan di microwave lalu makan ya. Apel di atas meja juga boleh dimakan lho. Saya pulang sekitar jam 8.\nDari Ibu",
    vocabList: [
      "夕方 (ゆうがた) = sore",
      "遅くなります (おそくなります) = menjadi terlambat",
      "冷蔵庫 (れいぞうこ) = kulkas",
      "温めて (あたためて) = hangatkan"
    ],
    questions: [
      {
        q: "<ruby>晩<rt>ばん</rt></ruby>ごはんの カレーは どこに ありますか。",
        opts: ["冷蔵庫の中", "テーブルの上", "電子レンジの中", "スーパー"],
        ans: 0,
        evidence: "『晩ごはんの カレーは <b>冷蔵庫の中</b>に あります』 (Kari makan malam ada di dalam kulkas).",
        whyWrong: {
          1: "Di atas meja (テーブルの上) itu letak APEL (りんご), bukan kari!",
          2: "Microwave (電子レンジ) hanya alat untuk menghangatkan, karinya disimpan di dalam kulkas.",
          3: "Tidak disebutkan membeli kari di supermarket."
        }
      },
      {
        q: "<ruby>母<rt>はは</rt></ruby>は <ruby>何時<rt>なんじ</rt></ruby>ごろ <ruby>家<rt>いえ</rt></ruby>に <ruby>帰<rt>かえ</rt></ruby>りますか。",
        opts: ["8時ごろ", "夕方", "6時ごろ", "明日"],
        ans: 0,
        evidence: "『私は <b>8時ごろ</b> 帰ります』 (Saya pulang sekitar jam 8).",
        whyWrong: {
          1: "夕方 (sore) adalah waktu kerja selesai, sedangkan sampai rumah adalah jam 8 (8時ごろ)!",
          2: "Jam 6 tidak disebutkan di dalam memo.",
          3: "Ibu pulang malam ini jam 8, bukan besok."
        }
      }
    ]
  },
  {
    id: "dk_n5_02",
    level: "N5",
    genre: "🏥 Pengumuman Klinik (お知らせ)",
    title: "Jam Buka Klinik Sakura",
    passageHtml: "<b>さくらクリニックの ご<ruby>案内<rt>あんない</rt></ruby></b><br><br>・<ruby>月曜日<rt>げつようび</rt></ruby>〜<ruby>金曜日<rt>きんようび</rt></ruby>：<ruby>午前<rt>ごぜん</rt></ruby> 9<ruby>時<rt>じ</rt></ruby>〜12<ruby>時<rt>じ</rt></ruby> ／ <ruby>午後<rt>ごご</rt></ruby> 3<ruby>時<rt>じ</rt></ruby>〜6<ruby>時<rt>じ</rt></ruby><br>・<ruby>土曜日<rt>どようび</rt></ruby>：<ruby>午前<rt>ごぜん</rt></ruby> 9<ruby>時<rt>じ</rt></ruby>〜12<ruby>時<rt>じ</rt></ruby>のみ（<ruby>午後<rt>ごご</rt></ruby>は <ruby>休<rt>やす</rt></ruby>み）<br>・<ruby>休<rt>やす</rt></ruby>みの <ruby>日<rt>ひ</rt></ruby>：<ruby>水曜日<rt>すいようび</rt></ruby>・<ruby>日曜日<rt>にちようび</rt></ruby><br>※ <ruby>初<rt>はじ</rt></ruby>めての <ruby>方<rt>かた</rt></ruby>は <ruby>保険証<rt>ほけんしょう</rt></ruby>を <ruby>持<rt>も</rt></ruby>ってきてください。",
    translationId: "Informasi Klinik Sakura\n• Senin–Jumat: Pagi 09:00–12:00 / Sore 15:00–18:00\n• Sabtu: Hanya Pagi 09:00–12:00 (Sore tutup)\n• Hari Libur: Rabu & Minggu\n※ Bagi pasien baru, harap membawa kartu asuransi kesehatan (Hokenshou).",
    vocabList: [
      "ご案内 (ごあんない) = informasi/panduan",
      "のみ = hanya / saja",
      "初めての方 (はじめてのかた) = orang yang baru pertama kali",
      "保険証 (ほけんしょう) = kartu asuransi kesehatan"
    ],
    questions: [
      {
        q: "この クリニックが <b><ruby>一日中<rt>いちにちじゅう</rt></ruby> <ruby>休<rt>やす</rt></ruby>み</b>の <ruby>日<rt>ひ</rt></ruby>は いつですか。",
        opts: ["水曜日と日曜日", "土曜日と日曜日", "水曜日と土曜日", "月曜日と金曜日"],
        ans: 0,
        evidence: "『休みの日：<b>水曜日・日曜日</b>』 (Hari libur penuh: Rabu dan Minggu).",
        whyWrong: {
          1: "Hari Sabtu (土曜日) PAGI tetap buka jam 9–12, hanya sore yang tutup!",
          2: "Hari Sabtu pagi buka! Yang tutup seharian adalah Rabu dan Minggu.",
          3: "Senin dan Jumat adalah hari buka penuh."
        }
      },
      {
        q: "<ruby>土曜日<rt>どようび</rt></ruby>の <ruby>午後<rt>ごご</rt></ruby> 4<ruby>時<rt>じ</rt></ruby>に クリニックへ <ruby>行<rt>い</rt></ruby>けますか。",
        opts: ["いいえ、休みですから行けません", "はい、6時まであいています", "はい、保険証があれば行けます", "はい、5時まで行けます"],
        ans: 0,
        evidence: "『土曜日：午前9時〜12時<b>のみ（午後は休み）</b>』 (Sabtu hanya pagi 9–12, sore libur).",
        whyWrong: {
          1: "Buka sampai jam 6 sore hanya berlaku Senin–Jumat (kecuali Rabu), bukan Sabtu!",
          2: "Walaupun membawa kartu asuransi, hari Sabtu sore klinik tutup.",
          3: "Sabtu sore tutup sepenuhnya."
        }
      }
    ]
  },
  {
    id: "dk_n5_03",
    level: "N5",
    genre: "📧 Email Teman (メール)",
    title: "Janjian Piknik di Taman",
    passageHtml: "ヘルさん<br><br><ruby>今週<rt>こんしゅう</rt></ruby>の <ruby>日曜日<rt>にちようび</rt></ruby>、<ruby>みんな<rt>みんな</rt></ruby>で <ruby>桜<rt>さくら</rt></ruby><ruby>公園<rt>こうえん</rt></ruby>へ ピクニックに <ruby>行<rt>い</rt></ruby>きます。<ruby>午前<rt>ごぜん</rt></ruby> 10<ruby>時<rt>じ</rt></ruby>に <ruby>駅<rt>えき</rt></ruby>の <ruby>南口<rt>みなみぐち</rt></ruby>で <ruby>会<rt>あ</rt></ruby>いましょう。<ruby>お弁当<rt>おべんとう</rt></ruby>と <ruby>飲<rt>の</rt></ruby>み<ruby>物<rt>もの</rt></ruby>は <ruby>私<rt>わたし</rt></ruby>が <ruby>買<rt>か</rt></ruby>いますから、ヘルさんは カメラを <ruby>持<rt>も</rt></ruby>ってきてください。もし <ruby>雨<rt>あめ</rt></ruby>が <ruby>降<rt>ふ</rt></ruby>ったら、<ruby>駅<rt>えき</rt></ruby>の <ruby>近<rt>ちか</rt></ruby>くの レストランで <ruby>昼<rt>ひる</rt></ruby>ごはんを <ruby>食<rt>た</rt></ruby>べましょう。<br><br><ruby>田中<rt>たなか</rt></ruby>",
    translationId: "Heru,\nHari Minggu pekan ini kita semua akan pergi piknik ke Taman Sakura. Ayo bertemu jam 10 pagi di Pintu Selatan Stasiun. Bekal dan minuman saya yang beli, jadi Heru tolong bawa kamera ya. Kalau turun hujan, ayo makan siang di restoran dekat stasiun saja.\nTanaka",
    vocabList: [
      "南口 (みなみぐち) = pintu keluar selatan",
      "お弁当 (おべんとう) = nasi bekal",
      "持ってきてください = tolong bawa datang",
      "もし雨が降ったら = kalau seandainya turun hujan"
    ],
    questions: [
      {
        q: "ヘルさんは <ruby>何<rt>なに</rt></ruby>を <ruby>持<rt>も</rt></ruby>っていきますか。",
        opts: ["カメラ", "お弁当と飲み物", "傘", "お金だけ"],
        ans: 0,
        evidence: "『お弁当と飲み物は 私が買いますから、ヘルさんは <b>カメラ</b>を 持ってきてください』.",
        whyWrong: {
          1: "Bekal dan minuman (お弁当と飲み物) dibeli oleh Pak TANAKA, bukan dibawa Heru!",
          2: "Payung tidak diminta dibawa di email.",
          3: "Yang diminta khusus dibawa Heru adalah kamera."
        }
      },
      {
        q: "<ruby>日曜日<rt>にちようび</rt></ruby>に <ruby>雨<rt>あめ</rt></ruby>が <ruby>降<rt>ふ</rt></ruby>ったら、どうしますか。",
        opts: ["レストランで昼ごはんを食べます", "桜公園でピクニックをします", "家に帰ります", "土曜日に変更します"],
        ans: 0,
        evidence: "『もし雨が降ったら、駅の近くの <b>レストランで 昼ごはんを食べましょう</b>』.",
        whyWrong: {
          1: "Kalau hujan, piknik di taman diganti makan di restoran.",
          2: "Tidak pulang ke rumah, tetap ketemu untuk makan siang di restoran.",
          3: "Tidak ada perubahan hari ke hari Sabtu."
        }
      }
    ]
  },
  {
    id: "dk_n5_04",
    level: "N5",
    genre: "📚 Papan Aturan (図書館のルール)",
    title: "Aturan Perpustakaan Kota",
    passageHtml: "<b><ruby>図書館<rt>としょかん</rt></ruby>を <ruby>使<rt>つか</rt></ruby>う <ruby>人<rt>ひと</rt></ruby>へ</b><br><br>1. <ruby>本<rt>ほん</rt></ruby>は <ruby>一人<rt>ひとり</rt></ruby> 5<ruby>冊<rt>さつ</rt></ruby>まで、2<ruby>週間<rt>しゅうかん</rt></ruby> <ruby>借<rt>か</rt></ruby>りることができます。<br>2. <ruby>新<rt>あたら</rt></ruby>しい <ruby>雑誌<rt>ざっし</rt></ruby>は <ruby>図書館<rt>としょかん</rt></ruby>の <ruby>中<rt>なか</rt></ruby>で <ruby>読<rt>よ</rt></ruby>んでください（<ruby>家<rt>いえ</rt></ruby>へ <ruby>持<rt>も</rt></ruby>って<ruby>帰<rt>かえ</rt></ruby>ることは できません）。<br>3. <ruby>中<rt>なか</rt></ruby>で <ruby>携帯電話<rt>けいたいでんわ</rt></ruby>を <ruby>使<rt>つか</rt></ruby>ってはいけません。<ruby>飲<rt>の</rt></ruby>み<ruby>物<rt>もの</rt></ruby>は 1<ruby>階<rt>かい</rt></ruby>の ロビーだけで <ruby>飲<rt>の</rt></ruby>んでください。",
    translationId: "Untuk Pengguna Perpustakaan:\n1. Buku bisa dipinjam maksimal 5 buku per orang selama 2 minggu.\n2. Majalah terbaru harap dibaca di dalam perpustakaan (tidak bisa dibawa pulang ke rumah).\n3. Di dalam tidak boleh memakai ponsel. Minuman hanya boleh diminum di lobi lantai 1 saja.",
    vocabList: [
      "〜冊まで (〜さつまで) = maksimal ... jilid buku",
      "雑誌 (ざっし) = majalah",
      "持って帰る (もってかえる) = membawa pulang",
      "携帯電話 (けいたいでんわ) = handphone"
    ],
    questions: [
      {
        q: "<ruby>正<rt>ただ</rt></ruby>しいものは どれですか。（Manakah pernyataan yang BENAR?）",
        opts: ["本は2週間で5冊まで借りられる", "新しい雑誌も家へ持って帰れる", "2階でジュースを飲んでもいい", "図書館の中で電話してもいい"],
        ans: 0,
        evidence: "『1. 本は <b>一人5冊まで、2週間 借りることができます</b>』.",
        whyWrong: {
          1: "Poin 2 jelas melarang: majalah baru TIDAK BISA dibawa pulang (持って帰ることはできません)!",
          2: "Poin 3: minuman HANYA boleh di lobi lantai 1 (1階のロビーだけ), bukan lantai 2!",
          3: "Poin 3 melarang memakai HP di dalam (携帯電話を使ってはいけません)!"
        }
      }
    ]
  },
  {
    id: "dk_n5_05",
    level: "N5",
    genre: "📓 Buku Harian (日記)",
    title: "Hari Minggu di Kebun Binatang",
    passageHtml: "<ruby>昨日<rt>きのう</rt></ruby>は <ruby>天気<rt>てんき</rt></ruby>が よかったので、<ruby>弟<rt>おとうと</rt></ruby>と <ruby>動物園<rt>どうぶつえん</rt></ruby>へ <ruby>行<rt>い</rt></ruby>きました。<ruby>動物園<rt>どうぶつえん</rt></ruby>は <ruby>駅<rt>えき</rt></ruby>から バスで 20<ruby>分<rt>ぷん</rt></ruby>かかります。<ruby>私<rt>わたし</rt></ruby>は パンダを <ruby>見<rt>み</rt></ruby>たかったですが、<ruby>人<rt>ひと</rt></ruby>が とても <ruby>多<rt>おお</rt></ruby>かったので <ruby>見<rt>み</rt></ruby>られませんでした。でも、<ruby>大<rt>おお</rt></ruby>きい ぞうと かわいい ペンギンを <ruby>見<rt>み</rt></ruby>て、<ruby>写真<rt>しゃしん</rt></ruby>を たくさん <ruby>撮<rt>と</rt></ruby>りました。とても <ruby>楽<rt>たの</rt></ruby>しかったです。",
    translationId: "Kemarin karena cuacanya bagus, saya pergi ke kebun binatang bersama adik laki-laki. Kebun binatang memakan waktu 20 menit naik bus dari stasiun. Saya ingin melihat panda, tetapi karena orangnya sangat banyak, saya tidak bisa melihatnya. Namun, saya melihat gajah besar dan penguin lucu lalu mengambil banyak foto. Sangat menyenangkan.",
    vocabList: [
      "弟 (おとうと) = adik laki-laki",
      "動物園 (どうぶつえん) = kebun binatang",
      "見られませんでした = tidak bisa melihat (potensial negatif lampau)",
      "ぞう = gajah"
    ],
    questions: [
      {
        q: "<ruby>私<rt>わたし</rt></ruby>は どうして パンダを <ruby>見<rt>み</rt></ruby>られませんでしたか。",
        opts: ["人がとても多かったから", "雨が降っていたから", "動物園が休みだったから", "時間がなかったから"],
        ans: 0,
        evidence: "『<b>人が とても 多かったので</b> 見られませんでした』 (Karena orang sangat banyak, tidak bisa melihat).",
        whyWrong: {
          1: "Cuaca kemarin justru cerah (天気がよかった)!",
          2: "Kebun binatang buka — mereka berhasil melihat gajah dan penguin.",
          3: "Alasan di teks adalah karena terlalu ramai pengunjung, bukan kehabisan waktu."
        }
      },
      {
        q: "<ruby>動物園<rt>どうぶつえん</rt></ruby>で <ruby>見<rt>み</rt></ruby>た <ruby>動物<rt>どうぶつ</rt></ruby>は どれですか。",
        opts: ["ぞうとペンギン", "パンダとぞう", "パンダとペンギン", "犬と猫"],
        ans: 0,
        evidence: "『大きい <b>ぞう</b>と かわいい <b>ペンギン</b>を 見て…』 (Melihat gajah besar dan penguin lucu).",
        whyWrong: {
          1: "Panda TIDAK berhasil dilihat (見られませんでした)!",
          2: "Panda tidak jadi dilihat karena terlalu banyak orang.",
          3: "Anjing dan kucing tidak ada di cerita."
        }
      }
    ]
  },
  {
    id: "dk_n5_06",
    level: "N5",
    genre: "🛒 Brosur Diskon (スーパーのチラシ)",
    title: "Sale Akhir Pekan Super Fuji",
    passageHtml: "<b>ふじスーパー <ruby>週末<rt>しゅうまつ</rt></ruby>セール</b><br><br>・<ruby>土曜日<rt>どようび</rt></ruby>：<ruby>野菜<rt>やさい</rt></ruby>と <ruby>果物<rt>くだもの</rt></ruby>が <ruby>全部<rt>ぜんぶ</rt></ruby> 20%<ruby>引<rt>び</rt></ruby>き！<br>・<ruby>日曜日<rt>にちようび</rt></ruby>：<ruby>肉<rt>にく</rt></ruby>と <ruby>魚<rt>さかな</rt></ruby>が <ruby>半額<rt>はんがく</rt></ruby>（50%<ruby>引<rt>び</rt></ruby>き）！<br>※ <ruby>夜<rt>よる</rt></ruby> 7<ruby>時<rt>じ</rt></ruby>から お<ruby>弁当<rt>べんとう</rt></ruby>も 100<ruby>円<rt>えん</rt></ruby><ruby>引<rt>び</rt></ruby>きに なります。<br>※ マイバッグを <ruby>持<rt>も</rt></ruby>ってきた <ruby>人<rt>ひと</rt></ruby>は <ruby>袋<rt>ふくろ</rt></ruby><ruby>代<rt>だい</rt></ruby>（5<ruby>円<rt>えん</rt></ruby>）が <ruby>無料<rt>むりょう</rt></ruby>です。",
    translationId: "Sale Akhir Pekan Super Fuji\n• Sabtu: Sayuran dan buah-buahan semua diskon 20%!\n• Minggu: Daging dan ikan setengah harga (diskon 50%)!\n※ Mulai jam 7 malam, bento juga dapat potongan 100 yen.\n※ Orang yang membawa tas belanja sendiri gratis biaya kantong (5 yen).",
    vocabList: [
      "野菜 (やさい) = sayuran",
      "半額 (はんがく) = setengah harga (50% off)",
      "袋代 (ふくろだい) = biaya kantong plastik",
      "無料 (むりょう) = gratis"
    ],
    questions: [
      {
        q: "<ruby>魚<rt>さかな</rt></ruby>を 一番 <ruby>安<rt>やす</rt></ruby>く <ruby>買<rt>か</rt></ruby>いたいときは、いつ <ruby>行<rt>い</rt></ruby>けばいいですか。",
        opts: ["日曜日", "土曜日", "金曜日", "毎日夜7時"],
        ans: 0,
        evidence: "『<b>日曜日</b>：肉と <b>魚が 半額（50%引き）</b>！』 (Minggu: daging dan ikan diskon 50%).",
        whyWrong: {
          1: "Hari Sabtu yang diskon adalah sayur & buah (野菜と果物), bukan ikan!",
          2: "Hari Jumat tidak ada di daftar promo akhir pekan.",
          3: "Jam 7 malam yang diskon 100 yen adalah bento (お弁当), bukan ikan."
        }
      }
    ]
  },

  // ===================== LEVEL N4 / JFT-BASIC A2 (6 BACAAN) =====================
  {
    id: "dk_n4_01",
    level: "N4",
    genre: "🏭 Pengumuman Tempat Kerja (職場の連絡)",
    title: "Perubahan Jadwal Kerja & Kebersihan",
    passageHtml: "<b>スタッフの <ruby>皆<rt>みな</rt></ruby>さんへ</b><br><br><ruby>来週<rt>らいしゅう</rt></ruby>の <ruby>火曜日<rt>かようび</rt></ruby>（24<ruby>日<rt>にち</rt></ruby>）は <ruby>機械<rt>きかい</rt></ruby>の <ruby>点検<rt>てんけん</rt></ruby>が あるので、<ruby>仕事<rt>しごと</rt></ruby>の <ruby>始<rt>はじ</rt></ruby>まる <ruby>時間<rt>じかん</rt></ruby>が いつもより 1<ruby>時間<rt>じかん</rt></ruby> <ruby>遅<rt>おそ</rt></ruby>い <b><ruby>午前<rt>ごぜん</rt></ruby> 9<ruby>時<rt>じ</rt></ruby></b> に なります。<ruby>間違<rt>まちが</rt></ruby>えないように <ruby>気<rt>き</rt></ruby>をつけてください。また、<ruby>仕事<rt>しごと</rt></ruby>が <ruby>終<rt>お</rt></ruby>わったら、<ruby>使<rt>つか</rt></ruby>った <ruby>道具<rt>どうぐ</rt></ruby>を <ruby>洗<rt>あら</rt></ruby>って <ruby>元<rt>もと</rt></ruby>の <ruby>場所<rt>ばしょ</rt></ruby>に <ruby>戻<rt>もど</rt></ruby>しておいてください。<br><br><ruby>店長<rt>てんちょう</rt></ruby>・<ruby>佐藤<rt>さとう</rt></ruby>",
    translationId: "Untuk semua staf,\nHari Selasa minggu depan (tgl 24) ada pengecekan mesin, sehingga jam mulai kerja menjadi 1 jam lebih lambat dari biasanya yaitu JAM 9 PAGI. Harap berhati-hati agar tidak salah. Selain itu, setelah kerja selesai, tolong cuci alat yang dipakai dan kembalikan ke tempat semula terlebih dahulu.\nManajer Sato",
    vocabList: [
      "点検 (てんけん) = inspeksi / pengecekan mesin",
      "いつもより = dibanding biasanya",
      "間違えないように = supaya tidak salah",
      "戻しておいてください = tolong kembalikan dulu (persiapan 〜ておく)"
    ],
    questions: [
      {
        q: "いつもの <ruby>仕事<rt>しごと</rt></ruby>は <ruby>何時<rt>なんじ</rt></ruby>に <ruby>始<rt>はじ</rt></ruby>まりますか。",
        opts: ["午前8時", "午前9時", "午前10時", "午前7時"],
        ans: 0,
        evidence: "『<b>いつもより 1時間 遅い 午前9時</b> に なります』 -> Kalau jam 9 itu 1 jam lebih lambat dari biasanya, berarti jam biasanya = <b>午前8時 (Jam 8 pagi)</b>!",
        whyWrong: {
          1: "JEBAKAN KLASIK JFT A2! Jam 9 adalah jadwal KHUSUS hari Selasa (1 jam lebih lambat dari biasanya). Soal menanyakan jam BIASANYA (いつも) -> 9 - 1 = Jam 8!",
          2: "1 jam lebih LAMBAT bukan berarti biasanya jam 10 — jam 10 malah lebih lambat lagi.",
          3: "Selisihnya 1 jam (bukan 2 jam), jadi 9 - 1 = 8."
        }
      },
      {
        q: "<ruby>仕事<rt>しごと</rt></ruby>が <ruby>終<rt>お</rt></ruby>わったあとで、<ruby>何<rt>なに</rt></ruby>を しなければなりませんか。",
        opts: ["道具を洗って元の場所に戻す", "機械を点検する", "店長に電話する", "次の日の準備をしないで帰る"],
        ans: 0,
        evidence: "『仕事が終わったら、使った <b>道具を洗って 元の場所に戻しておいてください</b>』.",
        whyWrong: {
          1: "Pengecekan mesin (機械の点検) dilakukan hari Selasa pagi, bukan tugas staf sepulang kerja.",
          2: "Tidak ada instruksi menelepon manajer.",
          3: "Justru harus merapikan alat (戻しておく) sebelum pulang!"
        }
      }
    ]
  },
  {
    id: "dk_n4_02",
    level: "N4",
    genre: "🏢 Pengumuman Apartemen (マンションのお知らせ)",
    title: "Pengumuman Mati Air Sementara",
    passageHtml: "<b><ruby>断水<rt>だんすい</rt></ruby>（<ruby>水<rt>みず</rt></ruby>が <ruby>止<rt>と</rt></ruby>まること）の お知らせ</b><br><br><ruby>水道<rt>すいどう</rt></ruby>の <ruby>工事<rt>こうじ</rt></ruby>の ため、<b>12<ruby>月<rt>がつ</rt></ruby>28<ruby>日<rt>にち</rt></ruby>（<ruby>月<rt>げつ</rt></ruby>）<ruby>午後<rt>ごご</rt></ruby>1<ruby>時<rt>じ</rt></ruby>から 4<ruby>時<rt>じ</rt></ruby>まで</b>、マンション <ruby>全体<rt>ぜんたい</rt></ruby>の <ruby>水<rt>みず</rt></ruby>が <ruby>出<rt>で</rt></ruby>なくなります。その <ruby>間<rt>あいだ</rt></ruby>は トイレや お<ruby>風呂<rt>ふろ</rt></ruby>も <ruby>使<rt>つか</rt></ruby>えません。<ruby>必要<rt>ひつよう</rt></ruby>な <ruby>水<rt>みず</rt></ruby>は <ruby>前<rt>まえ</rt></ruby>の <ruby>日<rt>ひ</rt></ruby>までに <ruby>用意<rt>ようい</rt></ruby>しておいてください。<ruby>電気<rt>でんき</rt></ruby>と ガスは <ruby>普通<rt>ふつう</rt></ruby>に <ruby>使<rt>つか</rt></ruby>えます。",
    translationId: "Pengumuman Pemadaman Air (Dansui)\nKarena perbaikan pipa air, pada Senin 28 Desember jam 13:00–16:00 air di seluruh apartemen tidak akan keluar. Selama waktu itu toilet dan kamar mandi tidak bisa dipakai. Harap siapkan air yang diperlukan paling lambat sehari sebelumnya. Listrik dan gas bisa dipakai seperti biasa.",
    vocabList: [
      "断水 (だんすい) = mati air",
      "工事のため (こうじのため) = karena pekerjaan konstruksi/perbaikan",
      "出なくなります = menjadi tidak keluar",
      "用意しておいてください = tolong siapkan terlebih dahulu"
    ],
    questions: [
      {
        q: "12<ruby>月<rt>がつ</rt></ruby>28<ruby>日<rt>にち</rt></ruby>の <ruby>午後<rt>ごご</rt></ruby>2<ruby>時<rt>じ</rt></ruby>に <b><ruby>使<rt>つか</rt></ruby>えるもの</b>は どれですか。",
        opts: ["電気とガス", "トイレとお風呂", "水道の水", "全部使えない"],
        ans: 0,
        evidence: "『<b>電気と ガスは 普通に 使えます</b>』 (Listrik dan gas bisa digunakan seperti biasa).",
        whyWrong: {
          1: "Toilet dan kamar mandi TIDAK bisa dipakai antara jam 1–4 sore (トイレやお風呂も使えません)!",
          2: "Air keran mati dari jam 1 sampai jam 4 sore.",
          3: "Tidak semuanya mati — listrik dan gas tetap normal!"
        }
      },
      {
        q: "<ruby>必要<rt>ひつよう</rt></ruby>な <ruby>水<rt>みず</rt></ruby>は いつまでに <ruby>用意<rt>ようい</rt></ruby>したほうがいいですか。",
        opts: ["12月27日まで", "12月28日の午後4時まで", "12月29日まで", "用意しなくてもいい"],
        ans: 0,
        evidence: "『必要な水は <b>前の日までに</b> 用意しておいてください』 -> Sehari sebelum 28 Desember adalah <b>27 Desember</b>!",
        whyWrong: {
          1: "Jam 4 sore tgl 28 itu airnya sudah nyala lagi — harus disiapkan SEHARI SEBELUMNYA (前の日 = 27 Des)!",
          2: "Tgl 29 sudah lewat dari tanggal perbaikan (28 Des).",
          3: "Pengumuman meminta menyiapkan air terlebih dahulu."
        }
      }
    ]
  },
  {
    id: "dk_n4_03",
    level: "N4",
    genre: "📧 Email Kantor (仕事のメール)",
    title: "Perubahan Ruang Rapat & Fotokopi",
    passageHtml: "<ruby>山田<rt>やまだ</rt></ruby>さん<br><br>お<ruby>疲<rt>つか</rt></ruby>れ<ruby>様<rt>さま</rt></ruby>です。<ruby>明日<rt>あした</rt></ruby>の <ruby>会議<rt>かいぎ</rt></ruby>ですが、<ruby>参加<rt>さんか</rt></ruby>する <ruby>人<rt>ひと</rt></ruby>が <ruby>増<rt>ふ</rt></ruby>えたので、<ruby>場所<rt>ばしょ</rt></ruby>を 2<ruby>階<rt>かい</rt></ruby>の <ruby>会議室<rt>かいぎしつ</rt></ruby>A から <b>3<ruby>階<rt>かい</rt></ruby>の <ruby>大会議室<rt>だいかいぎしつ</rt></ruby></b> に <ruby>変更<rt>へんこう</rt></ruby>しました。<ruby>時間<rt>じかん</rt></ruby>は <ruby>変<rt>か</rt></ruby>わりません（<ruby>午後<rt>ごご</rt></ruby>2<ruby>時<rt>じ</rt></ruby>から）。それから、<ruby>資料<rt>しりょう</rt></ruby>を 15<ruby>部<rt>ぶ</rt></ruby> コピーしておいていただけませんか。<ruby>午前中<rt>ごぜんちゅう</rt></ruby>に お<ruby>願<rt>ねが</rt></ruby>いします。<br><br><ruby>鈴木<rt>すずき</rt></ruby>",
    translationId: "Pak Yamada,\nTerima kasih atas kerja kerasnya. Mengenai rapat besok, karena jumlah peserta bertambah, lokasinya diubah dari Ruang Rapat A Lantai 2 ke Ruang Rapat Besar Lantai 3. Waktunya tidak berubah (mulai jam 2 siang). Lalu, bisakah tolong fotokopikan materi sebanyak 15 rangkap terlebih dahulu? Tolong lakukan di pagi hari (sebelum siang) ya.\nSuzuki",
    vocabList: [
      "増えたので (ふえたので) = karena bertambah",
      "変更しました (へんこうしました) = mengubah",
      "変わりません (かわりません) = tidak berubah",
      "15部 (じゅうごぶ) = 15 rangkap/eksemplar"
    ],
    questions: [
      {
        q: "<ruby>明日<rt>あした</rt></ruby>の <ruby>会議<rt>かいぎ</rt></ruby>について <ruby>正<rt>ただ</rt></ruby>しいものは どれですか。",
        opts: ["午後2時から3階の大会議室で行う", "午後2時から2階の会議室Aで行う", "時間も場所も変わった", "参加する人が減ったので場所を変えた"],
        ans: 0,
        evidence: "『場所を <b>3階の大会議室に変更</b>しました。<b>時間は変わりません（午後2時から）</b>』.",
        whyWrong: {
          1: "Ruang A Lantai 2 adalah ruangan LAMA sebelum dipindah!",
          2: "Hanya TEMPAT yang berubah; waktunya TIDAK berubah (時間は変わりません)!",
          3: "Pesertanya BERTAMBAH (増えた), bukan berkurang (減った)!"
        }
      },
      {
        q: "<ruby>山田<rt>やまだ</rt></ruby>さんは <ruby>明日<rt>あした</rt></ruby>の <ruby>午前中<rt>ごぜんちゅう</rt></ruby>に <ruby>何<rt>なに</rt></ruby>を しますか。",
        opts: ["資料を15部コピーする", "3階の大会議室を掃除する", "会議に出る", "鈴木さんにメールする"],
        ans: 0,
        evidence: "『<b>資料を 15部 コピーしておいていただけませんか。午前中に お願いします</b>』.",
        whyWrong: {
          1: "Tidak ada permintaan membersihkan ruangan.",
          2: "Rapatnya dimulai jam 2 SIANG (午後2時), bukan pagi hari (午前中)!",
          3: "Tugas yang diminta di pagi hari adalah memfotokopi 15 rangkap materi."
        }
      }
    ]
  },
  {
    id: "dk_n4_04",
    level: "N4",
    genre: "♻️ Kehidupan di Jepang (日本での生活)",
    title: "Aturan Membuang Sampah di Jepang",
    passageHtml: "<ruby>日本<rt>にほん</rt></ruby>では ゴミを <ruby>正<rt>ただ</rt></ruby>しく <ruby>分<rt>わ</rt></ruby>けて <ruby>出<rt>だ</rt></ruby>さなければなりません。この <ruby>町<rt>まち</rt></ruby>では、<ruby>燃<rt>も</rt></ruby>えるゴミは <ruby>月曜日<rt>げつようび</rt></ruby>と <ruby>木曜日<rt>もくようび</rt></ruby>、ペットボトルや <ruby>缶<rt>かん</rt></ruby>は <ruby>水曜日<rt>すいようび</rt></ruby>に <ruby>出<rt>だ</rt></ruby>します。ゴミは <b><ruby>当日<rt>とうじつ</rt></ruby>の <ruby>朝<rt>あさ</rt></ruby> 8<ruby>時<rt>じ</rt></ruby>30<ruby>分<rt>ぷん</rt></ruby>まで</b>に <ruby>決<rt>き</rt></ruby>められた <ruby>場所<rt>ばしょ</rt></ruby>へ <ruby>出<rt>だ</rt></ruby>してください。<ruby>前<rt>まえ</rt></ruby>の <ruby>日<rt>ひ</rt></ruby>の <ruby>夜<rt>よる</rt></ruby>に <ruby>出<rt>だ</rt></ruby>してはいけません。",
    translationId: "Di Jepang, kita harus memilah dan membuang sampah dengan benar. Di kota ini, sampah yang bisa dibakar dibuang hari Senin dan Kamis, sedangkan botol PET dan kaleng hari Rabu. Tolong keluarkan sampah ke tempat yang ditentukan paling lambat jam 08:30 pagi pada HARI-H. Tidak boleh membuang pada malam hari sebelumnya.",
    vocabList: [
      "分けて (わけて) = memilah / memisahkan",
      "燃えるゴミ (もえるごみ) = sampah mudah terbakar",
      "当日 (とうじつ) = hari yang bersangkutan (hari-H)",
      "決められた場所 = tempat yang sudah ditentukan"
    ],
    questions: [
      {
        q: "ペットボトルの ゴミは いつ <ruby>出<rt>だ</rt></ruby>せばいいですか。",
        opts: ["水曜日の朝8時30分まで", "火曜日の夜", "月曜日と木曜日の朝", "いつでもいい"],
        ans: 0,
        evidence: "『ペットボトルや缶は <b>水曜日</b>に出します。ゴミは <b>当日の朝8時30分まで</b>に…』.",
        whyWrong: {
          1: "JEBAKAN BUDAYA JEPANG! Kalimat terakhir tegas melarang: dilarang membuang malam sebelumnya (前の日の夜に出してはいけません)!",
          2: "Senin & Kamis adalah jadwal sampah bakar (燃えるゴミ), bukan botol PET!",
          3: "Di Jepang sampah wajib dibuang sesuai hari & jamnya."
        }
      }
    ]
  },
  {
    id: "dk_n4_05",
    level: "N4",
    genre: "✉️ Surat Kabar (手紙)",
    title: "Kabar Pindah Kota dari Rekan Kerja",
    passageHtml: "ヘルさんへ<br><br>お<ruby>元気<rt>げんき</rt></ruby>ですか。<ruby>先月<rt>せんげつ</rt></ruby> <ruby>大阪<rt>おおさか</rt></ruby>へ <ruby>引<rt>ひ</rt></ruby>っ<ruby>越<rt>こ</rt></ruby>してから、もう 1か月が たつんですね。<ruby>新<rt>あたら</rt></ruby>しい <ruby>職場<rt>しょくば</rt></ruby>は <ruby>少<rt>すこ</rt></ruby>し <ruby>忙<rt>いそが</rt></ruby>しいですが、<ruby>同僚<rt>どうりょう</rt></ruby>が みんな <ruby>親切<rt>しんせつ</rt></ruby>に <ruby>仕事<rt>しごと</rt></ruby>を <ruby>教<rt>おし</rt></ruby>えてくれるので、<ruby>毎日<rt>まいにち</rt></ruby> <ruby>楽<rt>たの</rt></ruby>しく <ruby>働<rt>はたら</rt></ruby>いています。<ruby>大阪<rt>おおさか</rt></ruby>は たこ<ruby>焼<rt>や</rt></ruby>きが とても おいしいですよ。<ruby>今度<rt>こんど</rt></ruby>の <ruby>連休<rt>れんきゅう</rt></ruby>に ぜひ <ruby>遊<rt>あそ</rt></ruby>びに <ruby>来<rt>き</rt></ruby>てくださいね。<br><br>リーより",
    translationId: "Untuk Heru,\nApa kabar? Sejak pindah ke Osaka bulan lalu, sudah lewat 1 bulan ya. Tempat kerja baru agak sibuk, tetapi karena rekan-rekan kerja semuanya dengan ramah mengajari saya pekerjaan, saya bekerja dengan senang setiap hari. Di Osaka takoyaki sangat enak lho. Pada libur panjang nanti, silakan mampir main ya!\nDari Lee",
    vocabList: [
      "引っ越す (ひっこす) = pindah rumah",
      "職場 (しょくば) = tempat kerja",
      "同僚 (どうりょう) = rekan kerja",
      "連休 (れんきゅう) = libur panjang beruntun"
    ],
    questions: [
      {
        q: "リーさんは <ruby>新<rt>あたら</rt></ruby>しい <ruby>職場<rt>しょくば</rt></ruby>に ついて どう <ruby>思<rt>おも</rt></ruby>っていますか。",
        opts: ["少し忙しいが、同僚が親切で楽しい", "とても暇でつまらない", "同僚が厳しくて大変だ", "大阪の食べ物が口に合わない"],
        ans: 0,
        evidence: "『新しい職場は <b>少し忙しいですが、同僚がみんな親切に教えてくれるので、毎日楽しく働いています</b>』.",
        whyWrong: {
          1: "Bukan sepi/bosan — justru agak sibuk tapi menyenangkan!",
          2: "Rekan kerjanya bukan galak, melainkan ramah (親切).",
          3: "Lee justru memuji takoyaki Osaka sangat enak!"
        }
      }
    ]
  },
  {
    id: "dk_n4_06",
    level: "N4",
    genre: "🚌 Panduan Layanan (利用案内)",
    title: "Shuttle Bus Gratis ke Pusat Perbelanjaan",
    passageHtml: "<b><ruby>無料<rt>むりょう</rt></ruby>シャトルバスの ご<ruby>案内<rt>あんない</rt></ruby></b><br><br><ruby>北駅<rt>きたえき</rt></ruby>の <ruby>東口<rt>ひがしぐち</rt></ruby>から イオンモールまで、<ruby>毎日<rt>まいにち</rt></ruby> 30<ruby>分<rt>ぷん</rt></ruby>ごとに <ruby>無料<rt>むりょう</rt></ruby>バスが <ruby>出<rt>で</rt></ruby>ています。<ruby>始発<rt>しはつ</rt></ruby>は <ruby>午前<rt>ごぜん</rt></ruby> 9<ruby>時<rt>じ</rt></ruby>30<ruby>分<rt>ぷん</rt></ruby>、<ruby>最終<rt>さいしゅう</rt></ruby>は <ruby>午後<rt>ごご</rt></ruby> 9<ruby>時<rt>じ</rt></ruby>です。<ruby>予約<rt>よやく</rt></ruby>は いりませんが、<ruby>席<rt>せき</rt></ruby>が いっぱいに なったら、<ruby>次<rt>つぎ</rt></ruby>の バスを お<ruby>待<rt>ま</rt></ruby>ちください。<ruby>大<rt>おお</rt></ruby>きい スーツケースは <ruby>乗<rt>の</rt></ruby>せられないことが あります。",
    translationId: "Panduan Shuttle Bus Gratis\nDari Pintu Timur Stasiun Kita ke AEON Mall, setiap hari ada bus gratis setiap 30 menit. Keberangkatan pertama jam 09:30 pagi, terakhir jam 21:00 malam. Tidak perlu reservasi, tetapi jika kursi sudah penuh harap menunggu bus berikutnya. Koper besar terkadang tidak dapat dinaikkan.",
    vocabList: [
      "30分ごと = setiap 30 menit",
      "始発 (しはつ) = keberangkatan pertama",
      "最終 (さいしゅう) = keberangkatan terakhir",
      "予約はいりません = tidak perlu reservasi"
    ],
    questions: [
      {
        q: "この バスに ついて <ruby>正<rt>ただ</rt></ruby>しいものは どれですか。",
        opts: ["予約なしで乗れるが、満席なら次のバスを待つ", "事前に電話で予約しなければならない", "料金は200円かかる", "午後10時にもバスがある"],
        ans: 0,
        evidence: "『<b>予約はいりませんが、席がいっぱいになったら、次のバスをお待ちください</b>』.",
        whyWrong: {
          1: "Teks jelas menyebut 「予約はいりません」 (TIDAK perlu reservasi)!",
          2: "Judulnya adalah 無料シャトルバス (GRATIS / 0 yen)!",
          3: "Bus terakhir (最終) adalah jam 9 malam (午後9時), jadi jam 10 malam sudah tidak ada!"
        }
      }
    ]
  }
];

// =============================================================================
// STATE & STORAGE FOR DOKKAI HARIAN
// =============================================================================
const DOKKAI_STORE_KEY = 'sensei_dokkai_harian_v1';

window.dokkaiDailyState = {
  activeTab: 'daily',    // 'daily' | 'catalog' | 'wrong_drill'
  levelFilter: 'ALL',    // 'ALL' | 'N5' | 'N4'
  showFurigana: true,
  revealedTrans: {},     // { passageId: bool }
  answers: {},           // { "passageId::qIdx": optIdx }
  expandedId: null
};

function getDokkaiTodayWib() {
  const now = new Date(Date.now() + 7 * 3600 * 1000);
  return now.toISOString().slice(0, 10);
}

function loadDokkaiStore() {
  const today = getDokkaiTodayWib();
  const fallback = { streak: 0, lastCompletedDate: '', todayDate: today, answeredKeys: [], wrongItems: [] };
  try {
    const raw = localStorage.getItem(DOKKAI_STORE_KEY);
    if (!raw) return fallback;
    const d = JSON.parse(raw);
    if (d.todayDate !== today) { d.todayDate = today; d.answeredKeys = []; }
    if (!Array.isArray(d.wrongItems)) d.wrongItems = [];
    if (!Array.isArray(d.answeredKeys)) d.answeredKeys = [];
    return Object.assign(fallback, d);
  } catch (e) { return fallback; }
}

function saveDokkaiStore(d) {
  try { localStorage.setItem(DOKKAI_STORE_KEY, JSON.stringify(d)); } catch (e) {}
}

function getTodayDokkaiPassages() {
  const all = window.DOKKAI_DAILY_PASSAGES || [];
  const n5 = all.filter(p => p.level === 'N5');
  const n4 = all.filter(p => p.level === 'N4');
  const dayNum = Math.floor((Date.now() + 7 * 3600 * 1000) / 86400000);
  return [n5[dayNum % n5.length], n4[dayNum % n4.length]].filter(Boolean);
}

window.initDokkaiHarian = function(tabOverride) {
  if (tabOverride) window.dokkaiDailyState.activeTab = tabOverride;
  window.renderDokkaiHarianUI();
};

window.switchDokkaiTab = function(tab) {
  window.dokkaiDailyState.activeTab = tab;
  window.renderDokkaiHarianUI();
};

window.setDokkaiLevelFilter = function(lvl) {
  window.dokkaiDailyState.levelFilter = lvl;
  window.renderDokkaiHarianUI();
};

window.toggleDokkaiFurigana = function() {
  window.dokkaiDailyState.showFurigana = !window.dokkaiDailyState.showFurigana;
  window.renderDokkaiHarianUI();
};

window.toggleDokkaiTranslation = function(pid) {
  window.dokkaiDailyState.revealedTrans[pid] = !window.dokkaiDailyState.revealedTrans[pid];
  const sy = window.scrollY;
  window.renderDokkaiHarianUI();
  window.scrollTo(0, sy);
};

window.toggleDokkaiCatalogPassage = function(pid) {
  window.dokkaiDailyState.expandedId = (window.dokkaiDailyState.expandedId === pid) ? null : pid;
  window.renderDokkaiHarianUI();
};

window.answerDokkaiQ = function(passageId, qIdx, optIdx) {
  const key = `${passageId}::${qIdx}`;
  if (window.dokkaiDailyState.answers[key] !== undefined) return;
  window.dokkaiDailyState.answers[key] = optIdx;

  const passage = (window.DOKKAI_DAILY_PASSAGES || []).find(p => p.id === passageId);
  if (!passage || !passage.questions[qIdx]) return;
  const q = passage.questions[qIdx];
  const isCorrect = optIdx === q.ans;

  const store = loadDokkaiStore();
  if (!store.answeredKeys.includes(key)) store.answeredKeys.push(key);
  if (!isCorrect) {
    if (!store.wrongItems.some(w => w.key === key)) {
      store.wrongItems.push({ key, passageId, qIdx });
    }
  } else {
    store.wrongItems = store.wrongItems.filter(w => w.key !== key);
  }

  // Check if today's daily mission questions are all answered
  const todayPassages = getTodayDokkaiPassages();
  const todayKeys = [];
  todayPassages.forEach(p => p.questions.forEach((_, i) => todayKeys.push(`${p.id}::${i}`)));
  const allTodayDone = todayKeys.length > 0 && todayKeys.every(k => store.answeredKeys.includes(k));
  const today = getDokkaiTodayWib();
  if (allTodayDone && store.lastCompletedDate !== today) {
    const yest = new Date(Date.now() + 7 * 3600 * 1000 - 86400000).toISOString().slice(0, 10);
    store.streak = (store.lastCompletedDate === yest) ? (store.streak + 1) : 1;
    store.lastCompletedDate = today;
  }
  saveDokkaiStore(store);

  const sy = window.scrollY;
  window.renderDokkaiHarianUI();
  window.scrollTo(0, sy);
};

function renderDokkaiPassageCard(p) {
  const st = window.dokkaiDailyState;
  const isN4 = p.level === 'N4';
  const passageText = st.showFurigana ? p.passageHtml : p.passageHtml.replace(/<rt>.*?<\/rt>/g, '');
  const plainPassage = p.passageHtml.replace(/<rt>.*?<\/rt>/g, '').replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim();
  const transVisible = !!st.revealedTrans[p.id];
  const letters = ['A', 'B', 'C', 'D'];

  const questionsHtml = (p.questions || []).map((q, qi) => {
    const key = `${p.id}::${qi}`;
    const choice = st.answers[key];
    const isAnswered = choice !== undefined;
    const isCorrect = isAnswered && choice === q.ans;
    const qText = st.showFurigana ? q.q : q.q.replace(/<rt>.*?<\/rt>/g, '');

    const optsHtml = q.opts.map((o, oi) => {
      let cls = 'border-slate-800 hover:border-cyan-500/60 hover:bg-slate-800/60 bg-slate-900/70 text-slate-200 cursor-pointer';
      let badge = 'bg-slate-800 text-slate-400';
      if (isAnswered) {
        cls = 'border-slate-800 bg-slate-900/40 text-slate-500 cursor-default';
        if (oi === q.ans) {
          cls = 'border-emerald-500 bg-emerald-950/50 text-emerald-200 font-bold ring-1 ring-emerald-500/50';
          badge = 'bg-emerald-500 text-slate-950 font-black';
        } else if (oi === choice) {
          cls = 'border-red-500 bg-red-950/50 text-red-300 line-through';
          badge = 'bg-red-500 text-white font-black';
        }
      }
      return `
        <button ${isAnswered ? 'disabled' : ''} onclick="window.answerDokkaiQ('${p.id}', ${qi}, ${oi})" class="flex items-center gap-3 p-3 rounded-xl border ${cls} text-left transition-all">
          <span class="w-6 h-6 rounded-lg ${badge} flex items-center justify-center text-xs shrink-0">${letters[oi]}</span>
          <span class="text-sm nihongo font-semibold">${o}</span>
        </button>`;
    }).join('');

    let fbHtml = '';
    if (isAnswered) {
      if (isCorrect) {
        fbHtml = `
          <div class="mt-2.5 p-3 rounded-xl bg-emerald-950/40 border border-emerald-500/40 text-xs text-emerald-200 space-y-1">
            <div>✅ <b>Tepat!</b> Jawaban: <b class="nihongo text-white">${q.opts[q.ans]}</b></div>
            <div class="text-slate-300">🔎 <b>Bukti di Teks:</b> ${q.evidence}</div>
          </div>`;
      } else {
        const why = (q.whyWrong && q.whyWrong[choice]) ? q.whyWrong[choice] : `Opsi 「${q.opts[choice]}」 tidak sesuai dengan isi bacaan di atas.`;
        fbHtml = `
          <div class="mt-2.5 p-4 rounded-xl bg-red-950/45 border-2 border-red-500/50 text-xs space-y-2">
            <div class="font-black text-red-300 text-sm">🚨 Koreksi &amp; Pembuktian Teks Sensei</div>
            <div class="p-2.5 rounded-lg bg-slate-950/85 border border-red-500/35 text-red-200">
              ❌ <b>Kenapa pilihanmu (${q.opts[choice]}) salah?</b> ${why}
            </div>
            <div class="p-2.5 rounded-lg bg-emerald-950/55 border border-emerald-500/40 text-emerald-200 space-y-1">
              <div>✅ <b>Jawaban Benar:</b> <span class="nihongo font-black text-white">${q.opts[q.ans]}</span></div>
              <div>🔎 <b>Bukti Kalimat Kunci di Teks:</b> ${q.evidence}</div>
            </div>
          </div>`;
      }
    }

    return `
      <div class="p-4 rounded-2xl bg-slate-950/75 border ${!isAnswered ? 'border-slate-800' : (isCorrect ? 'border-emerald-500/50' : 'border-red-500/50')} space-y-3">
        <div class="flex items-center justify-between gap-2">
          <span class="text-xs font-black text-cyan-300">❓ Pertanyaan ${qi + 1}</span>
          ${isAnswered ? (isCorrect ? '<span class="text-xs font-bold text-emerald-400">✓ Benar</span>' : '<span class="text-xs font-bold text-red-400">✗ Salah • Lihat Bukti Teks</span>') : '<span class="text-[11px] text-slate-400">⚡ Cek Otomatis</span>'}
        </div>
        <div class="text-base md:text-lg font-bold text-white nihongo">${qText}</div>
        <div class="grid grid-cols-1 sm:grid-cols-2 gap-2">${optsHtml}</div>
        ${fbHtml}
      </div>`;
  }).join('');

  return `
    <div class="bg-slate-900/95 border ${isN4 ? 'border-sky-500/40' : 'border-emerald-500/40'} rounded-2xl p-5 md:p-6 shadow-2xl space-y-4">
      <div class="flex flex-wrap items-center justify-between gap-2 border-b border-slate-800 pb-3">
        <div class="flex flex-wrap items-center gap-2">
          <span class="px-2.5 py-0.5 rounded-lg text-xs font-black ${isN4 ? 'bg-sky-500/20 text-sky-300 border border-sky-500/40' : 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/40'}">${p.level}</span>
          <span class="text-xs font-bold text-amber-300">${p.genre}</span>
          <h3 class="text-lg font-black text-white">${p.title}</h3>
        </div>
        <div class="flex items-center gap-2">
          <button onclick="playNativeSpeech && playNativeSpeech('${encodeURIComponent(plainPassage)}')" class="px-3 py-1.5 rounded-xl bg-sky-600/40 hover:bg-sky-600 text-sky-200 hover:text-white text-xs font-bold">🔊 Dengarkan Teks</button>
          <button onclick="window.toggleDokkaiTranslation('${p.id}')" class="px-3 py-1.5 rounded-xl bg-slate-800 hover:bg-slate-700 border border-slate-700 text-amber-300 text-xs font-bold">${transVisible ? '🙈 Tutup Terjemahan' : '📖 Terjemahan & Kosakata'}</button>
        </div>
      </div>

      <!-- Japanese Reading Passage Box -->
      <div class="p-5 rounded-2xl bg-slate-950 border border-slate-800 text-base md:text-lg text-slate-100 nihongo leading-loose shadow-inner">
        ${passageText}
      </div>

      ${transVisible ? `
        <div class="p-4 rounded-xl bg-amber-950/25 border border-amber-500/30 text-xs space-y-2">
          <div class="font-black text-amber-300">🇮🇩 Terjemahan Bahasa Indonesia:</div>
          <div class="text-slate-200 whitespace-pre-line leading-relaxed">${p.translationId}</div>
          <div class="pt-2 border-t border-amber-500/20 flex flex-wrap gap-1.5">
            <span class="font-bold text-amber-300 mr-1">🔑 Kosakata Kunci:</span>
            ${(p.vocabList || []).map(v => `<span class="px-2 py-0.5 rounded bg-slate-900 border border-slate-700 text-slate-200 nihongo">${v}</span>`).join('')}
          </div>
        </div>` : ''}

      <div class="space-y-3 pt-1">
        ${questionsHtml}
      </div>
    </div>`;
}

window.renderDokkaiHarianUI = function() {
  const container = document.getElementById('dokkaiHarianContainer');
  if (!container) return;

  const st = window.dokkaiDailyState;
  const store = loadDokkaiStore();
  const todayStr = getDokkaiTodayWib();
  const todayPassages = getTodayDokkaiPassages();
  const allPassages = window.DOKKAI_DAILY_PASSAGES || [];
  const wrongCount = (store.wrongItems || []).length;

  let bodyHtml = '';
  if (st.activeTab === 'daily') {
    bodyHtml = `
      <div class="space-y-5">
        <div class="text-sm font-black text-cyan-300">📅 Misi Bacaan Hari Ini (${todayStr}): 1 Bacaan N5 + 1 Bacaan N4</div>
        ${todayPassages.map(p => renderDokkaiPassageCard(p)).join('')}
      </div>`;
  } else if (st.activeTab === 'catalog') {
    const filtered = st.levelFilter === 'ALL' ? allPassages : allPassages.filter(p => p.level === st.levelFilter);
    bodyHtml = `
      <div class="space-y-4">
        <div class="flex flex-wrap items-center gap-2">
          <button onclick="window.setDokkaiLevelFilter('ALL')" class="px-3 py-1.5 rounded-xl text-xs font-bold ${st.levelFilter === 'ALL' ? 'bg-cyan-500 text-slate-950' : 'bg-slate-800 text-slate-300 border border-slate-700'}">🌟 Semua (${allPassages.length})</button>
          <button onclick="window.setDokkaiLevelFilter('N5')" class="px-3 py-1.5 rounded-xl text-xs font-bold ${st.levelFilter === 'N5' ? 'bg-emerald-500 text-slate-950' : 'bg-slate-800 text-slate-300 border border-slate-700'}">📗 N5 (6 Bacaan)</button>
          <button onclick="window.setDokkaiLevelFilter('N4')" class="px-3 py-1.5 rounded-xl text-xs font-bold ${st.levelFilter === 'N4' ? 'bg-sky-500 text-slate-950' : 'bg-slate-800 text-slate-300 border border-slate-700'}">📘 N4 / JFT A2 (6 Bacaan)</button>
        </div>
        <div class="space-y-3">
          ${filtered.map(p => {
            if (st.expandedId === p.id) {
              return `<div class="space-y-2">
                <div class="flex justify-end"><button onclick="window.toggleDokkaiCatalogPassage('${p.id}')" class="text-xs px-2.5 py-1 rounded bg-slate-800 border border-slate-700 text-slate-300">▲ Tutup Bacaan</button></div>
                ${renderDokkaiPassageCard(p)}
              </div>`;
            }
            return `
              <button onclick="window.toggleDokkaiCatalogPassage('${p.id}')" class="w-full text-left p-4 rounded-2xl bg-slate-900/95 hover:bg-slate-800/80 border border-slate-800 hover:border-cyan-500/50 transition-all flex items-center justify-between gap-3">
                <div class="flex items-center gap-3">
                  <span class="px-2 py-0.5 rounded text-xs font-black ${p.level === 'N4' ? 'bg-sky-500/20 text-sky-300' : 'bg-emerald-500/20 text-emerald-300'}">${p.level}</span>
                  <div>
                    <div class="font-black text-white text-sm md:text-base">${p.title}</div>
                    <div class="text-xs text-slate-400">${p.genre} • ${p.questions.length} Pertanyaan</div>
                  </div>
                </div>
                <span class="text-xs text-cyan-400 font-bold shrink-0">Buka ▼</span>
              </button>`;
          }).join('')}
        </div>
      </div>`;
  } else if (st.activeTab === 'wrong_drill') {
    const wrongPids = Array.from(new Set((store.wrongItems || []).map(w => w.passageId)));
    const wrongPassages = allPassages.filter(p => wrongPids.includes(p.id));
    if (!wrongPassages.length) {
      bodyHtml = `
        <div class="p-10 text-center bg-slate-900/95 border border-emerald-500/30 rounded-2xl space-y-3">
          <div class="text-5xl">🎉</div>
          <div class="text-lg font-black text-emerald-300">Mantap! Tidak ada tunggakan soal Dokkai yang salah!</div>
          <button onclick="window.switchDokkaiTab('daily')" class="px-4 py-2 rounded-xl bg-cyan-600 text-white font-bold text-xs">📅 Kerjakan Dokkai Hari Ini</button>
        </div>`;
    } else {
      // Clear local session answer on wrong items so user can retry them cleanly
      bodyHtml = `
        <div class="space-y-4">
          <div class="p-3.5 rounded-xl bg-red-950/35 border border-red-500/40 text-xs text-red-200 flex items-center justify-between gap-2">
            <span>🔥 <b>Drill Bacaan Salah:</b> Baca lagi teksnya pelan-pelan dan temukan kalimat buktinya!</span>
            <button onclick="window.dokkaiDailyState.answers={}; window.renderDokkaiHarianUI();" class="px-3 py-1 rounded-lg bg-red-600 text-white font-bold text-[11px] shrink-0">🔄 Reset Jawaban</button>
          </div>
          ${wrongPassages.map(p => renderDokkaiPassageCard(p)).join('')}
        </div>`;
    }
  }

  container.innerHTML = `
    <div class="bg-slate-900/95 border border-slate-800 rounded-2xl overflow-hidden shadow-2xl">
      <div class="h-3.5 bg-gradient-to-r from-cyan-500 via-sky-500 to-indigo-500"></div>
      <div class="p-6 md:p-7 space-y-5">
        <div class="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div>
            <div class="flex flex-wrap items-center gap-2 mb-1">
              <span class="px-2.5 py-0.5 rounded-full text-[11px] font-black bg-cyan-500/20 text-cyan-300 border border-cyan-500/40">📰 DOKKAI HARIAN (PEMAHAMAN BACAAN N5 &amp; N4)</span>
              <span class="px-2.5 py-0.5 rounded-full text-[11px] font-black bg-amber-500/20 text-amber-300 border border-amber-500/40">🔥 Streak Dokkai: ${store.streak} Hari</span>
            </div>
            <h1 class="text-2xl md:text-3xl font-black text-white tracking-tight">📰 Dokkai Harian &amp; Pembuktian Teks</h1>
            <p class="text-xs md:text-sm text-slate-400 mt-1">Latihan membaca memo, pengumuman klinik, email kantor, jadwal kerja, &amp; aturan Jepang (N5 &amp; N4/JFT A2) lengkap dengan bukti kalimat kunci kalau salah!</p>
          </div>
          <div class="flex flex-wrap items-center gap-2 shrink-0">
            <button onclick="window.toggleDokkaiFurigana()" class="px-3.5 py-2 rounded-xl border text-xs font-bold ${st.showFurigana ? 'bg-amber-500/20 border-amber-500/40 text-amber-300' : 'bg-slate-800 border-slate-700 text-slate-400'}">${st.showFurigana ? '👁️ Furigana: ON' : '🙈 Furigana: OFF'}</button>
          </div>
        </div>

        <div class="flex flex-wrap items-center gap-2 pt-2 border-t border-slate-800">
          <button onclick="window.switchDokkaiTab('daily')" class="px-4 py-2 rounded-xl text-xs font-black ${st.activeTab === 'daily' ? 'bg-cyan-500 text-slate-950 shadow' : 'bg-slate-800 text-slate-300 border border-slate-700'}">📅 Misi Bacaan Hari Ini (2 Teks)</button>
          <button onclick="window.switchDokkaiTab('catalog')" class="px-4 py-2 rounded-xl text-xs font-black ${st.activeTab === 'catalog' ? 'bg-sky-500 text-slate-950 shadow' : 'bg-slate-800 text-slate-300 border border-slate-700'}">📚 Semua 12 Bacaan N5 &amp; N4</button>
          <button onclick="window.switchDokkaiTab('wrong_drill')" class="px-4 py-2 rounded-xl text-xs font-black ${st.activeTab === 'wrong_drill' ? 'bg-red-600 text-white shadow' : 'bg-slate-800 text-red-300 border border-red-500/40'}">🔥 Drill Bacaan Salah (${wrongCount})</button>
        </div>
      </div>
    </div>

    ${bodyHtml}
  `;
};
