export default (ui) => {
  const { C, AC, prog } = ui;
  return {
    b1(ui, t, d) {
      ui.sweep(90, 590, 900, t, (t % 0.7));
      ui.card(160 + Math.sin(t * 34) * 18, 640, 760, 560, { t, t0: 0, title: 'Biometrics', kind: 'app', glow: prog(t, 0.4, 0.9) }, (x, y, w) => {
        ui.icon('👆', x + w / 2, y + 170, 160, { t, t0: 0.1 });
        ui.text('Misused?', x + w / 2, y + 380, { size: 48, weight: 800, align: 'center', color: C.red });
      });
    },
    b2(ui, t, d) {
      ui.sweep(90, 590, 900, t, (t % 0.7));
      ui.card(160, 640, 760, 560, { t, t0: 0, title: 'Aadhaar biometrics', kind: 'app', glow: prog(t, 0.6, 1.0) }, (x, y, w) => {
        ui.icon(t > 0.8 ? '🔒' : '🔓', x + w / 2 + Math.sin(t * 30) * 12, y + 170, 160, { t, t0: 0.1 });
        ui.tag(x + w / 2 - 70, y + 360, 'FREE', AC, { t, t0: 1.0, size: 34 });
      });
    },
    b3(ui, t, d) {
      ui.phone(270, 560, 540, 860, { t, t0: 0 }, (x, y, w, h) => {
        ui.text('myAadhaar / Aadhaar app', x + w / 2, y + 100, { size: 28, weight: 800, align: 'center' });
        ui.row(x + 20, y + 180, w - 40, 'Aadhaar: XXXX XXXX ' + ui.typed('●●●●', t, 0.4, 8), { t, t0: 0.2, h: 90, size: 24 });
        ui.button(x + 40, y + 320, w - 80, 90, 'Send OTP', { t, t0: 0.6, press: 1.2 });
        ui.row(x + 20, y + 460, w - 40, 'OTP: ' + ui.typed('●●●●●●', t, 1.5, 10), { t, t0: 1.4, h: 90, size: 24, active: true });
      });
    },
    b4(ui, t, d) {
      ui.card(110, 620, 860, 600, { t, t0: 0, title: 'Aadhaar Services', kind: 'app' }, (x, y, w) => {
        ui.row(x + 30, y + 40, w - 60, 'Lock/Unlock Biometrics', { t, t0: 0.2, icon: '🔐', h: 110, size: 32, active: true });
        ui.text('Lock biometrics', x + 50, y + 240, { size: 32, weight: 700 });
        ui.toggle(x + w - 190, y + 225, prog(t, 1.2, 1.5));
        ui.tag(x + 40, y + 360, 'Locked ✓', AC, { t, t0: 1.6 });
      });
    },
    b5(ui, t, d) {
      ui.card(110, 620, 860, 620, { t, t0: 0, title: 'When locked', kind: 'none' }, (x, y, w) => {
        [['👆', 'Fingerprint auth'], ['👁️', 'Iris auth']].forEach(([i, s], k) => ui.row(x + 30, y + 50 + k * 140, w - 60, s, { t, t0: 0.2 + k * 0.4, icon: i, h: 110, size: 32, right: 'blocked', rightColor: C.red }));
      });
    },
    b6(ui, t, d) {
      ui.card(110, 620, 860, 620, { t, t0: 0, title: 'Need it at bank / ration shop?', kind: 'app' }, (x, y, w) => {
        ui.button(x + 60, y + 60, w - 120, 100, 'Unlock (temporary)', { t, t0: 0.3, press: ui.at('unlock') || 1.4 });
        ui.text('Locks again automatically', x + w / 2, y + 260, { size: 30, align: 'center', color: C.dim });
      });
    },
    b7(ui, t, d) {
      ui.card(160, 640, 760, 560, { t, t0: 0, title: '403 UNLOCKED', kind: 'app', glow: 0.6 }, (x, y, w) => {
        ui.icon('📲', x + w / 2, y + 140, 120, { t, t0: 0.2 });
        ui.text('Share with family', x + w / 2, y + 270, { size: 40, weight: 800, align: 'center' });
        ui.button(x + w / 2 - 170, y + 340, 340, 96, 'Follow', { t, t0: 0.6, press: 1.4 });
      });
    },
  };
};
