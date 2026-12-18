export default (ui) => {
  const { C, AC, prog } = ui;
  return {
    b1(ui, t, d) {
      ui.sweep(90, 590, 900, t, (t % 0.7));
      ui.card(160 + Math.sin(t * 34) * 18, 640, 760, 560, { t, t0: 0, title: 'Lost phone', kind: 'app', glow: prog(t, 0.4, 0.9) }, (x, y, w) => {
        ui.icon('📵', x + w / 2 + Math.sin(t * 7) * 40, y + 170, 150, { t, t0: 0.1 });
        ui.big('BLOCK IT', x + w / 2, y + 380, { t, t0: 0.3, size: 80 });
      });
    },
    b2(ui, t, d) { ui.card(160, 640, 760, 520, { t, t0: 0, title: 'Step 1', kind: 'app' }, (x, y, w) => { ui.icon('👮', x + w / 2, y + 150, 120, { t, t0: 0.1 }); ui.text('Police complaint', x + w / 2, y + 310, { size: 44, weight: 800, align: 'center' }); ui.tag(x + w / 2 - 140, y + 390, 'Keep the complaint number', AC, { t, t0: 1.0 }); }); },
    b3(ui, t, d) {
      ui.phone(270, 560, 540, 860, { t, t0: 0 }, (x, y, w, h) => {
        ui.text('Sanchar Saathi', x + w / 2, y + 100, { size: 34, weight: 800, align: 'center' });
        ui.row(x + 20, y + 190, w - 40, 'Block your lost/stolen mobile', { t, t0: 0.4, icon: '⛔', h: 100, size: 22, active: true });
        ui.row(x + 20, y + 310, w - 40, 'Un-block found mobile', { t, t0: 0.6, icon: '✅', h: 100, size: 22 });
      });
    },
    b4(ui, t, d) {
      ui.card(160, 620, 760, 600, { t, t0: 0, title: 'Form', kind: 'app' }, (x, y, w) => {
        [['IMEI', '35 2099 0017 6148 1'], ['Complaint no.', '1234/2026'], ['Mobile for OTP', '98XXX XXXX0']].forEach(([k, v], i) => ui.row(x + 40, y + 60 + i * 130, w - 80, k, { t, t0: 0.3 + i * 0.4, h: 100, size: 28, right: v, rightColor: AC }));
        ui.tag(x + 40, y + 470, 'Demo values', C.dim, { t, t0: 1.6 });
      });
    },
    b5(ui, t, d) {
      ui.card(160, 640, 760, 520, { t, t0: 0, title: 'After blocking', kind: 'app', glow: prog(t, ui.at('പ്രവർത്തിക്കില്ല'), ui.at('പ്രവർത്തിക്കില്ല') + 0.4) }, (x, y, w) => {
        ui.icon('🇮🇳', x + w / 2, y + 150, 110, { t, t0: 0.2 });
        ui.text('Works on no network in India', x + w / 2, y + 310, { size: 36, weight: 800, align: 'center', color: C.red });
      });
    },
    b6(ui, t, d) { ui.card(160, 640, 760, 520, { t, t0: 0, title: 'Found it?', kind: 'app' }, (x, y, w) => { ui.icon('📱', x + w / 2, y + 150, 120, { t, t0: 0.1 }); ui.button(x + w / 2 - 180, y + 300, 360, 100, 'Unblock', { t, t0: 0.6, press: ui.at('unblock') }); }); },
    b7(ui, t, d) {
      ui.card(160, 640, 760, 560, { t, t0: 0, title: '403 UNLOCKED', kind: 'app', glow: 0.6 }, (x, y, w) => {
        ui.icon('📲', x + w / 2, y + 140, 120, { t, t0: 0.2 });
        ui.text('Share with a friend', x + w / 2, y + 270, { size: 40, weight: 800, align: 'center' });
        ui.button(x + w / 2 - 170, y + 340, 340, 96, 'Follow', { t, t0: 0.6, press: 1.4 });
      });
    },
  };
};
