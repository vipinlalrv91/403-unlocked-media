export default (ui) => {
  const { C, AC, prog } = ui;
  return {
    b1(ui, t, d) {
      ui.sweep(90, 590, 900, t, (t % 0.7));
      ui.card(50 + Math.sin(t * 34) * 16, 660, 410, 460, { t, t0: 0, title: 'Kali', kind: 'app' }, (x, y, w) => { ui.big('K', x + w / 2, y + 190, { t, t0: 0.1, size: 160, fam: 'mono' }); });
      ui.text('vs', 540, 900, { size: 50, weight: 800, align: 'center', color: AC });
      ui.card(620 - Math.sin(t * 34) * 16, 660, 410, 460, { t, t0: 0.2, title: 'Parrot', kind: 'app' }, (x, y, w) => { ui.big('P', x + w / 2, y + 190, { t, t0: 0.3, size: 160, fam: 'mono' }); });
    },
    b2(ui, t, d) {
      ui.sweep(90, 590, 900, t, (t % 0.7));
      ui.card(160 + Math.sin(t * 30) * 12, 640, 760, 520, { t, t0: 0, title: 'Both', kind: 'none', glow: prog(t, 0.6, 1.0) }, (x, y, w) => {
        ui.icon('🐧', x + w / 2, y + 140, 130, { t, t0: 0.1 });
        ui.text('Debian-based security Linux', x + w / 2, y + 310, { size: 36, weight: 800, align: 'center' });
      });
    },
    b3(ui, t, d) {
      ui.card(110, 620, 860, 640, { t, t0: 0, title: 'Kali Linux', kind: 'app' }, (x, y, w) => {
        ['Security testing tools', 'For professionals', 'Heavier default setup'].forEach((s, k) => ui.row(x + 30, y + 50 + k * 140, w - 60, s, { t, t0: 0.2 + k * 0.4, icon: '🛡️', h: 110, size: 30 }));
      });
    },
    b4(ui, t, d) {
      ui.card(110, 620, 860, 640, { t, t0: 0, title: 'Parrot OS', kind: 'app' }, (x, y, w) => {
        ['Lighter', 'Privacy focus', 'Home edition: daily use'].forEach((s, k) => ui.row(x + 30, y + 50 + k * 140, w - 60, s, { t, t0: 0.2 + k * 0.4, icon: '🦜', h: 110, size: 30 }));
      });
    },
    b5(ui, t, d) {
      ui.card(110, 600, 860, 360, { t, t0: 0, title: 'Your PC', kind: 'app' }, (x, y, w) => {
        ui.row(x + 30, y + 50, w - 60, 'Virtual machine', { t, t0: 0.2, icon: '🖥️', h: 110, size: 32, active: true });
      });
      ui.link([540, 960, 540, 1020], t, 0.8, 0.3);
      ui.card(110, 1020, 860, 340, { t, t0: 1.0, title: 'Practice legally', kind: 'none' }, (x, y, w) => {
        ['🏠 Home lab', '🚩 CTF'].forEach((s, i) => ui.row(x + 30 + i * 410, y + 50, 380, s, { t, t0: 1.2 + i * 0.3, h: 100, size: 30, right: '✓', rightColor: AC }));
      });
    },
    b6(ui, t, d) {
      ui.card(110, 640, 860, 560, { t, t0: 0, title: '⚠ Legal warning', kind: 'none', glow: prog(t, 0.6, 1.0) }, (x, y, w) => {
        ui.text('No permission = crime', x + w / 2, y + 120, { size: 46, weight: 800, align: 'center', color: C.red });
        ui.text('IT Act 2000 · Sec 43 / 66', x + w / 2, y + 220, { size: 34, align: 'center' });
        ui.tag(x + w / 2 - 160, y + 320, 'Educational only', AC, { t, t0: 1.0 });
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
