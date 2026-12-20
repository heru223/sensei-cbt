/**
 * SENSEI 5Q - TEST PEMAHAMAN BUNPOU & DIALOG PERCAKAPAN (BAB 1 - 50)
 * Google Form Style terinspirasi dari Nihongo Online Gakkou & Kurikulum Resmi Minna no Nihongo.
 * 
 * Fitur Utama:
 * 1. 🎲 Acak Soal Baru (Fresh Set): Mengocok ulang bank soal & mengacak urutan opsi pilihan (A, B, C, D).
 * 2. ⚡ Preset Jumlah Soal: 10 Soal (Sprint), 15 Soal (Standar), atau Semua Soal Bab Ini.
 * 3. 🎯 552+ Soal Bunpou Lengkap Bab 1-50 (N5: Bab 1-25 & N4: Bab 26-50).
 * 4. 📝 Dialog Percakapan Dua Arah (A & B) + Tanda Kurung Konteks (　).
 * 5. 💯 Normalisasi Nilai 100 Poin Penuh + Penjelasan Rumus Lengkap.
 * 6. 🔥 Drill Soal Salah Saja (Review Mode).
 */

window.pemahamanConfig = {
  bab: '1',                  // '1'..'50', 'all_n5', 'all_n4', 'all'
  questionCount: 'all',      // '10', '15', '25', '30', '50', '100', 'all'
  onlyWrongMode: false,
  instantCheck: true
};

window.togglePemahamanInstantCheck = function() {
  window.pemahamanConfig.instantCheck = !window.pemahamanConfig.instantCheck;
  window.renderPemahamanCards('all');
};

window.pemahamanQuestions = [];
window.pemahamanUserAnswers = {};
window.pemahamanSubmitted = false;
window.pemahamanWrongQuestions = [];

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
 * Mengocok soal dari pool bab yang dipilih serta mengocok posisi opsi jawaban (A, B, C, D)
 */
window.acakSoalPemahaman = function() {
  window.pemahamanSubmitted = false;
  window.pemahamanUserAnswers = {};
  window.preparePemahamanQuestions();
  window.renderPemahamanCards();

  // Scroll smoothly to top of container
  const container = document.getElementById('googleFormPemahamanContainer');
  if (container) {
    container.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }

  // Toast notification
  if (typeof window.showToastNotification === 'function') {
    window.showToastNotification('🎲 Soal Baru & Urutan Pilihan Berhasil Diacak!');
  }
};

/**
 * Inisialisasi Google Form Pemahaman dengan opsi custom
 */
window.initGoogleFormPemahaman = function(config = {}) {
  if (config.bab !== undefined) {
    window.pemahamanConfig.bab = String(config.bab);
  }
  if (config.questionCount !== undefined) {
    window.pemahamanConfig.questionCount = String(config.questionCount);
  }
  if (config.onlyWrongMode !== undefined) {
    window.pemahamanConfig.onlyWrongMode = config.onlyWrongMode;
  }

  window.pemahamanSubmitted = false;
  window.pemahamanUserAnswers = {};
  window.preparePemahamanQuestions();
  window.renderPemahamanCards();
};

/**
 * Render ulang dengan memilih Bab tertentu
 */
window.renderGoogleFormPemahaman = function(babOverride) {
  if (babOverride !== undefined) {
    window.pemahamanConfig.bab = String(babOverride);
    window.pemahamanConfig.onlyWrongMode = false;
  }
  window.pemahamanSubmitted = false;
  window.pemahamanUserAnswers = {};
  window.preparePemahamanQuestions();
  window.renderPemahamanCards();
};

/**
 * Siapkan pool soal, acak urutan soal, dan acak urutan pilihan (A, B, C, D)
 */
