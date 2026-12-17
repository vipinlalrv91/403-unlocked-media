// Story 009 സിംഹവും മുയലും (Panchatantra), storyflat style.
export default (k) => {
  const { prog, lerp, E } = k;
  const forest = (t, o = {}) => {
    const gy = o.gy ?? 1260;
    k.sky('#f3cf98', '#fbeccf', gy);
    k.sun(840, 300, 64);
    k.cloud(200 + t * 6, 220, 0.8, 0.7);
    k.layer(7, 0.3, t, () => { k.hills(gy - 30, '#b7b088', 80, 3); for (let i = 0; i < 6; i++) k.tree(80 + i * 200, gy - 20, 0.45 + (i % 2) * 0.1, { fruit: false, col: '#7d9a66' }); });
    k.layer(3, 0.6, t, () => { k.bush(120, gy, 320, '#6e8f55'); k.bush(960, gy + 10, 300, '#6a8a50'); });
    k.ground(gy, '#9cb36a', '#7f9550');
    if (o.tree !== false) k.tree(o.treeX ?? 900, gy + 40, 1.1, { fruit: false });
  };
  const reflectLion = (t, roar) => (cx, cy) => k.with({ scale: 1, cx, cy }, () => { k.ctx.save(); k.ctx.translate(cx, cy); k.ctx.scale(0.42, -0.42); k.lion(-60, 300, 1, { t, roar, mood: 'angry', blink: 0 }); k.ctx.restore(); });
  return {
    b1(k, t, d) {
      const pull = 1 - prog(t, 0.3, 2.4, E.inOut);
      k.with({ scale: 1 + 1.2 * pull, cx: 520, cy: 760 }, () => { forest(t); k.lion(420, 1300, 1.0, { t, mood: 'sly', look: 0.2 }); });
      k.title('സിംഹവും മുയലും', 'പഞ്ചതന്ത്രം കഥ', t, -1, 420);
    },
    b2(k, t, d) {
      forest(t);
      const run = (t * 260) % 1500 - 200;
      k.rabbit(run, 1330, 0.6, { t, mood: 'scared', hop: Math.abs(Math.sin(t * 8)) });
      k.with({ flip: true, cx: 900 - run * 0.4 }, () => k.rabbit(900 - run * 0.4, 1360, 0.5, { t, mood: 'scared', hop: Math.abs(Math.sin(t * 8 + 1)) }));
      k.lion(300, 1250, 0.85, { t, roar: k.talk(t) > 0 && t < 2 ? 0 : 0.6 * Math.abs(Math.sin(t * 3)), mood: 'angry' });
    },
    b3(k, t, d) {
      forest(t, { tree: false });
      k.lion(260, 1260, 0.8, { t, mood: 'sly', look: 0.6 });
      [[620, 1330, 0.55], [800, 1350, 0.5], [960, 1320, 0.45]].forEach(([x, y, s], i) => k.with({ flip: true, cx: x }, () => k.rabbit(x, y, s, { t: t + i, mood: 'sad', look: 0.3, mouth: i === 0 ? k.talk(t) : 0 })));
    },
    b4(k, t, d) {
      forest(t);
      const x = lerp(-120, 420, prog(t, 0, d, E.lin));
      k.rabbit(x, 1330, 0.85, { t, mood: 'idea', hop: Math.abs(Math.sin(t * 3)) * 0.4 });
    },
    b5(k, t, d) {
      forest(t, { treeX: 950 });
      k.lion(300, 1320, 1.15, { t, mood: 'angry', mouth: k.talk(t), look: 0.6 });
      k.with({ flip: true, cx: 860 }, () => k.rabbit(860, 1340, 0.7, { t, mood: 'scared', look: 0.4 }));
    },
    b6(k, t, d) {
      forest(t);
      k.layer(4, 0.5, t, () => k.lion(170, 1200, 0.8, { t, mood: 'angry', look: 0.6 }));
      k.with({ flip: true, cx: 640 }, () => k.rabbit(640, 1380, 1.25, { t, mood: 'idea', mouth: k.talk(t), look: 0.2 }));
    },
    b7(k, t, d) {
      forest(t, { treeX: 980 });
      k.lion(460, 1360, 1.4, { t, mood: 'angry', mouth: k.talk(t), roar: t > k.at('എവിടെ') && t < k.at('എവിടെ') + 0.6 ? 1 : 0, look: 0.3 });
    },
    b8(k, t, d) {
      forest(t, { tree: false });
      k.well(820, 1300, 0.8);
      const p = prog(t, 0, d, E.lin);
      k.rabbit(lerp(260, 560, p), 1340, 0.6, { t, hop: Math.abs(Math.sin(t * 6)) * 0.5, mood: 'idea' });
      k.lion(lerp(-80, 220, p), 1320, 0.75, { t, mood: 'angry', look: 0.5 });
    },
    b9(k, t, d) {
      forest(t, { tree: false });
      k.well(700, 1320, 0.9);
      k.with({ flip: true, cx: 960 }, () => k.rabbit(960, 1360, 0.85, { t, mood: 'idea', mouth: k.talk(t), look: 0.5 }));
      k.lion(200, 1340, 0.85, { t, mood: 'angry', look: 0.6 });
    },
    b10(k, t, d) {
      k.sky('#7fa3a8', '#4d6f78', 1920);
      const roar = t > k.at('ഗർജ്ജിച്ചു') - 0.1 ? Math.abs(Math.sin((t - k.at('ഗർജ്ജിച്ചു')) * 5)) : 0;
      k.lion(520, 1110, 1.0, { t, mood: 'angry', roar, look: 0.4 });
      k.well(540, 1560, 2.2, { reflect: reflectLion(t, roar) });
    },
    b11(k, t, d) {
      forest(t, { tree: false });
      const j = k.at('ചാടി'), p = prog(t, j - 0.2, j + 0.7, E.inOut);
      k.well(640, 1320, 0.9);
      if (p < 0.98) k.lion(lerp(260, 560, p), 1320 - Math.sin(p * Math.PI) * 360 + p * 120, 0.8 * (1 - p * 0.5), { t, mood: 'angry', roar: 0.6 });
      k.splash(640, 1140, prog(t, j + 0.6, j + 1.6, E.out), 1.2);
      const cheer = prog(t, j + 1.6, j + 2.2);
      k.with({ a: cheer }, () => { k.rabbit(200, 1380, 0.75, { t, mood: 'happy', hop: Math.abs(Math.sin(t * 6)) }); k.with({ flip: true, cx: 960 }, () => k.rabbit(960, 1380, 0.6, { t: t + 1, mood: 'happy', hop: Math.abs(Math.sin(t * 6 + 1)) })); });
    },
    b12(k, t, d) {
      forest(t);
      k.rabbit(330, 1300, 0.9, { t, mood: 'happy', hop: Math.abs(Math.sin(t * 4)) * 0.3 });
      k.panel(110, 150, 860, 520, t, 0.1, (x, y, w) => {
        k.text('ഗുണപാഠം', x + w / 2, y + 95, { size: 84, color: '#a0521e' });
        k.text('ശക്തിയേക്കാൾ വലുതാണ്', x + w / 2, y + 230, { size: 56 });
        k.text('ബുദ്ധി', x + w / 2, y + 305, { size: 64, color: '#a0521e' });
        k.text('ആപത്തിൽ ശാന്തമായി', x + w / 2, y + 400, { size: 52 });
        k.text('ചിന്തിക്കൂ', x + w / 2, y + 465, { size: 52 });
      });
      const sp = prog(t, k.at('subscribe') - 0.2, k.at('subscribe') + 0.3, E.back);
      k.with({ a: Math.min(1, sp), scale: sp, cx: 540, cy: 1110 }, () => { k.ctx.beginPath(); k.ctx.roundRect(330, 1068, 420, 84, 42); k.ctx.fillStyle = '#d9342b'; k.ctx.fill(); k.text('SUBSCRIBE', 540, 1112, { size: 46, color: '#ffffff', fam: 'ui', weight: 800 }); });
    },
  };
};
