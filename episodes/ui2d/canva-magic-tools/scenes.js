export default (ui) => {
  const { C, AC, prog } = ui;
  return {
    b1(ui, t, d) {
      ui.sweep(90, 590, 900, t, (t % 0.7));
      ui.card(160 + Math.sin(t * 34) * 18, 640, 760, 560, { t, t0: 0, title: 'Design app', kind: 'app', glow: prog(t, 0.4, 0.9) }, (x, y, w) => {
        ui.icon('🎨', x + w / 2 + Math.sin(t * 7) * 40, y + 170, 150, { t, t0: 0.1 });
        ui.big('FREE AI DESIGN', x + w / 2, y + 380, { t, t0: 0.3, size: 72 });
      });
    },
    b2(ui, t, d) { ui.card(160, 640, 760, 520, { t, t0: 0, title: 'Free account', kind: 'app', glow: prog(t, ui.at('ഉപയോഗിക്കാം'), ui.at('ഉപയോഗിക്കാം') + 0.4) }, (x, y, w) => { ui.icon('✨', x + w / 2 + Math.sin(t * 4) * 20, y + 150, 120, { t, t0: 0.2 }); ui.text('AI tools included', x + w / 2, y + 320, { size: 46, weight: 800, align: 'center', color: AC }); }); },
    b3(ui, t, d) { ui.card(110, 600, 860, 620, { t, t0: 0, title: 'Magic Write', kind: 'app' }, (x, y, w) => { ui.text(ui.typed('Write an Onam sale caption', t, 0.3, 18), x + 50, y + 90, { size: 32, weight: 700 }); ui.text(ui.typed('for a small shop, 2 lines', t, 1.9, 18), x + 50, y + 140, { size: 32, weight: 700, color: AC }); ui.button(x + w - 260, y + 300, 200, 90, 'Go', { t, t0: 0.8, press: ui.at('type') + 0.4 }); }); },
    b4(ui, t, d) { ui.phone(270, 560, 540, 860, { t, t0: 0 }, (x, y, w, h) => { ui.ctx.fillStyle = '#3a2a5a'; ui.ctx.fillRect(x + 30, y + 120, w - 60, 420); ui.text('Poster template', x + w / 2, y + 200, { size: 30, weight: 800, align: 'center' }); ui.text(ui.typed('Big Onam Offer!', t, ui.at('ചേർക്കൂ') - 0.6, 14), x + w / 2, y + 330, { size: 40, weight: 800, align: 'center', color: AC }); }); },
    b5(ui, t, d) { ui.card(160, 640, 760, 520, { t, t0: 0, title: 'Free plan', kind: 'app' }, (x, y, w) => { ui.icon('📊', x + w / 2, y + 150, 110, { t, t0: 0.2 }); ui.text('Monthly AI limit', x + w / 2, y + 300, { size: 42, weight: 800, align: 'center', color: C.amber }); ui.tag(x + w / 2 - 140, y + 380, 'Check your account', AC, { t, t0: ui.at('limit') + 0.4 }); }); },
    b6(ui, t, d) { ui.card(60, 680, 450, 440, { t, t0: 0, title: 'AI draft', kind: 'none' }, (x, y, w) => { ui.icon('🤖', x + w / 2, y + 150, 100, { t, t0: 0.1 }); ui.text('Read it', x + w / 2, y + 310, { size: 34, weight: 800, align: 'center', color: C.amber }); }); ui.text('→', 540, 900, { size: 44, weight: 800, align: 'center', color: C.dim }); ui.card(570, 680, 450, 440, { t, t0: 0.8, title: 'You', kind: 'none', glow: prog(t, ui.at('വായിച്ച്'), ui.at('വായിച്ച്') + 0.4) }, (x, y, w) => { ui.icon('✍️', x + w / 2, y + 150, 100, { t, t0: 0.9 }); ui.text('Fix & post', x + w / 2, y + 310, { size: 34, weight: 800, align: 'center', color: AC }); }); },
    b7(ui, t, d) {
      ui.card(160, 640, 760, 560, { t, t0: 0, title: '403 UNLOCKED', kind: 'app', glow: 0.6 }, (x, y, w) => {
        ui.icon('📲', x + w / 2, y + 140, 120, { t, t0: 0.2 });
        ui.text('Share with a friend', x + w / 2, y + 270, { size: 40, weight: 800, align: 'center' });
        ui.button(x + w / 2 - 170, y + 340, 340, 96, 'Follow', { t, t0: 0.6, press: 1.4 });
      });
    },
  };
};
