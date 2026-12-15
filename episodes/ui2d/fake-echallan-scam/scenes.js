export default (ui) => {
  const { C, AC, prog } = ui;
  return {
    b1(ui, t, d) {
      ui.sweep(90, 590, 900, t, (t % 0.7));
      ui.phone(270 + Math.sin(t * 34) * 18, 560, 540, 860, { t, t0: 0 }, (x, y, w, h) => {
        ui.card(x + 20, y + 80, w - 40, 340, { t, t0: 0.1, title: 'SMS', kind: 'none' }, (bx, by, bw) => {
          ui.text('Traffic challan pending!', bx + 20, by + 50, { size: 28, weight: 800 });
          ui.text('Pay now: bit.ly/xx-challan', bx + 20, by + 110, { size: 24, color: C.red });
        });
        ui.button(x + 60, y + 520, w - 120, 90, 'DON\'T CLICK', { t, t0: 0.4, color: C.red, press: 0.2 + (t % 0.5) });
      });
    },
    b2(ui, t, d) {
      ui.sweep(90, 590, 900, t, (t % 0.7));
      ui.card(80 + Math.sin(t * 30) * 14, 640, 440, 360, { t, t0: 0, title: 'Fake link', kind: 'file' }, (x, y, w) => ui.icon('🔗', x + w / 2, y + 140, 110, { t, t0: 0.1 }));
      ui.card(560, 640, 440, 360, { t, t0: 0.4, title: 'challan.apk', kind: 'file' }, (x, y, w) => ui.icon('📦', x + w / 2, y + 140, 110, { t, t0: 0.5 }));
      ui.card(240, 1080, 600, 300, { t, t0: 1.0, title: 'Result', kind: 'none', glow: prog(t, 1.4, 1.8) }, (x, y, w) => ui.text('💸 Money stolen', x + w / 2, y + 120, { size: 44, weight: 800, align: 'center', color: C.red }));
    },
    b3(ui, t, d) {
      ui.card(110, 640, 860, 560, { t, t0: 0, title: 'Police / MVD', kind: 'app' }, (x, y, w) => {
        ui.icon('🚓', x + w / 2, y + 150, 130, { t, t0: 0.1 });
        ui.text('No payment links on WhatsApp/SMS', x + w / 2, y + 330, { size: 34, weight: 800, align: 'center' });
        ui.tag(x + w / 2 - 120, y + 400, '✗ WhatsApp link', C.red, { t, t0: 0.8 });
      });
    },
    b4(ui, t, d) {
      ui.card(110, 640, 860, 460, { t, t0: 0, title: 'Browser', kind: 'app', glow: prog(t, 1.8, 2.2) }, (x, y, w) => {
        ui.row(x + 30, y + 40, w - 60, '🔒 ' + ui.typed('echallan.parivahan.gov.in', t, 0.3, 14), { t, t0: 0.1, h: 100, size: 30, active: true });
        ui.tag(x + 40, y + 220, 'Type it yourself', AC, { t, t0: 1.6 });
      });
    },
    b5(ui, t, d) {
      ui.card(110, 600, 860, 700, { t, t0: 0, title: 'Check Challan Status', kind: 'app' }, (x, y, w) => {
        ui.row(x + 30, y + 40, w - 60, 'Vehicle No: ' + ui.typed('KL ●● ●● ●●●●', t, 0.3, 12), { t, t0: 0.1, h: 100, size: 30 });
        ui.button(x + 60, y + 190, w - 120, 96, 'Get Detail', { t, t0: 0.6, press: 1.4 });
        ui.row(x + 30, y + 360, w - 60, 'Real challans only', { t, t0: 1.8, icon: '✅', h: 100, size: 30, right: 'official', rightColor: AC });
      });
    },
    b6(ui, t, d) {
      ui.card(110, 600, 860, 320, { t, t0: 0, title: 'Never', kind: 'none' }, (x, y, w) => ui.row(x + 30, y + 50, w - 60, 'Install APK from SMS', { t, t0: 0.2, icon: '⛔', h: 110, size: 32 }));
      ui.card(110, 980, 860, 380, { t, t0: 1.0, title: 'Money lost?', kind: 'app', glow: prog(t, 1.6, 2.0) }, (x, y, w) => {
        ui.big('1930', x + w / 2, y + 140, { t, t0: 1.2, size: 120, fam: 'mono' });
        ui.text('cybercrime.gov.in', x + w / 2, y + 260, { size: 32, align: 'center', color: C.dim });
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
