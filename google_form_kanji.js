/**
 * SENSEI TEST PEMAHAMAN KANJI (N5 & N4) - STANDAR RESMI NAT-TEST & JLPT
 *
 * Sesuai format ujian resmi:
 * 1. 🈴 漢字の読み方 (Yomi): Diberi kata Kanji dalam kalimat -> Tebak Hiragana dengan jebakan bunyi panjang/pendek & tenten!
 * 2. ✍️ 表記 (Hyouki): Diberi kata Hiragana dalam kalimat -> Tebak Kanji dengan jebakan kanji mirip bentuk visual (lookalike)!
 *
 * Fitur:
 * - Bank Soal Lengkap: N5 (5Q: Bab 1-25) & N4 (4Q: Bab 26-50)
 * - Filter Level: Semua (N5 + N4), Khusus N5, Khusus N4
 * - Filter Tipe: Campuran (Yomi + Hyouki), Khusus Yomi, Khusus Hyouki
 * - Preset Soal: 10 Soal (Sprint), 15 Soal (Standar), 35 Soal (Simulasi Penuh Moji), Semua Soal
 * - Tombol 🎲 Acak Soal Baru (Fresh Set): Mengocok ulang soal & mengacak urutan opsi A, B, C, D
 * - Auto-Correct Instan & Bedah Jebakan Komprehensif (Arti, On/Kun, Analisis Jebakan)
 * - Review Mode: 🔥 Drill Soal Salah Saja
 */

