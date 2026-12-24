// "രണ്ട് അമ്മ" part 1: original kids' gentle mystery, storyflat style.
import room from './room.js';
export default (k) => {
  const { prog, lerp, E } = k, S = room(k);
  return {
    b1(k, t) {
      const pull = 1 - prog(t, 0.2, 2.2, E.inOut), off = k.at('കറന്റ്');
      k.with({ scale: 1 + 0.9 * pull, cx: 430, cy: 950 }, () => { S.room(t, { shadow: false }); S.ammu(430, 1370, 0.85, { t, mood: t > off ? 'scared' : 'happy', look: -0.2 }); const p = prog(t, off, off + 0.25); if (p > 0) k.with({ a: p }, () => S.dark(430, 950, 760)); });
      k.title('രണ്ട് അമ്മ', 'ഭാഗം 1', t, -1, 300);
    },
    b2(k, t) {
      const kn = [0, 1, 2].map((i) => k.at('ടക്', i)), on = kn.some((a) => t > a && t < a + 0.3);
      S.room(t, { knock: on }); S.ammu(330, 1370, 0.85, { t, mood: 'scared', look: 0.9 }); S.dark(640, 950, 900, 0.68);
      kn.forEach((a, i) => { const p = prog(t, a, a + 0.25, E.back); if (p > 0) k.with({ a: Math.min(1, p), scale: p, cx: 600 - i * 30, cy: 450 + i * 105 }, () => k.text('ടക്!', 590 - i * 40, 440 + i * 105, { size: 92, color: '#ffe08a' })); });
    },
    b3(k, t) { k.with({ scale: 1.45, cx: 860, cy: 900 }, () => { S.room(t, { window: false }); S.dark(860, 760, 720, 0.6); }); },
    b4(k, t, d) {
      const st = k.at('പിന്നിൽ'), x = lerp(260, 560, prog(t, 0.1, st - 0.2, E.inOut)), run = t < st - 0.2;
      S.room(t); S.ammu(x, 1370 - (run ? Math.abs(Math.sin(t * 9)) * 22 : 0), 0.85, { t, mood: run ? 'happy' : 'scared', look: run ? 0.9 : -1, armR: run ? -0.9 : 0.15 }); S.dark(x + 60, 950, 800);
    },
    b5(k, t) { S.kitchen(t); S.ammu(250, 1370, 0.85, { t, mood: 'scared', look: 1 }); S.dark(330, 980, 860, 0.6);
      for (let i = 0; i < 3; i++) { const p = (t * 0.7 + i / 3) % 1; c(k, 640 - p * 190, 760, 60 + p * 60, 1 - p); } },
    b6(k, t) { k.with({ scale: 1.5, cx: 540, cy: 900 }, () => { S.room(t, { window: true, door: false }); S.ammu(540, 1400, 1, { t, mood: 'scared', mouth: k.talk(t), look: Math.sin(t * 5), armsUp: true }); S.dark(540, 900, 700, 0.6); }); },
    b7(k, t) {
      S.room(t, { window: false }); k.with({ x: -590 }, () => S.box(590, 410, 420, 794, [200, 200, 0, 0], '#6d4a5c')); k.with({ x: -590 }, () => S.box(620, 440, 360, 764, [180, 180, 0, 0], '#1d1b38'));
      S.ammu(545, 1370, 0.8, { t, mood: 'scared', look: Math.sin(t * 2.6) }); S.dark(545, 960, 900, 0.55);
      S.q('ഏതാണ് ശരിക്കുള്ള അമ്മ?', 290, t, 0.1, 84); S.q('?', 700, t, 0.5, 220);
      const n = k.at('നാളെ!'); S.q('ഭാഗം 2: നാളെ', 400, t, n - 0.3, 64); S.sub(t);
    },
  };
  function c(k, x, y, r, a) { const g = k.ctx; g.strokeStyle = `rgba(255,224,138,${a * 0.7})`; g.lineWidth = 9; g.beginPath(); g.arc(x + 60, y, r, Math.PI * 0.8, Math.PI * 1.2); g.stroke(); }
};
