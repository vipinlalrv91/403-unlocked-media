export default (ui) => {
  const { C, AC, prog } = ui;
  const dial = (x, y, w, h, t, typed) => { ui.text(typed, x + w / 2, y + 150, { size: 70, weight: 800, align: 'center', fam: 'mono' });
    ['1','2','3','4','5','6','7','8','9','*','0','#'].forEach((k, i) => ui.button(x + 50 + (i % 3) * ((w - 100) / 3), y + 250 + Math.floor(i / 3) * 105, (w - 100) / 3 - 20, 90, k, { t, t0: 0 })); };
  return {
    b1(ui, t, d) {
      ui.sweep(90, 590, 900, t, (t % 0.7));
      ui.phone(270 + Math.sin(t * 34) * 18, 560, 540, 860, { t, t0: 0 }, (x, y, w, h) => dial(x, y, w, h, t, ui.typed('*#06#', t, 0.2, 5)));
    },
    b2(ui, t, d) {
      ui.phone(270, 560, 540, 860, { t, t0: 0 }, (x, y, w, h) => {
        ui.text('Device info', x + w / 2, y + 110, { size: 34, weight: 800, align: 'center' });
        ui.row(x + 20, y + 200, w - 40, 'IMEI: 35 209900 176148 1', { t, t0: 0.3, icon: '📱', h: 100, size: 24, active: true, mono: true });
        ui.tag(x + 40, y + 360, 'Demo number', C.dim, { t, t0: 0.8 });
      });
    },
    b3(ui, t, d) {
      ui.big('15', 540, 820, { t, t0: 0.1, size: 200, fam: 'mono' });
      ui.text('digits', 540, 960, { size: 46, weight: 800, align: 'center', color: C.dim });
      ui.tag(390, 1080, 'Unique for every phone', AC, { t, t0: ui.at('വ്യത്യസ്തം') });
    },
    b4(ui, t, d) {
      ui.card(60, 680, 450, 420, { t, t0: 0, title: 'SIM 1', kind: 'none' }, (x, y, w) => ui.text('IMEI 1', x + w / 2, y + 180, { size: 44, weight: 800, align: 'center', fam: 'mono' }));
      ui.card(570, 680, 450, 420, { t, t0: ui.at('രണ്ട്'), title: 'SIM 2', kind: 'none', glow: 0.5 }, (x, y, w) => ui.text('IMEI 2', x + w / 2, y + 180, { size: 44, weight: 800, align: 'center', fam: 'mono', color: AC }));
    },
    b5(ui, t, d) {
      ui.card(160, 640, 760, 560, { t, t0: 0, title: 'Phone lost?', kind: 'app' }, (x, y, w) => {
        ui.icon('📵', x + w / 2, y + 150, 120, { t, t0: 0.1 });
        ui.row(x + 40, y + 280, w - 80, 'Police complaint', { t, t0: 0.5, icon: '📝', h: 90, size: 28 });
        ui.row(x + 40, y + 390, w - 80, 'Block the phone', { t, t0: 0.9, icon: '⛔', h: 90, size: 28, right: 'needs IMEI', rightColor: AC });
      });
    },
    b6(ui, t, d) {
      ui.card(160, 640, 760, 560, { t, t0: 0, title: 'Save it', kind: 'app' }, (x, y, w) => {
        ['📸 Screenshot', '📧 Email to yourself', '📒 Write it down'].forEach((s, k) => ui.row(x + 40, y + 60 + k * 130, w - 80, s, { t, t0: 0.3 + k * 0.4, h: 100, size: 30 }));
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
