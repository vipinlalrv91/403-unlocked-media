export default (ui) => {
  const { C, AC, prog } = ui;
  const bubble = (x, y, w, s, me, t, t0) => ui.row(x, y, w, s, { t, t0, h: 76, size: 28, active: me });
  return {
    b1(ui, t, d) {
      ui.phone(110, 590, 420, 820, { t, t0: 0 }, (x, y, w) => {
        ui.text('Chat', x + w / 2, y + 20, { size: 28, weight: 800, align: 'center' });
        bubble(x + 20, y + 80, w - 70, 'New shoes venam 👟', false, t, 0.2);
        bubble(x + 50, y + 180, w - 70, 'Njanum nokkunnu!', true, t, 0.5);
      });
      ui.link([535, 900, 600, 900], t, 0.8, 0.3);
      ui.card(600, 760, 400, 380, { t, t0: 0.9, title: 'Sponsored', kind: 'app', glow: prog(t, 1.1, 1.5) }, (x, y, w) => {
        ui.icon('👟', x + w / 2, y + 120, 110, { t, t0: 1.1 });
        ui.tag(x + w / 2, y + 240, 'Shoes ad', AC, { t, t0: 1.3, align: 'center' });
      });
      ui.big('?', 800, 1270, { t, t0: 1.6, size: 120 });
    },
    b2(ui, t, d) {
      ui.card(80, 600, 440, 380, { t, t0: 0, title: 'Belief', kind: 'none' }, (x, y, w) => {
        ui.icon('🎙️', x + w / 2, y + 120, 110, { t, t0: 0.2 });
        ui.text('"phone listens"', x + w / 2, y + 250, { size: 30, align: 'center', color: C.dim });
      });
      const s = ui.at('study') || 1.6;
      ui.card(560, 600, 440, 380, { t, t0: s - 0.4, title: 'Study', kind: 'none', glow: prog(t, s, s + 0.4) }, (x, y, w) => {
        ui.big('17,000+', x + w / 2, y + 110, { t, t0: s - 0.2, size: 80, fam: 'mono' });
        ui.text('Android apps tested', x + w / 2, y + 210, { size: 28, align: 'center' });
        ui.tag(x + w / 2, y + 280, 'No secret audio found', AC, { t, t0: s + 0.3, align: 'center', size: 26 });
      });
      ui.card(140, 1060, 800, 240, { t, t0: s + 0.6, title: 'source', kind: 'file' }, (x, y) => ui.code(x + 34, y + 60, [[['# ', 'com'], ['Northeastern University, 2018', 'com']]], { t, t0: s + 0.8 }));
    },
    b3(ui, t, d) {
      [['🔍', 'Searches'], ['📍', 'Location'], ['📱', 'App activity']].forEach(([i, s], k) =>
        ui.row(110, 600 + k * 120, 480, s, { t, t0: 0.2 + k * 0.35, icon: i, h: 96, size: 32, active: k === 0 && t > 0.6 }));
      [0, 1, 2].forEach(k => ui.link([590, 648 + k * 120, 680, 770], t, 0.5 + k * 0.35, 0.4));
      ui.card(680, 640, 320, 260, { t, t0: 1.3, title: 'Ad profile', kind: 'none', glow: prog(t, 1.5, 1.9) }, (x, y, w) => ui.icon('🎯', x + w / 2, y + 120, 100, { t, t0: 1.5 }));
      ui.card(140, 1020, 800, 300, { t, t0: 1.8, title: 'Sponsored', kind: 'app' }, (x, y, w) => {
        ui.icon('👟', x + 120, y + 120, 90, { t, t0: 2.0 });
        ui.text('Ads based on your data', x + 220, y + 125, { size: 36, weight: 800 });
      });
    },
    b4(ui, t, d) {
      ui.chip(540, 620, 'Same Wi-Fi / same place', { t, t0: 0, icon: '📶', align: 'center' });
      ui.phone(90, 720, 380, 640, { t, t0: 0.2 }, (x, y, w) => {
        ui.text('Friend', x + w / 2, y + 20, { size: 28, weight: 800, align: 'center' });
        ui.row(x + 20, y + 80, w - 40, '🔍 shoes', { t, t0: 0.5, h: 76, size: 28, active: true });
      });
      ui.phone(610, 720, 380, 640, { t, t0: 0.4 }, (x, y, w) => {
        ui.text('You', x + w / 2, y + 20, { size: 28, weight: 800, align: 'center' });
        const a = ui.at('ad') || 2.0;
        ui.row(x + 20, y + 80, w - 40, '👟 Shoes ad', { t, t0: a - 0.2, h: 76, size: 28, active: t > a });
      });
      ui.link([470, 1000, 610, 1000], t, 1.0, 0.6);
    },
    b5(ui, t, d) {
      const ads = ['👟', '📺', '🍕', '🎧', '✈️', '⌚', '🛋️', '📚', '🚗'];
      ads.forEach((e, i) => {
        const x = 150 + (i % 3) * 270, y = 600 + Math.floor(i / 3) * 250, hit = i === 0;
        const dim = !hit && t > 1.2;
        ui.with({ a: dim ? 0.25 : 1 }, () => ui.card(x, y, 240, 220, { t, t0: i * 0.06, title: 'ad', kind: 'none', glow: hit ? prog(t, 0.8, 1.2) : 0 }, (bx, by, bw) => ui.icon(e, bx + bw / 2, by + 95, 80, { t, t0: 0.1 + i * 0.06 })));
      });
      ui.chip(540, 1400, 'remembered ✓  ·  forgotten ✗', { t, t0: 1.4, align: 'center' });
    },
    b6(ui, t, d) {
      ui.phone(230, 590, 620, 830, { t, t0: 0 }, (x, y, w) => {
        ui.text('Settings › Privacy › Microphone', x + w / 2, y + 20, { size: 24, weight: 700, align: 'center' });
        [['🎮', 'Game app', 1.6], ['💬', 'Chat app', 99], ['🔦', 'Torch app', 2.2], ['🛒', 'Shop app', 2.8]].forEach(([i, s, off], k) => {
          ui.row(x + 20, y + 80 + k * 116, w - 40, s, { t, t0: 0.3 + k * 0.15, icon: i, h: 96, size: 28 });
          if (t > 0.3 + k * 0.15) ui.toggle(x + w - 140, y + 101 + k * 116, t > off ? Math.max(0, 1 - (t - off) / 0.25) : 1);
        });
      });
      ui.chip(540, 1350, 'Not needed? Turn off', { t, t0: 1.4, icon: '🎙️', align: 'center' });
    },
    b7(ui, t, d) {
      ui.card(160, 640, 760, 560, { t, t0: 0, title: '403 UNLOCKED', kind: 'app', glow: 0.6 }, (x, y, w) => {
        ui.icon('📲', x + w / 2, y + 140, 120, { t, t0: 0.2 });
        ui.text('Share with a friend', x + w / 2, y + 270, { size: 40, weight: 800, align: 'center' });
        ui.button(x + w / 2 - 170, y + 340, 340, 96, 'Follow', { t, t0: 0.6, press: 1.4 });
      });
    },
  };
};
