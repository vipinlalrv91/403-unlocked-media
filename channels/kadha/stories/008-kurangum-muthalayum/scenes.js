// Story 008 കുരങ്ങനും മുതലയും (Panchatantra), storyflat style.
export default (k) => {
  const { prog, lerp, E } = k;
  // shared riverbank set. o: {treeX, s, river}
  const bank = (t, o = {}) => {
    const tx = o.treeX ?? 800, s = o.s ?? 1.25, ry = o.river ?? 1200;
    k.sky('#f4c98f', '#fbe9c8', ry);
    k.sun(220, 330, 70);
    k.cloud(260 + t * 6, 230, 0.8, 0.7); k.cloud(760 + t * 4, 160, 0.6, 0.6);
    k.layer(7, 0.3, t, () => { k.hills(ry - 40, '#b9b08a', 70, 2); for (let i = 0; i < 7; i++) k.palm(60 + i * 160, ry - 30, 330 + (i % 3) * 50, (i % 2 ? 0.12 : -0.1), '#7d8a66', t); });
    k.layer(3, 0.6, t, () => { k.bush(140, ry - 10, 300, '#6e8f55'); });
    k.river(ry, 1920 - ry, t);
    k.bank(ry - 30 + 0, '#8d6e4c', '#7e9a58');
    const seat = k.tree(tx, ry - 10, s);
    return seat;
  };
  const fruitArc = (t, t0, x0, y0, x1, y1) => { const p = prog(t, t0, t0 + 0.8, E.lin); if (p <= 0 || p >= 1) return; k.fruit(lerp(x0, x1, p), lerp(y0, y1, p) - Math.sin(p * Math.PI) * 220, 1.3); };
  const water = (t, ry) => { k.river(ry, 1920 - ry, t); };
  const mid = (t, ry = 1000) => { // middle of the river, banks far away
    k.sky('#f4c98f', '#fbe9c8', ry);
    k.sun(840, 300, 60);
    k.layer(8, 0.3, t, () => { k.hills(ry - 10, '#b9b08a', 40, 5); for (let i = 0; i < 9; i++) k.palm(30 + i * 130, ry, 160 + (i % 3) * 30, 0.08 * (i % 2 ? 1 : -1), '#8e9873', t); });
    water(t, ry);
  };
  return {
    b1(k, t, d) {
      const tilt = 1 - prog(t, 0.3, 2.4, E.inOut);   // opening move: camera tilts down from the treetop and pulls back
      k.with({ scale: 1 + 1.3 * tilt, cx: 420, cy: 420 }, () => {
        const seat = bank(t);
        k.birds(t, 3, 120, 260);
        k.monkey(seat.sitX, seat.sitY, 0.95, { t, wave: true, mood: 'happy' });
      });
      k.title('കുരങ്ങനും മുതലയും', 'പഞ്ചതന്ത്രം കഥ', t, -1, 1000);
    },
    b2(k, t, d) {
      const seat = bank(t);
      const cx = lerp(-300, 170, prog(t, 0, 2.4, E.inOut));
      k.croc(cx, 1330, 1.05, { t, look: 0.6 });
      k.ripple(cx + 100, 1345, 300, t);
      const th = k.at('എറിഞ്ഞു');
      k.monkey(seat.sitX, seat.sitY, 0.95, { t, hold: t < th, armsUp: t > th && t < th + 0.5, look: -0.5 });
      fruitArc(t, th, seat.sitX + 60, seat.sitY - 60, cx + 280, 1300);
      fruitArc(t, th + 0.35, seat.sitX + 60, seat.sitY - 60, cx + 220, 1310);
    },
    b3(k, t, d) {
      const seat = bank(t, { treeX: 900, s: 1.35 });
      k.monkey(seat.sitX, seat.sitY, 1.0, { t, mouth: 0.3 + 0.3 * Math.abs(Math.sin(t * 5)), mood: 'happy', look: -0.6 });
      const away = prog(t, k.at('കൊണ്ടുപോയി') - 0.3, d, E.inOut);
      k.croc(lerp(200, -560, away), 1330, 1.05, { t, mouth: away > 0 ? 0 : 0.25 + 0.25 * Math.abs(Math.sin(t * 5)), look: 0.6 });
      if (away > 0) k.fruit(lerp(200, -560, away) + 300, 1280, 1.5);
      // hearts of friendship
      for (let i = 0; i < 3; i++) { const p = ((t * 0.5 + i / 3) % 1); k.with({ a: 1 - p }, () => k.text('♥', 420 + i * 70, 1080 - p * 280, { size: 60, color: '#e8657b' })); }
    },
    b4(k, t, d) {
      // crocodile home: muddy bank by the reeds, wife on the left, husband right
      k.sky('#f0c48c', '#f8e4c0', 1100);
      k.layer(6, 0.3, t, () => { k.hills(1080, '#a99a76', 90, 7); for (let i = 0; i < 6; i++) k.palm(80 + i * 190, 1090, 300, 0.1, '#7f8a63', t); });
      k.river(1100, 820, t);
      ctx2(k, t);
      const wifeTalk = t > k.at('ഇത്ര') - 0.05;
      k.with({ flip: true, cx: 880 }, () => k.croc(880, 1260, 0.95, { t, wife: true, body: false, mouth: wifeTalk ? k.talk(t) : 0, mood: t > k.at('മധുരമായിരിക്കും') ? 'sly' : 'happy', look: 0.4 }));
      k.croc(200, 1270, 0.95, { t, body: false, mood: wifeTalk ? 'sad' : 'happy', look: 0.6 });
      k.fruit(545, 1150, 1.6);
    },
    b5(k, t, d) {
      const seat = bank(t, { treeX: 760 });
      k.with({ blur: 0 }, () => k.monkey(seat.sitX, seat.sitY, 0.95, { t, look: -0.4, mood: 'happy' }));
      k.croc(250, 1360, 1.3, { t, mouth: k.talk(t), mood: 'happy', look: 0.7 });
    },
    b6(k, t, d) {
      mid(t);
      const x = lerp(470, 590, prog(t, 0, d, E.lin));
      k.croc(x, 1290, 1.15, { t, mood: t > k.at('സത്യം') ? 'sly' : 'happy', look: 0.4 });
      k.monkey(x - 320, 1250, 0.8, { t, mood: 'happy', wave: t < 2.5 });
      k.ripple(x - 200, 1305, 420, t); k.ripple(x + 160, 1310, 260, t + 0.3);
    },
    b7(k, t, d) {
      mid(t, 900);
      k.layer(5, 0.5, t, () => k.monkey(170, 1080, 0.75, { t, mood: prog(t, 0.6, 0.9) > 0.5 ? 'scared' : 'happy', blink: 0 }));
      k.croc(500, 1330, 1.4, { t, body: false, mouth: k.talk(t), mood: 'sly', look: -0.5 });
    },
    b8(k, t, d) {
      mid(t, 1000);
      const idea = k.at('ബുദ്ധി');
      k.monkey(540, 1400, 1.55, { t, mood: t < idea ? 'scared' : 'idea', look: t < idea ? 0.5 : -0.3, blink: t < idea ? 0 : undefined });
      if (t > idea) { const a = prog(t, idea, idea + 0.4, E.back); k.with({ a: Math.min(1, a), scale: a, cx: 820, cy: 520 }, () => { k.ball(820, 520, 80, 80, '#ffe27a'); k.text('!', 820, 525, { size: 110, color: '#a0521e' }); }); }
    },
    b9(k, t, d) {
      mid(t);
      k.croc(560, 1300, 1.15, { t, mood: 'happy', look: -0.2 });
      k.monkey(260, 1260, 0.95, { t, mouth: k.talk(t), mood: 'scared', armsUp: t < 1.2, look: 0.6 });
      k.ripple(380, 1315, 380, t);
    },
    b10(k, t, d) {
      const seat = bank(t);
      const back = prog(t, 0, k.at('ചാടി') - 0.1, E.inOut), jump = prog(t, k.at('ചാടി'), k.at('ചാടി') + 0.9, E.inOut);
      const cx = lerp(-260, 170, back);
      k.croc(cx, 1330, 1.05, { t, look: 0.5 });
      const sx = cx - 230, sy = 1290;
      const mx = lerp(sx, seat.sitX, jump), my = lerp(sy, seat.sitY, jump) - Math.sin(jump * Math.PI) * 300;
      k.monkey(mx, my, lerp(0.8, 0.95, jump), { t, mood: jump > 0.95 ? 'happy' : 'scared', armsUp: jump > 0 && jump < 1 });
    },
    b11(k, t, d) {
      const seat = bank(t, { treeX: 900, s: 1.35 });
      k.monkey(seat.sitX, seat.sitY + 20, 1.05, { t, mouth: k.talk(t), mood: 'happy', look: -0.6 });
      k.croc(150, 1350, 1.1, { t, mood: 'sad', look: 0.6 });
    },
    b12(k, t, d) {
      const seat = bank(t);
      k.monkey(330, 1215, 0.9, { t, wave: true, mood: 'happy' });
      k.panel(110, 150, 860, 520, t, 0.1, (x, y, w) => {
        k.text('ഗുണപാഠം', x + w / 2, y + 95, { size: 84, color: '#a0521e' });
        k.text('ആപത്തിൽ പേടിക്കാതെ', x + w / 2, y + 220, { size: 54 });
        k.text('ബുദ്ധിയോടെ ചിന്തിക്കാം', x + w / 2, y + 295, { size: 54 });
        k.text('കൂട്ടുകാരെ ശ്രദ്ധിച്ച്', x + w / 2, y + 390, { size: 54 });
        k.text('തിരഞ്ഞെടുക്കാം', x + w / 2, y + 455, { size: 54 });
      });
      const sp = prog(t, k.at('subscribe') - 0.2, k.at('subscribe') + 0.3, E.back);
      k.with({ a: Math.min(1, sp), scale: sp, cx: 540, cy: 1110 }, () => { k.ctx.beginPath(); k.ctx.roundRect(330, 1068, 420, 84, 42); k.ctx.fillStyle = '#d9342b'; k.ctx.fill(); k.text('SUBSCRIBE', 540, 1112, { size: 46, color: '#ffffff', fam: 'ui', weight: 800 }); });
    },
  };
};
// reeds and a mud mound for the crocodile home
function ctx2(k, t) {
  const c = k.ctx;
  c.fillStyle = k.vgrad(1150, 1300, ['#9a7650', '#7d5c3c']); c.beginPath(); c.moveTo(0, 1300); c.quadraticCurveTo(540, 1110, 1080, 1300); c.closePath(); c.fill();
  for (let i = 0; i < 14; i++) { const x = 30 + i * 80 + (i % 2) * 20, h = 170 + (i % 3) * 50; c.strokeStyle = i % 2 ? '#6f8a4a' : '#7f9a55'; c.lineWidth = 9; c.lineCap = 'round'; c.beginPath(); c.moveTo(x, 1190); c.quadraticCurveTo(x + 10 + Math.sin(t + i) * 8, 1190 - h / 2, x + Math.sin(t * 0.9 + i) * 16, 1190 - h); c.stroke(); }
  k.lotus(120, 1560, 1.4); k.lotus(960, 1600, 1.2);
}
