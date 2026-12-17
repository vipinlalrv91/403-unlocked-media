export default (ui) => {
  const { C, AC, prog } = ui;
  return {
    b1(ui, t, d) {
      ui.sweep(90, 590, 900, t, (t % 0.7));
      ui.card(160 + Math.sin(t * 34) * 18, 640, 760, 560, { t, t0: 0, title: 'Road accident', kind: 'app', glow: prog(t, 0.4, 0.9) }, (x, y, w) => {
        ui.icon('🚑', x + w / 2, y + 160, 150, { t, t0: 0.1 });
        ui.big('CASHLESS', x + w / 2, y + 380, { t, t0: 0.3, size: 80 });
      });
    },
    b2(ui, t, d) {
      ui.card(160, 640, 760, 520, { t, t0: 0, title: 'Treatment cover', kind: 'app', glow: prog(t, 0.5, 0.9) }, (x, y, w) => {
        ui.big('₹1.5 lakh', x + w / 2, y + 170, { t, t0: 0.2, size: 110, fam: 'mono' });
        ui.tag(x + w / 2 - 120, y + 320, 'per victim, any person', AC, { t, t0: 1.0 });
      });
    },
    b3(ui, t, d) {
      ui.card(160, 640, 760, 480, { t, t0: 0, title: 'From the accident day', kind: 'none' }, (x, y, w) => {
        for (let i = 0; i < 7; i++) { const on = prog(t, 0.3 + i * 0.18, 0.5 + i * 0.18); ui.button(x + 40 + i * 98, y + 150, 80, 80, String(i + 1), { t, t0: 0.3 + i * 0.18 }); }
        ui.big('7 DAYS', x + w / 2, y + 340, { t, t0: ui.at('വരെ'), size: 80 });
      });
    },
    b4(ui, t, d) {
      ui.card(60, 680, 450, 460, { t, t0: 0, title: 'Designated', kind: 'none', glow: 0.5 }, (x, y, w) => { ui.icon('🏥', x + w / 2, y + 150, 100, { t, t0: 0.2 }); ui.text('Full cashless', x + w / 2, y + 300, { size: 34, weight: 800, align: 'center', color: AC }); });
      ui.text('vs', 540, 910, { size: 40, weight: 800, align: 'center', color: C.dim });
      ui.card(570, 680, 450, 460, { t, t0: 0.8, title: 'Other hospital', kind: 'none' }, (x, y, w) => { ui.icon('🩹', x + w / 2, y + 150, 100, { t, t0: 1.0 }); ui.text('Stabilisation only', x + w / 2, y + 300, { size: 32, weight: 800, align: 'center', color: C.red }); });
    },
    b5(ui, t, d) {
      ui.card(160, 640, 760, 520, { t, t0: 0, title: 'Scheme, 2025', kind: 'app' }, (x, y, w) => {
        ui.icon('🇮🇳', x + w / 2, y + 150, 120, { t, t0: 0.2 });
        ui.text('All India · from 5 May 2025', x + w / 2, y + 310, { size: 38, weight: 800, align: 'center' });
      });
    },
    b6(ui, t, d) {
      ui.card(160, 640, 760, 520, { t, t0: 0, title: 'Before you rely on it', kind: 'app' }, (x, y, w) => {
        ui.icon('🔎', x + w / 2, y + 150, 120, { t, t0: 0.2 });
        ui.tag(x + w / 2 - 200, y + 300, 'Check current rules on official sites', AC, { t, t0: ui.at('check') });
      });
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
