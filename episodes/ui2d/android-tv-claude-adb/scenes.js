export default (ui) => {
  const { C, AC, prog } = ui;
  const tvbox = (x, y, w, h, t, t0, body, glow) => { ui.card(x, y, w, h, { t, t0, title: 'Android TV', kind: 'app', glow }, body); ui.ctx.fillStyle = '#2b2f35'; ui.ctx.fillRect(x + w / 2 - 50, y + h + 6, 100, 16); };
  return {
    b1(ui, t, d) {
      ui.sweep(90, 590, 900, t, (t % 0.7));
      tvbox(60 + Math.sin(t * 34) * 18, 660, 440, 330, t, 0, (x, y, w) => { const a = (t * 2.2) % 6.28; ui.ctx.strokeStyle = C.red; ui.ctx.lineWidth = 10; ui.ctx.lineCap = 'round'; ui.ctx.beginPath(); ui.ctx.arc(x + w / 2, y + 150, 50, a, a + 4.2); ui.ctx.stroke(); ui.text('slow...', x + w / 2, y + 260, { size: 30, weight: 800, align: 'center', color: C.red }); });
      ui.text('+', 540, 830, { size: 60, weight: 800, align: 'center', color: C.dim });
      ui.card(580, 660, 440, 330, { t, t0: 0.4, title: 'Laptop', kind: 'term', glow: prog(t, ui.at('Claude'), ui.at('Claude') + 0.4) }, (x, y, w) => { ui.big('Claude', x + w / 2, y + 150, { t, t0: ui.at('Claude'), size: 64 }); ui.text('Code', x + w / 2, y + 240, { size: 32, weight: 700, align: 'center', color: C.dim, fam: 'mono' }); });
      ui.big('TV = FAST?', 540, 1180, { t, t0: 0.8, size: 80 });
    },
    b2(ui, t, d) {
      tvbox(160, 600, 760, 640, t, 0, (x, y, w) => {
        ui.row(x + 40, y + 60, w - 80, 'Settings > About', { t, t0: 0.2, icon: '⚙️', h: 95, size: 28 });
        const taps = Math.min(7, Math.floor(prog(t, 0.8, 2.6, (x) => x) * 7));
        ui.row(x + 40, y + 170, w - 80, 'Build', { t, t0: 0.5, icon: '👆', h: 95, size: 28, right: taps + ' / 7', rightColor: AC, active: taps === 7 });
        ui.row(x + 40, y + 290, w - 80, 'Developer options', { t, t0: ui.at('on'), icon: '🛠️', h: 95, size: 28, right: 'ON', rightColor: AC });
        ui.row(x + 40, y + 400, w - 80, 'USB debugging', { t, t0: ui.at('debugging'), icon: '🐞', h: 95, size: 28, right: 'ON', rightColor: AC });
      });
    },
    b3(ui, t, d) {
      ui.card(60, 600, 960, 330, { t, t0: 0, title: 'Laptop terminal', kind: 'term' }, (x, y, w) => {
        ui.code(x + 40, y + 70, [[['$ ', 'dim'], [ui.typed('adb connect 192.168.1.20:5555', t, 0.6, 18), 'str']], [[t > 2.6 ? 'connected to 192.168.1.20:5555' : '', 'dim']]], { t, t0: 0, size: 34, lh: 70 });
      });
      tvbox(260, 990, 560, 300, t, 1.2, (x, y, w) => { ui.text('Allow debugging?', x + w / 2, y + 90, { size: 30, weight: 800, align: 'center' }); ui.button(x + w / 2 - 110, y + 150, 220, 80, 'Allow', { t, t0: 1.5, press: ui.at('Allow') }); });
      ui.tag(80, 960, 'Same Wi-Fi • demo IP', C.dim, { t, t0: 0.4 });
    },
    b4(ui, t, d) {
      ui.card(110, 620, 860, 560, { t, t0: 0, title: 'Claude Code', kind: 'term' }, (x, y, w) => {
        ui.row(x + 40, y + 60, w - 80, 'You: TV is slow, disable unwanted apps', { t, t0: 0.3, icon: '🧑', h: 110, size: 26 });
        ui.row(x + 40, y + 210, w - 80, 'Claude: listing installed apps...', { t, t0: ui.at('disable') - 0.2, icon: '✳️', h: 110, size: 26, active: true });
        ui.code(x + 50, y + 380, [[['adb shell pm list packages', 'str']]], { t, t0: ui.at('disable') + 0.3, size: 28 });
      });
    },
    b5(ui, t, d) {
      ui.card(110, 600, 860, 620, { t, t0: 0, title: 'Claude Code', kind: 'term' }, (x, y, w) => {
        ui.code(x + 40, y + 60, [[['pm disable-user --user 0', 'str']], [['  com.example.shopping', 'val']]], { t, t0: 0.2, size: 30, lh: 56 });
        ui.row(x + 40, y + 220, w - 80, 'Allow this command?', { t, t0: 0.8, icon: '❓', h: 100, size: 28 });
        ui.button(x + 40, y + 350, 300, 90, 'Yes', { t, t0: 1.0, press: ui.at('run') });
        ui.tag(x + 380, y + 375, 'Undo: pm enable', AC, { t, t0: ui.at('Disable') });
      });
    },
    b6(ui, t, d) {
      ui.card(110, 620, 860, 580, { t, t0: 0, title: 'Safety', kind: 'app' }, (x, y, w) => {
        [['🏠', 'Launcher', "don't touch"], ['🛍️', 'Play Store', "don't touch"], ['⚙️', 'System apps', "don't touch"]].forEach(([i, s, r], k) => ui.row(x + 40, y + 50 + k * 115, w - 80, s, { t, t0: 0.2 + k * 0.3, icon: i, h: 95, size: 28, right: r, rightColor: C.red }));
        ui.row(x + 40, y + 410, w - 80, 'USB debugging', { t, t0: ui.at('off'), icon: '🐞', h: 95, size: 28, right: 'turn OFF', rightColor: AC });
      });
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
