// Story 004 കുറുക്കനും മുന്തിരിയും (Aesop: the Fox and the Grapes), storyflat style.
export default (k) => {
  const { prog, lerp, E } = k;
  const field = (t, o = {}) => {
    const gy = 1280;
    k.sky('#f6c587', '#fbe7c4', gy);
    k.sun(860, 260, 80);
    k.cloud(180 + t * 6, 230, 0.8, 0.6);
    k.layer(7, 0.3, t, () => { k.hills(gy - 30, '#b7ae84', 80, 9); for (let i = 0; i < 6; i++) k.tree(80 + i * 200, gy - 20, 0.45 + (i % 2) * 0.1, { fruit: false, col: '#7d9a66' }); });
    k.ground(gy, '#b8b26a', '#98944f');
    if (o.vine !== false) k.vine(o.v1 ?? 520, o.v2 ?? 1040, o.vy ?? 640, t, o.bunches ?? 4);
  };
  const jumpArc = (t, t0, dur = 0.9) => { const p = prog(t, t0, t0 + dur, E.lin); return p > 0 && p < 1 ? Math.sin(p * Math.PI) : 0; };
  return {
    b1(k, t, d) {
      const pull = 1 - prog(t, 0.3, 2.4, E.inOut);
      k.with({ scale: 1 + 1.0 * pull, cx: 360, cy: 780 }, () => { field(t, { vine: false }); k.fox(lerp(220, 420, prog(t, 0, d, E.lin)), 1330, 1.0, { t, walk: true, mood: 'sad', look: 0.4 }); });
      k.title('കുറുക്കനും മുന്തിരിയും', 'ഈസോപ്പ് കഥ', t, -1, 360);
    },
    b2(k, t, d) {
      field(t);
      k.fox(260, 1340, 0.9, { t, mood: t > k.at('കണ്ടു!') - 0.3 ? 'idea' : 'sad', look: 0.6 });
      k.with({ a: prog(t, k.at('മുന്തിരിക്കുലകൾ') - 0.3, k.at('മുന്തിരിക്കുലകൾ') + 0.4) }, () => k.glow(780, 720, 260, '#fff2b0', 0.5));
    },
    b3(k, t, d) {
      field(t, { v1: 200, v2: 980, vy: 520, bunches: 5 });
      k.fox(380, 1420, 1.35, { t, mood: 'happy', mouth: k.talk(t), look: 0.8 });
    },
    b4(k, t, d) {
      field(t);
      const j = jumpArc(t, k.at('ചാടി.') - 0.3);
      k.fox(560, 1340, 0.9, { t, jump: j, mood: t > k.at('എത്തിയില്ല.') - 0.2 ? 'sad' : 'happy', look: 0.9 });
    },
    b5(k, t, d) {
      field(t);
      const back = prog(t, 0.2, 1.2, E.inOut), run = prog(t, 1.4, k.at('ചാടി.'), E.in || ((x) => x));
      const x = lerp(lerp(560, 180, back), 520, run);
      k.fox(x, 1340, 0.9, { t, walk: true, jump: jumpArc(t, k.at('ചാടി.') - 0.2), mood: t > k.at('കിട്ടിയില്ല!') - 0.2 ? 'sad' : 'happy', look: 0.9 });
    },
    b6(k, t, d) {
      field(t);
      k.rock(560, 1360, 220);
      const fall = t > k.at('വീണു.') - 0.3;
      const j = jumpArc(t, k.at('ചാടി') - 0.2, 0.8);
      k.fox(fall ? 700 : 560, fall ? 1350 : 1290, 0.85, { t, jump: j, fall, mood: fall ? 'scared' : 'happy', look: 0.9 });
    },
    b7(k, t, d) {
      field(t, { v1: 200, v2: 980, vy: 520, bunches: 5 });
      k.fox(420, 1430, 1.4, { t, mood: 'sad', sweat: true, look: 0.8 });
    },
    b8(k, t, d) {
      field(t, { v1: 560, v2: 1080, vy: 620 });
      k.with({ flip: true, cx: 360 }, () => k.fox(360, 1420, 1.4, { t, mood: 'angry', mouth: k.talk(t), look: 0.3 }));
    },
    b9(k, t, d) {
      field(t);
      const x = lerp(420, -200, prog(t, 0.3, d, E.lin));
      k.with({ flip: true, cx: x }, () => k.fox(x, 1340, 0.9, { t, walk: true, mood: 'angry', look: 0.3 }));
    },
    b10(k, t, d) {
      field(t, { vine: false });
      const seat = k.tree(760, 1290, 1.2, { fruit: false });
      k.with({ flip: true, cx: seat.sitX }, () => k.monkey(seat.sitX, seat.sitY, 0.95, { t, mouth: k.talk(t), mood: 'happy', look: 0.4 }));
      k.layer(4, 0.5, t, () => k.with({ flip: true, cx: 160 }, () => k.fox(160, 1330, 0.6, { t, walk: true, mood: 'angry' })));
    },
    b11(k, t, d) {
      field(t, { v1: 200, v2: 980, vy: 520, bunches: 5 });
      k.with({ a: prog(t, 0.5, 1.2) }, () => { k.text('🍇', 380, 1100, { size: 160 }); k.text('≠', 540, 1100, { size: 140, color: '#a0521e' }); k.text('😖', 700, 1100, { size: 160 }); });
    },
    b12(k, t, d) {
      field(t, { vine: false });
      k.fox(330, 1340, 0.75, { t, mood: 'idea', look: 0.6 });
      k.panel(110, 150, 860, 560, t, 0.1, (x, y, w) => {
        k.text('ഗുണപാഠം', x + w / 2, y + 95, { size: 84, color: '#a0521e' });
        k.text('പരാജയം വന്നാൽ', x + w / 2, y + 230, { size: 56 });
        k.text('ഒഴികഴിവ് പറയരുത്', x + w / 2, y + 300, { size: 56, color: '#a0521e' });
        k.text('വീണ്ടും ശ്രമിക്കൂ', x + w / 2, y + 400, { size: 54 });
        k.text('സത്യം സമ്മതിക്കൂ', x + w / 2, y + 470, { size: 54 });
      });
      const sp = prog(t, k.at('subscribe') - 0.2, k.at('subscribe') + 0.3, E.back);
      k.with({ a: Math.min(1, sp), scale: sp, cx: 540, cy: 1110 }, () => { k.ctx.beginPath(); k.ctx.roundRect(330, 1068, 420, 84, 42); k.ctx.fillStyle = '#d9342b'; k.ctx.fill(); k.text('SUBSCRIBE', 540, 1112, { size: 46, color: '#ffffff', fam: 'ui', weight: 800 }); });
    },
  };
};