window.KANJI_MC_QUESTIONS = [
  {
    "id": "n5_yomi_1",
    "level": "N5",
    "type": "yomi",
    "kanji": "食",
    "sentence": "毎朝 パンを 【食べます】。",
    "target": "【食べます】",
    "prompt": "Kata 【食べます】 dibaca apa dalam hiragana?",
    "opts": [
      "たべます",
      "のみます",
      "いきます",
      "かえります"
    ],
    "ans": 0,
    "meaning": "Makan (Setiap pagi makan roti).",
    "onyomi": "ショク",
    "kunyomi": "た・べる, く・う",
    "trap_info": "のみます = 飲みます (minum), いきます = 行きます (pergi), かえります = 帰ります (pulang)."
  },
  {
    "id": "n5_yomi_2",
    "level": "N5",
    "type": "yomi",
    "kanji": "飲",
    "sentence": "冷たい ジュースを 【飲みます】。",
    "target": "【飲みます】",
    "prompt": "Kata 【飲みます】 dibaca apa dalam hiragana?",
    "opts": [
      "のみます",
      "たべます",
      "すみます",
      "やすみます"
    ],
    "ans": 0,
    "meaning": "Minum (Minum jus dingin).",
    "onyomi": "イン",
    "kunyomi": "の・む",
    "trap_info": "たべます = 食べます (makan), すみます = 住みます (tinggal), やすみます = 休みます (istirahat)."
  },
  {
    "id": "n5_yomi_3",
    "level": "N5",
    "type": "yomi",
    "kanji": "行",
    "sentence": "明日 新幹線で 東京へ 【行きます】。",
    "target": "【行きます】",
    "prompt": "Kata 【行きます】 dibaca apa dalam hiragana?",
    "opts": [
      "いきます",
      "きます",
      "かえります",
      "みます"
    ],
    "ans": 0,
    "meaning": "Pergi (Besok pergi ke Tokyo naik Shinkansen).",
    "onyomi": "コウ, ギョウ",
    "kunyomi": "い・く, ゆ・く, おこな・う",
    "trap_info": "きます = 来ます (datang), かえります = 帰ります (pulang), みます = 見ます (melihat)."
  },
  {
    "id": "n5_yomi_4",
    "level": "N5",
    "type": "yomi",
    "kanji": "来",
    "sentence": "日曜日、友達が うちへ 【来ます】。",
    "target": "【来ます】",
    "prompt": "Kata 【来ます】 dibaca apa dalam hiragana?",
    "opts": [
      "きます",
      "いきます",
      "できます",
      "おきます"
    ],
    "ans": 0,
    "meaning": "Datang (Hari Minggu teman datang ke rumah saya).",
    "onyomi": "ライ",
    "kunyomi": "く・る, き・たる",
    "trap_info": "Kanji 来 pada 来ます dibaca 'き・ます' (kata kerja golongan 3 / Kuru). Jebakan: いきます (pergi), できます (bisa), おきます (bangun)."
  },
  {
    "id": "n5_yomi_5",
    "level": "N5",
    "type": "yomi",
    "kanji": "帰",
    "sentence": "午後６時に うちへ 【帰ります】。",
    "target": "【帰ります】",
    "prompt": "Kata 【帰ります】 dibaca apa dalam hiragana?",
    "opts": [
      "かえります",
      "いきます",
      "とまります",
      "はしります"
    ],
    "ans": 0,
    "meaning": "Pulang (Pulang ke rumah pada pukul 6 sore).",
    "onyomi": "キ",
    "kunyomi": "かえ・る, かえ・す",
    "trap_info": "いきます = 行きます (pergi), とまります = 止まります/泊まります (berhenti/menginap), はしります = 走ります (berlari)."
  },
  {
    "id": "n5_yomi_6",
    "level": "N5",
    "type": "yomi",
    "kanji": "見",
    "sentence": "きのう 映画を 【見ました】。",
    "target": "【見ました】",
    "prompt": "Kata 【見ました】 dibaca apa dalam hiragana?",
    "opts": [
      "みました",
      "ききました",
      "よみました",
      "かきました"
    ],
    "ans": 0,
    "meaning": "Melihat / Menonton (Kemarin menonton film).",
    "onyomi": "ケン",
    "kunyomi": "み・る, み・える, み・せる",
    "trap_info": "ききました = 聞きました (mendengar), よみました = 読みました (membaca), かきました = 書きました (menulis)."
  },
  {
    "id": "n5_yomi_7",
    "level": "N5",
    "type": "yomi",
    "kanji": "聞",
    "sentence": "毎朝 ラジオを 【聞きます】。",
    "target": "【聞きます】",
    "prompt": "Kata 【聞きます】 dibaca apa dalam hiragana?",
    "opts": [
      "ききます",
      "みます",
      "はなします",
      "かきます"
    ],
    "ans": 0,
    "meaning": "Mendengarkan (Setiap pagi mendengarkan radio).",
    "onyomi": "ブン, モン",
    "kunyomi": "き・く, き・こえる",
    "trap_info": "みます = 見ます (melihat), はなします = 話します (berbicara), かきます = 書きます (menulis)."
  },
  {
    "id": "n5_yomi_8",
    "level": "N5",
    "type": "yomi",
    "kanji": "読",
    "sentence": "図書館で 本を 【読みます】。",
    "target": "【読みます】",
    "prompt": "Kata 【読みます】 dibaca apa dalam hiragana?",
    "opts": [
      "よみます",
      "かきます",
      "のみます",
      "やすみます"
    ],
    "ans": 0,
    "meaning": "Membaca (Membaca buku di perpustakaan).",
    "onyomi": "ドク, トク",
    "kunyomi": "よ・む",
    "trap_info": "かきます = 書きます (menulis), のみます = 飲みます (minum), やすみます = 休みます (istirahat)."
  },
  {
    "id": "n5_yomi_9",
    "level": "N5",
    "type": "yomi",
    "kanji": "書",
    "sentence": "手紙を 【書きました】。",
    "target": "【書きました】",
    "prompt": "Kata 【書きました】 dibaca apa dalam hiragana?",
    "opts": [
      "かきました",
      "よみました",
      "ききました",
      "あるきました"
    ],
    "ans": 0,
    "meaning": "Menulis (Telah menulis surat).",
    "onyomi": "ショ",
    "kunyomi": "か・く",
    "trap_info": "よみました = 読みました (membaca), ききました = 聞きました (mendengar), あるきました = 歩きました (berjalan)."
  },
  {
    "id": "n5_yomi_10",
    "level": "N5",
    "type": "yomi",
    "kanji": "話",
    "sentence": "日本語で 先生と 【話します】。",
    "target": "【話します】",
    "prompt": "Kata 【話します】 dibaca apa dalam hiragana?",
    "opts": [
      "はなします",
      "はなちます",
      "はらします",
      "よみます"
    ],
    "ans": 0,
    "meaning": "Berbicara (Berbicara dengan guru dalam bahasa Jepang).",
    "onyomi": "ワ",
    "kunyomi": "はな・す, はなし",
    "trap_info": "Jebakan salah pelafalan: はなちます, はらします. よみます = 読みます."
  },
  {
    "id": "n5_yomi_11",
    "level": "N5",
    "type": "yomi",
    "kanji": "買",
    "sentence": "デパートで 靴を 【買いました】。",
    "target": "【買いました】",
    "prompt": "Kata 【買いました】 dibaca apa dalam hiragana?",
    "opts": [
      "かいました",
      "うりました",
      "あいました",
      "かちました"
    ],
    "ans": 0,
    "meaning": "Membeli (Membeli sepatu di department store).",
    "onyomi": "バイ",
    "kunyomi": "か・う",
    "trap_info": "うりました = 売りました (menjual), あいました = 会いました (bertemu), かちました = 勝ちました (menang)."
  },
  {
    "id": "n5_yomi_12",
    "level": "N5",
    "type": "yomi",
    "kanji": "会",
    "sentence": "駅の 前で 友達に 【会います】。",
    "target": "【会います】",
    "prompt": "Kata 【会います】 dibaca apa dalam hiragana?",
    "opts": [
      "あいます",
      "かいます",
      "あけます",
      "いいます"
    ],
    "ans": 0,
    "meaning": "Bertemu (Bertemu teman di depan stasiun).",
    "onyomi": "カイ, エ",
    "kunyomi": "あ・う",
    "trap_info": "かいます = 買います (membeli), あけます = 開けます (membuka), いいます = 言います (berkata)."
  },
  {
    "id": "n5_yomi_13",
    "level": "N5",
    "type": "yomi",
    "kanji": "休",
    "sentence": "日曜日、家で ゆっくり 【休みます】。",
    "target": "【休みます】",
    "prompt": "Kata 【休みます】 dibaca apa dalam hiragana?",
    "opts": [
      "やすみます",
      "のみます",
      "すみます",
      "たのみます"
    ],
    "ans": 0,
    "meaning": "Beristirahat / Libur (Hari Minggu istirahat santai di rumah).",
    "onyomi": "キュウ",
    "kunyomi": "やす・む, やす・まる",
    "trap_info": "のみます = 飲みます, すみます = 住みます, たのみます = 頼みます."
  },
  {
    "id": "n5_yomi_14",
    "level": "N5",
    "type": "yomi",
    "kanji": "入",
    "sentence": "教室に 【入ります】。",
    "target": "【入ります】",
    "prompt": "Kata 【入ります】 dibaca apa dalam hiragana?",
    "opts": [
      "はいります",
      "でます",
      "いれます",
      "おります"
    ],
    "ans": 0,
    "meaning": "Masuk (Masuk ke dalam ruang kelas).",
    "onyomi": "ニュウ",
    "kunyomi": "はい・る, い・る, い・れる",
    "trap_info": "でます = 出ます (keluar), いれます = 入れます (memasukkan), おります = 降ります (turun)."
  },
  {
    "id": "n5_yomi_15",
    "level": "N5",
    "type": "yomi",
    "kanji": "出",
    "sentence": "部屋から 外へ 【出ます】。",
    "target": "【出ます】",
    "prompt": "Kata 【出ます】 dibaca apa dalam hiragana?",
    "opts": [
      "でます",
      "はいります",
      "だします",
      "たちます"
    ],
    "ans": 0,
    "meaning": "Keluar (Keluar kamar ke luar ruangan).",
    "onyomi": "シュツ",
    "kunyomi": "で・る, だ・す",
    "trap_info": "はいります = 入ります (masuk), だします = 出します (mengeluarkan/mengumpulkan), たちます = 立ちます (berdiri)."
  },
  {
    "id": "n5_yomi_16",
    "level": "N5",
    "type": "yomi",
    "kanji": "一日",
    "sentence": "【一日】に テストが あります。",
    "target": "【一日】",
    "prompt": "Kata 【一日】 (tanggal 1) dibaca apa dalam hiragana?",
    "opts": [
      "ついたち",
      "いちにち",
      "ついたつ",
      "ひたち"
    ],
    "ans": 0,
    "meaning": "Tanggal satu (Tanggal satu ada tes).",
    "onyomi": "イチ・ジツ",
    "kunyomi": "ひと・つ, ひ, ついたち",
    "trap_info": "Tanggal 1 khusus dibaca 'ついたち'! 'いちにち' berarti durasi satu hari (1 day), bukan tanggal kalender."
  },
  {
    "id": "n5_yomi_17",
    "level": "N5",
    "type": "yomi",
    "kanji": "二日",
    "sentence": "五月【二日】は 休みです。",
    "target": "【二日】",
    "prompt": "Kata 【二日】 (tanggal 2) dibaca apa dalam hiragana?",
    "opts": [
      "ふつか",
      "ににち",
      "ふつひ",
      "につか"
    ],
    "ans": 0,
    "meaning": "Tanggal dua / dua hari (Tanggal 2 Mei libur).",
    "onyomi": "ニ・ジツ",
    "kunyomi": "ふた・つ, ふつか",
    "trap_info": "Tanggal 2 dibaca 'ふつか'. Pilihan 'ににち' adalah jebakan hitungan biasa yang salah."
  },
  {
    "id": "n5_yomi_18",
    "level": "N5",
    "type": "yomi",
    "kanji": "三日",
    "sentence": "四月【三日】に 日本へ 行きます。",
    "target": "【三日】",
    "prompt": "Kata 【三日】 (tanggal 3) dibaca apa dalam hiragana?",
    "opts": [
      "みっか",
      "さんにち",
      "みつか",
      "さんか"
    ],
    "ans": 0,
    "meaning": "Tanggal tiga / tiga hari (Pergi ke Jepang pada 3 April).",
    "onyomi": "サン・ジツ",
    "kunyomi": "みっ・つ, みっか",
    "trap_info": "Tanggal 3 dibaca 'みっか' (menggunakan konsonan ganda sokuon っ). Jebakan: さんにち (salah), みつか (tanpa sokuon)."
  },
  {
    "id": "n5_yomi_19",
    "level": "N5",
    "type": "yomi",
    "kanji": "四日",
    "sentence": "七月【四日】は 友達の 誕生日です。",
    "target": "【四日】",
    "prompt": "Kata 【四日】 (tanggal 4) dibaca apa dalam hiragana?",
    "opts": [
      "よっか",
      "よんにち",
      "しにち",
      "よつか"
    ],
    "ans": 0,
    "meaning": "Tanggal empat / empat hari (Tanggal 4 Juli ulang tahun teman).",
    "onyomi": "シ",
    "kunyomi": "よっ・つ, よっか, よん",
    "trap_info": "Tanggal 4 dibaca 'よっか'. Hati-hati jangan tertukar dengan 八日 (ようか - tanggal 8) atau よんにち."
  },
  {
    "id": "n5_yomi_20",
    "level": "N5",
    "type": "yomi",
    "kanji": "五日",
    "sentence": "五月【五日】は こどもの 日です。",
    "target": "【五日】",
    "prompt": "Kata 【五日】 (tanggal 5) dibaca apa dalam hiragana?",
    "opts": [
      "いつか",
      "ごにち",
      "いつひ",
      "ごつか"
    ],
    "ans": 0,
    "meaning": "Tanggal lima / lima hari (Tanggal 5 Mei hari anak-anak).",
    "onyomi": "ゴ",
    "kunyomi": "いつ・つ, いつか",
    "trap_info": "Tanggal 5 dibaca 'いつか'. 'ごにち' adalah jebakan pembacaan angka on'yomi."
  },
  {
    "id": "n5_yomi_21",
    "level": "N5",
    "type": "yomi",
    "kanji": "六日",
    "sentence": "六月【六日】に 会いましょう。",
    "target": "【六日】",
    "prompt": "Kata 【六日】 (tanggal 6) dibaca apa dalam hiragana?",
    "opts": [
      "むいか",
      "ろくにち",
      "むつか",
      "ろくか"
    ],
    "ans": 0,
    "meaning": "Tanggal enam / enam hari (Mari bertemu pada 6 Juni).",
    "onyomi": "ロク",
    "kunyomi": "むっ・つ, むいか",
    "trap_info": "Tanggal 6 dibaca 'むいか'. Jebakan: ろくにち, むつか."
  },
  {
    "id": "n5_yomi_22",
    "level": "N5",
    "type": "yomi",
    "kanji": "七日",
    "sentence": "七月【七日】は たなばたです。",
    "target": "【七日】",
    "prompt": "Kata 【七日】 (tanggal 7) dibaca apa dalam hiragana?",
    "opts": [
      "なのか",
      "しちにち",
      "ななひ",
      "ななか"
    ],
    "ans": 0,
    "meaning": "Tanggal tujuh / tujuh hari (Tanggal 7 Juli adalah Tanabata).",
    "onyomi": "シチ",
    "kunyomi": "なな・つ, なのか",
    "trap_info": "Tanggal 7 khusus dibaca 'なのか' (berbeda dengan 八日 = ようか). Pilihan 'しちにち', 'ななひ', 'ななか' salah."
  },
  {
    "id": "n5_yomi_23",
    "level": "N5",
    "type": "yomi",
    "kanji": "八日",
    "sentence": "八月【八日】に 旅行します。",
    "target": "【八日】",
    "prompt": "Kata 【八日】 (tanggal 8) dibaca apa dalam hiragana?",
    "opts": [
      "ようか",
      "よっか",
      "はちにち",
      "やっか"
    ],
    "ans": 0,
    "meaning": "Tanggal delapan / delapan hari (Travel pada tanggal 8 Agustus).",
    "onyomi": "ハチ",
    "kunyomi": "やっ・つ, ようか",
    "trap_info": "Tanggal 8 dibaca 'ようか' (bunyi vokal panjang). Pilihan 'よっか' adalah tanggal 4 (四日)!"
  },
  {
    "id": "n5_yomi_24",
    "level": "N5",
    "type": "yomi",
    "kanji": "九日",
    "sentence": "九月【九日】に 帰ります。",
    "target": "【九日】",
    "prompt": "Kata 【九日】 (tanggal 9) dibaca apa dalam hiragana?",
    "opts": [
      "ここのか",
      "くにち",
      "きゅうにち",
      "ここのひ"
    ],
    "ans": 0,
    "meaning": "Tanggal sembilan / sembilan hari (Pulang pada tanggal 9 September).",
    "onyomi": "キュウ, ク",
    "kunyomi": "ここの・つ, ここのか",
    "trap_info": "Tanggal 9 dibaca 'ここのか'. Jebakan: くにち, きゅうにち."
  },
  {
    "id": "n5_yomi_25",
    "level": "N5",
    "type": "yomi",
    "kanji": "十日",
    "sentence": "十月【十日】は 体育の日です。",
    "target": "【十日】",
    "prompt": "Kata 【十日】 (tanggal 10) dibaca apa dalam hiragana?",
    "opts": [
      "とおか",
      "じゅうにち",
      "じゅうか",
      "とおひ"
    ],
    "ans": 0,
    "meaning": "Tanggal sepuluh / sepuluh hari (Tanggal 10 Oktober adalah hari olahraga).",
    "onyomi": "ジュウ",
    "kunyomi": "とお, とおか",
    "trap_info": "Tanggal 10 dibaca 'とおか' (bunyi panjang お). Jebakan: じゅうにち (salah)."
  },
  {
    "id": "n5_yomi_26",
    "level": "N5",
    "type": "yomi",
    "kanji": "二十日",
    "sentence": "今月【二十日】に 会議が あります。",
    "target": "【二十日】",
    "prompt": "Kata 【二十日】 (tanggal 20) dibaca apa dalam hiragana?",
    "opts": [
      "はつか",
      "にじゅうにち",
      "はつひ",
      "にじゅっか"
    ],
    "ans": 0,
    "meaning": "Tanggal dua puluh (Tanggal 20 bulan ini ada rapat).",
    "onyomi": "ニ・ジュウ・ジツ",
    "kunyomi": "はつか",
    "trap_info": "Tanggal 20 secara khusus dibaca 'はつか'! Pilihan 'にじゅうにち' adalah jebakan super umum di NAT-TEST."
  },
  {
    "id": "n5_yomi_27",
    "level": "N5",
    "type": "yomi",
    "kanji": "一人",
    "sentence": "部屋に 【一人】 います。",
    "target": "【一人】",
    "prompt": "Kata 【一人】 dibaca apa dalam hiragana?",
    "opts": [
      "ひとり",
      "いちにん",
      "ひとにん",
      "いちり"
    ],
    "ans": 0,
    "meaning": "Satu orang / Sendirian (Ada satu orang di dalam kamar).",
    "onyomi": "イチ・ジン",
    "kunyomi": "ひと・つ, ひと, ひとり",
    "trap_info": "1 orang dibaca khusus 'ひとり'. 'いちにん' adalah jebakan on'yomi."
  },
  {
    "id": "n5_yomi_28",
    "level": "N5",
    "type": "yomi",
    "kanji": "二人",
    "sentence": "教室に 学生が 【二人】 います。",
    "target": "【二人】",
    "prompt": "Kata 【二人】 dibaca apa dalam hiragana?",
    "opts": [
      "ふたり",
      "ににん",
      "ふたにん",
      "にり"
    ],
    "ans": 0,
    "meaning": "Dua orang (Ada 2 siswa di ruang kelas).",
    "onyomi": "ニ・ジン",
    "kunyomi": "ふた・つ, ふたり",
    "trap_info": "2 orang dibaca khusus 'ふたり'. Ingat: 3 orang ke atas baru pakai にん (三人 = さんにん)."
  },
  {
    "id": "n5_yomi_29",
    "level": "N5",
    "type": "yomi",
    "kanji": "何人",
    "sentence": "ご家族は 【何人】 ですか。",
    "target": "【何人】",
    "prompt": "Kata 【何人】 dibaca apa dalam hiragana?",
    "opts": [
      "なんにん",
      "なににん",
      "なんじん",
      "なにじん"
    ],
    "ans": 0,
    "meaning": "Berapa orang (Berapa orang anggota keluarga Anda?).",
    "onyomi": "カ・ジン",
    "kunyomi": "なに, なん, ひと",
    "trap_info": "Menanyakan jumlah orang dibaca 'なんにん'. 'なにじん/なんじん' bertanya tentang kewarganegaraan (apa kebangsaannya)."
  },
  {
    "id": "n5_yomi_30",
    "level": "N5",
    "type": "yomi",
    "kanji": "今日",
    "sentence": "【今日】は いい 天気ですね。",
    "target": "【今日】",
    "prompt": "Kata 【今日】 dibaca apa dalam hiragana?",
    "opts": [
      "きょう",
      "こんにち",
      "いまひ",
      "こんじつ"
    ],
    "ans": 0,
    "meaning": "Hari ini (Hari ini cuacanya bagus ya).",
    "onyomi": "コン・ニチ",
    "kunyomi": "いま, ひ, きょう",
    "trap_info": "Dalam percakapan sehari-hari 今日 dibaca 'きょう'. 'こんにち' dipakai pada salam こんにちは."
  },
  {
    "id": "n5_yomi_31",
    "level": "N5",
    "type": "yomi",
    "kanji": "今年",
    "sentence": "【今年】 日本へ 行きます。",
    "target": "【今年】",
    "prompt": "Kata 【今年】 dibaca apa dalam hiragana?",
    "opts": [
      "ことし",
      "こんねん",
      "いまねん",
      "こんとし"
    ],
    "ans": 0,
    "meaning": "Tahun ini (Tahun ini saya akan pergi ke Jepang).",
    "onyomi": "コン・ネン",
    "kunyomi": "ことし, とし",
    "trap_info": "今年 dibaca khusus 'ことし'. 'こんねん' hanya dipakai di konteks pidato sangat formal."
  },
  {
    "id": "n5_yomi_32",
    "level": "N5",
    "type": "yomi",
    "kanji": "今月",
    "sentence": "【今月】は とても 忙しいです。",
    "target": "【今月】",
    "prompt": "Kata 【今月】 dibaca apa dalam hiragana?",
    "opts": [
      "こんげつ",
      "こんがつ",
      "いまつき",
      "こんつき"
    ],
    "ans": 0,
    "meaning": "Bulan ini (Bulan ini sangat sibuk).",
    "onyomi": "コン・ゲツ",
    "kunyomi": "こんげつ",
    "trap_info": "Bulan ini dibaca 'こんげつ'. Jebakan: こんがつ (がつ untuk nama bulan seperti 1月 = いちがつ)."
  },
  {
    "id": "n5_yomi_33",
    "level": "N5",
    "type": "yomi",
    "kanji": "先月",
    "sentence": "【先月】 新しい 車を 買いました。",
    "target": "【先月】",
    "prompt": "Kata 【先月】 dibaca apa dalam hiragana?",
    "opts": [
      "せんげつ",
      "さきげつ",
      "せんがつ",
      "まえつき"
    ],
    "ans": 0,
    "meaning": "Bulan lalu (Bulan lalu membeli mobil baru).",
    "onyomi": "セン・ゲツ",
    "kunyomi": "さき, せんげつ",
    "trap_info": "Dibaca 'せんげつ'. Jebakan: さきげつ, せんがつ."
  },
  {
    "id": "n5_yomi_34",
    "level": "N5",
    "type": "yomi",
    "kanji": "来年",
    "sentence": "【来年】 大学を 卒業します。",
    "target": "【来年】",
    "prompt": "Kata 【来年】 dibaca apa dalam hiragana?",
    "opts": [
      "らいねん",
      "らいとし",
      "きねん",
      "くるとし"
    ],
    "ans": 0,
    "meaning": "Tahun depan (Tahun depan lulus universitas).",
    "onyomi": "ライ・ネン",
    "kunyomi": "らいねん",
    "trap_info": "Dibaca 'らいねん'. Jebakan: らいとし, くるとし."
  },
  {
    "id": "n5_yomi_35",
    "level": "N5",
    "type": "yomi",
    "kanji": "七月",
    "sentence": "私の 誕生日は 【七月】です。",
    "target": "【七月】",
    "prompt": "Kata 【七月】 dibaca apa dalam hiragana?",
    "opts": [
      "しちがつ",
      "なながつ",
      "くがつ",
      "はちがつ"
    ],
    "ans": 0,
    "meaning": "Bulan Juli (Ulang tahun saya bulan Juli).",
    "onyomi": "シチ・ガツ",
    "kunyomi": "しちがつ",
    "trap_info": "Bulan 7 WAJIB dibaca 'しちがつ'! 'なながつ' adalah kesalahan fatal yang sering muncul di tes."
  },
  {
    "id": "n5_yomi_36",
    "level": "N5",
    "type": "yomi",
    "kanji": "九月",
    "sentence": "夏休みは 【九月】までです。",
    "target": "【九月】",
    "prompt": "Kata 【九月】 dibaca apa dalam hiragana?",
    "opts": [
      "くがつ",
      "きゅうがつ",
      "しちがつ",
      "じゅうがつ"
    ],
    "ans": 0,
    "meaning": "Bulan September (Libur musim panas sampai September).",
    "onyomi": "ク・ガツ",
    "kunyomi": "くがつ",
    "trap_info": "Bulan 9 WAJIB dibaca 'くがつ'! Pembacaan 'きゅうがつ' adalah salah."
  },
  {
    "id": "n5_yomi_37",
    "level": "N5",
    "type": "yomi",
    "kanji": "四月",
    "sentence": "日本の 学校は 【四月】に 始まります。",
    "target": "【四月】",
    "prompt": "Kata 【四月】 dibaca apa dalam hiragana?",
    "opts": [
      "しがつ",
      "よんがつ",
      "よがつ",
      "しちがつ"
    ],
    "ans": 0,
    "meaning": "Bulan April (Sekolah di Jepang dimulai pada bulan April).",
    "onyomi": "シ・ガツ",
    "kunyomi": "しがつ",
    "trap_info": "Bulan 4 WAJIB dibaca 'しがつ'! Pembacaan 'よんがつ' adalah jebakan."
  },
  {
    "id": "n5_yomi_38",
    "level": "N5",
    "type": "yomi",
    "kanji": "一分",
    "sentence": "あと 【一分】 待ってください。",
    "target": "【一分】",
    "prompt": "Kata 【一分】 dibaca apa dalam hiragana?",
    "opts": [
      "いっぷん",
      "いちふん",
      "いちぷん",
      "いっぷ"
    ],
    "ans": 0,
    "meaning": "Satu menit (Tolong tunggu 1 menit lagi).",
    "onyomi": "イチ・フン",
    "kunyomi": "いっぷん",
    "trap_info": "Menit 1 dibaca 'いっぷん' dengan konsonan sokuon っ dan maru ぷ. Jebakan: いちふん, いちぷん."
  },
  {
    "id": "n5_yomi_39",
    "level": "N5",
    "type": "yomi",
    "kanji": "十分",
    "sentence": "会議は あと 【十分】で 始まります。",
    "target": "【十分】",
    "prompt": "Kata 【十分】 (10 menit) dibaca apa dalam hiragana?",
    "opts": [
      "じゅっぷん",
      "じゅうふん",
      "じゅふん",
      "とおふん"
    ],
    "ans": 0,
    "meaning": "Sepuluh menit (Rapat dimulai dalam 10 menit lagi).",
    "onyomi": "ジュウ・フン",
    "kunyomi": "じゅっぷん / じっぽん",
    "trap_info": "10 menit dibaca 'じゅっぷん' (atau じっぽん). Jebakan: じゅうふん (tanpa sokuon)."
  },
  {
    "id": "n5_yomi_40",
    "level": "N5",
    "type": "yomi",
    "kanji": "何時",
    "sentence": "すみません、いま 【何時】ですか。",
    "target": "【何時】",
    "prompt": "Kata 【何時】 dibaca apa dalam hiragana?",
    "opts": [
      "なんじ",
      "なにじ",
      "なんとき",
      "なにとき"
    ],
    "ans": 0,
    "meaning": "Jam berapa (Permisi, sekarang jam berapa?).",
    "onyomi": "ナン・ジ",
    "kunyomi": "なんじ",
    "trap_info": "Jam berapa dibaca 'なんじ'. 'なにじ' adalah jebakan fonetik."
  },
  {
    "id": "n5_yomi_41",
    "level": "N5",
    "type": "yomi",
    "kanji": "日本人",
    "sentence": "あの 方は 【日本人】です。",
    "target": "【日本人】",
    "prompt": "Kata 【日本人】 dibaca apa dalam hiragana?",
    "opts": [
      "にほんじん",
      "にほんにん",
      "にっぽんにん",
      "にほんひと"
    ],
    "ans": 0,
    "meaning": "Orang Jepang (Beliau adalah orang Jepang).",
    "onyomi": "ニチ・ホン・ジン",
    "kunyomi": "にほんじん",
    "trap_info": "Kewarganegaraan orang dibaca dengan on'yomi 'じん' (にほんじん). Jebakan: にほんにん, にほんひと."
  },
  {
    "id": "n5_yomi_42",
    "level": "N5",
    "type": "yomi",
    "kanji": "新しい",
    "sentence": "【新しい】 パソコンを 買いました。",
    "target": "【新しい】",
    "prompt": "Kata 【新しい】 dibaca apa dalam hiragana?",
    "opts": [
      "あたらしい",
      "ふるい",
      "あたらし",
      "あらたしい"
    ],
    "ans": 0,
    "meaning": "Baru (Membeli laptop baru).",
    "onyomi": "シン",
    "kunyomi": "あたら・しい, あら・た",
    "trap_info": "Dibaca 'あたらしい'. ふるい = 古い (lama/kuno)."
  },
  {
    "id": "n5_yomi_43",
    "level": "N5",
    "type": "yomi",
    "kanji": "古い",
    "sentence": "この 辞書は 【古い】ですが、役に立ちます。",
    "target": "【古い】",
    "prompt": "Kata 【古い】 dibaca apa dalam hiragana?",
    "opts": [
      "ふるい",
      "あたらしい",
      "たかい",
      "やすい"
    ],
    "ans": 0,
    "meaning": "Lama / Kuno (Kamus ini sudah lama tetapi bermanfaat).",
    "onyomi": "コ",
    "kunyomi": "ふる・い",
    "trap_info": "Dibaca 'ふるい'. あたらしい = 新しい (baru), たかい = 高い (mahal), やすい = 安い (murah)."
  },
  {
    "id": "n5_yomi_44",
    "level": "N5",
    "type": "yomi",
    "kanji": "大きい",
    "sentence": "これは とても 【大きい】 荷物ですね。",
    "target": "【大きい】",
    "prompt": "Kata 【大きい】 dibaca apa dalam hiragana?",
    "opts": [
      "おおきい",
      "おきい",
      "おおき",
      "ちいさい"
    ],
    "ans": 0,
    "meaning": "Besar (Ini barang bawaan yang sangat besar ya).",
    "onyomi": "ダイ, タイ",
    "kunyomi": "おお・きい",
    "trap_info": "Dibaca 'おおきい' (huruf お ganda). Jebakan: おきい (satu お), ちいさい = 小さい (kecil)."
  },
  {
    "id": "n5_yomi_45",
    "level": "N5",
    "type": "yomi",
    "kanji": "小さい",
    "sentence": "ポケットに 【小さい】 財布が あります。",
    "target": "【小さい】",
    "prompt": "Kata 【小さい】 dibaca apa dalam hiragana?",
    "opts": [
      "ちいさい",
      "ちさい",
      "ちいさ",
      "おおきい"
    ],
    "ans": 0,
    "meaning": "Kecil (Ada dompet kecil di dalam saku).",
    "onyomi": "ショウ",
    "kunyomi": "ちい・さい, こ, お",
    "trap_info": "Dibaca 'ちいさい' (vokal panjang い). Jebakan: ちさい, おおきい = 大きい."
  },
  {
    "id": "n5_hyouki_1",
    "level": "N5",
    "type": "hyouki",
    "kanji": "食",
    "sentence": "朝ごはんを 【たべます】。",
    "target": "【たべます】",
    "prompt": "Kata 【たべます】 ditulis dengan kanji yang mana?",
    "opts": [
      "食べます",
      "飲みます",
      "行きます",
      "買います"
    ],
    "ans": 0,
    "meaning": "Makan (Makan sarapan pagi).",
    "onyomi": "ショク",
    "kunyomi": "た・べる",
    "trap_info": "飲みます = minum, 行きます = pergi, 買います = membeli."
  },
  {
    "id": "n5_hyouki_2",
    "level": "N5",
    "type": "hyouki",
    "kanji": "飲",
    "sentence": "お茶を 【のみます】。",
    "target": "【のみます】",
    "prompt": "Kata 【のみます】 ditulis dengan kanji yang mana?",
    "opts": [
      "飲みます",
      "食べます",
      "休みます",
      "見ます"
    ],
    "ans": 0,
    "meaning": "Minum (Minum teh hijau).",
    "onyomi": "イン",
    "kunyomi": "の・む",
    "trap_info": "食べます = makan, 休みます = istirahat, 見ます = melihat."
  },
  {
    "id": "n5_hyouki_3",
    "level": "N5",
    "type": "hyouki",
    "kanji": "行",
    "sentence": "京都へ 【いきます】。",
    "target": "【いきます】",
    "prompt": "Kata 【いきます】 ditulis dengan kanji yang mana?",
    "opts": [
      "行きます",
      "来ます",
      "帰ります",
      "見ます"
    ],
    "ans": 0,
    "meaning": "Pergi (Pergi ke Kyoto).",
    "onyomi": "コウ",
    "kunyomi": "い・く",
    "trap_info": "来ます = datang, 帰ります = pulang, 見ます = melihat."
  },
  {
    "id": "n5_hyouki_4",
    "level": "N5",
    "type": "hyouki",
    "kanji": "来",
    "sentence": "先生が 教室へ 【きます】。",
    "target": "【きます】",
    "prompt": "Kata 【きます】 ditulis dengan kanji yang mana?",
    "opts": [
      "来ます",
      "行きます",
      "木ます",
      "本ます"
    ],
    "ans": 0,
    "meaning": "Datang (Guru datang ke ruang kelas).",
    "onyomi": "ライ",
    "kunyomi": "く・る, き・ます",
    "trap_info": "Kanji 来 (datang). Jebakan bentuk mirip: 木 (pohon), 本 (buku), 行きます (pergi)."
  },
  {
    "id": "n5_hyouki_5",
    "level": "N5",
    "type": "hyouki",
    "kanji": "帰",
    "sentence": "夕方 うちへ 【かえります】。",
    "target": "【かえります】",
    "prompt": "Kata 【かえります】 ditulis dengan kanji yang mana?",
    "opts": [
      "帰ります",
      "行きます",
      "買います",
      "借ります"
    ],
    "ans": 0,
    "meaning": "Pulang (Sore hari pulang ke rumah).",
    "onyomi": "キ",
    "kunyomi": "かえ・る",
    "trap_info": "行きます = pergi, 買います = membeli, 借ります = meminjam."
  },
  {
    "id": "n5_hyouki_6",
    "level": "N5",
    "type": "hyouki",
    "kanji": "見",
    "sentence": "テレビを 【みました】。",
    "target": "【みました】",
    "prompt": "Kata 【みました】 ditulis dengan kanji yang mana?",
    "opts": [
      "見ました",
      "聞きました",
      "貝ました",
      "目ました"
    ],
    "ans": 0,
    "meaning": "Melihat / Menonton (Menonton TV).",
    "onyomi": "ケン",
    "kunyomi": "み・る",
    "trap_info": "聞きました = mendengar. Jebakan visual mirip radikal: 貝 (kerang), 目 (mata)."
  },
  {
    "id": "n5_hyouki_7",
    "level": "N5",
    "type": "hyouki",
    "kanji": "聞",
    "sentence": "先生の 説明を 【ききます】。",
    "target": "【ききます】",
    "prompt": "Kata 【ききます】 ditulis dengan kanji yang mana?",
    "opts": [
      "聞きます",
      "開きます",
      "間きます",
      "問きます"
    ],
    "ans": 0,
    "meaning": "Mendengarkan (Mendengarkan penjelasan guru).",
    "onyomi": "ブン",
    "kunyomi": "き・く",
    "trap_info": "Kanji 聞 memiliki radikal gerbang 門 dengan telinga 耳 di dalamnya. Jebakan gerbang: 開 (membuka), 間 (antara/ruang), 問 (pertanyaan)."
  },
  {
    "id": "n5_hyouki_8",
    "level": "N5",
    "type": "hyouki",
    "kanji": "読",
    "sentence": "新聞を 【よみます】。",
    "target": "【よみます】",
    "prompt": "Kata 【よみます】 ditulis dengan kanji yang mana?",
    "opts": [
      "読みます",
      "書きます",
      "話します",
      "語ります"
    ],
    "ans": 0,
    "meaning": "Membaca (Membaca koran).",
    "onyomi": "ドク",
    "kunyomi": "よ・む",
    "trap_info": "書きます = menulis, 話します = berbicara, 語ります = bercerita."
  },
  {
    "id": "n5_hyouki_9",
    "level": "N5",
    "type": "hyouki",
    "kanji": "書",
    "sentence": "黒板に 文字を 【かきます】。",
    "target": "【かきます】",
    "prompt": "Kata 【かきます】 ditulis dengan kanji yang mana?",
    "opts": [
      "書きます",
      "昼きます",
      "画きます",
      "事きます"
    ],
    "ans": 0,
    "meaning": "Menulis (Menulis huruf di papan tulis).",
    "onyomi": "ショ",
    "kunyomi": "か・く",
    "trap_info": "Kanji 書 (menulis). Jebakan visual bentuk mirip: 昼 (siang hari), 画 (gambar), 事 (perkara/hal)."
  },
  {
    "id": "n5_hyouki_10",
    "level": "N5",
    "type": "hyouki",
    "kanji": "話",
    "sentence": "クラスで 友達と 【はなします】。",
    "target": "【はなします】",
    "prompt": "Kata 【はなします】 ditulis dengan kanji yang mana?",
    "opts": [
      "話します",
      "語します",
      "読します",
      "言します"
    ],
    "ans": 0,
    "meaning": "Berbicara (Berbicara dengan teman di kelas).",
    "onyomi": "ワ",
    "kunyomi": "はな・す",
    "trap_info": "Kanji 話 = 言 (kata) + 舌 (lidah). Jebakan radikal kata: 語, 読, 言."
  },
  {
    "id": "n5_hyouki_11",
    "level": "N5",
    "type": "hyouki",
    "kanji": "買",
    "sentence": "スーパーで 肉を 【かいます】。",
    "target": "【かいます】",
    "prompt": "Kata 【かいます】 ditulis dengan kanji yang mana?",
    "opts": [
      "買います",
      "員います",
      "会います",
      "貝います"
    ],
    "ans": 0,
    "meaning": "Membeli (Membeli daging di supermarket).",
    "onyomi": "バイ",
    "kunyomi": "か・う",
    "trap_info": "Kanji 買 (membeli) mirip dengan 員 (pegawai/anggota) dan 貝 (kerang). 会います = bertemu."
  },
  {
    "id": "n5_hyouki_12",
    "level": "N5",
    "type": "hyouki",
    "kanji": "会",
    "sentence": "ロビーで 友達と 【あいます】。",
    "target": "【あいます】",
    "prompt": "Kata 【あいます】 ditulis dengan kanji yang mana?",
    "opts": [
      "会います",
      "今います",
      "合います",
      "買います"
    ],
    "ans": 0,
    "meaning": "Bertemu (Bertemu teman di lobi).",
    "onyomi": "カイ",
    "kunyomi": "あ・う",
    "trap_info": "Kanji 会 (bertemu). Jebakan visual mirip bentuk: 今 (sekarang), 合 (cocok), 買 (membeli)."
  },
  {
    "id": "n5_hyouki_13",
    "level": "N5",
    "type": "hyouki",
    "kanji": "休",
    "sentence": "会社を 【やすみます】。",
    "target": "【やすみます】",
    "prompt": "Kata 【やすみます】 ditulis dengan kanji yang mana?",
    "opts": [
      "休みます",
      "体みます",
      "本みます",
      "木みます"
    ],
    "ans": 0,
    "meaning": "Istirahat / Cuti (Libur dari perusahaan).",
    "onyomi": "キュウ",
    "kunyomi": "やす・む",
    "trap_info": "Kanji 休 = orang 亻 bersandar di pohon 木. Jebakan bentuk kembar: 体 (tubuh - ada garis di pohon), 本 (buku), 木 (pohon)."
  },
  {
    "id": "n5_hyouki_14",
    "level": "N5",
    "type": "hyouki",
    "kanji": "入",
    "sentence": "お風呂に 【はいります】。",
    "target": "【はいります】",
    "prompt": "Kata 【はいります】 ditulis dengan kanji yang mana?",
    "opts": [
      "入ります",
      "八ります",
      "人ります",
      "刀ります"
    ],
    "ans": 0,
    "meaning": "Masuk (Masuk berendam di ofuro).",
    "onyomi": "ニュウ",
    "kunyomi": "はい・る",
    "trap_info": "Kanji 入 (garis kanan menutup ke atas). Jebakan kembar tiga klasik: 八 (delapan - terpisah), 人 (orang - garis kiri menutup ke atas)."
  },
  {
    "id": "n5_hyouki_15",
    "level": "N5",
    "type": "hyouki",
    "kanji": "出",
    "sentence": "家を 【でます】。",
    "target": "【でます】",
    "prompt": "Kata 【でます】 ditulis dengan kanji yang mana?",
    "opts": [
      "出ます",
      "山ます",
      "田ます",
      "央ます"
    ],
    "ans": 0,
    "meaning": "Keluar (Keluar dari rumah).",
    "onyomi": "シュツ",
    "kunyomi": "で・る",
    "trap_info": "Kanji 出 (seperti dua gunung bertumpuk). Jebakan: 山 (satu gunung), 田 (sawah)."
  },
  {
    "id": "n5_hyouki_16",
    "level": "N5",
    "type": "hyouki",
    "kanji": "木",
    "sentence": "庭に 大きな 【き】が あります。",
    "target": "【き】",
    "prompt": "Kata 【き】 (pohon) ditulis dengan kanji yang mana?",
    "opts": [
      "木",
      "本",
      "休",
      "体"
    ],
    "ans": 0,
    "meaning": "Pohon (Ada pohon besar di halaman).",
    "onyomi": "ボク, モク",
    "kunyomi": "き, こ",
    "trap_info": "Kanji 木 = pohon. Jebakan mirip coretan: 本 (buku), 休 (istirahat), 体 (badan)."
  },
  {
    "id": "n5_hyouki_17",
    "level": "N5",
    "type": "hyouki",
    "kanji": "本",
    "sentence": "机の 上に 【ほん】が あります。",
    "target": "【ほん】",
    "prompt": "Kata 【ほん】 (buku) ditulis dengan kanji yang mana?",
    "opts": [
      "本",
      "木",
      "休",
      "体"
    ],
    "ans": 0,
    "meaning": "Buku (Ada buku di atas meja).",
    "onyomi": "ホン",
    "kunyomi": "もと",
    "trap_info": "Kanji 本 = buku / dasar (ada garis horizontal di bagian bawah batang pohon 木)."
  },
  {
    "id": "n5_hyouki_18",
    "level": "N5",
    "type": "hyouki",
    "kanji": "人",
    "sentence": "あそこに 【ひと】が たくさん います。",
    "target": "【ひと】",
    "prompt": "Kata 【ひと】 (orang) ditulis dengan kanji yang mana?",
    "opts": [
      "人",
      "入",
      "八",
      "大"
    ],
    "ans": 0,
    "meaning": "Orang (Di sana ada banyak orang).",
    "onyomi": "ジン, ニン",
    "kunyomi": "ひと",
    "trap_info": "Kanji 人 = orang. Jebakan kembar: 入 (masuk), 八 (delapan), 大 (besar)."
  },
  {
    "id": "n5_hyouki_19",
    "level": "N5",
    "type": "hyouki",
    "kanji": "男",
    "sentence": "あの 【おとこ】の 人は どなたですか。",
    "target": "【おとこ】",
    "prompt": "Kata 【おとこ】 (laki-laki) ditulis dengan kanji yang mana?",
    "opts": [
      "男",
      "女",
      "田",
      "力"
    ],
    "ans": 0,
    "meaning": "Laki-laki (Siapakah pria itu?).",
    "onyomi": "ダン, ナン",
    "kunyomi": "おとこ",
    "trap_info": "Kanji 男 = sawah 田 + tenaga 力. 女 = perempuan."
  },
  {
    "id": "n5_hyouki_20",
    "level": "N5",
    "type": "hyouki",
    "kanji": "女",
    "sentence": "親切な 【おんな】の 人ですね。",
    "target": "【おんな】",
    "prompt": "Kata 【おんな】 (perempuan) ditulis dengan kanji yang mana?",
    "opts": [
      "女",
      "男",
      "安",
      "好"
    ],
    "ans": 0,
    "meaning": "Perempuan (Wanita yang ramah ya).",
    "onyomi": "ジョ, ニョ",
    "kunyomi": "おんな, め",
    "trap_info": "Kanji 女 = perempuan. 男 = pria, 安 = murah/tenang, 好 = suka."
  },
  {
    "id": "n5_hyouki_21",
    "level": "N5",
    "type": "hyouki",
    "kanji": "子",
    "sentence": "公園で 【こ】どもが 遊んでいます。",
    "target": "【こ】",
    "prompt": "Kata 【こ】 (anak) ditulis dengan kanji yang mana?",
    "opts": [
      "子",
      "了",
      "字",
      "女"
    ],
    "ans": 0,
    "meaning": "Anak (Anak-anak sedang bermain di taman).",
    "onyomi": "シ, ス",
    "kunyomi": "こ",
    "trap_info": "Kanji 子 = anak. Jebakan: 了 (selesai - tanpa coretan melintang), 字 (huruf), 女 (wanita)."
  },
  {
    "id": "n5_hyouki_22",
    "level": "N5",
    "type": "hyouki",
    "kanji": "父",
    "sentence": "私の 【ちち】は 銀行員です。",
    "target": "【ちち】",
    "prompt": "Kata 【ちち】 (ayah) ditulis dengan kanji yang mana?",
    "opts": [
      "父",
      "母",
      "交",
      "兄"
    ],
    "ans": 0,
    "meaning": "Ayah (Ayah saya adalah pegawai bank).",
    "onyomi": "フ",
    "kunyomi": "ちち, とう",
    "trap_info": "Kanji 父 = ayah. 母 = ibu, 兄 = kakak laki-laki, 交 = bergaul."
  },
  {
    "id": "n5_hyouki_23",
    "level": "N5",
    "type": "hyouki",
    "kanji": "母",
    "sentence": "私の 【はは】は 料理が 上手です。",
    "target": "【はは】",
    "prompt": "Kata 【はは】 (ibu) ditulis dengan kanji yang mana?",
    "opts": [
      "母",
      "父",
      "毎",
      "毋"
    ],
    "ans": 0,
    "meaning": "Ibu (Ibu saya pandai memasak).",
    "onyomi": "ボ",
    "kunyomi": "はは, かあ",
    "trap_info": "Kanji 母 = ibu (dua titik melambangkan air susu). Jebakan bentuk mirip: 毎 (setiap), 父 (ayah)."
  },
  {
    "id": "n5_hyouki_24",
    "level": "N5",
    "type": "hyouki",
    "kanji": "友",
    "sentence": "親しい 【とも】だちと 旅行します。",
    "target": "【とも】",
    "prompt": "Kata 【とも】 (teman) ditulis dengan kanji yang mana?",
    "opts": [
      "友",
      "反",
      "支",
      "有"
    ],
    "ans": 0,
    "meaning": "Teman (Traveling bersama teman akrab).",
    "onyomi": "ユウ",
    "kunyomi": "とも",
    "trap_info": "Kanji 友 = teman (dua tangan bersalaman). Jebakan bentuk mirip: 反 (melawan), 支 (mendukung), 有 (ada/memiliki)."
  },
  {
    "id": "n5_hyouki_25",
    "level": "N5",
    "type": "hyouki",
    "kanji": "水",
    "sentence": "冷たい 【みず】を ください。",
    "target": "【みず】",
    "prompt": "Kata 【みず】 (air) ditulis dengan kanji yang mana?",
    "opts": [
      "水",
      "氷",
      "永",
      "木"
    ],
    "ans": 0,
    "meaning": "Air (Tolong beri saya air dingin).",
    "onyomi": "スイ",
    "kunyomi": "みず",
    "trap_info": "Kanji 水 = air. Jebakan kembar visual: 氷 (es - ada titik tambahan di kiri atas), 永 (abadi - ada kait di atas)."
  },
  {
    "id": "n5_hyouki_26",
    "level": "N5",
    "type": "hyouki",
    "kanji": "火",
    "sentence": "危ないですから 【ひ】に 気をつけてください。",
    "target": "【ひ】",
    "prompt": "Kata 【ひ】 (api) ditulis dengan kanji yang mana?",
    "opts": [
      "火",
      "水",
      "人",
      "木"
    ],
    "ans": 0,
    "meaning": "Api (Hati-hati terhadap api karena berbahaya).",
    "onyomi": "カ",
    "kunyomi": "ひ, ほ",
    "trap_info": "Kanji 火 = api. 水 = air, 人 = orang, 木 = pohon."
  },
  {
    "id": "n5_hyouki_27",
    "level": "N5",
    "type": "hyouki",
    "kanji": "山",
    "sentence": "富士【やま】の 写真を 撮りました。",
    "target": "【やま】",
    "prompt": "Kata 【やま】 (gunung) ditulis dengan kanji yang mana?",
    "opts": [
      "山",
      "川",
      "出",
      "仙"
    ],
    "ans": 0,
    "meaning": "Gunung (Mengambil foto Gunung Fuji).",
    "onyomi": "サン, セン",
    "kunyomi": "やま",
    "trap_info": "Kanji 山 = gunung (3 puncak). 川 = sungai, 出 = keluar."
  },
  {
    "id": "n5_hyouki_28",
    "level": "N5",
    "type": "hyouki",
    "kanji": "川",
    "sentence": "きれいな 【かわ】で 泳ぎます。",
    "target": "【かわ】",
    "prompt": "Kata 【かわ】 (sungai) ditulis dengan kanji yang mana?",
    "opts": [
      "川",
      "山",
      "三",
      "州"
    ],
    "ans": 0,
    "meaning": "Sungai (Berenang di sungai yang bersih).",
    "onyomi": "セン",
    "kunyomi": "かわ",
    "trap_info": "Kanji 川 = sungai (tiga aliran air vertikal). Jebakan: 三 (angka tiga horizontal), 州 (provinsi/negara bagian)."
  },
  {
    "id": "n5_hyouki_29",
    "level": "N5",
    "type": "hyouki",
    "kanji": "雨",
    "sentence": "きょうは 朝から 【あめ】です。",
    "target": "【あめ】",
    "prompt": "Kata 【あめ】 (hujan) ditulis dengan kanji yang mana?",
    "opts": [
      "雨",
      "雪",
      "電",
      "雲"
    ],
    "ans": 0,
    "meaning": "Hujan (Hari ini hujan sejak pagi).",
    "onyomi": "ウ",
    "kunyomi": "あめ, あま",
    "trap_info": "Kanji 雨 = hujan (ada 4 titik tetesan air). Jebakan keluarga radikal hujan: 雪 (salju), 電 (listrik), 雲 (awan)."
  },
  {
    "id": "n5_hyouki_30",
    "level": "N5",
    "type": "hyouki",
    "kanji": "天",
    "sentence": "明日の 【てん】気は 晴れです。",
    "target": "【てん】",
    "prompt": "Kata 【てん】 (langit/cuaca) ditulis dengan kanji yang mana?",
    "opts": [
      "天",
      "矢",
      "大",
      "夫"
    ],
    "ans": 0,
    "meaning": "Langit / Cuaca (Cuaca besok cerah).",
    "onyomi": "テン",
    "kunyomi": "あまつ, あめ",
    "trap_info": "Kanji 天 = langit (garis atas sejajar). Jebakan bentuk mirip: 矢 (panah), 大 (besar), 夫 (suami - garis atas menembus)."
  },
  {
    "id": "n5_hyouki_31",
    "level": "N5",
    "type": "hyouki",
    "kanji": "車",
    "sentence": "新しい 【くるま】を 運転します。",
    "target": "【くるま】",
    "prompt": "Kata 【くるま】 (mobil) ditulis dengan kanji yang mana?",
    "opts": [
      "車",
      "東",
      "軍",
      "庫"
    ],
    "ans": 0,
    "meaning": "Mobil / Kendaraan (Menyetir mobil baru).",
    "onyomi": "シャ",
    "kunyomi": "くるま",
    "trap_info": "Kanji 車 = mobil/kereta. Jebakan bentuk mirip: 東 (timur), 軍 (tentara), 庫 (gudang)."
  },
  {
    "id": "n5_hyouki_32",
    "level": "N5",
    "type": "hyouki",
    "kanji": "右",
    "sentence": "次の 角を 【みぎ】へ 曲がります。",
    "target": "【みぎ】",
    "prompt": "Kata 【みぎ】 (kanan) ditulis dengan kanji yang mana?",
    "opts": [
      "右",
      "左",
      "石",
      "若"
    ],
    "ans": 0,
    "meaning": "Kanan (Belok ke kanan pada tikungan berikutnya).",
    "onyomi": "ウ, ユウ",
    "kunyomi": "みぎ",
    "trap_info": "Kanji 右 = kanan (di dalamnya ada mulut 口). 左 = kiri (di dalamnya ada alat kerja 工). Jebakan: 石 (batu)."
  },
  {
    "id": "n5_hyouki_33",
    "level": "N5",
    "type": "hyouki",
    "kanji": "左",
    "sentence": "病院は 道の 【ひだり】に あります。",
    "target": "【ひだり】",
    "prompt": "Kata 【ひだり】 (kiri) ditulis dengan kanji yang mana?",
    "opts": [
      "左",
      "右",
      "在",
      "友"
    ],
    "ans": 0,
    "meaning": "Kiri (Rumah sakit berada di sebelah kiri jalan).",
    "onyomi": "サ",
    "kunyomi": "ひだり",
    "trap_info": "Kanji 左 = kiri (komponen bawahnya adalah 工). 右 = kanan (komponen bawahnya 口)."
  },
  {
    "id": "n5_hyouki_34",
    "level": "N5",
    "type": "hyouki",
    "kanji": "上",
    "sentence": "机の 【うえ】を 片付けます。",
    "target": "【うえ】",
    "prompt": "Kata 【うえ】 (atas) ditulis dengan kanji yang mana?",
    "opts": [
      "上",
      "下",
      "中",
      "正"
    ],
    "ans": 0,
    "meaning": "Atas (Merapikan bagian atas meja).",
    "onyomi": "ジョウ",
    "kunyomi": "うえ, あ・がる",
    "trap_info": "Kanji 上 = atas. 下 = bawah, 中 = tengah, 正 = benar."
  },
  {
    "id": "n5_hyouki_35",
    "level": "N5",
    "type": "hyouki",
    "kanji": "下",
    "sentence": "階段を 【した】へ 降ります。",
    "target": "【した】",
    "prompt": "Kata 【した】 (bawah) ditulis dengan kanji yang mana?",
    "opts": [
      "下",
      "上",
      "不",
      "卜"
    ],
    "ans": 0,
    "meaning": "Bawah (Turun ke bawah tangga).",
    "onyomi": "カ, ゲ",
    "kunyomi": "した, さ・がる, くだ・る",
    "trap_info": "Kanji 下 = bawah. 上 = atas, 不 = tidak."
  },
  {
    "id": "n5_hyouki_36",
    "level": "N5",
    "type": "hyouki",
    "kanji": "中",
    "sentence": "冷蔵庫の 【なか】に ケーキが あります。",
    "target": "【なか】",
    "prompt": "Kata 【なか】 (dalam) ditulis dengan kanji yang mana?",
    "opts": [
      "中",
      "申",
      "仲",
      "口"
    ],
    "ans": 0,
    "meaning": "Dalam (Ada kue di dalam kulkas).",
    "onyomi": "チュウ",
    "kunyomi": "なか",
    "trap_info": "Kanji 中 = dalam / tengah. Jebakan: 申 (melaporkan - garis tembus atas bawah), 仲 (hubungan), 口 (mulut)."
  },
  {
    "id": "n5_hyouki_37",
    "level": "N5",
    "type": "hyouki",
    "kanji": "東",
    "sentence": "【ひがし】の 空が 明るくなりました。",
    "target": "【ひがし】",
    "prompt": "Kata 【ひがし】 (timur) ditulis dengan kanji yang mana?",
    "opts": [
      "東",
      "西",
      "南",
      "北"
    ],
    "ans": 0,
    "meaning": "Timur (Langit timur mulai menjadi terang).",
    "onyomi": "トウ",
    "kunyomi": "ひがし",
    "trap_info": "Kanji 東 = timur. 西 = barat, 南 = selatan, 北 = utara."
  },
  {
    "id": "n5_hyouki_38",
    "level": "N5",
    "type": "hyouki",
    "kanji": "西",
    "sentence": "【にし】へ 向かって 走ります。",
    "target": "【にし】",
    "prompt": "Kata 【にし】 (barat) ditulis dengan kanji yang mana?",
    "opts": [
      "西",
      "東",
      "酉",
      "四"
    ],
    "ans": 0,
    "meaning": "Barat (Berlari menuju arah barat).",
    "onyomi": "セイ, サイ",
    "kunyomi": "にし",
    "trap_info": "Kanji 西 = barat. 東 = timur. Jebakan bentuk mirip: 酉 (zodiak ayam), 四 (empat)."
  },
  {
    "id": "n5_hyouki_39",
    "level": "N5",
    "type": "hyouki",
    "kanji": "南",
    "sentence": "【みなみ】の 島へ 旅行します。",
    "target": "【みなみ】",
    "prompt": "Kata 【みなみ】 (selatan) ditulis dengan kanji yang mana?",
    "opts": [
      "南",
      "北",
      "幸",
      "楠"
    ],
    "ans": 0,
    "meaning": "Selatan (Traveling ke pulau di bagian selatan).",
    "onyomi": "ナン",
    "kunyomi": "みなみ",
    "trap_info": "Kanji 南 = selatan. 北 = utara, 幸 = bahagia."
  },
  {
    "id": "n5_hyouki_40",
    "level": "N5",
    "type": "hyouki",
    "kanji": "北",
    "sentence": "冬は 【きた】風が 強く 吹きます。",
    "target": "【きた】",
    "prompt": "Kata 【きた】 (utara) ditulis dengan kanji yang mana?",
    "opts": [
      "北",
      "南",
      "比",
      "化"
    ],
    "ans": 0,
    "meaning": "Utara (Pada musim dingin angin utara bertiup kencang).",
    "onyomi": "ホク",
    "kunyomi": "きた",
    "trap_info": "Kanji 北 = utara (dua orang saling memunggungi). Jebakan: 比 (membandingkan), 化 (berubah)."
  },
  {
    "id": "n5_hyouki_41",
    "level": "N5",
    "type": "hyouki",
    "kanji": "白",
    "sentence": "【しろい】 猫を 飼っています。",
    "target": "【しろい】",
    "prompt": "Kata 【しろい】 (putih) ditulis dengan kanji yang mana?",
    "opts": [
      "白い",
      "百い",
      "目い",
      "自い"
    ],
    "ans": 0,
    "meaning": "Putih (Memelihara kucing putih).",
    "onyomi": "ハク",
    "kunyomi": "しろ・い, しろ",
    "trap_info": "Kanji 白 = putih. Jebakan visual kembar: 百 (ratus - ada garis atas), 目 (mata - dua garis di dalam), 自 (diri sendiri)."
  },
  {
    "id": "n5_hyouki_42",
    "level": "N5",
    "type": "hyouki",
    "kanji": "赤",
    "sentence": "信号が 【あかく】 なりました。",
    "target": "【あかく】",
    "prompt": "Kata 【あかく】 (merah) ditulis dengan kanji yang mana?",
    "opts": [
      "赤く",
      "青く",
      "白く",
      "亦く"
    ],
    "ans": 0,
    "meaning": "Merah (Lampu lalu lintas berubah menjadi merah).",
    "onyomi": "セキ",
    "kunyomi": "あか・い, あか",
    "trap_info": "Kanji 赤 = merah (tanah 土 + api 火). 青 = biru, 白 = putih."
  },
  {
    "id": "n5_hyouki_43",
    "level": "N5",
    "type": "hyouki",
    "kanji": "青",
    "sentence": "澄んだ 【あおい】 空ですね。",
    "target": "【あおい】",
    "prompt": "Kata 【あおい】 (biru) ditulis dengan kanji yang mana?",
    "opts": [
      "青い",
      "赤い",
      "清い",
      "晴い"
    ],
    "ans": 0,
    "meaning": "Biru (Langit biru yang sangat jernih ya).",
    "onyomi": "セイ, ショウ",
    "kunyomi": "あお・い, あお",
    "trap_info": "Kanji 青 = biru. 赤 = merah. Jebakan radikal air & matahari: 清 (jernih), 晴 (cerah)."
  },
  {
    "id": "n5_hyouki_44",
    "level": "N5",
    "type": "hyouki",
    "kanji": "高",
    "sentence": "日本は 物価が 【たかい】です。",
    "target": "【たかい】",
    "prompt": "Kata 【たかい】 (mahal/tinggi) ditulis dengan kanji yang mana?",
    "opts": [
      "高い",
      "安い",
      "亭い",
      "亮い"
    ],
    "ans": 0,
    "meaning": "Tinggi / Mahal (Biaya hidup di Jepang mahal).",
    "onyomi": "コウ",
    "kunyomi": "たか・い, たか・まる",
    "trap_info": "Kanji 高 = tinggi / mahal. 安 = murah. Jebakan visual mirip bentuk: 亭, 亮."
  },
  {
    "id": "n5_hyouki_45",
    "level": "N5",
    "type": "hyouki",
    "kanji": "安",
    "sentence": "この 店の りんごは 【やすい】です。",
    "target": "【やすい】",
    "prompt": "Kata 【やすい】 (murah/tenang) ditulis dengan kanji yang mana?",
    "opts": [
      "安い",
      "高い",
      "女い",
      "妄い"
    ],
    "ans": 0,
    "meaning": "Murah (Apel di toko ini murah).",
    "onyomi": "アン",
    "kunyomi": "やす・い",
    "trap_info": "Kanji 安 = murah / aman (atap 宀 + wanita 女). 高 = mahal."
  },
  {
    "id": "n4_yomi_1",
    "level": "N4",
    "type": "yomi",
    "kanji": "勉・強",
    "sentence": "毎晩 日本語を 【勉強】します。",
    "target": "【勉強】",
    "prompt": "Kata 【勉強】 dibaca apa dalam hiragana?",
    "opts": [
      "べんきょう",
      "べんきょ",
      "べんきゅう",
      "べきょう"
    ],
    "ans": 0,
    "meaning": "Belajar (Setiap malam belajar bahasa Jepang).",
    "onyomi": "ベン・キョウ",
    "kunyomi": "つと・める, つよ・い",
    "trap_info": "Dibaca 'べんきょう' (vokal panjang きょう). Jebakan fonetik: べんきょ (tanpa u), べんきゅう (tertukar kyuu), べきょう (tanpa n)."
  },
  {
    "id": "n4_yomi_2",
    "level": "N4",
    "type": "yomi",
    "kanji": "漢・字",
    "sentence": "この 【漢字】の 読み方を 教えてください。",
    "target": "【漢字】",
    "prompt": "Kata 【漢字】 dibaca apa dalam hiragana?",
    "opts": [
      "かんじ",
      "かんち",
      "がんじ",
      "かんず"
    ],
    "ans": 0,
    "meaning": "Huruf Kanji (Tolong ajari cara baca kanji ini).",
    "onyomi": "カン・ジ",
    "kunyomi": "あざな",
    "trap_info": "Dibaca 'かんじ'. Jebakan tenten: かんち (tanpa dakuten), がんじ (dakuten di depan), かんず."
  },
  {
    "id": "n4_yomi_3",
    "level": "N4",
    "type": "yomi",
    "kanji": "有・名",
    "sentence": "京都には 【有名】な お寺が 多いです。",
    "target": "【有名】",
    "prompt": "Kata 【有名】 dibaca apa dalam hiragana?",
    "opts": [
      "ゆうめい",
      "ゆめい",
      "ゆうめ",
      "ゆめ"
    ],
    "ans": 0,
    "meaning": "Terkenal (Di Kyoto banyak kuil yang terkenal).",
    "onyomi": "ユウ・メイ",
    "kunyomi": "あ・る, な",
    "trap_info": "Dibaca 'ゆうめい' (kedua kanji memiliki bunyi panjang: ゆう + めい). Jebakan: ゆめい (tanpa u), ゆめ = mimpi."
  },
  {
    "id": "n4_yomi_4",
    "level": "N4",
    "type": "yomi",
    "kanji": "旅・行",
    "sentence": "来週 北海道へ 【旅行】に 行きます。",
    "target": "【旅行】",
    "prompt": "Kata 【旅行】 dibaca apa dalam hiragana?",
    "opts": [
      "りょこう",
      "りょこ",
      "りょうこう",
      "りょうこ"
    ],
    "ans": 0,
    "meaning": "Traveling / Piknik (Minggu depan pergi liburan ke Hokkaido).",
    "onyomi": "リョ・コウ",
    "kunyomi": "たび, い・く",
    "trap_info": "Dibaca 'りょこう' (huruf pertama 'りょ' pendek, huruf kedua 'こう' bunyi panjang). Jebakan: りょうこう, りょこ."
  },
  {
    "id": "n4_yomi_5",
    "level": "N4",
    "type": "yomi",
    "kanji": "自・転・車",
    "sentence": "駅まで 【自転車】で １０分です。",
    "target": "【自転車】",
    "prompt": "Kata 【自転車】 dibaca apa dalam hiragana?",
    "opts": [
      "じてんしゃ",
      "じでんしゃ",
      "じてんさ",
      "ちてんしゃ"
    ],
    "ans": 0,
    "meaning": "Sepeda (Pergi ke stasiun naik sepeda 10 menit).",
    "onyomi": "ジ・テン・シャ",
    "kunyomi": "みずか・ら, ころ・がる, くるま",
    "trap_info": "Dibaca 'じてんしゃ'. Jebakan tenten: じでんしゃ (den = 電), ちてんしゃ (tanpa tenten ji)."
  },
  {
    "id": "n4_yomi_6",
    "level": "N4",
    "type": "yomi",
    "kanji": "産・業",
    "sentence": "日本の 【産業】について 勉強します。",
    "target": "【産業】",
    "prompt": "Kata 【産業】 dibaca apa dalam hiragana?",
    "opts": [
      "さんぎょう",
      "さんきょう",
      "ざんぎょう",
      "さんぎょ"
    ],
    "ans": 0,
    "meaning": "Industri (Belajar mengenai industri Jepang).",
    "onyomi": "サン・ギョウ",
    "kunyomi": "う・む / わざ",
    "trap_info": "産業 dibaca 'さんぎょう' (bunyi panjang). Jebakan: ざんぎょう (残業 = lembur), さんぎょ (bunyi pendek salah)."
  },
  {
    "id": "n4_yomi_7",
    "level": "N4",
    "type": "yomi",
    "kanji": "病・院",
    "sentence": "熱が あるので 【病院】へ 行きます。",
    "target": "【病院】",
    "prompt": "Kata 【病院】 dibaca apa dalam hiragana?",
    "opts": [
      "びょういん",
      "びょいん",
      "びよういん",
      "びょうえん"
    ],
    "ans": 0,
    "meaning": "Rumah Sakit (Karena demam, saya pergi ke rumah sakit).",
    "onyomi": "ビョウ・イン",
    "kunyomi": "やま・い",
    "trap_info": "Rumah sakit dibaca 'びょういん' (yoon kecil ょ bunyi panjang). AWAS JEBAKAN: 'びよういん' adalah 美容院 (salon kecantikan)!"
  },
  {
    "id": "n4_yomi_8",
    "level": "N4",
    "type": "yomi",
    "kanji": "美・容・院",
    "sentence": "髪を 短く 切るために 【美容院】へ 行きました。",
    "target": "【美容院】",
    "prompt": "Kata 【美容院】 dibaca apa dalam hiragana?",
    "opts": [
      "びよういん",
      "びょういん",
      "びよえん",
      "びょえん"
    ],
    "ans": 0,
    "meaning": "Salon Kecantikan / Barbershop (Pergi ke salon untuk potong rambut).",
    "onyomi": "ビ・ヨウ・イン",
    "kunyomi": "うつく・しい",
    "trap_info": "Salon dibaca 'びよういん' (huruf よ besar!). Lawannya: 病院 (びょういん = rumah sakit, huruf ょ kecil)."
  },
  {
    "id": "n4_yomi_9",
    "level": "N4",
    "type": "yomi",
    "kanji": "医・者",
    "sentence": "親切な 【医者】に 診てもらいました。",
    "target": "【医者】",
    "prompt": "Kata 【医者】 dibaca apa dalam hiragana?",
    "opts": [
      "いしゃ",
      "いじゃ",
      "いさ",
      "いしゃあ"
    ],
    "ans": 0,
    "meaning": "Dokter (Diperiksa oleh dokter yang ramah).",
    "onyomi": "イ・シャ",
    "kunyomi": "もの",
    "trap_info": "Dibaca 'いしゃ'. Jebakan tenten: いじゃ, いさ."
  },
  {
    "id": "n4_yomi_10",
    "level": "N4",
    "type": "yomi",
    "kanji": "計・画",
    "sentence": "夏休みの 【計画】を 立てます。",
    "target": "【計画】",
    "prompt": "Kata 【計画】 dibaca apa dalam hiragana?",
    "opts": [
      "けいかく",
      "けいがく",
      "けいかわ",
      "けかく"
    ],
    "ans": 0,
    "meaning": "Rencana (Menyusun rencana liburan musim panas).",
    "onyomi": "ケイ・カク",
    "kunyomi": "はか・る / え",
    "trap_info": "計画 dibaca 'けいかく' (bunyi panjang けい tanpa tenten pada か). Jebakan: けいがく (salah tenten), けかく (hilang い)."
  },
  {
    "id": "n4_yomi_11",
    "level": "N4",
    "type": "yomi",
    "kanji": "社・員",
    "sentence": "この 工場の 【社員】は ５００人です。",
    "target": "【社員】",
    "prompt": "Kata 【社員】 dibaca apa dalam hiragana?",
    "opts": [
      "しゃいん",
      "さいん",
      "しゃえん",
      "しゃい"
    ],
    "ans": 0,
    "meaning": "Pegawai / Karyawan (Karyawan pabrik ini berjumlah 500 orang).",
    "onyomi": "シャ・イン",
    "kunyomi": "やしろ",
    "trap_info": "Dibaca 'しゃいん'. Jebakan: さいん, しゃえん."
  },
  {
    "id": "n4_yomi_12",
    "level": "N4",
    "type": "yomi",
    "kanji": "店・員",
    "sentence": "デパートの 【店員】が 案内してくれました。",
    "target": "【店員】",
    "prompt": "Kata 【店員】 dibaca apa dalam hiragana?",
    "opts": [
      "てんいん",
      "みせいん",
      "てんえん",
      "でんいん"
    ],
    "ans": 0,
    "meaning": "Pelayan Toko (Pegawai department store memandu saya).",
    "onyomi": "テン・イン",
    "kunyomi": "みせ",
    "trap_info": "Dibaca on'yomi 'てんいん'. 'みせいん' adalah jebakan kun'yomi campur aduk."
  },
  {
    "id": "n4_yomi_13",
    "level": "N4",
    "type": "yomi",
    "kanji": "教・室",
    "sentence": "授業の 後で 【教室】を 掃除します。",
    "target": "【教室】",
    "prompt": "Kata 【教室】 dibaca apa dalam hiragana?",
    "opts": [
      "きょうしつ",
      "きょしつ",
      "きょうしち",
      "きょうじつ"
    ],
    "ans": 0,
    "meaning": "Ruang Kelas (Membersihkan kelas setelah pelajaran selesai).",
    "onyomi": "キョウ・シツ",
    "kunyomi": "おし・える, むろ",
    "trap_info": "Dibaca 'きょうしつ' (vokal panjang きょう). Jebakan: きょしつ, きょうしち."
  },
  {
    "id": "n4_yomi_14",
    "level": "N4",
    "type": "yomi",
    "kanji": "試・験",
    "sentence": "明日の 【試験】は ９時に 始まります。",
    "target": "【試験】",
    "prompt": "Kata 【試験】 dibaca apa dalam hiragana?",
    "opts": [
      "しけん",
      "じけん",
      "しげん",
      "しかん"
    ],
    "ans": 0,
    "meaning": "Ujian / Tes (Ujian besok dimulai pukul 9).",
    "onyomi": "シ・ケン",
    "kunyomi": "こころ・みる, ため・す",
    "trap_info": "Dibaca 'しけん'. Jebakan dakuten: じけん = 事件 (kasus/insiden kriminal), しげん = 資源 (sumber daya)."
  },
  {
    "id": "n4_yomi_15",
    "level": "N4",
    "type": "yomi",
    "kanji": "質・問",
    "sentence": "分からない ことが あったら 【質問】してください。",
    "target": "【質問】",
    "prompt": "Kata 【質問】 dibaca apa dalam hiragana?",
    "opts": [
      "しつもん",
      "しつぶん",
      "じつもん",
      "しちもん"
    ],
    "ans": 0,
    "meaning": "Pertanyaan (Jika ada hal yang tidak dimengerti, silakan bertanya).",
    "onyomi": "シツ・モン",
    "kunyomi": "と・う",
    "trap_info": "Dibaca 'しつもん'. Jebakan: しつぶん, じつもん."
  },
  {
    "id": "n4_yomi_16",
    "level": "N4",
    "type": "yomi",
    "kanji": "問・題",
    "sentence": "この 【問題】は 少し 難しいです。",
    "target": "【問題】",
    "prompt": "Kata 【問題】 dibaca apa dalam hiragana?",
    "opts": [
      "もんだい",
      "もんたい",
      "とんだい",
      "ぶんだい"
    ],
    "ans": 0,
    "meaning": "Soal / Masalah (Soal ini agak sulit).",
    "onyomi": "モン・ダイ",
    "kunyomi": "と・う",
    "trap_info": "Dibaca 'もんだい'. Jebakan dakuten: もんたい (tanpa tenten)."
  },
  {
    "id": "n4_yomi_17",
    "level": "N4",
    "type": "yomi",
    "kanji": "意・味",
    "sentence": "この 言葉の 【意味】を 調べます。",
    "target": "【意味】",
    "prompt": "Kata 【意味】 dibaca apa dalam hiragana?",
    "opts": [
      "いみ",
      "いあじ",
      "おもみ",
      "いまい"
    ],
    "ans": 0,
    "meaning": "Arti / Makna (Mencari arti dari kata ini).",
    "onyomi": "イ・ミ",
    "kunyomi": "あじ, あじ・わう",
    "trap_info": "Dibaca on'yomi 'いみ'. Jebakan kun'yomi: いあじ (あじ = rasa)."
  },
  {
    "id": "n4_yomi_18",
    "level": "N4",
    "type": "yomi",
    "kanji": "写・真",
    "sentence": "家族の 【写真】を 手帳に 入れています。",
    "target": "【写真】",
    "prompt": "Kata 【写真】 dibaca apa dalam hiragana?",
    "opts": [
      "しゃしん",
      "さしん",
      "しゃじん",
      "しゃちん"
    ],
    "ans": 0,
    "meaning": "Foto (Menyimpan foto keluarga di dalam agenda).",
    "onyomi": "シャ・シン",
    "kunyomi": "うつ・す, ま",
    "trap_info": "Dibaca 'しゃしん'. Jebakan pelafalan: さしん, しゃじん."
  },
  {
    "id": "n4_yomi_19",
    "level": "N4",
    "type": "yomi",
    "kanji": "映・画",
    "sentence": "日曜日、映画館で 【映画】を 見ました。",
    "target": "【映画】",
    "prompt": "Kata 【映画】 dibaca apa dalam hiragana?",
    "opts": [
      "えいが",
      "えいか",
      "えが",
      "ええが"
    ],
    "ans": 0,
    "meaning": "Film / Bioskop (Hari Minggu menonton film di bioskop).",
    "onyomi": "エイ・ガ",
    "kunyomi": "うつ・る, えが・く",
    "trap_info": "Dibaca 'えいが'. Jebakan dakuten: えいか (tanpa tenten pada が)."
  },
  {
    "id": "n4_yomi_20",
    "level": "N4",
    "type": "yomi",
    "kanji": "音・楽",
    "sentence": "部屋で クラシック【音楽】を 聞きます。",
    "target": "【音楽】",
    "prompt": "Kata 【音楽】 dibaca apa dalam hiragana?",
    "opts": [
      "おんがく",
      "おんらく",
      "おとがく",
      "おんかく"
    ],
    "ans": 0,
    "meaning": "Musik (Mendengarkan musik klasik di kamar).",
    "onyomi": "オン・ガク",
    "kunyomi": "おと, たの・しい",
    "trap_info": "Dibaca 'おんがく'. Jebakan: おんらく (on'yomi ganda らく), おとがく (kun'yomi campur)."
  },
  {
    "id": "n4_yomi_21",
    "level": "N4",
    "type": "yomi",
    "kanji": "歌",
    "sentence": "日本の アニメの 歌を 【歌います】。",
    "target": "【歌います】",
    "prompt": "Kata 【歌います】 dibaca apa dalam hiragana?",
    "opts": [
      "うたいます",
      "おどります",
      "うたえます",
      "なきます"
    ],
    "ans": 0,
    "meaning": "Bernyanyi (Menyanyikan lagu anime Jepang).",
    "onyomi": "カ",
    "kunyomi": "うた, うた・う",
    "trap_info": "Dibaca 'うたいます'. おどります = 踊ります (menari), なきます = 鳴きます (menangis/berkicau)."
  },
  {
    "id": "n4_yomi_22",
    "level": "N4",
    "type": "yomi",
    "kanji": "始",
    "sentence": "午後１時から 会議を 【始めます】。",
    "target": "【始めます】",
    "prompt": "Kata 【始めます】 dibaca apa dalam hiragana?",
    "opts": [
      "はじめます",
      "おわります",
      "つづけます",
      "あけます"
    ],
    "ans": 0,
    "meaning": "Memulai (Memulai rapat mulai pukul 1 siang).",
    "onyomi": "シ",
    "kunyomi": "はじ・める, はじ・まる",
    "trap_info": "Dibaca 'はじめます' (transitif / memulai). おわります = 終わります (selesai), つづけます = 続けます (melanjutkan)."
  },
  {
    "id": "n4_yomi_23",
    "level": "N4",
    "type": "yomi",
    "kanji": "終",
    "sentence": "今日の アルバイトは ８時に 【終わります】。",
    "target": "【終わります】",
    "prompt": "Kata 【終わります】 dibaca apa dalam hiragana?",
    "opts": [
      "おわります",
      "はじめます",
      "とまります",
      "やみます"
    ],
    "ans": 0,
    "meaning": "Selesai / Berakhir (Kerja paruh waktu hari ini selesai jam 8).",
    "onyomi": "シュウ",
    "kunyomi": "お・わる, お・える",
    "trap_info": "Dibaca 'おわります'. はじめます = 始めます (mulai), とまります = 止まります (berhenti)."
  },
  {
    "id": "n4_yomi_24",
    "level": "N4",
    "type": "yomi",
    "kanji": "貸",
    "sentence": "友達に 傘を 【貸しました】。",
    "target": "【貸しました】",
    "prompt": "Kata 【貸しました】 dibaca apa dalam hiragana?",
    "opts": [
      "かしました",
      "かりました",
      "かえしました",
      "あずけました"
    ],
    "ans": 0,
    "meaning": "Meminjamkan (Meminjamkan payung kepada teman).",
    "onyomi": "タイ",
    "kunyomi": "か・す",
    "trap_info": "貸します = かします (MEMINJAMKAN ke orang lain). Lawan katanya: 借ります = かります (MEMINJAM dari orang lain). Ini jebakan klasik ujian!"
  },
  {
    "id": "n4_yomi_25",
    "level": "N4",
    "type": "yomi",
    "kanji": "借",
    "sentence": "図書館から 辞書を 【借りました】。",
    "target": "【借りました】",
    "prompt": "Kata 【借りました】 dibaca apa dalam hiragana?",
    "opts": [
      "かりました",
      "かしました",
      "かえしました",
      "もらいました"
    ],
    "ans": 0,
    "meaning": "Meminjam (Meminjam kamus dari perpustakaan).",
    "onyomi": "シャク",
    "kunyomi": "か・りる",
    "trap_info": "借ります = かります (MEMINJAM). Jangan tertukar dengan 貸します = かします (meminjamkan)."
  },
  {
    "id": "n4_yomi_26",
    "level": "N4",
    "type": "yomi",
    "kanji": "運・転",
    "sentence": "車を 【運転】することが できますか。",
    "target": "【運転】",
    "prompt": "Kata 【運転】 dibaca apa dalam hiragana?",
    "opts": [
      "うんてん",
      "うんでん",
      "ゆんてん",
      "うんどう"
    ],
    "ans": 0,
    "meaning": "Menyetir / Mengemudi (Apakah kamu bisa menyetir mobil?).",
    "onyomi": "ウン・テン",
    "kunyomi": "はこ・ぶ, ころ・がる",
    "trap_info": "Dibaca 'うんてん'. Jebakan: うんでん (salah tenten), うんどう = 運動 (olahraga)."
  },
  {
    "id": "n4_yomi_27",
    "level": "N4",
    "type": "yomi",
    "kanji": "運・動",
    "sentence": "健康の ために 毎朝 【運動】します。",
    "target": "【運動】",
    "prompt": "Kata 【運動】 dibaca apa dalam hiragana?",
    "opts": [
      "うんどう",
      "うんど",
      "ゆんどう",
      "うんてん"
    ],
    "ans": 0,
    "meaning": "Olahraga (Setiap pagi berolahraga demi kesehatan).",
    "onyomi": "ウン・ドウ",
    "kunyomi": "はこ・ぶ, うご・く",
    "trap_info": "Dibaca 'うんどう' (vokal panjang どう). Jebakan: うんど, うんてん = 運転 (menyetir)."
  },
  {
    "id": "n4_yomi_28",
    "level": "N4",
    "type": "yomi",
    "kanji": "空・港",
    "sentence": "成田【空港】まで バスで 行きます。",
    "target": "【空港】",
    "prompt": "Kata 【空港】 dibaca apa dalam hiragana?",
    "opts": [
      "くうこう",
      "くうこ",
      "くこう",
      "くうごう"
    ],
    "ans": 0,
    "meaning": "Bandara (Pergi ke Bandara Narita naik bus).",
    "onyomi": "クウ・コウ",
    "kunyomi": "そら, みなと",
    "trap_info": "Dibaca 'くうこう' (keduanya vokal panjang: くう + こう). Jebakan: くうこ, くこう."
  },
  {
    "id": "n4_yomi_29",
    "level": "N4",
    "type": "yomi",
    "kanji": "銀・行",
    "sentence": "【銀行】で お金を 引き出します。",
    "target": "【銀行】",
    "prompt": "Kata 【銀行】 dibaca apa dalam hiragana?",
    "opts": [
      "ぎんこう",
      "きんこう",
      "ぎんこ",
      "ぎんごう"
    ],
    "ans": 0,
    "meaning": "Bank (Menarik uang di bank).",
    "onyomi": "ギン・コウ",
    "kunyomi": "しろがね, い・く",
    "trap_info": "Dibaca 'ぎんこう'. Jebakan: きんこう, ぎんこ."
  },
  {
    "id": "n4_yomi_30",
    "level": "N4",
    "type": "yomi",
    "kanji": "図・書・館",
    "sentence": "大学の 【図書館】で レポートを 書きます。",
    "target": "【図書館】",
    "prompt": "Kata 【図書館】 dibaca apa dalam hiragana?",
    "opts": [
      "としょかん",
      "ずしょかん",
      "としょけん",
      "としょげん"
    ],
    "ans": 0,
    "meaning": "Perpustakaan (Menulis laporan di perpustakaan kampus).",
    "onyomi": "ト・ショ・カン",
    "kunyomi": "はか・る, か・く",
    "trap_info": "Dibaca 'としょかん'. Kanji 図 memiliki on'yomi と & ず (misal 地図 = ちず), namun di 図書館 dibaca 'と'!"
  },
  {
    "id": "n4_yomi_31",
    "level": "N4",
    "type": "yomi",
    "kanji": "便・利",
    "sentence": "地下鉄は 速くて とても 【便利】です。",
    "target": "【便利】",
    "prompt": "Kata 【便利】 dibaca apa dalam hiragana?",
    "opts": [
      "べんり",
      "びんり",
      "べんりん",
      "ふべん"
    ],
    "ans": 0,
    "meaning": "Praktis (Kereta bawah tanah cepat dan sangat praktis).",
    "onyomi": "ベン・リ",
    "kunyomi": "たよ・り, き・く",
    "trap_info": "Dibaca 'べんり'. ふべん = 不便 (tidak praktis)."
  },
  {
    "id": "n4_yomi_32",
    "level": "N4",
    "type": "yomi",
    "kanji": "不・便",
    "sentence": "駅から 遠いので 少し 【不便】です。",
    "target": "【不便】",
    "prompt": "Kata 【不便】 dibaca apa dalam hiragana?",
    "opts": [
      "ふべん",
      "ふびん",
      "ぶべん",
      "べんり"
    ],
    "ans": 0,
    "meaning": "Tidak Praktis / Repot (Agak tidak praktis karena jauh dari stasiun).",
    "onyomi": "フ・ベン",
    "kunyomi": "ふべん",
    "trap_info": "Dibaca 'ふべん'. Prefix 不 dibaca 'ふ'. Jebakan: ふびん, べんり = 便利."
  },
  {
    "id": "n4_yomi_33",
    "level": "N4",
    "type": "yomi",
    "kanji": "親・切",
    "sentence": "日本の 方は とても 【親切】でした。",
    "target": "【親切】",
    "prompt": "Kata 【親切】 dibaca apa dalam hiragana?",
    "opts": [
      "しんせつ",
      "しんきり",
      "おやせつ",
      "しんぜつ"
    ],
    "ans": 0,
    "meaning": "Ramah / Baik Hati (Orang-orang Jepang sangat ramah).",
    "onyomi": "シン・セツ",
    "kunyomi": "おや, した・しい, き・る",
    "trap_info": "Dibaca on'yomi 'しんせつ'. 切る = きる (memotong), tapi di 親切 dibaca 'せつ'."
  },
  {
    "id": "n4_yomi_34",
    "level": "N4",
    "type": "yomi",
    "kanji": "大・切",
    "sentence": "これは 母の 【大切】な 時計です。",
    "target": "【大切】",
    "prompt": "Kata 【大切】 dibaca apa dalam hiragana?",
    "opts": [
      "たいせつ",
      "おおきり",
      "だいせつ",
      "たいぜつ"
    ],
    "ans": 0,
    "meaning": "Penting / Berharga (Ini adalah jam tangan berharga milik ibu).",
    "onyomi": "タイ・セツ",
    "kunyomi": "おお・きい, き・る",
    "trap_info": "Dibaca 'たいせつ'. Jebakan: だいせつ, おおきり."
  },
  {
    "id": "n4_yomi_35",
    "level": "N4",
    "type": "yomi",
    "kanji": "心・配",
    "sentence": "テストの 結果を 【心配】しています。",
    "target": "【心配】",
    "prompt": "Kata 【心配】 dibaca apa dalam hiragana?",
    "opts": [
      "しんぱい",
      "しんはい",
      "こころはい",
      "しんばい"
    ],
    "ans": 0,
    "meaning": "Khawatir (Khawatir akan hasil ujian).",
    "onyomi": "シン・パイ",
    "kunyomi": "こころ, くば・る",
    "trap_info": "Dibaca 'しんぱい' (huruf kedua berubah handakuten ぱ). Jebakan: しんはい, こころはい."
  },
  {
    "id": "n4_yomi_36",
    "level": "N4",
    "type": "yomi",
    "kanji": "考",
    "sentence": "将来の 夢について よく 【考えます】。",
    "target": "【考えます】",
    "prompt": "Kata 【考えます】 dibaca apa dalam hiragana?",
    "opts": [
      "かんがえます",
      "おもいます",
      "おぼえます",
      "しらべます"
    ],
    "ans": 0,
    "meaning": "Memikirkan / Berpikir (Sering memikirkan tentang impian masa depan).",
    "onyomi": "コウ",
    "kunyomi": "かんが・える",
    "trap_info": "Dibaca 'かんがえます'. おもいます = 思います (berpendapat/merasa), おぼえます = 覚えます (mengingat), しらべます = 調べます (menyelidiki)."
  },
  {
    "id": "n4_yomi_37",
    "level": "N4",
    "type": "yomi",
    "kanji": "作",
    "sentence": "日曜日に カレーを 【作りました】。",
    "target": "【作りました】",
    "prompt": "Kata 【作りました】 dibaca apa dalam hiragana?",
    "opts": [
      "つくりました",
      "つかいました",
      "はたらきました",
      "とりました"
    ],
    "ans": 0,
    "meaning": "Membuat (Membuat kari pada hari Minggu).",
    "onyomi": "サク, サ",
    "kunyomi": "つく・る",
    "trap_info": "作ります = つくります (membuat). つかいます = 使います (memakai), はたらきます = 働きます (bekerja)."
  },
  {
    "id": "n4_yomi_38",
    "level": "N4",
    "type": "yomi",
    "kanji": "使",
    "sentence": "料理で 包丁を 【使います】。",
    "target": "【使います】",
    "prompt": "Kata 【使います】 dibaca apa dalam hiragana?",
    "opts": [
      "つかいます",
      "つくります",
      "はたらきます",
      "ならいます"
    ],
    "ans": 0,
    "meaning": "Menggunakan / Memakai (Menggunakan pisau dalam memasak).",
    "onyomi": "シ",
    "kunyomi": "つか・う",
    "trap_info": "使います = つかいます (menggunakan). Jangan tertukar dengan 作ります = つくります (membuat)."
  },
  {
    "id": "n4_yomi_39",
    "level": "N4",
    "type": "yomi",
    "kanji": "働",
    "sentence": "自動車の 工場で 【働いています】。",
    "target": "【働いています】",
    "prompt": "Kata 【働いています】 dibaca apa dalam hiragana?",
    "opts": [
      "はたらいています",
      "うごいています",
      "つかっています",
      "つくっています"
    ],
    "ans": 0,
    "meaning": "Bekerja (Sedang bekerja di pabrik mobil).",
    "onyomi": "ドウ",
    "kunyomi": "はたら・く",
    "trap_info": "働きます = はたらきます (bekerja). うごきます = 動きます (bergerak - tanpa radikal orang)."
  },
  {
    "id": "n4_yomi_40",
    "level": "N4",
    "type": "yomi",
    "kanji": "急",
    "sentence": "約束の 時間に 遅れそうなので 【急ぎます】。",
    "target": "【急ぎます】",
    "prompt": "Kata 【急ぎます】 dibaca apa dalam hiragana?",
    "opts": [
      "いそぎます",
      "はしります",
      "すすみます",
      "あわてます"
    ],
    "ans": 0,
    "meaning": "Buru-buru / Cepat-cepat (Buru-buru karena hampir terlambat janji temu).",
    "onyomi": "キュウ",
    "kunyomi": "いそ・ぐ",
    "trap_info": "Dibaca 'いそぎます'. はしります = 走ります (berlari), すすみます = 進みます (maju)."
  },
  {
    "id": "n4_yomi_41",
    "level": "N4",
    "type": "yomi",
    "kanji": "忘",
    "sentence": "電車に 傘を 【忘れました】。",
    "target": "【忘れました】",
    "prompt": "Kata 【忘れました】 dibaca apa dalam hiragana?",
    "opts": [
      "わすれました",
      "おぼえました",
      "なくしました",
      "すてました"
    ],
    "ans": 0,
    "meaning": "Lupa / Ketinggalan (Payung saya ketinggalan di kereta).",
    "onyomi": "ボウ",
    "kunyomi": "わす・れる",
    "trap_info": "Dibaca 'わすれました'. おぼえました = 覚えました (mengingat), なくしました = 無くしました (menghilangkan)."
  },
  {
    "id": "n4_yomi_42",
    "level": "N4",
    "type": "yomi",
    "kanji": "降",
    "sentence": "次の バス停で 【降ります】。",
    "target": "【降ります】",
    "prompt": "Kata 【降ります】 (turun dari bus) dibaca apa dalam hiragana?",
    "opts": [
      "おります",
      "ふります",
      "のります",
      "とまります"
    ],
    "ans": 0,
    "meaning": "Turun (Turun di halte bus berikutnya).",
    "onyomi": "コウ",
    "kunyomi": "お・りる, ふ・る",
    "trap_info": "Turun dari kendaraan dibaca 'おります'. Kalau hujan/salju turun baru dibaca 'ふります' (雨が降る). Lawan katanya: のります = 乗ります (naik kendaraan)."
  },
  {
    "id": "n4_yomi_43",
    "level": "N4",
    "type": "yomi",
    "kanji": "乗",
    "sentence": "新幹線に 【乗って】 大阪へ 行きます。",
    "target": "【乗って】",
    "prompt": "Kata 【乗って】 dibaca apa dalam hiragana?",
    "opts": [
      "のって",
      "おりて",
      "のぼって",
      "はしって"
    ],
    "ans": 0,
    "meaning": "Naik (Naik Shinkansen pergi ke Osaka).",
    "onyomi": "ジョウ",
    "kunyomi": "の・る, の・せる",
    "trap_info": "Dibaca 'のって' (乗る = naik kendaraan). おりて = 降りて (turun), のぼって = 登って/上って (mendaki/naik tangga)."
  },
  {
    "id": "n4_yomi_44",
    "level": "N4",
    "type": "yomi",
    "kanji": "重",
    "sentence": "この 辞書は とても 【重い】です。",
    "target": "【重い】",
    "prompt": "Kata 【重い】 dibaca apa dalam hiragana?",
    "opts": [
      "おもい",
      "かるい",
      "あつい",
      "くらい"
    ],
    "ans": 0,
    "meaning": "Berat (Kamus ini sangat berat).",
    "onyomi": "ジュウ, チョウ",
    "kunyomi": "おも・い, かさ・なる",
    "trap_info": "Dibaca 'おもい'. Lawan katanya: かるい = 軽い (ringan)."
  },
  {
    "id": "n4_yomi_45",
    "level": "N4",
    "type": "yomi",
    "kanji": "軽",
    "sentence": "最新の ノートパソコンは とても 【軽い】です。",
    "target": "【軽い】",
    "prompt": "Kata 【軽い】 dibaca apa dalam hiragana?",
    "opts": [
      "かるい",
      "おもい",
      "ひろい",
      "せまい"
    ],
    "ans": 0,
    "meaning": "Ringan (Laptop model terbaru sangat ringan).",
    "onyomi": "ケイ",
    "kunyomi": "かる・い, かろ・やか",
    "trap_info": "Dibaca 'かるい'. おもい = 重い (berat), ひろい = 広い (luas), せまい = 狭い (sempit)."
  },
  {
    "id": "n4_hyouki_1",
    "level": "N4",
    "type": "hyouki",
    "kanji": "勉強",
    "sentence": "毎晩 日本語を 【べんきょう】します。",
    "target": "【べんきょう】",
    "prompt": "Kata 【べんきょう】 ditulis dengan kanji yang mana?",
    "opts": [
      "勉強",
      "勉弱",
      "勤強",
      "勤勉"
    ],
    "ans": 0,
    "meaning": "Belajar (Setiap malam belajar bahasa Jepang).",
    "onyomi": "ベン・キョウ",
    "kunyomi": "つと・める, つよ・い",
    "trap_info": "勉強 = belajar. Jebakan lookalike: 勉弱 (弱 = lemah bukannya 強 kuat), 勤強 (勤 = kerja bukannya 勉), 勤勉 (rajin)."
  },
  {
    "id": "n4_hyouki_2",
    "level": "N4",
    "type": "hyouki",
    "kanji": "漢字",
    "sentence": "難しい 【かんじ】を 覚えます。",
    "target": "【かんじ】",
    "prompt": "Kata 【かんじ】 ditulis dengan kanji yang mana?",
    "opts": [
      "漢字",
      "漢子",
      "漢時",
      "寒字"
    ],
    "ans": 0,
    "meaning": "Huruf Kanji (Menghafal kanji yang sulit).",
    "onyomi": "カン・ジ",
    "kunyomi": "あざな",
    "trap_info": "漢字 (Huruf Han). Jebakan: 漢子 (子 = anak), 漢時 (時 = jam/waktu), 寒字 (寒 = dingin)."
  },
  {
    "id": "n4_hyouki_3",
    "level": "N4",
    "type": "hyouki",
    "kanji": "有名",
    "sentence": "あの方は とても 【ゆうめい】な 作家です。",
    "target": "【ゆうめい】",
    "prompt": "Kata 【ゆうめい】 ditulis dengan kanji yang mana?",
    "opts": [
      "有名",
      "又名",
      "有命",
      "友名"
    ],
    "ans": 0,
    "meaning": "Terkenal (Beliau adalah pengarang yang sangat terkenal).",
    "onyomi": "ユウ・メイ",
    "kunyomi": "あ・る, な",
    "trap_info": "有名 (Memiliki nama = terkenal). Jebakan visual mirip: 又名, 有命 (命 = nyawa), 友名 (友 = teman)."
  },
  {
    "id": "n4_hyouki_4",
    "level": "N4",
    "type": "hyouki",
    "kanji": "旅行",
    "sentence": "家族で 九州へ 【りょこう】します。",
    "target": "【りょこう】",
    "prompt": "Kata 【りょこう】 ditulis dengan kanji yang mana?",
    "opts": [
      "旅行",
      "旅成",
      "族行",
      "旅作"
    ],
    "ans": 0,
    "meaning": "Traveling (Traveling ke Kyushu bersama keluarga).",
    "onyomi": "リョ・コウ",
    "kunyomi": "たび, い・く",
    "trap_info": "旅行 = jalan-jalan. Jebakan visual radikal 方: 族行 (族 = klan/keluarga), 旅成, 旅作."
  },
  {
    "id": "n4_hyouki_5",
    "level": "N4",
    "type": "hyouki",
    "kanji": "自転車",
    "sentence": "駅まで 【じてんしゃ】で 通います。",
    "target": "【じてんしゃ】",
    "prompt": "Kata 【じてんしゃ】 ditulis dengan kanji yang mana?",
    "opts": [
      "自転車",
      "自転東",
      "白転車",
      "目転車"
    ],
    "ans": 0,
    "meaning": "Sepeda (Pergi-pulang ke stasiun naik sepeda).",
    "onyomi": "ジ・テン・シャ",
    "kunyomi": "くるま",
    "trap_info": "自転車 = sepeda. Jebakan kembar visual: 白転車 (白 = putih bukannya 自 diri), 自転東 (東 = timur bukannya 車 roda/mobil)."
  },
  {
    "id": "n4_hyouki_6",
    "level": "N4",
    "type": "hyouki",
    "kanji": "病院",
    "sentence": "大きな 【びょういん】で 検査を 受けます。",
    "target": "【びょういん】",
    "prompt": "Kata 【びょういん】 ditulis dengan kanji yang mana?",
    "opts": [
      "病院",
      "病完",
      "痛院",
      "病堂"
    ],
    "ans": 0,
    "meaning": "Rumah Sakit (Menjalani pemeriksaan di RS besar).",
    "onyomi": "ビョウ・イン",
    "kunyomi": "やま・い",
    "trap_info": "病院 = rumah sakit. Jebakan visual: 病完 (完 = sempurna bukannya 院 gedung), 痛院 (痛 = sakit nyeri)."
  },
  {
    "id": "n4_hyouki_7",
    "level": "N4",
    "type": "hyouki",
    "kanji": "医者",
    "sentence": "親切な 【いしゃ】に 診てもらいました。",
    "target": "【いしゃ】",
    "prompt": "Kata 【いしゃ】 (dokter) ditulis dengan kanji yang mana?",
    "opts": [
      "医者",
      "医考",
      "区者",
      "臣者"
    ],
    "ans": 0,
    "meaning": "Dokter (Diperiksa oleh dokter yang baik hati).",
    "onyomi": "イ・シャ",
    "kunyomi": "もの",
    "trap_info": "医者 = dokter. Jebakan bentuk mirip: 医考 (考 = berpikir bukannya 者 orang), 区者 (区 = distrik/area)."
  },
  {
    "id": "n4_hyouki_8",
    "level": "N4",
    "type": "hyouki",
    "kanji": "経験",
    "sentence": "日本での 【けいけん】は 大切です。",
    "target": "【けいけん】",
    "prompt": "Penulisan kanji yang tepat untuk 【けいけん】 adalah...",
    "opts": [
      "経験",
      "経険",
      "軽験",
      "経検"
    ],
    "ans": 0,
    "meaning": "Pengalaman (Pengalaman di Jepang sangat berharga).",
    "onyomi": "ケイ・ケン",
    "kunyomi": "へ・る",
    "trap_info": "経験 (けいけん) memakai 経 (mengalami/melewati) + 験 (uji/bukti). Jebakan lookalike: 険 (bahaya), 軽 (ringan), 検 (periksa)."
  },
  {
    "id": "n4_hyouki_9",
    "level": "N4",
    "type": "hyouki",
    "kanji": "社員",
    "sentence": "あの 【しゃいん】は とても 真面目です。",
    "target": "【しゃいん】",
    "prompt": "Kata 【しゃいん】 (pegawai) ditulis dengan kanji yang mana?",
    "opts": [
      "社員",
      "社買",
      "社貝",
      "土員"
    ],
    "ans": 0,
    "meaning": "Karyawan / Pegawai (Karyawan itu sangat rajin/sungguh-sungguh).",
    "onyomi": "シャ・イン",
    "kunyomi": "やしろ",
    "trap_info": "社員 = karyawan perusahaan. Jebakan visual bentuk mirip: 社買 (買 = beli), 社貝 (貝 = kerang), 土員."
  },
  {
    "id": "n4_hyouki_10",
    "level": "N4",
    "type": "hyouki",
    "kanji": "教室",
    "sentence": "【きょうしつ】の 窓を 開けてください。",
    "target": "【きょうしつ】",
    "prompt": "Kata 【きょうしつ】 (ruang kelas) ditulis dengan kanji yang mana?",
    "opts": [
      "教室",
      "教屋",
      "叫室",
      "教堂"
    ],
    "ans": 0,
    "meaning": "Ruang Kelas (Tolong buka jendela ruang kelas).",
    "onyomi": "キョウ・シツ",
    "kunyomi": "おし・える, むろ",
    "trap_info": "教室 = ruang mengajar. Jebakan: 教屋 (屋 = toko), 叫室 (叫 = berteriak), 教堂 (gereja)."
  },
  {
    "id": "n4_hyouki_11",
    "level": "N4",
    "type": "hyouki",
    "kanji": "試験",
    "sentence": "明日の 【しけん】は 難しそうです。",
    "target": "【しけん】",
    "prompt": "Kata 【しけん】 (ujian) ditulis dengan kanji yang mana?",
    "opts": [
      "試験",
      "試検",
      "式験",
      "試合"
    ],
    "ans": 0,
    "meaning": "Ujian (Ujian besok sepertinya sulit).",
    "onyomi": "シ・ケン",
    "kunyomi": "こころ・みる, ため・す",
    "trap_info": "試験 = ujian resmi. Jebakan radikal: 試検 (検 = memeriksa kayu/inspeksi), 式験 (式 = upacara/formula), 試合 (しあい = pertandingan olahraga)."
  },
  {
    "id": "n4_hyouki_12",
    "level": "N4",
    "type": "hyouki",
    "kanji": "質問",
    "sentence": "先生に 【しつもん】を しました。",
    "target": "【しつもん】",
    "prompt": "Kata 【しつもん】 (pertanyaan) ditulis dengan kanji yang mana?",
    "opts": [
      "質問",
      "質聞",
      "質間",
      "斤問"
    ],
    "ans": 0,
    "meaning": "Pertanyaan (Saya mengajukan pertanyaan kepada guru).",
    "onyomi": "シツ・モン",
    "kunyomi": "と・う",
    "trap_info": "質問 = pertanyaan (質 kualitas/sifat + 問 tanya). Jebakan gerbang 門: 質聞 (聞 = mendengar), 質間 (間 = ruang)."
  },
  {
    "id": "n4_hyouki_13",
    "level": "N4",
    "type": "hyouki",
    "kanji": "問題",
    "sentence": "この 【もんだい】は 複雑です。",
    "target": "【もんだい】",
    "prompt": "Kata 【もんだい】 (soal/masalah) ditulis dengan kanji yang mana?",
    "opts": [
      "問題",
      "聞題",
      "問頂",
      "門題"
    ],
    "ans": 0,
    "meaning": "Soal / Masalah (Masalah/soal ini rumit).",
    "onyomi": "モン・ダイ",
    "kunyomi": "と・う",
    "trap_info": "問題 = soal/persoalan. Jebakan mirip: 聞題 (聞 = mendengar bukannya 問 tanya), 門題 (gerbang tanpa mulut)."
  },
  {
    "id": "n4_hyouki_14",
    "level": "N4",
    "type": "hyouki",
    "kanji": "意味",
    "sentence": "辞書で 単語の 【いみ】を 調べます。",
    "target": "【いみ】",
    "prompt": "Kata 【いみ】 (arti/makna) ditulis dengan kanji yang mana?",
    "opts": [
      "意味",
      "音味",
      "意昧",
      "意口"
    ],
    "ans": 0,
    "meaning": "Arti / Makna (Mencari arti kosakata di kamus).",
    "onyomi": "イ・ミ",
    "kunyomi": "あじ",
    "trap_info": "意味 = arti. Jebakan kembar visual: 音味 (音 = bunyi bukannya 意 maksud), 意昧 (昧 = samar-samar garis atas pendek)."
  },
  {
    "id": "n4_hyouki_15",
    "level": "N4",
    "type": "hyouki",
    "kanji": "写真",
    "sentence": "記念に 【しゃしん】を 撮りましょう。",
    "target": "【しゃしん】",
    "prompt": "Kata 【しゃしん】 (foto) ditulis dengan kanji yang mana?",
    "opts": [
      "写真",
      "写直",
      "与真",
      "写具"
    ],
    "ans": 0,
    "meaning": "Foto (Mari mengambil foto sebagai kenang-kenangan).",
    "onyomi": "シャ・シン",
    "kunyomi": "うつ・す, まこと",
    "trap_info": "写真 = foto (merekam kebenaran). Jebakan kembar visual: 写直 (直 = lurus), 与真 (与 = memberi bukannya 写 copy)."
  },
  {
    "id": "n4_hyouki_16",
    "level": "N4",
    "type": "hyouki",
    "kanji": "映画",
    "sentence": "週末に 【えいが】を 見に行きます。",
    "target": "【えいが】",
    "prompt": "Kata 【えいが】 (film) ditulis dengan kanji yang mana?",
    "opts": [
      "映画",
      "映計",
      "央画",
      "映田"
    ],
    "ans": 0,
    "meaning": "Film (Akhir pekan pergi menonton film).",
    "onyomi": "エイ・ガ",
    "kunyomi": "うつ・る, えが・く",
    "trap_info": "映画 = film/bioskop. Jebakan visual: 央画 (央 = pusat bukannya 映 pantulan cahaya 日+央), 映計 (計 = mengukur/rencana)."
  },
  {
    "id": "n4_hyouki_17",
    "level": "N4",
    "type": "hyouki",
    "kanji": "音楽",
    "sentence": "クラシック【おんがく】が 好きです。",
    "target": "【おんがく】",
    "prompt": "Kata 【おんがく】 (musik) ditulis dengan kanji yang mana?",
    "opts": [
      "音楽",
      "意楽",
      "音薬",
      "喑楽"
    ],
    "ans": 0,
    "meaning": "Musik (Saya menyukai musik klasik).",
    "onyomi": "オン・ガク",
    "kunyomi": "おと, たの・しい",
    "trap_info": "音楽 = suara yang menyenangkan (musik). Jebakan: 意楽 (意 = maksud), 音薬 (薬 = obat)."
  },
  {
    "id": "n4_hyouki_18",
    "level": "N4",
    "type": "hyouki",
    "kanji": "歌",
    "sentence": "ステージで 楽しく 【うたいます】。",
    "target": "【うたいます】",
    "prompt": "Kata 【うたいます】 ditulis dengan kanji yang mana?",
    "opts": [
      "歌います",
      "踊います",
      "鳴います",
      "欧います"
    ],
    "ans": 0,
    "meaning": "Bernyanyi (Bernyanyi dengan gembira di panggung).",
    "onyomi": "カ",
    "kunyomi": "うた・う",
    "trap_info": "歌います = bernyanyi. 踊ります = menari, 鳴きます = berkicau/bersuara binatang."
  },
  {
    "id": "n4_hyouki_19",
    "level": "N4",
    "type": "hyouki",
    "kanji": "始めます",
    "sentence": "９時から 会議を 【はじめます】。",
    "target": "【はじめます】",
    "prompt": "Kata 【はじめます】 ditulis dengan kanji yang mana?",
    "opts": [
      "始めます",
      "治めます",
      "終わります",
      "始まります"
    ],
    "ans": 0,
    "meaning": "Memulai (Memulai rapat dari pukul 9).",
    "onyomi": "シ",
    "kunyomi": "はじ・める",
    "trap_info": "始めます (はじめます) = memulai (transitif: 会議を始めます). 始まります = dimulai (intransitif), 終わります = selesai."
  },
  {
    "id": "n4_hyouki_20",
    "level": "N4",
    "type": "hyouki",
    "kanji": "終わります",
    "sentence": "５時に レッスンが 【おわります】。",
    "target": "【おわります】",
    "prompt": "Kata 【おわります】 ditulis dengan kanji yang mana?",
    "opts": [
      "終わります",
      "始めます",
      "絶わります",
      "統わります"
    ],
    "ans": 0,
    "meaning": "Berakhir / Selesai (Pelajaran selesai pada pukul 5).",
    "onyomi": "シュウ",
    "kunyomi": "お・わる",
    "trap_info": "終わります = selesai (radikal benang 糸 + 冬 musim dingin). Jebakan benang: 絶 (putus), 統 (memimpin)."
  },
  {
    "id": "n4_hyouki_21",
    "level": "N4",
    "type": "hyouki",
    "kanji": "貸します",
    "sentence": "友達に お金を 【かします】。",
    "target": "【かします】",
    "prompt": "Kata 【かします】 (meminjamkan) ditulis dengan kanji yang mana?",
    "opts": [
      "貸します",
      "借ります",
      "代します",
      "質します"
    ],
    "ans": 0,
    "meaning": "Meminjamkan (Meminjamkan uang kepada teman).",
    "onyomi": "タイ",
    "kunyomi": "か・す",
    "trap_info": "貸します = MEMINJAMKAN (ada komponen uang/kerang 貝 di bawah). Lawannya: 借ります (meminjam dari orang). Jebakan paling sering keluar!"
  },
  {
    "id": "n4_hyouki_22",
    "level": "N4",
    "type": "hyouki",
    "kanji": "借ります",
    "sentence": "本を 図書館から 【かります】。",
    "target": "【かります】",
    "prompt": "Kata 【かります】 (meminjam) ditulis dengan kanji yang mana?",
    "opts": [
      "借ります",
      "貸します",
      "昔ります",
      "錯ります"
    ],
    "ans": 0,
    "meaning": "Meminjam (Meminjam buku dari perpustakaan).",
    "onyomi": "シャク",
    "kunyomi": "か・りる",
    "trap_info": "借ります = MEMINJAM (radikal orang 亻 + 昔 dulu). 貸します = meminjamkan."
  },
  {
    "id": "n4_hyouki_23",
    "level": "N4",
    "type": "hyouki",
    "kanji": "運転",
    "sentence": "トラックの 【うんてん】は 大変です。",
    "target": "【うんてん】",
    "prompt": "Kata 【うんてん】 (menyetir) ditulis dengan kanji yang mana?",
    "opts": [
      "運転",
      "運伝",
      "雲転",
      "連転"
    ],
    "ans": 0,
    "meaning": "Menyetir (Menyetir truk itu berat/melelahkan).",
    "onyomi": "ウン・テン",
    "kunyomi": "はこ・ぶ, ころ・がる",
    "trap_info": "運転 = mengemudi. Jebakan visual mirip: 運伝 (伝 = meneruskan bukannya 転 berputar), 雲転 (雲 = awan bukannya 運 mengangkut)."
  },
  {
    "id": "n4_hyouki_24",
    "level": "N4",
    "type": "hyouki",
    "kanji": "運動",
    "sentence": "公園で 【うんどう】を します。",
    "target": "【うんどう】",
    "prompt": "Kata 【うんどう】 (olahraga) ditulis dengan kanji yang mana?",
    "opts": [
      "運動",
      "運重",
      "雲動",
      "連動"
    ],
    "ans": 0,
    "meaning": "Olahraga (Berolahraga di taman).",
    "onyomi": "ウン・ドウ",
    "kunyomi": "はこ・ぶ, うご・く",
    "trap_info": "運動 = olahraga / pergerakan fisik. Jebakan bentuk: 運重 (重 = berat bukannya 動 gerak), 雲動."
  },
  {
    "id": "n4_hyouki_25",
    "level": "N4",
    "type": "hyouki",
    "kanji": "空港",
    "sentence": "関西【くうこう】へ 行きます。",
    "target": "【くうこう】",
    "prompt": "Kata 【くうこう】 (bandara) ditulis dengan kanji yang mana?",
    "opts": [
      "空港",
      "突港",
      "空項",
      "空暴"
    ],
    "ans": 0,
    "meaning": "Bandara (Pergi ke Bandara Kansai).",
    "onyomi": "クウ・コウ",
    "kunyomi": "そら, みなと",
    "trap_info": "空港 = pelabuhan udara (bandara). Jebakan lookalike: 突港 (突 = menabrak), 空項 (項 = item/klausul)."
  },
  {
    "id": "n4_hyouki_26",
    "level": "N4",
    "type": "hyouki",
    "kanji": "銀行",
    "sentence": "【ぎんこう】で ドルを 円に 両替します。",
    "target": "【ぎんこう】",
    "prompt": "Kata 【ぎんこう】 (bank) ditulis dengan kanji yang mana?",
    "opts": [
      "銀行",
      "金行",
      "銀成",
      "鉄行"
    ],
    "ans": 0,
    "meaning": "Bank (Menukar dolar ke yen di bank).",
    "onyomi": "ギン・コウ",
    "kunyomi": "しろがね",
    "trap_info": "銀行 = bank perak (logam 金 + 艮). Jebakan: 金行 (uang/emas), 鉄行 (besi)."
  },
  {
    "id": "n4_hyouki_27",
    "level": "N4",
    "type": "hyouki",
    "kanji": "図書館",
    "sentence": "静かな 【としょかん】で 勉強します。",
    "target": "【としょかん】",
    "prompt": "Kata 【としょかん】 (perpustakaan) ditulis dengan kanji yang mana?",
    "opts": [
      "図書館",
      "図書宮",
      "図書官",
      "図書堂"
    ],
    "ans": 0,
    "meaning": "Perpustakaan (Belajar di perpustakaan yang hening).",
    "onyomi": "ト・ショ・カン",
    "kunyomi": "やかた",
    "trap_info": "図書館 = gedung buku bergambar. Jebakan bangunan: 図書宮 (istana), 図書官 (pejabat)."
  },
  {
    "id": "n4_hyouki_28",
    "level": "N4",
    "type": "hyouki",
    "kanji": "便利",
    "sentence": "アプリを 使えば とても 【べんり】です。",
    "target": "【べんり】",
    "prompt": "Kata 【べんり】 (praktis) ditulis dengan kanji yang mana?",
    "opts": [
      "便利",
      "便和",
      "便科",
      "更利"
    ],
    "ans": 0,
    "meaning": "Praktis (Sangat praktis jika menggunakan aplikasi).",
    "onyomi": "ベン・リ",
    "kunyomi": "たよ・り",
    "trap_info": "便利 = praktis/berguna. Jebakan visual: 便和, 便科, 更利 (更 bukannya 便)."
  },
  {
    "id": "n4_hyouki_29",
    "level": "N4",
    "type": "hyouki",
    "kanji": "不便",
    "sentence": "エレベーターが 故障して 【ふべん】です。",
    "target": "【ふべん】",
    "prompt": "Kata 【ふべん】 (tidak praktis/repot) ditulis dengan kanji yang mana?",
    "opts": [
      "不便",
      "否便",
      "不更",
      "丕便"
    ],
    "ans": 0,
    "meaning": "Tidak Praktis / Terhambat (Repot karena lift rusak).",
    "onyomi": "フ・ベン",
    "kunyomi": "ふべん",
    "trap_info": "不便 = tidak praktis (huruf 不 negasi). Jebakan: 否便 (否 = menolak), 不更."
  },
  {
    "id": "n4_hyouki_30",
    "level": "N4",
    "type": "hyouki",
    "kanji": "親切",
    "sentence": "駅員さんが とても 【しんせつ】でした。",
    "target": "【しんせつ】",
    "prompt": "Kata 【しんせつ】 (ramah) ditulis dengan kanji yang mana?",
    "opts": [
      "親切",
      "新切",
      "親刀",
      "見切"
    ],
    "ans": 0,
    "meaning": "Ramah / Baik Hati (Petugas stasiun sangat ramah).",
    "onyomi": "シン・セツ",
    "kunyomi": "おや, き・る",
    "trap_info": "親切 = ramah. Jebakan visual: 新切 (新 = baru bukannya 親 orang tua/akrab), 親刀 (刀 bukannya 切)."
  },
  {
    "id": "n4_hyouki_31",
    "level": "N4",
    "type": "hyouki",
    "kanji": "大切",
    "sentence": "時間は お金より 【たいせつ】です。",
    "target": "【たいせつ】",
    "prompt": "Kata 【たいせつ】 (berharga/penting) ditulis dengan kanji yang mana?",
    "opts": [
      "大切",
      "太切",
      "犬切",
      "大刀"
    ],
    "ans": 0,
    "meaning": "Penting / Berharga (Waktu lebih berharga daripada uang).",
    "onyomi": "タイ・セツ",
    "kunyomi": "おお・きい",
    "trap_info": "大切 = penting/berharga. Jebakan kembar tiga: 太切 (太 = gemuk), 犬切 (犬 = anjing)."
  },
  {
    "id": "n4_hyouki_32",
    "level": "N4",
    "type": "hyouki",
    "kanji": "心配",
    "sentence": "何も 【しんぱい】しないで ください。",
    "target": "【しんぱい】",
    "prompt": "Kata 【しんぱい】 (khawatir) ditulis dengan kanji yang mana?",
    "opts": [
      "心配",
      "必配",
      "心飲",
      "忘配"
    ],
    "ans": 0,
    "meaning": "Khawatir (Tolong jangan mengkhawatirkan apa pun).",
    "onyomi": "シン・パイ",
    "kunyomi": "こころ, くば・る",
    "trap_info": "心配 = hati terbagi (khawatir). Jebakan bentuk: 必配 (必 = pasti), 心飲 (minum)."
  },
  {
    "id": "n4_hyouki_33",
    "level": "N4",
    "type": "hyouki",
    "kanji": "考えます",
    "sentence": "問題の 解決策を 【かんがえます】。",
    "target": "【かんがえます】",
    "prompt": "Kata 【かんがえます】 (berpikir) ditulis dengan kanji yang mana?",
    "opts": [
      "考えます",
      "考けます",
      "老えます",
      "教えます"
    ],
    "ans": 0,
    "meaning": "Memikirkan (Memikirkan solusi pemecahan masalah).",
    "onyomi": "コウ",
    "kunyomi": "かんが・える",
    "trap_info": "考えます = berpikir. Jebakan: 老えます (老 = tua tanpa kait di bawah), 教えます (mengajar)."
  },
  {
    "id": "n4_hyouki_34",
    "level": "N4",
    "type": "hyouki",
    "kanji": "作ります",
    "sentence": "自分で ケーキを 【つくります】。",
    "target": "【つくります】",
    "prompt": "Kata 【つくります】 (membuat) ditulis dengan kanji yang mana?",
    "opts": [
      "作ります",
      "使ります",
      "昨ります",
      "作えます"
    ],
    "ans": 0,
    "meaning": "Membuat (Membuat kue sendiri).",
    "onyomi": "サク",
    "kunyomi": "つく・る",
    "trap_info": "作ります = MEMBUAT (radikal orang 亻 + 乍). Jebakan: 使ります (使 = menggunakan), 昨ります (昨 = kemarin)."
  },
  {
    "id": "n4_hyouki_35",
    "level": "N4",
    "type": "hyouki",
    "kanji": "使います",
    "sentence": "お箸を 上手に 【つかいます】。",
    "target": "【つかいます】",
    "prompt": "Kata 【つかいます】 (menggunakan) ditulis dengan kanji yang mana?",
    "opts": [
      "使います",
      "作います",
      "便います",
      "働います"
    ],
    "ans": 0,
    "meaning": "Menggunakan / Memakai (Menggunakan sumpit dengan terampil).",
    "onyomi": "シ",
    "kunyomi": "つか・う",
    "trap_info": "使います = MENGGUNAKAN (radikal orang 亻 + 吏 pejabat). Jebakan: 作います (membuat), 便います (praktis)."
  },
  {
    "id": "n4_hyouki_36",
    "level": "N4",
    "type": "hyouki",
    "kanji": "働きます",
    "sentence": "日本の 自動車会社で 【はたらきます】。",
    "target": "【はたらきます】",
    "prompt": "Kata 【はたらきます】 (bekerja) ditulis dengan kanji yang mana?",
    "opts": [
      "働きます",
      "動きます",
      "使きます",
      "重きます"
    ],
    "ans": 0,
    "meaning": "Bekerja (Bekerja di perusahaan otomotif Jepang).",
    "onyomi": "ドウ",
    "kunyomi": "はたら・く",
    "trap_info": "働きます = BEKERJA (kokuji orang 亻 yang bergerak 動). Jebakan: 動きます = bergerak (tanpa orang), 使きます, 重きます."
  },
  {
    "id": "n4_hyouki_37",
    "level": "N4",
    "type": "hyouki",
    "kanji": "急ぎます",
    "sentence": "遅刻しそうなので 【いそぎます】。",
    "target": "【いそぎます】",
    "prompt": "Kata 【いそぎます】 (buru-buru) ditulis dengan kanji yang mana?",
    "opts": [
      "急ぎます",
      "走ぎます",
      "息ぎます",
      "怠ぎます"
    ],
    "ans": 0,
    "meaning": "Buru-buru / Tergesa-gesa (Buru-buru karena hampir terlambat).",
    "onyomi": "キュウ",
    "kunyomi": "いそ・ぐ",
    "trap_info": "急ぎます = buru-buru (hati 心 di bawah). Jebakan: 走ぎます (走 = lari), 息ぎます (息 = napas)."
  },
  {
    "id": "n4_hyouki_38",
    "level": "N4",
    "type": "hyouki",
    "kanji": "忘れます",
    "sentence": "宿題を 家に 【わすれました】。",
    "target": "【わすれました】",
    "prompt": "Kata 【わすれました】 (lupa/ketinggalan) ditulis dengan kanji yang mana?",
    "opts": [
      "忘れました",
      "忙れました",
      "念れました",
      "亡れました"
    ],
    "ans": 0,
    "meaning": "Ketinggalan / Lupa (PR saya ketinggalan di rumah).",
    "onyomi": "ボウ",
    "kunyomi": "わす・れる",
    "trap_info": "忘れました = lupa (亡 hilang + 心 hati). Jebakan kembar radikal hati: 忙れました (忙 = sibuk hati di kiri 忄), 念れました (念 = ingatan)."
  },
  {
    "id": "n4_hyouki_39",
    "level": "N4",
    "type": "hyouki",
    "kanji": "降ります",
    "sentence": "バスを 【おります】。",
    "target": "【おります】",
    "prompt": "Kata 【おります】 (turun dari kendaraan) ditulis dengan kanji yang mana?",
    "opts": [
      "降ります",
      "隊ります",
      "除ります",
      "陸ります"
    ],
    "ans": 0,
    "meaning": "Turun (Turun dari bus).",
    "onyomi": "コウ",
    "kunyomi": "お・りる",
    "trap_info": "降ります = turun kendaraan. Jebakan kembar radikal bukit 阝: 隊 (pasukan), 除 (menghapus/kecuali), 陸 (daratan)."
  },
  {
    "id": "n4_hyouki_40",
    "level": "N4",
    "type": "hyouki",
    "kanji": "乗ります",
    "sentence": "急行列車に 【のります】。",
    "target": "【のります】",
    "prompt": "Kata 【のります】 (naik kendaraan) ditulis dengan kanji yang mana?",
    "opts": [
      "乗ります",
      "垂ります",
      "乗れます",
      "降ります"
    ],
    "ans": 0,
    "meaning": "Naik (Naik kereta ekspres).",
    "onyomi": "ジョウ",
    "kunyomi": "の・る",
    "trap_info": "乗ります = NAIK KENDARAAN. Lawannya: 降ります (turun). Jebakan bentuk mirip: 垂ります (垂 = menggantung)."
  },
  {
    "id": "n4_hyouki_41",
    "level": "N4",
    "type": "hyouki",
    "kanji": "重い",
    "sentence": "荷物が 多すぎて 【おもい】です。",
    "target": "【おもい】",
    "prompt": "Kata 【おもい】 (berat) ditulis dengan kanji yang mana?",
    "opts": [
      "重い",
      "動い",
      "車い",
      "垂い"
    ],
    "ans": 0,
    "meaning": "Berat (Barang bawaan terlalu banyak sehingga berat).",
    "onyomi": "ジュウ",
    "kunyomi": "おも・い",
    "trap_info": "重い = berat. Jebakan bentuk mirip: 動い (bergerak), 車い (mobil), 垂い (menggantung)."
  },
  {
    "id": "n4_hyouki_42",
    "level": "N4",
    "type": "hyouki",
    "kanji": "軽い",
    "sentence": "この かばんは とても 【かるい】です。",
    "target": "【かるい】",
    "prompt": "Kata 【かるい】 (ringan) ditulis dengan kanji yang mana?",
    "opts": [
      "軽い",
      "車い",
      "転い",
      "軟い"
    ],
    "ans": 0,
    "meaning": "Ringan (Tas ini sangat ringan).",
    "onyomi": "ケイ",
    "kunyomi": "かる・い",
    "trap_info": "軽い = ringan (radikal kendaraan 車 + 圣). Jebakan: 車い, 転い (terguling), 軟い (lembut)."
  },
  {
    "id": "n4_hyouki_43",
    "level": "N4",
    "type": "hyouki",
    "kanji": "広い",
    "sentence": "庭が とても 【ひろい】です。",
    "target": "【ひろい】",
    "prompt": "Kata 【ひろい】 (luas) ditulis dengan kanji yang mana?",
    "opts": [
      "広い",
      "序い",
      "店い",
      "庇い"
    ],
    "ans": 0,
    "meaning": "Luas (Halamannya sangat luas).",
    "onyomi": "コウ",
    "kunyomi": "ひろ・い",
    "trap_info": "広い = luas (atap 广 + 厶). Jebakan atap 广: 序 (kata pengantar), 店 (toko)."
  },
  {
    "id": "n4_hyouki_44",
    "level": "N4",
    "type": "hyouki",
    "kanji": "近い",
    "sentence": "駅から 家まで とても 【ちかい】です。",
    "target": "【ちかい】",
    "prompt": "Kata 【ちかい】 (dekat) ditulis dengan kanji yang mana?",
    "opts": [
      "近い",
      "辺い",
      "遠い",
      "連い"
    ],
    "ans": 0,
    "meaning": "Dekat (Dari stasiun ke rumah sangat dekat).",
    "onyomi": "キン",
    "kunyomi": "ちか・い",
    "trap_info": "近い = dekat (radikal jalan 辶 + kapak 斤). Lawannya: 遠い (jauh). Jebakan radikal jalan: 辺 (sekitar), 連 (berurutan)."
  },
  {
    "id": "n4_hyouki_45",
    "level": "N4",
    "type": "hyouki",
    "kanji": "遠い",
    "sentence": "会社は 家から かなり 【とおい】です。",
    "target": "【とおい】",
    "prompt": "Kata 【とおい】 (jauh) ditulis dengan kanji yang mana?",
    "opts": [
      "遠い",
      "近い",
      "達い",
      "速い"
    ],
    "ans": 0,
    "meaning": "Jauh (Kantor perusahaan lumayan jauh dari rumah).",
    "onyomi": "エン",
    "kunyomi": "とお・い",
    "trap_info": "遠い = jauh (radikal jalan 辶 + 袁). Lawannya: 近い (dekat). Jebakan radikal jalan: 達 (mencapai), 速 (cepat)."
  }
];

