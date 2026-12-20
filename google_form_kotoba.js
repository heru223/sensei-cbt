/**
 * SENSEI CBT - KOTOBA HARIAN & TEST KOSAKATA MINNA NO NIHONGO (BAB 1 - 50)
 * Upgraded with:
 * - 📅 Misi Kotoba Harian (20 Kata/Hari: 10 N5 + 10 N4) + Streak Harian
 * - 🈴 Tampilan Kanji N5 & N4 + Toggle Furigana (Bacaan)
 * - ⚡ Mode Koreksi Langsung (Instant Feedback) & Koreksi Pemahaman Mendalam saat Salah
 * - 🔎 Penjelasan arti pilihan yang salah + Bedah Kanji + Simpan 1-klik ke Anki SRS
 */

window.kotobaConfig = {
  bab: 'daily',        // 'daily', '1'..'50', 'all_n5', 'all_n4', 'all'
  count: 'all',
  direction: 'jp_to_id',
  onlyWrongMode: false,
  showFurigana: true,
  instantCheck: true
};

window.kotobaQuestions = [];
window.kotobaUserAnswers = {};
window.kotobaSubmitted = false;
window.kotobaWrongQuestions = [];

const KOTOBA_DAILY_STORAGE_KEY = 'sensei_daily_kotoba_streak_v1';

function getKotobaTodayWib() {
  const now = new Date(Date.now() + 7 * 3600 * 1000);
  return now.toISOString().slice(0, 10);
}

function kotobaSeed(str) {
  let h = 2166136261;
  for (let i = 0; i < str.length; i++) { h ^= str.charCodeAt(i); h = Math.imul(h, 16777619); }
  return h >>> 0;
}

function kotobaSeededShuffle(arr, seed) {
  const a = arr.slice();
  let s = seed || 1;
  for (let i = a.length - 1; i > 0; i--) {
    s = (Math.imul(s, 1664525) + 1013904223) >>> 0;
    const j = s % (i + 1);
    const t = a[i]; a[i] = a[j]; a[j] = t;
  }
  return a;
}

function loadDailyKotobaStore() {
  const today = getKotobaTodayWib();
  const fallback = { streak: 0, lastCompletedDate: '', todayDate: today, answeredKeys: [], correctKeys: [] };
  try {
    const raw = localStorage.getItem(KOTOBA_DAILY_STORAGE_KEY);
    if (!raw) return fallback;
    const d = JSON.parse(raw);
    if (d.todayDate !== today) {
      d.todayDate = today;
      d.answeredKeys = [];
      d.correctKeys = [];
    }
    return Object.assign(fallback, d);
  } catch (e) { return fallback; }
}

function recordDailyKotobaProgress(wordKey, isCorrect) {
  const d = loadDailyKotobaStore();
  if (!d.answeredKeys.includes(wordKey)) d.answeredKeys.push(wordKey);
  if (isCorrect && !d.correctKeys.includes(wordKey)) d.correctKeys.push(wordKey);
  const today = getKotobaTodayWib();
  if (d.answeredKeys.length >= 20 && d.lastCompletedDate !== today) {
    const yest = new Date(Date.now() + 7 * 3600 * 1000 - 86400000).toISOString().slice(0, 10);
    d.streak = (d.lastCompletedDate === yest) ? (d.streak + 1) : 1;
    d.lastCompletedDate = today;
  }
  try { localStorage.setItem(KOTOBA_DAILY_STORAGE_KEY, JSON.stringify(d)); } catch (e) {}
}

function lookupKotobaInfo(text, byMeaning = false) {
  const db = window.MINNA_KOTOBA_DATA || {};
  for (const bab of Object.keys(db)) {
    for (const item of (db[bab] || [])) {
      const hira = item[0] || '';
      const arti = item[1] || '';
      const kanji = item[3] || '';
      if (byMeaning && arti === text) return { hira, arti, kanji, bab };
      if (!byMeaning && (hira === text || kanji === text)) return { hira, arti, kanji, bab };
    }
  }
  return null;
}

function getKanjiBreakdownHtml(kanjiText) {
  if (!kanjiText || !Array.isArray(window.KANJI_103_DATA)) return '';
  const chars = Array.from(kanjiText).filter(ch => /[\u4e00-\u9faf]/.test(ch));
  const unique = Array.from(new Set(chars));
  const found = [];
  unique.forEach(ch => {
    const meta = window.KANJI_103_DATA.find(k => k.k === ch);
    if (meta) found.push(`<span class="inline-flex items-center gap-1 px-2 py-0.5 rounded bg-slate-900 border border-slate-700 text-[11px]"><b class="nihongo text-amber-300 text-xs">${meta.k}</b> = ${meta.m}</span>`);
  });
  if (!found.length) return '';
  return `<div class="pt-1 flex flex-wrap items-center gap-1.5"><span class="text-[11px] text-slate-400 font-bold">🈴 Bedah Kanji:</span>${found.join('')}</div>`;
}

function formatJpDisplay(hira, kanji, showFurigana) {
  if (kanji && kanji !== hira) {
    if (showFurigana) {
      return `<span class="nihongo">${kanji}</span> <span class="text-sm md:text-base font-semibold text-amber-300/90 nihongo">(${hira})</span>`;
    }
    return `<span class="nihongo">${kanji}</span>`;
  }
  return `<span class="nihongo">${hira}</span>`;
}

