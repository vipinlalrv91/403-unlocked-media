// Story 015 മരംവെട്ടുകാരനും ജലദേവതയും (Aesop: the Honest Woodcutter), storyflat style.
export default (k) => {
  const { prog, lerp, E } = k;
  const bank = (t, o = {}) => {
    const ry = o.river ?? 1200;
    k.sky('#f4c98f', '#fbe9c8', ry);
    k.sun(220, 300, 64); k.cloud(260 + t * 6, 220, 0.8, 0.7);
    k.layer(7, 0.3, t, () => { k.hills(ry - 40, '#b9b08a', 70, 6); for (let i = 0; i < 7; i++) k.palm(60 + i * 160, ry - 30, 320 + (i % 3) * 50, (i % 2 ? 0.12 : -0.1), '#7d8a66', t); });
    k.river(ry, 1920 - ry, t);
    k.bank(ry - 30, '#8d6e4c', '#7e9a58');
    if (o.tree !== false) k.tree(o.treeX ?? 860, ry - 10, 1.1, { fruit: false });
  };
  const goddess = (t, x, y, s, o = {}) => k.person(x, y, s, { t, goddess: true, half: true, mood: 'happy', look: o.look ?? -0.3, mouth: o.mouth || 0, hold: !!o.axe, axe: o.axe, armR: o.axe ? -1.2 : 0.2 });
  return {
    b1(k, t, d) {
      const pull = 1 - prog(t, 0.3, 2.4, E.inOut);
      k.with({ scale: 1 + 0.9 * pull, cx: 420, cy: 590 }, () => { bank(t); k.person(400, 1240, 1.0, { t, axe: 'iron', towel: true, mood: 'happy' }); });
      k.title('മരംവെട്ടുകാരനും ജലദേവതയും', 'ഈസോപ്പ് കഥ', t, -1, 300);
    },
    b2(k, t, d) {
      bank(t);
      const slip = k.at('വഴുതി'), p = prog(t, slip, slip + 0.9, E.lin);
      const swing = t < slip ? Math.sin(t * 6) * 0.6 - 0.2 : -0.6;
      k.person(560, 1230, 0.9, { t, mood: t > slip ? 'scared' : 'happy', axe: p > 0 ? null : 'iron', hold: true, axeRot: swing, armR: -0.9 + swing * 0.5 });
      if (p > 0 && p < 1) k.axe(lerp(700, 300, p), lerp(950, 1380, p) - Math.sin(p * Math.PI) * 260, 0.85, 'iron', p * 8);
      k.splash(300, 1380, prog(t, slip + 0.85, slip + 1.8), 1.0);
    },
    b3(k, t, d) {
      bank(t);
      k.person(540, 1265, 1.2, { t, mood: 'sad', mouth: k.talk(t), armsUp: t < 1.2, look: 0.1 });
    },
    b4(k, t, d) {
      bank(t, { tree: false });
      const rise = prog(t, 0.3, 2.6, E.out);
      k.with({ a: rise }, () => goddess(t, 540, lerp(1700, 1380, rise), 1.1));
      k.ripple(540, 1390, 380, t); k.ripple(540, 1395, 260, t + 0.4);
    },
    b5(k, t, d) {
      bank(t, { tree: false });
      goddess(t, 620, 1380, 1.15, { mouth: k.talk(t), axe: t > k.at('ഇതാണോ') - 0.3 ? 'gold' : null });
      k.ripple(620, 1390, 340, t);
      k.layer(4, 0.5, t, () => k.person(150, 1220, 0.7, { t, mood: 'sad', look: 0.6 }));
    },
    b6(k, t, d) {
      bank(t, { tree: false });
      k.person(380, 1265, 1.15, { t, mood: 'happy', mouth: k.talk(t), look: 0.5, armR: -0.5 });
      k.layer(3, 0.5, t, () => goddess(t, 900, 1380, 0.8, { axe: 'gold' }));
    },
    b7(k, t, d) {
      bank(t, { tree: false });
      const dive = prog(t, 0.2, 1.0, E.inOut), back = prog(t, 1.4, 2.4, E.out);
      const y = 1380 + dive * 300 - back * 300;
      if (dive < 1 || back > 0) goddess(t, 620, y, 1.05, { axe: back > 0 ? 'silver' : 'gold' });
      k.ripple(620, 1390, 340, t);
      k.person(180, 1300, 0.85, { t, mood: 'happy', look: 0.6, mouth: t > k.at('സത്യം') - 0.2 && t < k.at('സത്യം') + 1 ? 0.5 : 0 });
    },
    b8(k, t, d) {
      bank(t, { tree: false });
      goddess(t, 620, 1380, 1.1, { axe: 'iron' });
      k.ripple(620, 1390, 340, t);
      k.person(180, 1300, 0.85, { t, mood: 'idea', look: 0.6 });
    },
    b9(k, t, d) {
      bank(t, { tree: false });
      k.person(420, 1265, 1.15, { t, mood: 'happy', mouth: k.talk(t), armsUp: true, look: 0.4 });
      k.layer(3, 0.5, t, () => goddess(t, 920, 1380, 0.75, { axe: 'iron' }));
    },
    b10(k, t, d) {
      bank(t, { tree: false });
      goddess(t, 680, 1380, 1.1, { mouth: k.talk(t) });
      ['gold', 'silver', 'iron'].forEach((a, i) => { const p = prog(t, k.at('മൂന്ന്') + i * 0.3, k.at('മൂന്ന്') + i * 0.3 + 0.6, E.back); if (p > 0) k.with({ a: Math.min(1, p), scale: p, cx: 410 + i * 130, cy: 560 }, () => k.axe(380 + i * 130, 660, 0.75, a, -0.2)); });
      k.person(200, 1320, 0.8, { t, mood: 'happy', look: 0.6 });
    },
    b11(k, t, d) {
      bank(t, { treeX: 900 });
      const x = lerp(260, 700, prog(t, 0, d, E.lin));
      k.person(x, 1230, 0.9, { t, mood: 'happy', towel: true, hold: true, axe: 'gold', axeRot: 0.3 });
      k.axe(x - 110, 1000, 0.6, 'silver', -0.4); k.axe(x - 140, 1010, 0.6, 'iron', -0.6);
    },
    b12(k, t, d) {
      bank(t);
      k.person(330, 1300, 0.75, { t, mood: 'happy', axe: 'gold', towel: true });
      k.panel(110, 150, 860, 520, t, 0.1, (x, y, w) => {
        k.text('ഗുണപാഠം', x + w / 2, y + 95, { size: 84, color: '#a0521e' });
        k.text('സത്യസന്ധതയ്ക്ക്', x + w / 2, y + 240, { size: 60 });
        k.text('എപ്പോഴും', x + w / 2, y + 320, { size: 60 });
        k.text('സമ്മാനം കിട്ടും', x + w / 2, y + 410, { size: 60, color: '#a0521e' });
      });
      const sp = prog(t, k.at('subscribe') - 0.2, k.at('subscribe') + 0.3, E.back);
      k.with({ a: Math.min(1, sp), scale: sp, cx: 540, cy: 1110 }, () => { k.ctx.beginPath(); k.ctx.roundRect(330, 1068, 420, 84, 42); k.ctx.fillStyle = '#d9342b'; k.ctx.fill(); k.text('SUBSCRIBE', 540, 1112, { size: 46, color: '#ffffff', fam: 'ui', weight: 800 }); });
    },
  };
};
