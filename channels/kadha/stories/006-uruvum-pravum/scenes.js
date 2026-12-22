// Story 006 ഉറുമ്പും പ്രാവും (Aesop: the Ant and the Dove), storyflat style. Gentle: a tiny nibble, the dove flies away safe.
export default (k) => {
  const { prog, lerp, E } = k;
  const GY = 1240;
  const set = (t, o = {}) => { // sky, hills, bank with the tree on the right, river below
    k.sky(o.top || '#f6cf96', o.bot || '#fbecd0', GY);
    k.sun(220, 300, 64); k.cloud(620 + t * 6, 200, 0.8, 0.7);
    k.layer(7, 0.3, t, () => { k.hills(GY - 120, '#b7b088', 80, 4); for (let i = 0; i < 7; i++) k.palm(60 + i * 160, GY - 110, 280 + (i % 3) * 40, (i % 2 ? 0.1 : -0.1), '#7d8a66', t); });
    k.ground(GY - 140, '#9cb36a', '#7f9550');
    k.layer(3, 0.6, t, () => k.bush(140, GY - 120, 260, '#6e8f55'));
    const seat = k.tree(800, GY - 40, 0.9, { fruit: false });
    k.river(GY + 20, 1920 - GY - 20, t);
    k.bank(GY - 10, '#8d6e4c', '#7e9a58');
    return seat;
  };
  const sea = (t) => { k.sky('#f6cf96', '#fbecd0', 820); k.layer(8, 0.3, t, () => { k.hills(820, '#b7b088', 40, 3); for (let i = 0; i < 9; i++) k.palm(30 + i * 130, 820, 160 + (i % 3) * 30, 0.08, '#8e9873', t); }); k.river(820, 1100, t); };
  const perch = (seat) => [seat.sitX + 60, seat.sitY - 52];
  return {
    b1(k, t, d) {
      const pull = 1 - prog(t, 0.3, 2.6, E.inOut);
      k.with({ scale: 1 + 1.1 * pull, cx: 560, cy: 760 }, () => {
        const seat = set(t); const [px, py] = perch(seat);
        k.dove(px, py, 0.7, { t, look: -0.2 });
        k.ant(380, GY - 20, 0.85, { t, look: 0.5 });
      });
      k.title('ഉറുമ്പും പ്രാവും', 'ഈസോപ്പ് കഥ', t, 0.8, 330);
    },
    b2(k, t, d) {
      const seat = set(t); const [px, py] = perch(seat);
      k.dove(px, py, 0.7, { t });
      const tf = k.at('വീണു'), f = prog(t, tf - 0.3, tf + 0.4, E.inOut);
      const x = lerp(120, 430, prog(t, 0, tf - 0.4, E.inOut));
      if (f <= 0) k.ant(x, GY - 20, 0.85, { t, walk: t < tf - 0.4 });
      else { k.ant(lerp(430, 470, f), lerp(GY - 20, GY + 110, f) - Math.sin(f * Math.PI) * 80, 0.85, { t, mood: 'scared', swim: f >= 1, mouth: 0.6 }); k.splash(470, GY + 110, prog(t, tf + 0.3, tf + 1.1, E.lin), 0.6); }
    },
    b3(k, t, d) {
      sea(t);
      k.ripple(540, 1130, 260, t);
      k.ant(540, 1120, 2.2, { t, mood: 'scared', swim: true, mouth: k.talk(t), look: 0.2 });
    },
    b4(k, t, d) {
      const seat = set(t); const [px, py] = perch(seat);
      const tl = k.at('ഇല'), drop = prog(t, tl + 0.6, tl + 1.8, E.inOut);
      k.dove(px, py, 0.7, { t, leaf: t > tl - 0.2 && drop <= 0, look: -0.6 });
      k.ripple(470, GY + 120, 80, t); k.ant(470, GY + 110, 0.85, { t, mood: 'scared', swim: true });
      if (drop > 0) k.leaf(lerp(px + 60, 560, drop) + Math.sin(drop * 9) * 40, lerp(py, GY + 120, drop), 0.6, Math.sin(drop * 7) * 0.5);
    },
    b5(k, t, d) {
      k.sky('#f6cf96', '#fbecd0', 1920);
      k.layer(6, 0.3, t, () => { for (let i = 0; i < 6; i++) k.ball(120 + i * 180, 300 + (i % 2) * 120, 200, 170, '#6f9a58', 0, 0.07); });
      k.stick(0, 1140, 900, 1100, 40);
      k.dove(560, 1010, 2.2, { t, mouth: k.talk(t), look: 0.3 });
    },
    b6(k, t, d) {
      const seat = set(t); const [px, py] = perch(seat);
      k.dove(px, py, 0.7, { t, look: -0.6 });
      const tr = k.at('രക്ഷപ്പെട്ടു'), ride = prog(t, 0.6, tr - 0.2, E.inOut), hop = prog(t, tr - 0.2, tr + 0.4, E.out);
      const lx = lerp(560, 300, ride), ly = lerp(GY + 120, GY + 40, ride) + Math.sin(t * 3) * 6;
      k.leaf(lx, ly, 0.6, 0);
      if (hop <= 0) k.ant(lx, ly - 6, 0.85, { t, mood: ride > 0.6 ? 'happy' : 'scared' });
      else k.ant(lerp(lx, 240, hop), lerp(ly - 6, GY - 20, hop) - Math.sin(hop * Math.PI) * 60, 0.85, { t });
    },
    b7(k, t, d) {
      k.with({ scale: 1.8, cx: 330, cy: 1150 }, () => { const seat = set(t); const [px, py] = perch(seat); k.dove(px, py, 0.7, { t, look: -0.6 }); k.ant(330, GY - 20, 0.85, { t, mouth: k.talk(t), look: 0.7 }); });
    },
    b8(k, t, d) {
      const seat = set(t); const [px, py] = perch(seat);
      k.dove(px, py, 0.7, { t, look: 0.3 });
      const hx = lerp(-160, 300, prog(t, 0.6, k.at('പ്ലാൻ'), E.inOut));
      k.person(hx, GY + 10, 0.72, { t, mood: 'sly', top: '#5d7f45', net: true, look: 0.6 });
      k.ant(560, GY - 20, 0.8, { t, look: -0.6, mood: prog(t, k.at('പ്ലാൻ'), k.at('പ്ലാൻ') + 0.2) > 0 ? 'scared' : 'happy' });
    },
    b9(k, t, d) {
      const seat = set(t); const [px, py] = perch(seat);
      k.dove(px, py, 0.7, { t, look: 0.3 });
      k.person(300, GY + 10, 0.72, { t, mood: 'sly', top: '#5d7f45', net: true, hold: true, netRot: 0.35 + Math.sin(t * 1.5) * 0.05, look: 0.6 });
      const tk = k.at('കടി'), ax = lerp(620, 345, prog(t, 0.2, tk - 0.1, E.inOut));
      k.ant(ax, GY - 4, 0.6, { t, walk: t < tk - 0.1, mood: 'angry', look: -0.6 });
      const pop = prog(t, tk, tk + 0.3, E.back); if (pop > 0) k.with({ a: Math.min(1, pop), scale: pop, cx: 380, cy: GY - 90 }, () => k.text('!', 380, GY - 90, { size: 110, color: '#d9342b' }));
    },
    b10(k, t, d) {
      k.with({ scale: 1.5, cx: 320, cy: 1000 }, () => {
        const seat = set(t); const [px, py] = perch(seat);
        k.dove(px, py, 0.7, { t, mood: 'scared', look: -0.4 });
        k.with({ a: 1 }, () => k.net(560, GY - 10, 0.7, 1.4));
        const jump = Math.abs(Math.sin(t * 6)) * 50;
        k.person(300, GY + 10 - jump, 0.72, { t, mood: 'scared', top: '#5d7f45', armsUp: true, mouth: k.talk(t), look: 0.2 });
        k.ant(390, GY - 4, 0.6, { t, look: 0.4 });
      });
    },
    b11(k, t, d) {
      const seat = set(t); const [px, py] = perch(seat);
      const tf = k.at('പറന്നുപോയി'), fl = prog(t, tf - 0.4, tf + 1.6, E.inOut), tc = k.at('കൂട്ടുകാരായി'), back = prog(t, tc - 1.2, tc + 0.2, E.inOut);
      if (back <= 0) k.dove(lerp(px, 1000, fl), lerp(py, 150, fl), lerp(0.7, 0.35, fl), { t, fly: fl > 0 });
      else k.dove(lerp(900, 520, back), lerp(200, GY - 60, back), lerp(0.4, 0.6, back), { t, fly: back < 1, look: -0.5 });
      const leave = prog(t, tf + 0.6, tf + 3.2, E.inOut);
      if (leave < 1) k.person(lerp(300, -200, leave), GY + 10, 0.72, { t, mood: 'sad', top: '#5d7f45', look: -0.6 });
      k.ant(360, GY - 4, 0.8, { t, look: 0.5 });
    },
    b12(k, t, d) {
      set(t);
      k.ant(400, GY - 10, 0.95, { t, look: 0.6 }); k.dove(640, GY - 60, 0.7, { t, look: -0.5 });
      k.panel(110, 150, 860, 500, t, 0.1, (x, y, w) => {
        k.text('ഗുണപാഠം', x + w / 2, y + 95, { size: 84, color: '#a0521e' });
        k.text('നല്ല സഹായം', x + w / 2, y + 240, { size: 64, color: '#a0521e' });
        k.text('ഒരിക്കലും', x + w / 2, y + 330, { size: 58 });
        k.text('വെറുതെയാവില്ല', x + w / 2, y + 410, { size: 58 });
      });
      const sp = prog(t, k.at('subscribe') - 0.2, k.at('subscribe') + 0.3, E.back);
      k.with({ a: Math.min(1, sp), scale: sp, cx: 540, cy: 1110 }, () => { k.ctx.beginPath(); k.ctx.roundRect(330, 1068, 420, 84, 42); k.ctx.fillStyle = '#d9342b'; k.ctx.fill(); k.text('SUBSCRIBE', 540, 1112, { size: 46, color: '#ffffff', fam: 'ui', weight: 800 }); });
    },
  };
};
