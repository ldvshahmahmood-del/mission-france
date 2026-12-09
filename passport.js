/* Mission France — passport drawn on a canvas (displayed AND downloaded as the same image) */
(function () {
  const N = '#15294B', R = '#D63A2F', CR = '#F4E8CE', MI = '#BDE0D0', PK = '#F6C8C0', SU = '#F3B94D', GR = '#2F8F63', SKIN = '#F1C9A5';
  const DISPLAY = '"Didot","Bodoni 72","Bodoni MT","Playfair Display",Georgia,"Times New Roman",serif';
  const BODY = '"Gill Sans","Gill Sans MT",Optima,Candara,"Trebuchet MS",system-ui,sans-serif';

  function wrap(ctx, text, x, y, maxW, lh) {
    const words = text.split(' '); let line = '';
    for (const w of words) {
      const test = line ? line + ' ' + w : w;
      if (ctx.measureText(test).width > maxW && line) { ctx.fillText(line, x, y); line = w; y += lh; } else line = test;
    }
    if (line) ctx.fillText(line, x, y);
    return y;
  }
  function fit(ctx, text, maxW, size, weight, style) {
    do { ctx.font = `${style} ${weight} ${size}px ${DISPLAY}`; size -= 2; } while (ctx.measureText(text).width > maxW && size > 20);
  }
  function stamp(ctx, x, y, rot, color, draw) {
    ctx.save(); ctx.translate(x, y); ctx.rotate(rot * Math.PI / 180);
    ctx.globalCompositeOperation = 'multiply'; ctx.globalAlpha = .82; ctx.strokeStyle = color; ctx.fillStyle = color;
    draw(ctx); ctx.restore();
  }
  const ring = (ctx, r, lw) => { ctx.lineWidth = lw; ctx.beginPath(); ctx.arc(0, 0, r, 0, 7); ctx.stroke(); };
  const centerText = (ctx, s, y, font) => { ctx.font = font; ctx.textAlign = 'center'; ctx.fillText(s, 0, y); };

  function avatar(ctx, x, y, w, h) {
    ctx.save(); ctx.beginPath(); ctx.rect(x, y, w, h); ctx.clip();
    ctx.fillStyle = MI; ctx.fillRect(x, y, w, h);
    ctx.fillStyle = '#fff6'; for (let i = 0; i < 12; i += 2) { ctx.beginPath(); ctx.moveTo(x + w / 2, y + h * .72); ctx.arc(x + w / 2, y + h * .72, w * 1.2, i * Math.PI / 6, (i + 1) * Math.PI / 6); ctx.fill(); }
    ctx.fillStyle = SU; ctx.beginPath(); ctx.arc(x + w / 2, y + h * .5, 74, 0, 7); ctx.fill();
    // shirt
    const cx = x + w / 2;
    ctx.fillStyle = N; ctx.beginPath(); ctx.moveTo(cx - 105, y + h); ctx.quadraticCurveTo(cx - 100, y + h * .66, cx - 36, y + h * .62); ctx.lineTo(cx + 36, y + h * .62); ctx.quadraticCurveTo(cx + 100, y + h * .66, cx + 105, y + h); ctx.closePath(); ctx.fill();
    ctx.save(); ctx.clip(); ctx.fillStyle = CR; for (let i = 0; i < 8; i++) ctx.fillRect(x, y + h * .66 + i * 26, w, 9); ctx.restore();
    // baguette
    ctx.save(); ctx.translate(cx + 70, y + h - 40); ctx.rotate(-.9); ctx.fillStyle = '#DFA45F'; ctx.strokeStyle = N; ctx.lineWidth = 4;
    ctx.beginPath(); ctx.roundRect(-14, -90, 28, 180, 14); ctx.fill(); ctx.stroke(); ctx.strokeStyle = '#B9783A'; ctx.lineWidth = 3;
    for (let i = -2; i <= 2; i++) { ctx.beginPath(); ctx.moveTo(-7, i * 30 - 6); ctx.lineTo(7, i * 30 + 6); ctx.stroke(); } ctx.restore();
    // neck + head
    ctx.fillStyle = SKIN; ctx.fillRect(cx - 14, y + h * .5, 28, 40);
    ctx.strokeStyle = N; ctx.lineWidth = 4; ctx.beginPath(); ctx.arc(cx, y + h * .42, 50, 0, 7); ctx.fill(); ctx.stroke();
    ctx.fillStyle = N; ctx.beginPath(); ctx.arc(cx - 18, y + h * .41, 5, 0, 7); ctx.arc(cx + 18, y + h * .41, 5, 0, 7); ctx.fill();
    ctx.lineWidth = 5; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(cx - 16, y + h * .48); ctx.quadraticCurveTo(cx, y + h * .54, cx + 16, y + h * .48); ctx.stroke();
    ctx.fillStyle = '#F4A9A0'; ctx.globalAlpha = .6; ctx.beginPath(); ctx.arc(cx - 32, y + h * .47, 8, 0, 7); ctx.arc(cx + 32, y + h * .47, 8, 0, 7); ctx.fill(); ctx.globalAlpha = 1;
    // beret
    ctx.fillStyle = R; ctx.strokeStyle = N; ctx.lineWidth = 4; ctx.beginPath(); ctx.ellipse(cx - 6, y + h * .33, 62, 22, -.12, 0, 7); ctx.fill(); ctx.stroke();
    ctx.beginPath(); ctx.arc(cx - 8, y + h * .33 - 26, 6, 0, 7); ctx.fill(); ctx.stroke();
    ctx.restore();
    ctx.strokeStyle = N; ctx.lineWidth = 8; ctx.strokeRect(x, y, w, h);
  }

  window.drawPassport = function (cv, o) {
    const W = 1200, H = 800, ctx = cv.getContext('2d');
    cv.width = W; cv.height = H; ctx.textBaseline = 'alphabetic'; ctx.textAlign = 'left';
    // paper
    ctx.fillStyle = CR; ctx.fillRect(0, 0, W, H);
    ctx.lineWidth = 2;
    for (let k = 0; k < 16; k++) {
      ctx.strokeStyle = k % 2 ? 'rgba(214,58,47,.10)' : 'rgba(21,41,75,.08)'; ctx.beginPath();
      for (let x = 0; x <= W; x += 8) { const y = 110 + k * 42 + Math.sin(x / 70 + k) * 16 + Math.sin(x / 23 + k * 2) * 5; x ? ctx.lineTo(x, y) : ctx.moveTo(x, y); }
      ctx.stroke();
    }
    // frame
    ctx.strokeStyle = N; ctx.lineWidth = 10; ctx.strokeRect(22, 22, W - 44, H - 44);
    ctx.strokeStyle = R; ctx.lineWidth = 3; ctx.strokeRect(38, 38, W - 76, H - 76);
    // header
    ctx.fillStyle = N; ctx.fillRect(56, 56, W - 112, 118);
    ctx.fillStyle = CR; ctx.font = `italic 800 78px ${DISPLAY}`; ctx.fillText('Passeport', 92, 138);
    ctx.fillStyle = SU; ctx.font = `italic 700 34px ${DISPLAY}`; ctx.textAlign = 'right'; ctx.fillText('Mission France', W - 92, 108);
    ctx.fillStyle = PK; ctx.font = `italic 400 24px ${DISPLAY}`; ctx.fillText('Passport · République des Bonnes Vibes', W - 92, 148); ctx.textAlign = 'left';
    ctx.fillStyle = '#2B4AA0'; ctx.fillRect(56, 174, 348, 12); ctx.fillStyle = '#fff'; ctx.fillRect(404, 174, 348, 12); ctx.fillStyle = R; ctx.fillRect(752, 174, 348, 12);
    // portrait
    avatar(ctx, 92, 224, 272, 300);
    ctx.fillStyle = R; ctx.fillRect(92, 540, 272, 46);
    ctx.fillStyle = CR; ctx.font = `italic 700 26px ${DISPLAY}`; ctx.textAlign = 'center'; ctx.fillText('N° ' + o.num, 228, 572); ctx.textAlign = 'left';

    const X = 410, lab = `italic 400 22px ${DISPLAY}`;
    ctx.fillStyle = '#6b6a78';
    ctx.font = lab; ctx.fillText('Prénom · First name', X, 236); ctx.fillText('Score', 800, 236);
    ctx.fillStyle = N; fit(ctx, o.name, 360, 58, 800, 'italic'); ctx.fillText(o.name, X, 292);
    ctx.font = `800 58px ${DISPLAY}`; ctx.fillText(o.pts + ' pts', 800, 292);
    ctx.fillStyle = '#6b6a78'; ctx.font = `italic 400 22px ${DISPLAY}`; ctx.fillText(`${o.correct} sur ${o.total} réponses justes`, 800, 322);

    ctx.fillStyle = '#6b6a78'; ctx.font = lab; ctx.fillText('Titre · Title', X, 366);
    ctx.fillStyle = R; fit(ctx, o.title.en, 520, 56, 800, 'italic'); ctx.fillText(o.title.en, X, 424);
    ctx.fillStyle = N; ctx.font = `italic 400 28px ${DISPLAY}`; ctx.fillText(o.title.fr, X, 460);

    ctx.fillStyle = '#6b6a78'; ctx.font = lab; ctx.fillText('Expression préférée · Favourite expression', X, 508);
    ctx.fillStyle = N; const favT = '« ' + o.fav.fr + ' »'; fit(ctx, favT, 690, 36, 700, 'normal'); ctx.fillText(favT, X, 548); let y = 548 - 8;
    ctx.fillStyle = '#3d4a66'; ctx.font = `italic 400 25px ${DISPLAY}`; y = wrap(ctx, o.fav.en, X, y + 32, 600, 30);
    if (o.fav.ph) { ctx.fillStyle = '#7a7a86'; ctx.font = `400 21px ${BODY}`; ctx.fillText('[ ' + o.fav.ph + ' ]', X, y + 28); }

    // message
    ctx.fillStyle = N; ctx.font = `italic 400 24px ${DISPLAY}`; wrap(ctx, o.title.msg, 92, 638, 1016, 29);

    // MRZ
    ctx.fillStyle = 'rgba(21,41,75,.08)'; ctx.fillRect(56, 676, W - 112, 84);
    const clean = o.name.normalize('NFD').replace(/[̀-ͯ]/g, '').toUpperCase().replace(/[^A-Z]/g, '<');
    const pad = s => (s + '<'.repeat(44)).slice(0, 44);
    ctx.fillStyle = N; ctx.font = `700 30px "Courier New",Courier,monospace`;
    ctx.fillText(pad('P<FRA<<' + clean), 82, 716);
    ctx.fillText(pad('MISSIONFRANCE<' + String(o.num).replace('-', '') + '<FRA<' + o.correct + 'SUR' + o.total), 82, 750);

    // stamps
    stamp(ctx, 330, 500, -12, R, c => {
      ring(c, 70, 6); ring(c, 58, 2); c.font = `italic 800 30px ${DISPLAY}`; centerText(c, 'PARIS', -6, `800 28px ${DISPLAY}`);
      centerText(c, 'bon voyage', 24, `italic 700 24px ${DISPLAY}`); centerText(c, o.date, 46, `700 12px ${BODY}`);
    });
    stamp(ctx, 1050, 438, 9, N, c => {
      c.lineWidth = 6; c.strokeRect(-92, -34, 184, 68); c.lineWidth = 2; c.strokeRect(-84, -26, 168, 52);
      centerText(c, 'ADMIS', 8, `800 40px ${DISPLAY}`); centerText(c, o.date, 24, `700 12px ${BODY}`);
    });
    if (o.correct / o.total >= .5) stamp(ctx, 1062, 566, -8, GR, c => {
      ring(c, 62, 6); ring(c, 52, 2); c.fillStyle = GR; c.font = `800 22px ${DISPLAY}`; centerText(c, 'CULTURE', -4, `800 24px ${DISPLAY}`); centerText(c, 'VALIDÉE', 24, `800 24px ${DISPLAY}`);
    });
    if (o.correct / o.total >= .9) { ctx.save(); ctx.translate(610, 112); ctx.rotate(-.06); ctx.strokeStyle = SU; ctx.fillStyle = SU; ctx.lineWidth = 4; ctx.strokeRect(-110, -24, 220, 48); centerText(ctx, '★ MAGNIFIQUE ★', 10, `800 26px ${DISPLAY}`); ctx.restore(); }
  };
})();
