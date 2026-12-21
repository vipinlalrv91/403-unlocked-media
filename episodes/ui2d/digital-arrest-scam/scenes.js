export default (ui) => {
  const { C, AC, prog } = ui;
  return {
    b1(ui, t, d) {
      ui.sweep(90, 590, 900, t, (t % 0.7));
      ui.card(160 + Math.sin(t * 34) * 18, 640, 760, 560, { t, t0: 0, title: 'Video call', kind: 'app', glow: prog(t, 0.4, 0.9) }, (x, y, w) => {
        ui.icon('📹', x + w / 2 + Math.sin(t * 7) * 40, y + 170, 150, { t, t0: 0.1 });
        ui.big('VIDEO ARREST?', x + w / 2, y + 380, { t, t0: 0.3, size: 72 });
      });
    },
    b2(ui, t, d) { ui.phone(270, 560, 540, 860, { t, t0: 0 }, (x, y, w, h) => { ui.text('Incoming video call', x + w / 2, y + 100, { size: 26, weight: 700, align: 'center', color: C.dim }); ui.icon('👮', x + w / 2, y + 300, 160, { t, t0: 0.3 }); ui.text('"Officer" (fake)', x + w / 2, y + 480, { size: 30, weight: 800, align: 'center', color: C.red }); ui.tag(x + 40, y + 560, 'Your name is in a case!', C.red, { t, t0: ui.at('പറയും') }); }); },
    b3(ui, t, d) { ui.card(160, 640, 760, 560, { t, t0: 0, title: 'Scammer says', kind: 'app' }, (x, y, w) => { ['"Don\'t cut the call"', '"Tell no one"', '"Pay to clear your name"'].forEach((s, k) => ui.row(x + 40, y + 60 + k * 130, w - 80, s, { t, t0: 0.3 + k * 0.5, icon: '⚠️', h: 100, size: 26 })); }); },
    b4(ui, t, d) { ui.big('DIGITAL ARREST', 540, 820, { t, t0: 0.2, size: 80, color: C.red }); ui.big('= NOT IN LAW', 540, 960, { t, t0: ui.at('ഇല്ല'), size: 80 }); },
    b5(ui, t, d) { ui.card(160, 640, 760, 520, { t, t0: 0, title: 'Real agencies', kind: 'app', glow: 0.5 }, (x, y, w) => { ['CBI', 'Police', 'Customs'].forEach((s, k) => ui.row(x + 40, y + 50 + k * 120, w - 80, s, { t, t0: 0.2 + k * 0.3, icon: '🏛️', h: 100, size: 30, right: 'no video arrest', rightColor: AC })); }); },
    b6(ui, t, d) { ui.big('1930', 540, 860, { t, t0: 0.2, size: 210, fam: 'mono' }); ui.tag(340, 1040, 'Hang up • Pay nothing • Report', AC, { t, t0: ui.at('വിളിക്കൂ') }); },
    b7(ui, t, d) {
      ui.card(160, 640, 760, 560, { t, t0: 0, title: '403 UNLOCKED', kind: 'app', glow: 0.6 }, (x, y, w) => {
        ui.icon('📲', x + w / 2, y + 140, 120, { t, t0: 0.2 });
        ui.text('Share with a friend', x + w / 2, y + 270, { size: 40, weight: 800, align: 'center' });
        ui.button(x + w / 2 - 170, y + 340, 340, 96, 'Follow', { t, t0: 0.6, press: 1.4 });
      });
    },
  };
};
