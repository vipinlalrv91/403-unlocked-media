// Story 010 ആമയും അരയന്നങ്ങളും (Panchatantra: the Talkative Tortoise), storyflat style. Gentle ending: lands in hay.
export default (k) => {
  const { prog, lerp, E } = k;
  const land = (t, o = {}) => {
    const gy = o.gy ?? 1260;
    k.sky(o.top || '#f3cf98', '#fbeccf', gy);
    k.sun(840, 300, 64);
    k.cloud(200 + t * 6, 220, 0.8, 0.7);
    k.layer(7, 0.3, t, () => { k.hills(gy - 30, '#b7b088', 80, 4); for (let i = 0; i < 7; i++) k.palm(60 + i * 160, gy - 20, 300 + (i % 3) * 40, (i % 2 ? 0.1 : -0.1), '#7d8a66', t); });
    k.ground(gy, o.g1 || '#9cb36a', o.g2 || '#7f9550');
  };
  const air = (t, dx = 0) => { // high in the sky, ground far below
    k.sky('#9fd0ea', '#e6f3f7', 1920);
    k.cloud((200 - t * 120 + dx) % 1400 + 100, 380, 1.1, 0.9); k.cloud((900 - t * 160 + dx) % 1400 - 100, 1250, 1.3, 0.9); k.cloud((600 - t * 90 + dx) % 1400, 820, 0.8, 0.8);
  };
  const trio = (t, cx, cy, s, o = {}) => { // two swans holding a stick, tortoise biting the middle
    const sw = 260 * s, bob = Math.sin(t * 3) * 10;
    k.stick(cx - sw, cy - 70 * s + bob, cx + sw, cy - 70 * s + bob, 18 * s);
    k.swan(cx - sw - 150 * s, cy - 10 * s + bob, s * 0.9, { t, fly: true, ph: 0 });
    k.swan(cx + sw - 160 * s, cy - 30 * s + bob, s * 0.9, { t, fly: true, ph: 1.3 });
    if (!o.noTurtle) k.tortoise(cx - 60 * s, cy + 220 * s + bob, s * 0.7, { t, hang: true, bite: !o.open, mouth: o.open ? 1 : 0, mood: o.mood || 'happy' });
  };
  return {
    b1(k, t, d) {
      const pull = 1 - prog(t, 0.3, 2.4, E.inOut);
      k.with({ scale: 1 + 1.1 * pull, cx: 560, cy: 1100 }, () => { land(t); k.pond(540, 1380, 420, 120, 0, t); k.tortoise(560, 1300, 1.0, { t, mouth: k.talk(t) || Math.abs(Math.sin(t * 6)) * 0.6, mood: 'happy' }); });
      k.title('ആമയും അരയന്നങ്ങളും', 'പഞ്ചതന്ത്രം കഥ', t, -1, 420);
    },
    b2(k, t, d) {
      const dry = prog(t, k.at('വേനലിൽ'), k.at('വറ്റിപ്പോയി') + 0.5);
      land(t, { top: dry > 0.5 ? '#f0b87a' : '#f3cf98', g1: dry > 0.5 ? '#c2b56a' : '#9cb36a' });
      k.pond(540, 1400, 440, 130, dry, t);
      k.swan(250, 1240, 0.8, { t, look: 0.4 }); k.with({ flip: true, cx: 860 }, () => k.swan(860, 1240, 0.8, { t: t + 1, look: 0.4 }));
      k.tortoise(540, 1380, 0.75, { t, mood: dry > 0.5 ? 'sad' : 'happy' });
    },
    b3(k, t, d) {
      land(t, { top: '#f0b87a', g1: '#c2b56a' }); k.pond(540, 1420, 440, 130, 1, t);
      k.with({ flip: true, cx: 760 }, () => k.swan(760, 1180, 1.25, { t, mouth: k.talk(t), look: 0.4 }));
      k.tortoise(260, 1360, 0.7, { t, mood: 'sad', look: 0.4 });
    },
    b4(k, t, d) {
      land(t, { top: '#f0b87a', g1: '#c2b56a' }); k.pond(540, 1420, 440, 130, 1, t);
      k.tortoise(480, 1400, 1.35, { t, mouth: k.talk(t), mood: 'sad', look: 0.5 });
      k.layer(4, 0.5, t, () => k.with({ flip: true, cx: 920 }, () => k.swan(920, 1060, 0.7, { t, look: 0.4 })));
    },
    b5(k, t, d) {
      land(t, { top: '#f0b87a', g1: '#c2b56a' });
      k.stick(160, 1120, 920, 1120, 22);
      k.with({ flip: true, cx: 880 }, () => k.swan(880, 960, 1.0, { t, mouth: k.talk(t), look: 0.4 }));
      k.tortoise(480, 1380, 0.95, { t, mood: 'idea', look: 0.4, mouth: t > k.at('വായ') ? 0 : 0.2 });
    },
    b6(k, t, d) {
      const up = prog(t, 0, 2.5, E.inOut);
      if (up < 1) k.with({ a: 1 - up }, () => land(t, { top: '#f0b87a', g1: '#c2b56a' }));
      k.with({ a: up }, () => air(t));
      trio(t, 560, lerp(1250, 820, up), 1.0);
    },
    b7(k, t, d) {
      land(t, { gy: 1250 });
      k.layer(2, 0.4, t, () => trio(t, 560 + Math.sin(t * 0.4) * 60, 430, 0.55));
      [[200, 1420, 0.65], [520, 1440, 0.7], [850, 1420, 0.65]].forEach(([x, y, s], i) => k.monkey(x, y, s, { t: t + i, mood: 'happy', armsUp: Math.sin(t * 4 + i) > 0, mouth: 0.4 + 0.5 * Math.abs(Math.sin(t * 7 + i)), look: -0.3 }));
    },
    b8(k, t, d) {
      air(t);
      const open = t > k.at('തുറന്നു') - 0.1;
      trio(t, 540, 760, 1.25, { mood: 'angry', open });
    },
    b9(k, t, d) {
      air(t);
      const f = prog(t, k.at('അയ്യോ') - 0.2, d + 0.6, E.inOut);
      trio(t, 540, 760 - f * 300, 1.25, { noTurtle: true });
      k.tortoise(480, 1120 + f * 900, 0.9, { t, mood: 'scared', mouth: k.talk(t) || 0.8 });
    },
    b10(k, t, d) {
      land(t);
      k.hay(560, 1360, 1.2);
      const f = prog(t, 0, 1.0, E.in || ((x) => x * x));
      if (f < 1) k.tortoise(560, lerp(-200, 1200, f), 0.8, { t, mood: 'scared', mouth: 1 });
      else k.with({ a: 1 }, () => k.tortoise(560, 1215, 0.8, { t, mood: t > k.at('പറ്റിയില്ല') ? 'happy' : 'scared', look: -0.3 }));
      k.splash(560, 1150, prog(t, 0.95, 1.8), 1.0);
      k.layer(3, 0.5, t, () => { const g = prog(t, k.at('ദൂരെ') - 0.5, d); k.swan(lerp(700, 1200, g), lerp(300, 160, g), 0.3, { t, fly: true }); k.swan(lerp(820, 1320, g), lerp(320, 180, g), 0.3, { t, fly: true, ph: 1 }); });
    },
    b11(k, t, d) {
      land(t); k.hay(780, 1340, 0.9);
      k.tortoise(400, 1380, 1.25, { t, mood: 'idea', mouth: 0, look: 0.2 });
      k.with({ a: prog(t, 1.0, 1.6) }, () => k.text('🤫', 760, 780, { size: 140 }));
    },
    b12(k, t, d) {
      land(t);
      k.tortoise(330, 1330, 0.8, { t, mood: 'happy', walk: true });
      k.panel(110, 150, 860, 520, t, 0.1, (x, y, w) => {
        k.text('ഗുണപാഠം', x + w / 2, y + 95, { size: 84, color: '#a0521e' });
        k.text('സംസാരിക്കേണ്ട സമയം', x + w / 2, y + 230, { size: 54 });
        k.text('അറിയണം,', x + w / 2, y + 300, { size: 54 });
        k.text('മിണ്ടാതിരിക്കേണ്ട', x + w / 2, y + 395, { size: 54, color: '#a0521e' });
        k.text('സമയവും', x + w / 2, y + 462, { size: 54, color: '#a0521e' });
      });
      const sp = prog(t, k.at('subscribe') - 0.2, k.at('subscribe') + 0.3, E.back);
      k.with({ a: Math.min(1, sp), scale: sp, cx: 540, cy: 1110 }, () => { k.ctx.beginPath(); k.ctx.roundRect(330, 1068, 420, 84, 42); k.ctx.fillStyle = '#d9342b'; k.ctx.fill(); k.text('SUBSCRIBE', 540, 1112, { size: 46, color: '#ffffff', fam: 'ui', weight: 800 }); });
    },
  };
};
