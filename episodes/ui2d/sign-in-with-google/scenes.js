export default (ui) => {
  const { C, AC, prog } = ui;
  const appCard = (x, y, w, h, t, t0, title) => ui.card(x, y, w, h, { t, t0, title, kind: 'app' }, (bx, by, bw) => {
    ui.text('Welcome back', bx + bw / 2, by + 70, { size: 40, weight: 800, align: 'center' });
    ui.button(bx + 60, by + 130, bw - 120, 96, '🔑  Sign in with Google', { t, t0: t0 + 0.3, ghost: true });
  });
  return {
    b1(ui, t, d) {
      appCard(140, 620, 800, 340, t, 0, 'any-app.example');
      ui.link([540, 965, 540, 1080], t, 0.8, 0.4);
      ui.card(140, 1080, 800, 300, { t, t0: 1.0, title: 'How it works?', kind: 'none', glow: prog(t, 1.2, 1.6) }, (x, y, w) => {
        ui.big('?', x + w / 2, y + 130, { t, t0: 1.2, size: 150 });
      });
    },
    b2(ui, t, d) {
      ui.card(110, 600, 860, 640, { t, t0: 0, title: 'Browser', kind: 'app' }, (x, y, w) => {
        ui.row(x + 30, y + 24, w - 60, '🔒  accounts.google.com', { t, t0: 0.2, h: 70, size: 30, active: true });
        ui.hl(x + 26, y + 20, w - 52, 78, t, ui.at('accounts') || 2.0);
        ui.text('Sign in', x + w / 2, y + 190, { size: 46, weight: 800, align: 'center' });
        ui.row(x + 80, y + 250, w - 160, 'Email or phone', { t, t0: 0.5, h: 72, size: 28 });
        ui.row(x + 80, y + 340, w - 160, '••••••••', { t, t0: 0.7, h: 72, size: 28 });
        ui.button(x + w - 330, y + 450, 250, 84, 'Next', { t, t0: 0.9 });
      });
      ui.chip(540, 1310, 'Check the address', { t, t0: (ui.at('accounts') || 2.0) + 0.3, icon: '!', align: 'center' });
    },
    b3(ui, t, d) {
      ui.card(80, 620, 420, 360, { t, t0: 0, title: 'Google', kind: 'none', glow: prog(t, 0.4, 0.8) }, (x, y, w) => {
        ui.icon('🔑', x + w / 2, y + 120, 110, { t, t0: 0.2 });
        ui.tag(x + w / 2, y + 240, 'Password', AC, { t, t0: 0.5, align: 'center' });
      });
      ui.card(580, 620, 420, 360, { t, t0: 0.3, title: 'The app', kind: 'none' }, (x, y, w) => {
        ui.big('✗', x + w / 2, y + 120, { t, t0: 1.0, size: 130, color: C.red });
        ui.text('no password', x + w / 2, y + 250, { size: 30, align: 'center', color: C.dim });
      });
      ui.card(140, 1060, 800, 260, { t, t0: 1.3, title: 'note', kind: 'file' }, (x, y) => ui.code(x + 34, y + 60, [[['# ', 'com'], ['password never sent to the app', 'com']]], { t, t0: 1.5 }));
    },
    b4(ui, t, d) {
      ui.card(110, 600, 860, 720, { t, t0: 0, title: 'any-app.example wants to', kind: 'app' }, (x, y, w) => {
        ui.text('Share with any-app.example:', x + 50, y + 60, { size: 32, weight: 700 });
        ['👤  Name', '✉️  Email address', '🖼️  Profile photo'].forEach((s, i) => ui.row(x + 40, y + 110 + i * 100, w - 80, s, { t, t0: 0.3 + i * 0.35, h: 84, size: 32, right: '✓' }));
        ui.button(x + 40, y + 450, (w - 100) / 2, 92, 'Cancel', { t, t0: 1.4, ghost: true });
        ui.button(x + 60 + (w - 100) / 2, y + 450, (w - 100) / 2, 92, 'Continue', { t, t0: 1.5 });
      });
    },
    b5(ui, t, d) {
      ui.card(80, 620, 380, 300, { t, t0: 0, title: 'Google', kind: 'none' }, (x, y, w) => ui.icon('🔐', x + w / 2, y + 140, 110, { t, t0: 0.1 }));
      ui.card(620, 620, 380, 300, { t, t0: 0.15, title: 'The app', kind: 'none', glow: prog(t, 1.4, 1.8) }, (x, y, w) => ui.icon('📱', x + w / 2, y + 140, 110, { t, t0: 0.25 }));
      ui.link([460, 770, 620, 770], t, 0.6, 0.6);
      ui.chip(540, 700, 'code', { t, t0: 0.7, icon: '#', mono: true, align: 'center' });
      ui.card(140, 1010, 800, 300, { t, t0: 1.4, title: 'any-app.example', kind: 'app', glow: prog(t, 1.8, 2.2) }, (x, y, w) => {
        ui.big('✓', x + 120, y + 120, { t, t0: 1.8, size: 110 });
        ui.text('Logged in', x + 230, y + 140, { size: 48, weight: 800 });
      });
    },
    b6(ui, t, d) {
      ui.card(110, 600, 860, 700, { t, t0: 0, title: 'Google Account › Security', kind: 'app' }, (x, y, w) => {
        ui.text('Third-party connections', x + 50, y + 60, { size: 34, weight: 800 });
        ['🎮  game-app.example', '🛒  shop-app.example', '📝  notes-app.example'].forEach((s, i) => ui.row(x + 40, y + 110 + i * 100, w - 80, s, { t, t0: 0.3 + i * 0.2, h: 84, size: 30, active: i === 0 && t > 1.2 }));
        ui.button(x + w - 320, y + 450, 260, 90, 'Remove', { t, t0: 1.0, press: 1.8 });
      });
      ui.cursor(820 - 140 * prog(t, 0.8, 1.6), 1130 - 60 * prog(t, 0.8, 1.6), t, 1.8);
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
