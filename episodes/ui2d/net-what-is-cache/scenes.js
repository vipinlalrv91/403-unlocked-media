export default (ui) => {
  const { C, AC, prog } = ui;
  return {
    b1(ui, t, d) {
      ui.sweep(90, 590, 900, t, (t % 0.7));
      ui.card(160 + Math.sin(t * 34) * 18, 640, 760, 560, { t, t0: 0, title: 'Browser', kind: 'app', glow: prog(t, 0.4, 0.9) }, (x, y, w) => {
        ui.icon('🗂️', x + w / 2 + Math.sin(t * 7) * 40, y + 170, 150, { t, t0: 0.1 });
        ui.big('CACHE?', x + w / 2, y + 380, { t, t0: 0.3, size: 76 });
      });
    },
    b2(ui, t, d) { ui.card(60, 660, 420, 460, { t, t0: 0, title: 'Website', kind: 'none' }, (x, y, w) => { ['🖼️', '📜', '🔤'].forEach((e, k) => ui.icon(e, x + 80 + k * 130, y + 200, 70, { t, t0: 0.2 + k * 0.2 })); }); ui.link([480, 890, 600, 890], t, 0.8); ui.card(600, 660, 420, 460, { t, t0: 0.9, title: 'Cache (your phone)', kind: 'none', glow: 0.5 }, (x, y, w) => { ['🖼️', '📜', '🔤'].forEach((e, k) => ui.icon(e, x + 80 + k * 130, y + 200, 70, { t, t0: 1.2 + k * 0.2 })); }); },
    b3(ui, t, d) { ui.big('⚡ Faster', 540, 860, { t, t0: 0.2, size: 120 }); ui.tag(330, 1020, 'Loads from the saved copy', AC, { t, t0: ui.at('വേഗം') }); },
    b4(ui, t, d) { ui.card(60, 680, 450, 440, { t, t0: 0, title: 'Site now', kind: 'none' }, (x, y, w) => ui.text('New design ✨', x + w / 2, y + 200, { size: 36, weight: 800, align: 'center', color: AC })); ui.text('≠', 540, 900, { size: 60, weight: 800, align: 'center', color: C.dim }); ui.card(570, 680, 450, 440, { t, t0: 0.6, title: 'Your cache', kind: 'none' }, (x, y, w) => ui.text('Old copy 🧩', x + w / 2, y + 200, { size: 36, weight: 800, align: 'center', color: C.red })); },
    b5(ui, t, d) { ui.card(160, 640, 760, 520, { t, t0: 0, title: 'Clear cache', kind: 'app' }, (x, y, w) => { ui.button(x + w / 2 - 180, y + 120, 360, 100, 'Clear cache', { t, t0: 0.3, press: ui.at('clear') }); ui.tag(x + w / 2 - 150, y + 300, 'Fresh files downloaded', AC, { t, t0: ui.at('എടുക്കും') }); }); },
    b6(ui, t, d) { ui.card(160, 640, 760, 520, { t, t0: 0, title: 'After clearing cache', kind: 'app' }, (x, y, w) => { ui.row(x + 40, y + 80, w - 80, 'Saved passwords', { t, t0: 0.3, icon: '🔑', h: 100, size: 30, right: 'stay', rightColor: AC }); ui.row(x + 40, y + 220, w - 80, 'Try refresh first', { t, t0: ui.at('refresh'), icon: '🔄', h: 100, size: 30 }); }); },
    b7(ui, t, d) {
      ui.card(160, 640, 760, 560, { t, t0: 0, title: '403 UNLOCKED', kind: 'app', glow: 0.6 }, (x, y, w) => {
        ui.icon('📲', x + w / 2, y + 140, 120, { t, t0: 0.2 });
        ui.text('Share with a friend', x + w / 2, y + 270, { size: 40, weight: 800, align: 'center' });
        ui.button(x + w / 2 - 170, y + 340, 340, 96, 'Follow', { t, t0: 0.6, press: 1.4 });
      });
    },
  };
};
