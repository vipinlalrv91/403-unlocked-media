export default (ui) => {
  const { C, AC, prog } = ui;
  return {
    b1(ui, t, d) {
      ui.sweep(90, 590, 900, t, (t % 0.7));
      ui.card(160 + Math.sin(t * 34) * 18, 640, 760, 560, { t, t0: 0, title: 'Linux', kind: 'app', glow: prog(t, 0.4, 0.9) }, (x, y, w) => {
        ui.icon('⏪', x + w / 2 + Math.sin(t * 7) * 40, y + 170, 150, { t, t0: 0.1 });
        ui.big('UNDO FOR LINUX', x + w / 2, y + 380, { t, t0: 0.3, size: 72 });
      });
    },
    b2(ui, t, d) { ui.card(60, 680, 450, 440, { t, t0: 0, title: 'After update', kind: 'none' }, (x, y, w) => { ui.icon('😵', x + w / 2, y + 150, 100, { t, t0: 0.1 }); ui.text('Problem', x + w / 2, y + 310, { size: 36, weight: 800, align: 'center', color: C.red }); }); ui.text('→', 540, 900, { size: 50, weight: 800, align: 'center', color: C.dim }); ui.card(570, 680, 450, 440, { t, t0: 0.8, title: 'Timeshift', kind: 'none', glow: prog(t, ui.at('ഉണ്ട്'), ui.at('ഉണ്ട്') + 0.4) }, (x, y, w) => { ui.icon('⏪', x + w / 2, y + 150, 100, { t, t0: 0.9 }); ui.text('Free tool', x + w / 2, y + 310, { size: 36, weight: 800, align: 'center', color: AC }); }); },
    b3(ui, t, d) { ui.card(110, 620, 860, 580, { t, t0: 0, title: 'Timeshift setup', kind: 'app' }, (x, y, w) => { ui.row(x + 40, y + 60, w - 80, 'Snapshot type: RSYNC', { t, t0: 0.3, icon: '📸', h: 95, size: 28, active: t > 1.0 }); ui.row(x + 40, y + 180, w - 80, 'Location: disk (demo)', { t, t0: 0.6, icon: '💽', h: 95, size: 28, active: t > ui.at('select') }); ui.button(x + w / 2 - 150, y + 330, 300, 90, 'Next', { t, t0: 0.9, press: ui.at('select') + 0.4 }); }); },
    b4(ui, t, d) { ui.card(110, 620, 860, 560, { t, t0: 0, title: 'Schedule', kind: 'app' }, (x, y, w) => { ['Daily', 'Weekly'].forEach((s, k) => { ui.row(x + 40, y + 60 + k * 140, w - 80, s, { t, t0: 0.3 + k * 0.3, icon: '📅', h: 105, size: 30 }); ui.toggle(x + w - 170, y + 92 + k * 140, prog(t, ui.at('on') - 0.3 + k * 0.3, ui.at('on') + k * 0.3)); }); }); },
    b5(ui, t, d) { ui.card(110, 620, 860, 580, { t, t0: 0, title: 'Snapshots', kind: 'app' }, (x, y, w) => { ['20 Dec 09:00', '21 Dec 09:00', '22 Dec 09:00'].forEach((s, k) => ui.row(x + 40, y + 50 + k * 110, w - 80, s, { t, t0: 0.2 + k * 0.2, icon: '📸', h: 92, size: 28, mono: true, active: k === 1 && t > 1.2 })); ui.button(x + w / 2 - 150, y + 400, 300, 90, 'Restore', { t, t0: 0.8, press: ui.at('Restore') }); }); },
    b6(ui, t, d) { ui.card(60, 680, 450, 440, { t, t0: 0, title: 'Timeshift', kind: 'none' }, (x, y, w) => { ui.icon('⚙️', x + w / 2, y + 150, 100, { t, t0: 0.1 }); ui.text('System files', x + w / 2, y + 310, { size: 34, weight: 800, align: 'center', color: AC }); }); ui.card(570, 680, 450, 440, { t, t0: 1.2, title: 'Photos, docs', kind: 'none', glow: prog(t, ui.at('backup'), ui.at('backup') + 0.4) }, (x, y, w) => { ui.icon('🖼️', x + w / 2, y + 150, 100, { t, t0: 1.3 }); ui.text('Separate backup', x + w / 2, y + 310, { size: 34, weight: 800, align: 'center', color: C.amber }); }); },
    b7(ui, t, d) {
      ui.card(160, 640, 760, 560, { t, t0: 0, title: '403 UNLOCKED', kind: 'app', glow: 0.6 }, (x, y, w) => {
        ui.icon('📲', x + w / 2, y + 140, 120, { t, t0: 0.2 });
        ui.text('Share with a friend', x + w / 2, y + 270, { size: 40, weight: 800, align: 'center' });
        ui.button(x + w / 2 - 170, y + 340, 340, 96, 'Follow', { t, t0: 0.6, press: 1.4 });
      });
    },
  };
};
