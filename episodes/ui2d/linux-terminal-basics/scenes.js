export default (ui) => {
  const { C, AC, prog } = ui;
  const term = (ui, t, cmd, out, t0 = 0) => ui.card(90, 620, 900, 620, { t, t0, title: 'Terminal', kind: 'app' }, (x, y, w) => {
    ui.code(x + 40, y + 60, [[['$ ', 'amber'], [ui.typed(cmd, t, t0 + 0.2, 14), 'val']]].concat(t > t0 + 0.4 + cmd.length / 14 ? out.map(o => [[o, 'dim']]) : []), { t, t0, size: 40, lh: 70 });
  });
  return {
    b1(ui, t, d) {
      ui.sweep(90, 590, 900, t, (t % 0.7));
      ui.card(110 + Math.sin(t * 34) * 18, 640, 860, 560, { t, t0: 0, title: 'Terminal', kind: 'app', glow: prog(t, 0.4, 0.9) }, (x, y, w) => {
        ui.big('>_', x + w / 2, y + 200, { t, t0: 0.1, size: 160, fam: 'mono' });
        ui.text('5 commands', x + w / 2, y + 380, { size: 44, weight: 800, align: 'center' });
      });
    },
    b2(ui, t, d) { ui.sweep(90, 590, 900, t, (t % 0.7)); term(ui, t, 'pwd', ['/home/user']); ui.tag(110 + Math.sin(t * 30) * 10, 1300, 'Where am I?', AC, { t, t0: 1.0 }); },
    b3(ui, t, d) { term(ui, t, 'ls', ['Desktop  Documents  Downloads']); ui.tag(110, 1300, 'List files', AC, { t, t0: 1.0 }); },
    b4(ui, t, d) { term(ui, t, 'cd Downloads', ['~/Downloads $']); ui.tag(110, 1300, 'Change folder', AC, { t, t0: 1.4 }); },
    b5(ui, t, d) { term(ui, t, 'sudo apt update', ['[sudo] password: ••••', 'Reading package lists... Done']); ui.tag(110, 1300, 'Refresh software list', AC, { t, t0: 2.0 }); },
    b6(ui, t, d) {
      term(ui, t, 'man ls', ['LS(1)  User Commands']);
      ui.tag(110, 1300, '⚠ Never paste commands you don\'t understand', C.red, { t, t0: 1.6, size: 28 });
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
