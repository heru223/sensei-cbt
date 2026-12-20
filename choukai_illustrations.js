/**
 * SENSEI 5Q - OFFICIAL NAT-TEST 5Q CHOUKAI ILLUSTRATION ENGINE
 * High-definition vector illustrations matching official Japanese listening exam booklet formats.
 */

window.getChoukaiIllustration = function(q, qIndex) {
  if (!q) return '';
  const mondai = q.mondai || '';
  const qText = q.q || '';
  const audio = q.audio || '';

  // Extract question number from audio or index
  let num = 1;
  const matchNum = String(audio).match(/cbt_c(\d+)\.mp3/);
  if (matchNum) {
    num = parseInt(matchNum[1], 10);
  } else {
    num = (qIndex % 48) + 1;
  }

  // Common SVG wrappers
  function makeSvgBox(content, title = '') {
    return `
      <div class="w-full max-w-xl mx-auto flex flex-col items-center my-2">
        ${title ? `<div class="text-xs text-sky-300 font-semibold mb-1.5 tracking-wide flex items-center gap-1.5"><span>🖼️</span> <span>${title}</span></div>` : ''}
        <div class="w-full bg-slate-950/80 p-3 rounded-2xl border border-sky-500/30 shadow-inner flex items-center justify-center">
          ${content}
        </div>
      </div>
    `;
  }

  // Four-box option layout (NAT-TEST official style: 1, 2, 3, 4)
  function make4BoxGrid(b1, b2, b3, b4) {
    return `
      <div class="grid grid-cols-2 sm:grid-cols-4 gap-2.5 w-full text-center">
        <div class="p-2.5 rounded-xl bg-slate-900/90 border border-slate-700/80 hover:border-sky-500/50 transition-all flex flex-col items-center justify-between">
          <span class="w-5 h-5 rounded-full bg-sky-500/20 text-sky-400 font-black text-xs flex items-center justify-center mb-1.5 border border-sky-500/40">1</span>
          <div class="h-16 flex items-center justify-center my-1">${b1}</div>
        </div>
        <div class="p-2.5 rounded-xl bg-slate-900/90 border border-slate-700/80 hover:border-sky-500/50 transition-all flex flex-col items-center justify-between">
          <span class="w-5 h-5 rounded-full bg-sky-500/20 text-sky-400 font-black text-xs flex items-center justify-center mb-1.5 border border-sky-500/40">2</span>
          <div class="h-16 flex items-center justify-center my-1">${b2}</div>
        </div>
        <div class="p-2.5 rounded-xl bg-slate-900/90 border border-slate-700/80 hover:border-sky-500/50 transition-all flex flex-col items-center justify-between">
          <span class="w-5 h-5 rounded-full bg-sky-500/20 text-sky-400 font-black text-xs flex items-center justify-center mb-1.5 border border-sky-500/40">3</span>
          <div class="h-16 flex items-center justify-center my-1">${b3}</div>
        </div>
        <div class="p-2.5 rounded-xl bg-slate-900/90 border border-slate-700/80 hover:border-sky-500/50 transition-all flex flex-col items-center justify-between">
          <span class="w-5 h-5 rounded-full bg-sky-500/20 text-sky-400 font-black text-xs flex items-center justify-center mb-1.5 border border-sky-500/40">4</span>
          <div class="h-16 flex items-center justify-center my-1">${b4}</div>
        </div>
      </div>
    `;
  }

  // Analog Clock Generator
  function makeAnalogClock(hours, minutes, label) {
    const minDeg = minutes * 6;
    const hrDeg = (hours % 12) * 30 + minutes * 0.5;
    return `
      <div class="flex flex-col items-center">
        <svg class="w-14 h-14" viewBox="0 0 100 100">
          <circle cx="50" cy="50" r="45" fill="#0f172a" stroke="#38bdf8" stroke-width="4"/>
          <line x1="50" y1="8" x2="50" y2="16" stroke="#94a3b8" stroke-width="3"/>
          <line x1="92" y1="50" x2="84" y2="50" stroke="#94a3b8" stroke-width="3"/>
          <line x1="50" y1="92" x2="50" y2="84" stroke="#94a3b8" stroke-width="3"/>
          <line x1="8" y1="50" x2="16" y2="50" stroke="#94a3b8" stroke-width="3"/>
          <line x1="50" y1="50" x2="50" y2="18" stroke="#38bdf8" stroke-width="3.5" stroke-linecap="round" transform="rotate(${minDeg} 50 50)"/>
          <line x1="50" y1="50" x2="50" y2="28" stroke="#f59e0b" stroke-width="4.5" stroke-linecap="round" transform="rotate(${hrDeg} 50 50)"/>
          <circle cx="50" cy="50" r="3.5" fill="#ffffff"/>
        </svg>
        <span class="text-[11px] text-slate-300 font-mono mt-1 font-bold">${label}</span>
      </div>
    `;
  }

  // Specific Visuals by Audio Number
  switch (num) {
    // 1. Closing window
    case 1:
      return makeSvgBox(make4BoxGrid(
        `<div class="flex flex-col items-center"><span class="text-3xl">🪟</span><span class="text-[10px] text-sky-300 mt-1 font-bold">まど（閉める）</span></div>`,
        `<div class="flex flex-col items-center"><span class="text-3xl">💡</span><span class="text-[10px] text-slate-400 mt-1">電気（消す）</span></div>`,
        `<div class="flex flex-col items-center"><span class="text-3xl">🚪</span><span class="text-[10px] text-slate-400 mt-1">ドア（開ける）</span></div>`,
        `<div class="flex flex-col items-center"><span class="text-3xl">📺</span><span class="text-[10px] text-slate-400 mt-1">テレビ（つける）</span></div>`
      ), '【選択肢の図】男の人はこれから何をしますか');

    // 2. Umbrella choices
    case 2:
      return makeSvgBox(make4BoxGrid(
        `<div class="flex flex-col items-center"><span class="text-3xl">🌂</span><span class="text-[10px] text-slate-200 mt-1 font-bold">黒・長い傘</span></div>`,
        `<div class="flex flex-col items-center"><span class="text-3xl">☂️</span><span class="text-[10px] text-slate-400 mt-1">白・短い折りたたみ</span></div>`,
        `<div class="flex flex-col items-center"><span class="text-3xl">🌂</span><span class="text-[10px] text-blue-400 mt-1">青い傘</span></div>`,
        `<div class="flex flex-col items-center"><span class="text-3xl">🌂</span><span class="text-[10px] text-red-400 mt-1">赤い傘</span></div>`
      ), '【選択肢の図】女の人はどのかさを買いますか');

    // 3. Clock time
    case 3:
      return makeSvgBox(make4BoxGrid(
        makeAnalogClock(8, 30, '8:30'),
        makeAnalogClock(8, 0, '8:00'),
        makeAnalogClock(9, 0, '9:00'),
        makeAnalogClock(9, 30, '9:30')
      ), '【選択肢の時計】男の人は明日何時に来ますか');

    // 4. Stationery
    case 4:
      return makeSvgBox(make4BoxGrid(
        `<div class="flex flex-col items-center"><span class="text-3xl">✏️ 🧼</span><span class="text-[10px] text-sky-300 mt-1 font-bold">鉛筆・消しゴム</span></div>`,
        `<div class="flex flex-col items-center"><span class="text-3xl">📕</span><span class="text-[10px] text-slate-400 mt-1">辞書</span></div>`,
        `<div class="flex flex-col items-center"><span class="text-3xl">📖 📓</span><span class="text-[10px] text-slate-400 mt-1">教科書・ノート</span></div>`,
        `<div class="flex flex-col items-center"><span class="text-3xl">✂️</span><span class="text-[10px] text-slate-400 mt-1">ハサミ</span></div>`
      ), '【選択肢の図】学生は明日何を持ってきますか');

    // 5. Food order
    case 5:
      return makeSvgBox(make4BoxGrid(
        `<div class="flex flex-col items-center"><span class="text-2xl">🍜🍜 🥟</span><span class="text-[10px] text-sky-300 mt-1 font-bold">ラーメン2・餃子1</span></div>`,
        `<div class="flex flex-col items-center"><span class="text-2xl">🍛🍛</span><span class="text-[10px] text-slate-400 mt-1">カレー2</span></div>`,
        `<div class="flex flex-col items-center"><span class="text-2xl">🍣🍣</span><span class="text-[10px] text-slate-400 mt-1">寿司</span></div>`,
        `<div class="flex flex-col items-center"><span class="text-2xl">🍲🍲 🍺</span><span class="text-[10px] text-slate-400 mt-1">うどん2・ビール</span></div>`
      ), '【選択肢の料理】二人は何を注文しますか');

    // 6. Platform
    case 6:
      return makeSvgBox(`
        <div class="flex flex-col items-center w-full px-2">
          <div class="text-[11px] text-slate-300 mb-2 font-bold">🚉 駅のホーム案内板（でんしゃのりば）</div>
          <div class="grid grid-cols-4 gap-2 w-full text-center">
            <div class="p-2 rounded-lg bg-slate-900 border border-slate-700"><div class="text-base font-bold text-slate-400">1番線</div><div class="text-[9px] text-slate-500">上り 東京方面</div></div>
            <div class="p-2 rounded-lg bg-slate-900 border border-slate-700"><div class="text-base font-bold text-slate-400">2番線</div><div class="text-[9px] text-slate-500">急行・快速</div></div>
            <div class="p-2 rounded-lg bg-blue-950/80 border-2 border-sky-400 animate-pulse"><div class="text-base font-bold text-sky-300">3番線 ⭐</div><div class="text-[9px] text-sky-400">各駅 新宿方面</div></div>
            <div class="p-2 rounded-lg bg-slate-900 border border-slate-700"><div class="text-base font-bold text-slate-400">4番線</div><div class="text-[9px] text-slate-500">特急 専用</div></div>
          </div>
        </div>
      `, '【ホーム案内図】男の人は何番線に行きますか');

    // 7. Boy hygiene
    case 7:
      return makeSvgBox(make4BoxGrid(
        `<div class="flex flex-col items-center"><span class="text-3xl">🚰 🧼</span><span class="text-[10px] text-sky-300 mt-1 font-bold">手を洗う</span></div>`,
        `<div class="flex flex-col items-center"><span class="text-3xl">✍️ 📝</span><span class="text-[10px] text-slate-400 mt-1">宿題をする</span></div>`,
        `<div class="flex flex-col items-center"><span class="text-3xl">🍪 🥛</span><span class="text-[10px] text-slate-400 mt-1">おやつを食べる</span></div>`,
        `<div class="flex flex-col items-center"><span class="text-3xl">📺 👀</span><span class="text-[10px] text-slate-400 mt-1">テレビを見る</span></div>`
      ), '【選択肢の図】男の子はまず何をしますか');

    // 8. Hospital time
    case 8:
      return makeSvgBox(make4BoxGrid(
        `<div class="flex flex-col items-center"><span class="text-xl font-bold text-sky-300">今日</span><span class="text-xs text-amber-300 font-mono font-bold mt-1">16:00 (午後4時)</span></div>`,
        `<div class="flex flex-col items-center"><span class="text-xl font-bold text-slate-400">今日</span><span class="text-xs text-slate-400 font-mono mt-1">10:00 (午前中)</span></div>`,
        `<div class="flex flex-col items-center"><span class="text-xl font-bold text-slate-400">明日</span><span class="text-xs text-slate-400 font-mono mt-1">09:00 (朝)</span></div>`,
        `<div class="flex flex-col items-center"><span class="text-xl font-bold text-slate-400">明日</span><span class="text-xs text-slate-400 font-mono mt-1">14:00 (午後)</span></div>`
      ), '【予約表】女の人はいつ病院へ行きますか');

    // 9. Station Map
    case 9:
      return makeSvgBox(`
        <div class="grid grid-cols-2 gap-2.5 w-full text-center">
          <div class="p-2.5 rounded-xl bg-slate-900 border-2 border-sky-400/80 flex items-center justify-center gap-2">
            <span class="text-2xl">🎫</span>
            <div class="text-left"><div class="text-xs font-bold text-sky-300">① 改札の前 (かいさつ)</div><div class="text-[10px] text-slate-400">Pintu Tiket Stasiun</div></div>
          </div>
          <div class="p-2.5 rounded-xl bg-slate-900 border border-slate-700 flex items-center justify-center gap-2">
            <span class="text-2xl">📚</span>
            <div class="text-left"><div class="text-xs font-bold text-slate-300">② 本屋の前 (ほんや)</div><div class="text-[10px] text-slate-500">Toko Buku</div></div>
          </div>
          <div class="p-2.5 rounded-xl bg-slate-900 border border-slate-700 flex items-center justify-center gap-2">
            <span class="text-2xl">☕</span>
            <div class="text-left"><div class="text-xs font-bold text-slate-300">③ 喫茶店の中 (カフェ)</div><div class="text-[10px] text-slate-500">Di dalam Kafe</div></div>
          </div>
          <div class="p-2.5 rounded-xl bg-slate-900 border border-slate-700 flex items-center justify-center gap-2">
            <span class="text-2xl">🚏</span>
            <div class="text-left"><div class="text-xs font-bold text-slate-300">④ バス停 (のりば)</div><div class="text-[10px] text-slate-500">Halte Bus</div></div>
          </div>
        </div>
      `, '【待ち合わせ場所】女の人はどこで待ちますか');

    // 10. Sakubun
    case 10:
      return makeSvgBox(make4BoxGrid(
        `<div class="flex flex-col items-center"><span class="text-3xl">📝</span><span class="text-[10px] text-sky-300 mt-1 font-bold">作文を書く</span></div>`,
        `<div class="flex flex-col items-center"><span class="text-3xl">🈴</span><span class="text-[10px] text-slate-400 mt-1">漢字を覚える</span></div>`,
        `<div class="flex flex-col items-center"><span class="text-3xl">📖</span><span class="text-[10px] text-slate-400 mt-1">本を読む</span></div>`,
        `<div class="flex flex-col items-center"><span class="text-3xl">🔍</span><span class="text-[10px] text-slate-400 mt-1">単語を調べる</span></div>`
      ), '【選択肢の図】学生は今日何をしなければなりませんか');

    // 11. Cake
    case 11:
      return makeSvgBox(make4BoxGrid(
        `<div class="flex flex-col items-center"><span class="text-3xl">🍰 🍓</span><span class="text-[10px] text-sky-300 mt-1 font-bold">いちごケーキ</span></div>`,
        `<div class="flex flex-col items-center"><span class="text-3xl">🍫</span><span class="text-[10px] text-amber-500 mt-1">チョコケーキ</span></div>`,
        `<div class="flex flex-col items-center"><span class="text-3xl">🧀</span><span class="text-[10px] text-yellow-400 mt-1">チーズケーキ</span></div>`,
        `<div class="flex flex-col items-center"><span class="text-3xl">🍌</span><span class="text-[10px] text-slate-400 mt-1">バナナケーキ</span></div>`
      ), '【ショーケースの図】二人はどのケーキを買いますか');

    // 12. Post Office
    case 12:
      return makeSvgBox(make4BoxGrid(
        `<div class="flex flex-col items-center"><span class="text-3xl">🏣</span><span class="text-[10px] text-red-400 mt-1 font-bold">郵便局 (ゆうびん)</span></div>`,
        `<div class="flex flex-col items-center"><span class="text-3xl">🏦</span><span class="text-[10px] text-slate-400 mt-1">銀行 (ぎんこう)</span></div>`,
        `<div class="flex flex-col items-center"><span class="text-3xl">🛒</span><span class="text-[10px] text-slate-400 mt-1">スーパー</span></div>`,
        `<div class="flex flex-col items-center"><span class="text-3xl">📚</span><span class="text-[10px] text-slate-400 mt-1">本屋 (ほんや)</span></div>`
      ), '【街の地図】男の人はこの後どこへ行きますか');

    // 14. Laptop
    case 14:
      return makeSvgBox(make4BoxGrid(
        `<div class="flex flex-col items-center"><span class="text-3xl">💻</span><span class="text-[10px] text-sky-300 mt-1 font-bold">パソコン</span></div>`,
        `<div class="flex flex-col items-center"><span class="text-3xl">📷</span><span class="text-[10px] text-slate-400 mt-1">カメラ</span></div>`,
        `<div class="flex flex-col items-center"><span class="text-3xl">🚲</span><span class="text-[10px] text-slate-400 mt-1">自転車</span></div>`,
        `<div class="flex flex-col items-center"><span class="text-3xl">⌚</span><span class="text-[10px] text-slate-400 mt-1">時計</span></div>`
      ), '【欲しい物】女の人は今何が一番欲しいですか');

    // 17. Sports
    case 17:
      return makeSvgBox(make4BoxGrid(
        `<div class="flex flex-col items-center"><span class="text-3xl">🏊‍♂️</span><span class="text-[10px] text-sky-300 mt-1 font-bold">水泳 (すいえい)</span></div>`,
        `<div class="flex flex-col items-center"><span class="text-3xl">🎾</span><span class="text-[10px] text-slate-400 mt-1">テニス</span></div>`,
        `<div class="flex flex-col items-center"><span class="text-3xl">⚽</span><span class="text-[10px] text-slate-400 mt-1">サッカー</span></div>`,
        `<div class="flex flex-col items-center"><span class="text-3xl">⚾</span><span class="text-[10px] text-slate-400 mt-1">野球</span></div>`
      ), '【スポーツ】男の人はどのスポーツを始めましたか');

    // 25 - 36: MONDAI 3 (Hatsuwa Hyougen - Arrow Situations)
    case 25:
      return makeSvgBox(`
        <div class="flex flex-col items-center py-2">
          <div class="flex items-center gap-4 bg-slate-900 p-4 rounded-xl border border-sky-500/40">
            <div class="text-center">
              <span class="text-4xl">📸 🧑</span>
              <div class="text-xs font-black text-amber-400 mt-1 flex items-center justify-center gap-1">
                <span>➡️</span> <span class="bg-amber-400/20 px-1.5 py-0.5 rounded text-amber-300 border border-amber-400/40">矢印の人 (観光客)</span>
              </div>
            </div>
            <div class="text-3xl text-slate-500">⇄</div>
            <div class="text-center">
              <span class="text-4xl">🚶‍♂️</span>
              <div class="text-xs text-slate-400 mt-1">通りすがりの人</div>
            </div>
          </div>
          <div class="text-xs text-sky-300 font-semibold mt-2">💡 写真を撮ってほしいです。何と言いますか。</div>
        </div>
      `, '【問題3：発話表現】矢印の人は何と言いますか');

    case 26:
      return makeSvgBox(`
        <div class="flex flex-col items-center py-2">
          <div class="flex items-center gap-4 bg-slate-900 p-4 rounded-xl border border-sky-500/40">
            <div class="text-center">
              <span class="text-4xl">🚪</span>
              <div class="text-xs text-slate-400 mt-1">先生の部屋 / 事務所</div>
            </div>
            <div class="text-3xl text-sky-400">⬅️</div>
            <div class="text-center">
              <span class="text-4xl">🧑💼</span>
              <div class="text-xs font-black text-amber-400 mt-1 flex items-center justify-center gap-1">
                <span class="bg-amber-400/20 px-1.5 py-0.5 rounded text-amber-300 border border-amber-400/40">➡️ 矢印の人</span>
              </div>
            </div>
          </div>
          <div class="text-xs text-sky-300 font-semibold mt-2">💡 部屋に入るとき、何と言いますか。</div>
        </div>
      `, '【問題3：発話表現】矢印の人は何と言いますか');

    case 27:
      return makeSvgBox(`
        <div class="flex flex-col items-center py-2">
          <div class="flex items-center gap-4 bg-slate-900 p-4 rounded-xl border border-sky-500/40">
            <div class="text-center">
              <span class="text-4xl">🧑🎁</span>
              <div class="text-xs font-black text-amber-400 mt-1 flex items-center justify-center gap-1">
                <span class="bg-amber-400/20 px-1.5 py-0.5 rounded text-amber-300 border border-amber-400/40">➡️ 矢印の人 (渡す人)</span>
              </div>
            </div>
            <div class="text-3xl text-sky-400">➡️</div>
            <div class="text-center">
              <span class="text-4xl">🧑</span>
              <div class="text-xs text-slate-400 mt-1">友達 / 同僚</div>
            </div>
          </div>
          <div class="text-xs text-sky-300 font-semibold mt-2">💡 お土産をプレゼントします。何と言いますか。</div>
        </div>
      `, '【問題3：発話表現】矢印の人は何と言いますか');

    case 28:
      return makeSvgBox(`
        <div class="flex flex-col items-center py-2">
          <div class="flex items-center gap-4 bg-slate-900 p-4 rounded-xl border border-sky-500/40">
            <div class="text-center">
              <span class="text-4xl">🍚 🥢 🧑</span>
              <div class="text-xs font-black text-amber-400 mt-1 flex items-center justify-center gap-1">
                <span class="bg-amber-400/20 px-1.5 py-0.5 rounded text-amber-300 border border-amber-400/40">➡️ 矢印の人 (食べる前)</span>
              </div>
            </div>
          </div>
          <div class="text-xs text-sky-300 font-semibold mt-2">💡 ご飯を食べる前です。何と言いますか。</div>
        </div>
      `, '【問題3：発話表現】矢印の人は何と言いますか');

    case 29:
      return makeSvgBox(`
        <div class="flex flex-col items-center py-2">
          <div class="flex items-center gap-4 bg-slate-900 p-4 rounded-xl border border-sky-500/40">
            <div class="text-center">
              <span class="text-4xl">🙏 🥣 🧑</span>
              <div class="text-xs font-black text-amber-400 mt-1 flex items-center justify-center gap-1">
                <span class="bg-amber-400/20 px-1.5 py-0.5 rounded text-amber-300 border border-amber-400/40">➡️ 矢印の人 (食べ終わった後)</span>
              </div>
            </div>
          </div>
          <div class="text-xs text-sky-300 font-semibold mt-2">💡 ご飯を食べ終わりました。何と言いますか。</div>
        </div>
      `, '【問題3：発話表現】矢印の人は何と言いますか');

    case 30:
      return makeSvgBox(`
        <div class="flex flex-col items-center py-2">
          <div class="flex items-center gap-4 bg-slate-900 p-4 rounded-xl border border-sky-500/40">
            <div class="text-center">
              <span class="text-4xl">☀️ 🎒 🧑</span>
              <div class="text-xs font-black text-amber-400 mt-1 flex items-center justify-center gap-1">
                <span class="bg-amber-400/20 px-1.5 py-0.5 rounded text-amber-300 border border-amber-400/40">➡️ 矢印の人 (学生)</span>
              </div>
            </div>
            <div class="text-3xl text-sky-400">⇄</div>
            <div class="text-center">
              <span class="text-4xl">👨‍🏫</span>
              <div class="text-xs text-slate-400 mt-1">先生 (朝8:00)</div>
            </div>
          </div>
          <div class="text-xs text-sky-300 font-semibold mt-2">💡 朝、学校で先生に会いました。何と言いますか。</div>
        </div>
      `, '【問題3：発話表現】矢印の人は何と言いますか');

    case 31:
      return makeSvgBox(`
        <div class="flex flex-col items-center py-2">
          <div class="flex items-center gap-4 bg-slate-900 p-4 rounded-xl border border-sky-500/40">
            <div class="text-center">
              <span class="text-4xl">🌙 🛌 🧑</span>
              <div class="text-xs font-black text-amber-400 mt-1 flex items-center justify-center gap-1">
                <span class="bg-amber-400/20 px-1.5 py-0.5 rounded text-amber-300 border border-amber-400/40">➡️ 矢印の人 (寝る前)</span>
              </div>
            </div>
          </div>
          <div class="text-xs text-sky-300 font-semibold mt-2">💡 夜、寝る前に家族に何と言いますか。</div>
        </div>
      `, '【問題3：発話表現】矢印の人は何と言いますか');

    case 32:
      return makeSvgBox(`
        <div class="flex flex-col items-center py-2">
          <div class="flex items-center gap-4 bg-slate-900 p-4 rounded-xl border border-sky-500/40">
            <div class="text-center">
              <span class="text-4xl">🏠 👞 🧑</span>
              <div class="text-xs font-black text-amber-400 mt-1 flex items-center justify-center gap-1">
                <span class="bg-amber-400/20 px-1.5 py-0.5 rounded text-amber-300 border border-amber-400/40">➡️ 矢印の人 (友達の家に入る)</span>
              </div>
            </div>
          </div>
          <div class="text-xs text-sky-300 font-semibold mt-2">💡 友達の家にお邪魔します。玄関で何と言いますか。</div>
        </div>
      `, '【問題3：発話表現】矢印の人は何と言いますか');

    case 33:
      return makeSvgBox(`
        <div class="flex flex-col items-center py-2">
          <div class="flex items-center gap-4 bg-slate-900 p-4 rounded-xl border border-sky-500/40">
            <div class="text-center">
              <span class="text-4xl">🚪 💼 🧑</span>
              <div class="text-xs font-black text-amber-400 mt-1 flex items-center justify-center gap-1">
                <span class="bg-amber-400/20 px-1.5 py-0.5 rounded text-amber-300 border border-amber-400/40">➡️ 矢印の人 (家を出る)</span>
              </div>
            </div>
          </div>
          <div class="text-xs text-sky-300 font-semibold mt-2">💡 朝、家を出て仕事へ行きます。何と言いますか。</div>
        </div>
      `, '【問題3：発話表現】矢印の人は何と言いますか');

    case 34:
      return makeSvgBox(`
        <div class="flex flex-col items-center py-2">
          <div class="flex items-center gap-4 bg-slate-900 p-4 rounded-xl border border-sky-500/40">
            <div class="text-center">
              <span class="text-4xl">🏠 👩</span>
              <div class="text-xs font-black text-amber-400 mt-1 flex items-center justify-center gap-1">
                <span class="bg-amber-400/20 px-1.5 py-0.5 rounded text-amber-300 border border-amber-400/40">➡️ 矢印の人 (迎える人)</span>
              </div>
            </div>
            <div class="text-3xl text-sky-400">⬅️</div>
            <div class="text-center">
              <span class="text-4xl">🧒 (ただいま)</span>
              <div class="text-xs text-slate-400 mt-1">帰ってきた子供</div>
            </div>
          </div>
          <div class="text-xs text-sky-300 font-semibold mt-2">💡 家族が家に帰ってきました。何と言いますか。</div>
        </div>
      `, '【問題3：発話表現】矢印の人は何と言いますか');

    case 35:
      return makeSvgBox(`
        <div class="flex flex-col items-center py-2">
          <div class="flex items-center gap-4 bg-slate-900 p-4 rounded-xl border border-sky-500/40">
            <div class="text-center">
              <span class="text-4xl">🏠 🎒 🧑</span>
              <div class="text-xs font-black text-amber-400 mt-1 flex items-center justify-center gap-1">
                <span class="bg-amber-400/20 px-1.5 py-0.5 rounded text-amber-300 border border-amber-400/40">➡️ 矢印の人 (帰宅した自分)</span>
              </div>
            </div>
          </div>
          <div class="text-xs text-sky-300 font-semibold mt-2">💡 自分が家に帰りました。ドアを開けて何と言いますか。</div>
        </div>
      `, '【問題3：発話表現】矢印の人は何と言いますか');

    case 36:
      return makeSvgBox(`
        <div class="flex flex-col items-center py-2">
          <div class="flex items-center gap-4 bg-slate-900 p-4 rounded-xl border border-sky-500/40">
            <div class="text-center">
              <span class="text-4xl">💼 🏢 🧑</span>
              <div class="text-xs font-black text-amber-400 mt-1 flex items-center justify-center gap-1">
                <span class="bg-amber-400/20 px-1.5 py-0.5 rounded text-amber-300 border border-amber-400/40">➡️ 矢印の人 (先に帰る人)</span>
              </div>
            </div>
            <div class="text-3xl text-sky-400">➡️</div>
            <div class="text-center">
              <span class="text-4xl">👨‍💻 👩‍💻</span>
              <div class="text-xs text-slate-400 mt-1">仕事中の同僚たち</div>
            </div>
          </div>
          <div class="text-xs text-sky-300 font-semibold mt-2">💡 先に会社を出ます。同僚に何と言いますか。</div>
        </div>
      `, '【問題3：発話表現】矢印の人は何と言いますか');

    // Default card for Mondai 4 or others
    default:
      if (mondai.includes('即時応答') || mondai.includes('問題4')) {
        return makeSvgBox(`
          <div class="flex items-center gap-3 py-2 w-full max-w-md">
            <div class="w-11 h-11 rounded-full bg-blue-600/30 border border-blue-400/50 flex items-center justify-center text-2xl shrink-0 shadow">🗣️</div>
            <div class="bg-slate-900/90 p-3 rounded-xl border border-slate-700/80 text-xs text-slate-200 w-full shadow-inner">
              <div class="text-sky-400 font-bold mb-1 flex items-center gap-1"><span>💬</span> 会話の状況 (Percakapan Cepat)</div>
              <div>Dengarkan ucapan pembicara, lalu pilih respon yang paling tepat dari pilihan A〜D.</div>
            </div>
          </div>
        `, '【問題4：即時応答】リスニング会話');
      } else {
        return makeSvgBox(`
          <div class="flex items-center justify-center gap-4 py-3">
            <span class="text-4xl">🎧 📋</span>
            <div class="text-left">
              <div class="text-xs font-bold text-sky-400">${mondai || '聴解問題'}</div>
              <div class="text-[11px] text-slate-300">音声をしっかり聞いて正しい答えを選んでください。</div>
            </div>
          </div>
        `, '【聴解問題図】');
      }
  }
};
