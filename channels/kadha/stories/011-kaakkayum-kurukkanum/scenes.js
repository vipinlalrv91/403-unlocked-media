// Story 011 കാക്കയും കുറുക്കനും (Aesop: The Fox and the Crow), storyflat style, with a Kerala vada.
export default (k) => {
  const { prog, lerp, E } = k;
  const GY = 1300;
  const set = (t, o = {}) => {
    k.sky(o.top || '#f6cf96', o.bot || '#fbecd0', GY);
    k.sun(200, 300, 64); k.cloud(560 + t * 6, 200, 0.8, 0.7);
    k.layer(7, 0.3, t, () => { k.hills(GY - 40, '#b7b088', 80, 3); for (let i = 0; i < 7; i++) k.palm(60 + i * 160, GY - 30, 300 + (i % 3) * 40, (i % 2 ? 0.1 : -0.1), '#7d8a66', t); });
    k.ground(GY - 20, '#9cb36a', '#7f9550');
    k.layer(3, 0.6, t, () => k.bush(120, GY, 260, '#6e8f55'));
    return k.tree(780, GY, 1.0, { fruit: false });
  };
  const crow = (t, seat, o = {}) => { const cx = seat.sitX + 60, cy = seat.sitY - 72; k.with({ flip: true, cx }, () => k.crow(cx, cy, 1.1, { t, ...o })); return [cx, cy]; };
  return {
    b1(k, t, d) {
      const pull = 1 - prog(t, 0.3, 2.6, E.inOut);
      k.with({ scale: 1 + 1.0 * pull, cx: 560, cy: 760 }, () => { const seat = set(t); crow(t, seat, { food: true, look: 0.2 }); });
      k.title('കാക്കയും കുറുക്കനും', 'ഈസോപ്പ് കഥ', t, 0.8, 330);
    },
    b2(k, t, d) {
      const seat = set(t); crow(t, seat, { food: true, look: 0.5 });
      const fx = lerp(-220, 260, prog(t, 0.2, k.at('വെള്ളമൂറി') - 0.5, E.inOut));
      k.fox(fx, GY + 10, 0.8, { t, walk: fx < 260, mood: 'happy', look: 0.6, mouth: t > k.at('വെള്ളമൂറി') ? 0.5 : 0 });
    },
    b3(k, t, d) {
      const seat = set(t); crow(t, seat, { food: true, look: 0.5 });
      k.with({ scale: 1.4, cx: 300, cy: 1100 }, () => k.fox(280, GY + 10, 0.8, { t, mood: t > k.at('തോന്നി') - 0.3 ? 'sly' : 'happy', look: 0.6 }));
      const idea = prog(t, k.at('തോന്നി') - 0.3, k.at('തോന്നി') + 0.2, E.back);
      if (idea > 0) k.with({ a: Math.min(1, idea), scale: idea, cx: 420, cy: 700 }, () => k.text('💡', 420, 700, { size: 100 }));
    },
    b4(k, t, d) {
      const seat = set(t); crow(t, seat, { food: true, look: 0.5, mood: 'happy' });
      k.fox(300, GY + 10, 0.85, { t, mood: 'sly', look: 0.7, mouth: k.talk(t) });
    },
    b5(k, t, d) {
      k.with({ scale: 1.35, cx: 520, cy: 950 }, () => { const seat = set(t); crow(t, seat, { food: true, look: 0.5 }); k.fox(320, GY + 10, 0.85, { t, mood: 'sly', look: 0.7, mouth: k.talk(t) }); });
    },
    b6(k, t, d) {
      const seat = set(t);
      const sing = t > k.at('പാടി') - 0.1;
      const [cx, cy] = crow(t, seat, { food: true, sing, look: 0.3 });
      k.fox(300, GY + 10, 0.85, { t, mood: 'sly', look: 0.7 });
      if (sing) { k.with({ a: 0.7 + 0.3 * Math.sin(t * 6) }, () => { k.text('♪', cx - 140, cy - 80 - (t * 40) % 60, { size: 110, color: '#5a3a2a' }); k.text('♫', cx - 220, cy - 30 - (t * 50) % 70, { size: 96, color: '#5a3a2a' }); }); }
    },
    b7(k, t, d) {
      const seat = set(t); const [cx, cy] = crow(t, seat, { sing: false, look: 0.6, mood: 'scared' });
      const f = prog(t, 0, k.at('വീണു') + 0.2, E.inOut), j = prog(t, k.at('ചാടിപ്പിടിച്ചു') - 0.6, k.at('ചാടിപ്പിടിച്ചു') + 0.2, E.out);
      const vx = lerp(cx - 90, 380, f), vy = lerp(cy, GY - 260, f);
      k.fox(lerp(300, 320, j), GY + 10, 0.85, { t, mood: 'happy', look: 0.7, jump: Math.sin(j * Math.PI) * 0.8 });
      if (j < 0.6) k.vada(vx, vy, 0.6); else k.vada(460, GY - 250 - Math.sin(j * Math.PI) * 170, 0.6);
    },
    b8(k, t, d) {
      const seat = set(t); crow(t, seat, { look: 0.6, mood: 'sad' });
      k.with({ scale: 1.3, cx: 340, cy: 1100 }, () => { k.fox(320, GY + 10, 0.85, { t, mood: 'happy', look: 0.7, mouth: k.talk(t) }); k.vada(470, GY - 190, 0.6); });
    },
    b9(k, t, d) {
      const seat = set(t); crow(t, seat, { look: -0.3, mood: 'sad' });
      const fx = lerp(320, -260, prog(t, 0.3, d - 0.4, E.inOut));
      k.with({ flip: true, cx: fx }, () => { k.fox(fx, GY + 10, 0.8, { t, walk: true, mood: 'happy' }); k.vada(fx + 150, GY - 180, 0.55); });
    },
    b10(k, t, d) {
      k.sky('#f6cf96', '#fbecd0', 1920);
      k.layer(6, 0.3, t, () => { for (let i = 0; i < 6; i++) k.ball(120 + i * 180, 300 + (i % 2) * 120, 200, 170, '#5f8a4c', 0, 0.07); });
      k.stick(1080, 1180, 180, 1140, 40);
      k.with({ flip: true, cx: 560 }, () => k.crow(560, 1040, 2.2, { t, mood: 'sad', look: 0.2, sing: k.talk(t) > 0.5 }));
    },
    b11(k, t, d) {
      const eat = t > k.at('കഴിച്ചു') - 0.2;
      k.with({ scale: 1.8, cx: 560, cy: 700 }, () => { const seat = set(t, { top: '#f8d9a4' }); crow(t, seat, { foot: !eat || Math.sin(t * 6) > 0, look: 0.2, mood: 'happy', food: eat && Math.sin(t * 6) <= 0 }); });
    },
    b12(k, t, d) {
      const seat = set(t); crow(t, seat, { look: 0.3 });
      k.fox(220, GY + 10, 0.7, { t, mood: 'happy', look: 0.6 });
      k.panel(110, 150, 860, 500, t, 0.1, (x, y, w) => {
        k.text('ഗുണപാഠം', x + w / 2, y + 95, { size: 84, color: '#a0521e' });
        k.text('പുകഴ്ത്തലിൽ', x + w / 2, y + 240, { size: 64, color: '#a0521e' });
        k.text('വീണുപോകരുത്', x + w / 2, y + 340, { size: 60 });
      });
      const sp = prog(t, k.at('subscribe') - 0.2, k.at('subscribe') + 0.3, E.back);
      k.with({ a: Math.min(1, sp), scale: sp, cx: 540, cy: 1110 }, () => { k.ctx.beginPath(); k.ctx.roundRect(330, 1068, 420, 84, 42); k.ctx.fillStyle = '#d9342b'; k.ctx.fill(); k.text('SUBSCRIBE', 540, 1112, { size: 46, color: '#ffffff', fam: 'ui', weight: 800 }); });
    },
  };
};
