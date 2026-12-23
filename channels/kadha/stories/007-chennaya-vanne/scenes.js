// Story 007 ചെന്നായ വന്നേ! (Aesop: The Boy Who Cried Wolf), storyflat style. Gentle: the sheep scatter and are all found safe.
export default (k) => {
  const { prog, lerp, E } = k;
  const GY = 1290;
  const hill = (t, o = {}) => {
    k.sky(o.top || '#f6cf96', o.bot || '#fbecd0', GY);
    k.sun(o.sx ?? 840, o.sy ?? 300, 64); k.cloud(200 + t * 6, 220, 0.8, 0.7);
    k.layer(7, 0.3, t, () => { k.hills(GY - 80, '#b7b088', 90, 7); k.house(150, GY - 120, 0.45); for (let i = 0; i < 5; i++) k.tree(760 + i * 90, GY - 110, 0.35, { fruit: false, col: '#5c7a4a' }); });
    k.ground(GY - 60, '#a6bd6e', '#86a056');
    k.layer(3, 0.6, t, () => k.bush(960, GY - 40, 240, '#6e8f55'));
  };
  const boy = (t, x, s, o = {}) => k.person(x, GY + 20, s, { t, mustache: false, top: '#4a8fd6', ...o });
  const flock = (t, n = 4, x0 = 520, run = 0) => { for (let i = 0; i < n; i++) { const dx = run * (i % 2 ? 1 : -1) * (300 + i * 60); k.sheep(x0 + (i % 2) * 170 + Math.floor(i / 2) * 90 + dx, GY + 10 - (i % 2) * 40, 0.85, { t, ph: i, run: run > 0, mood: run > 0 ? 'scared' : 'happy', look: i % 2 ? 0.3 : -0.2 }); } };
  return {
    b1(k, t, d) {
      const pull = 1 - prog(t, 0.3, 2.6, E.inOut);
      k.with({ scale: 1 + 0.9 * pull, cx: 330, cy: 860 }, () => { hill(t); flock(t); boy(t, 300, 0.7, { look: 0.4 }); });
      k.title('ചെന്നായ വന്നേ!', 'ഈസോപ്പ് കഥ', t, 0.8, 330);
    },
    b2(k, t, d) {
      hill(t); flock(t);
      const idea = prog(t, k.at('വിചാരിച്ചു') - 0.3, k.at('വിചാരിച്ചു') + 0.2, E.back);
      boy(t, 320, 0.75, { mood: idea > 0 ? 'sly' : 'sad', look: 0.3 });
      if (idea > 0) k.with({ a: Math.min(1, idea), scale: idea, cx: 420, cy: 720 }, () => k.text('💡', 420, 720, { size: 100 }));
    },
    b3(k, t, d) {
      hill(t);
      k.with({ scale: 1.5, cx: 400, cy: 1000 }, () => { flock(t, 2, 640); boy(t, 380, 0.75, { mood: 'sly', armsUp: true, mouth: k.talk(t), look: 0.2 }); });
    },
    b4(k, t, d) {
      hill(t); flock(t, 4, 600);
      boy(t, 760, 0.65, { mood: 'sly', look: -0.4 });
      const run = prog(t, 0.2, k.at('ഇല്ല') - 0.3, E.inOut);
      [['#d98a3a', 0], ['#7a9a4a', 1], ['#c25a6a', 2]].forEach(([c, i]) => k.person(lerp(-200 + i * 120, 140 + i * 140, run), GY + 20, 0.68, { t, top: c, mood: run >= 1 ? 'angry' : 'scared', mouth: run < 1 ? 0.4 : 0, look: 0.5 }));
    },
    b5(k, t, d) {
      hill(t);
      k.with({ scale: 1.5, cx: 520, cy: 1000 }, () => { boy(t, 520, 0.75, { mood: 'happy', mouth: k.talk(t), armsUp: Math.sin(t * 6) > 0, look: 0 }); });
    },
    b6(k, t, d) {
      hill(t);
      k.person(360, GY + 20, 0.95, { t, top: '#d98a3a', mood: 'angry', mouth: k.talk(t), armR: -1.0, look: 0.5 });
      boy(t, 760, 0.65, { mood: 'sad', look: -0.5 });
    },
    b7(k, t, d) {
      hill(t, { top: '#f2c58d' }); flock(t, 4, 600);
      boy(t, 780, 0.65, { mood: 'sly', armsUp: t < k.at('പറ്റിക്കപ്പെട്ടു') - 1.5, mouth: t < 2 ? k.talk(t) : 0, look: -0.4 });
      const run = prog(t, 1.0, k.at('പറ്റിക്കപ്പെട്ടു'), E.inOut);
      [['#d98a3a', 0], ['#7a9a4a', 1]].forEach(([c, i]) => k.person(lerp(-200 + i * 120, 180 + i * 160, run), GY + 20, 0.68, { t, top: c, mood: run >= 1 ? 'sad' : 'scared', look: 0.5 }));
    },
    b8(k, t, d) {
      hill(t, { top: '#e9a978', bot: '#f6d8b0', sy: 520 }); flock(t, 4, 420);
      const wx = lerp(1250, 860, prog(t, k.at('വന്നു') - 1.2, k.at('വന്നു') + 0.3, E.out));
      k.wolf(wx, GY + 10, 0.9, { t, walk: true, look: -0.2 });
      boy(t, 200, 0.65, { mood: t > k.at('വന്നു') ? 'scared' : 'happy', look: 0.6 });
    },
    b9(k, t, d) {
      hill(t, { top: '#e9a978', bot: '#f6d8b0', sy: 520 });
      k.with({ scale: 1.45, cx: 380, cy: 1000 }, () => { boy(t, 360, 0.75, { mood: 'scared', armsUp: true, mouth: k.talk(t), look: 0.5 }); k.wolf(700, GY + 10, 0.8, { t, look: -0.3 }); });
    },
    b10(k, t, d) {
      hill(t, { top: '#e9a978', bot: '#f6d8b0', sy: 520 });
      k.house(160, GY - 40, 0.55);
      const sc = prog(t, k.at('ഓടിപ്പോയി') - 0.6, k.at('ഓടിപ്പോയി') + 1.2, E.inOut);
      flock(t, 4, 520, sc);
      k.wolf(lerp(900, 1250, prog(t, k.at('ഓടിപ്പോയി') + 0.6, d, E.inOut)), GY + 10, 0.9, { t, walk: true, look: 0.4 });
      boy(t, 420, 0.65, { mood: 'sad', look: 0.4 });
    },
    b11(k, t, d) {
      hill(t);
      const found = prog(t, k.at('കണ്ടെത്തി') - 1.5, k.at('കണ്ടെത്തി'), E.inOut);
      flock(t, 4, 540, 1 - found);
      [['#d98a3a', 0], ['#7a9a4a', 1]].forEach(([c, i]) => k.person(140 + i * 120, GY + 20, 0.62, { t, top: c, mood: 'happy', look: 0.5 }));
      boy(t, 400, 0.68, { mood: found < 0.5 ? 'sad' : 'happy', look: 0.4 });
    },
    b12(k, t, d) {
      hill(t);
      flock(t, 4, 560);
      boy(t, 300, 0.62, { mood: 'idea', look: 0.4 });
      k.panel(110, 150, 860, 500, t, 0.1, (x, y, w) => {
        k.text('ഗുണപാഠം', x + w / 2, y + 95, { size: 84, color: '#a0521e' });
        k.text('എപ്പോഴും', x + w / 2, y + 240, { size: 64, color: '#a0521e' });
        k.text('സത്യം മാത്രം', x + w / 2, y + 330, { size: 58 });
        k.text('പറയുക', x + w / 2, y + 410, { size: 58 });
      });
      const sp = prog(t, k.at('subscribe') - 0.2, k.at('subscribe') + 0.3, E.back);
      k.with({ a: Math.min(1, sp), scale: sp, cx: 540, cy: 1110 }, () => { k.ctx.beginPath(); k.ctx.roundRect(330, 1068, 420, 84, 42); k.ctx.fillStyle = '#d9342b'; k.ctx.fill(); k.text('SUBSCRIBE', 540, 1112, { size: 46, color: '#ffffff', fam: 'ui', weight: 800 }); });
    },
  };
};
