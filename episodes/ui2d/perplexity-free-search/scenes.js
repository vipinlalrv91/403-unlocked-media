export default (ui) => {
  const { C, AC, prog } = ui;
  const ask = (x, y, w, t, t0, q) => ui.row(x, y, w, '🔍 ' + ui.typed(q, t, t0, 22), { t, t0, h: 96, size: 30, active: true });
  return {
    b1(ui, t, d) {
      ui.card(110, 620, 860, 700, { t, t0: 0, title: 'AI search', kind: 'app' }, (x, y, w) => {
        ask(x + 30, y + 30, w - 60, t, 0.2, 'Best way to learn Python?');
        ui.text('Answer…', x + 40, y + 200, { size: 32, weight: 700 });
        ['[1] python.org', '[2] docs.python.org', '[3] w3schools.com'].forEach((s, i) => ui.tag(x + 40 + i * 0, y + 270 + i * 80, s, AC, { t, t0: 1.0 + i * 0.2, size: 28 }));
      });
    },
    b2(ui, t, d) {
      ui.card(110, 600, 860, 720, { t, t0: 0, title: 'Perplexity', kind: 'app' }, (x, y, w) => {
        ask(x + 30, y + 30, w - 60, t, 0.1, 'What is UPI Lite?');
        ui.code(x + 40, y + 190, [[['UPI Lite lets you pay', 'val']], [['small amounts without', 'val']], [['a PIN every time…', 'val']]], { t, t0: 0.9, size: 34, lh: 58, step: 0.25 });
      });
    },
    b3(ui, t, d) {
      ui.card(110, 600, 860, 720, { t, t0: 0, title: 'Answer', kind: 'app' }, (x, y, w) => {
        ui.code(x + 40, y + 60, [[['…without a PIN ', 'val'], ['[1]', 'amber']], [['for small payments ', 'val'], ['[2]', 'amber']]], { t, t0: 0.1, size: 34, lh: 60 });
        ui.text('Sources', x + 40, y + 250, { size: 32, weight: 800 });
        ['[1] npci.org.in', '[2] rbi.org.in'].forEach((s, i) => ui.row(x + 30, y + 300 + i * 110, w - 60, s, { t, t0: (ui.at('sources') || 0.8) + i * 0.25, icon: '🔗', h: 90, size: 30, active: i === 0 }));
      });
    },
    b4(ui, t, d) {
      ui.card(110, 600, 860, 300, { t, t0: 0, title: 'Sources', kind: 'none' }, (x, y, w) => ui.row(x + 30, y + 40, w - 60, '[1] npci.org.in', { t, t0: 0.1, icon: '🔗', h: 90, size: 30, active: true }));
      ui.cursor(700, 720 + 20 * (1 - prog(t, 0, 0.5)), t, 0.6);
      ui.link([540, 905, 540, 990], t, 0.7, 0.4);
      ui.card(140, 990, 800, 340, { t, t0: 0.9, title: 'npci.org.in', kind: 'app', glow: prog(t, 1.3, 1.7) }, (x, y, w) => {
        ui.text('Official page', x + 40, y + 70, { size: 36, weight: 800 });
        ui.chip(x + w / 2, y + 190, 'Matches ✓', { t, t0: 1.5, align: 'center' });
      });
    },
    b5(ui, t, d) {
      ui.card(80, 620, 440, 520, { t, t0: 0, title: 'Free', kind: 'none', glow: prog(t, 0.4, 0.8) }, (x, y, w) => {
        ui.big('₹0', x + w / 2, y + 120, { t, t0: 0.3, size: 110 });
        ui.text('Basic search', x + w / 2, y + 260, { size: 32, align: 'center' });
        ui.text('with sources', x + w / 2, y + 310, { size: 32, align: 'center', color: C.dim });
      });
      ui.card(560, 620, 440, 520, { t, t0: 0.6, title: 'Pro', kind: 'none' }, (x, y, w) => {
        ui.big('PRO', x + w / 2, y + 120, { t, t0: 0.9, size: 100, fam: 'mono', color: C.text });
        ui.text('More features', x + w / 2, y + 260, { size: 32, align: 'center' });
        ui.text('paid plan', x + w / 2, y + 310, { size: 32, align: 'center', color: C.dim });
      });
    },
    b6(ui, t, d) {
      ui.card(110, 620, 860, 360, { t, t0: 0, title: 'AI answer', kind: 'app' }, (x, y, w) => {
        ui.code(x + 40, y + 70, [[['Fact: ', 'dim'], ['…maybe wrong', 'red']]], { t, t0: 0.2, size: 36 });
        ui.big('⚠', x + w - 120, y + 120, { t, t0: 0.5, size: 110, color: C.amber || '#f5b941' });
      });
      ui.card(140, 1060, 800, 260, { t, t0: 0.9, title: 'tip', kind: 'file' }, (x, y) => ui.code(x + 34, y + 60, [[['# ', 'com'], ['open the source, then decide', 'str']]], { t, t0: 1.1 }));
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