window.preparePemahamanQuestions = function() {
  const db = window.MINNA_PEMAHAMAN_DATA || {};
  let pool = [];

  if (window.pemahamanConfig.onlyWrongMode && window.pemahamanWrongQuestions.length > 0) {
    // Mode review soal salah
    pool = JSON.parse(JSON.stringify(window.pemahamanWrongQuestions));
  } else {
    const bChoice = window.pemahamanConfig.bab;
    if (bChoice === 'all') {
      Object.keys(db).forEach(b => {
        pool = pool.concat(db[b].map(q => ({ ...q, bab: b })));
      });
    } else if (bChoice === 'all_n5') {
      Object.keys(db).filter(b => parseInt(b) <= 25).forEach(b => {
        pool = pool.concat(db[b].map(q => ({ ...q, bab: b })));
      });
    } else if (bChoice === 'all_n4') {
      Object.keys(db).filter(b => parseInt(b) >= 26).forEach(b => {
        pool = pool.concat(db[b].map(q => ({ ...q, bab: b })));
      });
    } else {
      const items = db[bChoice] || [];
      pool = items.map(q => ({ ...q, bab: bChoice }));
    }

    // Selalu acak urutan soal dari bank
    pool = shuffleArray(pool);

    // Filter jumlah soal sesuai preferensi pengguna
    const qCountSetting = window.pemahamanConfig.questionCount;
    if (qCountSetting !== 'all') {
      const targetCount = parseInt(qCountSetting);
      if (!isNaN(targetCount) && targetCount > 0) {
        pool = pool.slice(0, targetCount);
      }
    }
  }

  if (pool.length === 0) {
    window.pemahamanQuestions = [];
    return;
  }

  const pointsPerQuestion = 100 / pool.length;

  // Acak urutan opsi pilihan (A, B, C, D) untuk masing-masing soal
  window.pemahamanQuestions = pool.map((item, idx) => {
    const origOpts = item.opts || [];
    const origAnsIdx = item.ans !== undefined ? item.ans : 0;
    const correctOptText = origOpts[origAnsIdx];

    // Buat array pasangan teks opsi
    const shuffledOpts = shuffleArray(origOpts);
    const newAnsIdx = shuffledOpts.indexOf(correctOptText);

    return {
      id: idx + 1,
      bab: item.bab,
      q: item.q,
      opts: shuffledOpts,
      ans: newAnsIdx >= 0 ? newAnsIdx : 0,
      exp: item.exp,
      points: pointsPerQuestion
    };
  });
};

/**
 * Render Kartu Soal dan Header
 */