window.initGoogleFormKotoba = function(config = {}) {
  if (config.bab !== undefined) {
    window.kotobaConfig.bab = String(config.bab);
    if (config.count === undefined) {
      if (window.kotobaConfig.bab === 'daily') window.kotobaConfig.count = 20;
      else window.kotobaConfig.count = window.kotobaConfig.bab.startsWith('all') ? 50 : 'all';
    }
    if (window.kotobaConfig.bab === 'daily' && config.instantCheck === undefined) {
      window.kotobaConfig.instantCheck = true;
    }
  }
  if (config.count !== undefined) {
    window.kotobaConfig.count = config.count === 'all' ? 'all' : parseInt(config.count, 10);
  }
  if (config.direction !== undefined) window.kotobaConfig.direction = config.direction;
  if (config.onlyWrongMode !== undefined) window.kotobaConfig.onlyWrongMode = config.onlyWrongMode;
  if (config.showFurigana !== undefined) window.kotobaConfig.showFurigana = !!config.showFurigana;
  if (config.instantCheck !== undefined) window.kotobaConfig.instantCheck = !!config.instantCheck;

  window.renderGoogleFormKotoba();
};

window.toggleKotobaFurigana = function() {
  window.kotobaConfig.showFurigana = !window.kotobaConfig.showFurigana;
  window.renderKotobaCards('all');
};

window.toggleKotobaInstantCheck = function() {
  window.kotobaConfig.instantCheck = !window.kotobaConfig.instantCheck;
  window.renderKotobaCards('all');
};

window.renderGoogleFormKotoba = function(babOverride) {
  if (babOverride !== undefined) {
    window.kotobaConfig.bab = String(babOverride);
    window.kotobaConfig.count = String(babOverride) === 'daily' ? 20 : (String(babOverride).startsWith('all') ? 50 : 'all');
    window.kotobaConfig.onlyWrongMode = false;
  }

  window.kotobaSubmitted = false;
  window.kotobaUserAnswers = {};

  const container = document.getElementById('googleFormKotobaContainer');
  if (!container) return;

  const db = window.MINNA_KOTOBA_DATA || {};
  let selectedPool = [];

  if (window.kotobaConfig.onlyWrongMode && window.kotobaWrongQuestions.length > 0) {
    window.kotobaQuestions = JSON.parse(JSON.stringify(window.kotobaWrongQuestions)).map((q, idx) => {
      q.id = idx + 1;
      return q;
    });
    window.renderKotobaCards();
    return;
  }

  const bChoice = window.kotobaConfig.bab;
  if (bChoice === 'daily') {
    const n5Pool = [], n4Pool = [];
    Object.keys(db).forEach(b => {
      const num = parseInt(b, 10);
      const arr = (db[b] || []).map(item => ({ item, bab: b }));
      if (num <= 25) n5Pool.push(...arr);
      else n4Pool.push(...arr);
    });
    const today = getKotobaTodayWib();
    const s = kotobaSeed('kotoba_daily_' + today);
    const pickN5 = kotobaSeededShuffle(n5Pool, s).slice(0, 10);
    const pickN4 = kotobaSeededShuffle(n4Pool, s + 999).slice(0, 10);
    selectedPool = [...pickN5, ...pickN4];
  } else {
    let pool = [];
    if (bChoice === 'all') {
      Object.keys(db).forEach(b => { if (Array.isArray(db[b])) pool = pool.concat(db[b].map(item => ({ item, bab: b }))); });
    } else if (bChoice === 'all_n5') {
      Object.keys(db).filter(b => parseInt(b) <= 25).forEach(b => { if (Array.isArray(db[b])) pool = pool.concat(db[b].map(item => ({ item, bab: b }))); });
    } else if (bChoice === 'all_n4') {
      Object.keys(db).filter(b => parseInt(b) >= 26).forEach(b => { if (Array.isArray(db[b])) pool = pool.concat(db[b].map(item => ({ item, bab: b }))); });
    } else {
      pool = (db[bChoice] || []).map(item => ({ item, bab: bChoice }));
    }

    if (!pool.length) {
      container.innerHTML = `<div class="p-8 text-center text-red-400 bg-slate-900 rounded-2xl border border-red-500/30">Kosakata untuk Bab ini belum tersedia.</div>`;
      return;
    }

    pool = pool.sort(() => 0.5 - Math.random());
    const targetCount = window.kotobaConfig.count === 'all' ? pool.length : Math.min(pool.length, window.kotobaConfig.count);
    selectedPool = pool.slice(0, targetCount);
  }

  const pointsPerQuestion = selectedPool.length > 0 ? (100 / selectedPool.length) : 10;

  window.kotobaQuestions = selectedPool.map((entry, idx) => {
    const jpWord = entry.item[0] || '';
    const idMeaning = entry.item[1] || '';
    const rawDistractors = entry.item[2] || [];
    const jpKanji = entry.item[3] || '';
    const bab = entry.bab;

    let dir = window.kotobaConfig.direction;
    if (dir === 'mixed') dir = (idx % 2 === 0) ? 'jp_to_id' : 'id_to_jp';

    let opts = [];
    let optsMeta = [];
    let correctOpt = '';

    if (dir === 'jp_to_id') {
      correctOpt = idMeaning;
      const distSet = new Set(rawDistractors || []);
      distSet.delete(correctOpt);
      (db[bab] || []).map(x => x[1]).filter(m => m !== correctOpt).sort(() => 0.5 - Math.random()).forEach(m => { if (distSet.size < 3) distSet.add(m); });
      if (distSet.size < 3) {
        Object.values(db).forEach(arr => arr.forEach(x => { if (distSet.size < 3 && x[1] !== correctOpt) distSet.add(x[1]); }));
      }
      const distList = Array.from(distSet).sort(() => 0.5 - Math.random()).slice(0, 3);
      opts = [correctOpt, ...distList].sort(() => 0.5 - Math.random());
      optsMeta = opts.map(o => ({ text: o, kanji: '', hira: '' }));
    } else {
      correctOpt = jpWord;
      const distMap = new Map();
      (db[bab] || []).filter(x => x[0] !== correctOpt).sort(() => 0.5 - Math.random()).forEach(x => {
        if (distMap.size < 3 && !distMap.has(x[0])) distMap.set(x[0], { text: x[0], hira: x[0], kanji: x[3] || '', arti: x[1] || '' });
      });
      if (distMap.size < 3) {
        Object.values(db).forEach(arr => arr.forEach(x => {
          if (distMap.size < 3 && x[0] !== correctOpt && !distMap.has(x[0])) distMap.set(x[0], { text: x[0], hira: x[0], kanji: x[3] || '', arti: x[1] || '' });
        }));
      }
      optsMeta = [{ text: jpWord, hira: jpWord, kanji: jpKanji, arti: idMeaning }, ...Array.from(distMap.values())].sort(() => 0.5 - Math.random());
      opts = optsMeta.map(o => o.text);
    }

    const ansIdx = opts.indexOf(correctOpt);
    return {
      id: idx + 1,
      direction: dir,
      qSub: dir === 'jp_to_id' ? 'Arti bahasa Indonesia yang tepat adalah:' : 'Pilihlah kosakata bahasa Jepang yang tepat:',
      opts,
      optsMeta,
      ans: ansIdx,
      correctOpt,
      jpWord,
      jpKanji,
      idMeaning,
      bab,
      points: pointsPerQuestion
    };
  });

  window.renderKotobaCards();
};

