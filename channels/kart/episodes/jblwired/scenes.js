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
  const linkB = (build, upd) => ({ build(g) { const R = build(g); R.s = sign(g, "LINKS IN BIO  #8", { w: 1.7, h: 0.3, size: 0.5, color: GREEN, bg: AC, weight: 900 });
      R.ad = sign(g, "#ad · Amazon affiliate", { w: 1.4, h: 0.2, color: "#e8e8e8", weight: 600 }); return R; },
    update(R, t, k, d) { R.dust.set(t); upd(R, t); R.s.position.set(0, TOP + 1.78, 0.4); pop(R.s, t, 0.1); R.ad.position.set(0, TOP + 1.55, 0.4); C(t, d, 7.0, 6.7); } });
  const BK = "#1b1c21", OR = "#ff6a13";
  const tube = (g, pts, r, mat) => { const cv = new kit.THREE.CatmullRomCurve3(pts.map(q => new kit.THREE.Vector3(...q))); const m = new kit.THREE.Mesh(new kit.THREE.TubeGeometry(cv, 90, r, 8, false), mat); g.add(m); return m; };
  const ear = (g) => { const m = new kit.THREE.Group(); g.add(m); const Y = 0.06;
    m.buds = [-1, 1].map(sx => { const b = new kit.THREE.Group(); m.add(b); sphere(b, 0.09, clay(BK, { roughness: 0.35 }), 0, 0, 0); sphere(b, 0.055, clay("#3a3b42"), 0, 0, 0.07); cyl(b, 0.035, 0.03, 0.16, clay(BK), 0, -0.1, -0.02); sphere(b, 0.02, clay(OR), 0.06, 0.03, -0.05); b.position.set(sx * 0.32, Y + 0.12, -0.25); return b; });
    tube(m, [[-0.32, Y + 0.02, -0.25], [-0.25, Y, 0], [-0.08, Y, 0.18], [0, Y, 0.25]], 0.012, clay(BK)); tube(m, [[0.32, Y + 0.02, -0.25], [0.25, Y, 0], [0.08, Y, 0.18], [0, Y, 0.25]], 0.012, clay(BK));
    m.rem = rbox(m, 0.1, 0.05, 0.2, 0.02, clay(BK), 0.18, Y, 0.45); m.btn = cyl(m, 0.025, 0.025, 0.02, clay(OR), 0.18, Y + 0.03, 0.45);
    tube(m, [[0, Y, 0.25], [0.15, Y, 0.38], [0.18, Y, 0.45], [0.3, Y, 0.6], [0.7, Y, 0.55], [0.95, Y, 0.3]], 0.014, clay(BK));
    rbox(m, 0.08, 0.06, 0.2, 0.02, clay(BK), 0.98, Y, 0.22); m.jack = cyl(m, 0.018, 0.018, 0.16, metal("#d9d9de"), 0.98, Y, 0.06); m.jack.rotation.x = Math.PI / 2; return m; };
  const base = (g) => room0(g, true);
  const setup = (g, R) => { R.e = ear(g); R.e.position.set(-0.27, TOP + 0.95, 0.1); R.e.rotation.x = 0.85; R.e.scale.setScalar(1.15); };
  const tag = (g, s, w, bad) => sign(g, s, { w, h: 0.27, size: 0.5, color: bad ? "#fff" : GREEN, bg: bad ? RED : AC, weight: 900 });
  const tags = (R, t, list) => list.forEach(([o, y, t0]) => { o.position.set(0, TOP + y, 0.5); pop(o, t, t0); });
  const spin = (R, t) => { R.e.rotation.z = 0.12 * Math.sin(t * 0.7) * 0.25; R.e.btn.material.emissive && R.e.btn.material.emissive.set(Math.floor(t * 2) % 2 ? "#000" : "#552200"); };
  return {
    b1: { build(g) { const R = base(g); setup(g, R); R.s = tag(g, "NO CHARGING", 1.25); return R; },
      update(R, t, k, d) { R.dust.set(t); const s = prog(t, 0, 0.45, ease.drop); R.e.position.y = TOP + 0.95 + (1 - s) * 1.2; R.e.rotation.y = (1 - s) * 2.5; spin(R, t * s);
        tags(R, t, [[R.s, 0.32, at("charge", 1.2) - 0.2]]); C(t, Math.min(d, 2.6), 8.6, 5.6, 1.2); } },
    b2: { build(g) { const R = base(g); setup(g, R); R.s = tag(g, "3.5mm + MIC", 1.2); return R; },
      update(R, t, k, d) { R.dust.set(t); spin(R, t); tags(R, t, [[R.s, 1.6, at("wired", 1.4) - 0.2]]); C(t, d, 6.4, 5.9, 1.35); } },
    b3: { build(g) { const R = base(g); setup(g, R); R.tips = [0.05, 0.065, 0.08].map((r, i) => sphere(g, r, clay("#3a3b42"), -0.3 + i * 0.3, TOP + 0.25, 0.7));
        R.a = tag(g, "3 EAR TIP SIZES", 1.4); R.b = tag(g, "1-BUTTON REMOTE", 1.45); return R; },
      update(R, t, k, d) { R.dust.set(t); spin(R, t); R.tips.forEach((s, i) => s.scale.setScalar(Math.max(0.001, prog(t, 0.3 + i * 0.2, 0.6 + i * 0.2, ease.back))));
        tags(R, t, [[R.a, 1.72, 0.3], [R.b, 1.44, at("remote", 1.8) - 0.2]]); C(t, d, 6.4, 6.0, 1.35); } },
    b4: { build(g) { const R = base(g); setup(g, R); R.a = tag(g, "NEEDS 3.5mm PORT", 1.55, 1); R.b = tag(g, "WIRED ONLY", 1.1, 1); return R; },
      update(R, t, k, d) { R.dust.set(t); spin(R, t); tags(R, t, [[R.a, 1.72, at("ഇല്ല", 1.5) - 0.3], [R.b, 1.44, at("Bluetooth", 2.3) - 0.1]]); C(t, d, 6.2, 5.9, 1.35); } },
    b5: linkB((g) => { const R = base(g); setup(g, R); return R; }, (R, t) => spin(R, t)),
  };
};
