export default (kit) => {
  const { room, cam, drift, prog, ease, lerp, clay, metal, glass, glow, rbox, box, cyl, torus, sphere, sign, spill, motes, steam, O } = kit;
  const AC = "#F5BC3A", GREEN = "#0f5a40", RED = "#d6453d", TOP = 1.0;
  const at = (w, f) => { try { return kit.at(w); } catch (e) { return f; } };
  const C = (t, d, a, b, ty = 1.35) => { const dr = drift(t, 0.012); cam(dr.x, 2.4 + dr.y, lerp(a, b, prog(t, 0, d, ease.out)), 0, ty, 0, 32); };
  const pop = (o, t, t0) => o.scale.setScalar(Math.max(0.001, prog(t, t0, t0 + 0.35, ease.back)));
  const room0 = (g, table) => { if (kit.bloom) kit.bloom.strength = 0.4;
    const r = room(g, "night", { keyPower: 70, fillPower: 1.3, wallZ: -3.2, wallColor: "#0c3a2a", floorColor: "#08261c" });
    const s = spill(g, 5, 4, "#2a7a55", 0.5); s.position.set(0, 2.2, r.wall.position.z + 0.05); s.set(1);
    if (table) O.table(g, { w: 3.2, d: 1.8, color: "#3a2a1c" }); return { r, dust: motes(g, { box: [4, 3, 2], n: 22 }) }; };
  const linkB = (build, upd) => ({ build(g) { const R = build(g); R.s = sign(g, "LINKS IN BIO  #40", { w: 1.7, h: 0.3, size: 0.5, color: GREEN, bg: AC, weight: 900 });
      R.ad = sign(g, "#ad · Amazon affiliate", { w: 1.4, h: 0.2, color: "#e8e8e8", weight: 600 }); return R; },
    update(R, t, k, d) { R.dust.set(t); upd(R, t); R.s.position.set(0, TOP + 1.78, 0.4); pop(R.s, t, 0.1); R.ad.position.set(0, TOP + 1.55, 0.4); C(t, d, 7.0, 6.7); } });
  const HY = 2.55;
  const tiles = (g) => { box(g, 2.6, 3.2, 0.08, clay('#d8e2e4', { roughness: 0.35 }), 0, 1.6, -0.45);
    for (let i = -2; i <= 2; i++) box(g, 0.012, 3.2, 0.01, clay('#b5c2c4'), i * 0.5, 1.6, -0.405);
    for (let j = 1; j <= 5; j++) box(g, 2.6, 0.012, 0.01, clay('#b5c2c4'), 0, j * 0.55, -0.405); };
  const arm = (g) => { const a = cyl(g, 0.025, 0.025, 0.5, metal('#d8dbe0'), 0, HY + 0.12, -0.2); a.rotation.x = Math.PI / 2; a.position.y = HY + 0.09; a.castShadow = false; };
  const rain = (g) => { const m = new kit.THREE.Group(); g.add(m); cyl(m, 0.2, 0.2, 0.04, metal('#e8ebef', { roughness: 0.12 }), 0, 0, 0);
    cyl(m, 0.17, 0.17, 0.005, clay('#9aa3ab'), 0, -0.022, 0); cyl(m, 0.03, 0.04, 0.08, metal('#e8ebef'), 0, 0.05, 0); m.traverse(o => o.castShadow = false); return m; };
  const old = (g) => { const m = new kit.THREE.Group(); g.add(m); cyl(m, 0.04, 0.06, 0.1, metal('#8d9298', { roughness: 0.6 }), 0, 0, 0); return m; };
  const drops = (g, n, r) => { const D = []; for (let i = 0; i < n; i++) { const a = i * 2.4, rr = r * Math.sqrt((i + 0.5) / n); const c = cyl(g, 0.008, 0.008, 0.09, glow('#9fdcff', 0.9), Math.cos(a) * rr, 0, Math.sin(a) * rr); c.userData = { o: (i * 0.37) % 1, x: Math.cos(a) * rr, z: Math.sin(a) * rr }; c.castShadow = false; D.push(c); } return D; };
  const fall = (D, t, on, y0, x0 = 0) => D.forEach(c => { const u = (t * 1.6 + c.userData.o) % 1; c.visible = on > 0.05 && u < on; c.position.set(x0 + c.userData.x * (1 + u * 0.6), y0 - u * 1.8, c.userData.z * (1 + u * 0.6)); });
  const base = (g) => { const R = room0(g, false); tiles(g); arm(g); return R; };
  const setup = (g, R) => { R.h = rain(g); R.h.position.set(0, HY, 0); R.D = drops(g, 60, 0.17); };
  const C2 = (t, d, a, b) => C(t, d, a, b, 1.95);
  return {
    b1: { build(g) { const R = base(g); R.o = old(g); R.o.position.set(0, HY, 0); R.o.traverse(o => o.castShadow = false); R.D = drops(g, 4, 0.01); R.s = sign(g, 'BORING SHOWER?', { w: 1.25, h: 0.28, size: 0.5, color: '#fff', bg: GREEN, weight: 900 }); return R; },
      update(R, t, k, d) { R.dust.set(t); const s = prog(t, 0, 0.45, ease.drop); R.o.position.y = HY + (1 - s) * 1.2; fall(R.D, t, prog(t, 0.5, 0.8) * 0.9, HY - 0.06);
        R.s.position.set(0, 2.05, 0.5); pop(R.s, t, at('വീഴുന്നുണ്ടോ', 1.5) - 0.3); C2(t, d, 8.0, 6.2); } },
    b2: { build(g) { const R = base(g); setup(g, R); R.s = sign(g, 'RAIN SHOWER', { w: 1.1, h: 0.28, size: 0.5, color: '#fff', bg: GREEN, weight: 900 }); return R; },
      update(R, t, k, d) { R.dust.set(t); const f = prog(t, 0.05, 0.55, ease.drop); R.h.position.y = HY + (1 - f) * 1.4; R.h.rotation.y = (1 - f) * 3;
        const tw = at('വെള്ളം', 2.4); fall(R.D, t, prog(t, tw - 0.5, tw + 0.3), HY - 0.04); R.s.position.set(0, 2.05, 0.5); pop(R.s, t, 0.5); C2(t, d, 6.6, 6.0); } },
    b3: { build(g) { const R = base(g); setup(g, R);
        R.tg = [['CHROME FINISH', 2.15], ['LIGHT ABS BODY', 1.87]].map(([s, y]) => { const o = sign(g, s, { w: 1.25, h: 0.26, size: 0.5, color: GREEN, bg: AC, weight: 900 }); o.userData.y = y; return o; }); return R; },
      update(R, t, k, d) { R.dust.set(t); fall(R.D, t, 1, HY - 0.04); R.h.rotation.x = Math.sin(t * 0.8) * 0.08;
        R.tg.forEach((o, i) => { o.position.set(0, o.userData.y, 0.55); pop(o, t, i ? at('body', 2.5) - 0.3 : 0.3); }); C2(t, d, 6.2, 5.8); } },
    b4: { build(g) { const R = base(g); setup(g, R); R.w = sign(g, 'HEAD ONLY', { w: 1.0, h: 0.28, size: 0.5, color: '#fff', bg: RED, weight: 900 });
        R.w2 = sign(g, 'CHECK THE ARM', { w: 1.2, h: 0.26, size: 0.5, color: GREEN, bg: AC, weight: 900 }); R.w3 = sign(g, '4-INCH HEAD', { w: 1.05, h: 0.26, size: 0.5, color: GREEN, bg: AC, weight: 900 }); return R; },
      update(R, t, k, d) { R.dust.set(t); fall(R.D, t, 1, HY - 0.04);
        R.w.position.set(0, 2.2, 0.55); pop(R.w, t, 0.2); R.w2.position.set(0, 1.93, 0.55); pop(R.w2, t, at('നോക്കൂ', 2.5) - 0.5); R.w3.position.set(0, 1.66, 0.55); pop(R.w3, t, at('ഇഞ്ച്', 3.5) - 0.3); C2(t, d, 6.8, 6.4); } },
    b5: { build(g) { const R = base(g); setup(g, R); R.s = sign(g, 'LINKS IN BIO  #40', { w: 1.7, h: 0.3, size: 0.5, color: GREEN, bg: AC, weight: 900 });
        R.ad = sign(g, '#ad · Amazon affiliate', { w: 1.4, h: 0.2, color: '#e8e8e8', weight: 600 }); return R; },
      update(R, t, k, d) { R.dust.set(t); fall(R.D, t, 1, HY - 0.04); R.s.position.set(0, 2.05, 0.55); pop(R.s, t, 0.1); R.ad.position.set(0, 1.82, 0.55); C2(t, d, 7.0, 6.7); } },
  };
};