function buildKotobaCorrectionHtml(q, userChoice) {
  const isCorrect = userChoice === q.ans;
  const qBabNum = parseInt(q.bab, 10);
  const qIsN4 = qBabNum >= 26;
  const jpFull = (q.jpKanji && q.jpKanji !== q.jpWord) ? `${q.jpKanji} (${q.jpWord})` : q.jpWord;
  const safeJp = (q.jpKanji || q.jpWord).replace(/'/g, '');
  const safeRead = q.jpWord.replace(/'/g, '');
  const safeMean = q.idMeaning.replace(/'/g, '');

  if (isCorrect) {
    return `
      <div class="mt-3 p-3 rounded-xl bg-emerald-950/35 border border-emerald-500/35 text-xs text-emerald-200 space-y-1">
        <div class="flex flex-wrap items-center justify-between gap-2">
          <div>✅ <b>Benar!</b> <span class="nihongo text-sky-300 font-bold text-sm">${jpFull}</span> = <b class="text-emerald-300">${q.idMeaning}</b> <span class="text-slate-400">(Bab ${q.bab} • ${qIsN4 ? 'N4' : 'N5'})</span></div>
        </div>
        ${getKanjiBreakdownHtml(q.jpKanji)}
      </div>`;
  }

  let wrongReason = '';
  if (userChoice !== undefined) {
    const chosenText = q.opts[userChoice];
    if (q.direction === 'jp_to_id') {
      const info = lookupKotobaInfo(chosenText, true);
      if (info) {
        const infoJp = (info.kanji && info.kanji !== info.hira) ? `${info.kanji} (${info.hira})` : info.hira;
        wrongReason = `Kamu memilih <b>"${chosenText}"</b> — padahal arti itu milik kata <b class="nihongo text-amber-300">${infoJp}</b> (Bab ${info.bab}).`;
      } else {
        wrongReason = `Pilihanmu <b>"${chosenText}"</b> bukan arti dari <b class="nihongo text-amber-300">${jpFull}</b>.`;
      }
    } else {
      const meta = q.optsMeta && q.optsMeta[userChoice];
      const info = (meta && meta.arti) ? meta : lookupKotobaInfo(chosenText, false);
      if (info) {
        const infoJp = (info.kanji && info.kanji !== info.hira) ? `${info.kanji} (${info.hira})` : chosenText;
        wrongReason = `Kamu memilih <b class="nihongo text-amber-300">${infoJp}</b> — kata itu artinya <b>"${info.arti}"</b>, bukan "${q.idMeaning}".`;
      } else {
        wrongReason = `Pilihanmu <b class="nihongo text-amber-300">${chosenText}</b> tidak tepat untuk "${q.idMeaning}".`;
      }
    }
  } else {
    wrongReason = `Soal ini belum sempat kamu jawab.`;
  }

  return `
    <div class="mt-3 p-4 rounded-xl bg-red-950/40 border border-red-500/45 text-xs space-y-2">
      <div class="font-black text-red-300 text-sm">🚨 Koreksi &amp; Pemahaman Sensei</div>
      <div class="p-2.5 rounded-lg bg-slate-950/80 border border-red-500/30 text-red-200">❌ ${wrongReason}</div>
      <div class="p-2.5 rounded-lg bg-emerald-950/50 border border-emerald-500/35 text-emerald-200 space-y-1">
        <div>✅ <b>Jawaban yang Benar:</b> <span class="nihongo text-sky-300 font-black text-sm">${jpFull}</span> = <b class="text-white">${q.idMeaning}</b></div>
        <div class="text-[11px] text-slate-400">Sumber: Minna no Nihongo ${qIsN4 ? '2 (Level N4)' : '1 (Level N5)'} • Bab ${q.bab}</div>
        ${getKanjiBreakdownHtml(q.jpKanji)}
      </div>
      <div class="flex justify-end">
        <button onclick="window.saveItemToAnkiSRS('${safeJp}', '${safeRead}', '${safeMean}', 'Kotoba Bab ${q.bab} (${qIsN4 ? 'N4' : 'N5'})')" class="px-3 py-1.5 rounded-lg bg-indigo-600 hover:bg-indigo-500 text-white font-bold text-[11px] shadow">➕ Simpan ke Anki SRS</button>
      </div>
    </div>`;
}

window.renderKotobaCards = function(filterMode = 'all') {
  const container = document.getElementById('googleFormKotobaContainer');
  if (!container) return;

  const totalQuestions = window.kotobaQuestions.length;
  const cfg = window.kotobaConfig;
  const db = window.MINNA_KOTOBA_DATA || {};
  const dailyStore = loadDailyKotobaStore();

  const n5Count = Object.keys(db).filter(b => parseInt(b) <= 25).reduce((acc, b) => acc + db[b].length, 0);
  const n4Count = Object.keys(db).filter(b => parseInt(b) >= 26).reduce((acc, b) => acc + db[b].length, 0);
  const totalDbCount = n5Count + n4Count;

  let babTotalWords = totalQuestions;
  if (cfg.bab === 'all') babTotalWords = totalDbCount;
  else if (cfg.bab === 'all_n5') babTotalWords = n5Count;
  else if (cfg.bab === 'all_n4') babTotalWords = n4Count;
  else if (cfg.bab !== 'daily') babTotalWords = (db[cfg.bab] || []).length;

  let babOptionsHtml = `<optgroup label="📅 Target Harian Wajib"><option value="daily" ${cfg.bab === 'daily' ? 'selected' : ''}>📅 Misi Kotoba Harian (${getKotobaTodayWib()} • 20 Kata N5+N4)</option></optgroup>`;
  babOptionsHtml += `<optgroup label="📗 Minna no Nihongo 1 (N5: Bab 1 - 25)">`;
  for (let i = 1; i <= 25; i++) {
    babOptionsHtml += `<option value="${i}" ${String(i) === cfg.bab ? 'selected' : ''}>Bab ${i} (${(db[String(i)] || []).length} Kata)</option>`;
  }
  babOptionsHtml += `</optgroup><optgroup label="📘 Minna no Nihongo 2 (N4: Bab 26 - 50)">`;
  for (let i = 26; i <= 50; i++) {
    babOptionsHtml += `<option value="${i}" ${String(i) === cfg.bab ? 'selected' : ''}>Bab ${i} (${(db[String(i)] || []).length} Kata)</option>`;
  }
  babOptionsHtml += `</optgroup><optgroup label="🌟 Ujian Campuran / Marathon">
    <option value="all_n5" ${cfg.bab === 'all_n5' ? 'selected' : ''}>🌟 Semua N5 (Bab 1-25 • ${n5Count} Kata)</option>
    <option value="all_n4" ${cfg.bab === 'all_n4' ? 'selected' : ''}>🌟 Semua N4 (Bab 26-50 • ${n4Count} Kata)</option>
    <option value="all" ${cfg.bab === 'all' ? 'selected' : ''}>🏆 Marathon N5+N4 (Bab 1-50 • ${totalDbCount} Kata)</option>
  </optgroup>`;

  let titleText = '', subText = '', levelBadge = '';
  if (cfg.onlyWrongMode) {
    titleText = `🔥 Drill Khusus Soal Salah (${totalQuestions} Kata)`;
    subText = `Latih ulang kosakata yang tadi keliru sampai nempel di kepala!`;
    levelBadge = `<span class="px-2.5 py-0.5 rounded-full text-[11px] font-black bg-red-500/20 text-red-300 border border-red-500/40">Review Drill</span>`;
  } else if (cfg.bab === 'daily') {
    titleText = `📅 Kotoba Harian — ${getKotobaTodayWib()} (20 Kata)`;
    subText = `Misi wajib setiap hari: 10 kata N5 + 10 kata N4 dengan Kanji & koreksi pemahaman otomatis.`;
    levelBadge = `<span class="px-2.5 py-0.5 rounded-full text-[11px] font-black bg-rose-500/20 text-rose-300 border border-rose-500/40">🔥 Streak: ${dailyStore.streak} Hari</span>`;
  } else if (cfg.bab === 'all') {
    titleText = `Marathon Kotoba N5 + N4 (${totalQuestions} Soal)`;
    subText = `Campuran kosakata Bab 1 - 50 lengkap dengan Kanji N5 & N4.`;
    levelBadge = `<span class="px-2.5 py-0.5 rounded-full text-[11px] font-black bg-amber-500/20 text-amber-300 border border-amber-500/40">N5 + N4</span>`;
  } else if (cfg.bab === 'all_n5') {
    titleText = `Kotoba N5 Campuran (${totalQuestions} Soal)`;
    subText = `Kosakata Minna no Nihongo 1 (Bab 1 - 25) dengan Kanji N5.`;
    levelBadge = `<span class="px-2.5 py-0.5 rounded-full text-[11px] font-black bg-emerald-500/20 text-emerald-300 border border-emerald-500/40">N5</span>`;
  } else if (cfg.bab === 'all_n4') {
    titleText = `Kotoba N4 Campuran (${totalQuestions} Soal)`;
    subText = `Kosakata Minna no Nihongo 2 (Bab 26 - 50) dengan Kanji N4.`;
    levelBadge = `<span class="px-2.5 py-0.5 rounded-full text-[11px] font-black bg-sky-500/20 text-sky-300 border border-sky-500/40">N4</span>`;
  } else {
    const isN4 = parseInt(cfg.bab) >= 26;
    titleText = `Test Kotoba Bab ${cfg.bab} (${totalQuestions} Kata)`;
    subText = `Lengkap dengan Kanji ${isN4 ? 'N4' : 'N5'} dan koreksi pemahaman jika salah.`;
    levelBadge = `<span class="px-2.5 py-0.5 rounded-full text-[11px] font-black ${isN4 ? 'bg-sky-500/20 text-sky-300 border-sky-500/40' : 'bg-purple-500/20 text-purple-300 border-purple-500/40'} border">${isN4 ? 'N4' : 'N5'} • Bab ${cfg.bab}</span>`;
  }

  let countOptionsHtml = '';
  if (cfg.bab === 'daily') {
    countOptionsHtml = `<option value="20" selected>📅 20 Kata Harian (10 N5 + 10 N4)</option>`;
  } else if (cfg.bab.startsWith('all')) {
    countOptionsHtml = `
      <option value="20" ${cfg.count === 20 ? 'selected' : ''}>⚡ 20 Soal (Sprint)</option>
      <option value="50" ${cfg.count === 50 ? 'selected' : ''}>50 Soal (Standar)</option>
      <option value="100" ${cfg.count === 100 ? 'selected' : ''}>100 Soal (Marathon)</option>
      <option value="all" ${cfg.count === 'all' ? 'selected' : ''}>🔥 Semua ${babTotalWords} Kata</option>`;
  } else {
    countOptionsHtml = `
      <option value="all" ${cfg.count === 'all' ? 'selected' : ''}>🔥 Semua Bab ${cfg.bab} (${babTotalWords} Kata)</option>
      ${babTotalWords > 15 ? `<option value="15" ${cfg.count === 15 ? 'selected' : ''}>⚡ 15 Kata</option>` : ''}
      ${babTotalWords > 10 ? `<option value="10" ${cfg.count === 10 ? 'selected' : ''}>⚡ 10 Kata</option>` : ''}`;
  }

  const trackerWidgetHtml = (window.SenseiTracker && typeof window.SenseiTracker.renderKotobaWidget === 'function')
    ? window.SenseiTracker.renderKotobaWidget() : '';

  let totalScoreHtml = '';
  let wrongCount = 0, correctCount = 0, totalEarned = 0;
  const answeredCount = Object.keys(window.kotobaUserAnswers).length;
  const autoCompleted = cfg.instantCheck && answeredCount === totalQuestions && totalQuestions > 0;
  const showSummary = window.kotobaSubmitted || autoCompleted;

  if (showSummary) {
    window.kotobaWrongQuestions = [];
    window.kotobaQuestions.forEach((q, idx) => {
      if (window.kotobaUserAnswers[idx] === q.ans) { correctCount++; totalEarned += q.points; }
      else { wrongCount++; window.kotobaWrongQuestions.push(q); }
    });
    const finalScore = Math.min(100, Math.round(totalEarned));
    const isPassed = finalScore >= 70;
    const accuracy = totalQuestions ? Math.round((correctCount / totalQuestions) * 100) : 0;

    totalScoreHtml = `
      <div class="p-5 rounded-2xl ${isPassed ? 'bg-gradient-to-r from-emerald-950/80 to-slate-900 border-emerald-500/50' : 'bg-gradient-to-r from-red-950/80 to-slate-900 border-red-500/50'} border shadow-2xl space-y-3">
        <div class="flex flex-wrap items-center justify-between gap-4 border-b border-slate-800 pb-3">
          <div>
            <span class="px-2.5 py-0.5 rounded text-xs font-black ${isPassed ? 'bg-emerald-500/20 text-emerald-400' : 'bg-red-500/20 text-red-400'}">${isPassed ? '🎉 LULUS (合格)' : '⚠️ PERLU LATIHAN LAGI'}</span>
            <div class="text-3xl font-black text-white mt-1">${finalScore} <span class="text-sm text-slate-400 font-normal">/ 100 (${accuracy}%)</span></div>
          </div>
          <div class="text-right text-xs text-slate-300">Benar: <b class="text-emerald-400">${correctCount}</b> • Salah: <b class="text-red-400">${wrongCount}</b></div>
        </div>
        <div class="flex flex-wrap items-center justify-between gap-2">
          <div class="flex items-center gap-2">
            <button onclick="window.renderKotobaCards('all')" class="px-2.5 py-1 text-xs font-bold rounded-lg border ${filterMode === 'all' ? 'bg-purple-600 border-purple-400 text-white' : 'bg-slate-800 border-slate-700 text-slate-300'}">Semua (${totalQuestions})</button>
            <button onclick="window.renderKotobaCards('wrong')" class="px-2.5 py-1 text-xs font-bold rounded-lg border ${filterMode === 'wrong' ? 'bg-red-600 border-red-400 text-white' : 'bg-slate-800 border-slate-700 text-red-400'}">Salah Saja (${wrongCount})</button>
          </div>
          <div class="flex items-center gap-2">
            ${wrongCount > 0 ? `<button onclick="window.initGoogleFormKotoba({ onlyWrongMode: true })" class="px-3.5 py-1.5 rounded-lg bg-red-600 hover:bg-red-500 text-white font-bold text-xs">🔥 Drill ${wrongCount} Soal Salah</button>` : ''}
            <button onclick="window.renderGoogleFormKotoba()" class="px-3 py-1.5 rounded-lg bg-purple-600 hover:bg-purple-500 text-white font-bold text-xs">🔄 Ulangi</button>
          </div>
        </div>
      </div>`;
  }

  const letters = ['A', 'B', 'C', 'D'];
  let cardsHtml = '';
  window.kotobaQuestions.forEach((q, qIdx) => {
    const userChoice = window.kotobaUserAnswers[qIdx];
    const isEvaluated = window.kotobaSubmitted || (cfg.instantCheck && userChoice !== undefined);
    const isCorrect = userChoice === q.ans;
    if (filterMode === 'wrong' && isCorrect) return;

    let cardBorder = 'border-slate-800';
    let statusBadge = '';
    if (isEvaluated) {
      if (isCorrect) {
        cardBorder = 'border-emerald-500/60 bg-emerald-950/15';
        statusBadge = `<span class="text-xs font-bold text-emerald-400 bg-emerald-500/10 px-2.5 py-1 rounded-md border border-emerald-500/30">✓ Benar</span>`;
      } else {
        cardBorder = 'border-red-500/60 bg-red-950/15';
        statusBadge = `<span class="text-xs font-bold text-red-400 bg-red-500/10 px-2.5 py-1 rounded-md border border-red-500/30">✗ Salah</span>`;
      }
    }

    const optsHtml = q.opts.map((opt, optIdx) => {
      const isChecked = userChoice === optIdx;
      let optClass = 'border-slate-800 hover:border-purple-500/50 hover:bg-slate-800/60 bg-slate-900/60 cursor-pointer';
      let letterBadgeClass = 'bg-slate-800 text-slate-400 border border-slate-700';

      if (isEvaluated) {
        optClass = 'border-slate-800 bg-slate-900/40 text-slate-500 cursor-default';
        if (optIdx === q.ans) {
          optClass = 'border-emerald-500 bg-emerald-950/45 text-emerald-200 font-bold ring-1 ring-emerald-500/50';
          letterBadgeClass = 'bg-emerald-500 text-slate-950 font-black';
        } else if (isChecked && optIdx !== q.ans) {
          optClass = 'border-red-500 bg-red-950/45 text-red-300 line-through';
          letterBadgeClass = 'bg-red-500 text-white font-black';
        }
      } else if (isChecked) {
        optClass = 'border-purple-500 bg-purple-950/40 text-white ring-1 ring-purple-500/60 cursor-pointer';
        letterBadgeClass = 'bg-purple-600 text-white font-black';
      }

      let optDisplay = opt;
      if (q.direction === 'id_to_jp') {
        const m = q.optsMeta && q.optsMeta[optIdx];
        optDisplay = formatJpDisplay(opt, m ? m.kanji : '', cfg.showFurigana);
      }

      return `
        <label class="flex items-center gap-3.5 p-3.5 rounded-xl border ${optClass} transition-all">
          <input type="radio" name="kotoba_q_${qIdx}" value="${optIdx}" ${isChecked ? 'checked' : ''} ${isEvaluated ? 'disabled' : ''} onchange="window.selectKotobaAnswer(${qIdx}, ${optIdx})" class="hidden">
          <span class="w-6 h-6 rounded-lg ${letterBadgeClass} flex items-center justify-center text-xs font-bold shrink-0">${letters[optIdx]}</span>
          <span class="text-sm md:text-base text-slate-200 ${q.direction === 'id_to_jp' ? 'font-semibold text-lg' : ''}">${optDisplay}</span>
        </label>`;
    }).join('');

    const qBabNum = parseInt(q.bab, 10);
    const qIsN4 = qBabNum >= 26;
    const questionMainHtml = q.direction === 'jp_to_id'
      ? formatJpDisplay(q.jpWord, q.jpKanji, cfg.showFurigana)
      : q.idMeaning;

    cardsHtml += `
      <div id="kotoba_card_${qIdx}" class="bg-slate-900/95 border ${cardBorder} rounded-2xl p-5 md:p-6 shadow-xl space-y-3.5">
        <div class="flex items-center justify-between border-b border-slate-800 pb-3">
          <div class="flex items-center gap-2">
            <span class="text-xs font-mono font-bold text-slate-300 bg-slate-800 border border-slate-700 px-2.5 py-1 rounded-lg">No. ${qIdx + 1}/${totalQuestions}</span>
            <span class="text-xs font-black ${qIsN4 ? 'text-sky-300 bg-sky-500/15 border-sky-500/30' : 'text-emerald-300 bg-emerald-500/15 border-emerald-500/30'} border px-2 py-0.5 rounded">${qIsN4 ? 'N4' : 'N5'} • Bab ${q.bab}</span>
          </div>
          <div class="flex items-center gap-2">${statusBadge}</div>
        </div>
        <div class="space-y-1">
          <div class="text-xs text-slate-400 font-medium">${q.qSub}</div>
          <div class="text-2xl md:text-3xl font-black tracking-wide ${q.direction === 'jp_to_id' ? 'text-sky-300' : 'text-amber-200'}">${questionMainHtml}</div>
        </div>
        <div class="grid grid-cols-1 md:grid-cols-2 gap-2.5 pt-1">${optsHtml}</div>
        ${isEvaluated ? buildKotobaCorrectionHtml(q, userChoice) : ''}
      </div>`;
  });

  container.innerHTML = `
    <div class="bg-slate-900/95 border border-slate-800 rounded-2xl overflow-hidden shadow-2xl">
      <div class="h-3.5 bg-gradient-to-r from-purple-600 via-sky-500 to-rose-500"></div>
      <div class="p-6 md:p-7 space-y-5">
        <div class="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div>
            <div class="flex flex-wrap items-center gap-2 mb-1">
              ${levelBadge}
              <span class="text-xs text-slate-400 font-semibold">• Minna no Nihongo N5 &amp; N4 (Kanji + Furigana)</span>
            </div>
            <h1 class="text-2xl md:text-3xl font-black text-white tracking-tight">${titleText}</h1>
            <p class="text-xs md:text-sm text-slate-400 mt-1">${subText}</p>
          </div>
          <div class="flex flex-wrap items-center gap-2 shrink-0">
            <button onclick="window.initGoogleFormKotoba({ bab: 'daily', count: 20, instantCheck: true, onlyWrongMode: false })" class="px-3.5 py-2 rounded-xl bg-gradient-to-r from-rose-600 to-purple-600 hover:from-rose-500 hover:to-purple-500 text-white font-black text-xs shadow-lg">📅 Misi Harian (${dailyStore.answeredKeys.length}/20)</button>
            <button onclick="window.toggleKotobaFurigana()" class="px-3 py-2 rounded-xl border text-xs font-bold ${cfg.showFurigana ? 'bg-amber-500/20 border-amber-500/40 text-amber-300' : 'bg-slate-800 border-slate-700 text-slate-400'}">${cfg.showFurigana ? '👁️ Furigana: ON' : '🙈 Furigana: OFF'}</button>
            <button onclick="window.toggleKotobaInstantCheck()" class="px-3 py-2 rounded-xl border text-xs font-bold ${cfg.instantCheck ? 'bg-emerald-500/20 border-emerald-500/40 text-emerald-300' : 'bg-slate-800 border-slate-700 text-slate-400'}">${cfg.instantCheck ? '⚡ Koreksi Langsung: ON' : '📝 Koreksi di Akhir'}</button>
          </div>
        </div>

        <div class="p-4 rounded-xl bg-slate-950/70 border border-slate-800 grid grid-cols-1 sm:grid-cols-3 gap-3.5">
          <div class="space-y-1">
            <label class="text-[11px] font-bold text-slate-400 uppercase">📖 Pilihan Bab / Harian:</label>
            <select onchange="window.initGoogleFormKotoba({ bab: this.value, onlyWrongMode: false })" class="w-full bg-slate-900 border border-purple-500/40 text-purple-200 font-bold text-xs rounded-xl px-3 py-2.5">${babOptionsHtml}</select>
          </div>
          <div class="space-y-1">
            <label class="text-[11px] font-bold text-slate-400 uppercase">🔢 Jumlah Kata:</label>
            <select onchange="window.initGoogleFormKotoba({ count: this.value, onlyWrongMode: false })" class="w-full bg-slate-900 border border-purple-500/40 text-purple-200 font-bold text-xs rounded-xl px-3 py-2.5">${countOptionsHtml}</select>
          </div>
          <div class="space-y-1">
            <label class="text-[11px] font-bold text-slate-400 uppercase">🎯 Arah Soal:</label>
            <select onchange="window.initGoogleFormKotoba({ direction: this.value, onlyWrongMode: false })" class="w-full bg-slate-900 border border-purple-500/40 text-purple-200 font-bold text-xs rounded-xl px-3 py-2.5">
              <option value="jp_to_id" ${cfg.direction === 'jp_to_id' ? 'selected' : ''}>🇯🇵 ➔ 🇮🇩 Jepang (Kanji) ke Indonesia</option>
              <option value="id_to_jp" ${cfg.direction === 'id_to_jp' ? 'selected' : ''}>🇮🇩 ➔ 🇯🇵 Indonesia ke Jepang (Kanji)</option>
              <option value="mixed" ${cfg.direction === 'mixed' ? 'selected' : ''}>🔀 Acak Dua Arah</option>
            </select>
          </div>
        </div>

        ${totalScoreHtml}

        <div class="flex items-center justify-between text-xs text-slate-400 pt-2 border-t border-slate-800">
          <span>Terjawab: <b id="kotobaAnsweredCount" class="text-white">${answeredCount}</b> / <b class="text-white">${totalQuestions}</b> Kata</span>
          <span>🔥 Streak Kotoba Harian: <b class="text-rose-300">${dailyStore.streak} Hari</b></span>
        </div>
      </div>
    </div>

    ${trackerWidgetHtml}

    <div class="space-y-4">${cardsHtml}</div>

    <div class="bg-slate-900/95 border border-slate-800 rounded-2xl p-5 shadow-2xl flex flex-wrap items-center justify-between gap-4 sticky bottom-4 backdrop-blur-md">
      ${!window.kotobaSubmitted ? `
        <button onclick="window.submitKotobaTest()" class="px-6 py-3 rounded-xl bg-purple-600 hover:bg-purple-500 text-white font-bold text-sm shadow-lg active:scale-95">🚀 Selesai &amp; Rekap Nilai (${answeredCount}/${totalQuestions})</button>
        <button onclick="window.renderGoogleFormKotoba()" class="px-4 py-2.5 rounded-xl border border-slate-700 bg-slate-800 text-slate-300 font-semibold text-xs">🎲 Acak Urutan Baru</button>
      ` : `
        <div class="flex flex-wrap items-center gap-3">
          <button onclick="window.renderGoogleFormKotoba()" class="px-5 py-3 rounded-xl bg-purple-600 hover:bg-purple-500 text-white font-bold text-sm">🔄 Latihan Ulang</button>
          ${window.kotobaWrongQuestions.length > 0 ? `<button onclick="window.initGoogleFormKotoba({ onlyWrongMode: true })" class="px-4 py-2.5 rounded-xl bg-red-600 hover:bg-red-500 text-white font-bold text-xs">🔥 Drill ${window.kotobaWrongQuestions.length} Soal Salah</button>` : ''}
        </div>
      `}
    </div>
  `;
};

window.selectKotobaAnswer = function(qIdx, optIdx) {
  if (window.kotobaSubmitted) return;
  if (window.kotobaConfig.instantCheck && window.kotobaUserAnswers[qIdx] !== undefined) return;
  window.kotobaUserAnswers[qIdx] = optIdx;

  const q = window.kotobaQuestions[qIdx];
  if (window.kotobaConfig.bab === 'daily' && q) {
    recordDailyKotobaProgress(`${q.bab}_${q.jpWord}`, optIdx === q.ans);
  }

  if (window.kotobaConfig.instantCheck) {
    const scrollY = window.scrollY;
    window.renderKotobaCards('all');
    window.scrollTo(0, scrollY);
    return;
  }

  const card = document.getElementById(`kotoba_card_${qIdx}`);
  if (card) {
    const labels = card.querySelectorAll('label');
    labels.forEach((lbl, idx) => {
      const badge = lbl.querySelector('span:first-of-type');
      if (idx === optIdx) {
        lbl.className = 'flex items-center gap-3.5 p-3.5 rounded-xl border border-purple-500 bg-purple-950/40 text-white ring-1 ring-purple-500/60 cursor-pointer transition-all';
        if (badge) badge.className = 'w-6 h-6 rounded-lg bg-purple-600 text-white font-black flex items-center justify-center text-xs shrink-0';
      } else {
        lbl.className = 'flex items-center gap-3.5 p-3.5 rounded-xl border border-slate-800 hover:border-purple-500/50 bg-slate-900/60 cursor-pointer transition-all';
        if (badge) badge.className = 'w-6 h-6 rounded-lg bg-slate-800 text-slate-400 border border-slate-700 flex items-center justify-center text-xs font-bold shrink-0';
      }
    });
  }
  const el = document.getElementById('kotobaAnsweredCount');
  if (el) el.innerText = Object.keys(window.kotobaUserAnswers).length;
};

window.submitKotobaTest = function() {
  const answeredCount = Object.keys(window.kotobaUserAnswers).length;
  const totalCount = window.kotobaQuestions.length;
  if (answeredCount < totalCount && !confirm(`Ada ${totalCount - answeredCount} soal belum dijawab. Tetap kirim?`)) return;
  window.kotobaSubmitted = true;
  if (window.SenseiTracker && typeof window.SenseiTracker.recordKotobaSession === 'function') {
    window.kotobaLastSessionResult = window.SenseiTracker.recordKotobaSession(window.kotobaQuestions, window.kotobaUserAnswers, window.kotobaConfig.bab, window.kotobaConfig.direction);
  }
  window.renderKotobaCards('all');
  window.scrollTo({ top: 0, behavior: 'smooth' });
};
