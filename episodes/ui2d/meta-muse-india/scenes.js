export default (ui) => {
  const { C, AC, prog } = ui;
  const bub = (x, y, w, h, s, me, t, t0) => { const p = prog(t, t0, t0 + 0.3); if (p <= 0) return; const c = ui.ctx; c.save(); c.globalAlpha *= p; c.translate(0, (1 - p) * 30); c.fillStyle = me ? AC : '#262b33'; c.beginPath(); c.roundRect(x, y, w, h, 28); c.fill(); s.forEach((l, i) => ui.text(l, x + 32, y + 44 + i * 48, { size: 32, weight: 700, color: me ? '#0b0d10' : '#ffffff' })); c.restore(); };
  return {
    b1(ui, t) {
      ui.sweep(90, 590, 900, t, (t % 0.7));
      ui.card(160 + Math.sin(t * 34) * 18, 620, 760, 620, { t, t0: 0, title: 'Chat', kind: 'app', glow: prog(t, 0.4, 0.9) }, (x, y, w) => {
        bub(x + 250, y + 40, 460, 88, ["I'm hungry!"], true, t, 0);
        ui.icon('🍛', x + w / 2 + Math.sin(t * 7) * 40, y + 260, 180, { t, t0: 0.15 });
        ui.big('REALLY?', x + w / 2, y + 460, { t, t0: 0.5, size: 90 });
      });
    },
    b2(ui, t) {
      ui.card(160, 620, 760, 620, { t, t0: 0, title: 'New in India', kind: 'app', glow: prog(t, ui.at('Muse'), ui.at('Muse') + 0.4) }, (x, y, w) => {
        ui.icon('🤖', x + w / 2 + Math.sin(t * 4) * 16, y + 170, 170, { t, t0: 0 });
        ui.big('MUSE', x + w / 2, y + 370, { t, t0: ui.at('Muse') - 0.1, size: 130 });
        ui.text('Personal AI agent by Meta', x + w / 2, y + 490, { size: 34, weight: 700, align: 'center' });
      });
    },
    b3(ui, t) {
      ui.card(110, 590, 860, 660, { t, t0: 0, title: 'Muse chat (example)', kind: 'app' }, (x, y, w) => {
        bub(x + 330, y + 30, 480, 88, ['Dinner under ₹300?'], true, t, 0.1);
        [['restaurant', '🔎', 'Find restaurants'], ['compare', '⚖️', 'Compare prices'], ['cart', '🛒', 'Cart ready']].forEach(([k, i, s], n) => { const a = ui.at(k); ui.row(x + 40, y + 160 + n * 130, w - 80, s, { t, t0: a - 0.2, icon: i, h: 108, size: 34, right: t > a + 0.4 ? '✓' : '', rightColor: AC }); });
      });
    },
    b4(ui, t) {
      const o = ui.at('OK');
      ui.card(110, 600, 860, 620, { t, t0: 0, title: 'Approve this order?', kind: 'app', glow: prog(t, o, o + 0.4) }, (x, y, w) => {
        ui.row(x + 40, y + 40, w - 80, 'Veg meals x 1', { t, t0: 0.2, icon: '🍛', h: 108, size: 34, right: '₹180' });
        ui.text('Nothing is ordered until you say yes', x + w / 2, y + 215, { size: 32, weight: 700, align: 'center', color: C.amber });
        ui.button(x + 40, y + 280, 370, 110, 'No', { t, t0: 0.5 }); ui.button(x + 450, y + 280, 370, 110, 'OK', { t, t0: 0.5, press: o });
        const p = prog(t, o + 0.2, o + 0.6); if (p > 0) ui.text('✓ Approved by you', x + w / 2, y + 470, { size: 40, weight: 800, align: 'center', color: AC });
      });
    },
    b5(ui, t) {
      ui.card(110, 600, 860, 620, { t, t0: 0, title: 'Muse in India', kind: 'app' }, (x, y, w) => {
        ui.row(x + 40, y + 45, w - 80, 'Works inside WhatsApp', { t, t0: 0.1, icon: '💬', h: 112, size: 34, right: '✓', rightColor: AC });
        ui.row(x + 40, y + 180, w - 80, 'Free for basic use', { t, t0: ui.at('free') - 0.2, icon: '🎉', h: 112, size: 34, right: '✓', rightColor: AC });
        ui.row(x + 40, y + 315, w - 80, 'Adults only', { t, t0: ui.at('18') - 0.2, icon: '🔞', h: 112, size: 34, right: '18+', rightColor: C.amber });
        ui.text('Paid plans for heavy use', x + w / 2, y + 490, { size: 28, weight: 700, align: 'center', color: C.dim });
      });
    },
    b6(ui, t) {
      ui.card(110, 600, 860, 620, { t, t0: 0, title: 'Connect apps (example)', kind: 'app', glow: prog(t, ui.at('നോക്കൂ'), ui.at('നോക്കൂ') + 0.4) }, (x, y, w) => {
        [['📧', 'Email'], ['📅', 'Calendar'], ['🛒', 'Shopping']].forEach(([i, s], n) => { ui.row(x + 40, y + 40 + n * 128, w - 80, s, { t, t0: 0.1 + n * 0.15, icon: i, h: 108, size: 34 }); ui.toggle(x + w - 160, y + 72 + n * 128, n === 2 ? prog(t, 1.2, 1.5) : 0); });
        ui.text('Turn on only what you need', x + w / 2, y + 480, { size: 36, weight: 800, align: 'center', color: C.amber });
      });
    },
    b7(ui, t) {
      ui.card(110, 600, 860, 620, { t, t0: 0, title: 'Your first question?', kind: 'app', glow: 0.5 }, (x, y, w) => {
        bub(x + 40, y + 40, 460, 88, ['Order biriyani?'], false, t, 0.1); bub(x + 300, y + 165, 510, 88, ['Plan a Munnar trip?'], true, t, 0.35); bub(x + 40, y + 290, 520, 88, ['Sort my emails?'], false, t, 0.6);
        ui.big('?', x + w / 2 + 180, y + 460, { t, t0: 0.7, size: 130 });
      });
    },
    b8(ui, t) {
      ui.card(160, 640, 760, 560, { t, t0: 0, title: '403 UNLOCKED', kind: 'app', glow: 0.6 }, (x, y, w) => {
        ui.icon('🍔', x + w / 2 + Math.sin(t * 5) * 14, y + 140, 120, { t, t0: 0.2 });
        ui.text('Send to your foodie friend', x + w / 2, y + 270, { size: 40, weight: 800, align: 'center' });
        ui.button(x + w / 2 - 170, y + 340, 340, 96, 'Follow', { t, t0: 0.6, press: 1.4 });
      });
    },
  };
};
