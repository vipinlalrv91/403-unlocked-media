export default (ui) => {
  const { C, AC, prog } = ui;
  return {
    b1(ui, t, d) {
      ui.sweep(90, 590, 900, t, (t % 0.7));
      ui.card(160 + Math.sin(t * 34) * 18, 640, 760, 560, { t, t0: 0, title: 'Browser', kind: 'app', glow: prog(t, 0.4, 0.9) }, (x, y, w) => {
        ui.icon('⌨️', x + w / 2 + Math.sin(t * 7) * 40, y + 170, 150, { t, t0: 0.1 });
        ui.big('TYPE A URL', x + w / 2, y + 380, { t, t0: 0.3, size: 72 });
      });
    },
    b2(ui, t, d) { ui.card(60, 680, 400, 300, { t, t0: 0, title: 'Browser', kind: 'none' }, (x, y, w) => ui.icon('🌐', x + w / 2, y + 150, 90, { t, t0: 0.1 })); ui.card(620, 680, 400, 300, { t, t0: 0.4, title: 'DNS', kind: 'none' }, (x, y, w) => ui.icon('📖', x + w / 2, y + 150, 90, { t, t0: 0.5 })); ui.link([460, 830, 620, 830], t, 0.6); ui.big(ui.typed('example.com = 192.0.2.10', t, 1.2, 14), 540, 1130, { t, t0: 1.0, size: 48, fam: 'mono' }); },
    b3(ui, t, d) { ui.card(60, 680, 400, 300, { t, t0: 0, title: 'Browser', kind: 'none' }, (x, y, w) => ui.icon('🌐', x + w / 2, y + 150, 90, { t, t0: 0.1 })); ui.card(620, 680, 400, 300, { t, t0: 0.4, title: 'Server', kind: 'none' }, (x, y, w) => ui.icon('🖥️', x + w / 2, y + 150, 90, { t, t0: 0.5 })); ui.link([460, 830, 620, 830], t, ui.at('connection')); ui.tag(410, 1100, '🔒 HTTPS', AC, { t, t0: ui.at('HTTPS') }); },
    b4(ui, t, d) { ui.card(110, 620, 860, 560, { t, t0: 0, title: 'Request', kind: 'term' }, (x, y, w) => { ui.text(ui.typed('GET /index.html', t, 0.4, 14), x + 50, y + 110, { size: 40, weight: 700, fam: 'mono', color: AC }); ui.text(ui.typed('Host: example.com', t, 1.4, 14), x + 50, y + 180, { size: 34, weight: 700, fam: 'mono' }); }); },
    b5(ui, t, d) { ui.card(110, 620, 860, 580, { t, t0: 0, title: 'Response', kind: 'app' }, (x, y, w) => { [['📄', 'HTML'], ['🎨', 'CSS'], ['🖼️', 'Images']].forEach(([ic, s], k) => ui.row(x + 40, y + 50 + k * 120, w - 80, s, { t, t0: 0.3 + k * 0.3, icon: ic, h: 100, size: 30, right: '200 OK', rightColor: AC })); }); },
    b6(ui, t, d) { ui.phone(270, 560, 540, 860, { t, t0: 0 }, (x, y, w, h) => { const p = prog(t, ui.at('വരയ്ക്കും') - 1.2, ui.at('വരയ്ക്കും'), (z) => z); ui.ctx.fillStyle = '#2b2f35'; ui.ctx.fillRect(x + 40, y + 120, (w - 80) * Math.min(1, p * 2), 60); ui.ctx.fillStyle = '#3a4250'; ui.ctx.fillRect(x + 40, y + 210, (w - 80), 300 * Math.max(0, p * 2 - 1)); ui.tag(x + 40, y + h - 120, '< 1 second', AC, { t, t0: ui.at('second') }); }); },
    b7(ui, t, d) {
      ui.card(160, 640, 760, 560, { t, t0: 0, title: '403 UNLOCKED', kind: 'app', glow: 0.6 }, (x, y, w) => {
        ui.icon('📲', x + w / 2, y + 140, 120, { t, t0: 0.2 });
        ui.text('Share with a friend', x + w / 2, y + 270, { size: 40, weight: 800, align: 'center' });
        ui.button(x + w / 2 - 170, y + 340, 340, 96, 'Follow', { t, t0: 0.6, press: 1.4 });
      });
    },
  };
};
