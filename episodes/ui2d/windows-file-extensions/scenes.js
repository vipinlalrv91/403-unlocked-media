export default (ui) => {
  const { C, AC, prog } = ui;
  const file = (x, y, name, icon, t, t0, bad) => ui.row(x, y, 760, name, { t, t0, icon, h: 110, size: 34, mono: true, active: !bad, right: bad ? '⚠️' : '', rightColor: C.red });
  return {
    b1(ui, t, d) {
      ui.sweep(90, 590, 900, t, (t % 0.7));
      ui.card(160 + Math.sin(t * 34) * 18, 640, 760, 560, { t, t0: 0, title: 'Downloads', kind: 'file', glow: prog(t, 0.4, 0.9) }, (x, y, w) => {
        ui.icon('🖼️', x + w / 2 + Math.sin(t * 7) * 40, y + 170, 150, { t, t0: 0.1 });
        ui.big('photo.jpg ?', x + w / 2, y + 380, { t, t0: 0.3, size: 70, fam: 'mono' });
      });
    },
    b2(ui, t, d) { ui.card(160, 640, 760, 520, { t, t0: 0, title: 'File Explorer', kind: 'file' }, (x, y, w) => { file(x, y + 60, 'report', '📄', t, 0.2); file(x, y + 200, 'photo', '🖼️', t, 0.4); ui.tag(x + 40, y + 360, 'Extensions hidden', C.red, { t, t0: ui.at('മറയ്ക്കും') }); }); },
    b3(ui, t, d) {
      ui.card(160, 640, 760, 560, { t, t0: 0, title: 'What you see vs real', kind: 'file' }, (x, y, w) => {
        file(x, y + 60, 'photo.jpg', '🖼️', t, 0.2);
        file(x, y + 220, 'photo.jpg.exe', '⚙️', t, ui.at('കാണും'), true);
        ui.tag(x + 40, y + 390, 'It is a program!', C.red, { t, t0: ui.at('program') });
      });
    },
    b4(ui, t, d) {
      ui.card(160, 620, 760, 600, { t, t0: 0, title: 'File Explorer', kind: 'app' }, (x, y, w) => {
        ui.row(x + 40, y + 60, w - 80, 'View', { t, t0: 0.2, icon: '👁️', h: 90, size: 30 });
        ui.row(x + 80, y + 170, w - 120, 'Show', { t, t0: ui.at('Show'), icon: '▸', h: 90, size: 30 });
        ui.row(x + 120, y + 280, w - 160, 'File name extensions', { t, t0: ui.at('File'), icon: prog(t, ui.at('tick'), ui.at('tick') + 0.2) > 0.5 ? '✅' : '⬜', h: 90, size: 28, active: true });
      });
    },
    b5(ui, t, d) { ['report.pdf', 'photo.jpg', 'setup.exe'].forEach((n, k) => file(160, 680 + k * 150, n, ['📄', '🖼️', '⚙️'][k], t, 0.2 + k * 0.4, k === 2)); },
    b6(ui, t, d) { ui.card(160, 640, 760, 520, { t, t0: 0, title: 'Got this on WhatsApp?', kind: 'app' }, (x, y, w) => { file(x, y + 80, 'bill.pdf.exe', '⚙️', t, 0.2, true); ui.big('DON\'T OPEN', x + w / 2, y + 330, { t, t0: ui.at('തുറക്കരുത്'), size: 70, color: C.red }); }); },
    b7(ui, t, d) {
      ui.card(160, 640, 760, 560, { t, t0: 0, title: '403 UNLOCKED', kind: 'app', glow: 0.6 }, (x, y, w) => {
        ui.icon('📲', x + w / 2, y + 140, 120, { t, t0: 0.2 });
        ui.text('Share with a friend', x + w / 2, y + 270, { size: 40, weight: 800, align: 'center' });
        ui.button(x + w / 2 - 170, y + 340, 340, 96, 'Follow', { t, t0: 0.6, press: 1.4 });
      });
    },
  };
};
