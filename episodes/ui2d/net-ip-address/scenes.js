export default (ui) => {
  const { C, AC, prog } = ui;
  return {
    b1(ui, t, d) {
      ui.sweep(90, 590, 900, t, (t % 0.7));
      ui.card(160 + Math.sin(t * 34) * 18, 640, 760, 560, { t, t0: 0, title: 'Network', kind: 'app', glow: prog(t, 0.4, 0.9) }, (x, y, w) => {
        ui.icon('📍', x + w / 2 + Math.sin(t * 7) * 40, y + 170, 150, { t, t0: 0.1 });
        ui.big('IP = ADDRESS', x + w / 2, y + 380, { t, t0: 0.3, size: 72 });
      });
    },
    b2(ui, t, d) { ui.card(160, 640, 760, 520, { t, t0: 0, title: 'Phone', kind: 'app', glow: prog(t, ui.at('IP'), ui.at('IP') + 0.4) }, (x, y, w) => { ui.icon('📱', x + w / 2, y + 140, 110, { t, t0: 0.2 }); ui.big(ui.typed('203.0.113.25', t, 0.8, 10), x + w / 2, y + 320, { t, t0: 0.6, size: 66, fam: 'mono' }); ui.tag(x + w / 2 - 80, y + 400, 'Demo IP', C.dim, { t, t0: 1 }); }); },
    b3(ui, t, d) { ui.card(110, 620, 860, 600, { t, t0: 0, title: 'Home Wi-Fi (private)', kind: 'app' }, (x, y, w) => { [['📱', '192.168.1.5'], ['💻', '192.168.1.8'], ['📺', '192.168.1.12']].forEach(([ic, ip], k) => ui.row(x + 40, y + 50 + k * 120, w - 80, ip, { t, t0: 0.3 + k * 0.3, icon: ic, h: 100, size: 32, mono: true, active: t > ui.at('private') })); }); },
    b4(ui, t, d) { ui.card(60, 680, 400, 300, { t, t0: 0, title: 'Router', kind: 'none' }, (x, y, w) => ui.icon('📶', x + w / 2, y + 150, 90, { t, t0: 0.1 })); ui.card(620, 680, 400, 300, { t, t0: 0.4, title: 'Internet', kind: 'none' }, (x, y, w) => ui.icon('🌐', x + w / 2, y + 150, 90, { t, t0: 0.5 })); ui.link([460, 830, 620, 830], t, 0.6); ui.big('1 public IP', 540, 1130, { t, t0: ui.at('public'), size: 80 }); },
    b5(ui, t, d) { ui.card(60, 680, 450, 440, { t, t0: 0, title: 'Flat no.', kind: 'none' }, (x, y, w) => { ui.icon('🚪', x + w / 2, y + 150, 100, { t, t0: 0.1 }); ui.text('Private IP', x + w / 2, y + 310, { size: 34, weight: 800, align: 'center', color: C.amber }); }); ui.text('≈', 540, 900, { size: 44, weight: 800, align: 'center', color: C.dim }); ui.card(570, 680, 450, 440, { t, t0: 0.8, title: 'Building', kind: 'none', glow: prog(t, ui.at('തന്നെ'), ui.at('തന്നെ') + 0.4) }, (x, y, w) => { ui.icon('🏢', x + w / 2, y + 150, 100, { t, t0: 0.9 }); ui.text('Public IP', x + w / 2, y + 310, { size: 34, weight: 800, align: 'center', color: AC }); }); },
    b6(ui, t, d) { ui.card(110, 620, 860, 560, { t, t0: 0, title: 'Many homes', kind: 'app' }, (x, y, w) => { ['Home A', 'Home B'].forEach((s, k) => ui.row(x + 40, y + 60 + k * 140, w - 80, s, { t, t0: 0.3 + k * 0.4, icon: '🏠', h: 105, size: 30, right: '192.168.1.5', rightColor: AC })); ui.tag(x + 40, y + 380, 'Same private IP: no problem', AC, { t, t0: ui.at('പ്രശ്നമില്ല') - 0.4 }); }); },
    b7(ui, t, d) {
      ui.card(160, 640, 760, 560, { t, t0: 0, title: '403 UNLOCKED', kind: 'app', glow: 0.6 }, (x, y, w) => {
        ui.icon('📲', x + w / 2, y + 140, 120, { t, t0: 0.2 });
        ui.text('Share with a friend', x + w / 2, y + 270, { size: 40, weight: 800, align: 'center' });
        ui.button(x + w / 2 - 170, y + 340, 340, 96, 'Follow', { t, t0: 0.6, press: 1.4 });
      });
    },
  };
};
