// Story 005 സ്വർണ്ണമുട്ടയിടുന്ന താറാവ് (Aesop: the Goose that Laid the Golden Eggs), storyflat style. Gentle: the bird flies away.
export default (k) => {
  const { prog, lerp, E } = k;
  const farm = (t, o = {}) => {
    const gy = 1280;
    k.sky(o.top || '#f6cf96', o.bot || '#fbecd0', gy);
    k.sun(840, 300, 64); k.cloud(200 + t * 6, 220, 0.8, 0.7);
    k.layer(7, 0.3, t, () => { k.hills(gy - 30, '#b7b088', 80, 11); for (let i = 0; i < 7; i++) k.palm(60 + i * 160, gy - 20, 300 + (i % 3) * 40, (i % 2 ? 0.1 : -0.1), '#7d8a66', t); });
    k.ground(gy, '#9cb36a', '#7f9550');
    if (o.house !== false) k.layer(2.5, 0.5, t, () => k.house(o.hx ?? 820, gy - 20, 0.7));
  };
  const duck = (t, x, y, s, o = {}) => k.swan(x, y, s, { t, ...o });
  return {
    b1(k, t, d) {
      const pull = 1 - prog(t, 0.3, 2.4, E.inOut);
      k.with({ scale: 1 + 0.9 * pull, cx: 430, cy: 640 }, () => { farm(t); k.person(300, 1300, 0.9, { t, mood: 'happy', towel: true }); duck(t, 620, 1230, 0.8, { look: -0.3 }); });
      k.title('സ്വർണ്ണമുട്ടയിടുന്ന താറാവ്', 'ഈസോപ്പ് കഥ', t, -1, 340);
    },
    b2(k, t, d) {
      farm(t, { house: false });
      k.nest(540, 1330, 1.6);
      const show = prog(t, k.at('സ്വർണ്ണമുട്ട!') - 0.4, k.at('സ്വർണ്ണമുട്ട!') + 0.3, E.back);
      duck(t, lerp(540, 820, show), lerp(1230, 1180, show), 0.9, { look: -0.4 });
      if (show > 0) k.with({ a: Math.min(1, show), scale: show, cx: 540, cy: 1270 }, () => k.egg(540, 1270, 1.8, true, t));
    },
    b3(k, t, d) {
      farm(t, { house: false });
      k.person(420, 1290, 1.15, { t, mood: 'happy', mouth: k.talk(t), armsUp: true, look: 0.3 });
      k.egg(780, 760, 2.2, true, t);
    },
    b4(k, t, d) {
      farm(t);
      k.nest(330, 1330, 1.2); duck(t, 330, 1230, 0.7, { look: 0.4 });
      const n = Math.min(5, Math.floor(prog(t, 0.2, d - 0.5, E.lin) * 6));
      for (let i = 0; i < n; i++) k.egg(560 + (i % 3) * 110, 1250 - Math.floor(i / 3) * 100, 0.9, true, t + i);
      k.coins(860, 1320, 6, 1.2);
    },
    b5(k, t, d) {
      farm(t);
      k.person(380, 1300, 1.0, { t, mood: 'sly', look: 0.5 });
      k.egg(700, 1230, 1.2, true, t);
      k.with({ a: prog(t, k.at('അത്യാഗ്രഹം'), k.at('അത്യാഗ്രഹം') + 0.5) }, () => { for (let i = 0; i < 6; i++) k.egg(560 + (i % 3) * 120, 660 + Math.floor(i / 3) * 120, 0.7, true, t + i); });
    },
    b6(k, t, d) {
      farm(t, { house: false });
      k.person(360, 1290, 1.2, { t, mood: 'angry', mouth: k.talk(t), armR: -1.1, look: 0.6 });
      duck(t, 800, 1220, 0.8, { mood: 'scared', look: -0.6 });
    },
    b7(k, t, d) {
      farm(t);
      const x = 160 + ((t * 220) % 700), dx = x + 260 + Math.sin(t * 3) * 30;
      k.person(x, 1300, 0.85, { t, mood: 'angry', mouth: 0.5 + 0.5 * Math.abs(Math.sin(t * 8)), armsUp: true });
      duck(t, Math.min(1000, dx), 1210 - Math.abs(Math.sin(t * 9)) * 40, 0.7, { mood: 'scared', look: 0.6 });
    },
    b8(k, t, d) {
      farm(t);
      const f = prog(t, 0.2, d, E.inOut);
      duck(t, lerp(560, 1000, f), lerp(1150, 260, f), lerp(0.8, 0.3, f), { fly: true, mood: 'scared' });
      k.person(300, 1300, 0.9, { t, mood: 'scared', armsUp: true, look: 0.6 });
    },
    b9(k, t, d) {
      farm(t, { house: false });
      k.nest(780, 1330, 1.2);
      k.person(400, 1300, 1.2, { t, mood: 'sad', mouth: k.talk(t), look: 0.5 });
    },
    b10(k, t, d) {
      farm(t, { top: '#d9b98f', bot: '#ead8bb' });
      const left = Math.max(0, 6 - Math.floor(prog(t, 0.2, d - 0.4, E.lin) * 7));
      k.coins(760, 1320, left, 1.3);
      k.person(380, 1300, 1.0, { t, mood: 'sad', look: 0.5 });
    },
    b11(k, t, d) {
      farm(t);
      k.nest(540, 1330, 1.5); duck(t, 540, 1220, 0.9, { look: 0 });
      k.with({ a: 0.6 + 0.4 * Math.sin(t * 2) }, () => k.egg(540, 1300, 1.2, true, t));
      k.with({ a: prog(t, 0.4, 1.0) }, () => k.text('🙂 = 🥚✨ x ∞', 540, 760, { size: 90 }));
    },
    b12(k, t, d) {
      farm(t);
      k.person(330, 1300, 0.75, { t, mood: 'idea', towel: true });
      k.panel(110, 150, 860, 500, t, 0.1, (x, y, w) => {
        k.text('ഗുണപാഠം', x + w / 2, y + 95, { size: 84, color: '#a0521e' });
        k.text('അത്യാഗ്രഹം', x + w / 2, y + 240, { size: 64, color: '#a0521e' });
        k.text('ഉള്ളതെല്ലാം', x + w / 2, y + 330, { size: 58 });
        k.text('നഷ്ടപ്പെടുത്തും', x + w / 2, y + 410, { size: 58 });
      });
      const sp = prog(t, k.at('subscribe') - 0.2, k.at('subscribe') + 0.3, E.back);
      k.with({ a: Math.min(1, sp), scale: sp, cx: 540, cy: 1110 }, () => { k.ctx.beginPath(); k.ctx.roundRect(330, 1068, 420, 84, 42); k.ctx.fillStyle = '#d9342b'; k.ctx.fill(); k.text('SUBSCRIBE', 540, 1112, { size: 46, color: '#ffffff', fam: 'ui', weight: 800 }); });
    },
  };
};
