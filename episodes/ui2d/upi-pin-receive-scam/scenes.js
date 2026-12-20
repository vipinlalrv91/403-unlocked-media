export default (ui) => {
  const { C, AC, prog } = ui;
  return {
    b1(ui, t, d) {
      ui.sweep(90, 590, 900, t, (t % 0.7));
      ui.card(160 + Math.sin(t * 34) * 18, 640, 760, 560, { t, t0: 0, title: 'UPI', kind: 'app', glow: prog(t, 0.4, 0.9) }, (x, y, w) => {
        ui.icon('🔢', x + w / 2 + Math.sin(t * 7) * 40, y + 170, 150, { t, t0: 0.1 });
        ui.big('NO PIN TO RECEIVE', x + w / 2, y + 380, { t, t0: 0.3, size: 76 });
      });
    },
    b2(ui, t, d) { ui.phone(270, 560, 540, 860, { t, t0: 0 }, (x, y, w, h) => { ui.text('Chat', x + w / 2, y + 90, { size: 30, weight: 800, align: 'center', color: C.dim }); ui.row(x + 20, y + 160, w - 40, "I'll send ₹5,000. Just enter PIN", { t, t0: 0.3, icon: '💬', h: 110, size: 20 }); ui.tag(x + 40, y + 320, 'SCAM', C.red, { t, t0: ui.at('scam') }); }); },
    b3(ui, t, d) { ui.card(160, 640, 760, 520, { t, t0: 0, title: 'UPI PIN', kind: 'app', glow: prog(t, ui.at('പോകാൻ'), ui.at('പോകാൻ') + 0.4) }, (x, y, w) => { ui.big('PIN = money OUT', x + w / 2, y + 200, { t, t0: 0.3, size: 64 }); }); },
    b4(ui, t, d) { ui.card(160, 640, 760, 560, { t, t0: 0, title: 'To RECEIVE money', kind: 'app' }, (x, y, w) => { [['📷', 'Scan a QR'], ['🔢', 'Enter PIN']].forEach(([i, s], k) => ui.row(x + 40, y + 80 + k * 140, w - 80, s, { t, t0: 0.3 + k * 0.5, icon: i, h: 110, size: 32, right: 'not needed', rightColor: AC })); }); },
    b5(ui, t, d) { ui.phone(270, 560, 540, 860, { t, t0: 0 }, (x, y, w, h) => { ui.text('Paying', x + w / 2, y + 120, { size: 30, weight: 800, align: 'center', color: C.red }); ui.big('₹5,000', x + w / 2, y + 260, { t, t0: 0.3, size: 70, fam: 'mono' }); ui.text('Enter UPI PIN', x + w / 2, y + 400, { size: 28, weight: 700, align: 'center', color: C.dim }); ui.hl(x + 60, y + 210, w - 120, 100, t, ui.at('വായിക്കൂ'), 0.45, C.red); }); },
    b6(ui, t, d) { ui.big('1930', 540, 860, { t, t0: 0.2, size: 210, fam: 'mono' }); ui.tag(380, 1040, 'Cyber fraud helpline', AC, { t, t0: ui.at('വിളിക്കൂ') }); },
    b7(ui, t, d) {
      ui.card(160, 640, 760, 560, { t, t0: 0, title: '403 UNLOCKED', kind: 'app', glow: 0.6 }, (x, y, w) => {
        ui.icon('📲', x + w / 2, y + 140, 120, { t, t0: 0.2 });
        ui.text('Share with a friend', x + w / 2, y + 270, { size: 40, weight: 800, align: 'center' });
        ui.button(x + w / 2 - 170, y + 340, 340, 96, 'Follow', { t, t0: 0.6, press: 1.4 });
      });
    },
  };
};
