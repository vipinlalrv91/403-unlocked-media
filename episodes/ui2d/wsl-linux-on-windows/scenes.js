export default (ui) => {
  const { C, AC, prog, ctx } = ui;
  const term = (x, y, w, h, title, t, t0, lines) => ui.card(x, y, w, h, { t, t0, title, kind: 'term' }, (bx, by) => ui.code(bx + 34, by + 54, lines, { t, t0: t0 + 0.25, size: 32 }));
  return {
    b1(ui, t, d) {
      ui.card(90, 600, 900, 330, { t, t0: 0.0, title: 'Windows', kind: 'app' }, (x, y, w) => {
        ['📁  Files', '🌐  Browser', '⚙️  Settings'].forEach((s, i) => ui.row(x + 30, y + 26 + i * 76, w - 60, s, { t, t0: 0.15 + i * 0.08, h: 64, size: 28 }));
      });
      const p = ui.link([540, 935, 540, 1040], t, 0.6, 0.45);
      ui.card(140, 1040, 800, 330, { t, t0: 0.75, title: 'user@ubuntu: ~', kind: 'term', glow: prog(t, 1.0, 1.4) }, (x, y) => {
        ui.code(x + 34, y + 56, [[['$ ', 'str'], [ui.typed('uname -o', t, 1.0, 18), 'val']]], {});
        if (t > 1.6) ui.code(x + 34, y + 120, [[['GNU/Linux', 'str']]], { t, t0: 1.6 });
      });
      if (t > 0.9) ui.chip(540, 1000, 'Linux', { t, t0: 0.9, icon: '>', mono: true, align: 'center' });
    },
    b2(ui, t, d) {
      ui.card(110, 610, 860, 560, { t, t0: 0, title: 'Windows Subsystem for Linux', kind: 'app' }, (x, y, w) => {
        ui.big('WSL', x + w / 2, y + 150, { t, t0: 0.25, size: 150, fam: 'mono' });
        ui.tag(x + w / 2 - 190, y + 300, 'Free', AC, { t, t0: 0.7, size: 30 });
        ui.tag(x + w / 2 - 40, y + 300, 'By Microsoft', C.text, { t, t0: 0.9, size: 30 });
        ui.code(x + 60, y + 400, [[['# ', 'com'], ['Linux, inside Windows', 'com']]], { t, t0: 1.1 });
      });
      ui.sweep(110, 1172, 860, t, 1.2);
    },
    b3(ui, t, d) {
      ui.button(270, 600, 540, 96, 'Run as administrator', { t, t0: 0, ghost: true, press: 0.75 });
      ui.cursor(lerpX(t), 680 + (1 - prog(t, 0, 0.7)) * 120, t, 0.75);
      ui.card(80, 780, 920, 470, { t, t0: 0.85, title: 'Administrator: PowerShell', kind: 'term' }, (x, y, w) => {
        ui.code(x + 34, y + 60, [[['PS C:\\> ', 'dim'], [ui.typed('wsl --install', t, 1.2, 14), 'str']]], {});
        ui.hl(x + 22, y + 32, w - 44, 58, t, 2.3);
        if (t > 2.6) ui.code(x + 34, y + 150, [[['# ', 'com'], ['one command, that\'s it', 'com']]], { t, t0: 2.6 });
      });
      ui.sweep(80, 1252, 920, t, 2.4);
      function lerpX(t) { return 900 - 260 * prog(t, 0, 0.7); }
    },
    b4(ui, t, d) {
      term(80, 580, 920, 420, 'Administrator: PowerShell', t, 0, [
        [['Installing: ', 'dim'], ['Virtual Machine Platform', 'val']],
        [['Installing: ', 'dim'], ['Windows Subsystem for Linux', 'val']],
        [['Installing: ', 'dim'], ['Ubuntu', 'str']],
        [['Restart required ✓', 'amber']]]);
      ui.button(370, 1040, 340, 92, 'Restart', { t, t0: 0.9, press: 1.3 });
      const p = ui.link([540, 1135, 540, 1230], t, 1.5, 0.45);
      ui.card(190, 1230, 700, 200, { t, t0: 1.7, title: 'Ubuntu', kind: 'term', glow: prog(t, 2.0, 2.4) }, (x, y) => ui.code(x + 34, y + 62, [[['user@ubuntu:~$ ', 'str'], ['ready ✓', 'val']]], { t, t0: 2.0 }));
      if (t > 1.6) ui.chip(540, 1185, 'Ubuntu', { t, t0: 1.6, icon: '✓', align: 'center' });
    },
    b5(ui, t, d) {
      ui.card(80, 640, 440, 400, { t, t0: 0, title: 'Windows 11', kind: 'none' }, (x, y, w) => { ui.big('✓', x + w / 2, y + 150, { t, t0: 0.4, size: 150 }); ui.tag(x + w / 2, y + 270, 'Supported', AC, { t, t0: 0.6, align: 'center' }); });
      ui.card(560, 640, 440, 400, { t, t0: 0.25, title: 'Windows 10', kind: 'none' }, (x, y, w) => { ui.big('✓', x + w / 2, y + 150, { t, t0: 0.8, size: 150 }); ui.tag(x + w / 2, y + 270, 'Version 2004+', AC, { t, t0: 1.0, align: 'center' }); });
      ui.chip(540, 1150, 'Build 19041 or newer', { t, t0: 1.3, icon: 'i', align: 'center', size: 30 });
    },
    b6(ui, t, d) {
      ui.card(80, 600, 440, 380, { t, t0: 0, title: 'Dual boot', kind: 'none' }, (x, y, w) => { ui.big('✗', x + w / 2, y + 120, { t, t0: 0.3, size: 130, color: C.red }); ui.text('restart every time', x + w / 2, y + 240, { size: 30, align: 'center', color: C.dim }); });
      ui.card(560, 600, 440, 380, { t, t0: 0.2, title: 'WSL', kind: 'none', glow: prog(t, 0.6, 1.0) }, (x, y, w) => { ui.big('✓', x + w / 2, y + 120, { t, t0: 0.6, size: 130 }); ui.text('Linux in a window', x + w / 2, y + 240, { size: 30, align: 'center', color: C.text }); });
      term(140, 1040, 800, 380, 'user@ubuntu: ~', t, 1.0, [[['$ ', 'str'], ['ls', 'val']], [['$ ', 'str'], ['cd projects', 'val']], [['$ ', 'str'], ['sudo apt update', 'val']]]);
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
