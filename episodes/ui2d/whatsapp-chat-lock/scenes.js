export default (ui) => {
  const { C, AC, prog } = ui;
  return {
    b1(ui, t, d) {
      ui.sweep(90, 590, 900, t, (t % 0.7));
      ui.card(160 + Math.sin(t * 34) * 18, 640, 760, 560, { t, t0: 0, title: 'Chats', kind: 'app', glow: prog(t, 0.4, 0.9) }, (x, y, w) => {
        ui.icon('🔒', x + w / 2 + Math.sin(t * 7) * 40, y + 170, 150, { t, t0: 0.1 });
        ui.big('HIDE A CHAT', x + w / 2, y + 380, { t, t0: 0.3, size: 72 });
      });
    },
    b2(ui, t, d) { ui.phone(270, 560, 540, 860, { t, t0: 0 }, (x, y, w, h) => { ['Friend (demo)', 'Family group', 'Office'].forEach((s, k) => ui.row(x + 30, y + 120 + k * 110, w - 60, s, { t, t0: 0.2 + k * 0.2, icon: '💬', h: 90, size: 26, active: k === 0 && t > 1.5 })); ui.button(x + 60, y + 520, w - 120, 90, 'Lock chat', { t, t0: 1.8, press: ui.at('select') }); }); },
    b3(ui, t, d) { ui.card(160, 640, 760, 520, { t, t0: 0, title: 'Locked chat', kind: 'app', glow: prog(t, ui.at('വേണം'), ui.at('വേണം') + 0.4) }, (x, y, w) => { ui.icon('👆', x + w / 2 + Math.sin(t * 4) * 16, y + 150, 110, { t, t0: 0.2 }); ui.text('Fingerprint to open', x + w / 2, y + 300, { size: 42, weight: 800, align: 'center', color: AC }); ui.tag(x + w / 2 - 130, y + 380, 'Or phone lock', AC, { t, t0: ui.at('വേണം') }); }); },
    b4(ui, t, d) { ui.card(110, 620, 860, 560, { t, t0: 0, title: 'Locked chats > Secret code', kind: 'app' }, (x, y, w) => { ui.row(x + 40, y + 70, w - 80, ui.typed('••••••', t, 0.8, 6), { t, t0: 0.3, icon: '🔑', h: 105, size: 36, mono: true }); ui.button(x + w / 2 - 150, y + 260, 300, 96, 'Confirm', { t, t0: 0.6, press: ui.at('സെറ്റ്') }); }); },
    b5(ui, t, d) { ui.phone(270, 560, 540, 860, { t, t0: 0 }, (x, y, w, h) => { ui.row(x + 30, y + 120, w - 60, ui.typed('••••••', t, 0.6, 6), { t, t0: 0.2, icon: '🔍', h: 90, size: 30, mono: true }); ui.row(x + 30, y + 260, w - 60, 'Locked chats (1)', { t, t0: ui.at('കാണും') - 0.4, icon: '🔒', h: 90, size: 26, active: true }); }); },
    b6(ui, t, d) { ui.card(160, 640, 760, 520, { t, t0: 0, title: 'Careful', kind: 'app', glow: prog(t, ui.at('മായും'), ui.at('മായും') + 0.4) }, (x, y, w) => { ui.icon('⚠️', x + w / 2 + Math.sin(t * 4) * 16, y + 150, 110, { t, t0: 0.2 }); ui.text('Unlock + clear = deleted', x + w / 2, y + 300, { size: 42, weight: 800, align: 'center', color: C.red }); ui.tag(x + w / 2 - 130, y + 380, 'Messages and media', AC, { t, t0: ui.at('മായും') }); }); },
    b7(ui, t, d) {
      ui.card(160, 640, 760, 560, { t, t0: 0, title: '403 UNLOCKED', kind: 'app', glow: 0.6 }, (x, y, w) => {
        ui.icon('📲', x + w / 2, y + 140, 120, { t, t0: 0.2 });
        ui.text('Share with a friend', x + w / 2, y + 270, { size: 40, weight: 800, align: 'center' });
        ui.button(x + w / 2 - 170, y + 340, 340, 96, 'Follow', { t, t0: 0.6, press: 1.4 });
      });
    },
  };
};
