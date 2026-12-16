export default (ui) => {
  const { C, AC, prog } = ui;
  return {
    b1(ui, t, d) {
      ui.sweep(90, 590, 900, t, (t % 0.7));
      ui.card(160 + Math.sin(t * 34) * 18, 640, 760, 560, { t, t0: 0, title: 'FASTag', kind: 'app', glow: prog(t, 0.4, 0.9) }, (x, y, w) => {
        ui.icon('🚗', x + w / 2, y + 150, 140, { t, t0: 0.1 });
        ui.big('ANNUAL PASS', x + w / 2, y + 340, { t, t0: 0.3, size: 72 });
      });
    },
    b2(ui, t, d) {
      ui.sweep(90, 590, 900, t, (t % 0.7));
      ui.card(60 + Math.sin(t * 30) * 12, 640, 410, 420, { t, t0: 0, title: 'Validity', kind: 'none' }, (x, y, w) => { ui.big('1 YEAR', x + w / 2, y + 170, { t, t0: 0.2, size: 70 }); });
      ui.text('or', 540, 860, { size: 40, weight: 800, align: 'center', color: C.dim });
      ui.card(610, 640, 410, 420, { t, t0: 0.6, title: 'Toll crossings', kind: 'none', glow: prog(t, 1.4, 1.8) }, (x, y, w) => { ui.big('200', x + w / 2, y + 170, { t, t0: 0.8, size: 100, fam: 'mono' }); });
      ui.tag(340, 1140, 'whichever comes first', AC, { t, t0: 1.6 });
    },
    b3(ui, t, d) {
      ui.card(160, 640, 760, 520, { t, t0: 0, title: 'Price (FY 2026-27)', kind: 'app', glow: prog(t, 0.5, 0.9) }, (x, y, w) => {
        ui.big('₹3,075', x + w / 2, y + 170, { t, t0: 0.2, size: 110, fam: 'mono' });
        ui.tag(x + w / 2 - 170, y + 320, 'Check before you buy', AC, { t, t0: 1.0 });
      });
    },
    b4(ui, t, d) {
      ui.card(110, 600, 860, 700, { t, t0: 0, title: 'Who & where', kind: 'none' }, (x, y, w) => {
        [['🚗', 'Private car / jeep / van', '✓', AC], ['🚚', 'Commercial vehicles', '✗', C.red], ['🛣️', 'National Highway plazas', '✓', AC]].forEach(([i, s, r, c], k) =>
          ui.row(x + 30, y + 50 + k * 140, w - 60, s, { t, t0: 0.2 + k * 0.5, icon: i, h: 110, size: 30, right: r, rightColor: c }));
      });
    },
    b5(ui, t, d) {
      ui.card(110, 640, 860, 520, { t, t0: 0, title: 'State road toll', kind: 'app' }, (x, y, w) => {
        ui.icon('🏛️', x + w / 2, y + 140, 120, { t, t0: 0.1 });
        ui.text('Pass not valid → normal fee', x + w / 2, y + 300, { size: 34, weight: 800, align: 'center', color: C.red });
      });
    },
    b6(ui, t, d) {
      ui.phone(270, 560, 540, 860, { t, t0: 0 }, (x, y, w, h) => {
        ui.text('Rajmargyatra', x + w / 2, y + 100, { size: 34, weight: 800, align: 'center' });
        ui.row(x + 20, y + 180, w - 40, 'FASTag Annual Pass', { t, t0: 0.3, icon: '🎫', h: 90, size: 24, active: true });
        ui.button(x + 40, y + 330, w - 80, 90, 'Activate', { t, t0: 0.6, press: ui.at('activate') || 1.4 });
        ui.tag(x + 40, y + 480, 'No new tag needed', AC, { t, t0: 1.8 });
      });
    },
    b7(ui, t, d) {
      ui.card(160, 640, 760, 560, { t, t0: 0, title: "403 UNLOCKED", kind: "app", glow: 0.6 }, (x, y, w) => {
        ui.icon("📲", x + w / 2, y + 140, 120, { t, t0: 0.2 });
        ui.text("Share with a friend", x + w / 2, y + 270, { size: 40, weight: 800, align: "center" });
        ui.button(x + w / 2 - 170, y + 340, 340, 96, "Follow", { t, t0: 0.6, press: 1.4 });
      });
    },
  };
};
