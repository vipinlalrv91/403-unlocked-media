export default (ui) => {
  const { C, AC, prog } = ui;
  return {
    b1(ui, t, d) {
      ui.sweep(90, 590, 900, t, (t % 0.7));
      ui.phone(270 + Math.sin(t * 34) * 18, 560, 540, 860, { t, t0: 0 }, (x, y, w, h) => {
        ui.text('Incoming call', x + w / 2, y + 120, { size: 30, align: 'center', color: C.dim });
        ui.text('+XX XXXXX XXXXX', x + w / 2, y + 200, { size: 32, weight: 800, align: 'center' });
        ui.tag(x + w / 2 - 110, y + 280, 'Fraud?', C.red, { t, t0: 0.3 });
        ui.button(x + 60, y + 560, w - 120, 90, 'REPORT', { t, t0: 0.4, press: 0.2 + (t % 0.5) });
      });
    },
    b2(ui, t, d) {
      ui.sweep(90, 590, 900, t, (t % 0.7));
      ui.card(110 + Math.sin(t * 30) * 12, 620, 860, 640, { t, t0: 0, title: 'sancharsaathi.gov.in · Chakshu', kind: 'app' }, (x, y, w) => {
        [['📞', 'Call'], ['💬', 'SMS'], ['🟢', 'WhatsApp']].forEach(([i, s], k) => ui.row(x + 30, y + 50 + k * 140, w - 60, s, { t, t0: 0.3 + k * 0.4, icon: i, h: 110, size: 32, right: 'report', rightColor: AC }));
      });
    },
    b3(ui, t, d) {
      ui.card(110, 620, 860, 600, { t, t0: 0, title: 'Sanchar Saathi', kind: 'app' }, (x, y, w) => {
        ui.row(x + 30, y + 50, w - 60, 'Citizen Centric Services', { t, t0: 0.2, icon: '🏛️', h: 110, size: 30, active: t < 1.4 });
        ui.link([x + w / 2, y + 170, x + w / 2, y + 230], t, 1.0, 0.3);
        ui.row(x + 30, y + 240, w - 60, 'Chakshu: report fraud', { t, t0: 1.2, icon: '👁️', h: 110, size: 30, active: t >= 1.4 });
      });
    },
    b4(ui, t, d) {
      ui.card(110, 600, 860, 720, { t, t0: 0, title: 'Report form', kind: 'app' }, (x, y, w) => {
        ui.row(x + 30, y + 40, w - 60, 'Medium: ' + ui.typed('Call', t, 0.3, 10), { t, t0: 0.1, h: 100, size: 30 });
        ui.row(x + 30, y + 170, w - 60, 'Number: ' + ui.typed('+XX XXXXX', t, 0.9, 12), { t, t0: 0.6, h: 100, size: 30 });
        ui.row(x + 30, y + 300, w - 60, 'What they said: ' + ui.typed('KYC…', t, 1.6, 10), { t, t0: 1.3, h: 100, size: 30 });
      });
    },
    b5(ui, t, d) {
      ui.card(110, 640, 860, 520, { t, t0: 0, title: 'Verify', kind: 'app' }, (x, y, w) => {
        ui.row(x + 30, y + 50, w - 60, 'OTP: ' + ui.typed('●●●●●●', t, 0.3, 10), { t, t0: 0.1, h: 100, size: 30, active: true });
        ui.button(x + 60, y + 210, w - 120, 100, 'Submit', { t, t0: 0.6, press: ui.at('submit') || 1.4 });
      });
    },
    b6(ui, t, d) {
      ui.card(110, 640, 860, 560, { t, t0: 0, title: 'Money already lost?', kind: 'app', glow: prog(t, 0.8, 1.2) }, (x, y, w) => {
        ui.big('1930', x + w / 2, y + 160, { t, t0: 0.3, size: 130, fam: 'mono' });
        ui.text('cybercrime.gov.in', x + w / 2, y + 300, { size: 32, align: 'center', color: C.dim });
      });
    },
    b7(ui, t, d) {
      ui.card(160, 640, 760, 560, { t, t0: 0, title: "403 UNLOCKED", kind: "app", glow: 0.6 }, (x, y, w) => {
        ui.icon("📲", x + w / 2, y + 140, 120, { t, t0: 0.2 });
        ui.text("Share with a friend", x + w / 2, y + 270, { size: 40, weight: 800, align: "center" });
        ui.button(x + w / 2 - 170, y + 340, 340, 96, "Follow", { t, t0: 0.6, press: 1.4 });
      });
    },
  };
};
