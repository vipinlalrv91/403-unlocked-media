export default (ui) => {
  const { C, AC, prog } = ui;
  return {
    b1(ui, t, d) {
      ui.sweep(90, 590, 900, t, (t % 0.7));
      ui.card(160 + Math.sin(t * 34) * 18, 640, 760, 560, { t, t0: 0, title: 'Old laptop', kind: 'app' }, (x, y, w) => {
        ui.icon('💻', x + w / 2, y + 150, 140, { t, t0: 0.1 });
        ui.hl(x + 80, y + 330, (w - 160) * (0.15 + 0.1 * Math.sin(t * 3)), 34, t, 0.2);
        ui.text('Loading…', x + w / 2, y + 430, { size: 34, align: 'center', color: C.dim });
      });
    },
    b2(ui, t, d) {
      ui.sweep(90, 590, 900, t, (t % 0.7));
      ui.card(160 + Math.sin(t * 30) * 12, 640, 760, 520, { t, t0: 0, title: 'ChromeOS Flex', kind: 'app', glow: prog(t, 0.5, 0.9) }, (x, y, w) => {
        ui.icon('✨', x + w / 2, y + 140, 120, { t, t0: 0.1 });
        ui.tag(x + w / 2 - 70, y + 300, 'FREE', AC, { t, t0: 0.8, size: 40 });
      });
    },
    b3(ui, t, d) {
      ui.card(110, 620, 860, 640, { t, t0: 0, title: 'Minimum', kind: 'none' }, (x, y, w) => {
        [['🧠', '4 GB RAM'], ['💾', '16 GB storage'], ['🔌', 'USB drive 8 GB+']].forEach(([i, s], k) => ui.row(x + 30, y + 50 + k * 140, w - 60, s, { t, t0: 0.2 + k * 0.4, icon: i, h: 110, size: 32, right: '✓', rightColor: AC }));
      });
    },
    b4(ui, t, d) {
      ui.card(110, 640, 860, 560, { t, t0: 0, title: 'Boot from USB', kind: 'app' }, (x, y, w) => {
        ui.button(x + 60, y + 60, w - 120, 100, 'Try it first', { t, t0: 0.3, press: ui.at('Try') || 1.2 });
        ui.button(x + 60, y + 210, w - 120, 100, 'Install ChromeOS Flex', { t, t0: 0.5, ghost: true });
        ui.tag(x + 40, y + 380, 'Nothing erased in Try mode', AC, { t, t0: 1.6 });
      });
    },
    b5(ui, t, d) {
      ui.card(110, 640, 860, 560, { t, t0: 0, title: 'Install', kind: 'none', glow: prog(t, 0.6, 1.0) }, (x, y, w) => {
        ui.text('Erases the whole disk', x + w / 2, y + 120, { size: 44, weight: 800, align: 'center', color: C.red });
        ui.row(x + 30, y + 220, w - 60, 'Back up your files first', { t, t0: 0.8, icon: '📁', h: 110, size: 30, right: '!', rightColor: C.red });
      });
    },
    b6(ui, t, d) {
      ui.card(110, 640, 860, 560, { t, t0: 0, title: 'Certified models list', kind: 'app' }, (x, y, w) => {
        ui.row(x + 30, y + 50, w - 60, '🔍 ' + ui.typed('your model name', t, 0.3, 14), { t, t0: 0.1, h: 100, size: 30, active: true });
        ui.row(x + 30, y + 200, w - 60, 'Certified', { t, t0: 1.4, icon: '✅', h: 100, size: 30, right: 'supported', rightColor: AC });
        ui.row(x + 30, y + 330, w - 60, 'Not listed', { t, t0: 1.7, icon: '⚠️', h: 100, size: 30, right: 'may not work', rightColor: C.red });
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
