export default (ui) => {
  const { C, AC, prog } = ui;
  const wave = (x, y, w, t, live, col) => { ui.ctx.strokeStyle = col || AC; ui.ctx.lineWidth = 6; ui.ctx.lineCap = 'round'; for (let i = 0; i < 26; i++) { const h = live ? 10 + Math.abs(Math.sin(t * 8 + i * 0.7)) * 60 * (0.4 + 0.6 * Math.abs(Math.sin(i * 1.3))) : 8; const xx = x + i * (w / 26); ui.ctx.beginPath(); ui.ctx.moveTo(xx, y - h); ui.ctx.lineTo(xx, y + h); ui.ctx.stroke(); } };
  return {
    b1(ui, t, d) {
      ui.sweep(90, 590, 900, t, (t % 0.7));
      ui.card(160 + Math.sin(t * 34) * 18, 640, 760, 560, { t, t0: 0, title: 'AI voice-over', kind: 'app', glow: prog(t, 0.4, 0.9) }, (x, y, w) => {
        ui.icon('🎙️', x + w / 2 + Math.sin(t * 7) * 40, y + 150, 140, { t, t0: 0.1 });
        wave(x + 80, y + 330, w - 160, t, true);
        ui.big('YOUR VOICE', x + w / 2, y + 450, { t, t0: 0.3, size: 70 });
      });
    },
    b2(ui, t, d) {
      ui.card(110, 620, 860, 580, { t, t0: 0, title: 'ElevenLabs', kind: 'app' }, (x, y, w) => {
        ui.row(x + 40, y + 60, w - 80, 'Voices', { t, t0: 0.2, icon: '🗣️', h: 95, size: 28 });
        ui.row(x + 80, y + 170, w - 120, 'Add a new voice', { t, t0: 0.6, icon: '➕', h: 95, size: 28 });
        ui.row(x + 120, y + 280, w - 160, 'Instant Voice Clone', { t, t0: ui.at('Clone'), icon: '⚡', h: 95, size: 28, active: true });
        ui.tag(x + 40, y + 420, 'Paid plan needed', C.dim, { t, t0: ui.at('paid') });
      });
    },
    b3(ui, t, d) {
      ui.card(110, 620, 860, 580, { t, t0: 0, title: 'Record', kind: 'app' }, (x, y, w) => {
        const rec = t > ui.at('record') - 0.3;
        ui.ctx.fillStyle = rec && Math.sin(t * 6) > 0 ? C.red : '#5a2a2a'; ui.ctx.beginPath(); ui.ctx.arc(x + 90, y + 100, 22, 0, 6.28); ui.ctx.fill();
        ui.text(rec ? 'REC  00:' + String(Math.min(59, Math.floor((t - ui.at('record')) * 12) + 1)).padStart(2, '0') : 'Ready', x + 130, y + 102, { size: 34, weight: 800, fam: 'mono' });
        wave(x + 80, y + 260, w - 160, t, rec);
        ['Quiet room', 'Same tone', '1-2 minutes'].forEach((s, k) => ui.tag(x + 60 + k * 250, y + 420, s, AC, { t, t0: 0.4 + k * 0.4 }));
      });
    },
    b4(ui, t, d) {
      ui.card(110, 620, 860, 560, { t, t0: 0, title: 'Before saving', kind: 'app' }, (x, y, w) => {
        ui.row(x + 40, y + 70, w - 80, 'This is my voice / I have consent', { t, t0: 0.3, icon: t > 1.2 ? '✅' : '⬜', h: 110, size: 26, active: t > 1.2 });
        ui.button(x + w / 2 - 160, y + 260, 320, 96, 'Save voice', { t, t0: 0.8, press: ui.at('save') });
      });
    },
    b5(ui, t, d) {
      ui.card(110, 600, 860, 620, { t, t0: 0, title: 'Text to speech', kind: 'app' }, (x, y, w) => {
        ui.text(ui.typed('നമസ്കാരം, ഇന്നത്തെ video...', t, 0.3, 14), x + 50, y + 100, { size: 38, weight: 700, mal: true });
        ui.row(x + 40, y + 190, w - 80, 'Voice: My Voice', { t, t0: 0.8, icon: '🗣️', h: 95, size: 28, active: true });
        wave(x + 80, y + 400, w - 160, t, t > ui.at('voice-over') - 0.3);
      });
    },
    b6(ui, t, d) {
      ui.card(110, 620, 860, 600, { t, t0: 0, title: 'Not allowed', kind: 'app' }, (x, y, w) => {
        [['🎬', "Actor's voice"], ['🎤', "Singer's voice"], ['🧑', "Anyone else's voice"]].forEach(([i, s], k) => ui.row(x + 40, y + 50 + k * 120, w - 80, s, { t, t0: 0.3 + k * 0.4, icon: i, h: 100, size: 28, right: 'without consent ✗', rightColor: C.red }));
        ui.tag(x + 40, y + 440, 'ElevenLabs rules + Indian court orders', AC, { t, t0: ui.at('തടയുന്നു') });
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
