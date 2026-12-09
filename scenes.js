/* Mission France — vintage-poster style SVG scenes (no external assets) */
(function () {
  const N = '#15294B', R = '#D63A2F', CR = '#F4E8CE', W = '#FFFBF0', MI = '#BDE0D0',
        PK = '#F6C8C0', SU = '#F3B94D', SK = '#9CC9DE', WD = '#B9794A', GR = '#4F8F6B',
        SKIN = '#F1C9A5', SEA = '#4C9FC2', BUT = '#F7D86A';
  const FONT = `font-family="Didot,'Bodoni 72',Georgia,serif"`;
  const t = (x, y, s, txt, fill = N, w = 700, extra = '') =>
    `<text x="${x}" y="${y}" font-size="${s}" fill="${fill}" font-weight="${w}" text-anchor="middle" ${FONT} ${extra}>${txt}</text>`;
  const rays = (cx, cy, col, op = .4, n = 18) => {
    let s = '';
    for (let i = 0; i < n; i += 2) {
      const a1 = i * 2 * Math.PI / n, a2 = (i + 1) * 2 * Math.PI / n;
      s += `<polygon points="${cx},${cy} ${cx + 600 * Math.cos(a1)},${cy + 600 * Math.sin(a1)} ${cx + 600 * Math.cos(a2)},${cy + 600 * Math.sin(a2)}" fill="${col}" opacity="${op}"/>`;
    }
    return s;
  };
  const stripes = (x, y, w, h, n, a, b) => {
    let s = ''; const sw = w / n;
    for (let i = 0; i < n; i++) s += `<rect x="${x + i * sw}" y="${y}" width="${sw + .5}" height="${h}" fill="${i % 2 ? b : a}"/>`;
    return s;
  };
  const scallops = (x, y, w, n, a, b) => {
    let s = ''; const sw = w / n;
    for (let i = 0; i < n; i++) s += `<path d="M${x + i * sw} ${y} q${sw / 2} ${sw * .7} ${sw} 0z" fill="${i % 2 ? b : a}"/>`;
    return s;
  };
  const heart = (x, y, sc, fill = R, rot = 0) =>
    `<path transform="translate(${x} ${y}) rotate(${rot}) scale(${sc})" d="M0 10 C-18 -4 -8 -18 0 -6 C8 -18 18 -4 0 10Z" fill="${fill}" stroke="${N}" stroke-width="${2 / sc}"/>`;
  const star = (x, y, r, fill = SU) => {
    let p = '';
    for (let i = 0; i < 10; i++) { const a = -Math.PI / 2 + i * Math.PI / 5, rr = i % 2 ? r * .45 : r; p += `${x + rr * Math.cos(a)},${y + rr * Math.sin(a)} `; }
    return `<polygon points="${p}" fill="${fill}"/>`;
  };
  const bub = (x, y, w, h, txt, s = 20, tail = 'l') => {
    const tx = tail === 'l' ? x + 22 : x + w - 22;
    return `<g><path d="M${tx} ${y + h - 2} l${tail === 'l' ? -8 : 8} 18 l22 -18z" fill="${W}" stroke="${N}" stroke-width="3" stroke-linejoin="round"/>` +
      `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="16" fill="${W}" stroke="${N}" stroke-width="3"/>` +
      `<rect x="${tx - 6}" y="${y + h - 5}" width="28" height="6" fill="${W}"/>` +
      t(x + w / 2, y + h / 2 + s * .33, s, txt) + `</g>`;
  };
  const figure = (x, by, o = {}) => {
    const { shirt = N, stripes: st = false, beret = R, skin = SKIN, wave = true, skirt = false, hair = '#3b2a22', flip = 1 } = o;
    let g = `<g transform="translate(${x} ${by}) scale(${flip} 1)">`;
    g += skirt ? `<path d="M-26 -62 L26 -62 L34 0 L-34 0z" fill="${N}"/>` :
      `<rect x="-17" y="-55" width="13" height="55" rx="4" fill="${N}"/><rect x="4" y="-55" width="13" height="55" rx="4" fill="${N}"/>`;
    g += `<rect x="-26" y="-125" width="52" height="75" rx="16" fill="${shirt}"/>`;
    if (st) for (let i = 0; i < 5; i++) g += `<rect x="-26" y="${-118 + i * 13}" width="52" height="6" fill="${CR}"/>`;
    g += `<line x1="-24" y1="-112" x2="-36" y2="-70" stroke="${shirt}" stroke-width="11" stroke-linecap="round"/><circle cx="-37" cy="-65" r="6" fill="${skin}"/>`;
    g += wave ? `<line x1="24" y1="-112" x2="44" y2="-152" stroke="${shirt}" stroke-width="11" stroke-linecap="round"/><g class="wave"><circle cx="46" cy="-158" r="7" fill="${skin}"/></g>` :
      `<line x1="24" y1="-112" x2="36" y2="-70" stroke="${shirt}" stroke-width="11" stroke-linecap="round"/><circle cx="37" cy="-65" r="6" fill="${skin}"/>`;
    g += `<circle cx="0" cy="-142" r="20" fill="${skin}"/><path d="M-20 -146 Q-16 -166 2 -164 Q20 -162 20 -146 Q8 -156 -20 -146z" fill="${hair}"/>`;
    if (beret) g += `<ellipse cx="-2" cy="-160" rx="25" ry="9" fill="${beret}"/><circle cx="-2" cy="-169" r="3" fill="${beret}"/>`;
    g += `<circle cx="-7" cy="-140" r="2.4" fill="${N}"/><circle cx="8" cy="-140" r="2.4" fill="${N}"/><path d="M-6 -131 q7 7 14 0" stroke="${N}" stroke-width="2.4" fill="none" stroke-linecap="round"/>`;
    return g + `</g>`;
  };

  const faceBase = (extra) => `<circle cx="200" cy="140" r="72" fill="${SU}" stroke="${N}" stroke-width="5"/>${extra}`;
  const eyes = `<circle cx="175" cy="126" r="7" fill="${N}"/><circle cx="225" cy="126" r="7" fill="${N}"/>`;
  const drop = (x, y) => `<path d="M${x} ${y} q9 14 0 20 q-9 -6 0 -20z" fill="${SEA}" stroke="${N}" stroke-width="2"/>`;
  const cloud = (x, y, col = '#8CA0BA') => `<g fill="${col}" stroke="${N}" stroke-width="3"><ellipse cx="${x}" cy="${y}" rx="44" y="20" ry="22"/><ellipse cx="${x - 38}" cy="${y + 8}" rx="28" ry="18"/><ellipse cx="${x + 38}" cy="${y + 8}" rx="28" ry="18"/></g>`;

  const S = {};
  S.cafe = () => rays(200, 250, W, .3) + `<rect x="30" y="20" width="340" height="190" fill="${N}"/>
    <rect x="55" y="48" width="92" height="60" fill="${SU}"/><rect x="253" y="48" width="92" height="60" fill="${SU}"/>
    <path d="M101 48v60M55 78h92M299 48v60M253 78h92" stroke="${N}" stroke-width="4"/>
    <rect x="150" y="30" width="100" height="32" rx="4" fill="${R}"/>${t(200, 54, 24, 'CAFÉ', CR)}
    ${stripes(30, 106, 340, 28, 8, R, CR)}${scallops(30, 134, 340, 8, R, CR)}
    <rect y="210" width="400" height="50" fill="#51648A"/>
    <ellipse cx="108" cy="222" rx="26" ry="7" fill="${R}"/><path d="M92 226l-8 30M124 226l8 30" stroke="${N}" stroke-width="4"/>
    <ellipse cx="292" cy="222" rx="26" ry="7" fill="${R}"/><path d="M276 226l-8 30M308 226l8 30" stroke="${N}" stroke-width="4"/>
    <ellipse cx="200" cy="208" rx="64" ry="11" fill="${W}" stroke="${N}" stroke-width="3"/><rect x="196" y="217" width="8" height="38" fill="${N}"/><ellipse cx="200" cy="256" rx="26" ry="5" fill="${N}"/>
    <ellipse cx="200" cy="204" rx="26" ry="6" fill="${CR}" stroke="${N}" stroke-width="2"/>
    <path d="M185 184h30v10q0 11-15 11t-15-11z" fill="${W}" stroke="${N}" stroke-width="3"/><path d="M215 187q13 0 0 13" fill="none" stroke="${N}" stroke-width="3"/>
    <g class="steam" fill="none" stroke="${W}" stroke-width="4" stroke-linecap="round"><path d="M193 176q-7-9 0-17t0-15"/><path d="M207 176q-7-9 0-17t0-15"/></g>`;

  S.greet = () => rays(200, 240, W, .3) + `<rect y="215" width="400" height="45" fill="#51648A"/>
    ${figure(120, 232, { shirt: N, stripes: true, beret: R })}${figure(285, 232, { shirt: PK, skirt: true, beret: null, hair: '#6b3f2a', flip: -1, wave: false })}
    ${bub(60, 14, 118, 46, 'Ça va ?', 24)}${heart(300, 60, 1.4, R, 10)}${heart(330, 38, .9, R, -10)}`;

  S.talk = () => rays(200, 240, W, .3) + `<rect y="215" width="400" height="45" fill="#51648A"/>
    ${figure(105, 232, { shirt: R, beret: N })}${figure(295, 232, { shirt: SU, skirt: true, beret: null, hair: '#2b2b2b', flip: -1, wave: false })}
    <g><rect x="28" y="12" width="190" height="52" rx="22" fill="${W}" stroke="${N}" stroke-width="3"/>${t(123, 46, 26, 'bla-bla-bla…', N, 700, 'font-style="italic"')}</g>
    ${bub(262, 40, 84, 50, '?!', 34, 'r')}
    <g stroke="${N}" stroke-width="3" fill="none" stroke-linecap="round"><path d="M268 130q8-10 16 0t16 0"/><path d="M312 100q4-5 8 0"/></g>`;

  S.bise = () => rays(200, 240, W, .3) + `<rect y="215" width="400" height="45" fill="#51648A"/>
    ${figure(165, 232, { shirt: N, stripes: true, beret: R, wave: false })}${figure(235, 232, { shirt: MI, skirt: true, beret: null, hair: '#6b3f2a', flip: -1, wave: false })}
    ${heart(200, 56, 2, R)}${heart(150, 40, 1, PK, -15)}${heart(255, 34, 1.1, PK, 15)}
    <circle cx="177" cy="92" r="6" fill="${R}" opacity=".35"/><circle cx="223" cy="92" r="6" fill="${R}" opacity=".35"/>
    ${t(200, 22, 18, 'mwah ! mwah !', N, 700, 'font-style="italic"')}`;

  S.hotel = () => rays(200, 250, W, .3) + `<rect x="50" y="30" width="300" height="180" fill="${CR}" stroke="${N}" stroke-width="4"/>
    <rect x="110" y="42" width="180" height="40" rx="6" fill="${R}" stroke="${N}" stroke-width="3"/>${t(200, 72, 30, 'HÔTEL', CR)}
    <rect x="165" y="110" width="70" height="100" fill="${N}"/><path d="M200 110v100" stroke="${SU}" stroke-width="3"/><circle cx="192" cy="165" r="3" fill="${SU}"/><circle cx="208" cy="165" r="3" fill="${SU}"/>
    ${[70, 270].map(x => `<rect x="${x}" y="105" width="56" height="60" fill="${SK}" stroke="${N}" stroke-width="3"/><path d="M${x + 28} 105v60" stroke="${N}" stroke-width="3"/>`).join('')}
    ${stripes(150, 96, 100, 12, 6, R, W)}<rect y="210" width="400" height="50" fill="#51648A"/>
    <rect x="272" y="196" width="62" height="46" rx="6" fill="${WD}" stroke="${N}" stroke-width="3"/><path d="M290 196v-12h26v12" fill="none" stroke="${N}" stroke-width="4"/><path d="M272 214h62" stroke="${N}" stroke-width="3"/>
    <g transform="translate(75 232)"><circle r="9" fill="none" stroke="${SU}" stroke-width="5"/><path d="M9 0h30M28 0v10M38 0v8" stroke="${SU}" stroke-width="5"/></g>`;

  S.street = () => rays(200, 250, W, .3) + `<rect x="0" y="40" width="130" height="180" fill="${PK}" stroke="${N}" stroke-width="3"/><rect x="270" y="20" width="130" height="200" fill="#F6D98B" stroke="${N}" stroke-width="3"/>
    ${[60, 120, 170].map(y => `<rect x="20" y="${y - 12}" width="38" height="36" fill="${N}"/><rect x="10" y="${y - 12}" width="10" height="36" fill="${MI}"/><rect x="58" y="${y - 12}" width="10" height="36" fill="${MI}"/>`).join('')}
    ${[40, 100, 160].map(y => `<rect x="296" y="${y}" width="40" height="36" fill="${N}"/><rect x="286" y="${y}" width="10" height="36" fill="${R}"/><rect x="336" y="${y}" width="10" height="36" fill="${R}"/>`).join('')}
    <path d="M286 142h60" stroke="${N}" stroke-width="5"/>
    <rect y="214" width="400" height="46" fill="#51648A"/>${Array.from({ length: 12 }, (_, i) => `<rect x="${i * 36 + (i % 2) * 10}" y="${228 + (i % 3) * 8}" width="22" height="8" rx="3" fill="#6d80a6"/>`).join('')}
    <rect x="196" y="110" width="8" height="106" fill="${N}"/><g transform="translate(200 108)"><rect x="-70" y="-48" width="140" height="48" rx="6" fill="${R}" stroke="${N}" stroke-width="4"/>${t(-8, -14, 30, 'GARE', CR)}<path d="M38 -24h22M52 -34l10 10l-10 10" fill="none" stroke="${CR}" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/></g>`;

  S.street2 = () => S.street().replace(/<g transform="translate\(200 108\)">[\s\S]*$/, '') +
    `<g transform="translate(200 112)"><rect x="-86" y="-66" width="172" height="34" rx="6" fill="${R}" stroke="${N}" stroke-width="4"/>
     <path d="M-60 -49h72M-60 -49l16 -12M-60 -49l16 12" fill="none" stroke="${CR}" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/>${t(52, -40, 20, 'Musée', CR)}
     <rect x="-86" y="-26" width="172" height="34" rx="6" fill="${N}" stroke="${CR}" stroke-width="3"/>
     <path d="M-60 -9v-16M-60 -25l-10 12M-60 -25l10 12" fill="none" stroke="${CR}" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/>${t(24, -2, 20, 'Cathédrale', CR)}</g>`;

  S.restaurant = () => `<rect width="400" height="260" fill="#2B3F6E"/>${rays(200, 40, SU, .12)}
    <path d="M200 0v44" stroke="${CR}" stroke-width="3"/><path d="M160 80 Q200 20 240 80z" fill="${R}" stroke="${CR}" stroke-width="3"/><circle cx="200" cy="82" r="9" fill="${SU}"/>
    <path d="M150 110 L250 110 L300 170 L100 170z" fill="${SU}" opacity=".14"/>
    <path d="M60 175 L340 175 L370 260 L30 260z" fill="${W}"/>
    ${Array.from({ length: 10 }, (_, r) => Array.from({ length: 14 }, (_, c) => (r + c) % 2 ? '' : `<rect x="${30 + c * 24.3 - r * 2.3}" y="${175 + r * 8.5}" width="24" height="8.6" fill="${R}"/>`).join('')).join('')}
    <ellipse cx="200" cy="205" rx="62" ry="14" fill="${W}" stroke="${N}" stroke-width="3"/><ellipse cx="200" cy="204" rx="38" ry="8" fill="${CR}" stroke="${N}" stroke-width="2"/>
    <circle cx="190" cy="201" r="9" fill="${R}"/><circle cx="208" cy="203" r="7" fill="${GR}"/>
    <g transform="translate(290 190)"><path d="M-10 -34h20l-3 24q-7 6-14 0z" fill="${W}" opacity=".8" stroke="${N}" stroke-width="2"/><path d="M0 -10v22M-10 12h20" stroke="${N}" stroke-width="3"/><path d="M-8 -24h16l-2 12q-6 4-12 0z" fill="${R}"/></g>
    <g transform="translate(112 190)"><rect x="-8" y="-30" width="16" height="32" fill="${CR}" stroke="${N}" stroke-width="2"/><path d="M0 -34q-6 -10 0 -18q6 8 0 18z" fill="${SU}" class="flame"/></g>`;

  S.waiter = () => `<rect width="400" height="260" fill="${PK}"/>${rays(200, 240, W, .4)}<rect y="215" width="400" height="45" fill="#51648A"/>
    <g transform="translate(150 232)"><rect x="-17" y="-55" width="13" height="55" fill="${N}"/><rect x="4" y="-55" width="13" height="55" fill="${N}"/>
    <rect x="-27" y="-128" width="54" height="78" rx="14" fill="${W}" stroke="${N}" stroke-width="3"/><path d="M-27 -120 L0 -70 L27 -120 L27 -50 L-27 -50z" fill="${N}"/><path d="M-12 -122l12 8l12 -8l-4 14h-16z" fill="${R}"/>
    <path d="M-20 -100 L-20 -50" stroke="${W}" stroke-width="2"/>
    <rect x="-30" y="-48" width="60" height="44" rx="4" fill="${W}" stroke="${N}" stroke-width="3"/>
    <line x1="-24" y1="-112" x2="-36" y2="-72" stroke="${W}" stroke-width="12" stroke-linecap="round"/><path d="M-40 -100q8 -4 12 10" stroke="${CR}" stroke-width="12" fill="none"/>
    <line x1="24" y1="-112" x2="62" y2="-118" stroke="${W}" stroke-width="12" stroke-linecap="round"/>
    <circle cx="0" cy="-145" r="20" fill="${SKIN}"/><path d="M-20 -149 Q-14 -170 4 -167 Q22 -164 20 -149 Q8 -160 -20 -149z" fill="#3b2a22"/>
    <path d="M-12 -134q6 -5 12 0q6 -5 12 0" stroke="#3b2a22" stroke-width="4" fill="none" stroke-linecap="round"/><circle cx="-7" cy="-146" r="2.4" fill="${N}"/><circle cx="8" cy="-146" r="2.4" fill="${N}"/>
    <ellipse cx="68" cy="-120" rx="40" ry="6" fill="${SU}" stroke="${N}" stroke-width="3"/><path d="M60 -126h16l-2 -30h-12z" fill="${W}" opacity=".85" stroke="${N}" stroke-width="2"/><path d="M60 -140h16l-1 -16h-14z" fill="${R}"/></g>
    <g transform="translate(300 232)"><rect x="-40" y="-96" width="80" height="96" rx="6" fill="${CR}" stroke="${N}" stroke-width="3"/>${t(0, -60, 22, 'Menu', R, 700, 'font-style="italic"')}<path d="M-26 -40h52M-26 -26h40M-26 -12h46" stroke="${N}" stroke-width="3" stroke-linecap="round"/></g>`;

  S.bakery = () => rays(200, 250, W, .35) + `<rect x="30" y="30" width="340" height="180" fill="${CR}" stroke="${N}" stroke-width="4"/>
    <rect x="70" y="40" width="260" height="38" rx="5" fill="${N}"/>${t(200, 68, 26, 'BOULANGERIE', SU)}
    ${stripes(30, 84, 340, 24, 10, R, W)}${scallops(30, 108, 340, 10, R, W)}
    <rect x="52" y="138" width="296" height="72" fill="${SK}" stroke="${N}" stroke-width="3"/>
    <rect y="210" width="400" height="50" fill="#51648A"/>
    ${[0, 1, 2, 3].map(i => `<g transform="translate(${112 + i * 22} 200) rotate(${-14 + i * 10})"><rect x="-8" y="-88" width="16" height="92" rx="8" fill="#DFA45F" stroke="${N}" stroke-width="3"/><path d="M-5 -66l10 6M-5 -46l10 6M-5 -26l10 6" stroke="#B9783A" stroke-width="3"/></g>`).join('')}
    <path d="M90 190 q30 -12 70 0 l-6 40 q-30 8 -58 0z" fill="${WD}" stroke="${N}" stroke-width="3"/>
    ${[0, 1].map(i => `<path transform="translate(${240 + i * 60} ${i ? 190 : 196})" d="M-24 6 Q-22 -16 0 -18 Q22 -16 24 6 Q12 -4 0 -4 Q-12 -4 -24 6z" fill="#E7A851" stroke="${N}" stroke-width="3"/><path transform="translate(${240 + i * 60} ${i ? 190 : 196})" d="M-12 -12l6 12M0 -16v14M12 -12l-6 12" stroke="#B9783A" stroke-width="3"/>`).join('')}`;

  S.market = () => rays(200, 250, W, .35) + `<g><path d="M40 112 Q200 -30 360 112z" fill="${R}" stroke="${N}" stroke-width="4"/>
    <clipPath id="um"><path d="M40 112 Q200 -30 360 112z"/></clipPath><g clip-path="url(#um)">${Array.from({ length: 6 }, (_, i) => `<path d="M200 20 L${40 + i * 53.3} 112 L${40 + (i + 1) * 53.3} 112z" fill="${i % 2 ? CR : R}"/>`).join('')}</g>
    <path d="M40 112 Q200 -30 360 112" fill="none" stroke="${N}" stroke-width="4"/>${scallops(40, 112, 320, 6, R, CR)}</g>
    <rect x="60" y="122" width="8" height="100" fill="${N}"/><rect x="332" y="122" width="8" height="100" fill="${N}"/>
    <rect y="214" width="400" height="46" fill="#51648A"/>
    <rect x="70" y="176" width="260" height="44" rx="4" fill="${WD}" stroke="${N}" stroke-width="3"/>
    ${Array.from({ length: 16 }, (_, i) => { const x = 92 + (i % 8) * 28, y = 170 - Math.floor(i / 8) * 0 - (i % 2) * 8 + Math.floor(i / 8) * 0; return `<g transform="translate(${x} ${y})"><path d="M0 -12 q12 -2 12 10 q0 14 -12 18 q-12 -4 -12 -18 q0 -12 12 -10z" fill="${R}" stroke="${N}" stroke-width="2.4"/><path d="M-6 -12l6 -6l6 6z" fill="${GR}"/></g>`; }).join('')}
    <g transform="translate(300 150) rotate(8)"><rect x="-28" y="-18" width="56" height="34" rx="5" fill="${W}" stroke="${N}" stroke-width="3"/><circle cx="-18" cy="-10" r="3" fill="${N}"/>${t(4, 8, 22, '3 €', R)}</g>`;

  S.metro = () => `<rect width="400" height="260" fill="${GR}"/>
    ${Array.from({ length: 9 }, (_, r) => Array.from({ length: 14 }, (_, c) => `<rect x="${c * 30 + 2}" y="${r * 30 + 2}" width="26" height="26" rx="3" fill="${W}" opacity=".9"/>`).join('')).join('')}
    <rect x="0" y="0" width="400" height="30" fill="${N}"/>
    <rect x="90" y="36" width="220" height="48" rx="24" fill="#1c6b4a" stroke="${SU}" stroke-width="4"/>${t(200, 69, 24, 'MÉTROPOLITAIN', SU, 700)}
    <rect x="30" y="100" width="340" height="120" rx="14" fill="${N}"/><rect x="42" y="112" width="130" height="70" rx="6" fill="${SK}"/><rect x="228" y="112" width="130" height="70" rx="6" fill="${SK}"/>
    <rect x="178" y="108" width="44" height="112" fill="${R}"/><path d="M200 108v112" stroke="${N}" stroke-width="4"/>
    <g transform="translate(106 182)"><circle cx="0" cy="-34" r="12" fill="${SKIN}"/><rect x="-14" y="-24" width="28" height="42" rx="10" fill="${SU}"/></g>
    <g transform="translate(294 182)"><circle cx="0" cy="-34" r="12" fill="${SKIN}"/><rect x="-14" y="-24" width="28" height="42" rx="10" fill="${PK}"/></g>
    <rect y="220" width="400" height="40" fill="#3a4a63"/><rect y="226" width="400" height="6" fill="${SU}"/>
    ${star(200, 94, 14, SU)}`;

  S.eiffel = () => `<rect width="400" height="260" fill="${PK}"/>${rays(200, 150, W, .45, 22)}<circle cx="200" cy="150" r="80" fill="${SU}" opacity=".85"/>
    <rect y="226" width="400" height="34" fill="${GR}"/><rect y="226" width="400" height="6" fill="#3f7a58"/>
    <path d="M200 20 L208 80 L220 128 L252 232 L226 232 L212 192 Q200 176 188 192 L174 232 L148 232 L180 128 L192 80z" fill="${N}"/>
    <path d="M200 8v20M196 60h8" stroke="${N}" stroke-width="4"/><rect x="178" y="126" width="44" height="9" fill="${N}"/><rect x="190" y="78" width="20" height="7" fill="${N}"/>
    <path d="M190 138l20 40M210 138l-20 40M194 90l12 32M206 90l-12 32" stroke="${PK}" stroke-width="2.5" opacity=".9"/>
    <g class="twinkle">${star(60, 50, 9, W)}${star(340, 70, 7, W)}${star(310, 28, 6, W)}${star(92, 100, 5, W)}</g>
    ${[44, 120, 300, 350].map((x, i) => `<g transform="translate(${x} ${220 - (i % 2) * 6})"><circle r="16" fill="${GR}" stroke="#3f7a58" stroke-width="3"/><rect x="-2" y="10" width="4" height="12" fill="${WD}"/></g>`).join('')}`;

  S.cheese = () => rays(200, 250, W, .35) + `<rect x="40" y="150" width="320" height="78" rx="10" fill="${WD}" stroke="${N}" stroke-width="4"/><path d="M60 170h280M60 190h280M60 210h280" stroke="#9b6238" stroke-width="2" opacity=".7"/>
    <g transform="translate(130 128)"><ellipse cx="0" cy="28" rx="62" ry="14" fill="#E9DCB2" stroke="${N}" stroke-width="3"/><path d="M-62 14 v14 a62 14 0 0 0 124 0 v-14z" fill="#F8EFD2" stroke="${N}" stroke-width="3"/><ellipse cx="0" cy="14" rx="62" ry="14" fill="#FBF6E4" stroke="${N}" stroke-width="3"/><path d="M0 14 L62 14 A62 14 0 0 0 40 24z" fill="${BUT}" stroke="${N}" stroke-width="2"/></g>
    <g transform="translate(270 120)"><path d="M-50 40 L50 40 L32 -20z" fill="${BUT}" stroke="${N}" stroke-width="3" stroke-linejoin="round"/><path d="M-50 40 L-50 56 L50 56 L50 40z" fill="#E4BE40" stroke="${N}" stroke-width="3"/><circle cx="-6" cy="22" r="5" fill="#E4BE40"/><circle cx="14" cy="30" r="4" fill="#E4BE40"/><circle cx="22" cy="10" r="3.5" fill="#E4BE40"/></g>
    <g transform="translate(60 60)" stroke="${N}" stroke-width="2">${[[0, 0], [16, 4], [8, 16], [26, 18], [-8, 14], [18, 32], [2, 32]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="9" fill="#6B4A8F"/>`).join('')}<path d="M10 -8q-2 -10 8 -14" fill="none" stroke="${GR}" stroke-width="4"/></g>
    <path d="M330 80 l30 -20" stroke="${N}" stroke-width="5" stroke-linecap="round"/>`;

  S.snail = () => rays(200, 130, W, .35) + `<circle cx="200" cy="135" r="112" fill="${W}" stroke="${N}" stroke-width="4"/><circle cx="200" cy="135" r="96" fill="none" stroke="${SK}" stroke-width="8"/>
    <circle cx="200" cy="135" r="68" fill="#B8C2CE" stroke="${N}" stroke-width="3"/>
    ${Array.from({ length: 6 }, (_, i) => { const a = i * Math.PI / 3 - Math.PI / 2, x = 200 + 40 * Math.cos(a), y = 135 + 40 * Math.sin(a); return `<g transform="translate(${x} ${y})"><circle r="19" fill="${GR}" stroke="${N}" stroke-width="2"/><circle r="11" fill="#C9A06A" stroke="${N}" stroke-width="2"/><path d="M0 0 m-2 0 a3 3 0 1 1 3 3 a6 6 0 1 1 -6 -6 a9 9 0 1 1 9 9" fill="none" stroke="#7A5427" stroke-width="2"/></g>`; }).join('')}
    <circle cx="200" cy="135" r="12" fill="${SU}" stroke="${N}" stroke-width="3"/>
    <g transform="translate(340 70)"><path d="M0 0q-20 -4 -28 14q8 10 22 6z" fill="${GR}" stroke="${N}" stroke-width="2"/><path d="M-4 22q-16 6 -14 24q14 0 22 -14z" fill="${GR}" stroke="${N}" stroke-width="2"/></g>
    <g transform="translate(60 210)"><ellipse rx="20" ry="26" fill="${CR}" stroke="${N}" stroke-width="3"/><path d="M0 -26v-12" stroke="${N}" stroke-width="4"/><path d="M0 -26q-12 26 0 52M0 -26q12 26 0 52" fill="none" stroke="#D9C79A" stroke-width="2"/></g>`;

  S.cinema = () => `<rect width="400" height="260" fill="${N}"/>${rays(200, 130, SU, .18, 24)}
    <rect y="20" width="400" height="16" fill="#0c1830"/><rect y="224" width="400" height="16" fill="#0c1830"/>${Array.from({ length: 20 }, (_, i) => `<rect x="${i * 21 + 4}" y="24" width="12" height="8" rx="2" fill="${CR}"/><rect x="${i * 21 + 4}" y="228" width="12" height="8" rx="2" fill="${CR}"/>`).join('')}
    <g transform="translate(200 214)"><path d="M0 0 L0 -40" stroke="${SU}" stroke-width="7"/><rect x="-22" y="-8" width="44" height="8" rx="3" fill="${SU}"/>
    ${[-62, -42, -22, 0, 22, 42, 62].map(a => `<g transform="translate(0 -40) rotate(${a})"><path d="M0 0 Q-16 -44 0 -118 Q16 -44 0 0z" fill="${SU}" stroke="#C48A1D" stroke-width="3"/><path d="M0 -6 V-100" stroke="#C48A1D" stroke-width="2"/></g>`).join('')}</g>
    <g class="twinkle">${star(60, 90, 12, CR)}${star(340, 100, 10, CR)}${star(100, 160, 7, CR)}${star(310, 170, 8, CR)}</g>`;

  S.fireworks = () => `<rect width="400" height="260" fill="#0F1D3C"/>
    ${[[90, 80, R], [210, 60, CR], [320, 100, SK], [150, 150, SU]].map(([x, y, c], k) => `<g class="burst b${k}" stroke="${c}" stroke-width="4" stroke-linecap="round">${Array.from({ length: 14 }, (_, i) => { const a = i * Math.PI * 2 / 14; return `<line x1="${x + 10 * Math.cos(a)}" y1="${y + 10 * Math.sin(a)}" x2="${x + 36 * Math.cos(a)}" y2="${y + 36 * Math.sin(a)}"/>`; }).join('')}<circle cx="${x}" cy="${y}" r="4" fill="${c}"/></g>`).join('')}
    <path d="M0 226 h24 v-20 h14 v20 h30 v-34 h16 v34 h40 v-26 h22 v26 h60 v-40 h14 v40 h40 v-22 h18 v22 h60 v34 H0z" fill="#050C1D"/>
    <g transform="translate(40 130)"><rect x="-2" y="0" width="4" height="100" fill="${CR}"/><rect x="2" y="0" width="22" height="46" fill="#2B4AA0"/><rect x="24" y="0" width="22" height="46" fill="${W}"/><rect x="46" y="0" width="22" height="46" fill="${R}"/></g>
    ${t(250, 214, 30, 'Vive le 14 juillet', CR, 700, 'font-style="italic" opacity=".9"')}`;

  S.museum = () => `<rect width="400" height="260" fill="${PK}"/><rect y="200" width="400" height="60" fill="#C9AE8A"/>
    <path d="M120 0 L280 0 L330 200 L70 200z" fill="${W}" opacity=".3"/>
    <rect x="110" y="28" width="180" height="150" rx="6" fill="${SU}" stroke="#A97A12" stroke-width="5"/><rect x="124" y="42" width="152" height="122" fill="#7C8E5A" stroke="#A97A12" stroke-width="3"/>
    <path d="M124 120 Q160 90 200 110 T276 100 V164 H124z" fill="#9DB07A"/><path d="M124 140 Q180 120 276 146 V164H124z" fill="#8A7E55"/>
    <path d="M164 164 Q168 118 200 112 Q232 118 236 164z" fill="#3b2a22"/><circle cx="200" cy="92" r="20" fill="#E7C89E"/><path d="M178 90 Q180 68 200 68 Q220 68 222 90 Q214 78 200 80 Q186 78 178 90z" fill="#2A1D17"/>
    <circle cx="193" cy="92" r="2" fill="${N}"/><circle cx="207" cy="92" r="2" fill="${N}"/><path d="M193 102 q7 4 14 0" stroke="${N}" stroke-width="2" fill="none"/>
    <rect x="170" y="184" width="60" height="10" rx="2" fill="${CR}" stroke="${N}" stroke-width="2"/>
    <g stroke="${N}" stroke-width="4"><path d="M44 200v-50M356 200v-50"/><circle cx="44" cy="148" r="7" fill="${SU}"/><circle cx="356" cy="148" r="7" fill="${SU}"/></g><path d="M44 156 Q200 200 356 156" fill="none" stroke="${R}" stroke-width="7"/>`;

  S.bike = () => `<rect width="400" height="260" fill="${SK}"/>${rays(300, 100, W, .35)}
    <circle cx="320" cy="60" r="30" fill="${SU}"/><path d="M0 170 Q80 110 160 150 T400 130 V260 H0z" fill="${GR}"/><path d="M0 200 Q100 180 200 200 T400 190 V260 H0z" fill="#51648A"/>
    <g class="ride"><g transform="translate(200 175)">
    <circle cx="-62" cy="30" r="34" fill="none" stroke="${N}" stroke-width="6"/><circle cx="62" cy="30" r="34" fill="none" stroke="${N}" stroke-width="6"/>
    <path d="M-62 30 L-8 30 L-18 -22 L40 -22 L62 30 M-8 30 L28 -22 M-24 -28 h20" fill="none" stroke="${R}" stroke-width="6" stroke-linejoin="round" stroke-linecap="round"/>
    <path d="M-14 -34 q20 -22 40 -8 l14 14" fill="none" stroke="#F7D23E" stroke-width="16" stroke-linecap="round"/><path d="M-6 -30 L-10 14 L12 30" fill="none" stroke="${N}" stroke-width="9" stroke-linecap="round" stroke-linejoin="round"/>
    <path d="M38 -34 L52 -22" stroke="${SKIN}" stroke-width="7" stroke-linecap="round"/><circle cx="34" cy="-60" r="13" fill="${SKIN}"/><path d="M20 -62 q14 -22 28 0z" fill="${R}"/></g></g>
    <g stroke="${W}" stroke-width="4" stroke-linecap="round"><path d="M40 150h50M20 172h60M50 194h40"/></g>`;

  S.beach = () => `<rect width="400" height="260" fill="${SK}"/><circle cx="320" cy="62" r="34" fill="${SU}"/>${rays(320, 62, W, .4)}
    <rect y="120" width="400" height="80" fill="${SEA}"/>${[0, 1, 2].map(i => `<path d="M0 ${135 + i * 20} q25 -10 50 0 t50 0 t50 0 t50 0 t50 0 t50 0 t50 0 t50 0" fill="none" stroke="${W}" stroke-width="3" opacity=".7"/>`).join('')}
    <path d="M0 200 Q200 175 400 200 V260 H0z" fill="#F2D9A4"/>
    <g transform="translate(110 118)"><path d="M0 0 L0 -64 L36 0z" fill="${CR}" stroke="${N}" stroke-width="3"/><path d="M-6 0 L-6 -46 L-30 0z" fill="${R}" stroke="${N}" stroke-width="3"/><path d="M-36 6 h74 l-8 12 h-58z" fill="${N}"/></g>
    <g transform="translate(250 230)"><rect x="-3" y="-110" width="6" height="116" fill="${N}"/><path d="M-70 -92 Q0 -150 70 -92z" fill="${R}" stroke="${N}" stroke-width="4"/><clipPath id="pa"><path d="M-70 -92 Q0 -150 70 -92z"/></clipPath><g clip-path="url(#pa)">${[-47, -12, 23].map(x => `<rect x="${x}" y="-150" width="23" height="60" fill="${CR}"/>`).join('')}</g><path d="M-70 -92 Q0 -150 70 -92" fill="none" stroke="${N}" stroke-width="4"/></g>
    <g transform="translate(90 240) rotate(-6)"><rect x="-46" y="-12" width="92" height="22" rx="4" fill="${PK}" stroke="${N}" stroke-width="3"/>${stripes(-40, -12, 80, 22, 8, PK, W).replace(/<rect /g, '<rect opacity=".9" ')}</g>`;

  S.galette = () => rays(200, 150, W, .4) + `<circle cx="200" cy="165" r="96" fill="#D9984A" stroke="${N}" stroke-width="5"/><circle cx="200" cy="165" r="82" fill="#E8B160" stroke="#B6762E" stroke-width="3"/>
    ${Array.from({ length: 12 }, (_, i) => { const a = i * Math.PI / 6; return `<path d="M200 165 Q${200 + 40 * Math.cos(a + .35)} ${165 + 40 * Math.sin(a + .35)} ${200 + 78 * Math.cos(a)} ${165 + 78 * Math.sin(a)}" fill="none" stroke="#B6762E" stroke-width="3" stroke-linecap="round"/>`; }).join('')}
    <circle cx="200" cy="165" r="10" fill="#D9984A" stroke="#B6762E" stroke-width="3"/>
    <g transform="translate(200 62)"><path d="M-46 36 L-52 -8 L-26 16 L0 -22 L26 16 L52 -8 L46 36z" fill="${SU}" stroke="${N}" stroke-width="4" stroke-linejoin="round"/>${[[-52, -8], [0, -22], [52, -8]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="6" fill="${R}" stroke="${N}" stroke-width="2"/>`).join('')}<rect x="-46" y="28" width="92" height="14" fill="${R}" stroke="${N}" stroke-width="3"/></g>
    <g class="twinkle">${star(60, 90, 12, SU)}${star(344, 120, 10, SU)}${star(320, 40, 7, R)}</g>
    <g transform="translate(278 190)"><ellipse rx="12" ry="14" fill="${MI}" stroke="${N}" stroke-width="2.5"/><circle cy="-8" r="6" fill="${SKIN}" stroke="${N}" stroke-width="2"/></g>`;

  S.chalk = () => `<rect width="400" height="260" fill="${MI}"/>${rays(200, 200, W, .35)}<rect y="222" width="400" height="38" fill="#51648A"/>
    <path d="M130 215 L160 20 M270 215 L240 20 M200 215 L200 80" stroke="${WD}" stroke-width="8" stroke-linecap="round"/>
    <rect x="90" y="30" width="220" height="162" rx="8" fill="#26343F" stroke="${WD}" stroke-width="10"/>
    ${t(200, 82, 34, 'Plat du jour', W, 700, 'font-style="italic"')}<path d="M122 96 q78 8 156 0" stroke="${W}" stroke-width="3" fill="none" stroke-linecap="round"/>
    <g stroke="${W}" stroke-width="3" fill="none" stroke-linecap="round" opacity=".9"><path d="M120 126h90M120 146h70M120 166h80"/><path d="M262 120 l0 38 M254 120 v14 q0 6 8 6 q8 0 8 -6 v-14 M300 120 q-10 14 0 40"/></g>
    ${t(250, 172, 22, '12 €', SU)}`;

  // --- slang scenes ---
  S.sad = () => rays(200, 150, W, .3) + cloud(200, 40) + `<g stroke="${N}" stroke-width="3" stroke-linecap="round" class="rain"><path d="M170 66v14M200 70v16M230 66v14"/></g>` +
    faceBase(`${eyes}<path d="M160 108 L188 116 M240 108 L212 116" stroke="${N}" stroke-width="5" stroke-linecap="round"/><path d="M170 176 Q200 150 230 176" fill="none" stroke="${N}" stroke-width="6" stroke-linecap="round"/>${drop(176, 142)}`) +
    `<g transform="translate(322 218) scale(1.2)"><ellipse rx="16" ry="9" fill="#5b3a21" stroke="${N}" stroke-width="2"/><path d="M12 -3 q10 -10 18 -8M12 3 q10 4 16 10M-12 -3 q-10 -10 -18 -8M-12 3 q-10 4 -16 10M-6 -8 q-4 -10 -12 -12M6 -8 q4 -10 12 -12" fill="none" stroke="${N}" stroke-width="2"/></g>`;

  S.ok = () => rays(200, 150, W, .3) + faceBase(`<circle cx="175" cy="126" r="7" fill="${N}"/><path d="M214 126 q11 -11 22 0" fill="none" stroke="${N}" stroke-width="6" stroke-linecap="round"/><path d="M160 158 Q200 196 240 158" fill="none" stroke="${N}" stroke-width="6" stroke-linecap="round"/><circle cx="152" cy="150" r="9" fill="${R}" opacity=".35"/><circle cx="248" cy="150" r="9" fill="${R}" opacity=".35"/>`) +
    `<g transform="translate(330 60)"><circle r="30" fill="${GR}" stroke="${N}" stroke-width="4"/><path d="M-14 0 l10 11 l20 -22" fill="none" stroke="${W}" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/></g>
     <g transform="translate(66 200)"><path d="M-30 0 q0 -26 20 -26 h18 q12 0 12 12 v10 q0 10 -12 10 h-26z" fill="${SKIN}" stroke="${N}" stroke-width="3"/></g>${star(60, 60, 10, SU)}`;

  S.stress = () => rays(200, 150, W, .3) + cloud(110, 44, '#6B7B94') + `<path d="M118 70 l-14 22 h14 l-10 24 l26 -34 h-16 l10 -12z" fill="${SU}" stroke="${N}" stroke-width="2.5" stroke-linejoin="round"/>` +
    faceBase(`<circle cx="175" cy="126" r="11" fill="${W}" stroke="${N}" stroke-width="3"/><circle cx="225" cy="126" r="11" fill="${W}" stroke="${N}" stroke-width="3"/><circle cx="178" cy="128" r="4" fill="${N}"/><circle cx="222" cy="128" r="4" fill="${N}"/><path d="M158 100 L190 106 M242 100 L210 106" stroke="${N}" stroke-width="5" stroke-linecap="round"/><path d="M168 172 q8 -10 16 0 t16 0 t16 0 t16 0" fill="none" stroke="${N}" stroke-width="6" stroke-linecap="round"/>${drop(266, 96)}${drop(150, 90)}`) +
    `<g transform="translate(330 200)"><path d="M-40 10 L40 10 L28 40 L-28 40z" fill="${WD}" stroke="${N}" stroke-width="3"/><path d="M0 10 V-70 L50 -10 H0" fill="${CR}" stroke="${N}" stroke-width="3"/></g>`;

  S.meh = () => rays(200, 150, W, .3) + faceBase(`<path d="M160 124 h30 M210 124 h30" stroke="${N}" stroke-width="6" stroke-linecap="round"/><path d="M160 112 h30 M210 112 h30" stroke="${N}" stroke-width="4" stroke-linecap="round" opacity=".5"/><path d="M175 168 h50" stroke="${N}" stroke-width="6" stroke-linecap="round"/>`) +
    `<g transform="translate(305 62)"><ellipse rx="44" ry="26" fill="${W}" stroke="${N}" stroke-width="3"/>${t(0, 10, 32, 'bof…', N, 700, 'font-style="italic"')}</g><circle cx="272" cy="92" r="5" fill="${W}" stroke="${N}" stroke-width="2"/><circle cx="262" cy="104" r="3" fill="${W}" stroke="${N}" stroke-width="2"/>
    <path d="M52 190 q-12 -44 20 -52 M52 190 q8 -10 18 -8" fill="none" stroke="${N}" stroke-width="0"/><g transform="translate(66 190)"><path d="M-30 0 Q-30 -30 0 -30 Q30 -30 30 0z" fill="${PK}" stroke="${N}" stroke-width="3"/></g>`;

  S.tired = () => `<rect width="400" height="260" fill="#C9D6EC" opacity="0"/>${rays(200, 150, W, .3)}` + faceBase(`<path d="M160 126 q15 12 30 0 M210 126 q15 12 30 0" fill="none" stroke="${N}" stroke-width="6" stroke-linecap="round"/><path d="M162 138 q12 8 24 0 M214 138 q12 8 24 0" fill="none" stroke="#9a6a2c" stroke-width="4" stroke-linecap="round" opacity=".6"/><ellipse cx="200" cy="172" rx="14" ry="11" fill="${N}"/>`) +
    `<g class="zzz" fill="${N}" ${FONT} font-style="italic" font-weight="700"><text x="276" y="80" font-size="40">Z</text><text x="304" y="54" font-size="30">z</text><text x="326" y="34" font-size="22">z</text></g>
    <g transform="translate(70 200) rotate(-12)"><rect x="-34" y="-14" width="68" height="28" rx="12" fill="${R}" stroke="${N}" stroke-width="3"/><rect x="-34" y="-14" width="22" height="28" rx="10" fill="${CR}" stroke="${N}" stroke-width="3"/></g>`;

  S.grr = () => rays(200, 150, W, .3) + faceBase(`<circle cx="175" cy="128" r="6" fill="${N}"/><circle cx="225" cy="128" r="6" fill="${N}"/><path d="M155 104 L192 118 M245 104 L208 118" stroke="${N}" stroke-width="7" stroke-linecap="round"/><path d="M168 176 Q200 152 232 176" fill="none" stroke="${N}" stroke-width="6" stroke-linecap="round"/><circle cx="152" cy="152" r="10" fill="${R}" opacity=".5"/><circle cx="248" cy="152" r="10" fill="${R}" opacity=".5"/>`) +
    `<g stroke="${R}" stroke-width="5" stroke-linecap="round" class="twinkle"><path d="M130 66 l-14 -16M200 52 v-22M270 66 l14 -16"/></g>
     <g transform="translate(330 196) rotate(180)"><rect x="-8" y="-6" width="16" height="36" rx="4" fill="${R}" stroke="${N}" stroke-width="3"/><path d="M8 -2 h26 q10 0 8 10 l-6 18 q-2 8 -12 8 h-16" fill="${SKIN}" stroke="${N}" stroke-width="3" stroke-linejoin="round"/></g>`;

  S.love = () => rays(200, 150, W, .3) + faceBase(`${heart(175, 126, .8, R)}${heart(225, 126, .8, R)}<path d="M158 160 Q200 202 242 160z" fill="${W}" stroke="${N}" stroke-width="5" stroke-linejoin="round"/><circle cx="150" cy="154" r="9" fill="${R}" opacity=".4"/><circle cx="250" cy="154" r="9" fill="${R}" opacity=".4"/>`) +
    `<g class="floaty">${heart(100, 70, 1.3, PK, -14)}${heart(300, 56, 1.6, R, 12)}${heart(330, 130, .9, PK, 8)}${heart(70, 140, .9, R, -8)}</g>
    <g transform="translate(332 210)"><rect x="-22" y="-28" width="44" height="56" rx="8" fill="${N}"/><circle cx="0" cy="-8" r="12" fill="${R}"/><circle cx="0" cy="-8" r="5" fill="${CR}"/></g>
    <g stroke="${N}" stroke-width="3" fill="none" stroke-linecap="round"><path d="M296 168 q8 -8 0 -16M286 176 q16 -14 0 -30"/></g>`;

  S.owl = () => `<rect width="400" height="260" fill="#26335C" opacity="0"/>${rays(200, 150, W, .3)}<path d="M20 214 H380" stroke="${WD}" stroke-width="12" stroke-linecap="round"/>
    <g transform="translate(200 140)"><path d="M-44 -62 L-52 -92 L-24 -76z M44 -62 L52 -92 L24 -76z" fill="${WD}" stroke="${N}" stroke-width="4" stroke-linejoin="round"/>
    <ellipse cx="0" cy="0" rx="62" ry="76" fill="${WD}" stroke="${N}" stroke-width="5"/>
    <ellipse cx="0" cy="26" rx="38" ry="46" fill="${PK}" stroke="${N}" stroke-width="3"/>${Array.from({ length: 3 }, (_, r) => Array.from({ length: 3 }, (_, c) => `<path d="M${-20 + c * 20 - r * 0} ${12 + r * 18} q0 -9 0 0" stroke="${N}" stroke-width="0"/><path d="M${-22 + c * 20} ${14 + r * 18} q10 12 20 0" fill="none" stroke="#C48A7F" stroke-width="3"/>`).join('')).join('')}
    <circle cx="-26" cy="-30" r="24" fill="${W}" stroke="${N}" stroke-width="4"/><circle cx="26" cy="-30" r="24" fill="${W}" stroke="${N}" stroke-width="4"/>
    <circle cx="-26" cy="-30" r="11" fill="${N}"/><circle cx="26" cy="-30" r="11" fill="${N}"/><circle cx="-22" cy="-34" r="4" fill="${W}"/><circle cx="30" cy="-34" r="4" fill="${W}"/>
    <path d="M-9 -14 L9 -14 L0 6z" fill="${SU}" stroke="${N}" stroke-width="3" stroke-linejoin="round"/>
    <path d="M-62 0 Q-84 30 -62 60 Q-52 30 -62 0z M62 0 Q84 30 62 60 Q52 30 62 0z" fill="#8F5A33" stroke="${N}" stroke-width="3"/>
    <path d="M-16 74 l-4 14 M-6 74 l-4 14 M16 74 l4 14 M6 74 l4 14" stroke="${SU}" stroke-width="5" stroke-linecap="round"/></g>
    <g class="twinkle">${star(70, 60, 14, SU)}${star(330, 70, 12, SU)}${star(310, 160, 8, R)}${star(86, 150, 8, SK)}${star(350, 30, 7, SU)}</g>`;

  S.rabbit = () => `${rays(200, 220, W, .3)}<rect y="214" width="400" height="46" fill="#51648A"/>
    <g transform="translate(110 214)"><ellipse cx="-14" cy="-110" rx="12" ry="42" fill="${W}" stroke="${N}" stroke-width="4" transform="rotate(-8 -14 -110)"/><ellipse cx="14" cy="-110" rx="12" ry="42" fill="${W}" stroke="${N}" stroke-width="4" transform="rotate(10 14 -110)"/><ellipse cx="-14" cy="-108" rx="5" ry="28" fill="${PK}" transform="rotate(-8 -14 -108)"/><ellipse cx="14" cy="-108" rx="5" ry="28" fill="${PK}" transform="rotate(10 14 -108)"/>
    <ellipse cx="0" cy="-30" rx="46" ry="52" fill="${W}" stroke="${N}" stroke-width="4"/><circle cx="0" cy="-76" r="30" fill="${W}" stroke="${N}" stroke-width="4"/>
    <circle cx="-11" cy="-80" r="4" fill="${N}"/><circle cx="11" cy="-80" r="4" fill="${N}"/><path d="M-5 -68 h10 l-5 6z" fill="${PK}" stroke="${N}" stroke-width="2"/><path d="M-30 -70 l-22 -4 M-30 -64 l-22 4 M30 -70 l22 -4 M30 -64 l22 4" stroke="${N}" stroke-width="2"/>
    <ellipse cx="-22" cy="12" rx="18" ry="9" fill="${W}" stroke="${N}" stroke-width="4"/><ellipse cx="22" cy="12" rx="18" ry="9" fill="${W}" stroke="${N}" stroke-width="4"/></g>
    <g transform="translate(300 120)"><circle r="62" fill="${CR}" stroke="${N}" stroke-width="6"/>${Array.from({ length: 12 }, (_, i) => { const a = i * Math.PI / 6; return `<line x1="${50 * Math.cos(a)}" y1="${50 * Math.sin(a)}" x2="${58 * Math.cos(a)}" y2="${58 * Math.sin(a)}" stroke="${N}" stroke-width="${i % 3 ? 2 : 5}"/>`; }).join('')}
    <path d="M0 0 L0 -38" stroke="${N}" stroke-width="6" stroke-linecap="round"/><path d="M0 0 L30 14" stroke="${R}" stroke-width="5" stroke-linecap="round"/><circle r="6" fill="${N}"/></g>
    <g transform="translate(230 60)"><path d="M0 0q8 -14 18 0" fill="none" stroke="${N}" stroke-width="3"/></g>`;

  S.peach = () => rays(200, 150, W, .35) + `<g transform="translate(200 150)"><path d="M0 -60 q56 -10 66 40 q8 56 -66 76 q-74 -20 -66 -76 q10 -50 66 -40z" fill="#F7A58B" stroke="${N}" stroke-width="5"/><path d="M0 -60 Q-14 -10 0 76" fill="none" stroke="#E57C5E" stroke-width="4"/>
    <path d="M2 -62 q10 -30 40 -34 q-6 26 -40 34z" fill="${GR}" stroke="${N}" stroke-width="4"/><path d="M0 -62 v-14" stroke="#6b3f2a" stroke-width="5" stroke-linecap="round"/>
    <circle cx="-22" cy="-6" r="6" fill="${N}"/><circle cx="22" cy="-6" r="6" fill="${N}"/><path d="M-22 16 Q0 40 22 16z" fill="${W}" stroke="${N}" stroke-width="4" stroke-linejoin="round"/><circle cx="-40" cy="14" r="8" fill="${R}" opacity=".35"/><circle cx="40" cy="14" r="8" fill="${R}" opacity=".35"/>
    <path d="M-66 10 q-26 -6 -26 -34 M66 10 q26 -6 26 -34" fill="none" stroke="${N}" stroke-width="8" stroke-linecap="round"/><circle cx="-92" cy="-30" r="12" fill="#F7A58B" stroke="${N}" stroke-width="4"/><circle cx="92" cy="-30" r="12" fill="#F7A58B" stroke="${N}" stroke-width="4"/></g>
    <g class="twinkle">${star(60, 60, 14, SU)}${star(340, 50, 12, SU)}${star(330, 210, 9, R)}${star(66, 214, 9, SK)}</g><rect y="232" width="400" height="28" fill="${MI}"/>`;

  S.bolt = () => rays(200, 140, W, .4, 24) + `<g transform="translate(200 140)"><g class="beat"><path d="M0 70 C-110 -10 -70 -86 0 -34 C70 -86 110 -10 0 70Z" fill="${R}" stroke="${N}" stroke-width="6" stroke-linejoin="round"/>
    <path d="M14 -62 L-28 6 H-2 L-18 64 L34 -10 H6 L22 -62z" fill="${SU}" stroke="${N}" stroke-width="5" stroke-linejoin="round"/></g></g>
    ${cloud(80, 52, '#8CA0BA')}${cloud(330, 46, '#8CA0BA')}<g class="twinkle">${star(60, 190, 10, SU)}${star(344, 190, 10, SU)}</g>`;

  S.rain = () => `<rect width="400" height="260" fill="#B6C5DA" opacity="0"/>${rays(200, 150, W, .25)}
    <g class="rain" stroke="${SEA}" stroke-width="4" stroke-linecap="round">${Array.from({ length: 22 }, (_, i) => `<path d="M${14 + i * 18} ${(i * 37) % 70 + 6} l-7 22"/>`).join('')}</g>
    <g transform="translate(200 120)"><path d="M0 -4 V86" stroke="${N}" stroke-width="6" stroke-linecap="round"/><path d="M0 86 q0 14 -14 14" fill="none" stroke="${N}" stroke-width="6" stroke-linecap="round"/>
    <path d="M-110 10 Q-100 -86 0 -86 Q100 -86 110 10 q-18 -16 -36 0 q-18 -16 -37 0 q-18 -16 -36 0 q-18 -16 -37 0 q-18 -16 -36 0z" fill="${R}" stroke="${N}" stroke-width="5" stroke-linejoin="round"/>
    <path d="M0 -86 Q-36 -50 -36 6 M0 -86 Q36 -50 36 6" fill="none" stroke="${N}" stroke-width="3"/></g>
    <rect y="226" width="400" height="34" fill="#51648A"/><ellipse cx="90" cy="240" rx="50" ry="7" fill="${SEA}" opacity=".7"/><ellipse cx="320" cy="244" rx="40" ry="6" fill="${SEA}" opacity=".7"/>
    <g transform="translate(300 220)"><path d="M-10 0 l8 -14 l8 14z" fill="${WD}"/></g>`;

  const BG = {
    cafe: SK, greet: SK, talk: MI, bise: PK, hotel: SK, street: SK, street2: SK, restaurant: '#2B3F6E', waiter: PK, bakery: PK, market: SK,
    metro: GR, eiffel: PK, cheese: MI, snail: PK, cinema: N, fireworks: '#0F1D3C', museum: PK, bike: SK, beach: SK, galette: MI, chalk: MI,
    sad: '#C9D9E8', ok: MI, stress: '#D7C8D8', meh: '#E5DCC3', tired: '#C9D6EC', grr: PK, love: PK, owl: '#C9D6EC', rabbit: MI, peach: SK, bolt: SK, rain: '#C9D9E8'
  };
  const LABEL = { cafe: 'A Parisian café terrace', greet: 'Two friends greeting each other', talk: 'Someone talking very fast', bise: 'Two friends sharing la bise', hotel: 'A hotel entrance with a suitcase', street: 'A Paris street with a sign to the station', street2: 'A street sign with two arrows', restaurant: 'A candlelit restaurant table', waiter: 'A waiter with a tray', bakery: 'A boulangerie with baguettes', market: 'A market stall with strawberries', metro: 'A Paris Métro platform', eiffel: 'The Eiffel Tower at sunset', cheese: 'A board of French cheese', snail: 'A plate of escargots', cinema: 'The golden palm of Cannes', fireworks: 'Fireworks on the 14th of July', museum: 'A painting in the Louvre', bike: 'A cyclist in a yellow jersey', beach: 'The French Riviera beach', galette: 'A galette des rois with a crown', chalk: 'A bistro chalkboard', sad: 'A sad face under a rain cloud', ok: 'A happy winking face with a check mark', stress: 'A stressed face under a storm cloud', meh: 'A shrugging face', tired: 'A sleepy face', grr: 'A grumpy face', love: 'A face with heart eyes', owl: 'A cheerful owl', rabbit: 'A rabbit next to a clock', peach: 'A peach full of energy', bolt: 'A heart struck by lightning', rain: 'An umbrella in heavy rain' };

  window.sceneSVG = (key) => `<svg viewBox="0 0 400 260" role="img" aria-label="${LABEL[key] || ''}" preserveAspectRatio="xMidYMid slice"><rect width="400" height="260" fill="${BG[key] || SK}"/>${(S[key] || S.cafe)()}</svg>`;
  window.SCENE_KEYS = Object.keys(S);
  window.heroSVG = () => `<svg viewBox="0 0 400 300" role="img" aria-label="The Eiffel Tower at sunset" preserveAspectRatio="xMidYMax slice">
    <rect width="400" height="300" fill="${PK}"/>${rays(200, 190, W, .5, 26)}<circle cx="200" cy="190" r="96" fill="${SU}"/>
    <path d="M0 262 Q100 236 200 256 T400 250 V300 H0z" fill="${GR}"/>
    <path d="M200 40 L209 100 L222 150 L256 270 L228 270 L213 224 Q200 206 187 224 L172 270 L144 270 L178 150 L191 100z" fill="${N}"/>
    <path d="M200 22v22M195 72h10" stroke="${N}" stroke-width="4"/><rect x="176" y="148" width="48" height="10" fill="${N}"/><rect x="189" y="96" width="22" height="8" fill="${N}"/>
    <path d="M188 160l24 46M212 160l-24 46M193 108l14 36M207 108l-14 36" stroke="${PK}" stroke-width="3"/>
    <g class="twinkle">${star(48, 60, 9, W)}${star(352, 84, 8, W)}${star(318, 34, 6, W)}${star(90, 120, 6, W)}</g>
    <g>${[0, 1, 2, 3, 4, 5, 6, 7, 8].map(i => `<path d="M${i * 50 - 6} 0 h44 l-22 32z" fill="${[R, W, '#2B4AA0'][i % 3]}" stroke="${N}" stroke-width="3" stroke-linejoin="round"/>`).join('')}<path d="M-10 0 Q200 30 410 0" fill="none" stroke="${N}" stroke-width="3"/></g>
  </svg>`;
})();
