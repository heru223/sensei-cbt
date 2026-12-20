/**
 * SENSEI PROGRESS & WEAKNESS TRACKER
 * Mesin Pelacak Progres & Diagnosis Kelemahan Belajar Heru
 * 
 * Terintegrasi ke:
 * - Test Pemahaman Kanji (N5 & N4)
 * - Test Pemahaman Bunpou (Bab 1 - 50)
 * - Test Kosakata Minna no Nihongo (Bab 1 - 50)
 */

(function() {
  const STORAGE_KEY = 'SENSEI_PROGRESS_DATA_V1';

  const defaultData = {
    userName: 'Heru',
    lastUpdated: null,
    kanji: {
      sessionsCount: 0,
      totalQuestions: 0,
      totalCorrect: 0,
      totalWrong: 0,
      yomiCorrect: 0,
      yomiWrong: 0,
      hyoukiCorrect: 0,
      hyoukiWrong: 0,
      n5Correct: 0,
      n5Wrong: 0,
      n4Correct: 0,
      n4Wrong: 0,
      history: [],
      wrongQuestions: {} // id -> { q, count, lastWrongDate }
    },
    bunpou: {
      sessionsCount: 0,
      totalQuestions: 0,
      totalCorrect: 0,
      totalWrong: 0,
      history: [],
      babStats: {}, // bab -> { total, correct, wrong }
      wrongQuestions: {} // key -> { q, ans, exp, count, bab }
    },
    kotoba: {
      sessionsCount: 0,
      totalQuestions: 0,
      totalCorrect: 0,
      totalWrong: 0,
      history: [],
      babStats: {}, // bab -> { total, correct, wrong }
      wrongWords: {} // id/kanji -> { kanji, kana, arti, count, bab }
    }
  };

  const SenseiTracker = {
    getData: function() {
      try {
        const raw = localStorage.getItem(STORAGE_KEY);
        if (!raw) return JSON.parse(JSON.stringify(defaultData));
        const parsed = JSON.parse(raw);
        return Object.assign({}, defaultData, parsed);
      } catch (e) {
        console.error('Failed to load SenseiTracker data:', e);
        return JSON.parse(JSON.stringify(defaultData));
      }
    },

    saveData: function(data) {
      try {
        data.lastUpdated = new Date().toISOString();
        localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
      } catch (e) {
        console.error('Failed to save SenseiTracker data:', e);
      }
    },

    // ==========================================
    // 1. KANJI TRACKING & WEAKNESS
    // ==========================================
    recordKanjiSession: function(questions, userAnswers) {
      const data = this.getData();
      const k = data.kanji;
      k.sessionsCount++;

      let correctInSession = 0;
      let wrongInSession = 0;
      const wrongList = [];

      questions.forEach((q, idx) => {
        const userChoice = userAnswers[idx];
        const isCorrect = userChoice === q.ans;
        k.totalQuestions++;

        const isYomi = q.type === 'yomi';
        const isN5 = q.level === 'N5';

        if (isCorrect) {
          k.totalCorrect++;
          correctInSession++;
          if (isYomi) k.yomiCorrect++; else k.hyoukiCorrect++;
          if (isN5) k.n5Correct++; else k.n4Correct++;

          // Jika sebelumnya pernah salah tapi sekarang benar, kurangi counter
          if (k.wrongQuestions[q.id]) {
            k.wrongQuestions[q.id].resolved = true;
          }
        } else {
          k.totalWrong++;
          wrongInSession++;
          if (isYomi) k.yomiWrong++; else k.hyoukiWrong++;
          if (isN5) k.n5Wrong++; else k.n4Wrong++;

          wrongList.push(q);

          // Catat ke bank kelemahan
          if (!k.wrongQuestions[q.id]) {
            k.wrongQuestions[q.id] = {
              id: q.id,
              kanji: q.kanji,
              sentence: q.sentence,
              target: q.target,
              prompt: q.prompt,
              opts: q.opts,
              ans: q.ans,
              level: q.level,
              type: q.type,
              meaning: q.meaning,
              onyomi: q.onyomi,
              kunyomi: q.kunyomi,
              trap_info: q.trap_info,
              points: q.points,
              count: 1,
              lastWrongDate: new Date().toISOString()
            };
          } else {
            k.wrongQuestions[q.id].count++;
            k.wrongQuestions[q.id].resolved = false;
            k.wrongQuestions[q.id].lastWrongDate = new Date().toISOString();
          }
        }
      });

      const score = Math.round((correctInSession / questions.length) * 1000) / 10;
      k.history.unshift({
        date: new Date().toISOString(),
        score: score,
        total: questions.length,
        correct: correctInSession,
        wrong: wrongInSession,
        wrongIds: wrongList.map(q => q.id)
      });

      if (k.history.length > 25) k.history = k.history.slice(0, 25);
      this.saveData(data);

      return {
        score: score,
        correct: correctInSession,
        wrong: wrongInSession,
        wrongList: wrongList
      };
    },

    getKanjiAnalytics: function() {
      const data = this.getData();
      const k = data.kanji;
      const totalQ = k.totalQuestions || 0;
      const acc = totalQ > 0 ? Math.round((k.totalCorrect / totalQ) * 100) : 0;

      const yomiTotal = (k.yomiCorrect + k.yomiWrong) || 0;
      const yomiAcc = yomiTotal > 0 ? Math.round((k.yomiCorrect / yomiTotal) * 100) : 0;

      const hyoukiTotal = (k.hyoukiCorrect + k.hyoukiWrong) || 0;
      const hyoukiAcc = hyoukiTotal > 0 ? Math.round((k.hyoukiCorrect / hyoukiTotal) * 100) : 0;

      const n5Total = (k.n5Correct + k.n5Wrong) || 0;
      const n5Acc = n5Total > 0 ? Math.round((k.n5Correct / n5Total) * 100) : 0;

      const n4Total = (k.n4Correct + k.n4Wrong) || 0;
      const n4Acc = n4Total > 0 ? Math.round((k.n4Correct / n4Total) * 100) : 0;

      // Extract active unresolved weaknesses
      const activeWeakQuestions = Object.values(k.wrongQuestions || {}).filter(item => !item.resolved);
      activeWeakQuestions.sort((a, b) => b.count - a.count);

      // Formulate textual insights
      const insights = [];
      if (totalQ >= 5) {
        if (yomiAcc < hyoukiAcc - 10) {
          insights.push({
            type: 'warning',
            title: 'Kelemahan Utama: Cara Baca (Yomi)',
            desc: `Akurasi Yomi (${yomiAcc}%) lebih rendah dibanding Hyouki (${hyoukiAcc}%). Perhatikan jebakan vokal panjang (お・う), bunyi rangkap (っ), dan tenten.`
          });
        } else if (hyoukiAcc < yomiAcc - 10) {
          insights.push({
            type: 'warning',
            title: 'Kelemahan Utama: Penulisan Kanji (Hyouki)',
            desc: `Akurasi Hyouki (${hyoukiAcc}%) lebih rendah dibanding Yomi (${yomiAcc}%). Sering terkecoh bentuk kanji mirip radikal (木/本/休/体, 水/氷, 買/員).`
          });
        }

        if (n4Acc < n5Acc - 10) {
          insights.push({
            type: 'warning',
            title: 'Level N4 Perlu Penguatan Ekstra',
            desc: `Akurasi Kanji N4 baru ${n4Acc}%, sedangkan N5 sudah ${n5Acc}%. Tingkatkan drill kanji Bab 26-50.`
          });
        }

        if (activeWeakQuestions.length > 0) {
          const topKanji = activeWeakQuestions.slice(0, 3).map(w => `${w.target} (${w.count}x salah)`).join(', ');
          insights.push({
            type: 'info',
            title: 'Kanji Paling Sering Salah',
            desc: topKanji
          });
        }
      }

      return {
        sessionsCount: k.sessionsCount,
        totalQuestions: totalQ,
        totalCorrect: k.totalCorrect,
        totalWrong: k.totalWrong,
        accuracy: acc,
        yomiAcc: yomiAcc,
        hyoukiAcc: hyoukiAcc,
        n5Acc: n5Acc,
        n4Acc: n4Acc,
        activeWeakCount: activeWeakQuestions.length,
        activeWeakQuestions: activeWeakQuestions,
        insights: insights
      };
    },

    getKanjiWeaknessQuestions: function() {
      const data = this.getData();
      const k = data.kanji;
      const list = Object.values(k.wrongQuestions || {}).filter(item => !item.resolved);
      return list;
    },

    // ==========================================
    // 2. BUNPOU TRACKING & WEAKNESS
    // ==========================================
    recordBunpouSession: function(questions, userAnswers, currentBab) {
      const data = this.getData();
      const b = data.bunpou;
      b.sessionsCount++;

      let correctInSession = 0;
      let wrongInSession = 0;
      const wrongList = [];

      questions.forEach((q, idx) => {
        const userChoice = userAnswers[idx];
        const isCorrect = userChoice === q.ans;
        b.totalQuestions++;

        const babKey = String(q.bab || currentBab || '1');
        if (!b.babStats[babKey]) {
          b.babStats[babKey] = { total: 0, correct: 0, wrong: 0 };
        }
        b.babStats[babKey].total++;

        if (isCorrect) {
          b.totalCorrect++;
          correctInSession++;
          b.babStats[babKey].correct++;
          const qKey = q.q.slice(0, 30);
          if (b.wrongQuestions[qKey]) b.wrongQuestions[qKey].resolved = true;
        } else {
          b.totalWrong++;
          wrongInSession++;
          b.babStats[babKey].wrong++;
          wrongList.push(q);

          const qKey = q.q.slice(0, 30);
          if (!b.wrongQuestions[qKey]) {
            b.wrongQuestions[qKey] = {
              q: q.q,
              opts: q.opts,
              ans: q.ans,
              exp: q.exp,
              bab: babKey,
              count: 1,
              resolved: false,
              lastWrongDate: new Date().toISOString()
            };
          } else {
            b.wrongQuestions[qKey].count++;
            b.wrongQuestions[qKey].resolved = false;
            b.wrongQuestions[qKey].lastWrongDate = new Date().toISOString();
          }
        }
      });

      const score = Math.round((correctInSession / questions.length) * 1000) / 10;
      b.history.unshift({
        date: new Date().toISOString(),
        score: score,
        total: questions.length,
        correct: correctInSession,
        wrong: wrongInSession,
        bab: currentBab
      });
      if (b.history.length > 25) b.history = b.history.slice(0, 25);
      this.saveData(data);

      return {
        score: score,
        correct: correctInSession,
        wrong: wrongInSession,
        wrongList: wrongList
      };
    },

    getBunpouAnalytics: function() {
      const data = this.getData();
      const b = data.bunpou;
      const totalQ = b.totalQuestions || 0;
      const acc = totalQ > 0 ? Math.round((b.totalCorrect / totalQ) * 100) : 0;

      // Ranking bab by error rate
      const babRanks = [];
      Object.keys(b.babStats || {}).forEach(bab => {
        const stat = b.babStats[bab];
        if (stat.total >= 3) {
          const babAcc = Math.round((stat.correct / stat.total) * 100);
          babRanks.push({
            bab: bab,
            total: stat.total,
            wrong: stat.wrong,
            acc: babAcc
          });
        }
      });
      babRanks.sort((a, b) => a.acc - b.acc); // ascending accuracy

      const weakQuestions = Object.values(b.wrongQuestions || {}).filter(item => !item.resolved);
      weakQuestions.sort((a, b) => b.count - a.count);

      const insights = [];
      if (babRanks.length > 0 && babRanks[0].acc < 70) {
        insights.push({
          type: 'warning',
          title: `Bab Paling Rawan: Bab ${babRanks[0].bab}`,
          desc: `Akurasi di Bab ${babRanks[0].bab} hanya ${babRanks[0].acc}% (${babRanks[0].wrong} salah dari ${babRanks[0].total} soal). Prioritaskan review tata bahasa bab ini.`
        });
      }
      if (babRanks.length > 1 && babRanks[1].acc < 75) {
        insights.push({
          type: 'warning',
          title: `Bab Rawan Kedua: Bab ${babRanks[1].bab}`,
          desc: `Akurasi Bab ${babRanks[1].bab} berada di angka ${babRanks[1].acc}%.`
        });
      }

      return {
        sessionsCount: b.sessionsCount,
        totalQuestions: totalQ,
        totalCorrect: b.totalCorrect,
        totalWrong: b.totalWrong,
        accuracy: acc,
        babRanks: babRanks,
        weakCount: weakQuestions.length,
        weakQuestions: weakQuestions,
        insights: insights
      };
    },

    getBunpouWeaknessQuestions: function() {
      const data = this.getData();
      const b = data.bunpou;
      return Object.values(b.wrongQuestions || {}).filter(item => !item.resolved);
    },

    // ==========================================
    // 3. KOTOBA TRACKING & WEAKNESS
    // ==========================================
    recordKotobaSession: function(questions, userAnswers, currentBab, direction) {
      const data = this.getData();
      const k = data.kotoba;
      k.sessionsCount++;

      let correctInSession = 0;
      let wrongInSession = 0;
      const wrongList = [];

      questions.forEach((q, idx) => {
        const userChoice = userAnswers[idx];
        const isCorrect = userChoice === q.ans;
        k.totalQuestions++;

        const babKey = String(q.bab || currentBab || '1');
        if (!k.babStats[babKey]) {
          k.babStats[babKey] = { total: 0, correct: 0, wrong: 0 };
        }
        k.babStats[babKey].total++;

        const wordKey = q.kanji || q.kana || q.q;

        if (isCorrect) {
          k.totalCorrect++;
          correctInSession++;
          k.babStats[babKey].correct++;
          if (k.wrongWords[wordKey]) k.wrongWords[wordKey].resolved = true;
        } else {
          k.totalWrong++;
          wrongInSession++;
          k.babStats[babKey].wrong++;
          wrongList.push(q);

          if (!k.wrongWords[wordKey]) {
            k.wrongWords[wordKey] = {
              kanji: q.kanji,
              kana: q.kana,
              romaji: q.romaji,
              arti: q.arti,
              bab: babKey,
              count: 1,
              resolved: false,
              lastWrongDate: new Date().toISOString()
            };
          } else {
            k.wrongWords[wordKey].count++;
            k.wrongWords[wordKey].resolved = false;
            k.wrongWords[wordKey].lastWrongDate = new Date().toISOString();
          }
        }
      });

      const score = Math.round((correctInSession / questions.length) * 1000) / 10;
      k.history.unshift({
        date: new Date().toISOString(),
        score: score,
        total: questions.length,
        correct: correctInSession,
        wrong: wrongInSession,
        bab: currentBab,
        direction: direction
      });
      if (k.history.length > 25) k.history = k.history.slice(0, 25);
      this.saveData(data);

      return {
        score: score,
        correct: correctInSession,
        wrong: wrongInSession,
        wrongList: wrongList
      };
    },

    getKotobaAnalytics: function() {
      const data = this.getData();
      const k = data.kotoba;
      const totalQ = k.totalQuestions || 0;
      const acc = totalQ > 0 ? Math.round((k.totalCorrect / totalQ) * 100) : 0;

      const babRanks = [];
      Object.keys(k.babStats || {}).forEach(bab => {
        const stat = k.babStats[bab];
        if (stat.total >= 5) {
          const babAcc = Math.round((stat.correct / stat.total) * 100);
          babRanks.push({
            bab: bab,
            total: stat.total,
            wrong: stat.wrong,
            acc: babAcc
          });
        }
      });
      babRanks.sort((a, b) => a.acc - b.acc);

      const weakWords = Object.values(k.wrongWords || {}).filter(item => !item.resolved);
      weakWords.sort((a, b) => b.count - a.count);

      const insights = [];
      if (babRanks.length > 0 && babRanks[0].acc < 75) {
        insights.push({
          type: 'warning',
          title: `Bab Kosakata Terlemah: Bab ${babRanks[0].bab}`,
          desc: `Akurasi kosakata Bab ${babRanks[0].bab} sebesar ${babRanks[0].acc}% (${babRanks[0].wrong} salah).`
        });
      }
      if (weakWords.length > 0) {
        const wordsStr = weakWords.slice(0, 4).map(w => `${w.kanji ? w.kanji + ' (' + w.kana + ')' : w.kana} = ${w.arti}`).join(', ');
        insights.push({
          type: 'info',
          title: 'Kosakata Rawan Lupa',
          desc: wordsStr
        });
      }

      return {
        sessionsCount: k.sessionsCount,
        totalQuestions: totalQ,
        totalCorrect: k.totalCorrect,
        totalWrong: k.totalWrong,
        accuracy: acc,
        babRanks: babRanks,
        weakCount: weakWords.length,
        weakWords: weakWords,
        insights: insights
      };
    },

    getKotobaWeaknessWords: function() {
      const data = this.getData();
      const k = data.kotoba;
      return Object.values(k.wrongWords || {}).filter(item => !item.resolved);
    },

    // ==========================================
    // UI WIDGET GENERATORS (Live Embedding)
    // ==========================================

    /**
     * Widget Radar Kelemahan untuk Test Kanji
     */
    renderKanjiWidget: function() {
      const a = this.getKanjiAnalytics();
      const hasData = a.totalQuestions > 0;

      let insightsHtml = '';
      if (a.insights && a.insights.length > 0) {
        insightsHtml = a.insights.map(ins => `
          <div class="p-2.5 rounded-xl ${ins.type === 'warning' ? 'bg-rose-500/10 border border-rose-500/30 text-rose-300' : 'bg-amber-500/10 border border-amber-500/30 text-amber-300'} text-xs space-y-0.5">
            <div class="font-bold flex items-center gap-1.5">
              <span>${ins.type === 'warning' ? '⚠️' : '💡'}</span>
              <span>${ins.title}</span>
            </div>
            <div class="text-[11px] text-slate-300 leading-relaxed">${ins.desc}</div>
          </div>
        `).join('');
      } else if (!hasData) {
        insightsHtml = `
          <div class="p-3 rounded-xl bg-slate-900/60 border border-slate-800 text-xs text-slate-400 text-center">
            🚀 Belum ada riwayat pengerjaan tes kanji. Selesaikan minimal 1 sesi latihan untuk mengaktifkan Radar Kelemahan AI!
          </div>
        `;
      } else {
        insightsHtml = `
          <div class="p-2.5 rounded-xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-300 text-xs font-bold flex items-center gap-2">
            <span>💮</span> <span>Hebat! Akurasi kanji kamu sangat stabil (${a.accuracy}%). Lanjutkan latihan!</span>
          </div>
        `;
      }

      return `
        <div class="bg-gradient-to-br from-slate-900/95 via-slate-900/90 to-rose-950/20 border border-slate-800 rounded-2xl p-4 md:p-5 shadow-xl space-y-3.5">
          <div class="flex items-center justify-between gap-3 border-b border-slate-800/80 pb-2.5">
            <div class="flex items-center gap-2">
              <span class="w-2.5 h-2.5 rounded-full bg-rose-500 animate-pulse"></span>
              <span class="text-xs font-extrabold uppercase tracking-wider text-rose-300">RADAR KELEMAHAN KANJI HERU</span>
            </div>
            <div class="flex items-center gap-2">
              ${a.activeWeakCount > 0 ? `
                <button onclick="window.drillWeaknessMode('kanji')" class="px-2.5 py-1 rounded-lg bg-rose-600 hover:bg-rose-500 text-white font-extrabold text-[11px] shadow-sm transition-all flex items-center gap-1 active:scale-95" title="Mulai latihan khusus soal yang pernah salah">
                  <span>🔥 Drill ${a.activeWeakCount} Kelemahan</span>
                </button>
              ` : ''}
              <button onclick="window.SenseiTracker.openProgressModal()" class="px-2.5 py-1 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 font-bold text-[11px] border border-slate-700 transition-all flex items-center gap-1">
                <span>📊 Detail</span>
              </button>
            </div>
          </div>

          <!-- Quick Metrics Bar -->
          <div class="grid grid-cols-2 sm:grid-cols-4 gap-2.5 text-center">
            <div class="p-2 rounded-xl bg-slate-950/60 border border-slate-800/80">
              <div class="text-[10px] text-slate-400 font-bold">AKURASI TOTAL</div>
              <div class="text-lg font-black ${a.accuracy >= 70 ? 'text-emerald-400' : 'text-rose-400'}">${a.accuracy}%</div>
              <div class="text-[10px] text-slate-500">${a.totalCorrect}/${a.totalQuestions} Soal</div>
            </div>
            <div class="p-2 rounded-xl bg-slate-950/60 border border-slate-800/80">
              <div class="text-[10px] text-slate-400 font-bold">CARA BACA (YOMI)</div>
              <div class="text-lg font-black text-amber-300">${a.yomiAcc}%</div>
              <div class="text-[10px] text-slate-500">Bunyi & Pelafalan</div>
            </div>
            <div class="p-2 rounded-xl bg-slate-950/60 border border-slate-800/80">
              <div class="text-[10px] text-slate-400 font-bold">PENULISAN (HYOUKI)</div>
              <div class="text-lg font-black text-purple-300">${a.hyoukiAcc}%</div>
              <div class="text-[10px] text-slate-500">Kanji Bentuk Mirip</div>
            </div>
            <div class="p-2 rounded-xl bg-slate-950/60 border border-slate-800/80">
              <div class="text-[10px] text-slate-400 font-bold">SOAL TERSIMPAN LEMAH</div>
              <div class="text-lg font-black text-rose-400">${a.activeWeakCount}</div>
              <div class="text-[10px] text-slate-500">Butuh Remedial</div>
            </div>
          </div>

          <!-- Dynamic AI Weakness Insights -->
          <div class="space-y-1.5">
            ${insightsHtml}
          </div>
        </div>
      `;
    },

    /**
     * Widget Radar Kelemahan untuk Test Bunpou
     */
    renderBunpouWidget: function() {
      const a = this.getBunpouAnalytics();
      const hasData = a.totalQuestions > 0;

      let insightsHtml = '';
      if (a.insights && a.insights.length > 0) {
        insightsHtml = a.insights.map(ins => `
          <div class="p-2.5 rounded-xl ${ins.type === 'warning' ? 'bg-amber-500/10 border border-amber-500/30 text-amber-300' : 'bg-slate-800 text-slate-300'} text-xs space-y-0.5">
            <div class="font-bold flex items-center gap-1.5">
              <span>⚠️</span>
              <span>${ins.title}</span>
            </div>
            <div class="text-[11px] text-slate-300 leading-relaxed">${ins.desc}</div>
          </div>
        `).join('');
      } else if (!hasData) {
        insightsHtml = `
          <div class="p-3 rounded-xl bg-slate-900/60 border border-slate-800 text-xs text-slate-400 text-center">
            🚀 Belum ada riwayat pengerjaan tes bunpou. Kerjakan latihan bab untuk memetakan tata bahasa yang paling rawan salah!
          </div>
        `;
      } else {
        insightsHtml = `
          <div class="p-2.5 rounded-xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-300 text-xs font-bold flex items-center gap-2">
            <span>💮</span> <span>Pemahaman tata bahasa kamu sangat solid (Akurasi: ${a.accuracy}%).</span>
          </div>
        `;
      }

      return `
        <div class="bg-gradient-to-br from-slate-900/95 via-slate-900/90 to-amber-950/20 border border-slate-800 rounded-2xl p-4 md:p-5 shadow-xl space-y-3.5">
          <div class="flex items-center justify-between gap-3 border-b border-slate-800/80 pb-2.5">
            <div class="flex items-center gap-2">
              <span class="w-2.5 h-2.5 rounded-full bg-amber-500 animate-pulse"></span>
              <span class="text-xs font-extrabold uppercase tracking-wider text-amber-300">RADAR KELEMAHAN TATA BAHASA & DIALOG</span>
            </div>
            <div class="flex items-center gap-2">
              ${a.weakCount > 0 ? `
                <button onclick="window.drillWeaknessMode('bunpou')" class="px-2.5 py-1 rounded-lg bg-amber-600 hover:bg-amber-500 text-slate-950 font-black text-[11px] shadow-sm transition-all flex items-center gap-1 active:scale-95">
                  <span>🔥 Drill ${a.weakCount} Soal Salah</span>
                </button>
              ` : ''}
              <button onclick="window.SenseiTracker.openProgressModal()" class="px-2.5 py-1 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 font-bold text-[11px] border border-slate-700 transition-all flex items-center gap-1">
                <span>📊 Detail</span>
              </button>
            </div>
          </div>

          <!-- Quick Metrics Bar -->
          <div class="grid grid-cols-2 sm:grid-cols-4 gap-2.5 text-center">
            <div class="p-2 rounded-xl bg-slate-950/60 border border-slate-800/80">
              <div class="text-[10px] text-slate-400 font-bold">AKURASI BUNPOU</div>
              <div class="text-lg font-black ${a.accuracy >= 70 ? 'text-emerald-400' : 'text-amber-400'}">${a.accuracy}%</div>
              <div class="text-[10px] text-slate-500">${a.totalCorrect}/${a.totalQuestions} Soal</div>
            </div>
            <div class="p-2 rounded-xl bg-slate-950/60 border border-slate-800/80">
              <div class="text-[10px] text-slate-400 font-bold">TOTAL SESI LATIHAN</div>
              <div class="text-lg font-black text-sky-400">${a.sessionsCount}x</div>
              <div class="text-[10px] text-slate-500">Ujian Diselesaikan</div>
            </div>
            <div class="p-2 rounded-xl bg-slate-950/60 border border-slate-800/80">
              <div class="text-[10px] text-slate-400 font-bold">BAB TERLEMAH</div>
              <div class="text-lg font-black text-rose-400">${a.babRanks.length > 0 ? 'Bab ' + a.babRanks[0].bab : '-'}</div>
              <div class="text-[10px] text-slate-500">${a.babRanks.length > 0 ? a.babRanks[0].acc + '% Akurasi' : 'Belum Ada'}</div>
            </div>
            <div class="p-2 rounded-xl bg-slate-950/60 border border-slate-800/80">
              <div class="text-[10px] text-slate-400 font-bold">SOAL TERSIMPAN LEMAH</div>
              <div class="text-lg font-black text-amber-400">${a.weakCount}</div>
              <div class="text-[10px] text-slate-500">Perlu Latihan Ulang</div>
            </div>
          </div>

          <!-- Dynamic AI Weakness Insights -->
          <div class="space-y-1.5">
            ${insightsHtml}
          </div>
        </div>
      `;
    },

    /**
     * Widget Radar Kelemahan untuk Test Kotoba
     */
    renderKotobaWidget: function() {
      const a = this.getKotobaAnalytics();
      const hasData = a.totalQuestions > 0;

      let insightsHtml = '';
      if (a.insights && a.insights.length > 0) {
        insightsHtml = a.insights.map(ins => `
          <div class="p-2.5 rounded-xl ${ins.type === 'warning' ? 'bg-purple-500/10 border border-purple-500/30 text-purple-300' : 'bg-slate-800 text-slate-300'} text-xs space-y-0.5">
            <div class="font-bold flex items-center gap-1.5">
              <span>⚠️</span>
              <span>${ins.title}</span>
            </div>
            <div class="text-[11px] text-slate-300 leading-relaxed">${ins.desc}</div>
          </div>
        `).join('');
      } else if (!hasData) {
        insightsHtml = `
          <div class="p-3 rounded-xl bg-slate-900/60 border border-slate-800 text-xs text-slate-400 text-center">
            🚀 Belum ada riwayat pengerjaan tes kosakata. Selesaikan latihan Bab 1-50 untuk mendeteksi kosakata yang paling mudah lupa!
          </div>
        `;
      } else {
        insightsHtml = `
          <div class="p-2.5 rounded-xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-300 text-xs font-bold flex items-center gap-2">
            <span>💮</span> <span>Daya ingat kosakata kamu sangat kuat (Akurasi: ${a.accuracy}%).</span>
          </div>
        `;
      }

      return `
        <div class="bg-gradient-to-br from-slate-900/95 via-slate-900/90 to-purple-950/20 border border-slate-800 rounded-2xl p-4 md:p-5 shadow-xl space-y-3.5">
          <div class="flex items-center justify-between gap-3 border-b border-slate-800/80 pb-2.5">
            <div class="flex items-center gap-2">
              <span class="w-2.5 h-2.5 rounded-full bg-purple-500 animate-pulse"></span>
              <span class="text-xs font-extrabold uppercase tracking-wider text-purple-300">RADAR KOSAKATA & MEMORY RETENTION</span>
            </div>
            <div class="flex items-center gap-2">
              ${a.weakCount > 0 ? `
                <button onclick="window.drillWeaknessMode('kotoba')" class="px-2.5 py-1 rounded-lg bg-purple-600 hover:bg-purple-500 text-white font-black text-[11px] shadow-sm transition-all flex items-center gap-1 active:scale-95">
                  <span>🔥 Drill ${a.weakCount} Kata Lupa</span>
                </button>
              ` : ''}
              <button onclick="window.SenseiTracker.openProgressModal()" class="px-2.5 py-1 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 font-bold text-[11px] border border-slate-700 transition-all flex items-center gap-1">
                <span>📊 Detail</span>
              </button>
            </div>
          </div>

          <!-- Quick Metrics Bar -->
          <div class="grid grid-cols-2 sm:grid-cols-4 gap-2.5 text-center">
            <div class="p-2 rounded-xl bg-slate-950/60 border border-slate-800/80">
              <div class="text-[10px] text-slate-400 font-bold">AKURASI KOSAKATA</div>
              <div class="text-lg font-black ${a.accuracy >= 70 ? 'text-emerald-400' : 'text-purple-400'}">${a.accuracy}%</div>
              <div class="text-[10px] text-slate-500">${a.totalCorrect}/${a.totalQuestions} Kata</div>
            </div>
            <div class="p-2 rounded-xl bg-slate-950/60 border border-slate-800/80">
              <div class="text-[10px] text-slate-400 font-bold">TOTAL SESI KOTOBA</div>
              <div class="text-lg font-black text-sky-400">${a.sessionsCount}x</div>
              <div class="text-[10px] text-slate-500">Bab Teruji</div>
            </div>
            <div class="p-2 rounded-xl bg-slate-950/60 border border-slate-800/80">
              <div class="text-[10px] text-slate-400 font-bold">BAB KOTOBA TERLEMAH</div>
              <div class="text-lg font-black text-rose-400">${a.babRanks.length > 0 ? 'Bab ' + a.babRanks[0].bab : '-'}</div>
              <div class="text-[10px] text-slate-500">${a.babRanks.length > 0 ? a.babRanks[0].acc + '% Akurasi' : 'Belum Ada'}</div>
            </div>
            <div class="p-2 rounded-xl bg-slate-950/60 border border-slate-800/80">
              <div class="text-[10px] text-slate-400 font-bold">KATA RAWAN LUPA</div>
              <div class="text-lg font-black text-purple-400">${a.weakCount}</div>
              <div class="text-[10px] text-slate-500">Perlu Recall Aktif</div>
            </div>
          </div>

          <!-- Dynamic AI Weakness Insights -->
          <div class="space-y-1.5">
            ${insightsHtml}
          </div>
        </div>
      `;
    },

    /**
     * Session Diagnosis Card pasca-submit
     */
    renderSessionDiagnosis: function(mode, result) {
      if (!result || result.wrong === 0) {
        return `
          <div class="mt-3 p-3.5 rounded-xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-300 text-xs flex items-center justify-between gap-3">
            <div class="flex items-center gap-2">
              <span class="text-lg">💮</span>
              <div>
                <b>Diagnosis Sesi Sempurna (100% Benar)!</b>
                <div class="text-[11px] text-emerald-400/80">Tidak ada kelemahan terdeteksi di sesi ini. Akurasi kamu tercatat maksimal di profil belajar!</div>
              </div>
            </div>
          </div>
        `;
      }

      let bullets = '';
      if (mode === 'kanji') {
        const yomiWrongs = result.wrongList.filter(q => q.type === 'yomi');
        const hyoukiWrongs = result.wrongList.filter(q => q.type === 'hyouki');
        bullets += `<li>Salah di format Cara Baca (Yomi): <b>${yomiWrongs.length} Soal</b></li>`;
        bullets += `<li>Salah di format Penulisan Kanji (Hyouki): <b>${hyoukiWrongs.length} Soal</b></li>`;
      } else if (mode === 'bunpou') {
        bullets += `<li>Salah dalam menganalisis partikel atau bentuk konjugasi kata kerja: <b>${result.wrong} Soal</b></li>`;
      } else {
        bullets += `<li>Kosakata yang belum teringat tepat waktu: <b>${result.wrong} Kosakata</b></li>`;
      }

      return `
        <div class="mt-3 p-4 rounded-xl bg-gradient-to-r from-rose-950/50 via-slate-900 to-slate-900 border border-rose-500/40 text-xs space-y-2">
          <div class="flex items-center justify-between gap-2 border-b border-slate-800 pb-2">
            <div class="flex items-center gap-2 font-bold text-rose-300">
              <span>🩺</span>
              <span>DIAGNOSIS AI KELEMAHAN SESI INI (${result.wrong} Kesalahan)</span>
            </div>
            <span class="text-[10px] bg-rose-500/20 text-rose-300 px-2 py-0.5 rounded font-bold border border-rose-500/30">Auto-Saved to Radar</span>
          </div>
          <ul class="list-disc list-inside space-y-1 text-slate-300 text-[11px]">
            ${bullets}
          </ul>
          <div class="text-[11px] text-amber-300/90 pt-1 flex items-center justify-between gap-2">
            <span>💡 <i>${result.wrong} soal di atas otomatis disimpan ke Radar Kelemahan kamu untuk remedial selanjutnya.</i></span>
          </div>
        </div>
      `;
    },

    // ==========================================
    // ALL-IN-ONE MODAL DASHBOARD
    // ==========================================
    openProgressModal: function() {
      let modal = document.getElementById('senseiProgressModal');
      if (!modal) {
        modal = document.createElement('div');
        modal.id = 'senseiProgressModal';
        modal.className = 'fixed inset-0 z-[9999] flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md';
        document.body.appendChild(modal);
      }

      const kanjiA = this.getKanjiAnalytics();
      const bunpouA = this.getBunpouAnalytics();
      const kotobaA = this.getKotobaAnalytics();

      const overallQ = kanjiA.totalQuestions + bunpouA.totalQuestions + kotobaA.totalQuestions;
      const overallCorrect = kanjiA.totalCorrect + bunpouA.totalCorrect + kotobaA.totalCorrect;
      const overallAcc = overallQ > 0 ? Math.round((overallCorrect / overallQ) * 100) : 0;

      modal.innerHTML = `
        <div class="bg-slate-900 border border-slate-700/80 rounded-3xl max-w-2xl w-full p-6 shadow-2xl space-y-5 max-h-[90vh] overflow-y-auto">
          <div class="flex items-center justify-between border-b border-slate-800 pb-4">
            <div class="flex items-center gap-3">
              <div class="w-10 h-10 rounded-full bg-rose-500/20 border border-rose-500/40 flex items-center justify-center text-rose-300 font-black text-lg">
                H
              </div>
              <div>
                <div class="text-xs text-slate-400 font-bold">DASHBOARD ANALISIS BELAJAR HERU</div>
                <div class="text-lg font-black text-white">Radar Penguasaan & Kelemahan NAT-TEST</div>
              </div>
            </div>
            <button onclick="window.SenseiTracker.closeProgressModal()" class="w-8 h-8 rounded-full bg-slate-800 hover:bg-slate-700 text-slate-400 hover:text-white flex items-center justify-center font-bold text-sm transition-all">
              ✕
            </button>
          </div>

          <!-- Overview Card -->
          <div class="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <div class="p-3.5 rounded-2xl bg-slate-950/70 border border-slate-800 text-center">
              <div class="text-xs text-slate-400 font-bold">TOTAL SOAL TERUJI</div>
              <div class="text-2xl font-black text-sky-400 mt-1">${overallQ} Soal</div>
              <div class="text-[10px] text-slate-500">${kanjiA.totalQuestions} Kanji • ${bunpouA.totalQuestions} Bunpou • ${kotobaA.totalQuestions} Kotoba</div>
            </div>
            <div class="p-3.5 rounded-2xl bg-slate-950/70 border border-slate-800 text-center">
              <div class="text-xs text-slate-400 font-bold">AKURASI KESELURUHAN</div>
              <div class="text-2xl font-black ${overallAcc >= 70 ? 'text-emerald-400' : 'text-amber-400'} mt-1">${overallAcc}%</div>
              <div class="text-[10px] text-slate-500">${overallCorrect} Benar / ${overallQ} Total</div>
            </div>
            <div class="p-3.5 rounded-2xl bg-slate-950/70 border border-slate-800 text-center">
              <div class="text-xs text-slate-400 font-bold">TARGET NAT-TEST 5Q</div>
              <div class="text-2xl font-black text-rose-400 mt-1">13 Des 2026</div>
              <div class="text-[10px] text-emerald-400 font-bold">Lulus Ambang 60%</div>
            </div>
          </div>

          <!-- Section 1: Kanji Breakdown -->
          <div class="p-4 rounded-2xl bg-slate-950/50 border border-rose-500/30 space-y-3">
            <div class="flex items-center justify-between">
              <div class="font-bold text-rose-300 text-sm flex items-center gap-2">
                <span>🈴</span> <span>ANALISIS KANJI (N5 & N4)</span>
              </div>
              <span class="text-xs text-slate-400">Akurasi: <b class="text-white">${kanjiA.accuracy}%</b></span>
            </div>
            <div class="grid grid-cols-2 sm:grid-cols-4 gap-2 text-xs">
              <div class="bg-slate-900 p-2.5 rounded-xl border border-slate-800">
                <div class="text-slate-400 text-[10px]">Cara Baca (Yomi)</div>
                <div class="font-bold text-amber-300 text-sm">${kanjiA.yomiAcc}%</div>
              </div>
              <div class="bg-slate-900 p-2.5 rounded-xl border border-slate-800">
                <div class="text-slate-400 text-[10px]">Penulisan (Hyouki)</div>
                <div class="font-bold text-purple-300 text-sm">${kanjiA.hyoukiAcc}%</div>
              </div>
              <div class="bg-slate-900 p-2.5 rounded-xl border border-slate-800">
                <div class="text-slate-400 text-[10px]">Level N5 (5Q)</div>
                <div class="font-bold text-emerald-300 text-sm">${kanjiA.n5Acc}%</div>
              </div>
              <div class="bg-slate-900 p-2.5 rounded-xl border border-slate-800">
                <div class="text-slate-400 text-[10px]">Level N4 (4Q)</div>
                <div class="font-bold text-sky-300 text-sm">${kanjiA.n4Acc}%</div>
              </div>
            </div>
            ${kanjiA.activeWeakCount > 0 ? `
              <div class="flex items-center justify-between pt-1">
                <span class="text-xs text-slate-400">Ada <b class="text-rose-400">${kanjiA.activeWeakCount}</b> soal kanji yang pernah gagal dijawab.</span>
                <button onclick="window.SenseiTracker.closeProgressModal(); switchExamMode('kanji_quiz'); window.drillWeaknessMode('kanji');" class="px-3 py-1.5 rounded-xl bg-rose-600 hover:bg-rose-500 text-white font-bold text-xs shadow">
                  🔥 Latih Kelemahan Kanji
                </button>
              </div>
            ` : ''}
          </div>

          <!-- Section 2: Bunpou Breakdown -->
          <div class="p-4 rounded-2xl bg-slate-950/50 border border-amber-500/30 space-y-3">
            <div class="flex items-center justify-between">
              <div class="font-bold text-amber-300 text-sm flex items-center gap-2">
                <span>🎯</span> <span>ANALISIS TATA BAHASA & DIALOG (BAB 1 - 50)</span>
              </div>
              <span class="text-xs text-slate-400">Akurasi: <b class="text-white">${bunpouA.accuracy}%</b></span>
            </div>
            <div class="text-xs text-slate-300">
              Total Latihan: <b>${bunpouA.sessionsCount} Sesi</b> (${bunpouA.totalQuestions} Soal Dikerjakan).
              ${bunpouA.babRanks.length > 0 ? `Bab paling butuh review: <b class="text-rose-400">Bab ${bunpouA.babRanks[0].bab} (${bunpouA.babRanks[0].acc}%)</b>.` : ''}
            </div>
            ${bunpouA.weakCount > 0 ? `
              <div class="flex items-center justify-between pt-1">
                <span class="text-xs text-slate-400">Tersimpan <b class="text-amber-400">${bunpouA.weakCount}</b> soal bunpou yang perlu diulang.</span>
                <button onclick="window.SenseiTracker.closeProgressModal(); switchExamMode('pemahaman'); window.drillWeaknessMode('bunpou');" class="px-3 py-1.5 rounded-xl bg-amber-600 hover:bg-amber-500 text-slate-950 font-black text-xs shadow">
                  🔥 Latih Kelemahan Bunpou
                </button>
              </div>
            ` : ''}
          </div>

          <!-- Section 3: Kotoba Breakdown -->
          <div class="p-4 rounded-2xl bg-slate-950/50 border border-purple-500/30 space-y-3">
            <div class="flex items-center justify-between">
              <div class="font-bold text-purple-300 text-sm flex items-center gap-2">
                <span>📋</span> <span>ANALISIS KOSAKATA (1,166 KATA MINNA)</span>
              </div>
              <span class="text-xs text-slate-400">Akurasi: <b class="text-white">${kotobaA.accuracy}%</b></span>
            </div>
            <div class="text-xs text-slate-300">
              Total Sesi: <b>${kotobaA.sessionsCount} Bab</b> (${kotobaA.totalQuestions} Kosakata Teruji).
              ${kotobaA.weakCount > 0 ? `Kosakata rawan lupa: <b class="text-purple-300">${kotobaA.weakCount} Kata</b>.` : 'Semua kosakata yang diuji masih segar di ingatan.'}
            </div>
            ${kotobaA.weakCount > 0 ? `
              <div class="flex items-center justify-between pt-1">
                <span class="text-xs text-slate-400">Latih kembali kata-kata yang pernah salah jawab.</span>
                <button onclick="window.SenseiTracker.closeProgressModal(); switchExamMode('kotoba'); window.drillWeaknessMode('kotoba');" class="px-3 py-1.5 rounded-xl bg-purple-600 hover:bg-purple-500 text-white font-bold text-xs shadow">
                  🔥 Latih Kosakata Rawan
                </button>
              </div>
            ` : ''}
          </div>

          <!-- Modal Footer -->
          <div class="flex items-center justify-between pt-2 border-t border-slate-800">
            <button onclick="window.SenseiTracker.resetProgress()" class="text-xs text-slate-500 hover:text-red-400 transition-all font-semibold">
              🗑️ Reset Riwayat Belajar
            </button>
            <button onclick="window.SenseiTracker.closeProgressModal()" class="px-5 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-white text-xs font-bold transition-all">
              Tutup Dashboard
            </button>
          </div>
        </div>
      `;
      modal.classList.remove('hidden');
    },

    closeProgressModal: function() {
      const modal = document.getElementById('senseiProgressModal');
      if (modal) modal.classList.add('hidden');
    },

    resetProgress: function() {
      const confirmReset = confirm('Apakah kamu yakin ingin mereset seluruh riwayat analisis & kelemahan belajar?');
      if (!confirmReset) return;
      localStorage.removeItem(STORAGE_KEY);
      alert('Riwayat analisis berhasil direset!');
      this.closeProgressModal();
      location.reload();
    }
  };

  window.SenseiTracker = SenseiTracker;

  /**
   * Global Smart Weakness Drill Handler
   */
  window.drillWeaknessMode = function(mode) {
    if (mode === 'kanji') {
      const weakList = SenseiTracker.getKanjiWeaknessQuestions();
      if (!weakList || weakList.length === 0) {
        alert('Belum ada soal kanji yang tercatat salah! Lu sudah menguasai semua kanji yang pernah diuji 💮');
        return;
      }
      window.kanjiFormConfig.onlyWrongMode = true;
      window.kanjiFormWrongQuestions = weakList;
      window.acakSoalKanjiForm();
      const cont = document.getElementById('googleFormKanjiContainer');
      if (cont) cont.scrollIntoView({ behavior: 'smooth', block: 'start' });
    } else if (mode === 'bunpou') {
      const weakList = SenseiTracker.getBunpouWeaknessQuestions();
      if (!weakList || weakList.length === 0) {
        alert('Belum ada soal bunpou yang tercatat salah! 💮');
        return;
      }
      window.pemahamanConfig.onlyWrongMode = true;
      window.pemahamanWrongQuestions = weakList;
      window.acakSoalPemahaman();
      const cont = document.getElementById('googleFormPemahamanContainer');
      if (cont) cont.scrollIntoView({ behavior: 'smooth', block: 'start' });
    } else if (mode === 'kotoba') {
      const weakList = SenseiTracker.getKotobaWeaknessWords();
      if (!weakList || weakList.length === 0) {
        alert('Belum ada kosakata yang tercatat salah! 💮');
        return;
      }
      window.initGoogleFormKotoba({ onlyWrongMode: true });
      const cont = document.getElementById('googleFormKotobaContainer');
      if (cont) cont.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };
})();
