export default (ui) => {
  const { C, AC, prog } = ui;
  return {
    b1(ui, t, d) {
      ui.sweep(90, 590, 900, t, (t % 0.7));
      ui.card(160 + Math.sin(t * 34) * 18, 640, 760, 560, { t, t0: 0, title: 'Driving licence', kind: 'app', glow: prog(t, 0.4, 0.9) }, (x, y, w) => {
        ui.icon('🪪', x + w / 2 + Math.sin(t * 7) * 40, y + 170, 150, { t, t0: 0.1 });
        ui.big('DL EXPIRING?', x + w / 2, y + 380, { t, t0: 0.3, size: 72 });
      });
    },
    b2(ui, t, d) { ui.card(160, 640, 760, 520, { t, t0: 0, title: 'Parivahan Sarathi', kind: 'app', glow: prog(t, ui.at('online'), ui.at('online') + 0.4) }, (x, y, w) => { ui.icon('🌐', x + w / 2, y + 150, 120, { t, t0: 0.2 }); ui.text('Apply online', x + w / 2, y + 320, { size: 48, weight: 800, align: 'center', color: AC }); }); },
    b3(ui, t, d) { ui.card(110, 620, 860, 580, { t, t0: 0, title: 'Sarathi', kind: 'app' }, (x, y, w) => { ui.row(x + 40, y + 60, w - 80, 'State: Kerala', { t, t0: 0.3, icon: '📍', h: 95, size: 28 }); ui.row(x + 40, y + 170, w - 80, 'Driving licence services', { t, t0: 0.7, icon: '🪪', h: 95, size: 28 }); ui.button(x + 60, y + 320, w - 120, 96, 'Renewal of DL', { t, t0: 1.0, press: ui.at('select') }); }); },
    b4(ui, t, d) { ui.card(160, 640, 760, 520, { t, t0: 0, title: 'Age 40+', kind: 'app' }, (x, y, w) => { ui.icon('🩺', x + w / 2, y + 150, 110, { t, t0: 0.2 }); ui.text('Medical certificate', x + w / 2, y + 300, { size: 40, weight: 800, align: 'center' }); ui.tag(x + w / 2 - 80, y + 380, 'Form 1A', AC, { t, t0: ui.at('Form') }); }); },
    b5(ui, t, d) { ui.card(110, 620, 860, 560, { t, t0: 0, title: 'Upload & pay', kind: 'app' }, (x, y, w) => { [['📷', 'Photo'], ['✍️', 'Signature']].forEach(([ic, s], k) => ui.row(x + 40, y + 60 + k * 130, w - 80, s, { t, t0: 0.3 + k * 0.4, icon: ic, h: 105, size: 30, right: '✓', rightColor: AC })); ui.button(x + w / 2 - 150, y + 340, 300, 90, 'Pay fee', { t, t0: 1.2, press: ui.at('അടയ്ക്കൂ') }); }); },
    b6(ui, t, d) { ui.card(160, 640, 760, 520, { t, t0: 0, title: 'Before expiry', kind: 'app', glow: 0.5 }, (x, y, w) => { ui.icon('📅', x + w / 2, y + 150, 110, { t, t0: 0.2 }); ui.text('Rules vary by state', x + w / 2, y + 300, { size: 38, weight: 800, align: 'center', color: C.amber }); ui.tag(x + w / 2 - 110, y + 380, 'Apply early', AC, { t, t0: ui.at('apply') }); }); },
    b7(ui, t, d) {
      ui.card(160, 640, 760, 560, { t, t0: 0, title: '403 UNLOCKED', kind: 'app', glow: 0.6 }, (x, y, w) => {
        ui.icon('📲', x + w / 2, y + 140, 120, { t, t0: 0.2 });
        ui.text('Share with a friend', x + w / 2, y + 270, { size: 40, weight: 800, align: 'center' });
        ui.button(x + w / 2 - 170, y + 340, 340, 96, 'Follow', { t, t0: 0.6, press: 1.4 });
      });
    },
  };
};
