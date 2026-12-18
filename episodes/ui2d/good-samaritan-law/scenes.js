export default (ui) => {
  const { C, AC, prog } = ui;
  return {
    b1(ui, t, d) {
      ui.sweep(90, 590, 900, t, (t % 0.7));
      ui.card(160 + Math.sin(t * 34) * 18, 640, 760, 560, { t, t0: 0, title: 'Road accident', kind: 'app', glow: prog(t, 0.4, 0.9) }, (x, y, w) => {
        ui.icon('🤝', x + w / 2 + Math.sin(t * 7) * 40, y + 170, 150, { t, t0: 0.1 });
        ui.big('HELP. NO FEAR.', x + w / 2, y + 380, { t, t0: 0.3, size: 70 });
      });
    },
    b2(ui, t, d) { ui.card(160, 640, 760, 520, { t, t0: 0, title: 'Good Samaritan', kind: 'app' }, (x, y, w) => { ui.icon('🦸', x + w / 2, y + 150, 120, { t, t0: 0.1 }); ui.text('Protected by law', x + w / 2, y + 310, { size: 44, weight: 800, align: 'center', color: AC }); }); },
    b3(ui, t, d) { ui.card(160, 640, 760, 520, { t, t0: 0, title: 'MV Act, Section 134A', kind: 'app', glow: prog(t, ui.at('ഇല്ല'), ui.at('ഇല്ല') + 0.4) }, (x, y, w) => { ui.big('No case', x + w / 2, y + 170, { t, t0: 0.4, size: 100 }); ui.tag(x + w / 2 - 150, y + 320, 'Help given in good faith', AC, { t, t0: 1.2 }); }); },
    b4(ui, t, d) {
      ui.card(160, 640, 760, 520, { t, t0: 0, title: 'Your details', kind: 'app' }, (x, y, w) => {
        [['Name', 'optional'], ['Address', 'optional'], ['Phone', 'optional']].forEach(([k, v], i) => ui.row(x + 40, y + 60 + i * 130, w - 80, k, { t, t0: 0.3 + i * 0.4, h: 100, size: 30, right: v, rightColor: AC }));
      });
    },
    b5(ui, t, d) { ui.card(160, 640, 760, 520, { t, t0: 0, title: 'At the hospital', kind: 'app' }, (x, y, w) => { ui.icon('🏥', x + w / 2, y + 150, 120, { t, t0: 0.1 }); ui.button(x + w / 2 - 180, y + 300, 360, 100, 'Free to leave', { t, t0: 0.6, press: ui.at('പോകാം') }); }); },
    b6(ui, t, d) { ui.big('112', 540, 860, { t, t0: 0.2, size: 220, fam: 'mono' }); ui.tag(400, 1040, 'Call for help first', AC, { t, t0: ui.at('വിളിക്കൂ') }); },
    b7(ui, t, d) {
      ui.card(160, 640, 760, 560, { t, t0: 0, title: '403 UNLOCKED', kind: 'app', glow: 0.6 }, (x, y, w) => {
        ui.icon('📲', x + w / 2, y + 140, 120, { t, t0: 0.2 });
        ui.text('Share with a friend', x + w / 2, y + 270, { size: 40, weight: 800, align: 'center' });
        ui.button(x + w / 2 - 170, y + 340, 340, 96, 'Follow', { t, t0: 0.6, press: 1.4 });
      });
    },
  };
};