window.renderPemahamanCards = function(filterMode = 'all') {
  const container = document.getElementById('googleFormPemahamanContainer');
  if (!container) return;

  const totalQuestions = window.pemahamanQuestions.length;
  const cfg = window.pemahamanConfig;
  const db = window.MINNA_PEMAHAMAN_DATA || {};

  if (totalQuestions === 0) {
    container.innerHTML = `
      <div class="p-8 text-center bg-slate-900 rounded-2xl border border-red-500/30 text-red-300 space-y-3">
        <div class="text-3xl">⚠️</div>
        <div class="font-bold text-base">Belum ada soal untuk kategori ini.</div>
        <p class="text-xs text-slate-400">Silakan pilih Bab lain melalui menu di atas.</p>
        <button onclick="window.initGoogleFormPemahaman({ bab: '1', onlyWrongMode: false })" class="px-4 py-2 bg-red-600 hover:bg-red-500 text-white font-bold text-xs rounded-xl transition-all">
          Kembali ke Bab 1
        </button>
      </div>
    `;
    return;
  }

  // Hitung total soal bab saat ini di bank
  let totalInCurrentPool = 0;
  if (cfg.bab === 'all') {
    totalInCurrentPool = Object.keys(db).reduce((acc, b) => acc + (db[b] || []).length, 0);
  } else if (cfg.bab === 'all_n5') {
    totalInCurrentPool = Object.keys(db).filter(b => parseInt(b) <= 25).reduce((acc, b) => acc + (db[b] || []).length, 0);
  } else if (cfg.bab === 'all_n4') {
    totalInCurrentPool = Object.keys(db).filter(b => parseInt(b) >= 26).reduce((acc, b) => acc + (db[b] || []).length, 0);
  } else {
    totalInCurrentPool = (db[cfg.bab] || []).length;
  }

  // Generate opsi Bab selector
  let babOptionsHtml = '';
  babOptionsHtml += `<optgroup label="📗 Minna no Nihongo 1 (N5: Bab 1 - 25)">`;
  for (let i = 1; i <= 25; i++) {
    const isSelected = String(i) === cfg.bab ? 'selected' : '';
    const bCount = (db[String(i)] || []).length;
    babOptionsHtml += `<option value="${i}" ${isSelected}>Test Pemahaman Bab ${i} (${bCount} Soal)</option>`;
  }
  babOptionsHtml += `</optgroup>`;

  babOptionsHtml += `<optgroup label="📘 Minna no Nihongo 2 (N4: Bab 26 - 50)">`;
  for (let i = 26; i <= 50; i++) {
    const isSelected = String(i) === cfg.bab ? 'selected' : '';
    const bCount = (db[String(i)] || []).length;
    babOptionsHtml += `<option value="${i}" ${isSelected}>Test Pemahaman Bab ${i} (${bCount} Soal)</option>`;
  }
  babOptionsHtml += `</optgroup>`;

  babOptionsHtml += `<optgroup label="🌟 Latihan Campuran Bunpou">`;
  const n5Count = Object.keys(db).filter(b => parseInt(b) <= 25).reduce((acc, b) => acc + (db[b] || []).length, 0);
  const n4Count = Object.keys(db).filter(b => parseInt(b) >= 26).reduce((acc, b) => acc + (db[b] || []).length, 0);
  const allCount = Object.keys(db).reduce((acc, b) => acc + (db[b] || []).length, 0);
  babOptionsHtml += `<option value="all_n5" ${cfg.bab === 'all_n5' ? 'selected' : ''}>🌟 Semua Bab N5 (Bab 1 - 25 • Total ${n5Count} Soal)</option>`;
  babOptionsHtml += `<option value="all_n4" ${cfg.bab === 'all_n4' ? 'selected' : ''}>🌟 Semua Bab N4 (Bab 26 - 50 • Total ${n4Count} Soal)</option>`;
  babOptionsHtml += `<option value="all" ${cfg.bab === 'all' ? 'selected' : ''}>🏆 Monster Marathon Bunpou (Bab 1 - 50 • Total ${allCount} Soal)</option>`;
  babOptionsHtml += `</optgroup>`;

  // Generate opsi Jumlah Soal
  let countOptionsHtml = '';
  if (cfg.bab === 'all' || cfg.bab === 'all_n5' || cfg.bab === 'all_n4') {
    const counts = [
      { val: '25', label: '⚡ 25 Soal Acak (Sprint)' },
      { val: '50', label: '⚡ 50 Soal Acak (Standar)' },
      { val: '100', label: '⚡ 100 Soal Acak (Marathon)' },
      { val: 'all', label: `🔥 Semua Soal (${totalInCurrentPool} Soal)` }
    ];
    counts.forEach(c => {
      const isSel = cfg.questionCount === c.val ? 'selected' : '';
      countOptionsHtml += `<option value="${c.val}" ${isSel}>${c.label}</option>`;
    });
  } else {
    const counts = [
      { val: '10', label: '⚡ 10 Soal Acak (Sprint Drill)' },
      { val: '15', label: '⚡ 15 Soal Acak (Standar Latihan)' },
      { val: 'all', label: `🔥 Semua Soal Bab Ini (${totalInCurrentPool} Soal)` }
    ];
    counts.forEach(c => {
      const isSel = cfg.questionCount === c.val ? 'selected' : '';
      countOptionsHtml += `<option value="${c.val}" ${isSel}>${c.label}</option>`;
    });
  }

  // Judul & Badge
  let titleText = '';
  let subText = '';
  let levelBadge = '';

  if (cfg.onlyWrongMode) {
    titleText = `🔥 Sesi Review Khusus Soal Salah (${totalQuestions} Soal)`;
    subText = `Fokus pemantapan rumus dan partikel yang sebelumnya belum tepat.`;
    levelBadge = `<span class="px-2.5 py-0.5 rounded-full text-[11px] font-black uppercase tracking-wider bg-red-500/20 text-red-300 border border-red-500/40">Review Drill</span>`;
  } else if (cfg.bab === 'all') {
    titleText = `TEST PEMAHAMAN BUNPOU (BAB 1 - 50 GRAND MARATHON)`;
    subText = `Latihan pola kalimat, partikel & dialog percakapan campuran N5 dan N4.`;
    levelBadge = `<span class="px-2.5 py-0.5 rounded-full text-[11px] font-black uppercase tracking-wider bg-amber-500/20 text-amber-300 border border-amber-500/40">N5 + N4 Marathon</span>`;
  } else if (cfg.bab === 'all_n5') {
    titleText = `TEST PEMAHAMAN BUNPOU N5 (BAB 1 - 25)`;
    subText = `Latihan pola kalimat & dialog percakapan persiapan resmi NAT-TEST 5Q.`;
    levelBadge = `<span class="px-2.5 py-0.5 rounded-full text-[11px] font-black uppercase tracking-wider bg-emerald-500/20 text-emerald-300 border border-emerald-500/40">NAT-TEST 5Q (N5)</span>`;
  } else if (cfg.bab === 'all_n4') {
    titleText = `TEST PEMAHAMAN BUNPOU N4 (BAB 26 - 50)`;
    subText = `Latihan pola kalimat lanjutan persiapan resmi NAT-TEST 4Q.`;
    levelBadge = `<span class="px-2.5 py-0.5 rounded-full text-[11px] font-black uppercase tracking-wider bg-blue-500/20 text-blue-300 border border-blue-500/40">NAT-TEST 4Q (N4)</span>`;
  } else {
    const babNum = parseInt(cfg.bab);
    const isN4 = babNum >= 26;
    titleText = `TEST PEMAHAMAN BAB ${cfg.bab}`;
    subText = `Latihan pola kalimat, partikel & dialog percakapan Minna no Nihongo Bab ${cfg.bab}.`;
    levelBadge = isN4
      ? `<span class="px-2.5 py-0.5 rounded-full text-[11px] font-black uppercase tracking-wider bg-blue-500/20 text-blue-300 border border-blue-500/40">Minna 2 (N4) • Bab ${cfg.bab}</span>`
      : `<span class="px-2.5 py-0.5 rounded-full text-[11px] font-black uppercase tracking-wider bg-red-500/20 text-red-300 border border-red-500/40">Minna 1 (N5) • Bab ${cfg.bab}</span>`;
  }

  // Radar Kelemahan Tracker Widget
  const trackerWidgetHtml = (window.SenseiTracker && typeof window.SenseiTracker.renderBunpouWidget === 'function')
    ? window.SenseiTracker.renderBunpouWidget()
    : '';

  let sessionDiagnosisHtml = '';
  if (window.pemahamanSubmitted && window.SenseiTracker && typeof window.SenseiTracker.renderSessionDiagnosis === 'function') {
    sessionDiagnosisHtml = window.SenseiTracker.renderSessionDiagnosis('bunpou', window.bunpouLastSessionResult);
  }

  // Perhitungan Nilai setelah Submit
  let totalScoreHtml = '';
  let wrongCount = 0;
  let correctCount = 0;
  let totalEarned = 0;

  if (window.pemahamanSubmitted) {
    window.pemahamanWrongQuestions = [];
    window.pemahamanQuestions.forEach((q, idx) => {
      const userChoice = window.pemahamanUserAnswers[idx];
      if (userChoice === q.ans) {
        correctCount++;
        totalEarned += q.points;
      } else {
        wrongCount++;
        window.pemahamanWrongQuestions.push(q);
      }
    });

    const finalScore = Math.min(100, Math.round(totalEarned));
    const isPassed = finalScore >= 70;
    const accuracy = totalQuestions > 0 ? Math.round((correctCount / totalQuestions) * 100) : 0;

    totalScoreHtml = `
      <div class="p-5 md:p-6 rounded-2xl ${isPassed ? 'bg-gradient-to-r from-emerald-950/80 to-slate-900 border border-emerald-500/50 text-emerald-200' : 'bg-gradient-to-r from-red-950/80 to-slate-900 border border-red-500/50 text-red-200'} shadow-2xl space-y-4 animate-in fade-in duration-300">
        <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b ${isPassed ? 'border-emerald-500/30' : 'border-red-500/30'} pb-4">
          <div>
            <div class="flex items-center gap-2">
              <span class="px-2.5 py-0.5 rounded text-xs font-black uppercase tracking-wider ${isPassed ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/40' : 'bg-red-500/20 text-red-400 border border-red-500/40'}">
                ${isPassed ? '🎉 LULUS PEMAHAMAN (合格)' : '⚠️ BELUM LULUS (不合格)'}
              </span>
              <span class="text-xs text-slate-400 font-semibold">Standar Lulus: 70 Poin</span>
            </div>
            <div class="text-3xl md:text-4xl font-black mt-2 text-white flex items-baseline gap-2">
              <span>${finalScore}</span>
              <span class="text-base font-normal text-slate-400">/ 100 Poin</span>
              <span class="text-sm font-bold ml-2 ${isPassed ? 'text-emerald-400' : 'text-amber-400'}">(${accuracy}% Akurasi)</span>
            </div>
          </div>
          <div class="flex items-center gap-3">
            <div class="text-right">
              <div class="text-xs text-slate-400">Benar: <b class="text-emerald-400">${correctCount}</b> | Salah: <b class="text-red-400">${wrongCount}</b></div>
              <div class="text-xs text-slate-500 mt-0.5">Total ${totalQuestions} Soal Bunpou</div>
            </div>
            <div class="text-4xl md:text-5xl">${isPassed ? '💮' : '💪'}</div>
          </div>
        </div>

        ${sessionDiagnosisHtml}

        <div class="flex flex-wrap items-center justify-between gap-3 pt-1">
          <div class="flex items-center gap-2">
            <span class="text-xs font-bold text-slate-300">Filter Tampilan:</span>
            <button onclick="window.renderPemahamanCards('all')" class="px-2.5 py-1 text-xs font-bold rounded-lg border ${filterMode === 'all' ? 'bg-red-600 border-red-400 text-white' : 'bg-slate-800 border-slate-700 text-slate-300'}">Semua (${totalQuestions})</button>
            <button onclick="window.renderPemahamanCards('wrong')" class="px-2.5 py-1 text-xs font-bold rounded-lg border ${filterMode === 'wrong' ? 'bg-red-600 border-red-400 text-white' : 'bg-slate-800 border-slate-700 text-red-400'}">Salah Saja (${wrongCount})</button>
          </div>

          <div class="flex flex-wrap items-center gap-2">
            ${wrongCount > 0 ? `
              <button onclick="window.initGoogleFormPemahaman({ onlyWrongMode: true })" class="px-3.5 py-1.5 rounded-lg bg-red-600 hover:bg-red-500 text-white font-bold text-xs shadow transition-all flex items-center gap-1.5 active:scale-95">
                <span>🔥 Drill ${wrongCount} Soal Yang Salah Saja</span>
              </button>
            ` : ''}
            <button onclick="window.acakSoalPemahaman()" class="px-3 py-1.5 rounded-lg bg-gradient-to-r from-red-600 to-amber-600 hover:from-red-500 hover:to-amber-500 text-white font-bold text-xs shadow-md transition-all active:scale-95 flex items-center gap-1.5">
              <span>🎲 Acak Soal Baru (Fresh Set)</span>
            </button>
          </div>
        </div>
      </div>
    `;
  }

  // Render Kartu Soal
  let cardsHtml = '';
  window.pemahamanQuestions.forEach((q, qIdx) => {
    const userChoice = window.pemahamanUserAnswers[qIdx];
    const isEvaluated = window.pemahamanSubmitted || (cfg.instantCheck && userChoice !== undefined);
    const isCorrect = userChoice === q.ans;

    if (filterMode === 'wrong' && isCorrect) return;

    let cardBorder = 'border-slate-800';
    let statusBadge = '';

    if (isEvaluated) {
      const ptsEarned = isCorrect ? (Math.round(q.points * 10) / 10) : 0;
      if (isCorrect) {
        cardBorder = 'border-emerald-500/60 bg-emerald-950/20';
        statusBadge = `<span class="text-xs font-bold text-emerald-400 bg-emerald-500/10 px-2.5 py-1 rounded-md border border-emerald-500/30 flex items-center gap-1">✓ Benar (+${ptsEarned} poin)</span>`;
      } else {
        cardBorder = 'border-red-500/60 bg-red-950/20';
        statusBadge = `<span class="text-xs font-bold text-red-400 bg-red-500/10 px-2.5 py-1 rounded-md border border-red-500/30 flex items-center gap-1">✗ Salah (0 poin)</span>`;
      }
    }

    const letters = ['A', 'B', 'C', 'D'];
    let optsHtml = '';
    q.opts.forEach((opt, optIdx) => {
      const isChecked = userChoice === optIdx;
      let optClass = 'border-slate-800 hover:border-red-500/50 hover:bg-slate-800/60 bg-slate-900/60';
      let letterBadgeClass = 'bg-slate-800 text-slate-400 border border-slate-700';

      if (isEvaluated) {
        if (optIdx === q.ans) {
          optClass = 'border-emerald-500 bg-emerald-950/40 text-emerald-300 font-bold shadow-sm ring-1 ring-emerald-500/50';
          letterBadgeClass = 'bg-emerald-500 text-slate-950 font-black';
        } else if (isChecked && optIdx !== q.ans) {
          optClass = 'border-red-500 bg-red-950/40 text-red-300 line-through opacity-80';
          letterBadgeClass = 'bg-red-500 text-white font-black';
        }
      } else if (isChecked) {
        optClass = 'border-red-500 bg-red-950/40 text-white shadow-sm ring-1 ring-red-500/60';
        letterBadgeClass = 'bg-red-600 text-white font-black';
      }

      optsHtml += `
        <label class="flex items-center gap-3.5 p-3.5 rounded-xl border ${optClass} cursor-pointer transition-all active:scale-[0.99]">
          <input type="radio" name="pemahaman_q_${qIdx}" value="${optIdx}" ${isChecked ? 'checked' : ''} ${isEvaluated ? 'disabled' : ''} onchange="window.selectPemahamanAnswer(${qIdx}, ${optIdx})" class="hidden">
          <span class="w-6 h-6 rounded-lg ${letterBadgeClass} flex items-center justify-center text-xs font-bold shrink-0">${letters[optIdx]}</span>
          <span class="text-sm md:text-base text-slate-200 nihongo font-semibold">${opt}</span>
        </label>
      `;
    });

    const pointBadge = (Math.round(q.points * 10) / 10);

    let expHtml = '';
    if (isEvaluated) {
      const chosenTxt = (userChoice !== undefined && q.opts[userChoice] !== undefined) ? q.opts[userChoice] : '(Belum dijawab)';
      const correctTxt = q.opts[q.ans] || '';
      const plainQ = String(q.q || '').replace(/<[^>]+>/g, '').replace(/'/g, '').slice(0, 80);
      const safeAns = String(correctTxt).replace(/'/g, '');
      const safeExp = String(q.exp || '').replace(/'/g, '').slice(0, 140);
      if (isCorrect) {
        expHtml = `
          <div class="mt-3 p-3.5 rounded-xl bg-emerald-950/35 border border-emerald-500/35 text-xs text-emerald-200 space-y-1">
            <div>✅ <b>Tepat!</b> Jawaban: <b class="nihongo text-white">${correctTxt}</b></div>
            <div class="text-slate-300 leading-relaxed">💡 ${q.exp}</div>
            <div class="text-[11px] text-slate-500">Minna no Nihongo Bab ${q.bab}</div>
          </div>
        `;
      } else {
        expHtml = `
          <div class="mt-3 p-4 rounded-xl bg-red-950/40 border-2 border-red-500/45 text-xs space-y-2">
            <div class="font-black text-red-300 text-sm">🚨 Koreksi &amp; Pemahaman Bunpou (Bab ${q.bab})</div>
            <div class="p-2.5 rounded-lg bg-slate-950/80 border border-red-500/30 text-red-200">
              ❌ <b>Jawaban kamu:</b> <span class="nihongo font-bold text-white">「${chosenTxt}」</span> — belum sesuai dengan pola kalimat soal ini.
            </div>
            <div class="p-2.5 rounded-lg bg-emerald-950/50 border border-emerald-500/35 text-emerald-200 space-y-1">
              <div>✅ <b>Jawaban Benar:</b> <span class="nihongo font-black text-white text-sm">「${correctTxt}」</span></div>
              <div class="text-slate-200 leading-relaxed">📐 <b>Pemahaman &amp; Rumus:</b> ${q.exp}</div>
            </div>
            <div class="flex justify-end">
              <button onclick="window.saveItemToAnkiSRS && window.saveItemToAnkiSRS('${plainQ}', '${safeAns}', '${safeExp}', 'Bunpou Bab ${q.bab}')" class="px-3 py-1.5 rounded-lg bg-indigo-600 hover:bg-indigo-500 text-white font-bold text-[11px]">➕ Simpan ke Anki SRS</button>
            </div>
          </div>
        `;
      }
    }

    cardsHtml += `
      <div id="pemahaman_card_${qIdx}" class="bg-slate-900/95 border ${cardBorder} rounded-2xl p-5 md:p-6 shadow-xl space-y-3.5 transition-all">
        <div class="flex items-center justify-between border-b border-slate-800 pb-3">
          <div class="flex items-center gap-2.5">
            <span class="text-xs font-mono font-bold text-slate-300 bg-slate-800/90 border border-slate-700 px-2.5 py-1 rounded-lg">No. ${qIdx + 1} / ${totalQuestions}</span>
            <span class="text-xs font-bold text-red-400 bg-red-500/10 border border-red-500/30 px-2 py-0.5 rounded">Bab ${q.bab}</span>
          </div>
          <div class="flex items-center gap-2">
            ${statusBadge}
            <span class="text-xs text-red-300 font-mono font-bold bg-red-950/60 border border-red-500/30 px-2.5 py-1 rounded-lg">${pointBadge} poin</span>
          </div>
        </div>

        <div class="space-y-1.5 pt-1">
          <div class="text-xs text-slate-400 font-medium">Pilihlah jawaban yang paling tepat untuk mengisi bagian kurung:</div>
          <div class="text-lg md:text-xl text-white font-bold tracking-wide nihongo whitespace-pre-line leading-relaxed bg-slate-950/60 p-4 rounded-xl border border-slate-800/80 select-text">${q.q}</div>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-2 gap-2.5 pt-2">
          ${optsHtml}
        </div>

        ${expHtml}
      </div>
    `;
  });

  const answeredCount = Object.keys(window.pemahamanUserAnswers).length;

  container.innerHTML = `
    <!-- Top Google Form Header Card -->
    <div class="bg-slate-900/95 border border-slate-800 rounded-2xl overflow-hidden shadow-2xl">
      <!-- Top Red accent line -->
      <div class="h-3.5 bg-gradient-to-r from-red-600 via-rose-500 to-amber-500"></div>
      
      <div class="p-6 md:p-8 space-y-5">
        <div class="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div>
            <div class="flex items-center gap-2 mb-1">
              ${levelBadge}
              <span class="text-xs text-slate-400 font-semibold">• Latihan Bunpou & Dialog Percakapan</span>
            </div>
            <h1 class="text-2xl md:text-3xl font-black text-white tracking-tight">${titleText}</h1>
            <p class="text-xs md:text-sm text-slate-400 mt-1">${subText}</p>
          </div>

          <!-- Quick Navigation Buttons -->
          <div class="flex flex-wrap items-center gap-2 shrink-0">
            <button onclick="window.acakSoalPemahaman()" class="px-3.5 py-2 rounded-xl bg-gradient-to-r from-red-600 to-amber-600 hover:from-red-500 hover:to-amber-500 text-white font-bold text-xs shadow-lg transition-all flex items-center gap-1.5 active:scale-95 border border-amber-400/30" title="Acak soal & opsi jawaban baru">
              <span>🎲 Acak Soal Baru</span>
            </button>
            <button onclick="window.togglePemahamanInstantCheck()" class="px-3 py-2 rounded-xl border font-bold text-xs transition-all ${cfg.instantCheck ? 'bg-emerald-500/20 border-emerald-500/40 text-emerald-300' : 'bg-slate-800 border-slate-700 text-slate-400'}">
              <span>${cfg.instantCheck ? '⚡ Koreksi Langsung: ON' : '📝 Koreksi di Akhir'}</span>
            </button>
            <button onclick="window.switchExamMode('bunpou_daily')" class="px-3 py-2 rounded-xl border border-teal-500/40 bg-teal-950/50 hover:bg-teal-900/60 text-teal-300 font-bold text-xs transition-all flex items-center gap-1.5 shadow-sm">
              <span>📖 Bunpou Harian</span>
            </button>
            <button onclick="window.switchExamMode('marathon')" class="px-3 py-2 rounded-xl border border-slate-700 bg-slate-800 hover:bg-slate-700 text-slate-300 font-bold text-xs transition-all flex items-center gap-1.5 shadow-sm">
              <span>🏆 CBT 80 Soal</span>
            </button>
          </div>
        </div>

        <!-- Interactive Settings Toolbar (Bab Selector & Jumlah Soal & Acak Baru) -->
        <div class="p-4 rounded-xl bg-slate-950/70 border border-slate-800/90 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5 items-end">
          <div class="space-y-1.5">
            <label class="text-[11px] font-bold text-slate-400 uppercase tracking-wider flex items-center gap-1">
              <span>🎯 Pilihan Bab Pemahaman:</span>
            </label>
            <select id="selectPemahamanBab" onchange="window.initGoogleFormPemahaman({ bab: this.value, onlyWrongMode: false })" class="w-full bg-slate-900 border border-red-500/40 text-red-200 font-bold text-xs rounded-xl px-3 py-2.5 focus:outline-none focus:ring-2 focus:ring-red-400 cursor-pointer">
              ${babOptionsHtml}
            </select>
          </div>

          <div class="space-y-1.5">
            <label class="text-[11px] font-bold text-slate-400 uppercase tracking-wider flex items-center gap-1">
              <span>⚡ Mode / Jumlah Soal:</span>
            </label>
            <select id="selectPemahamanCount" onchange="window.initGoogleFormPemahaman({ questionCount: this.value, onlyWrongMode: false })" class="w-full bg-slate-900 border border-slate-700 text-slate-200 font-bold text-xs rounded-xl px-3 py-2.5 focus:outline-none focus:ring-2 focus:ring-red-400 cursor-pointer">
              ${countOptionsHtml}
            </select>
          </div>

          <div class="flex items-center gap-2">
            <button onclick="window.acakSoalPemahaman()" class="flex-1 py-2.5 px-3 rounded-xl bg-red-600/90 hover:bg-red-500 text-white font-bold text-xs shadow-md transition-all flex items-center justify-center gap-1.5 active:scale-95 border border-red-400/40" title="Acak soal & urutan baru">
              <span>🎲 Acak Baru</span>
            </button>
            <button onclick="window.SenseiTracker && window.SenseiTracker.openProgressModal()" class="py-2.5 px-3.5 rounded-xl bg-rose-600/30 hover:bg-rose-600 text-rose-200 hover:text-white border border-rose-500/50 font-black text-xs transition-all flex items-center justify-center gap-1.5 active:scale-95 shadow-sm" title="Buka Radar Kelemahan Heru">
              <span>📊 Radar</span>
            </button>
          </div>
        </div>

        ${totalScoreHtml}

        <!-- Progress Tracker Bar -->
        <div class="flex items-center justify-between text-xs text-slate-400 pt-2 border-t border-slate-800">
          <div class="flex items-center gap-2">
            <span class="w-2.5 h-2.5 rounded-full ${answeredCount === totalQuestions ? 'bg-emerald-400' : 'bg-red-400 animate-pulse'}"></span>
            <span>Terjawab: <b id="pemahamanAnsweredCount" class="text-white">${answeredCount}</b> dari <b class="text-white">${totalQuestions}</b> Soal</span>
          </div>
          <span>🎯 Total: <b class="text-red-300">100 Poin Penuh</b></span>
        </div>
      </div>
    </div>

    <!-- Live Radar Kelemahan Bunpou Heru -->
    ${trackerWidgetHtml}

    <!-- Questions Stacked Cards -->
    <div class="space-y-4">
      ${cardsHtml}
    </div>

    <!-- Bottom Submit & Action Bar -->
    <div class="sticky bottom-4 z-30 p-4 rounded-2xl bg-slate-900/95 border border-slate-700/80 shadow-2xl backdrop-blur-md flex flex-col sm:flex-row items-center justify-between gap-3.5">
      <div class="flex items-center gap-3">
        <div class="text-xs text-slate-300 font-semibold">
          Progres: <span class="text-red-400 font-bold">${answeredCount}</span> / ${totalQuestions} Soal
        </div>
        <div class="h-2 w-28 bg-slate-800 rounded-full overflow-hidden border border-slate-700">
          <div class="h-full bg-gradient-to-r from-red-500 to-amber-500 transition-all duration-300" style="width: ${(answeredCount / totalQuestions) * 100}%"></div>
        </div>
      </div>

      <div class="flex items-center gap-2 w-full sm:w-auto">
        <button onclick="window.acakSoalPemahaman()" class="px-3.5 py-2.5 rounded-xl border border-slate-700 bg-slate-800 hover:bg-slate-700 text-slate-300 font-bold text-xs transition-all flex items-center gap-1.5 shadow-sm active:scale-95 shrink-0" title="Acak soal & opsi baru">
          <span>🎲 Acak Baru</span>
        </button>

        ${!window.pemahamanSubmitted ? `
          <button onclick="window.submitGoogleFormPemahaman()" class="flex-1 sm:flex-initial px-6 py-2.5 rounded-xl bg-gradient-to-r from-red-600 via-rose-600 to-amber-600 hover:from-red-500 hover:to-amber-500 text-white font-extrabold text-xs shadow-lg shadow-red-600/30 transition-all active:scale-95 flex items-center justify-center gap-2">
            <span>🚀 Kumpulkan Jawaban Pemahaman</span>
          </button>
        ` : `
          <button onclick="window.acakSoalPemahaman()" class="flex-1 sm:flex-initial px-6 py-2.5 rounded-xl bg-gradient-to-r from-red-600 to-amber-600 hover:from-red-500 hover:to-amber-500 text-white font-extrabold text-xs shadow-lg transition-all active:scale-95 flex items-center justify-center gap-2">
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
window.selectPemahamanAnswer = function(questionIndex, optionIndex) {
  if (window.pemahamanSubmitted) return;
  if (window.pemahamanConfig.instantCheck && window.pemahamanUserAnswers[questionIndex] !== undefined) return;
  window.pemahamanUserAnswers[questionIndex] = optionIndex;
  if (window.pemahamanConfig.instantCheck) {
    const sy = window.scrollY;
    window.renderPemahamanCards('all');
    window.scrollTo(0, sy);
    return;
  }

  // Update label visual without full re-render
  const card = document.getElementById(`pemahaman_card_${questionIndex}`);
  if (card) {
    const labels = card.querySelectorAll('label');
    const letters = ['A', 'B', 'C', 'D'];
    labels.forEach((lbl, idx) => {
      const spanLetter = lbl.querySelector('span:first-of-type');
      if (idx === optionIndex) {
        lbl.className = 'flex items-center gap-3.5 p-3.5 rounded-xl border border-red-500 bg-red-950/40 text-white shadow-sm ring-1 ring-red-500/60 cursor-pointer transition-all active:scale-[0.99]';
        if (spanLetter) spanLetter.className = 'w-6 h-6 rounded-lg bg-red-600 text-white font-black flex items-center justify-center text-xs shrink-0';
      } else {
        lbl.className = 'flex items-center gap-3.5 p-3.5 rounded-xl border border-slate-800 hover:border-red-500/50 hover:bg-slate-800/60 bg-slate-900/60 cursor-pointer transition-all active:scale-[0.99]';
        if (spanLetter) spanLetter.className = 'w-6 h-6 rounded-lg bg-slate-800 text-slate-400 border border-slate-700 flex items-center justify-center text-xs font-bold shrink-0';
      }
    });
  }

  // Update counter
  const answeredCount = Object.keys(window.pemahamanUserAnswers).length;
  const countElem = document.getElementById('pemahamanAnsweredCount');
  if (countElem) countElem.innerText = answeredCount;
};

/**
 * Submit Jawaban Form
 */
window.submitGoogleFormPemahaman = function() {
  const answeredCount = Object.keys(window.pemahamanUserAnswers).length;
  const totalQuestions = window.pemahamanQuestions.length;

  if (answeredCount < totalQuestions) {
    const remaining = totalQuestions - answeredCount;
    const confirmSubmit = confirm(`Masih ada ${remaining} soal yang belum dijawab. Apakah kamu yakin ingin mengumpulkan sekarang?`);
    if (!confirmSubmit) return;
  }

  window.pemahamanSubmitted = true;
  if (window.SenseiTracker && typeof window.SenseiTracker.recordBunpouSession === 'function') {
    window.bunpouLastSessionResult = window.SenseiTracker.recordBunpouSession(window.pemahamanQuestions, window.pemahamanUserAnswers, window.pemahamanConfig.bab);
  }
  window.renderPemahamanCards();

  // Scroll to top of results
  const container = document.getElementById('googleFormPemahamanContainer');
  if (container) {
    container.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }

  // Sound effect / celebration if available
  try {
    if (typeof playSound === 'function') {
      playSound('complete');
    }
  } catch (e) {}
};
