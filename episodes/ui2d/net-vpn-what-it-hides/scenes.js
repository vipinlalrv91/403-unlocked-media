export default (ui) => {
  const { C, AC, prog } = ui;
  const node = (x, y, icon, label, t, t0, glow) => ui.card(x, y, 260, 240, { t, t0, title: label, kind: 'none', glow }, (cx, cy, cw) => ui.icon(icon, cx + cw / 2, cy + 120, 80, { t, t0: t0 + 0.1 }));
  return {
    b1(ui, t, d) {
      ui.sweep(90, 590, 900, t, (t % 0.7));
      ui.card(160 + Math.sin(t * 34) * 18, 640, 760, 560, { t, t0: 0, title: 'VPN', kind: 'app', glow: prog(t, 0.4, 0.9) }, (x, y, w) => {
        ui.icon('🫥', x + w / 2 + Math.sin(t * 7) * 40, y + 170, 150, { t, t0: 0.1 });
        ui.big('INVISIBLE?', x + w / 2, y + 380, { t, t0: 0.3, size: 80 });
      });
    },
    b2(ui, t, d) {
      node(60, 700, '📱', 'You', t, 0); node(760, 700, '🖥️', 'VPN server', t, 0.3);
      const k = prog(t, ui.at('tunnel') - 0.6, ui.at('tunnel') + 0.2);
      ui.ctx.fillStyle = 'rgba(200,240,74,0.18)'; ui.ctx.strokeStyle = AC; ui.ctx.lineWidth = 4; ui.ctx.beginPath(); ui.ctx.roundRect(320, 780, 440 * k + 1, 80, 40); ui.ctx.fill(); ui.ctx.stroke();
      ui.icon('🔒', 540, 820, 54, { t, t0: ui.at('tunnel') });
    },
    b3(ui, t, d) {
      node(60, 640, '📱', 'You', t, 0); node(760, 640, '🖥️', 'VPN', t, 0);
      ui.ctx.fillStyle = 'rgba(200,240,74,0.18)'; ui.ctx.fillRect(320, 720, 440, 80); ui.icon('🔒', 540, 760, 50, { t, t0: 0 });
      ui.row(160, 980, 760, 'Café Wi-Fi people', { t, t0: 0.4, icon: '👀', h: 100, size: 30, right: 'hidden', rightColor: AC });
      ui.row(160, 1110, 760, 'Your ISP', { t, t0: 0.8, icon: '🏢', h: 100, size: 30, right: 'hidden', rightColor: AC });
    },
    b4(ui, t, d) {
      ui.card(160, 640, 760, 520, { t, t0: 0, title: 'Website sees', kind: 'app' }, (x, y, w) => {
        ui.row(x + 40, y + 80, w - 80, 'Your IP: 49.xx.xx.12', { t, t0: 0.2, icon: '❌', h: 100, size: 28, mono: true });
        ui.row(x + 40, y + 220, w - 80, 'VPN IP: 103.xx.xx.7', { t, t0: 0.8, icon: '✅', h: 100, size: 28, mono: true, active: true });
        ui.tag(x + 40, y + 370, 'Demo addresses', C.dim, { t, t0: 1.4 });
      });
    },
    b5(ui, t, d) { node(410, 660, '🏢', 'VPN company', t, 0, prog(t, ui.at('കാണാം'), ui.at('കാണാം') + 0.4)); ui.icon('👁️', 540, 1040, 110, { t, t0: ui.at('കാണാം') }); ui.tag(330, 1160, 'Pick a trusted service', AC, { t, t0: ui.at('നല്ല') }); },
    b6(ui, t, d) {
      ui.card(160, 640, 760, 560, { t, t0: 0, title: 'VPN does NOT stop', kind: 'app' }, (x, y, w) => {
        [['🔑', 'Sites you log in to'], ['🦠', 'Viruses'], ['🎣', 'Fake links']].forEach(([i, s], k) => ui.row(x + 40, y + 60 + k * 130, w - 80, s, { t, t0: 0.3 + k * 0.4, icon: i, h: 100, size: 30, right: '✗', rightColor: C.red }));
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
