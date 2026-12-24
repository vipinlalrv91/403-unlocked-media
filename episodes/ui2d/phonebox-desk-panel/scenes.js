export default (ui) => {
  const { C, AC, prog } = ui;
  const bar = (x, y, w, label, v, col) => { ui.text(label, x, y, { size: 24, weight: 800 }); ui.ctx.fillStyle = '#2b2f35'; ui.ctx.fillRect(x, y + 20, w, 22); ui.ctx.fillStyle = col; ui.ctx.fillRect(x, y + 20, w * v, 22); };
  return {
    b1(ui, t, d) {
      ui.sweep(90, 590, 900, t, (t % 0.7));
      ui.card(160 + Math.sin(t * 34) * 18, 640, 760, 560, { t, t0: 0, title: 'Old phone', kind: 'app', glow: prog(t, 0.4, 0.9) }, (x, y, w) => {
        ui.icon('📱', x + w / 2 + Math.sin(t * 7) * 40, y + 170, 150, { t, t0: 0.1 });
        ui.big('DESK PANEL', x + w / 2, y + 380, { t, t0: 0.3, size: 76 });
      });
    },
    b2(ui, t, d) { ui.card(160, 640, 760, 520, { t, t0: 0, title: 'PhoneBox', kind: 'app', glow: prog(t, 0.6, 1.0) }, (x, y, w) => { ui.icon('🧩', x + w / 2, y + 130, 110, { t, t0: 0.2 }); ui.text('Free · Open source (MIT)', x + w / 2, y + 270, { size: 38, weight: 800, align: 'center', color: AC }); ['Windows', 'Linux', 'macOS'].forEach((s, k) => ui.tag(x + 60 + k * 225, y + 360, s, AC, { t, t0: ui.at('പ്രവർത്തിക്കും') - 0.6 + k * 0.2 })); }); },
    b3(ui, t, d) { ui.phone(270, 560, 540, 860, { t, t0: 0 }, (x, y, w, h) => { const v = (s, a) => 0.35 + 0.3 * Math.abs(Math.sin(t * s + a)); bar(x + 40, y + 130, w - 80, 'CPU', v(1.3, 0), AC); bar(x + 40, y + 220, w - 80, 'RAM', v(0.7, 1), '#5ab0ff'); bar(x + 40, y + 310, w - 80, 'GPU', v(1.1, 2), C.amber); ui.text('▶  Now playing', x + 40, y + 440, { size: 28, weight: 800 }); ui.tag(x + 40, y + h - 130, '160+ widgets', AC, { t, t0: ui.at('widgets') - 0.3 }); }); },
    b4(ui, t, d) { ui.phone(270, 560, 540, 860, { t, t0: 0 }, (x, y, w, h) => { ui.text('AI coding', x + 40, y + 120, { size: 32, weight: 800, color: AC }); bar(x + 40, y + 190, w - 80, 'Claude quota', 0.62, AC); bar(x + 40, y + 290, w - 80, 'Codex quota', 0.38, '#5ab0ff'); ui.row(x + 30, y + 400, w - 60, 'Session: running', { t, t0: ui.at('sessions'), icon: '💬', h: 80, size: 24 }); ui.tag(x + 40, y + h - 130, 'Demo data', C.dim, { t, t0: 0.5 }); }); },
    b5(ui, t, d) { ui.card(110, 620, 860, 600, { t, t0: 0, title: 'Connect', kind: 'app' }, (x, y, w) => { ui.row(x + 40, y + 50, w - 80, 'USB cable', { t, t0: 0.2, icon: '🔌', h: 90, size: 30 }); ui.row(x + 40, y + 155, w - 80, 'or Wi-Fi pairing (QR)', { t, t0: 0.5, icon: '📶', h: 90, size: 30 }); ['No root', 'No account', 'No cloud'].forEach((s, k) => ui.tag(x + 40 + k * 260, y + 320, s, AC, { t, t0: ui.at('Root') + k * 0.5 })); }); },
    b6(ui, t, d) { ui.card(60, 680, 450, 440, { t, t0: 0, title: 'GitHub releases', kind: 'none' }, (x, y, w) => { ui.icon('✅', x + w / 2, y + 150, 100, { t, t0: 0.1 }); ui.text('Official', x + w / 2, y + 310, { size: 36, weight: 800, align: 'center', color: AC }); }); ui.card(570, 680, 450, 440, { t, t0: 1.0, title: 'Copy-cat sites', kind: 'none', glow: prog(t, ui.at('Fake'), ui.at('Fake') + 0.4) }, (x, y, w) => { ui.icon('⚠️', x + w / 2, y + 150, 100, { t, t0: 1.1 }); ui.text('Malware risk', x + w / 2, y + 310, { size: 36, weight: 800, align: 'center', color: C.red }); }); },
    b7(ui, t, d) {
      ui.card(160, 640, 760, 560, { t, t0: 0, title: '403 UNLOCKED', kind: 'app', glow: 0.6 }, (x, y, w) => {
        ui.icon('💬', x + w / 2, y + 140, 120, { t, t0: 0.2 });
        ui.big('Comment: link', x + w / 2, y + 280, { t, t0: 0.4, size: 60 });
        ui.button(x + w / 2 - 170, y + 360, 340, 96, 'Follow', { t, t0: 0.6, press: ui.at('follow') });
      });
    },
  };
};
