export default (ui) => {
  const { C, AC, prog } = ui;
  const bar = (x, y, w, url, lock, t, t0) => ui.card(x, y, w, 120, { t, t0, kind: 'none' }, (cx, cy, cw) => {
    ui.icon(lock ? '🔒' : '⚠️', cx + 60, cy + 60, 50, { t, t0: t0 + 0.2 });
    ui.text(url, cx + 110, cy + 62, { size: 34, weight: 700, fam: 'mono', color: lock ? C.text : C.red });
  });
  return {
    b1(ui, t, d) {
      ui.sweep(90, 590, 900, t, (t % 0.7));
      bar(110 + Math.sin(t * 34) * 18, 700, 860, 'https://bank.example', true, t, 0);
      ui.hl(130, 712, 110, 96, t, ui.at('padlock'));
      ui.big('🔒 = ?', 540 + Math.sin(t * 7) * 60, 1100 + Math.cos(t * 9) * 50, { t, t0: 0.2, size: 140 + Math.sin(t * 12) * 20 });
    },
    b2(ui, t, d) {
      bar(110, 600, 860, 'http://shop.example', false, t, 0);
      ui.card(210, 800, 660, 420, { t, t0: 0.4, title: 'Postcard', kind: 'none' }, (x, y, w) => {
        ui.text('password: 1234', x + w / 2, y + 150, { size: 44, weight: 800, align: 'center', fam: 'mono', color: C.red });
        ui.tag(x + w / 2 - 150, y + 270, 'Anyone on the way can read', C.red, { t, t0: ui.at('postcard') });
      });
    },
    b3(ui, t, d) {
      bar(110, 600, 860, 'https://shop.example', true, t, 0);
      ui.card(210, 800, 660, 420, { t, t0: 0.3, title: 'Sealed envelope', kind: 'none', glow: prog(t, ui.at('lock'), ui.at('lock') + 0.4) }, (x, y, w) => {
        ui.text('x9#Qa!7f@Lp2...', x + w / 2, y + 150, { size: 44, weight: 800, align: 'center', fam: 'mono', color: AC });
        ui.tag(x + w / 2 - 110, y + 270, 'Encrypted (TLS)', AC, { t, t0: ui.at('encrypted') });
      });
    },
    b4(ui, t, d) {
      bar(110, 600, 860, 'http://login.example', false, t, 0);
      ['Password', 'OTP', 'Card number'].forEach((s, k) => ui.row(160, 800 + k * 140, 760, s, { t, t0: 0.3 + k * 0.4, icon: '✋', h: 110, size: 32, right: '✗', rightColor: C.red }));
    },
    b5(ui, t, d) {
      bar(110, 600, 860, 'https://bank-0ffer.example', true, t, 0);
      ui.card(210, 820, 660, 380, { t, t0: 0.4, title: 'Fake site', kind: 'none' }, (x, y, w) => {
        ui.big('🔒 ≠ ✅', x + w / 2, y + 150, { t, t0: 0.6, size: 90 });
        ui.tag(x + w / 2 - 170, y + 260, 'Fake sites can have HTTPS too', C.red, { t, t0: ui.at('fake') });
      });
    },
    b6(ui, t, d) {
      bar(110, 640, 860, 'https://bank-0ffer.example', true, t, 0);
      ui.hl(220, 655, 400, 90, t, 0.6, 0.45, C.red);
      bar(110, 860, 860, 'https://realbank.example', true, t, 0.9);
      ui.tag(390, 1050, 'Lock + right name ✓', AC, { t, t0: ui.at('പേരും') });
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
