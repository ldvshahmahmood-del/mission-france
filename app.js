/* Mission France — app logic (vanilla JS, no storage, no network) */
(() => {
  const $ = (s, r = document) => r.querySelector(s);
  const app = $('#app');
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const shuffle = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.random() * (i + 1) | 0; [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const POINTS = 10, SOLO_N = 10, DUEL_N = 8, IDLE_MS = 150000;
  const COLORS = ['#D63A2F', '#15294B'];
  let G = null;          // current game
  let P = null;          // passport view state
  let screen = 'home';

  /* ---------- Speech ---------- */
  const TTS = {
    voice: null, on: true,
    supported: 'speechSynthesis' in window && 'SpeechSynthesisUtterance' in window,
    load() { if (!this.supported) return; const vs = speechSynthesis.getVoices(); this.voice = vs.find(v => /^fr[-_]FR$/i.test(v.lang)) || vs.find(v => /^fr/i.test(v.lang)) || null; },
    say(text, rate = .9, btn) {
      if (!this.supported) { toast('Audio is not supported in this browser'); return; }
      try {
        speechSynthesis.cancel(); if (speechSynthesis.paused) speechSynthesis.resume();
        const u = new SpeechSynthesisUtterance(text);
        u.lang = 'fr-FR'; u.rate = rate; u.pitch = 1; if (this.voice) u.voice = this.voice;
        if (btn) { btn.classList.add('speaking'); const off = () => btn.classList.remove('speaking'); u.onend = off; u.onerror = off; setTimeout(off, 9000); }
        speechSynthesis.speak(u);
      } catch (e) { toast('Audio could not start'); }
    }
  };
  if (TTS.supported) { TTS.load(); speechSynthesis.addEventListener ? speechSynthesis.addEventListener('voiceschanged', () => TTS.load()) : (speechSynthesis.onvoiceschanged = () => TTS.load()); }
  const spk = (text, cls = '', rate = .9, label = 'Listen') =>
    `<button type="button" class="spk ${cls}" data-say="${esc(text)}" data-rate="${rate}" aria-label="${label}: ${esc(text)}">${rate < .8 ?
      '<svg viewBox="0 0 24 24" width="28" height="28"><ellipse cx="11" cy="14" rx="8" ry="5.5" fill="currentColor"/><circle cx="20" cy="12" r="2.8" fill="currentColor"/><path d="M6 19v2M15 19v2" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/></svg>' :
      '<svg viewBox="0 0 24 24" width="30" height="30"><path d="M3 9.5v5h4l5 4v-13l-5 4z" fill="currentColor"/><g fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><path d="M15.5 9a4 4 0 0 1 0 6"/><path d="M18.5 6.5a8 8 0 0 1 0 11"/></g></svg>'}</button>`;

  let toastT; function toast(m) { const t = $('#toast'); t.textContent = m; t.classList.add('show'); clearTimeout(toastT); toastT = setTimeout(() => t.classList.remove('show'), 2200); }

  /* ---------- Helpers ---------- */
  function pickQuestions(n) {
    const per = n === SOLO_N ? [4, 3, 3] : [3, 3, 2], out = [];
    for (let c = 0; c < 3; c++) out.push(...shuffle(QUESTIONS.map((q, i) => i).filter(i => QUESTIONS[i].c === c)).slice(0, per[c]));
    return shuffle(out).map(idx => { const q = QUESTIONS[idx]; return { q, opts: shuffle([0, 1, 2]).map(k => ({ t: q.a[k], ok: k === 0 })) }; });
  }
  const cap = s => s.charAt(0).toUpperCase() + s.slice(1);
  const clean = (s, d) => cap((s || '').replace(/\s+/g, ' ').trim().slice(0, 14)) || d;
  const titleFor = (c, n) => { const r = c / n; let t = TITLES[0]; for (const x of TITLES) if (r >= x.min) t = x; return t; };
  const go = (name, html, cls = '') => { screen = name; app.innerHTML = `<section class="screen ${name} ${cls}">${html}</section>`; app.scrollTop = 0; window.scrollTo(0, 0); document.body.dataset.screen = name; const f = $('[autofocus]', app); if (f && name === 'setup') f.focus({ preventScroll: true }); };

  /* ---------- Screens ---------- */
  function home() {
    G = null; P = null; speechSynthesis && TTS.supported && speechSynthesis.cancel();
    go('home', `
      <div class="hero">${heroSVG()}
        <div class="titleblock">
          <h1>Mission <span>France</span></h1>
          <p class="tag">Bonjour&nbsp;! Take a two-minute trip to France.</p>
        </div>
      </div>
      <div class="tickets">
        <div class="tw"><button class="ticket t-solo" data-act="setup" data-mode="solo">
          <span class="stub"><svg viewBox="0 0 40 40" width="44" height="44"><circle cx="20" cy="13" r="8" fill="currentColor"/><path d="M5 38q0-16 15-16t15 16z" fill="currentColor"/></svg></span>
          <span class="tx"><b>Play solo</b><em>Aller simple · ${SOLO_N} missions</em></span></button></div>
        <div class="tw"><button class="ticket t-duel" data-act="setup" data-mode="duel">
          <span class="stub"><svg viewBox="0 0 48 40" width="52" height="44"><circle cx="14" cy="13" r="7" fill="currentColor"/><path d="M1 38q0-14 13-14t13 14z" fill="currentColor"/><circle cx="35" cy="13" r="7" fill="currentColor" opacity=".7"/><path d="M22 38q0-14 13-14t13 14z" fill="currentColor" opacity=".7"/></svg></span>
          <span class="tx"><b>Duel</b><em>Face à face · ${DUEL_N} rounds</em></span></button></div>
      </div>`);
  }

  function setup(mode) {
    const duel = mode === 'duel';
    go('setup', `
      <form class="setupcard" data-mode="${mode}" autocomplete="off">
        <h2>${duel ? 'Two travellers, one winner' : 'Who is travelling today?'}</h2>
        <p class="sub">${duel ? 'Enter both first names. You answer the same questions and take turns.' : 'Type your first name for your passport.'}</p>
        <label class="field p0"><span>${duel ? 'Player 1' : 'First name'}</span><input id="n0" maxlength="14" placeholder="${duel ? 'Player 1' : 'Your first name'}" autocapitalize="words" enterkeyhint="${duel ? 'next' : 'go'}" autofocus></label>
        ${duel ? `<label class="field p1"><span>Player 2</span><input id="n1" maxlength="14" placeholder="Player 2" autocapitalize="words" enterkeyhint="go"></label>` : ''}
        <button class="btn big" type="submit">${duel ? 'Start the duel' : 'Start the trip'}</button>
      </form>`);
  }

  function startGame(mode, names) {
    G = { mode, players: names.map(n => ({ name: n, score: 0, right: [] })), qs: pickQuestions(mode === 'solo' ? SOLO_N : DUEL_N), i: 0, phase: 'ask', turn: 0, picks: [], res: [], lock: 0 };
    drawQ(true);
  }

  function drawQ(enter, passed) {
    const Q = G.qs[G.i], q = Q.q, duel = G.mode === 'duel', ask = G.phase === 'ask', cat = CATS[q.c];
    if (ask && !G.picks.some(v => v != null)) G.turn = G.i % 2 && duel ? 1 : 0;
    const me = G.players[G.turn];
    let bar;
    if (duel) {
      const pc = i => `<div class="pc p${i} ${ask && G.turn === i ? 'active' : ''}"><b>${esc(G.players[i].name)}</b><span class="pts">${G.players[i].score}</span></div>`;
      bar = `<div class="duelbar ${ask ? 'ask' : ''}">${pc(0)}<div class="rnd">Round<b>${G.i + 1}<small>/${G.qs.length}</small></b></div>${pc(1)}</div>
        <div class="turn t${ask ? G.turn : 'x'} ${passed ? 'pass' : ''}" role="status">${ask ?
          `<span class="dot"></span>${esc(me.name)}, it's your turn${G.picks.some(v => v != null) ? ` <small>· ${esc(G.players[1 - G.turn].name)} has locked in ✓</small>` : ''}` : 'Round result'}</div>`;
    } else {
      bar = `<div class="solobar"><div class="stamps" aria-label="Question ${G.i + 1} of ${G.qs.length}">${G.qs.map((_, k) => `<i class="${k < G.i ? (G.players[0].right.includes(k) ? 'ok' : 'no') : k === G.i ? 'cur' : ''}"></i>`).join('')}</div><div class="solo-score"><b>${G.players[0].score}</b> pts</div></div>`;
    }
    const opts = Q.opts.map((o, k) => {
      let cls = '', tags = '';
      if (!ask) {
        cls = o.ok ? 'correct' : 'dim';
        G.players.forEach((p, pi) => { if (G.picks[pi] === k) { if (!o.ok) cls = 'wrong'; if (duel) tags += `<span class="tag p${pi}" title="${esc(p.name)}">${esc(p.name.charAt(0))}</span>`; } });
      }
      return `<div class="optw"><button type="button" class="opt ${cls}" data-act="pick" data-k="${k}" ${ask ? '' : 'disabled'}><span class="let">${'ABC'[k]}</span><span class="ot">${esc(o.t)}</span>${tags}</button>${q.fa ? spk(o.t, 'sm') : ''}</div>`;
    }).join('');
    let fb = '';
    if (!ask) {
      const verdict = duel ?
        `<div class="chips">${G.players.map((p, pi) => `<span class="vc ${G.res[pi] ? 'yes' : 'nope'} p${pi}">${G.res[pi] ? '✓' : '✗'} ${esc(p.name)}${G.res[pi] ? ` <b>+${POINTS}</b>` : ''}</span>`).join('')}</div>` :
        `<div class="verdict ${G.res[0] ? 'yes' : 'nope'}">${G.res[0] ? `Bravo&nbsp;! <b>+${POINTS}</b>` : 'Presque&nbsp;! <small>Almost!</small>'}</div>`;
      const last = G.i === G.qs.length - 1;
      fb = `<div class="fb" id="fb">${verdict}
        <div class="expr"><div class="lbl">The French to remember</div>
          <div class="frline"><span class="fr">${esc(q.fr)}</span>${spk(q.fr, '', .9)}${spk(q.fr, 'slow', .55, 'Listen slowly')}</div>
          <div class="en">${esc(q.en)}</div><div class="ph">${esc(q.ph)}</div></div>
        <p class="why">${esc(q.x)}</p>
        <button class="btn big next" data-act="next">${last ? (duel ? 'See the scoreboard' : 'Get my passport') : 'Next question'}</button></div>`;
    }
    go('quiz', `${bar}
      <div class="qgrid">
        <div class="poster">${sceneSVG(q.s)}<div class="ribbon" style="--c:${cat.color}">${cat.name}</div>${!duel && !ask ? `<div class="stamp ${G.res[0] ? 'yes' : 'nope'}">${G.res[0] ? 'Bravo !' : 'Oups !'}</div>` : ''}</div>
        <div class="panel">
          ${q.b ? `<div class="bubble"><span class="fr">« ${esc(q.b)} »</span>${spk(q.b)}${spk(q.b, 'slow', .55, 'Listen slowly')}</div>` : ''}
          <h2 class="qtext">${esc(q.q)}</h2>
          <div class="opts">${opts}</div>
          ${fb}
        </div>
      </div>`, enter ? 'enter' : 'still');
    if (!ask) {
      const fbEl = $('#fb'); if (fbEl) setTimeout(() => fbEl.scrollIntoView({ behavior: 'smooth', block: 'nearest' }), 350);
    }
  }

  function pick(k) {
    if (!G || G.phase !== 'ask' || Date.now() < G.lock) return;
    G.picks[G.turn] = k;
    if (G.mode === 'duel' && G.picks.filter(v => v != null).length < 2) { G.turn = 1 - G.turn; G.lock = Date.now() + 700; drawQ(false, true); return; }
    G.res = [];
    G.players.forEach((p, pi) => { if (G.picks[pi] == null) return; const ok = G.qs[G.i].opts[G.picks[pi]].ok; G.res[pi] = ok; if (ok) { p.score += POINTS; p.right.push(G.i); } });
    G.phase = 'reveal'; drawQ(false);
    if (TTS.on) TTS.say(G.qs[G.i].q.fr);
  }

  function next() {
    if (!G || G.phase !== 'reveal') return;
    G.i++; G.phase = 'ask'; G.picks = []; G.res = [];
    if (G.i >= G.qs.length) return G.mode === 'duel' ? results() : passport(0);
    drawQ(true);
  }

  function results() {
    const [a, b] = G.players, tie = a.score === b.score, w = a.score > b.score ? 0 : 1;
    const card = (p, i) => `<div class="rc p${i} ${!tie && w === i ? 'win' : ''}">${!tie && w === i ? '<div class="crown" aria-hidden="true">♛</div>' : ''}<h3>${esc(p.name)}</h3><div class="big">${p.score}<small>pts</small></div><div class="sub">${p.right.length} / ${G.qs.length} correct</div></div>`;
    go('results', `
      <div class="banner">${tie ? 'Égalité&nbsp;! <small>It’s a tie – what a battle!</small>' : `Bravo, ${esc(G.players[w].name)}&nbsp;! <small>${esc(G.players[w].name)} wins the duel</small>`}</div>
      <div class="board">${card(a, 0)}<div class="vs">vs</div>${card(b, 1)}</div>
      <div class="acts"><button class="btn big" data-act="passports">Get our passports</button><button class="btn alt" data-act="rematch">Rematch</button></div>`);
  }

  function favList(p) { const src = p.right.length ? p.right : G.qs.map((_, i) => i); return src.map(i => G.qs[i].q); }
  function passport(idx, keepFav) {
    const p = G.players[idx], list = favList(p);
    P = { idx, list, fav: keepFav && P ? P.fav : (Math.random() * list.length | 0), num: P && P.num ? P.num : `${new Date().getFullYear()}-${String(1000 + (Math.random() * 9000 | 0))}` };
    const duel = G.mode === 'duel';
    go('passport', `
      ${duel ? `<div class="tabs" role="tablist">${G.players.map((pl, i) => `<button role="tab" aria-selected="${i === idx}" class="tab p${i} ${i === idx ? 'on' : ''}" data-act="ptab" data-i="${i}">${esc(pl.name)}</button>`).join('')}</div>` : ''}
      <div class="ppwrap"><canvas id="pp" role="img" aria-label="Your French passport"></canvas></div>
      <div class="acts">
        <button class="btn big" data-act="download">Download my passport</button>
        <button class="btn alt" data-act="fav">Pick another favourite</button>
        ${duel ? '<button class="btn alt" data-act="board">Scoreboard</button>' : ''}
        <button class="btn alt" data-act="newvisitor">Next visitor</button>
      </div>`);
    paintPassport();
  }
  function paintPassport() {
    const p = G.players[P.idx], n = G.qs.length, f = P.list[P.fav];
    drawPassport($('#pp'), { name: p.name, correct: p.right.length, total: n, pts: p.score, title: titleFor(p.right.length, n), fav: { fr: f.fr, en: f.en, ph: f.ph }, date: new Date().toLocaleDateString('fr-FR', { day: '2-digit', month: 'short', year: 'numeric' }).toUpperCase(), num: P.num + (P.idx ? 'B' : '') });
  }
  function download() {
    const cv = $('#pp'), name = 'passeport-' + G.players[P.idx].name.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, '-') + '.png';
    const save = href => { const a = document.createElement('a'); a.href = href; a.download = name; document.body.appendChild(a); a.click(); a.remove(); };
    if (cv.toBlob) cv.toBlob(b => { const u = URL.createObjectURL(b); save(u); setTimeout(() => URL.revokeObjectURL(u), 4000); toast('Passport saved – check your downloads'); }, 'image/png');
    else { save(cv.toDataURL('image/png')); toast('Passport saved'); }
  }

  /* ---------- Navigation / modal ---------- */
  function goHome(force) {
    const inGame = G && screen === 'quiz';
    if (inGame && !force) { $('#modal').hidden = false; $('#modal [data-act=modalNo]').focus(); return; }
    $('#modal').hidden = true; home();
  }

  /* ---------- Events ---------- */
  document.addEventListener('click', e => {
    const say = e.target.closest('[data-say]');
    if (say) { TTS.say(say.dataset.say, parseFloat(say.dataset.rate) || .9, say); return; }
    const el = e.target.closest('[data-act]'); if (!el) return;
    const a = el.dataset.act;
    if (a === 'home') goHome(false);
    else if (a === 'modalYes') goHome(true);
    else if (a === 'modalNo') $('#modal').hidden = true;
    else if (a === 'sound') { TTS.on = !TTS.on; el.setAttribute('aria-pressed', TTS.on); el.setAttribute('aria-label', TTS.on ? 'Sound on' : 'Sound off'); document.body.classList.toggle('muted', !TTS.on); if (!TTS.on && TTS.supported) speechSynthesis.cancel(); toast(TTS.on ? 'Automatic pronunciation on' : 'Automatic pronunciation off'); }
    else if (a === 'setup') setup(el.dataset.mode);
    else if (a === 'pick') pick(+el.dataset.k);
    else if (a === 'next') next();
    else if (a === 'passports') passport(0);
    else if (a === 'rematch') startGame('duel', G.players.map(p => p.name));
    else if (a === 'ptab') passport(+el.dataset.i);
    else if (a === 'fav') { P.fav = (P.fav + 1) % P.list.length; paintPassport(); const f = P.list[P.fav]; toast('Favourite: ' + f.fr); if (TTS.on) TTS.say(f.fr); }
    else if (a === 'download') download();
    else if (a === 'board') results();
    else if (a === 'newvisitor') home();
  });
  document.addEventListener('submit', e => {
    const f = e.target.closest('.setupcard'); if (!f) return; e.preventDefault();
    const duel = f.dataset.mode === 'duel';
    const names = duel ? [clean($('#n0').value, 'Player 1'), clean($('#n1').value, 'Player 2')] : [clean($('#n0').value, 'Traveller')];
    if (duel && names[0] === names[1]) names[1] += ' 2';
    startGame(f.dataset.mode, names);
  });
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape' && !$('#modal').hidden) $('#modal').hidden = true;
    if (e.key === 'Enter' && e.target.id === 'n0' && $('#n1')) { e.preventDefault(); $('#n1').focus(); }
  });

  /* Idle reset: the booth returns to the home screen for the next visitor */
  let idle; const arm = () => { clearTimeout(idle); idle = setTimeout(() => { if (screen !== 'home') goHome(true); }, IDLE_MS); };
  ['pointerdown', 'keydown', 'touchstart'].forEach(ev => document.addEventListener(ev, arm, { passive: true })); arm();

  if ('serviceWorker' in navigator && /^https?:$/.test(location.protocol)) navigator.serviceWorker.register('sw.js').catch(() => { });
  window.__mf = { get G() { return G; } };
  home();
})();
