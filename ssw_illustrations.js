/**
 * SENSEI SSW - OFFICIAL AGRICULTURE SKILL ASSESSMENT (LIVESTOCK FARMING)
 * High-definition visual technical illustrations & diagrams for CBT Exam Simulator.
 * Standards: NCA (全国農業会議所) / Prometric Tokutei Ginou 1.
 */

window.getSswIllustration = function(q, qIndex) {
  if (!q) return '';
  const qid = q.id || '';

  function makeCard(title, badge, svgContent) {
    return `
      <div class="w-full max-w-xl mx-auto my-3">
        <div class="flex items-center justify-between mb-1.5 px-1">
          <span class="text-xs font-bold text-amber-300 flex items-center gap-1.5">
            <span>🖼️</span> <span>${title}</span>
          </span>
          <span class="text-[10px] font-black px-2 py-0.5 rounded-full bg-amber-500/20 text-amber-300 border border-amber-500/30">
            ${badge}
          </span>
        </div>
        <div class="w-full bg-slate-950/90 p-4 rounded-2xl border border-amber-500/30 shadow-lg flex flex-col items-center justify-center">
          ${svgContent}
        </div>
      </div>
    `;
  }

  // 1. ssw_bio_01: Bak Desinfeksi Sepatu Bot (靴底消毒槽)
  if (qid === 'ssw_bio_01') {
    return makeCard("Ilustrasi Praktis: Prosedur Biosekuriti Pintu Kandang", "防疫管理 (Biosekuriti)", `
      <svg viewBox="0 0 420 180" class="w-full max-w-md h-auto" xmlns="http://www.w3.org/2000/svg">
        <rect width="420" height="180" rx="12" fill="#090d16"/>
        <!-- Lantai Pintu Kandang -->
        <rect x="20" y="130" width="380" height="35" rx="4" fill="#1e293b"/>
        <text x="210" y="152" fill="#94a3b8" font-size="11" text-anchor="middle" font-weight="bold">Pintu Masuk Area Kandang Ternak (畜舎入口)</text>
        
        <!-- Bak Desinfektan Kuning -->
        <rect x="110" y="75" width="200" height="55" rx="8" fill="#eab308" stroke="#ca8a04" stroke-width="3"/>
        <rect x="120" y="85" width="180" height="35" rx="4" fill="#0284c7" opacity="0.85"/>
        <text x="210" y="107" fill="#ffffff" font-size="13" font-weight="900" text-anchor="middle" letter-spacing="1">靴 底 消 毒 槽</text>
        <text x="210" y="122" fill="#e0f2fe" font-size="9" text-anchor="middle">(Bak Rendam Desinfektan Sepatu Bot)</text>

        <!-- Sepatu Bot Kerja Kiri & Kanan -->
        <path d="M 50 120 L 50 65 Q 50 60 55 60 L 75 60 Q 80 60 80 65 L 80 105 L 95 105 Q 100 105 100 115 L 100 125 L 45 125 Z" fill="#38bdf8" stroke="#0284c7" stroke-width="2"/>
        <text x="70" y="52" fill="#38bdf8" font-size="10" font-weight="bold" text-anchor="middle">長靴</text>
        <text x="70" y="138" fill="#cbd5e1" font-size="9" text-anchor="middle">Sepatu Bot</text>

        <!-- Panah Masuk Celup -->
        <path d="M 85 85 Q 115 65 140 80" fill="none" stroke="#22c55e" stroke-width="3" stroke-dasharray="4,3" marker-end="url(#arrow)"/>
        <circle cx="140" cy="80" r="4" fill="#22c55e"/>
        <text x="170" y="55" fill="#4ade80" font-size="10" font-weight="bold">① Celup &amp; Sikat Bot</text>
      </svg>
    `);
  }

  // 2. ssw_bio_02: Taburan Kapur Tohor Putih (消石灰)
  if (qid === 'ssw_bio_02') {
    return makeCard("Ilustrasi: Sanitasi Pagar & Batas Luar Kandang", "衛生資材 (Bahan Desinfektan)", `
      <svg viewBox="0 0 420 180" class="w-full max-w-md h-auto" xmlns="http://www.w3.org/2000/svg">
        <rect width="420" height="180" rx="12" fill="#090d16"/>
        <!-- Pagar Peternakan -->
        <line x1="30" y1="90" x2="390" y2="90" stroke="#475569" stroke-width="4"/>
        <line x1="30" y1="120" x2="390" y2="120" stroke="#475569" stroke-width="4"/>
        <line x1="60" y1="60" x2="60" y2="140" stroke="#64748b" stroke-width="6"/>
        <line x1="160" y1="60" x2="160" y2="140" stroke="#64748b" stroke-width="6"/>
        <line x1="260" y1="60" x2="260" y2="140" stroke="#64748b" stroke-width="6"/>
        <line x1="360" y1="60" x2="360" y2="140" stroke="#64748b" stroke-width="6"/>
        
        <!-- Jalur Putih Kapur Tohor -->
        <rect x="20" y="135" width="380" height="30" rx="6" fill="#f8fafc" stroke="#cbd5e1" stroke-width="2"/>
        <text x="210" y="154" fill="#0f172a" font-size="12" font-weight="900" text-anchor="middle">消石灰 散布帯 (Jalur Taburan Kapur Tohor Putih)</text>

        <!-- Sak Kapur Tohor di Samping -->
        <rect x="290" y="45" width="55" height="70" rx="4" fill="#e2e8f0" stroke="#94a3b8" stroke-width="2"/>
        <text x="317" y="70" fill="#0f172a" font-size="11" font-weight="bold" text-anchor="middle">消石灰</text>
        <text x="317" y="85" fill="#475569" font-size="8" text-anchor="middle">Shousekkai</text>
        <text x="317" y="100" fill="#dc2626" font-size="9" font-weight="bold" text-anchor="middle">20 kg</text>
      </svg>
    `);
  }

  // 3. ssw_sapi_02: Deteksi Penyakit Mastitis / Uji CMT
  if (qid === 'ssw_sapi_02') {
    return makeCard("Alat Deteksi Mastitis: Uji CMT (California Mastitis Test)", "乳房炎検査 (Tes Radang Ambing)", `
      <svg viewBox="0 0 420 190" class="w-full max-w-md h-auto" xmlns="http://www.w3.org/2000/svg">
        <rect width="420" height="190" rx="12" fill="#090d16"/>
        <!-- Papan Paddle CMT (4 Cawan Puting) -->
        <rect x="80" y="25" width="260" height="140" rx="20" fill="#334155" stroke="#64748b" stroke-width="3"/>
        <rect x="195" y="150" width="30" height="35" rx="5" fill="#475569"/>
        <text x="210" y="172" fill="#e2e8f0" font-size="10" font-weight="bold" text-anchor="middle">Pegangan</text>

        <!-- 4 Cawan Puting: Kiri Depan, Kanan Depan, Kiri Belakang, Kanan Belakang -->
        <!-- Normal A -->
        <circle cx="140" cy="65" r="30" fill="#f8fafc" stroke="#94a3b8" stroke-width="2"/>
        <text x="140" y="65" fill="#059669" font-size="10" font-weight="bold" text-anchor="middle">Normal (-)</text>
        <text x="140" y="78" fill="#475569" font-size="8" text-anchor="middle">Encer Putih</text>

        <!-- Normal B -->
        <circle cx="280" cy="65" r="30" fill="#f8fafc" stroke="#94a3b8" stroke-width="2"/>
        <text x="280" y="65" fill="#059669" font-size="10" font-weight="bold" text-anchor="middle">Normal (-)</text>
        <text x="280" y="78" fill="#475569" font-size="8" text-anchor="middle">Encer Putih</text>

        <!-- Normal C -->
        <circle cx="140" cy="125" r="25" fill="#f8fafc" stroke="#94a3b8" stroke-width="2"/>
        <text x="140" y="128" fill="#059669" font-size="9" font-weight="bold" text-anchor="middle">Normal (-)</text>

        <!-- POSITIF MASTITIS (Gel Ungu) -->
        <circle cx="280" cy="125" r="25" fill="#9333ea" stroke="#dc2626" stroke-width="3"/>
        <text x="280" y="124" fill="#ffffff" font-size="10" font-weight="900" text-anchor="middle">MASTITIS (+)</text>
        <text x="280" y="136" fill="#fef08a" font-size="8" font-weight="bold" text-anchor="middle">Gel Menggumpal</text>
      </svg>
    `);
  }

  // 4. ssw_sapi_03: Post-Dipping Cup (搾乳後ディッピング)
  if (qid === 'ssw_sapi_03') {
    return makeCard("Prosedur Sanitasi Puting: Post-Dipping Antiseptik", "搾乳衛生 (Sanitasi Ambing)", `
      <svg viewBox="0 0 420 180" class="w-full max-w-md h-auto" xmlns="http://www.w3.org/2000/svg">
        <rect width="420" height="180" rx="12" fill="#090d16"/>
        <!-- Puting Sapi -->
        <path d="M 190 20 L 190 70 Q 190 90 210 90 Q 230 90 230 70 L 230 20 Z" fill="#fed7aa" stroke="#fb923c" stroke-width="2"/>
        <text x="210" y="45" fill="#9a3412" font-size="10" font-weight="bold" text-anchor="middle">Puting Susu (乳頭)</text>
        
        <!-- Cup Celup Dipping -->
        <path d="M 175 75 L 180 150 L 240 150 L 245 75 Z" fill="#0284c7" stroke="#38bdf8" stroke-width="2"/>
        <rect x="182" y="85" width="56" height="55" rx="3" fill="#b45309" opacity="0.9"/>
        <text x="210" y="115" fill="#fef08a" font-size="10" font-weight="bold" text-anchor="middle">Cairan Iodin</text>
        <text x="210" y="130" fill="#ffffff" font-size="8" text-anchor="middle">(Desinfektan)</text>

        <!-- Keterangan Panah -->
        <path d="M 130 115 L 170 115" stroke="#38bdf8" stroke-width="2" marker-end="url(#arrow)"/>
        <text x="90" y="118" fill="#e0f2fe" font-size="10" font-weight="bold">Dipping Cup</text>
        <text x="90" y="132" fill="#94a3b8" font-size="8">(Gelas Celup)</text>

        <text x="320" y="85" fill="#4ade80" font-size="11" font-weight="bold">✅ Tujuan Post-Dipping:</text>
        <text x="320" y="105" fill="#cbd5e1" font-size="9">Menutup lubang puting</text>
        <text x="320" y="120" fill="#cbd5e1" font-size="9">Cegah bakteri mastitis</text>
      </svg>
    `);
  }

  // 5. ssw_sapi_06: Diagram 4 Lambung Sapi (Ruminansia)
  if (qid === 'ssw_sapi_06') {
    return makeCard("Anatomi Ruminansia: 4 Bagian Lambung Sapi", "消化器系 (Sistem Pencernaan Sapi)", `
      <svg viewBox="0 0 420 200" class="w-full max-w-md h-auto" xmlns="http://www.w3.org/2000/svg">
        <rect width="420" height="200" rx="12" fill="#090d16"/>
        <!-- Esofagus / Kerongkongan -->
        <path d="M 30 50 Q 80 50 110 70" fill="none" stroke="#94a3b8" stroke-width="8"/>
        <text x="50" y="38" fill="#94a3b8" font-size="9" font-weight="bold">Kerongkongan</text>

        <!-- 1. RUMEN (Terbesar) -->
        <ellipse cx="230" cy="95" rx="110" ry="65" fill="#1e3a8a" stroke="#3b82f6" stroke-width="3"/>
        <text x="230" y="85" fill="#ffffff" font-size="13" font-weight="900" text-anchor="middle">第1胃: ルーメン (Rumen)</text>
        <text x="230" y="103" fill="#bfdbfe" font-size="10" font-weight="bold" text-anchor="middle">Kapasitas ~80% (Fermentasi Mikroba)</text>
        <text x="230" y="118" fill="#93c5fd" font-size="9" text-anchor="middle">Mencerna serat rumput/silase</text>

        <!-- 2. RETIKULUM (Jala) -->
        <circle cx="105" cy="110" r="35" fill="#065f46" stroke="#10b981" stroke-width="2"/>
        <text x="105" y="108" fill="#ffffff" font-size="9" font-weight="bold" text-anchor="middle">第2胃: Retikulum</text>
        <text x="105" y="122" fill="#a7f3d0" font-size="8" text-anchor="middle">(Perut Jala)</text>

        <!-- 3. OMASUM (Buku) -->
        <ellipse cx="290" cy="160" rx="35" ry="25" fill="#854d0e" stroke="#eab308" stroke-width="2"/>
        <text x="290" y="158" fill="#ffffff" font-size="9" font-weight="bold" text-anchor="middle">第3胃: Omasum</text>
        <text x="290" y="170" fill="#fef08a" font-size="8" text-anchor="middle">(Perut Buku)</text>

        <!-- 4. ABOMASUM (Lambung Sejati / Enzimatis) -->
        <ellipse cx="190" cy="170" rx="45" ry="22" fill="#991b1b" stroke="#ef4444" stroke-width="2"/>
        <text x="190" y="168" fill="#ffffff" font-size="9" font-weight="bold" text-anchor="middle">第4胃: Abomasum</text>
        <text x="190" y="180" fill="#fecaca" font-size="8" text-anchor="middle">(Lambung Kelenjar / Asam)</text>
      </svg>
    `);
  }

  // 6. ssw_potong_01: Wagyu Marbling Sashi (黒毛和種 霜降り肉)
  if (qid === 'ssw_potong_01') {
    return makeCard("Karakteristik Daging Wagyu: Marbling Lemak (霜降り)", "和牛肉質 (Kualitas Daging Sapi Jepang)", `
      <svg viewBox="0 0 420 180" class="w-full max-w-md h-auto" xmlns="http://www.w3.org/2000/svg">
        <rect width="420" height="180" rx="12" fill="#090d16"/>
        <!-- Steak Karkas Wagyu -->
        <path d="M 60 40 Q 140 20 280 35 Q 360 45 360 110 Q 360 150 290 155 Q 180 160 80 145 Q 40 120 60 40 Z" fill="#b91c1c" stroke="#dc2626" stroke-width="3"/>
        
        <!-- Marbling Putih Shimofuri (Bercak Lemak Halus) -->
        <path d="M 90 60 Q 120 70 140 55" stroke="#ffffff" stroke-width="3" stroke-linecap="round" fill="none"/>
        <path d="M 160 50 Q 180 65 210 55" stroke="#ffffff" stroke-width="3.5" stroke-linecap="round" fill="none"/>
        <path d="M 230 45 Q 260 60 290 50" stroke="#ffffff" stroke-width="4" stroke-linecap="round" fill="none"/>
        <path d="M 110 90 Q 140 100 170 85" stroke="#ffffff" stroke-width="3" stroke-linecap="round" fill="none"/>
        <path d="M 190 85 Q 220 105 250 90" stroke="#ffffff" stroke-width="4" stroke-linecap="round" fill="none"/>
        <path d="M 270 80 Q 300 95 330 85" stroke="#ffffff" stroke-width="3" stroke-linecap="round" fill="none"/>
        <path d="M 130 125 Q 160 135 200 120" stroke="#ffffff" stroke-width="3.5" stroke-linecap="round" fill="none"/>
        <path d="M 220 120 Q 250 140 280 125" stroke="#ffffff" stroke-width="3" stroke-linecap="round" fill="none"/>

        <rect x="80" y="125" width="260" height="30" rx="6" fill="#0f172a" opacity="0.9" stroke="#cbd5e1" stroke-width="1"/>
        <text x="210" y="145" fill="#fef08a" font-size="11" font-weight="900" text-anchor="middle">霜降り (Shimofuri / Marbling Lemak Halus)</text>
      </svg>
    `);
  }

  // 7. ssw_potong_04: Pemotongan Kuku Sapi (削蹄 - Sakutei)
  if (qid === 'ssw_potong_04') {
    return makeCard("Perawatan Kaki: Pemotongan Kuku Sapi (削蹄 - Sakutei)", "肢蹄管理 (Manajemen Kuku & Kaki)", `
      <svg viewBox="0 0 420 180" class="w-full max-w-md h-auto" xmlns="http://www.w3.org/2000/svg">
        <rect width="420" height="180" rx="12" fill="#090d16"/>
        
        <!-- Kuku Normal Terawat -->
        <g transform="translate(60, 20)">
          <text x="60" y="20" fill="#4ade80" font-size="11" font-weight="bold" text-anchor="middle">✅ Kuku Sehat (削蹄後)</text>
          <path d="M 30 40 L 30 100 L 90 100 L 90 70 L 65 40 Z" fill="#334155" stroke="#64748b" stroke-width="2"/>
          <line x1="20" y1="102" x2="100" y2="102" stroke="#22c55e" stroke-width="3"/>
          <text x="60" y="125" fill="#cbd5e1" font-size="9" text-anchor="middle">Sudut ideal ~50°</text>
          <text x="60" y="140" fill="#94a3b8" font-size="8" text-anchor="middle">Pijakan rata &amp; stabil</text>
        </g>

        <!-- Kuku Abnormal Terlalu Panjang -->
        <g transform="translate(240, 20)">
          <text x="60" y="20" fill="#f87171" font-size="11" font-weight="bold" text-anchor="middle">❌ Kuku Memanjang (過長蹄)</text>
          <path d="M 30 40 L 30 100 L 120 100 Q 110 85 85 70 L 65 40 Z" fill="#7f1d1d" stroke="#ef4444" stroke-width="2"/>
          <line x1="20" y1="102" x2="130" y2="102" stroke="#ef4444" stroke-width="3" stroke-dasharray="3,3"/>
          <text x="60" y="125" fill="#fca5a5" font-size="9" text-anchor="middle">Rentan infeksi kuku</text>
          <text x="60" y="140" fill="#94a3b8" font-size="8" text-anchor="middle">Harus segera dipotong (削蹄)</text>
        </g>
      </svg>
    `);
  }

  // 8. ssw_babi_02: Kandang Melahirkan Babi (Farrowing Crate / 分娩柵)
  if (qid === 'ssw_babi_02') {
    return makeCard("Struktur Kandang Farrowing Babi (分娩柵 - Asshi Boushi)", "分娩管理 (Pencegahan Anak Tertindih)", `
      <svg viewBox="0 0 420 190" class="w-full max-w-md h-auto" xmlns="http://www.w3.org/2000/svg">
        <rect width="420" height="190" rx="12" fill="#090d16"/>
        <!-- Lantai Kandang -->
        <rect x="30" y="30" width="360" height="130" rx="8" fill="#1e293b" stroke="#475569" stroke-width="2"/>
        
        <!-- Sekat Induk (Farrowing Crate Bar Tengah) -->
        <rect x="130" y="45" width="160" height="100" rx="6" fill="#334155" stroke="#94a3b8" stroke-width="3"/>
        <!-- Gambar Induk Babi di Tengah -->
        <ellipse cx="210" cy="95" rx="65" ry="32" fill="#f472b6" stroke="#db2777" stroke-width="2"/>
        <text x="210" y="99" fill="#831843" font-size="12" font-weight="bold" text-anchor="middle">Induk Babi (~200kg)</text>

        <!-- Area Aman Anak Babi (Samping Kiri & Kanan) -->
        <rect x="40" y="50" width="80" height="90" rx="4" fill="#065f46" stroke="#10b981" stroke-width="2"/>
        <circle cx="80" cy="80" r="14" fill="#fbcfe8"/>
        <circle cx="80" cy="115" r="14" fill="#fbcfe8"/>
        <text x="80" y="65" fill="#4ade80" font-size="9" font-weight="bold" text-anchor="middle">Area Aman</text>
        <text x="80" y="145" fill="#a7f3d0" font-size="8" text-anchor="middle">Lampu Hangat</text>

        <!-- Keterangan Fungsi Sekat -->
        <text x="210" y="175" fill="#fef08a" font-size="11" font-weight="bold" text-anchor="middle">Fungsi Pagar: Mencegah Anak Babi Mati Tertindih (圧死防止)</text>
      </svg>
    `);
  }

  // 9. ssw_unggas_01: Sistem Ventilasi Terowongan (Tunnel Ventilation)
  if (qid === 'ssw_unggas_01' || qid === 'ssw_unggas_02') {
    return makeCard("Sistem Kandang Modern: Tunnel Ventilation Ayam", "環境管理 (Ventilasi & Suhu Kandang)", `
      <svg viewBox="0 0 420 180" class="w-full max-w-md h-auto" xmlns="http://www.w3.org/2000/svg">
        <rect width="420" height="180" rx="12" fill="#090d16"/>
        <!-- Bangunan Kandang Tertutup (Closed House) -->
        <rect x="40" y="40" width="340" height="100" rx="6" fill="#1e293b" stroke="#64748b" stroke-width="2"/>

        <!-- Inlet / Cooling Pad (Kiri) -->
        <rect x="40" y="55" width="20" height="70" fill="#0284c7" stroke="#38bdf8" stroke-width="2"/>
        <text x="28" y="95" fill="#38bdf8" font-size="9" font-weight="bold" text-anchor="middle" transform="rotate(-90 28,95)">Cooling Pad</text>

        <!-- Outlet / Kipas Exhaust Fan (Kanan) -->
        <rect x="360" y="55" width="20" height="70" fill="#dc2626" stroke="#f87171" stroke-width="2"/>
        <text x="395" y="95" fill="#f87171" font-size="9" font-weight="bold" text-anchor="middle" transform="rotate(90 395,95)">Exhaust Fan</text>

        <!-- Panah Aliran Udara Terowongan Sepanjang Kandang -->
        <path d="M 80 70 L 330 70" stroke="#38bdf8" stroke-width="3" stroke-dasharray="6,4"/>
        <path d="M 80 90 L 330 90" stroke="#38bdf8" stroke-width="3" stroke-dasharray="6,4"/>
        <path d="M 80 110 L 330 110" stroke="#38bdf8" stroke-width="3" stroke-dasharray="6,4"/>
        
        <text x="205" y="85" fill="#f8fafc" font-size="11" font-weight="900" text-anchor="middle">トンネル換気 (Tunnel Ventilation)</text>
        <text x="205" y="103" fill="#93c5fd" font-size="9" text-anchor="middle">Udara segar masuk dingin ➔ Ditarik cepat keluar oleh kipas blower</text>
        <text x="210" y="160" fill="#4ade80" font-size="10" font-weight="bold" text-anchor="middle">Menjaga ayam dari stres panas (熱中症) &amp; membuang gas amonia</text>
      </svg>
    `);
  }

  // 10. ssw_term_06: Papan Rambu Jepang 『関係者以外 立入禁止』
  if (qid === 'ssw_term_06') {
    return makeCard("Rambu Keselamatan & Biosekuriti Kerja Lapangan", "安全標識 (Papan Peringatan Resmi)", `
      <svg viewBox="0 0 420 180" class="w-full max-w-md h-auto" xmlns="http://www.w3.org/2000/svg">
        <rect width="420" height="180" rx="12" fill="#090d16"/>
        <!-- Tiang Plang -->
        <rect x="195" y="120" width="30" height="50" fill="#475569"/>
        
        <!-- Papan Rambu Kuning Putih Merah -->
        <rect x="70" y="25" width="280" height="105" rx="8" fill="#ffffff" stroke="#dc2626" stroke-width="5"/>
        <rect x="80" y="35" width="260" height="35" rx="4" fill="#dc2626"/>
        
        <text x="210" y="58" fill="#ffffff" font-size="16" font-weight="900" text-anchor="middle" letter-spacing="2">立 入 禁 止</text>
        <text x="210" y="85" fill="#0f172a" font-size="13" font-weight="bold" text-anchor="middle">関 係 者 以 外</text>
        <text x="210" y="102" fill="#475569" font-size="10" font-weight="bold" text-anchor="middle">KEEP OUT / DILARANG MASUK</text>
        <text x="210" y="117" fill="#dc2626" font-size="8" text-anchor="middle">Demi pencegahan wabah penyakit ternak (防疫管理)</text>
      </svg>
    `);
  }

  return '';
};
