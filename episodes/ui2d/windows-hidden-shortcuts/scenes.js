export default (ui) => {
  const { C, AC, prog } = ui;
  const keys = (list, y, t, t0) => { const w = list.map((k) => 40 + k.length * 26); const tot = w.reduce((a, b) => a + b, 0) + (list.length - 1) * 50; let x = 540 - tot / 2;
    list.forEach((k, i) => { ui.button(x, y, w[i], 110, k, { t, t0: t0 + i * 0.15 }); x += w[i]; if (i < list.length - 1) { ui.text('+', x + 25, y + 56, { size: 44, weight: 800, align: 'center', color: C.dim }); x += 50; } }); };
  return {
    b1(ui, t, d) {
      ui.sweep(90, 590, 900, t, (t % 0.7));
      ui.card(160 + Math.sin(t * 34) * 18, 640, 760, 560, { t, t0: 0, title: 'Windows', kind: 'app', glow: prog(t, 0.4, 0.9) }, (x, y, w) => {
        ui.icon('⌨️', x + w / 2, y + 170, 150, { t, t0: 0.1 });
        ui.big('5 SHORTCUTS', x + w / 2, y + 380, { t, t0: 0.3, size: 70 });
      });
    },
    b2(ui, t, d) {
      keys(['Win', 'V'], 620, t, 0);
      ui.card(160, 800, 760, 440, { t, t0: 0.5, title: 'Clipboard history', kind: 'app' }, (x, y, w) => {
        ['Meeting at 5 pm', 'https://example.com', 'Address: Kochi'].forEach((s, k) => ui.row(x + 30, y + 40 + k * 110, w - 60, s, { t, t0: 0.8 + k * 0.3, icon: '📋', h: 90, size: 28 }));
      });
      ui.tag(330, 1290, 'First time: turn it on', AC, { t, t0: ui.at('on') });
    },
    b3(ui, t, d) {
      keys(['Win', 'Shift', 'S'], 620, t, 0);
      ui.card(160, 800, 760, 440, { t, t0: 0.5, title: 'Snip', kind: 'app' }, (x, y, w, h) => {
        const k = prog(t, ui.at('screenshot') - 0.6, ui.at('screenshot'));
        ui.ctx.setLineDash([14, 10]); ui.ctx.strokeStyle = AC; ui.ctx.lineWidth = 5; ui.ctx.strokeRect(x + 120, y + 90, 480 * k + 1, 240 * k + 1); ui.ctx.setLineDash([]);
      });
    },
    b4(ui, t, d) {
      keys(['Win', '.'], 620, t, 0);
      ui.card(210, 800, 660, 400, { t, t0: 0.4, title: 'Emoji', kind: 'app' }, (x, y, w) => {
        ['😀', '👍', '🎉', '❤️', '🔥', '😂', '🙏', '✅'].forEach((e, k) => ui.icon(e, x + 110 + (k % 4) * 150, y + 120 + Math.floor(k / 4) * 150, 80, { t, t0: ui.at('emoji') + k * 0.06 }));
      });
    },
    b5(ui, t, d) {
      keys(['Win', 'Ctrl', 'Shift', 'B'], 620, t, 0);
      const flick = t > ui.at('restart') && t < ui.at('restart') + 0.3;
      ui.card(160, 800, 760, 420, { t, t0: 0.5, title: flick ? '' : 'Display', kind: 'app' }, (x, y, w) => {
        if (!flick) ui.text(t < ui.at('restart') ? 'Screen frozen 🥶' : 'Display driver restarted ✓', x + w / 2, y + 180, { size: 40, weight: 800, align: 'center', color: t < ui.at('restart') ? C.red : AC });
      });
    },
    b6(ui, t, d) {
      keys(['Win', 'L'], 620, t, 0);
      ui.card(260, 800, 560, 420, { t, t0: 0.4, title: 'Locked', kind: 'none', glow: prog(t, ui.at('lock'), ui.at('lock') + 0.4) }, (x, y, w) => { ui.icon('🔒', x + w / 2, y + 190, 140, { t, t0: ui.at('lock') }); });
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
