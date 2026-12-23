export default (ui) => {
  const { C, AC, prog } = ui;
  return {
    b1(ui, t, d) {
      ui.sweep(90, 590, 900, t, (t % 0.7));
      ui.card(160 + Math.sin(t * 34) * 18, 640, 760, 560, { t, t0: 0, title: 'This PC', kind: 'app', glow: prog(t, 0.4, 0.9) }, (x, y, w) => {
        ui.icon('💾', x + w / 2 + Math.sin(t * 7) * 40, y + 170, 150, { t, t0: 0.1 });
        ui.big('STORAGE FULL?', x + w / 2, y + 380, { t, t0: 0.3, size: 72 });
      });
    },
    b2(ui, t, d) { ui.card(160, 640, 760, 520, { t, t0: 0, title: 'Windows', kind: 'app', glow: prog(t, ui.at('ഉണ്ട്'), ui.at('ഉണ്ട്') + 0.4) }, (x, y, w) => { ui.icon('🧹', x + w / 2 + Math.sin(t * 4) * 20, y + 150, 120, { t, t0: 0.2 }); ui.text('Storage Sense', x + w / 2, y + 320, { size: 48, weight: 800, align: 'center', color: AC }); }); },
    b3(ui, t, d) { ui.card(110, 620, 860, 560, { t, t0: 0, title: 'Settings > System > Storage', kind: 'app' }, (x, y, w) => { ui.row(x + 40, y + 80, w - 80, 'Storage Sense', { t, t0: 0.3, icon: '🧹', h: 110, size: 32 }); ui.toggle(x + w - 170, y + 115, prog(t, ui.at('On') - 0.3, ui.at('On'))); }); },
    b4(ui, t, d) { ui.card(110, 620, 860, 580, { t, t0: 0, title: 'Cleaning', kind: 'app' }, (x, y, w) => { [['📄', 'Temporary files'], ['🗑️', 'Old Recycle Bin items']].forEach(([ic, s], k) => ui.row(x + 40, y + 60 + k * 130, w - 80, s, { t, t0: 0.3 + k * 0.3, icon: ic, h: 105, size: 30, right: t > ui.at('ക്ലീൻ') ? 'cleaned' : '', rightColor: AC })); const k2 = prog(t, ui.at('ക്ലീൻ'), ui.at('ക്ലീൻ') + 1.2, (z) => z); ui.ctx.fillStyle = '#2b2f35'; ui.ctx.fillRect(x + 60, y + 380, w - 120, 30); ui.ctx.fillStyle = AC; ui.ctx.fillRect(x + 60, y + 380, (w - 120) * k2, 30); }); },
    b5(ui, t, d) { ui.card(110, 620, 860, 560, { t, t0: 0, title: 'Clean after', kind: 'app' }, (x, y, w) => { ui.row(x + 40, y + 60, w - 80, 'Recycle Bin', { t, t0: 0.3, icon: '🗑️', h: 105, size: 30, right: '30 days', rightColor: AC }); ui.row(x + 40, y + 200, w - 80, 'Downloads', { t, t0: 0.6, icon: '⬇️', h: 105, size: 30, right: 'Never', rightColor: C.amber }); ui.tag(x + 40, y + 360, 'Your choice', AC, { t, t0: ui.at('തിരഞ്ഞെടുക്കാം') - 0.4 }); }); },
    b6(ui, t, d) { ui.card(60, 680, 450, 440, { t, t0: 0, title: 'Downloads', kind: 'none' }, (x, y, w) => { ui.icon('⬇️', x + w / 2, y + 150, 100, { t, t0: 0.1 }); ui.text('Needed files', x + w / 2, y + 310, { size: 34, weight: 800, align: 'center', color: C.amber }); }); ui.text('→', 540, 900, { size: 44, weight: 800, align: 'center', color: C.dim }); ui.card(570, 680, 450, 440, { t, t0: 0.8, title: 'Documents', kind: 'none', glow: prog(t, ui.at('മാറ്റൂ'), ui.at('മാറ്റൂ') + 0.4) }, (x, y, w) => { ui.icon('📁', x + w / 2, y + 150, 100, { t, t0: 0.9 }); ui.text('Safe here', x + w / 2, y + 310, { size: 34, weight: 800, align: 'center', color: AC }); }); },
    b7(ui, t, d) {
      ui.card(160, 640, 760, 560, { t, t0: 0, title: '403 UNLOCKED', kind: 'app', glow: 0.6 }, (x, y, w) => {
        ui.icon('📲', x + w / 2, y + 140, 120, { t, t0: 0.2 });
        ui.text('Share with a friend', x + w / 2, y + 270, { size: 40, weight: 800, align: 'center' });
        ui.button(x + w / 2 - 170, y + 340, 340, 96, 'Follow', { t, t0: 0.6, press: 1.4 });
      });
    },
  };
};
