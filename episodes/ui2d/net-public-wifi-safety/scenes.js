export default (ui) => {
  const { C, AC, prog } = ui;
  return {
    b1(ui, t, d) {
      ui.sweep(90, 590, 900, t, (t % 0.7));
      ui.card(160 + Math.sin(t * 34) * 18, 640, 760, 560, { t, t0: 0, title: 'Wi-Fi', kind: 'app', glow: prog(t, 0.4, 0.9) }, (x, y, w) => {
        ui.icon('📶', x + w / 2 + Math.sin(t * 7) * 40, y + 170, 150, { t, t0: 0.1 });
        ui.big('FREE WI-FI?', x + w / 2, y + 380, { t, t0: 0.3, size: 76 });
      });
    },
    b2(ui, t, d) { ui.phone(270, 560, 540, 860, { t, t0: 0 }, (x, y, w, h) => { ui.text('Wi-Fi', x + w / 2, y + 100, { size: 34, weight: 800, align: 'center' }); ui.row(x + 20, y + 180, w - 40, 'Station_Free_WiFi', { t, t0: 0.3, icon: '🔓', h: 100, size: 24, right: 'open', rightColor: C.red }); ui.tag(x + 40, y + 330, 'Same network = others can try to look', C.red, { t, t0: ui.at('നോക്കാൻ') }); }); },
    b3(ui, t, d) { ui.phone(270, 560, 540, 860, { t, t0: 0 }, (x, y, w, h) => { ui.text('Wi-Fi', x + w / 2, y + 100, { size: 34, weight: 800, align: 'center' }); ui.row(x + 20, y + 180, w - 40, 'Cafe_WiFi', { t, t0: 0.2, icon: '📶', h: 100, size: 24 }); ui.row(x + 20, y + 300, w - 40, 'Cafe_WiFi', { t, t0: 0.8, icon: '🎭', h: 100, size: 24, right: 'fake?', rightColor: C.red }); }); },
    b4(ui, t, d) { ui.card(160, 640, 760, 560, { t, t0: 0, title: 'On public Wi-Fi', kind: 'app' }, (x, y, w) => { [['🏦', 'Net banking'], ['💳', 'Card payments'], ['📲', 'UPI']].forEach(([i, s], k) => ui.row(x + 40, y + 60 + k * 130, w - 80, s, { t, t0: 0.3 + k * 0.35, icon: i, h: 100, size: 30, right: 'avoid', rightColor: C.red })); }); },
    b5(ui, t, d) { ui.card(110, 700, 860, 140, { t, t0: 0, kind: 'none', glow: prog(t, ui.at('നോക്കൂ'), ui.at('നോക്കൂ') + 0.4) }, (x, y, w) => { ui.icon('🔒', x + 60, y + 70, 54, { t, t0: 0.2 }); ui.text('https://bank.example', x + 110, y + 72, { size: 36, weight: 700, fam: 'mono' }); }); },
    b6(ui, t, d) { ui.card(60, 680, 450, 440, { t, t0: 0, title: 'Public Wi-Fi', kind: 'none' }, (x, y, w) => { ui.icon('📶', x + w / 2, y + 160, 100, { t, t0: 0.1 }); ui.text('Browsing only', x + w / 2, y + 320, { size: 32, weight: 800, align: 'center', color: C.dim }); }); ui.card(570, 680, 450, 440, { t, t0: 0.6, title: 'Mobile data', kind: 'none', glow: 0.5 }, (x, y, w) => { ui.icon('📱', x + w / 2, y + 160, 100, { t, t0: 0.7 }); ui.text('For payments', x + w / 2, y + 320, { size: 32, weight: 800, align: 'center', color: AC }); }); },
    b7(ui, t, d) {
      ui.card(160, 640, 760, 560, { t, t0: 0, title: '403 UNLOCKED', kind: 'app', glow: 0.6 }, (x, y, w) => {
        ui.icon('📲', x + w / 2, y + 140, 120, { t, t0: 0.2 });
        ui.text('Share with a friend', x + w / 2, y + 270, { size: 40, weight: 800, align: 'center' });
        ui.button(x + w / 2 - 170, y + 340, 340, 96, 'Follow', { t, t0: 0.6, press: 1.4 });
      });
    },
  };
};
