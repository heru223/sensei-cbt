/**
 * SENSEI ANKI SRS ENGINE (SM-2 Modern Spaced Repetition System)
 * Features:
 * - SM-2 scheduling (Again / Hard / Good / Easy + exact interval previews)
 * - 5 auto-decks (103 Kanji N5, Kanji Ujian N5-N4, Kotoba N5 Bab 1-25, Kotoba N4/A2 Bab 26-50, Kelemahan & Custom)
 * - Undo stack (Z / Ctrl+Z), Bury today (B), Suspend & Suspended manager, Leech detector (lapses >= 4)
 * - 7-Day Due Forecast, Cram / Drill Leech mode, Reverse (JP <-> ID), Audio (S), Web Alarm & JSON Backup/Restore
 */

(function () {
  const MIN_MS = 60 * 1000;
  const DAY_MS = 24 * 60 * 60 * 1000;
  const LEECH_THRESHOLD = 4;

  let currentDeck = 'kanji_103';
  let currentBabFilter = 'all';
  let reverseMode = false;
  let autoPlayAudio = false;
  let cramMode = false; // false = normal SRS due queue, true = free drill / leech cram
  let showSuspendedModal = false;
  let showAlarmModal = false;
  let isFlipped = false;
  let activeQueue = [];
  let activeCard = null;
  let showAddForm = false;
  let undoStack = [];
  let lastWebAlarmSlot = '';

  function getUserKey() {
    try {
      const params = new URLSearchParams(window.location.search);
      const u = params.get('user');
      if (u) return decodeURIComponent(u).trim() || 'Heru';
      const el = document.getElementById('participantName');
      if (el && el.innerText.trim()) return el.innerText.trim();
    } catch (e) {}
    return 'Heru';
  }

  function getStorageKey() {
    return 'SENSEI_ANKI_SRS_V1_' + getUserKey().toLowerCase().replace(/[^a-z0-9_\u3000-\u30ff\u4e00-\u9faf]/g, '_');
  }

  function getTodayWibStr(offsetDays = 0) {
    const now = new Date(Date.now() + 7 * 3600 * 1000 + offsetDays * DAY_MS);
    return now.toISOString().slice(0, 10);
  }

  function getCurrentWibHHMM() {
    const now = new Date(Date.now() + 7 * 3600 * 1000);
    return now.toISOString().slice(11, 16);
  }

  function loadSrsStore() {
    const fallback = {
      cards: {},
      customCards: [],
      dailyLimitNew: 20,
      alarmConfig: {
        enabled: false,
        times: ['08:00', '20:00']
      },
      stats: {
        lastDate: getTodayWibStr(),
        reviewedToday: 0,
        newLearnedToday: 0,
        newLearnedByDeck: {},
        streak: 0,
        totalReviews: 0
      }
    };
    try {
      const raw = localStorage.getItem(getStorageKey());
      if (!raw) return fallback;
      const parsed = JSON.parse(raw);
      const merged = Object.assign({}, fallback, parsed);
      merged.cards = parsed.cards || {};
      merged.customCards = Array.isArray(parsed.customCards) ? parsed.customCards : [];
      merged.alarmConfig = Object.assign({}, fallback.alarmConfig, parsed.alarmConfig || {});
      if (!Array.isArray(merged.alarmConfig.times)) merged.alarmConfig.times = ['08:00', '20:00'];
      merged.stats = Object.assign({}, fallback.stats, parsed.stats || {});
      merged.stats.newLearnedByDeck = Object.assign({}, merged.stats.newLearnedByDeck || {});
      const today = getTodayWibStr();
      if (merged.stats.lastDate !== today) {
        const prevDate = new Date(merged.stats.lastDate + 'T00:00:00Z');
        const curDate = new Date(today + 'T00:00:00Z');
        const diffDays = Math.round((curDate - prevDate) / DAY_MS);
        if (diffDays > 1 && merged.stats.reviewedToday === 0) {
          merged.stats.streak = 0;
        }
        merged.stats.lastDate = today;
        merged.stats.reviewedToday = 0;
        merged.stats.newLearnedToday = 0;
        merged.stats.newLearnedByDeck = {};
      }
      return merged;
    } catch (e) {
      return fallback;
    }
  }

  function saveSrsStore(store) {
    try {
      localStorage.setItem(getStorageKey(), JSON.stringify(store));
    } catch (e) {
      console.error('Anki SRS save error:', e);
    }
  }

  function escHtml(str) {
    return String(str || '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function buildAllDeckCards(store) {
    const cards = [];

    if (Array.isArray(window.KANJI_103_DATA)) {
      window.KANJI_103_DATA.forEach((item, idx) => {
        const vocabLines = Array.isArray(item.vocab) ? item.vocab.slice(0, 3) : [];
        cards.push({
          id: 'k103_' + item.k + '_' + idx,
          deck: 'kanji_103',
          bab: item.cat || 'N5',
          frontMain: item.k,
          frontSub: `Kanji ${item.level || 'N5'} • ${item.cat || 'Dasar'} • ${item.strokes || '?'} Coretan`,
          reading: `On: ${item.on || '-'}  |  Kun: ${item.kun || '-'}`,
          meaning: item.m || '',
          details: vocabLines,
          note: item.trap || item.tip || '',
          ttsText: (item.vocab && item.vocab[0] ? item.vocab[0].split('(')[0].trim() : item.k)
        });
      });
    }

    if (Array.isArray(window.KANJI_MC_QUESTIONS)) {
      window.KANJI_MC_QUESTIONS.forEach((q) => {
        const cleanSentence = String(q.sentence || '').replace(/[【】]/g, '');
        const ansText = (q.opts && q.opts[q.ans] !== undefined) ? q.opts[q.ans] : '';
        const targetClean = String(q.target || q.kanji || '').replace(/[【】]/g, '');
        const isHyouki = q.type === 'hyouki';
        const readingText = isHyouki ? `${ansText} (${targetClean})` : ansText;
        const ttsSentence = isHyouki
          ? String(q.sentence || '').replace(/【[^】]+】/, ansText)
          : cleanSentence;
        cards.push({
          id: 'kmc_' + q.id,
          deck: 'kanji_mc',
          bab: q.level || 'N5',
          frontMain: targetClean || q.kanji,
          frontSub: `${q.level || 'N5'} • ${isHyouki ? 'Penulisan Kanji (Hyouki)' : 'Cara Baca (Yomi)'}`,
          frontContext: q.sentence || '',
          reading: readingText + (q.onyomi || q.kunyomi ? `  (On: ${q.onyomi || '-'} | Kun: ${q.kunyomi || '-'})` : ''),
          meaning: q.meaning || '',
          details: [ttsSentence || cleanSentence],
          note: q.trap_info || '',
          ttsText: ttsSentence || targetClean
        });
      });
    }

    if (window.MINNA_KOTOBA_DATA && typeof window.MINNA_KOTOBA_DATA === 'object') {
      Object.keys(window.MINNA_KOTOBA_DATA).forEach((babStr) => {
        const babNum = parseInt(babStr, 10) || 1;
        const deckKey = babNum <= 25 ? 'kotoba_n5' : 'kotoba_n4';
        const list = window.MINNA_KOTOBA_DATA[babStr] || [];
        list.forEach((entry, idx) => {
          const jp = entry[0] || '';
          const arti = entry[1] || '';
          const kanji = entry[3] || '';
          cards.push({
            id: `mk_${babNum}_${idx}`,
            deck: deckKey,
            bab: `Bab ${babNum}`,
            babNum: babNum,
            frontMain: (kanji && kanji !== jp) ? kanji : jp,
            frontSub: `${babNum <= 25 ? 'Kotoba N5' : 'Kotoba N4 / A2'} • Bab ${babNum}`,
            reading: jp,
            meaning: arti,
            details: (kanji && kanji !== jp) ? [`Kanji: ${kanji}  (${jp})`] : [],
            note: `Minna no Nihongo Bab ${babNum}`,
            ttsText: jp.replace(/\s*\(.*?\)/g, '').trim()
          });
        });
      });
    }

    try {
      if (window.SenseiTracker && typeof window.SenseiTracker.getData === 'function') {
        const td = window.SenseiTracker.getData();
        const kWrong = (td.kanji && td.kanji.wrongQuestions) ? Object.values(td.kanji.wrongQuestions) : [];
        kWrong.forEach((wq) => {
          if (wq.resolved) return;
          const cleanSent = String(wq.sentence || '').replace(/[【】]/g, '');
          const ansTxt = (wq.opts && wq.opts[wq.ans] !== undefined) ? wq.opts[wq.ans] : '';
          cards.push({
            id: 'weak_k_' + wq.id,
            deck: 'weakness',
            bab: wq.level || 'Salah',
            frontMain: wq.kanji || String(wq.target || '').replace(/[【】]/g, ''),
            frontSub: `Kelemahan Kanji (Salah ${wq.count || 1}x)`,
            frontContext: wq.sentence || '',
            reading: ansTxt,
            meaning: wq.meaning || '',
            details: cleanSent ? [cleanSent] : [],
            note: wq.trap_info || '',
            ttsText: cleanSent || wq.kanji || ''
          });
        });

        const kotWrong = (td.kotoba && td.kotoba.wrongWords) ? Object.values(td.kotoba.wrongWords) : [];
        kotWrong.forEach((ww, idx) => {
          if (ww.resolved) return;
          cards.push({
            id: 'weak_w_' + (ww.kanji || ww.kana || idx),
            deck: 'weakness',
            bab: ww.bab ? `Bab ${ww.bab}` : 'Salah',
            frontMain: ww.kanji || ww.kana || '',
            frontSub: `Kelemahan Kotoba (Salah ${ww.count || 1}x)`,
            reading: ww.kana || ww.kanji || '',
            meaning: ww.arti || '',
            details: [],
            note: ww.bab ? `Pernah salah di Bab ${ww.bab}` : 'Pernah salah saat latihan',
            ttsText: ww.kana || ww.kanji || ''
          });
        });
      }
    } catch (e) {}


    if (Array.isArray(window.BUNPOU_DAILY_LESSONS)) {
      window.BUNPOU_DAILY_LESSONS.forEach((lesson) => {
        const exList = (lesson.examples || []).map(ex => String(ex.jp || '').replace(/<[^>]+>/g, '') + ' — ' + (ex.id || ''));
        cards.push({
          id: 'bp_' + lesson.id,
          deck: 'bunpou',
          bab: lesson.level || 'N5',
          frontMain: lesson.title,
          frontSub: `Bunpou ${lesson.level || 'N5'} • Pola Kalimat Inti`,
          reading: lesson.formula || '',
          meaning: lesson.meaning || '',
          details: exList,
          note: lesson.commonTrap || lesson.summary || '',
          ttsText: exList[0] ? exList[0].split('—')[0].trim() : ''
        });
      });
    }

    (store.customCards || []).forEach((cc) => {
      cards.push({
        id: cc.id,
        deck: 'weakness',
        bab: 'Custom',
        isCustom: true,
        frontMain: cc.jp,
        frontSub: 'Kartu Tambahan Sendiri',
        reading: cc.reading || cc.jp,
        meaning: cc.arti,
        details: [],
        note: cc.note || '',
        ttsText: cc.reading || cc.jp
      });
    });

    return cards;
  }

  function defaultCardState() {
    return {
      status: 'new',
      reps: 0,
      intervalDays: 0,
      ease: 2.5,
      dueTs: 0,
      lapses: 0,
      lastReviewTs: 0,
      suspended: false,
      buriedDate: ''
    };
  }

  function computeNextState(prev, rating, nowTs) {
    const s = Object.assign(defaultCardState(), prev || {});
    const now = nowTs || Date.now();
    let next = { ...s, lastReviewTs: now, buriedDate: '' };

    if (rating === 'again') {
      if (s.status === 'review' || s.reps > 0) next.lapses = (s.lapses || 0) + 1;
      next.reps = 0;
      next.status = 'learning';
      next.intervalDays = 0;
      next.ease = Math.max(1.3, Number((s.ease - 0.2).toFixed(2)));
      next.dueTs = now + 1 * MIN_MS;
      return next;
    }

    if (rating === 'hard') {
      if (s.status === 'new' || s.status === 'learning') {
        next.status = 'learning';
        next.reps = Math.max(1, s.reps);
        next.intervalDays = 0;
        next.dueTs = now + 6 * MIN_MS;
      } else {
        next.status = 'review';
        next.reps = s.reps + 1;
        next.ease = Math.max(1.3, Number((s.ease - 0.15).toFixed(2)));
        next.intervalDays = Math.max(1, Math.round(s.intervalDays * 1.2));
        next.dueTs = now + next.intervalDays * DAY_MS;
      }
      return next;
    }

    if (rating === 'good') {
      if (s.status === 'new' || s.status === 'learning') {
        next.status = 'review';
        next.reps = 1;
        next.intervalDays = 1;
        next.dueTs = now + 1 * DAY_MS;
      } else {
        next.status = 'review';
        next.reps = s.reps + 1;
        if (s.reps === 1) {
          next.intervalDays = 6;
        } else {
          next.intervalDays = Math.max(s.intervalDays + 1, Math.round(s.intervalDays * s.ease));
        }
        next.dueTs = now + next.intervalDays * DAY_MS;
      }
      return next;
    }

    if (rating === 'easy') {
      next.ease = Math.min(3.5, Number((s.ease + 0.15).toFixed(2)));
      next.status = 'review';
      if (s.status === 'new' || s.status === 'learning') {
        next.reps = Math.max(2, s.reps + 1);
        next.intervalDays = 4;
      } else {
        next.reps = s.reps + 1;
        next.intervalDays = Math.max(s.intervalDays + 2, Math.round(s.intervalDays * next.ease * 1.3));
      }
      next.dueTs = now + next.intervalDays * DAY_MS;
      return next;
    }

    return next;
  }

  function formatIntervalLabel(prev, rating) {
    const now = Date.now();
    const sim = computeNextState(prev, rating, now);
    const diffMs = Math.max(0, sim.dueTs - now);
    if (diffMs < 2 * MIN_MS) return '< 1 mnt';
    if (diffMs < 60 * MIN_MS) return `${Math.round(diffMs / MIN_MS)} mnt`;
    const days = Math.max(1, sim.intervalDays || Math.round(diffMs / DAY_MS));
    if (days >= 30) {
      const mos = (days / 30).toFixed(1).replace(/\.0$/, '');
      return `${mos} bln`;
    }
    return `${days} hari`;
  }

  function speakJapanese(text) {
    if (!text) return;
    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel();
      const utt = new SpeechSynthesisUtterance(text);
      utt.lang = 'ja-JP';
      utt.rate = 0.88;
      window.speechSynthesis.speak(utt);
    }
  }

  function playAlarmChime() {
    try {
      const Ctx = window.AudioContext || window.webkitAudioContext;
      if (!Ctx) return;
      const ctx = new Ctx();
      [523.25, 659.25, 783.99].forEach((freq, idx) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'sine';
        osc.frequency.value = freq;
        const startAt = ctx.currentTime + idx * 0.16;
        gain.gain.setValueAtTime(0.001, startAt);
        gain.gain.exponentialRampToValueAtTime(0.18, startAt + 0.03);
        gain.gain.exponentialRampToValueAtTime(0.0001, startAt + 0.45);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(startAt);
        osc.stop(startAt + 0.46);
      });
    } catch (e) {}
  }

  function filterCardsForDeck(allCards, deckKey, babFilter) {
    return allCards.filter((c) => {
      if (c.deck !== deckKey) return false;
      if ((deckKey === 'kotoba_n5' || deckKey === 'kotoba_n4') && babFilter !== 'all') {
        return String(c.babNum) === String(babFilter);
      }
      return true;
    });
  }

  function computeDeckSummary(deckCards, store, nowTs) {
    const now = nowTs || Date.now();
    const todayWib = getTodayWibStr();
    let readyLearning = [];
    let pendingLearning = [];
    let dueReview = [];
    let newCards = [];
    let matureCount = 0;
    let leechCount = 0;
    let suspendedCards = [];
    let buriedCount = 0;
    const forecast = [0, 0, 0, 0, 0, 0, 0]; // Hari ini .. +6 hari

    deckCards.forEach((c) => {
      const st = store.cards[c.id];
      if (st && st.suspended) {
        suspendedCards.push(c);
        return;
      }
      if (st && st.buriedDate === todayWib) {
        buriedCount++;
        return;
      }
      if (st && (st.lapses || 0) >= LEECH_THRESHOLD) {
        leechCount++;
      }

      if (!st || st.status === 'new') {
        newCards.push(c);
      } else {
        if ((st.intervalDays || 0) >= 7) matureCount++;
        if (st.status === 'learning') {
          if (st.dueTs <= now) readyLearning.push({ card: c, dueTs: st.dueTs });
          else if (st.dueTs <= now + 10 * MIN_MS) pendingLearning.push({ card: c, dueTs: st.dueTs });
          forecast[0]++;
        } else if (st.dueTs <= now) {
          dueReview.push({ card: c, dueTs: st.dueTs });
          forecast[0]++;
        } else {
          const daysAhead = Math.ceil((st.dueTs - now) / DAY_MS);
          if (daysAhead >= 1 && daysAhead <= 6) {
            forecast[daysAhead]++;
          }
        }
      }
    });

    readyLearning.sort((a, b) => a.dueTs - b.dueTs);
    pendingLearning.sort((a, b) => a.dueTs - b.dueTs);
    dueReview.sort((a, b) => a.dueTs - b.dueTs);

    const limitNew = Number(store.dailyLimitNew || 20);
    const deckKeyRef = (deckCards[0] && deckCards[0].deck) || '';
    const usedForDeck = Number((store.stats.newLearnedByDeck || {})[deckKeyRef] || 0);
    const remainingNewAllowance = (limitNew >= 9999 || deckKeyRef === 'weakness')
      ? newCards.length
      : Math.max(0, limitNew - usedForDeck);
    const allowedNew = newCards.slice(0, remainingNewAllowance);

    let queue;
    if (cramMode) {
      // Cram / Review Ahead: prioritize leeches & lowest ease cards, then others
      const eligible = deckCards.filter((c) => {
        const st = store.cards[c.id];
        return !(st && st.suspended) && !(st && st.buriedDate === todayWib);
      });
      eligible.sort((a, b) => {
        const sa = store.cards[a.id] || {};
        const sb = store.cards[b.id] || {};
        const lapDiff = (sb.lapses || 0) - (sa.lapses || 0);
        if (lapDiff !== 0) return lapDiff;
        return (sa.ease || 2.5) - (sb.ease || 2.5);
      });
      queue = eligible.slice(0, 30);
    } else {
      queue = [
        ...readyLearning.map((x) => x.card),
        ...dueReview.map((x) => x.card),
        ...allowedNew,
        ...pendingLearning.map((x) => x.card)
      ];
    }

    return {
      total: deckCards.length,
      dueCount: readyLearning.length + pendingLearning.length + dueReview.length,
      newTotal: newCards.length,
      newTodayAllowed: allowedNew.length,
      matureCount,
      leechCount,
      suspendedCards,
      buriedCount,
      forecast,
      queue
    };
  }

  function updateNavbarDueBadge() {
    const badge = document.getElementById('ankiDueBadge');
    if (!badge) return;
    const store = loadSrsStore();
    const allCards = buildAllDeckCards(store);
    const now = Date.now();
    const todayWib = getTodayWibStr();
    let dueTotal = 0;
    allCards.forEach((c) => {
      const st = store.cards[c.id];
      if (st && !st.suspended && st.buriedDate !== todayWib && st.status !== 'new' && st.dueTs <= now) {
        dueTotal++;
      }
    });
    if (dueTotal > 0) {
      badge.innerText = dueTotal > 99 ? '99+' : String(dueTotal);
      badge.className = 'ml-1 px-1.5 py-0.5 text-[10px] font-black rounded-full bg-rose-500 text-white';
    } else {
      badge.innerText = '';
      badge.className = 'hidden';
    }
  }

  function buildQueue(preserveCurrentId = false) {
    const store = loadSrsStore();
    const allCards = buildAllDeckCards(store);
    const deckCards = filterCardsForDeck(allCards, currentDeck, currentBabFilter);
    const summary = computeDeckSummary(deckCards, store, Date.now());
    activeQueue = summary.queue;

    if (preserveCurrentId && activeCard) {
      const stillThere = activeQueue.find((c) => c.id === activeCard.id);
      activeCard = stillThere || activeQueue[0] || null;
    } else {
      activeCard = activeQueue[0] || null;
    }
    isFlipped = false;
    return { store, allCards, deckCards, summary };
  }

  function pushUndoSnapshot(store, card) {
    undoStack.push({
      card,
      hadPrevState: Object.prototype.hasOwnProperty.call(store.cards, card.id),
      prevState: store.cards[card.id] ? JSON.parse(JSON.stringify(store.cards[card.id])) : null,
      prevStats: JSON.parse(JSON.stringify(store.stats))
    });
    if (undoStack.length > 25) undoStack.shift();
  }

  function rateCurrentCard(rating) {
    if (!activeCard) return;
    const store = loadSrsStore();
    pushUndoSnapshot(store, activeCard);

    if (!cramMode) {
      const now = Date.now();
      const prev = store.cards[activeCard.id];
      const wasNew = !prev || prev.status === 'new';

      const next = computeNextState(prev, rating, now);
      store.cards[activeCard.id] = next;

      if (store.stats.reviewedToday === 0 && store.stats.streak === 0) {
        store.stats.streak = 1;
      } else if (store.stats.reviewedToday === 0) {
        store.stats.streak = (store.stats.streak || 0) + 1;
      }
      store.stats.reviewedToday = (store.stats.reviewedToday || 0) + 1;
      store.stats.totalReviews = (store.stats.totalReviews || 0) + 1;
      if (wasNew) {
        store.stats.newLearnedToday = (store.stats.newLearnedToday || 0) + 1;
        if (!store.stats.newLearnedByDeck) store.stats.newLearnedByDeck = {};
        const dk = activeCard.deck || currentDeck;
        store.stats.newLearnedByDeck[dk] = (store.stats.newLearnedByDeck[dk] || 0) + 1;
      }
      saveSrsStore(store);
      buildQueue(false);
    } else {
      // Cram mode: rotate through temporary cram queue cleanly without messing long-term intervals unless Again
      store.stats.reviewedToday = (store.stats.reviewedToday || 0) + 1;
      store.stats.totalReviews = (store.stats.totalReviews || 0) + 1;
      if (rating === 'again') {
        const s = Object.assign(defaultCardState(), store.cards[activeCard.id] || {});
        s.lapses = (s.lapses || 0) + 1;
        store.cards[activeCard.id] = s;
      }
      saveSrsStore(store);
      const finished = activeQueue.shift();
      if (rating === 'again' && finished) activeQueue.push(finished);
      activeCard = activeQueue[0] || null;
      isFlipped = false;
    }

    renderAnkiUI();
    updateNavbarDueBadge();
    if (autoPlayAudio && activeCard && activeCard.ttsText) {
      speakJapanese(activeCard.ttsText);
    }
  }

  function undoLastAction() {
    if (undoStack.length === 0) return;
    const snap = undoStack.pop();
    const store = loadSrsStore();
    if (snap.hadPrevState && snap.prevState) {
      store.cards[snap.card.id] = snap.prevState;
    } else {
      delete store.cards[snap.card.id];
    }
    store.stats = snap.prevStats;
    saveSrsStore(store);
    buildQueue(false);
    // Bring restored card right to front so user can re-rate immediately
    activeQueue = [snap.card, ...activeQueue.filter((c) => c.id !== snap.card.id)];
    activeCard = snap.card;
    isFlipped = true;
    renderAnkiUI();
    updateNavbarDueBadge();
  }

  function buryCurrentCard() {
    if (!activeCard) return;
    const store = loadSrsStore();
    pushUndoSnapshot(store, activeCard);
    const st = Object.assign(defaultCardState(), store.cards[activeCard.id] || {});
    st.buriedDate = getTodayWibStr();
    store.cards[activeCard.id] = st;
    saveSrsStore(store);
    buildQueue(false);
    renderAnkiUI();
    updateNavbarDueBadge();
  }

  function suspendCurrentCard() {
    if (!activeCard) return;
    const store = loadSrsStore();
    pushUndoSnapshot(store, activeCard);
    const st = Object.assign(defaultCardState(), store.cards[activeCard.id] || {});
    st.suspended = true;
    store.cards[activeCard.id] = st;
    saveSrsStore(store);
    buildQueue(false);
    renderAnkiUI();
    updateNavbarDueBadge();
  }

  function checkWebAlarmTick() {
    const store = loadSrsStore();
    if (!store.alarmConfig || !store.alarmConfig.enabled) return;
    const hhmm = getCurrentWibHHMM();
    const slotKey = getTodayWibStr() + '_' + hhmm;
    if (slotKey === lastWebAlarmSlot) return;
    if (!(store.alarmConfig.times || []).includes(hhmm)) return;

    lastWebAlarmSlot = slotKey;
    const allCards = buildAllDeckCards(store);
    const now = Date.now();
    const dueCount = allCards.filter((c) => {
      const st = store.cards[c.id];
      return st && !st.suspended && st.status !== 'new' && st.dueTs <= now;
    }).length;

    playAlarmChime();
    const title = '⏰ Waktunya Belajar & Fukushuu (Anki)!';
    const body = dueCount > 0
      ? `Ada ${dueCount} kartu jatuh tempo menunggu di-review hari ini!`
      : `Saatnya pelajari kartu baru harian agar kosakata & kanji tetap menempel!`;

    if ('Notification' in window && Notification.permission === 'granted') {
      try {
        new Notification(title, { body });
      } catch (e) {}
    }

    const toast = document.getElementById('ankiAlarmToast');
    if (toast) {
      toast.innerHTML = `<div class="font-bold text-amber-200">${title}</div><div class="text-xs text-slate-200 mt-0.5">${body}</div>`;
      toast.classList.remove('hidden');
      setTimeout(() => toast.classList.add('hidden'), 15000);
    }
  }

  function renderAnkiUI() {
    const container = document.getElementById('ankiSrsContainer');
    if (!container) return;

    const store = loadSrsStore();
    const allCards = buildAllDeckCards(store);
    const deckCards = filterCardsForDeck(allCards, currentDeck, currentBabFilter);
    const summary = computeDeckSummary(deckCards, store, Date.now());

    if (!cramMode && (!activeCard || !activeQueue.some((c) => c.id === activeCard.id))) {
      activeQueue = summary.queue;
      activeCard = activeQueue[0] || null;
      isFlipped = false;
    }

    const decks = [
      { key: 'kanji_103', label: '🈴 Kanji N5–N4 (284)' },
      { key: 'kanji_mc', label: '✍️ Kanji Ujian N5-N4' },
      { key: 'kotoba_n5', label: '📘 Kotoba N5 (Bab 1-25)' },
      { key: 'kotoba_n4', label: '📗 Kotoba N4/A2 (Bab 26-50)' },
      { key: 'bunpou', label: '📖 Bunpou N5–N4 (24 Pola)' },
      { key: 'weakness', label: '🔥 Kelemahan & Custom' }
    ];

    const deckButtonsHtml = decks.map((d) => {
      const dCards = allCards.filter((c) => c.deck === d.key);
      const dSum = computeDeckSummary(dCards, store, Date.now());
      const active = d.key === currentDeck;
      const cls = active
        ? 'bg-indigo-600 text-white border-indigo-400 shadow-lg shadow-indigo-900/40'
        : 'bg-slate-900/90 text-slate-300 border-slate-700 hover:border-slate-500 hover:text-white';
      return `
        <button onclick="window.AnkiSRS.selectDeck('${d.key}')" class="px-3 py-2 rounded-xl border text-xs font-bold transition-all flex items-center gap-2 ${cls}">
          <span>${d.label}</span>
          <span class="px-1.5 py-0.5 rounded-md text-[10px] bg-slate-950/70 text-sky-300 border border-slate-700/80">${dSum.dueCount + dSum.newTodayAllowed}</span>
        </button>
      `;
    }).join('');

    let babSelectorHtml = '';
    if (currentDeck === 'kotoba_n5' || currentDeck === 'kotoba_n4') {
      const startB = currentDeck === 'kotoba_n5' ? 1 : 26;
      const endB = currentDeck === 'kotoba_n5' ? 25 : 50;
      let opts = `<option value="all" ${currentBabFilter === 'all' ? 'selected' : ''}>Semua Bab (${startB}–${endB})</option>`;
      for (let b = startB; b <= endB; b++) {
        opts += `<option value="${b}" ${String(currentBabFilter) === String(b) ? 'selected' : ''}>Bab ${b}</option>`;
      }
      babSelectorHtml = `
        <select onchange="window.AnkiSRS.setBabFilter(this.value)" class="bg-slate-900 border border-slate-700 text-slate-200 text-xs font-bold rounded-xl px-3 py-1.5 outline-none focus:border-indigo-500">
          ${opts}
        </select>
      `;
    }

    // 7-day Forecast bar
    const maxFc = Math.max(1, ...summary.forecast);
    const fcLabels = ['Hari Ini', 'Besok', '+2h', '+3h', '+4h', '+5h', '+6h'];
    const forecastHtml = `
      <div class="bg-slate-950/60 border border-slate-800/80 rounded-2xl p-3">
        <div class="flex items-center justify-between text-[11px] text-slate-400 mb-2">
          <span class="font-bold text-slate-300">📅 Jadwal Review 7 Hari Ke Depan (Forecast Deck Ini)</span>
          <div class="flex items-center gap-3">
            ${summary.leechCount > 0 ? `<span class="text-rose-300 font-bold">🩸 Leech: ${summary.leechCount}</span>` : ''}
            ${summary.buriedCount > 0 ? `<span class="text-amber-300">⏸️ Ditunda Hari Ini: ${summary.buriedCount}</span>` : ''}
            ${summary.suspendedCards.length > 0 ? `<button onclick="window.AnkiSRS.toggleSuspendedModal()" class="text-sky-300 underline font-bold">❄️ Suspended: ${summary.suspendedCards.length}</button>` : ''}
          </div>
        </div>
        <div class="grid grid-cols-7 gap-1.5 text-center">
          ${summary.forecast.map((cnt, i) => {
            const pct = cnt > 0 ? Math.max(18, Math.round((cnt / maxFc) * 100)) : 8;
            const barColor = i === 0 ? (cnt > 0 ? 'bg-rose-500' : 'bg-emerald-500/60') : 'bg-indigo-500/70';
            return `
              <div class="flex flex-col items-center gap-1">
                <div class="w-full h-9 bg-slate-900 rounded-md flex items-end overflow-hidden border border-slate-800">
                  <div class="w-full ${barColor} transition-all" style="height:${pct}%"></div>
                </div>
                <span class="text-[11px] font-black text-white">${cnt}</span>
                <span class="text-[10px] text-slate-500">${fcLabels[i]}</span>
              </div>
            `;
          }).join('')}
        </div>
      </div>
    `;

    let cardStageHtml = '';
    if (activeCard) {
      const prevState = store.cards[activeCard.id] || defaultCardState();
      const isLeech = (prevState.lapses || 0) >= LEECH_THRESHOLD;
      const statusBadge = cramMode
        ? '<span class="px-2 py-0.5 rounded-md text-[10px] font-black bg-orange-500/20 text-orange-300 border border-orange-500/40">CRAM / DRILL BEBAS</span>'
        : prevState.status === 'new'
        ? '<span class="px-2 py-0.5 rounded-md text-[10px] font-black bg-sky-500/20 text-sky-300 border border-sky-500/40">BARU</span>'
        : prevState.status === 'learning'
        ? '<span class="px-2 py-0.5 rounded-md text-[10px] font-black bg-amber-500/20 text-amber-300 border border-amber-500/40">BELAJAR ULANG</span>'
        : `<span class="px-2 py-0.5 rounded-md text-[10px] font-black bg-emerald-500/20 text-emerald-300 border border-emerald-500/40">REVIEW • ${prevState.intervalDays}h (Ease ${Number(prevState.ease).toFixed(2)})</span>`;

      const leechBadge = isLeech
        ? `<span class="px-2 py-0.5 rounded-md text-[10px] font-black bg-rose-500/25 text-rose-200 border border-rose-500/50">🩸 LEECH (Lupa ${prevState.lapses}x)</span>`
        : '';

      const frontDisplayMain = reverseMode ? activeCard.meaning : activeCard.frontMain;
      const frontDisplaySub = reverseMode
        ? `${activeCard.frontSub} • Tebak Bahasa Jepangnya`
        : activeCard.frontSub;
      const contextLine = (!reverseMode && activeCard.frontContext)
        ? `<div class="mt-3 text-base md:text-lg text-amber-200 nihongo bg-slate-950/60 px-4 py-2 rounded-xl border border-slate-800">${escHtml(activeCard.frontContext)}</div>`
        : '';

      const detailsHtml = (activeCard.details || []).length > 0
        ? `<div class="mt-3 space-y-1 text-xs md:text-sm text-slate-300 bg-slate-950/60 p-3 rounded-xl border border-slate-800 text-left">
            ${activeCard.details.map((d) => `<div class="nihongo">• ${escHtml(d)}</div>`).join('')}
          </div>`
        : '';

      const noteHtml = activeCard.note
        ? `<div class="mt-2 text-xs text-amber-300 bg-amber-500/10 border border-amber-500/30 rounded-xl px-3 py-2 text-left">💡 ${escHtml(activeCard.note)}</div>`
        : '';

      const answerSection = !isFlipped
        ? `
          <div class="pt-6 flex flex-col items-center gap-3">
            <button onclick="window.AnkiSRS.flipCard()" class="px-8 py-3.5 rounded-2xl bg-gradient-to-r from-indigo-600 to-blue-600 hover:from-indigo-500 hover:to-blue-500 text-white font-black text-sm md:text-base shadow-xl shadow-indigo-900/40 transition-all active:scale-95">
              👁️ Lihat Jawaban (Space)
            </button>
            <span class="text-[11px] text-slate-500">Shortcut: Spasi (Buka) • 1-4 (Nilai) • B (Bury) • Z (Undo) • S (Suara)</span>
          </div>
        `
        : `
          <div class="mt-5 pt-5 border-t border-slate-700/80 space-y-2 animate-fadeIn">
            ${reverseMode ? `<div class="text-3xl md:text-5xl font-black text-white nihongo tracking-wide">${escHtml(activeCard.frontMain)}</div>` : ''}
            <div class="text-lg md:text-2xl font-bold text-sky-300 nihongo">${escHtml(activeCard.reading)}</div>
            ${!reverseMode ? `<div class="text-xl md:text-2xl font-extrabold text-emerald-300">${escHtml(activeCard.meaning)}</div>` : ''}
            ${detailsHtml}
            ${noteHtml}
            <div class="pt-4 grid grid-cols-2 sm:grid-cols-4 gap-2.5">
              <button onclick="window.AnkiSRS.rate('again')" class="p-3 rounded-xl bg-rose-600/20 hover:bg-rose-600 border border-rose-500/50 text-rose-200 hover:text-white transition-all flex flex-col items-center">
                <span class="font-black text-sm">1 · Again</span>
                <span class="text-[11px] opacity-85">${cramMode ? 'Ulangi Sesi Ini' : formatIntervalLabel(prevState, 'again') + ' (Lupa)'}</span>
              </button>
              <button onclick="window.AnkiSRS.rate('hard')" class="p-3 rounded-xl bg-amber-600/20 hover:bg-amber-600 border border-amber-500/50 text-amber-200 hover:text-white transition-all flex flex-col items-center">
                <span class="font-black text-sm">2 · Hard</span>
                <span class="text-[11px] opacity-85">${cramMode ? 'Lanjut' : formatIntervalLabel(prevState, 'hard') + ' (Susah)'}</span>
              </button>
              <button onclick="window.AnkiSRS.rate('good')" class="p-3 rounded-xl bg-emerald-600/20 hover:bg-emerald-600 border border-emerald-500/50 text-emerald-200 hover:text-white transition-all flex flex-col items-center">
                <span class="font-black text-sm">3 · Good</span>
                <span class="text-[11px] opacity-85">${cramMode ? 'Lanjut' : formatIntervalLabel(prevState, 'good') + ' (Hafal)'}</span>
              </button>
              <button onclick="window.AnkiSRS.rate('easy')" class="p-3 rounded-xl bg-sky-600/20 hover:bg-sky-600 border border-sky-500/50 text-sky-200 hover:text-white transition-all flex flex-col items-center">
                <span class="font-black text-sm">4 · Easy</span>
                <span class="text-[11px] opacity-85">${cramMode ? 'Lanjut' : formatIntervalLabel(prevState, 'easy') + ' (Gampang)'}</span>
              </button>
            </div>
          </div>
        `;

      cardStageHtml = `
        <div class="bg-slate-900/90 border border-slate-700/80 rounded-3xl p-5 md:p-8 shadow-2xl text-center">
          <div class="flex flex-wrap items-center justify-between gap-2 pb-4 border-b border-slate-800/90">
            <div class="flex flex-wrap items-center gap-2">
              ${statusBadge}
              ${leechBadge}
              <span class="text-xs text-slate-400 font-semibold">${escHtml(frontDisplaySub)}</span>
            </div>
            <div class="flex flex-wrap items-center gap-1.5">
              <span class="text-xs text-slate-400 mr-1">Antrean: <b class="text-white">${activeQueue.length}</b></span>
              ${undoStack.length > 0 ? `<button onclick="window.AnkiSRS.undo()" class="px-2 py-1 rounded-lg bg-slate-800 hover:bg-slate-700 border border-slate-600 text-slate-200 text-xs font-bold transition-all" title="Batalkan rating terakhir (Z)">↩️ Undo</button>` : ''}
              <button onclick="window.AnkiSRS.buryCurrent()" class="px-2 py-1 rounded-lg bg-amber-600/20 hover:bg-amber-600 border border-amber-500/40 text-amber-200 hover:text-white text-xs font-bold transition-all" title="Lewati kartu ini sampai besok (B)">⏸️ Bury</button>
              <button onclick="window.AnkiSRS.suspendCurrent()" class="px-2 py-1 rounded-lg bg-sky-600/20 hover:bg-sky-600 border border-sky-500/40 text-sky-200 hover:text-white text-xs font-bold transition-all" title="Bekukan kartu permanen (tidak muncul lagi sampai di-unsuspend)">❄️ Suspend</button>
              ${activeCard.isCustom ? `<button onclick="window.AnkiSRS.deleteCustomCard('${escHtml(activeCard.id)}')" class="px-2 py-1 rounded-lg bg-rose-600/20 hover:bg-rose-600 border border-rose-500/40 text-rose-200 hover:text-white text-xs font-bold transition-all" title="Hapus kartu custom ini">🗑️ Hapus</button>` : ''}
              <button onclick="window.AnkiSRS.speakCurrent()" class="px-2.5 py-1 rounded-lg bg-blue-600/30 hover:bg-blue-600 border border-blue-500/40 text-blue-200 hover:text-white text-xs font-bold transition-all">
                🔊 Suara (S)
              </button>
            </div>
          </div>

          <div onclick="${!isFlipped ? 'window.AnkiSRS.flipCard()' : ''}" class="py-8 md:py-10 ${!isFlipped ? 'cursor-pointer' : ''} select-none">
            <div class="${reverseMode ? 'text-2xl md:text-4xl font-extrabold text-emerald-300' : 'text-5xl md:text-7xl font-black text-white nihongo'} leading-tight tracking-wide">
              ${escHtml(frontDisplayMain)}
            </div>
            ${contextLine}
          </div>

          ${answerSection}
        </div>
      `;
    } else {
      cardStageHtml = `
        <div class="bg-slate-900/90 border border-emerald-500/30 rounded-3xl p-8 text-center space-y-4 shadow-xl">
          <div class="text-5xl">🎉</div>
          <h3 class="text-xl font-black text-emerald-300">${cramMode ? 'Sesi Cram Selesai!' : 'Semua Kartu Jatuh Tempo Selesai!'}</h3>
          <p class="text-sm text-slate-300 max-w-lg mx-auto">
            Kamu sudah menyelesaikan jadwal hari ini untuk deck ini.
            Total kartu hafal/matang (≥ 7 hari): <b class="text-white">${summary.matureCount}/${summary.total}</b>.
          </p>
          <div class="flex flex-wrap items-center justify-center gap-2 pt-2">
            ${undoStack.length > 0 ? `<button onclick="window.AnkiSRS.undo()" class="px-4 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-bold border border-slate-600">↩️ Undo Terakhir</button>` : ''}
            ${!cramMode && summary.newTotal > 0 ? `<button onclick="window.AnkiSRS.studyExtraNew(10)" class="px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-bold">+ Tambah 10 Kartu Baru Lagi</button>` : ''}
            <button onclick="window.AnkiSRS.toggleCram()" class="px-4 py-2 rounded-xl bg-orange-600/80 hover:bg-orange-600 text-white text-xs font-bold">🔥 ${cramMode ? 'Kembali ke Mode Normal (SRS)' : 'Custom Study / Cram (Drill Bebas)'}</button>
          </div>
        </div>
      `;
    }

    const addFormHtml = showAddForm ? `
      <div class="bg-slate-900/95 border border-indigo-500/40 rounded-2xl p-4 space-y-3">
        <div class="flex items-center justify-between">
          <span class="text-sm font-bold text-indigo-300">➕ Tambah Kartu Anki Sendiri (Masuk ke Deck Kelemahan & Custom)</span>
          <button onclick="window.AnkiSRS.toggleAddForm()" class="text-xs text-slate-400 hover:text-white">✕ Tutup</button>
        </div>
        <div class="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
          <input id="ankiNewJp" type="text" placeholder="Kanji / Kata Jepang (cth: 予約)" class="bg-slate-950 border border-slate-700 rounded-xl px-3 py-2 text-sm text-white nihongo outline-none focus:border-indigo-500">
          <input id="ankiNewRead" type="text" placeholder="Cara Baca / Hiragana (cth: よやく)" class="bg-slate-950 border border-slate-700 rounded-xl px-3 py-2 text-sm text-white nihongo outline-none focus:border-indigo-500">
          <input id="ankiNewArti" type="text" placeholder="Arti Bahasa Indonesia (cth: Reservasi / Pesan)" class="bg-slate-950 border border-slate-700 rounded-xl px-3 py-2 text-sm text-white outline-none focus:border-indigo-500">
          <input id="ankiNewNote" type="text" placeholder="Contoh kalimat / catatan (opsional)" class="bg-slate-950 border border-slate-700 rounded-xl px-3 py-2 text-sm text-white outline-none focus:border-indigo-500">
        </div>
        <div class="flex justify-end">
          <button onclick="window.AnkiSRS.saveCustomCard()" class="px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold">💾 Simpan Kartu ke Anki</button>
        </div>
      </div>
    ` : '';

    const alarmPanelHtml = showAlarmModal ? `
      <div class="bg-slate-900/95 border border-amber-500/40 rounded-2xl p-4 space-y-3">
        <div class="flex items-center justify-between">
          <span class="text-sm font-bold text-amber-300">⏰ Pengaturan Alarm Belajar Web (WIB)</span>
          <button onclick="window.AnkiSRS.toggleAlarmPanel()" class="text-xs text-slate-400 hover:text-white">✕ Tutup</button>
        </div>
        <p class="text-xs text-slate-400">Menyalakan bunyi bel &amp; notifikasi browser selama tab web ini terbuka. <i>(Untuk alarm push ke HP saat browser ditutup, pakai <code>/alarm</code> di bot Telegram <b>@oxjapan_bot</b>!)</i></p>
        <div class="flex flex-wrap items-center gap-3">
          <label class="text-xs text-slate-200 flex items-center gap-1.5">
            <span>Jam 1:</span>
            <input id="ankiAlarmT1" type="time" value="${escHtml((store.alarmConfig.times || [])[0] || '08:00')}" class="bg-slate-950 border border-slate-700 rounded-lg px-2 py-1 text-xs text-white">
          </label>
          <label class="text-xs text-slate-200 flex items-center gap-1.5">
            <span>Jam 2:</span>
            <input id="ankiAlarmT2" type="time" value="${escHtml((store.alarmConfig.times || [])[1] || '20:00')}" class="bg-slate-950 border border-slate-700 rounded-lg px-2 py-1 text-xs text-white">
          </label>
          <button onclick="window.AnkiSRS.saveAlarmConfig(true)" class="px-3 py-1.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold">✅ Aktifkan &amp; Simpan</button>
          <button onclick="window.AnkiSRS.saveAlarmConfig(false)" class="px-3 py-1.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs font-bold border border-slate-700">🔕 Matikan Alarm Web</button>
        </div>
      </div>
    ` : '';

    const suspendedPanelHtml = showSuspendedModal ? `
      <div class="bg-slate-900/95 border border-sky-500/40 rounded-2xl p-4 space-y-3">
        <div class="flex items-center justify-between">
          <span class="text-sm font-bold text-sky-300">❄️ Daftar Kartu Tersuspend (${summary.suspendedCards.length})</span>
          <button onclick="window.AnkiSRS.toggleSuspendedModal()" class="text-xs text-slate-400 hover:text-white">✕ Tutup</button>
        </div>
        ${summary.suspendedCards.length === 0
          ? '<div class="text-xs text-slate-400">Tidak ada kartu yang di-suspend di deck ini.</div>'
          : `<div class="max-h-48 overflow-y-auto space-y-1.5">${summary.suspendedCards.map((sc) => `
              <div class="flex items-center justify-between bg-slate-950/80 px-3 py-2 rounded-xl border border-slate-800 text-xs">
                <div><b class="text-white nihongo">${escHtml(sc.frontMain)}</b> — <span class="text-slate-300">${escHtml(sc.meaning)}</span></div>
                <button onclick="window.AnkiSRS.unsuspendCard('${escHtml(sc.id)}')" class="px-2 py-1 rounded-lg bg-sky-600 hover:bg-sky-500 text-white font-bold">🔓 Aktifkan Lagi</button>
              </div>
            `).join('')}</div>`
        }
      </div>
    ` : '';

    container.innerHTML = `
      <div id="ankiAlarmToast" class="hidden bg-amber-500/20 border border-amber-400 rounded-2xl p-3 text-sm text-white shadow-lg"></div>
      <div class="bg-slate-900/90 border border-slate-800 rounded-3xl p-4 md:p-6 space-y-4 shadow-xl">
        <div class="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 class="text-lg md:text-xl font-black text-white flex items-center gap-2">
              <span>🧠</span>
              <span>Anki Spaced Repetition (SM-2 Pro)</span>
            </h2>
            <p class="text-xs text-slate-400">Hafalkan Kanji &amp; Kotoba jangka panjang dengan jadwal ulang otomatis + Undo, Bury/Suspend, Leech &amp; Forecast.</p>
          </div>
          <div class="flex flex-wrap items-center gap-2 text-xs">
            <span class="px-2.5 py-1 rounded-xl bg-slate-800 border border-slate-700 text-amber-300 font-bold">🔥 Streak Anki: ${store.stats.streak || 0}h</span>
            <span class="px-2.5 py-1 rounded-xl bg-slate-800 border border-slate-700 text-sky-300 font-bold">📝 Review Hari Ini: ${store.stats.reviewedToday || 0}</span>
            <span class="px-2.5 py-1 rounded-xl bg-slate-800 border border-slate-700 text-emerald-300 font-bold">🏆 Matang (≥7h): ${summary.matureCount}/${summary.total}</span>
          </div>
        </div>

        <div class="flex flex-wrap items-center gap-2">
          ${deckButtonsHtml}
        </div>

        ${forecastHtml}

        <div class="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-slate-800/80">
          <div class="flex flex-wrap items-center gap-2">
            ${babSelectorHtml}
            <label class="text-xs text-slate-300 flex items-center gap-1.5 bg-slate-950/70 px-2.5 py-1.5 rounded-xl border border-slate-800">
              <span>Kartu Baru/Hari:</span>
              <select onchange="window.AnkiSRS.setDailyLimit(this.value)" class="bg-transparent text-sky-300 font-bold outline-none">
                <option value="10" ${store.dailyLimitNew == 10 ? 'selected' : ''}>10</option>
                <option value="20" ${store.dailyLimitNew == 20 ? 'selected' : ''}>20</option>
                <option value="50" ${store.dailyLimitNew == 50 ? 'selected' : ''}>50</option>
                <option value="9999" ${store.dailyLimitNew >= 9999 ? 'selected' : ''}>Semua</option>
              </select>
            </label>
            <button onclick="window.AnkiSRS.toggleReverse()" class="px-2.5 py-1.5 rounded-xl border text-xs font-bold transition-all ${reverseMode ? 'bg-purple-600/30 border-purple-500 text-purple-200' : 'bg-slate-950/70 border-slate-800 text-slate-300'}">
              ${reverseMode ? '🇮🇩 Arti ➔ 🇯🇵 Jepang' : '🇯🇵 Jepang ➔ 🇮🇩 Arti'}
            </button>
            <button onclick="window.AnkiSRS.toggleAutoPlay()" class="px-2.5 py-1.5 rounded-xl border text-xs font-bold transition-all ${autoPlayAudio ? 'bg-blue-600/30 border-blue-500 text-blue-200' : 'bg-slate-950/70 border-slate-800 text-slate-300'}">
              ${autoPlayAudio ? '🔊 Auto-Suara: ON' : '🔇 Auto-Suara: OFF'}
            </button>
            <button onclick="window.AnkiSRS.toggleCram()" class="px-2.5 py-1.5 rounded-xl border text-xs font-bold transition-all ${cramMode ? 'bg-orange-600 text-white border-orange-400' : 'bg-slate-950/70 border-slate-800 text-orange-300'}">
              🔥 ${cramMode ? 'Mode Cram: ON' : 'Cram Bebas'}
            </button>
          </div>

          <div class="flex flex-wrap items-center gap-1.5">
            <button onclick="window.AnkiSRS.toggleAlarmPanel()" class="px-2.5 py-1.5 rounded-xl border text-xs font-bold transition-all ${store.alarmConfig && store.alarmConfig.enabled ? 'bg-amber-600/25 border-amber-500 text-amber-200' : 'bg-slate-800 border-slate-700 text-slate-300'}">
              ⏰ Alarm ${store.alarmConfig && store.alarmConfig.enabled ? 'ON (' + (store.alarmConfig.times || []).join(',') + ')' : 'OFF'}
            </button>
            <button onclick="window.AnkiSRS.toggleAddForm()" class="px-2.5 py-1.5 rounded-xl bg-indigo-600/20 hover:bg-indigo-600 border border-indigo-500/40 text-indigo-200 hover:text-white text-xs font-bold transition-all">➕ Tambah Kartu</button>
            <button onclick="window.AnkiSRS.exportBackup()" class="px-2.5 py-1.5 rounded-xl bg-slate-800 hover:bg-slate-700 border border-slate-700 text-slate-300 text-xs font-bold">⬇️ Backup</button>
            <label class="px-2.5 py-1.5 rounded-xl bg-slate-800 hover:bg-slate-700 border border-slate-700 text-slate-300 text-xs font-bold cursor-pointer">
              ⬆️ Restore
              <input type="file" accept=".json" onchange="window.AnkiSRS.importBackup(event)" class="hidden">
            </label>
          </div>
        </div>
      </div>

      ${alarmPanelHtml}
      ${suspendedPanelHtml}
      ${addFormHtml}
      ${cardStageHtml}
    `;
  }

  document.addEventListener('keydown', function (e) {
    if (typeof currentExamMode === 'undefined' || currentExamMode !== 'anki') return;
    if (['INPUT', 'TEXTAREA', 'SELECT'].includes((document.activeElement || {}).tagName)) return;

    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'z') {
      e.preventDefault();
      undoLastAction();
      return;
    }
    if (!e.ctrlKey && !e.metaKey && e.key.toLowerCase() === 'z') {
      e.preventDefault();
      undoLastAction();
      return;
    }

    if (!activeCard) return;

    if (e.code === 'Space' || e.key === 'Enter') {
      e.preventDefault();
      if (!isFlipped) window.AnkiSRS.flipCard();
    } else if (e.key === '1' && isFlipped) {
      e.preventDefault();
      rateCurrentCard('again');
    } else if (e.key === '2' && isFlipped) {
      e.preventDefault();
      rateCurrentCard('hard');
    } else if (e.key === '3' && isFlipped) {
      e.preventDefault();
      rateCurrentCard('good');
    } else if (e.key === '4' && isFlipped) {
      e.preventDefault();
      rateCurrentCard('easy');
    } else if (e.key.toLowerCase() === 'b') {
      e.preventDefault();
      buryCurrentCard();
    } else if (e.key.toLowerCase() === 's') {
      e.preventDefault();
      window.AnkiSRS.speakCurrent();
    }
  });

  function addExternalCard(jp, reading, meaning, note) {
    const store = loadSrsStore();
    if (!Array.isArray(store.customCards)) store.customCards = [];
    const exists = store.customCards.some(c => c.jp === jp && c.meaning === meaning);
    if (exists) return false;
    store.customCards.push({
      id: 'ext_' + Date.now() + '_' + Math.floor(Math.random() * 9999),
      jp: String(jp || ''),
      reading: String(reading || jp || ''),
      meaning: String(meaning || ''),
      note: String(note || '')
    });
    saveSrsStore(store);
    try { updateNavBadge(); } catch (e) {}
    return true;
  }

  window.SenseiAnki = { addExternalCard };

  window.AnkiSRS = {
    init: function () {
      buildQueue(false);
      renderAnkiUI();
      updateNavbarDueBadge();
    },
    selectDeck: function (deckKey) {
      currentDeck = deckKey;
      currentBabFilter = 'all';
      cramMode = false;
      buildQueue(false);
      renderAnkiUI();
    },
    setBabFilter: function (bab) {
      currentBabFilter = bab;
      buildQueue(false);
      renderAnkiUI();
    },
    setDailyLimit: function (val) {
      const store = loadSrsStore();
      store.dailyLimitNew = parseInt(val, 10) || 20;
      saveSrsStore(store);
      buildQueue(false);
      renderAnkiUI();
    },
    toggleReverse: function () {
      reverseMode = !reverseMode;
      isFlipped = false;
      renderAnkiUI();
    },
    toggleAutoPlay: function () {
      autoPlayAudio = !autoPlayAudio;
      renderAnkiUI();
    },
    toggleCram: function () {
      cramMode = !cramMode;
      buildQueue(false);
      renderAnkiUI();
    },
    toggleAddForm: function () {
      showAddForm = !showAddForm;
      renderAnkiUI();
    },
    toggleAlarmPanel: function () {
      showAlarmModal = !showAlarmModal;
      renderAnkiUI();
    },
    toggleSuspendedModal: function () {
      showSuspendedModal = !showSuspendedModal;
      renderAnkiUI();
    },
    saveAlarmConfig: function (enable) {
      const t1 = (document.getElementById('ankiAlarmT1') || {}).value || '08:00';
      const t2 = (document.getElementById('ankiAlarmT2') || {}).value || '20:00';
      const store = loadSrsStore();
      store.alarmConfig = {
        enabled: Boolean(enable),
        times: Array.from(new Set([t1, t2].filter(Boolean)))
      };
      saveSrsStore(store);
      if (enable && 'Notification' in window && Notification.permission === 'default') {
        try { Notification.requestPermission(); } catch (e) {}
      }
      if (enable) playAlarmChime();
      showAlarmModal = false;
      renderAnkiUI();
    },
    unsuspendCard: function (cardId) {
      const store = loadSrsStore();
      if (store.cards[cardId]) {
        store.cards[cardId].suspended = false;
        saveSrsStore(store);
      }
      buildQueue(false);
      renderAnkiUI();
      updateNavbarDueBadge();
    },
    saveCustomCard: function () {
      const jp = (document.getElementById('ankiNewJp') || {}).value?.trim();
      const reading = (document.getElementById('ankiNewRead') || {}).value?.trim();
      const arti = (document.getElementById('ankiNewArti') || {}).value?.trim();
      const note = (document.getElementById('ankiNewNote') || {}).value?.trim();
      if (!jp || !arti) {
        alert('Isi minimal Kata/Kanji Jepang dan Artinya ya bro!');
        return;
      }
      const store = loadSrsStore();
      store.customCards.unshift({
        id: 'cust_' + Date.now(),
        jp,
        reading: reading || jp,
        arti,
        note: note || ''
      });
      saveSrsStore(store);
      showAddForm = false;
      currentDeck = 'weakness';
      cramMode = false;
      buildQueue(false);
      renderAnkiUI();
      updateNavbarDueBadge();
    },
    studyExtraNew: function (extraCount) {
      const store = loadSrsStore();
      store.dailyLimitNew = Number(store.dailyLimitNew || 20) + extraCount;
      saveSrsStore(store);
      buildQueue(false);
      renderAnkiUI();
    },
    deleteCustomCard: function (cardId) {
      if (!cardId || !confirm('Hapus kartu custom ini?')) return;
      const store = loadSrsStore();
      store.customCards = (store.customCards || []).filter((c) => c.id !== cardId);
      delete store.cards[cardId];
      saveSrsStore(store);
      buildQueue(false);
      renderAnkiUI();
      updateNavbarDueBadge();
    },
    flipCard: function () {
      if (!activeCard) return;
      isFlipped = true;
      renderAnkiUI();
      if (autoPlayAudio && activeCard.ttsText) {
        speakJapanese(activeCard.ttsText);
      }
    },
    rate: function (rating) {
      rateCurrentCard(rating);
    },
    undo: function () {
      undoLastAction();
    },
    buryCurrent: function () {
      buryCurrentCard();
    },
    suspendCurrent: function () {
      suspendCurrentCard();
    },
    speakCurrent: function () {
      if (activeCard && activeCard.ttsText) {
        speakJapanese(activeCard.ttsText);
      }
    },
    exportBackup: function () {
      const store = loadSrsStore();
      const blob = new Blob([JSON.stringify(store, null, 2)], { type: 'application/json' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `anki_srs_backup_${getUserKey()}_${getTodayWibStr()}.json`;
      a.click();
      URL.revokeObjectURL(url);
    },
    importBackup: function (evt) {
      const file = evt.target && evt.target.files && evt.target.files[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = function (e) {
        try {
          const data = JSON.parse(e.target.result);
          if (!data || typeof data !== 'object' || !data.cards) {
            alert('File backup Anki tidak valid!');
            return;
          }
          saveSrsStore(data);
          buildQueue(false);
          renderAnkiUI();
          updateNavbarDueBadge();
          alert('✅ Progress Anki berhasil di-restore!');
        } catch (err) {
          alert('Gagal membaca file JSON backup!');
        }
      };
      reader.readAsText(file);
    },
    refreshBadge: updateNavbarDueBadge
  };

  window.initAnkiSrsMode = function () {
    window.AnkiSRS.init();
  };

  document.addEventListener('DOMContentLoaded', function () {
    setTimeout(updateNavbarDueBadge, 600);
    setInterval(checkWebAlarmTick, 20000);
  });
})();
