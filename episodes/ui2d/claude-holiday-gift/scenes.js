export default (ui) => {
  const { C, AC, prog } = ui;
  const bar = (x, y, w, p, col) => { const c = ui.ctx; c.fillStyle = 'rgba(255,255,255,0.12)'; c.beginPath(); c.roundRect(x, y, w, 40, 20); c.fill(); c.fillStyle = col; c.beginPath(); c.roundRect(x, y, Math.max(40, w * p), 40, 20); c.fill(); };
  return {
    b1(ui, t) {
      ui.sweep(90, 590, 900, t, (t % 0.7));
      ui.card(160 + Math.sin(t * 34) * 18, 640, 760, 560, { t, t0: 0, title: 'Claude', kind: 'app', glow: prog(t, 0.4, 0.9) }, (x, y, w) => {
        ui.icon('🎁', x + w / 2 + Math.sin(t * 7) * 40, y + 170, 160, { t, t0: 0 });
        ui.big('2 GIFTS', x + w / 2, y + 380, { t, t0: 0.3, size: 96 });
      });
    },
    b2(ui, t) {
      ui.card(110, 600, 860, 640, { t, t0: 0, title: 'Same work, half the usage', kind: 'app', glow: prog(t, ui.at('ഇരട്ടി'), ui.at('ഇരട്ടി') + 0.4) }, (x, y, w) => {
        ui.text('Before', x + 50, y + 75, { size: 32, weight: 800, color: C.dim }); bar(x + 50, y + 110, w - 100, 0.8 * prog(t, 0.3, 1.6), C.red);
        ui.text('Till 3 Jan', x + 50, y + 215, { size: 32, weight: 800, color: AC }); bar(x + 50, y + 250, w - 100, 0.4 * prog(t, 0.3, 1.6), AC);
        ui.big('2x', x + w / 2, y + 400, { t, t0: ui.at('ഇരട്ടി') - 0.1, size: 130 });
        ui.text('Pro, Max, Ultra, Team. Automatic', x + w / 2, y + 520, { size: 32, weight: 700, align: 'center' });
      });
    },
    b3(ui, t) {
      ui.card(110, 600, 860, 640, { t, t0: 0, title: 'Free limit reset (one time)', kind: 'app', glow: prog(t, ui.at('reset'), ui.at('reset') + 0.4) }, (x, y, w) => {
        const p = prog(t, ui.at('reset'), ui.at('reset') + 0.8);
        ui.text('Your limit', x + 50, y + 75, { size: 32, weight: 800, color: C.dim }); bar(x + 50, y + 110, w - 100, 0.95 * (1 - p), p > 0.5 ? AC : C.red);
        ui.icon('⏰', x + w / 2 + Math.sin(t * 30) * 5, y + 265, 110, { t, t0: 0.4 });
        ui.text('Last chance (India time)', x + w / 2, y + 380, { size: 34, weight: 800, align: 'center', color: C.amber });
        ui.big('25 DEC, 1:29 PM', x + w / 2, y + 470, { t, t0: ui.at('ഡിസംബർ') - 0.1, size: 76 });
      });
    },
    b4(ui, t) {
      ui.phone(270, 560, 540, 860, { t, t0: 0 }, (x, y, w) => {
        ui.text('Settings', x + 40, y + 70, { size: 38, weight: 800 });
        ui.row(x + 24, y + 120, w - 48, 'Usage', { t, t0: 0.4, icon: '📊', h: 100, size: 30, right: '›', rightColor: AC });
        const o = ui.at('തുറക്കൂ');
        if (t > o - 0.1) { ui.text('5-hour limit', x + 40, y + 280, { size: 26, weight: 700, color: C.dim }); bar(x + 40, y + 305, w - 80, 0.7, C.amber); ui.text('Weekly limit', x + 40, y + 400, { size: 26, weight: 700, color: C.dim }); bar(x + 40, y + 425, w - 80, 0.55, C.amber); }
        ui.button(x + 40, y + 520, w - 80, 96, 'Reset limits', { t, t0: o + 0.3, press: ui.at('അവിടെ') });
        ui.text('Example screen', x + w / 2, y + 670, { size: 22, weight: 700, align: 'center', color: C.dim });
      });
    },
    b5(ui, t) {
      ui.card(110, 590, 860, 300, { t, t0: 0, title: 'Free plan', kind: 'app' }, (x, y, w) => { ui.icon('🎁', x + 150, y + 115, 100, { t, t0: 0.1 }); ui.text('Not included', x + 260, y + 118, { size: 46, weight: 800, color: C.red }); });
      const m = ui.at('link') - 0.2;
      ui.card(110, 930, 860, 330, { t, t0: m, title: 'Unknown message', kind: 'none' }, (x, y, w) => { ui.text('"Claim your Claude gift here"', x + 50, y + 80, { size: 34, weight: 700 }); ui.tag(x + 50, y + 140, "Don't click", C.red, { t, t0: ui.at('click') - 0.1 }); });
    },
    b6(ui, t) {
      ui.card(110, 600, 860, 620, { t, t0: 0, title: 'What do you use Claude for?', kind: 'app', glow: 0.5 }, (x, y, w) => { [['💻', 'Coding'], ['📚', 'Study'], ['✍️', 'Writing'], ['💼', 'Work']].forEach(([i, s], n) => ui.row(x + 40, y + 45 + n * 118, w - 80, s, { t, t0: 0.1 + n * 0.2, icon: i, h: 98, size: 32 })); });
    },
    b7(ui, t) {
      ui.card(160, 640, 760, 560, { t, t0: 0, title: '403 UNLOCKED', kind: 'app', glow: 0.6 }, (x, y, w) => {
        ui.icon('📲', x + w / 2, y + 140, 120, { t, t0: 0.2 });
        ui.text('Send to a Claude user', x + w / 2, y + 270, { size: 40, weight: 800, align: 'center' });
        ui.button(x + w / 2 - 170, y + 340, 340, 96, 'Follow', { t, t0: 0.6, press: 1.4 });
      });
    },
  };
};
