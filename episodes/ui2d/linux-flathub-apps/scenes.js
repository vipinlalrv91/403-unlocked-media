export default (ui) => {
  const { C, AC, prog } = ui;
  return {
    b1(ui, t, d) {
      ui.sweep(90, 590, 900, t, (t % 0.7));
      ui.card(160 + Math.sin(t * 34) * 18, 640, 760, 560, { t, t0: 0, title: 'Linux', kind: 'app', glow: prog(t, 0.4, 0.9) }, (x, y, w) => {
        ui.icon('📦', x + w / 2 + Math.sin(t * 7) * 40, y + 170, 150, { t, t0: 0.1 });
        ui.big('WHERE ARE APPS?', x + w / 2, y + 380, { t, t0: 0.3, size: 72 });
      });
    },
    b2(ui, t, d) { ui.card(160, 640, 760, 520, { t, t0: 0, title: 'Flatpak + Flathub', kind: 'app', glow: prog(t, ui.at('store'), ui.at('store') + 0.4) }, (x, y, w) => { ui.icon('🏪', x + w / 2 + Math.sin(t * 4) * 16, y + 150, 110, { t, t0: 0.2 }); ui.text('Free app store', x + w / 2, y + 300, { size: 42, weight: 800, align: 'center', color: AC }); ui.tag(x + w / 2 - 130, y + 380, 'Universal app format', AC, { t, t0: ui.at('store') }); }); },
    b3(ui, t, d) { ui.card(110, 620, 860, 580, { t, t0: 0, title: 'Software Manager', kind: 'app' }, (x, y, w) => { ui.row(x + 40, y + 60, w - 80, ui.typed('vlc', t, ui.at('search') - 0.6, 6), { t, t0: 0.3, icon: '🔍', h: 95, size: 30 }); ['VLC media player', 'GIMP image editor'].forEach((s, k) => ui.row(x + 40, y + 190 + k * 115, w - 80, s, { t, t0: ui.at('search') + k * 0.3, icon: '📦', h: 95, size: 28 })); }); },
    b4(ui, t, d) { ui.card(110, 620, 860, 560, { t, t0: 0, title: 'VLC media player', kind: 'app' }, (x, y, w) => { ui.row(x + 40, y + 60, w - 80, 'Version: Flatpak (Flathub)', { t, t0: 0.3, icon: '📦', h: 100, size: 28, active: true }); ui.button(x + w / 2 - 150, y + 260, 300, 96, 'Install', { t, t0: 0.6, press: ui.at('Install') }); }); },
    b5(ui, t, d) { ui.card(110, 620, 860, 540, { t, t0: 0, title: 'Terminal', kind: 'term' }, (x, y, w) => { ui.text(ui.typed('flatpak install flathub', t, 0.3, 16), x + 50, y + 120, { size: 36, weight: 700, fam: 'mono', color: AC }); ui.text(ui.typed('  org.videolan.VLC', t, 1.8, 16), x + 50, y + 180, { size: 36, weight: 700, fam: 'mono' }); }); },
    b6(ui, t, d) { ui.card(160, 640, 760, 520, { t, t0: 0, title: 'Safety', kind: 'app', glow: prog(t, ui.at('install'), ui.at('install') + 0.4) }, (x, y, w) => { ui.icon('🛡️', x + w / 2 + Math.sin(t * 4) * 16, y + 150, 110, { t, t0: 0.2 }); ui.text('Trusted sources only', x + w / 2, y + 300, { size: 42, weight: 800, align: 'center', color: C.amber }); ui.tag(x + w / 2 - 130, y + 380, 'Check the publisher', AC, { t, t0: ui.at('install') }); }); },
    b7(ui, t, d) {
      ui.card(160, 640, 760, 560, { t, t0: 0, title: '403 UNLOCKED', kind: 'app', glow: 0.6 }, (x, y, w) => {
        ui.icon('📲', x + w / 2, y + 140, 120, { t, t0: 0.2 });
        ui.text('Share with a friend', x + w / 2, y + 270, { size: 40, weight: 800, align: 'center' });
        ui.button(x + w / 2 - 170, y + 340, 340, 96, 'Follow', { t, t0: 0.6, press: 1.4 });
      });
    },
  };
};
