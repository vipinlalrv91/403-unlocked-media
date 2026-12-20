export default (ui) => {
  const { C, AC, prog } = ui;
  return {
    b1(ui, t, d) {
      ui.sweep(90, 590, 900, t, (t % 0.7));
      ui.card(160 + Math.sin(t * 34) * 18, 640, 760, 560, { t, t0: 0, title: 'Android', kind: 'app', glow: prog(t, 0.4, 0.9) }, (x, y, w) => {
        ui.icon('🎙️', x + w / 2 + Math.sin(t * 7) * 40, y + 170, 150, { t, t0: 0.1 });
        ui.big('WHO IS LISTENING?', x + w / 2, y + 380, { t, t0: 0.3, size: 76 });
      });
    },
    b2(ui, t, d) { ui.phone(270, 560, 540, 860, { t, t0: 0 }, (x, y, w, h) => { ui.row(x + 20, y + 120, w - 40, ui.typed('privacy dashboard', t, 0.6, 12), { t, t0: 0.2, icon: '🔎', h: 90, size: 24 }); ui.row(x + 20, y + 240, w - 40, 'Privacy dashboard', { t, t0: ui.at('dashboard'), icon: '🛡️', h: 100, size: 26, active: true }); }); },
    b3(ui, t, d) { ui.phone(270, 560, 540, 860, { t, t0: 0 }, (x, y, w, h) => { ui.text('Past 24 hours', x + w / 2, y + 90, { size: 30, weight: 800, align: 'center', color: C.dim }); [['📍', 'Location', '9 apps'], ['📷', 'Camera', '2 apps'], ['🎙️', 'Microphone', '3 apps']].forEach(([i, s, r], k) => ui.row(x + 20, y + 160 + k * 120, w - 40, s, { t, t0: 0.3 + k * 0.4, icon: i, h: 100, size: 26, right: r, rightColor: AC })); }); },
    b4(ui, t, d) { ui.phone(270, 560, 540, 860, { t, t0: 0 }, (x, y, w, h) => { ui.text('Torch app', x + w / 2, y + 100, { size: 32, weight: 800, align: 'center' }); ui.row(x + 20, y + 180, w - 40, 'Microphone', { t, t0: 0.2, icon: '🎙️', h: 100, size: 26, right: t > ui.at('മാറ്റാം') ? "Don't allow" : 'Allowed', rightColor: t > ui.at('മാറ്റാം') ? C.red : AC }); ui.tag(x + 40, y + 330, 'Why does a torch need a mic?', C.dim, { t, t0: 1.0 }); }); },
    b5(ui, t, d) { ui.phone(270, 560, 540, 860, { t, t0: 0 }, (x, y, w, h) => { const on = Math.sin(t * 6) > -0.3; ui.ctx.fillStyle = on ? '#3ddc6e' : 'rgba(61,220,110,0.3)'; ui.ctx.beginPath(); ui.ctx.arc(x + w - 60, y + 50, 14, 0, Math.PI * 2); ui.ctx.fill(); ui.text('Camera / mic in use', x + w / 2, y + 300, { size: 30, weight: 800, align: 'center', color: '#3ddc6e' }); }); },
    b6(ui, t, d) { ui.card(160, 640, 760, 520, { t, t0: 0, title: 'Different phones', kind: 'app' }, (x, y, w) => { ['Security & privacy', 'Privacy', 'Permission manager'].forEach((s, k) => ui.row(x + 40, y + 60 + k * 120, w - 80, s, { t, t0: 0.3 + k * 0.3, icon: '⚙️', h: 100, size: 28 })); }); },
    b7(ui, t, d) {
      ui.card(160, 640, 760, 560, { t, t0: 0, title: '403 UNLOCKED', kind: 'app', glow: 0.6 }, (x, y, w) => {
        ui.icon('📲', x + w / 2, y + 140, 120, { t, t0: 0.2 });
        ui.text('Share with a friend', x + w / 2, y + 270, { size: 40, weight: 800, align: 'center' });
        ui.button(x + w / 2 - 170, y + 340, 340, 96, 'Follow', { t, t0: 0.6, press: 1.4 });
      });
    },
  };
};