window.kanjiFormConfig = {
  level: 'N5',           // Terpisah: 'N5' atau 'N4' (tidak dicampur)
  type: 'all',           // 'all', 'yomi', 'hyouki'
  questionCount: '15',   // '10', '15', '35', 'all'
  onlyWrongMode: false
};

window.kanjiFormQuestions = [];
window.kanjiFormUserAnswers = {};
window.kanjiFormSubmitted = false;
window.kanjiFormWrongQuestions = [];

/**
 * Fisher-Yates Shuffle Helper
 */
function shuffleArray(arr) {
  const a = arr.slice();
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

/**
 * Acak Soal Baru (Fresh Set)
 */
window.acakSoalKanjiForm = function() {
  window.kanjiFormSubmitted = false;
  window.kanjiFormUserAnswers = {};
  window.prepareKanjiFormQuestions();
  window.renderKanjiFormCards();

  const container = document.getElementById('googleFormKanjiContainer');
  if (container) {
    container.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }

  if (typeof window.showToastNotification === 'function') {
    window.showToastNotification(`🎲 ${window.kanjiFormQuestions.length} Soal Kanji ${window.kanjiFormConfig.level} (A-B-C-D) Berhasil Diacak!`);
  }
};

/**
 * Inisialisasi Google Form Kanji
 */
window.initGoogleFormKanji = function(customConfig) {
  if (customConfig) {
    window.kanjiFormConfig = Object.assign(window.kanjiFormConfig, customConfig);
  }
  window.kanjiFormSubmitted = false;
  window.kanjiFormUserAnswers = {};
  window.prepareKanjiFormQuestions();
  window.renderKanjiFormCards();
};

/**
 * Filter dan Acak Soal dari Bank Soal
 */
window.prepareKanjiFormQuestions = function() {
  const cfg = window.kanjiFormConfig;

  if (cfg.onlyWrongMode && window.kanjiFormWrongQuestions && window.kanjiFormWrongQuestions.length > 0) {
    const activeLvl = (cfg.level && cfg.level.toUpperCase() === 'N4') ? 'N4' : 'N5';
    let filteredWrong = window.kanjiFormWrongQuestions.filter(q => (q.level || '').toUpperCase() === activeLvl);
    let pool = (filteredWrong.length > 0 ? filteredWrong : window.kanjiFormWrongQuestions).slice();
    pool = shuffleArray(pool);
    window.kanjiFormQuestions = pool.map(q => {
      const originalOptions = q.opts.map((opt, idx) => ({ text: opt, isAns: idx === q.ans }));
      const shuffled = shuffleArray(originalOptions);
      const newAnsIndex = shuffled.findIndex(o => o.isAns);
      return Object.assign({}, q, {
        opts: shuffled.map(o => o.text),
        ans: newAnsIndex,
        points: 100 / pool.length
      });
    });
    return;
  }

  // Pastikan level selalu terpisah ketat (N5 atau N4, tidak dicampur)
  const activeLevel = (cfg.level && cfg.level.toUpperCase() === 'N4') ? 'N4' : 'N5';
  cfg.level = activeLevel;

  let pool = window.KANJI_MC_QUESTIONS.filter(q => (q.level || '').toUpperCase() === activeLevel);

  // Filter Tipe (Yomi vs Hyouki)
  if (cfg.type && cfg.type !== 'all') {
    pool = pool.filter(q => q.type.toLowerCase() === cfg.type.toLowerCase());
  }

  if (pool.length === 0) {
    pool = window.KANJI_MC_QUESTIONS.slice();
  }

  // Acak urutan soal
  pool = shuffleArray(pool);

  // Ambil sesuai jumlah preset
  let count = pool.length;
  if (cfg.questionCount !== 'all') {
    const num = parseInt(cfg.questionCount, 10);
    if (!isNaN(num) && num > 0) {
      count = Math.min(num, pool.length);
    }
  }

  const selected = pool.slice(0, count);
  const ptsPerQ = 100 / selected.length;

  // Acak juga posisi opsi A, B, C, D di setiap soal
  window.kanjiFormQuestions = selected.map(q => {
    const originalOptions = q.opts.map((opt, idx) => ({ text: opt, isAns: idx === q.ans }));
    const shuffled = shuffleArray(originalOptions);
    const newAnsIndex = shuffled.findIndex(o => o.isAns);
    return Object.assign({}, q, {
      opts: shuffled.map(o => o.text),
      ans: newAnsIndex,
      points: ptsPerQ
    });
  });
};

/**
 * Handle perubahan filter Level
 */
window.onKanjiLevelFilterChange = function(newLevel) {
  const targetLvl = (newLevel && newLevel.toUpperCase() === 'N4') ? 'N4' : 'N5';
  window.kanjiFormConfig.level = targetLvl;
  window.kanjiFormConfig.onlyWrongMode = false;
  if (typeof window.syncKanjiNavbarHighlight === 'function') {
    window.syncKanjiNavbarHighlight(targetLvl === 'N4' ? 'kanji_n4' : 'kanji_n5');
  }
  window.acakSoalKanjiForm();
};

/**
 * Handle perubahan filter Tipe Soal
 */
window.onKanjiTypeFilterChange = function(newType) {
  window.kanjiFormConfig.type = newType;
  window.kanjiFormConfig.onlyWrongMode = false;
  window.acakSoalKanjiForm();
};

/**
 * Handle perubahan preset jumlah soal
 */
window.onKanjiQuestionCountChange = function(newCount) {
  window.kanjiFormConfig.questionCount = newCount;
  window.kanjiFormConfig.onlyWrongMode = false;
  window.acakSoalKanjiForm();
};

/**
 * Render Tampilan Google Form Kanji
 */
window.renderKanjiFormCards = function(filterMode = 'all') {
  const container = document.getElementById('googleFormKanjiContainer');
  if (!container) return;

  const totalQuestions = window.kanjiFormQuestions.length;
  const answeredCount = Object.keys(window.kanjiFormUserAnswers).length;
  const isAllAnswered = answeredCount === totalQuestions;

  // Hitung Skor jika sudah submit
  let scoreTotal = 0;
  let correctCount = 0;
  let wrongCount = 0;
  window.kanjiFormWrongQuestions = [];

  if (window.kanjiFormSubmitted) {
    window.kanjiFormQuestions.forEach((q, idx) => {
      if (window.kanjiFormUserAnswers[idx] === q.ans) {
        scoreTotal += q.points;
        correctCount++;
      } else {
        wrongCount++;
        window.kanjiFormWrongQuestions.push(q);
      }
    });
    scoreTotal = Math.round(scoreTotal * 10) / 10;
  }

  // Radar Kelemahan Tracker Widget
  const trackerWidgetHtml = (window.SenseiTracker && typeof window.SenseiTracker.renderKanjiWidget === 'function')
    ? window.SenseiTracker.renderKanjiWidget()
    : '';

  let sessionDiagnosisHtml = '';
  if (window.kanjiFormSubmitted && window.SenseiTracker && typeof window.SenseiTracker.renderSessionDiagnosis === 'function') {
    sessionDiagnosisHtml = window.SenseiTracker.renderSessionDiagnosis('kanji', window.kanjiLastSessionResult);
  }

  const activeLvl = (window.kanjiFormConfig.level && window.kanjiFormConfig.level.toUpperCase() === 'N4') ? 'N4' : 'N5';
  window.kanjiFormConfig.level = activeLvl;
  const isN4 = activeLvl === 'N4';
  const lvlCountTotal = window.KANJI_MC_QUESTIONS.filter(q => (q.level || '').toUpperCase() === activeLvl).length;

  // Header Banner & Filter Bar
  let headerHtml = `
    <div class="bg-gradient-to-br ${isN4 ? 'from-slate-900 via-sky-950/40 to-slate-900 border-sky-500/30' : 'from-slate-900 via-emerald-950/35 to-slate-900 border-emerald-500/30'} border rounded-2xl p-5 md:p-6 shadow-2xl relative overflow-hidden space-y-4">
      <div class="absolute -right-8 -top-8 w-40 h-40 ${isN4 ? 'bg-sky-500/10' : 'bg-emerald-500/10'} rounded-full blur-3xl pointer-events-none"></div>

      <div class="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div class="inline-flex items-center gap-2 px-2.5 py-1 rounded-full ${isN4 ? 'bg-sky-500/20 border-sky-500/30 text-sky-300' : 'bg-emerald-500/20 border-emerald-500/30 text-emerald-300'} border text-xs font-bold mb-2">
            <span>${isN4 ? '📘 KHUSUS LEVEL N4 (NAT-TEST 4Q)' : '📗 KHUSUS LEVEL N5 (NAT-TEST 5Q)'}</span>
            <span>•</span>
            <span>${lvlCountTotal} SOAL (A, B, C, D)</span>
          </div>
          <h1 class="text-xl md:text-2xl font-black text-white tracking-tight flex items-center gap-2.5">
            <span>UJIAN KANJI ${activeLvl} — PILIHAN GANDA (ABCD)</span>
          </h1>
          <p class="text-xs md:text-sm text-slate-300 mt-1">
            ${isN4 ? 'Khusus Kanji Level N4 (Bab 26–50): Cara Baca (読み方) & Penulisan (表記) terpisah dari N5.' : 'Khusus Kanji Level N5 (Bab 1–25): Cara Baca (読み方) & Penulisan (表記) terpisah dari N4.'}
          </p>
        </div>

        <div class="flex flex-wrap items-center gap-2 shrink-0">
          <button onclick="window.SenseiTracker && window.SenseiTracker.openProgressModal()" class="px-3.5 py-2.5 rounded-xl bg-rose-600/30 hover:bg-rose-600 text-rose-200 hover:text-white border border-rose-500/50 font-black text-xs transition-all flex items-center gap-1.5 active:scale-95 shadow-sm" title="Buka Radar Kelemahan">
            <span>📊 Radar Kelemahan</span>
          </button>
          <button onclick="window.acakSoalKanjiForm()" class="px-4 py-2.5 rounded-xl bg-gradient-to-r from-amber-500 to-rose-600 hover:from-amber-400 hover:to-rose-500 text-slate-950 font-black text-xs shadow-lg shadow-rose-600/20 transition-all flex items-center gap-2 active:scale-95">
            <span>🎲 Acak Soal Baru</span>
          </button>
          <button onclick="switchExamMode('kanji')" class="px-3.5 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-amber-300 border border-slate-700 font-bold text-xs transition-all flex items-center gap-1.5 active:scale-95" title="Buka Flashcard & Kanvas">
            <span>🈴 Flashcard N5</span>
          </button>
        </div>
      </div>

      <!-- Segmented Switcher Terpisah N5 vs N4 -->
      <div class="flex flex-wrap items-center gap-2 pt-1">
        <button id="kanjiTabBtnN5" onclick="window.onKanjiLevelFilterChange('N5')" class="flex-1 min-w-[200px] px-4 py-2.5 rounded-xl font-black text-xs border transition-all flex items-center justify-center gap-2 active:scale-95 ${!isN4 ? 'bg-emerald-600 text-white border-emerald-400 shadow-lg shadow-emerald-600/30 ring-1 ring-emerald-400' : 'bg-slate-900/80 text-slate-300 border-slate-700 hover:bg-slate-800 hover:text-emerald-300'}">
          <span>📗 Ujian Kanji N5 (5Q • 90 Soal)</span>
        </button>
        <button id="kanjiTabBtnN4" onclick="window.onKanjiLevelFilterChange('N4')" class="flex-1 min-w-[200px] px-4 py-2.5 rounded-xl font-black text-xs border transition-all flex items-center justify-center gap-2 active:scale-95 ${isN4 ? 'bg-sky-600 text-white border-sky-400 shadow-lg shadow-sky-600/30 ring-1 ring-sky-400' : 'bg-slate-900/80 text-slate-300 border-slate-700 hover:bg-slate-800 hover:text-sky-300'}">
          <span>📘 Ujian Kanji N4 (4Q • 90 Soal)</span>
        </button>
      </div>

      <!-- Filter Controls Row -->
      <div class="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-2 border-t border-slate-800/80">
        <!-- 1. Filter Level -->
        <div class="space-y-1">
          <label class="text-[11px] font-bold text-slate-400 flex items-center gap-1.5">
            <span>🎯 FILTER LEVEL:</span>
          </label>
          <select onchange="window.onKanjiLevelFilterChange(this.value)" class="w-full bg-slate-900 border border-slate-700 hover:border-rose-500 text-slate-200 text-xs font-bold rounded-xl px-3 py-2.5 focus:outline-none focus:ring-2 focus:ring-rose-500/50 transition-all">
            <option value="N5" ${activeLvl === 'N5' ? 'selected' : ''}>📗 Khusus Level N5 (NAT-TEST 5Q)</option>
            <option value="N4" ${activeLvl === 'N4' ? 'selected' : ''}>📘 Khusus Level N4 (NAT-TEST 4Q)</option>
          </select>
        </div>

        <!-- 2. Filter Tipe Soal -->
        <div class="space-y-1">
          <label class="text-[11px] font-bold text-slate-400 flex items-center gap-1.5">
            <span>🔀 FORMAT SOAL:</span>
          </label>
          <select onchange="window.onKanjiTypeFilterChange(this.value)" class="w-full bg-slate-900 border border-slate-700 hover:border-rose-500 text-slate-200 text-xs font-bold rounded-xl px-3 py-2.5 focus:outline-none focus:ring-2 focus:ring-rose-500/50 transition-all">
            <option value="all" ${window.kanjiFormConfig.type === 'all' ? 'selected' : ''}>🌟 Campuran (Yomi & Hyouki)</option>
            <option value="yomi" ${window.kanjiFormConfig.type === 'yomi' ? 'selected' : ''}>🈴 Kanji ➔ Cara Baca (Yomi)</option>
            <option value="hyouki" ${window.kanjiFormConfig.type === 'hyouki' ? 'selected' : ''}>✍️ Cara Baca ➔ Kanji (Hyouki)</option>
          </select>
        </div>

        <!-- 3. Preset Jumlah Soal -->
        <div class="space-y-1">
          <label class="text-[11px] font-bold text-slate-400 flex items-center gap-1.5">
            <span>⚡ JUMLAH SOAL:</span>
          </label>
          <select onchange="window.onKanjiQuestionCountChange(this.value)" class="w-full bg-slate-900 border border-slate-700 hover:border-rose-500 text-slate-200 text-xs font-bold rounded-xl px-3 py-2.5 focus:outline-none focus:ring-2 focus:ring-rose-500/50 transition-all">
            <option value="10" ${window.kanjiFormConfig.questionCount === '10' ? 'selected' : ''}>⚡ 10 Soal (Sprint Kilat)</option>
            <option value="15" ${window.kanjiFormConfig.questionCount === '15' ? 'selected' : ''}>⚡ 15 Soal (Standar Latihan)</option>
            <option value="35" ${window.kanjiFormConfig.questionCount === '35' ? 'selected' : ''}>⚡ 35 Soal (Simulasi Moji Penuh)</option>
            <option value="all" ${window.kanjiFormConfig.questionCount === 'all' ? 'selected' : ''}>🔥 Semua Soal Sesuai Filter</option>
          </select>
        </div>
      </div>

      <!-- Live Answer Counter -->
      <div class="flex items-center justify-between text-xs text-slate-400 pt-1">
        <div>
          Terjawab: <b class="text-rose-400 font-black" id="kanjiFormAnsweredCount">${answeredCount}</b> dari <b>${totalQuestions}</b> Soal
        </div>
        <div class="flex items-center gap-2">
          <span class="text-slate-500">Standar Kelulusan:</span>
          <span class="text-emerald-400 font-bold">60% (60 Poin)</span>
        </div>
      </div>
    </div>
  `;

  // Score Banner jika sudah Submit
  let resultBannerHtml = '';
  if (window.kanjiFormSubmitted) {
    const isPassed = scoreTotal >= 60;
    resultBannerHtml = `
      <div class="p-6 rounded-2xl border ${isPassed ? 'bg-gradient-to-r from-emerald-950/60 via-slate-900 to-emerald-950/60 border-emerald-500/50' : 'bg-gradient-to-r from-red-950/60 via-slate-900 to-rose-950/60 border-rose-500/50'} shadow-2xl space-y-4">
        <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-800 pb-4">
          <div>
            <div class="text-xs uppercase font-extrabold tracking-wider ${isPassed ? 'text-emerald-400' : 'text-rose-400'}">
              HASIL UJIAN PEMAHAMAN KANJI
            </div>
            <div class="text-3xl md:text-4xl font-black text-white mt-0.5">
              ${scoreTotal} <span class="text-base text-slate-400 font-semibold">/ 100 Poin</span>
            </div>
            <div class="text-xs font-bold mt-1 ${isPassed ? 'text-emerald-300' : 'text-rose-300'}">
              ${isPassed ? '🎉 LULUS (合格) - Penguasaan Kanji & Cara Baca Sangat Baik!' : '⚠️ BELUM LULUS (再挑戦) - Perhatikan jebakan bunyi panjang & bentuk kanji mirip!'}
            </div>
          </div>

          <div class="flex items-center gap-3">
            <div class="text-right">
              <div class="text-xs text-slate-400">Benar: <b class="text-emerald-400">${correctCount}</b> | Salah: <b class="text-red-400">${wrongCount}</b></div>
              <div class="text-xs text-slate-500 mt-0.5">Total ${totalQuestions} Soal Teruji</div>
            </div>
            <div class="text-4xl md:text-5xl">${isPassed ? '💮' : '💪'}</div>
          </div>
        </div>

        ${sessionDiagnosisHtml}

        <div class="flex flex-wrap items-center justify-between gap-3 pt-1">
          <div class="flex items-center gap-2">
            <span class="text-xs font-bold text-slate-300">Filter Tampilan:</span>
            <button onclick="window.renderKanjiFormCards('all')" class="px-2.5 py-1 text-xs font-bold rounded-lg border ${filterMode === 'all' ? 'bg-rose-600 border-rose-400 text-white' : 'bg-slate-800 border-slate-700 text-slate-300'}">Semua (${totalQuestions})</button>
            <button onclick="window.renderKanjiFormCards('wrong')" class="px-2.5 py-1 text-xs font-bold rounded-lg border ${filterMode === 'wrong' ? 'bg-rose-600 border-rose-400 text-white' : 'bg-slate-800 border-slate-700 text-red-400'}">Salah Saja (${wrongCount})</button>
          </div>

          <div class="flex flex-wrap items-center gap-2">
            ${wrongCount > 0 ? `
              <button onclick="window.initGoogleFormKanji({ onlyWrongMode: true })" class="px-3.5 py-1.5 rounded-lg bg-rose-600 hover:bg-rose-500 text-white font-bold text-xs shadow transition-all flex items-center gap-1.5 active:scale-95">
                <span>🔥 Drill ${wrongCount} Soal Yang Salah Saja</span>
              </button>
            ` : ''}
            <button onclick="window.acakSoalKanjiForm()" class="px-3 py-1.5 rounded-lg bg-gradient-to-r from-amber-500 to-rose-600 hover:from-amber-400 hover:to-rose-500 text-slate-950 font-bold text-xs shadow-md transition-all active:scale-95 flex items-center gap-1.5">
              <span>🎲 Acak Soal Baru (Fresh Set)</span>
            </button>
          </div>
        </div>
      </div>
    `;
  }

  // Cards List
  let cardsHtml = '';
  window.kanjiFormQuestions.forEach((q, qIdx) => {
    const userChoice = window.kanjiFormUserAnswers[qIdx];
    const isCorrect = userChoice === q.ans;

    if (filterMode === 'wrong' && isCorrect) return;

    let cardBorder = 'border-slate-800';
    let statusBadge = '';

    if (window.kanjiFormSubmitted) {
      const ptsEarned = isCorrect ? (Math.round(q.points * 10) / 10) : 0;
      if (isCorrect) {
        cardBorder = 'border-emerald-500/60 bg-emerald-950/20';
        statusBadge = `<span class="text-xs font-bold text-emerald-400 bg-emerald-500/10 px-2.5 py-1 rounded-md border border-emerald-500/30 flex items-center gap-1">✓ Benar (+${ptsEarned} poin)</span>`;
      } else {
        cardBorder = 'border-red-500/60 bg-red-950/20';
        statusBadge = `<span class="text-xs font-bold text-red-400 bg-red-500/10 px-2.5 py-1 rounded-md border border-red-500/30 flex items-center gap-1">✗ Salah (0 poin)</span>`;
      }
    }

    // Highlight target word in sentence
    let renderedSentence = q.sentence;
    if (q.target) {
      renderedSentence = renderedSentence.replace(
        q.target,
        `<span class="text-amber-300 bg-amber-500/20 px-2.5 py-0.5 rounded-lg border border-amber-500/40 font-black tracking-wide inline-block mx-1 shadow-sm">${q.target}</span>`
      );
    }

    const letters = ['A', 'B', 'C', 'D'];
    let optsHtml = '';
    q.opts.forEach((opt, optIdx) => {
      const isChecked = userChoice === optIdx;
      let optClass = 'border-slate-800 hover:border-rose-500/50 hover:bg-slate-800/60 bg-slate-900/60';
      let letterBadgeClass = 'bg-slate-800 text-slate-400 border border-slate-700';

      if (window.kanjiFormSubmitted) {
        if (optIdx === q.ans) {
          optClass = 'border-emerald-500 bg-emerald-950/40 text-emerald-300 font-bold shadow-sm ring-1 ring-emerald-500/50';
          letterBadgeClass = 'bg-emerald-500 text-slate-950 font-black';
        } else if (isChecked && optIdx !== q.ans) {
          optClass = 'border-red-500 bg-red-950/40 text-red-300 line-through opacity-80';
          letterBadgeClass = 'bg-red-500 text-white font-black';
        }
      } else if (isChecked) {
        optClass = 'border-rose-500 bg-rose-950/40 text-white shadow-sm ring-1 ring-rose-500/60';
        letterBadgeClass = 'bg-rose-600 text-white font-black';
      }

      optsHtml += `
        <label class="flex items-center gap-3.5 p-3.5 rounded-xl border ${optClass} cursor-pointer transition-all active:scale-[0.99]">
          <input type="radio" name="kanji_form_q_${qIdx}" value="${optIdx}" ${isChecked ? 'checked' : ''} ${window.kanjiFormSubmitted ? 'disabled' : ''} onchange="window.selectKanjiFormAnswer(${qIdx}, ${optIdx})" class="hidden">
          <span class="w-6 h-6 rounded-lg ${letterBadgeClass} flex items-center justify-center text-xs font-bold shrink-0">${letters[optIdx]}</span>
          <span class="text-base md:text-lg text-slate-200 nihongo font-bold">${opt}</span>
        </label>
      `;
    });

    // Explanation Box on Submit
    let expHtml = '';
    if (window.kanjiFormSubmitted) {
      const chosenTxt = (userChoice !== undefined && q.opts[userChoice] !== undefined) ? q.opts[userChoice] : '(Belum dijawab)';
      const ansTxt = q.opts[q.ans] || '';
      const safeK = String(q.kanji || q.target || '').replace(/'/g, '');
      const safeR = String(ansTxt).replace(/'/g, '');
      const safeM = String(q.meaning || '').replace(/'/g, '');
      const safeT = String(q.trap_info || '').replace(/'/g, '');
      if (isCorrect) {
        expHtml = `
          <div class="mt-3 p-3.5 rounded-xl bg-emerald-950/35 border border-emerald-500/35 text-xs text-emerald-200 space-y-1">
            <div>✅ <b>Tepat!</b> <b class="nihongo text-white text-sm">${q.kanji || ''}</b> (${ansTxt}) = <b>${q.meaning || ''}</b></div>
            <div class="text-[11px] text-slate-300">On: <b class="text-sky-300 nihongo">${q.onyomi || '-'}</b> • Kun: <b class="text-emerald-300 nihongo">${q.kunyomi || '-'}</b></div>
            ${q.trap_info ? `<div class="text-[11px] text-amber-200">💡 ${q.trap_info}</div>` : ''}
          </div>
        `;
      } else {
        expHtml = `
          <div class="mt-3 p-4 rounded-xl bg-red-950/40 border border-red-500/45 text-xs space-y-2">
            <div class="font-black text-red-300 text-sm">🚨 Koreksi &amp; Pemahaman Kanji (${q.level || 'N5'})</div>
            <div class="p-2.5 rounded-lg bg-slate-950/80 border border-red-500/30 text-red-200">
              ❌ <b>Jawaban kamu:</b> <span class="nihongo font-bold">${chosenTxt}</span> (Kurang tepat!)
            </div>
            <div class="p-2.5 rounded-lg bg-emerald-950/50 border border-emerald-500/35 text-emerald-200 space-y-1">
              <div>✅ <b>Jawaban Benar:</b> <span class="nihongo font-black text-white text-sm">${ansTxt}</span> — Kanji <b class="nihongo text-amber-300">${q.kanji || ''}</b> (${q.meaning || ''})</div>
              <div>• Onyomi: <b class="text-sky-300 nihongo">${q.onyomi || '-'}</b> • Kunyomi: <b class="text-emerald-300 nihongo">${q.kunyomi || '-'}</b></div>
              ${q.trap_info ? `<div class="text-amber-200 pt-0.5">💡 <b>Penjelasan &amp; Jebakan:</b> ${q.trap_info}</div>` : ''}
            </div>
            <div class="flex justify-end">
              <button onclick="window.saveItemToAnkiSRS('${safeK}', '${safeR}', '${safeM}', '${safeT}')" class="px-3 py-1.5 rounded-lg bg-indigo-600 hover:bg-indigo-500 text-white font-bold text-[11px]">➕ Simpan ke Anki SRS</button>
            </div>
          </div>
        `;
      }
    }

    cardsHtml += `
      <div id="kanji_card_${qIdx}" class="p-5 md:p-6 rounded-2xl bg-slate-900/90 border ${cardBorder} shadow-lg space-y-4 transition-all">
        <div class="flex items-center justify-between gap-2 border-b border-slate-800/80 pb-3">
          <div class="flex items-center gap-2">
            <span class="px-2 py-0.5 rounded text-[11px] font-black bg-slate-800 text-slate-300 border border-slate-700">No. ${qIdx + 1} / ${totalQuestions}</span>
            <span class="px-2 py-0.5 rounded text-[10px] font-extrabold uppercase ${q.level === 'N5' ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/30' : 'bg-sky-500/20 text-sky-300 border border-sky-500/30'}">${q.level}</span>
            <span class="px-2 py-0.5 rounded text-[10px] font-extrabold uppercase ${q.type === 'yomi' ? 'bg-amber-500/20 text-amber-300 border border-amber-500/30' : 'bg-purple-500/20 text-purple-300 border border-purple-500/30'}">
              ${q.type === 'yomi' ? '🈴 KANJI ➔ CARA BACA' : '✍️ CARA BACA ➔ KANJI'}
            </span>
          </div>
          <div>
            ${statusBadge || `<span class="text-[11px] text-slate-400 font-semibold">${Math.round(q.points * 10) / 10} poin</span>`}
          </div>
        </div>

        <div class="space-y-2">
          <div class="text-xs text-slate-400 font-medium flex items-center gap-1.5">
            <span>📝</span> <span>${q.prompt}</span>
          </div>
          <div class="text-lg md:text-xl text-slate-100 font-bold p-4 rounded-xl bg-slate-950/70 border border-slate-800/90 leading-relaxed font-['Noto_Sans_JP']">
            ${renderedSentence}
          </div>
        </div>

        <div class="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-1">
          ${optsHtml}
        </div>

        ${expHtml}
      </div>
    `;
  });

  // Render Full Container
  container.innerHTML = `
    <!-- Header Banner -->
    ${headerHtml}

    <!-- Live Radar Kelemahan & Progress Widget -->
    ${trackerWidgetHtml}

    <!-- Result Banner (Only shown after submit) -->
    ${resultBannerHtml}

    <!-- Questions Stacked Cards -->
    <div class="space-y-4">
      ${cardsHtml}
    </div>

    <!-- Bottom Submit Bar -->
    <div class="sticky bottom-4 z-30 p-4 rounded-2xl bg-slate-900/95 border border-slate-700/80 shadow-2xl backdrop-blur-md flex flex-col sm:flex-row items-center justify-between gap-3.5">
      <div class="flex items-center gap-3">
        <div class="text-xs text-slate-300 font-semibold">
          Progres: <span class="text-rose-400 font-bold">${answeredCount}</span> / ${totalQuestions} Soal
        </div>
        <div class="h-2 w-28 bg-slate-800 rounded-full overflow-hidden border border-slate-700">
          <div class="h-full bg-gradient-to-r from-rose-500 to-amber-500 transition-all duration-300" style="width: ${(answeredCount / totalQuestions) * 100}%"></div>
        </div>
      </div>

      <div class="flex items-center gap-2 w-full sm:w-auto">
        <button onclick="window.acakSoalKanjiForm()" class="px-3.5 py-2.5 rounded-xl border border-slate-700 bg-slate-800 hover:bg-slate-700 text-slate-300 font-bold text-xs transition-all flex items-center gap-1.5 shadow-sm active:scale-95 shrink-0" title="Acak soal & opsi baru">
          <span>🎲 Acak Baru</span>
        </button>

        ${!window.kanjiFormSubmitted ? `
          <button onclick="window.submitGoogleFormKanji()" class="flex-1 sm:flex-initial px-6 py-2.5 rounded-xl bg-gradient-to-r from-rose-600 via-red-600 to-amber-600 hover:from-rose-500 hover:to-amber-500 text-white font-extrabold text-xs shadow-lg shadow-rose-600/30 transition-all active:scale-95 flex items-center justify-center gap-2">
            <span>🚀 Kumpulkan Jawaban Kanji</span>
          </button>
        ` : `
          <button onclick="window.acakSoalKanjiForm()" class="flex-1 sm:flex-initial px-6 py-2.5 rounded-xl bg-gradient-to-r from-rose-600 to-amber-600 hover:from-rose-500 hover:to-amber-500 text-white font-extrabold text-xs shadow-lg transition-all active:scale-95 flex items-center justify-center gap-2">
            <span>🎲 Mulai Ujian Baru (Acak Soal)</span>
          </button>
        `}
      </div>
    </div>
  `;
};

/**
 * Handle pemilihan jawaban
 */
window.selectKanjiFormAnswer = function(questionIndex, optionIndex) {
  if (window.kanjiFormSubmitted) return;
  window.kanjiFormUserAnswers[questionIndex] = optionIndex;

  const card = document.getElementById(`kanji_card_${questionIndex}`);
  if (card) {
    const labels = card.querySelectorAll('label');
    labels.forEach((lbl, idx) => {
      const spanLetter = lbl.querySelector('span:first-of-type');
      if (idx === optionIndex) {
        lbl.className = 'flex items-center gap-3.5 p-3.5 rounded-xl border border-rose-500 bg-rose-950/40 text-white shadow-sm ring-1 ring-rose-500/60 cursor-pointer transition-all active:scale-[0.99]';
        if (spanLetter) spanLetter.className = 'w-6 h-6 rounded-lg bg-rose-600 text-white font-black flex items-center justify-center text-xs shrink-0';
      } else {
        lbl.className = 'flex items-center gap-3.5 p-3.5 rounded-xl border border-slate-800 hover:border-rose-500/50 hover:bg-slate-800/60 bg-slate-900/60 cursor-pointer transition-all active:scale-[0.99]';
        if (spanLetter) spanLetter.className = 'w-6 h-6 rounded-lg bg-slate-800 text-slate-400 border border-slate-700 flex items-center justify-center text-xs font-bold shrink-0';
      }
    });
  }

  const answeredCount = Object.keys(window.kanjiFormUserAnswers).length;
  const countElem = document.getElementById('kanjiFormAnsweredCount');
  if (countElem) countElem.innerText = answeredCount;
};

/**
 * Submit Jawaban & Evaluasi Hasil
 */
window.submitGoogleFormKanji = function() {
  const answeredCount = Object.keys(window.kanjiFormUserAnswers).length;
  const totalQuestions = window.kanjiFormQuestions.length;

  if (answeredCount < totalQuestions) {
    const remaining = totalQuestions - answeredCount;
    const confirmSubmit = confirm(`Masih ada ${remaining} soal yang belum dijawab. Apakah kamu yakin ingin mengumpulkan sekarang?`);
    if (!confirmSubmit) return;
  }

  window.kanjiFormSubmitted = true;
  if (window.SenseiTracker && typeof window.SenseiTracker.recordKanjiSession === 'function') {
    window.kanjiLastSessionResult = window.SenseiTracker.recordKanjiSession(window.kanjiFormQuestions, window.kanjiFormUserAnswers);
  }
  window.renderKanjiFormCards();

  const container = document.getElementById('googleFormKanjiContainer');
  if (container) {
    container.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }
};
