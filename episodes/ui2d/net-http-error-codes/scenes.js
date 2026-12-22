export default (ui) => {
  const { C, AC, prog } = ui;
  const code = (n, label, col, t, t0, ex) => ui.card(160, 640, 760, 560, { t, t0, title: 'Browser', kind: 'app', glow: prog(t, t0 + 0.3, t0 + 0.7) }, (x, y, w) => { ui.big(n, x + w / 2, y + 190, { t, t0: t0 + 0.2, size: 170, fam: 'mono', color: col }); ui.text(label, x + w / 2, y + 340, { size: 40, weight: 800, align: 'center' }); ui.tag(x + w / 2 - 160, y + 410, ex, col, { t, t0: t0 + 0.8 }); });
  return {
    b1(ui, t, d) {
      ui.sweep(90, 590, 900, t, (t % 0.7));
      ui.card(160 + Math.sin(t * 34) * 18, 640, 760, 560, { t, t0: 0, title: 'Browser', kind: 'app', glow: prog(t, 0.4, 0.9) }, (x, y, w) => {
        ui.icon('🚫', x + w / 2 + Math.sin(t * 7) * 40, y + 170, 150, { t, t0: 0.1 });
        ui.big('403 = ?', x + w / 2, y + 380, { t, t0: 0.3, size: 76 });
      });
    },
    b2(ui, t, d) { ui.card(60, 680, 400, 300, { t, t0: 0, title: 'You', kind: 'none' }, (x, y, w) => ui.icon('💻', x + w / 2, y + 150, 90, { t, t0: 0.1 })); ui.card(620, 680, 400, 300, { t, t0: 0.4, title: 'Server', kind: 'none' }, (x, y, w) => ui.icon('🖥️', x + w / 2, y + 150, 90, { t, t0: 0.5 })); ui.link([460, 830, 620, 830], t, 0.6); ui.big('200 · 404 · 500', 540, 1120, { t, t0: ui.at('code'), size: 70, fam: 'mono' }); },
    b3(ui, t, d) { ui.card(60, 680, 450, 440, { t, t0: 0, title: '4xx', kind: 'none' }, (x, y, w) => { ui.icon('🧑', x + w / 2, y + 150, 100, { t, t0: 0.1 }); ui.text('Your side', x + w / 2, y + 310, { size: 36, weight: 800, align: 'center', color: C.amber }); }); ui.text('vs', 540, 900, { size: 40, weight: 800, align: 'center', color: C.dim }); ui.card(570, 680, 450, 440, { t, t0: 0.6, title: '5xx', kind: 'none', glow: prog(t, ui.at('server'), ui.at('server') + 0.4) }, (x, y, w) => { ui.icon('🖥️', x + w / 2, y + 150, 100, { t, t0: 0.7 }); ui.text('Server side', x + w / 2, y + 310, { size: 36, weight: 800, align: 'center', color: C.red }); }); },
    b4(ui, t, d) { code('404', 'Not Found', C.amber, t, 0, 'Check the link'); },
    b5(ui, t, d) { code('403', 'Forbidden', AC, t, 0, 'Page exists, no access'); },
    b6(ui, t, d) { code('500', 'Server error', C.red, t, 0, 'Try again later'); },
    b7(ui, t, d) {
      ui.card(160, 640, 760, 560, { t, t0: 0, title: '403 UNLOCKED', kind: 'app', glow: 0.6 }, (x, y, w) => {
        ui.icon('📲', x + w / 2, y + 140, 120, { t, t0: 0.2 });
        ui.text('Share with a friend', x + w / 2, y + 270, { size: 40, weight: 800, align: 'center' });
        ui.button(x + w / 2 - 170, y + 340, 340, 96, 'Follow', { t, t0: 0.6, press: 1.4 });
      });
    },
  };
};
