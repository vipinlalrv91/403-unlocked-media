// "രണ്ട് അമ്മ" part 3: original kids' gentle mystery, storyflat style. Funny reveal + safe ending.
import room from './room.js';
export default (k) => {
  const { prog, lerp, E } = k, S = room(k);
  const perch = () => { k.stick(560, 1000, 960, 1000, 20); k.stick(620, 1000, 620, 1060, 16); k.stick(900, 1000, 900, 1060, 16); };
  return {
    b1(k, t) {
      const pull = 1 - prog(t, 0.2, 2.0, E.inOut), on = prog(t, k.at('അടിച്ചു'), k.at('അടിച്ചു') + 0.2);
      k.with({ scale: 1 + 0.9 * pull, cx: 800, cy: 760 }, () => { S.kitchen(t, { eyes: 1 }); S.ammu(280, 1370, 0.85, { t, mood: 'scared', look: 1, armR: -1.1 }); S.dark(480, 900, 940, 0.55); S.torch(480, 1010, 800, 790, 150, on); });
      k.title('രണ്ട് അമ്മ', 'അവസാന ഭാഗം', t, -1, 270);
    },
    b2(k, t) { const p = prog(t, 0.05, 0.5, E.back); S.inKitchen(t); perch(); k.with({ scale: 0.7 + 0.3 * p, cx: 760, cy: 1000 }, () => k.parrot(760, 990, 1.5, { t, flap: true })); S.dark(760, 780, 860, 0.55); S.ammu(250, 1390, 0.85, { t, mood: 'idea', look: 1, armR: -1.1 }); S.torch(445, 1030, 690, 830, 170); },
    b3(k, t) { k.with({ scale: 1.25, cx: 760, cy: 800 }, () => { S.inKitchen(t); perch(); k.parrot(740, 990, 1.9, { t, mouth: k.talk(t) }); S.dark(740, 740, 800, 0.4); }); },
    b4(k, t) { S.inKitchen(t); perch(); k.parrot(790, 990, 1.3, { t, look: -1 }); S.ammu(340, 1400, 1.05, { t, mood: 'happy', mouth: k.talk(t), look: 0.7, armsUp: t < 1.1 }); S.dark(540, 900, 940, 0.4); },
    b5(k, t) { S.outside(t); k.layer(2.5, 0.4, t, () => k.house(820, 1250, 1.1)); S.amma(400, 1400, 1.1, { t, mood: 'happy', look: 0.4, armR: -0.5 }); S.umbrella(560, 1130, 1.15); S.rain(t, 0, 0, 1080, 1920, 90); k.glow(420, 850, 420, '#ffd98a', 0.18); },
    b6(k, t) { S.room(t, { shadow: false, window: false, bright: true }); S.amma(700, 1390, 1.05, { t, mood: 'happy', mouth: k.talk(t), look: -0.6 }); S.ammu(330, 1390, 0.85, { t, mood: 'happy', look: 0.7 }); S.dark(520, 900, 940, 0.4); },
    b7(k, t) {
      const on = prog(t, 0.1, 0.4); S.room(t, { shadow: false, bright: true, door: false });
      k.glow(540, 300, 700, '#fff2b0', 0.45 * on);
      S.amma(300, 1330, 1, { t, mood: 'happy', mouth: Math.abs(Math.sin(t * 7)) * 0.6, look: 0.5 }); S.ammu(790, 1340, 0.85, { t, mood: 'happy', mouth: Math.abs(Math.sin(t * 7 + 1)) * 0.6, look: -0.5, armR: -0.4 });
      k.parrot(560, 1190, 1.0, { t, flap: true, mouth: Math.abs(Math.sin(t * 6)) });
      S.box(390, 1190, 340, 30, 12, '#7a5236'); S.box(420, 1220, 30, 140, 6, '#6a452c'); S.box(670, 1220, 30, 140, 6, '#6a452c');
      const e = k.at('ഉണ്ണിയപ്പവും'); k.fillE(640, 1186, 82, 16, '#f4efe4'); [[600, 0], [640, 0.1], [680, 0.2], [622, 0.3], [660, 0.4]].forEach(([x, dl], i) => { const p = prog(t, e - 0.4 + dl, e + dl, E.back); if (p > 0) k.with({ a: Math.min(1, p) }, () => k.appam(x, (i > 2 ? 1132 : 1166) - (1 - p) * 90, 0.85)); });
      if (on < 1) k.with({ a: 1 - on }, () => S.dark(540, 900, 940, 0.5));
    },
    b8(k, t) {
      S.room(t, { shadow: false, bright: true, door: false, window: false });
      S.ammu(330, 1390, 0.8, { t, mood: 'happy', look: 0.4 }); k.stick(640, 1380, 880, 1380, 20); k.parrot(760, 1370, 1.0, { t });
      k.panel(110, 170, 860, 500, t, 0.1, (x, y, w) => { k.text('ഗുണപാഠം', x + w / 2, y + 90, { size: 84, color: '#a0521e' }); k.text('പേടിക്കും മുമ്പ്', x + w / 2, y + 235, { size: 66 }); k.text('എന്താണെന്ന് നോക്കാം', x + w / 2, y + 345, { size: 66, color: '#a0521e' }); });
      S.sub(t);
    },
  };
};
