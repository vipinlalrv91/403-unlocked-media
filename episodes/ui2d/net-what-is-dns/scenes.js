export default (ui) => {
  const { C, AC, prog } = ui;
  return {
    b1(ui, t, d) {
      ui.sweep(90, 590, 900, t, (t % 0.7));
      ui.card(160 + Math.sin(t * 34) * 18, 640, 760, 560, { t, t0: 0, title: 'Contacts', kind: 'app', glow: prog(t, 0.4, 0.9) }, (x, y, w) => {
        ui.icon('📒', x + w / 2 + Math.sin(t * 7) * 40, y + 170, 150, { t, t0: 0.1 });
        ui.big('INTERNET', x + w / 2, y + 380, { t, t0: 0.3, size: 80 });
      });
    },
    b2(ui, t, d) {
      ui.card(110, 640, 860, 140, { t, t0: 0, kind: 'none' }, (x, y, w) => { ui.text(ui.typed('example.com', t, 0.3, 10), x + 40, y + 72, { size: 50, weight: 800, fam: 'mono' }); });
      ui.tag(360, 860, 'Humans remember names', AC, { t, t0: 1.4 });
    },
    b3(ui, t, d) {
      ui.card(110, 640, 860, 140, { t, t0: 0, kind: 'none' }, (x, y, w) => { ui.text('example.com', x + 40, y + 72, { size: 50, weight: 800, fam: 'mono' }); });
      ui.text('↓', 540, 880, { size: 80, weight: 800, align: 'center', color: C.dim });
      ui.card(110, 960, 860, 140, { t, t0: 0.6, kind: 'none', glow: prog(t, ui.at('address'), ui.at('address') + 0.4) }, (x, y, w) => { ui.text('93.184.215.14', x + 40, y + 72, { size: 50, weight: 800, fam: 'mono', color: AC }); });
      ui.tag(330, 1160, 'Computers need numbers (IP)', AC, { t, t0: ui.at('address') });
    },
    b4(ui, t, d) {
      ui.card(60, 680, 400, 300, { t, t0: 0, title: 'You', kind: 'none' }, (x, y, w) => { ui.icon('💻', x + w / 2, y + 150, 100, { t, t0: 0.1 }); });
      ui.card(620, 680, 400, 300, { t, t0: 0.4, title: 'DNS', kind: 'app', glow: prog(t, ui.at('DNS'), ui.at('DNS') + 0.4) }, (x, y, w) => { ui.icon('📒', x + w / 2, y + 150, 100, { t, t0: 0.5 }); });
      ui.link([460, 830, 620, 830], t, 0.8);
      ui.row(110, 1060, 860, 'example.com → 93.184.215.14', { t, t0: 1.4, icon: '🔎', h: 110, size: 32, mono: true, active: true });
    },
    b5(ui, t, d) {
      ui.big('0.02 s', 540, 860, { t, t0: 0.2, size: 150, fam: 'mono' });
      ui.tag(380, 1020, 'Every time you open a site', AC, { t, t0: 0.8 });
    },
    b6(ui, t, d) {
      ui.card(110, 640, 860, 140, { t, t0: 0, kind: 'none' }, (x, y, w) => { ui.icon('📶', x + 60, y + 70, 60, { t, t0: 0.1 }); ui.text('Wi-Fi connected', x + 120, y + 72, { size: 40, weight: 800 }); });
      ui.card(160, 860, 760, 360, { t, t0: 0.6, title: 'Browser', kind: 'app' }, (x, y, w) => { ui.text('DNS_PROBE_FINISHED', x + w / 2, y + 150, { size: 36, weight: 800, align: 'center', fam: 'mono', color: C.red }); ui.tag(x + w / 2 - 150, y + 240, "Site won't open", C.red, { t, t0: ui.at('തുറക്കില്ല') }); });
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
