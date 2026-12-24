// "രണ്ട് അമ്മ" part 2: original kids' gentle mystery, storyflat style.
import room from './room.js';
export default (k) => {
  const { prog, lerp, E } = k, S = room(k);
  const both = (t, o = {}) => { S.room(t, { window: false, knock: o.knock }); S.box(0, 410, 420, 794, [200, 200, 0, 0], '#6d4a5c'); S.box(30, 440, 360, 764, [180, 180, 0, 0], '#1d1b38'); };
  const bubble = (t, t0, x, y, dir) => { const p = prog(t, t0, t0 + 0.35, E.back); k.with({ a: Math.min(1, Math.max(0, p)), scale: p, cx: x, cy: y }, () => { k.fillE(x, y, 150, 112, '#fff6e3'); k.fillE(x + dir * 120, y + 104, 26, 20, '#fff6e3'); k.appam(x - 48, y + 18, 1.2); k.appam(x + 46, y + 18, 1.2); k.appam(x, y - 26, 1.2); }); };
  return {
    b1(k, t) {
      const pull = 1 - prog(t, 0.2, 2.2, E.inOut), idea = t > k.at('സൂത്രം') - 0.2;
      k.with({ scale: 1 + 0.9 * pull, cx: 545, cy: 950 }, () => { both(t); S.ammu(545, 1370, 0.85, { t, mood: idea ? 'happy' : 'scared', look: idea ? 0 : Math.sin(t * 3) }); S.dark(545, 950, 860, 0.6); if (idea) k.glow(545, 760, 200, '#ffe08a', 0.5); });
      k.title('രണ്ട് അമ്മ', 'ഭാഗം 2', t, -1, 300);
    },
    b2(k, t) { both(t); S.ammu(545, 1390, 1, { t, mood: 'happy', mouth: k.talk(t), armR: -0.7 }); S.dark(545, 930, 880, 0.55); bubble(t, k.at('പലഹാരം') - 0.2, 545, 560, 0); },
    b3(k, t) { k.with({ scale: 1.4, cx: 860, cy: 900 }, () => { S.room(t, { window: false }); S.dark(860, 760, 760, 0.55); }); bubble(t, 0.1, 380, 620, 1); },
    b4(k, t) { k.with({ scale: 1.25, cx: 800, cy: 850 }, () => { S.kitchen(t); S.dark(700, 820, 860, 0.5); }); bubble(t, 0.05, 330, 620, 1); },
    b5(k, t) { const e = prog(t, k.at('രണ്ട്', 1) - 0.1, k.at('തിളങ്ങി') + 0.2, E.back); S.kitchen(t, { eyes: e }); S.ammu(270, 1370, 0.85, { t, mood: e > 0 ? 'scared' : 'idea', look: 1 }); S.dark(400, 940, 940, 0.55); if (e > 0) k.glow(800, 760, 200, '#ffe9a0', 0.2); },
    b6(k, t) { k.with({ scale: 1.18, cx: 560, cy: 950 }, () => { S.kitchen(t, { eyes: 1 }); S.ammu(330, 1400, 1, { t, mood: 'scared', mouth: k.talk(t), look: 0.9 }); S.dark(400, 920, 800, 0.55); }); },
    b7(k, t) {
      const x = lerp(170, 330, prog(t, 0.6, 3.2, E.inOut)), on = prog(t, k.at('ടോർച്ച്'), k.at('ടോർച്ച്') + 0.3), walk = t > 0.6 && t < 3.2;
      S.kitchen(t, { eyes: 1 }); S.ammu(x, 1370 - (walk ? Math.abs(Math.sin(t * 5)) * 10 : 0), 0.85, { t, mood: 'scared', look: 1, armR: -1.1 }); S.dark(480, 960, 940, 0.55);
      S.torch(x + 200, 1010, 700, 1120, 90, on);
      S.q('അവിടെ ആരാണ്?', 290, t, k.at('ആരായിരുന്നു') - 0.3, 92); S.q('അവസാന ഭാഗം: നാളെ', 400, t, k.at('അവസാന') - 0.1, 60); S.sub(t);
    },
  };
};
