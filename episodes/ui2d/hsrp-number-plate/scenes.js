export default (ui) => {
  const { C, AC, prog } = ui;
  const plate = (t, hl) => ui.card(110, 640, 860, 460, { t, t0: 0, title: 'HSRP (demo)', kind: 'app' }, (x, y, w) => {
    const c = ui.ctx; c.fillStyle = '#f4f4f0'; c.beginPath(); c.roundRect(x + 50, y + 90, w - 100, 230, 18); c.fill(); c.strokeStyle = '#222'; c.lineWidth = 6; c.stroke();
    c.fillStyle = hl === 'holo' ? AC : '#3a6ad6'; c.beginPath(); c.arc(x + 105, y + 150, 28, 0, 6.28); c.fill();
    c.fillStyle = '#3a6ad6'; c.font = "800 22px 'Inter'"; c.fillText('IND', x + 82, y + 215);
    c.fillStyle = hl === 'code' ? '#6a9a1a' : '#888'; c.font = "700 20px 'JetBrains Mono'"; c.fillText('0000000000', x + 70, y + 295);
    c.fillStyle = '#111'; c.font = "800 70px 'Inter'"; c.textAlign = 'center'; c.fillText('XX 00 X 0000', x + w / 2 + 60, y + 232); c.textAlign = 'left';
    if (hl === 'lock') { c.fillStyle = AC; [x + 160, x + w - 160].forEach((lx) => { c.beginPath(); c.arc(lx, y + 105, 14, 0, 6.28); c.fill(); }); }
  });
  return {
    b1(ui, t, d) {
      ui.sweep(90, 590, 900, t, (t % 0.7));
      ui.card(160 + Math.sin(t * 34) * 18, 640, 760, 560, { t, t0: 0, title: 'Vehicle', kind: 'app', glow: prog(t, 0.4, 0.9) }, (x, y, w) => {
        ui.icon('🚗', x + w / 2 + Math.sin(t * 7) * 40, y + 170, 150, { t, t0: 0.1 });
        ui.big('PLATE REAL?', x + w / 2, y + 380, { t, t0: 0.3, size: 72 });
      });
    },
    b2(ui, t, d) { plate(t, ''); ui.tag(380, 1150, 'Hard to tamper', AC, { t, t0: ui.at('plate') }); },
    b3(ui, t, d) { plate(t, 'holo'); ui.tag(330, 1150, 'Chromium chakra hologram', AC, { t, t0: ui.at('hologram') - 0.4 }); },
    b4(ui, t, d) { plate(t, 'code'); ui.tag(370, 1150, 'Laser-etched code', AC, { t, t0: ui.at('code') - 0.4 }); },
    b5(ui, t, d) { plate(t, 'lock'); ui.tag(360, 1150, 'Non-reusable snap lock', AC, { t, t0: ui.at('lock') - 0.4 }); },
    b6(ui, t, d) { ui.card(160, 640, 760, 520, { t, t0: 0, title: 'Booking', kind: 'app', glow: 0.5 }, (x, y, w) => { ui.icon('🏛️', x + w / 2, y + 150, 110, { t, t0: 0.2 }); ui.text('Official portal only', x + w / 2, y + 300, { size: 40, weight: 800, align: 'center', color: AC }); ui.tag(x + w / 2 - 140, y + 380, 'Rules vary by state', C.amber, { t, t0: ui.at('മാറും') - 0.4 }); }); },
    b7(ui, t, d) {
      ui.card(160, 640, 760, 560, { t, t0: 0, title: '403 UNLOCKED', kind: 'app', glow: 0.6 }, (x, y, w) => {
        ui.icon('📲', x + w / 2, y + 140, 120, { t, t0: 0.2 });
        ui.text('Share with a friend', x + w / 2, y + 270, { size: 40, weight: 800, align: 'center' });
        ui.button(x + w / 2 - 170, y + 340, 340, 96, 'Follow', { t, t0: 0.6, press: 1.4 });
      });
    },
  };
};
