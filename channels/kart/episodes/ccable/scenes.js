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
  const linkB = (build, upd) => ({ build(g) { const R = build(g); R.s = sign(g, "LINKS IN BIO  #9", { w: 1.7, h: 0.3, size: 0.5, color: GREEN, bg: AC, weight: 900 });
      R.ad = sign(g, "#ad · Amazon affiliate", { w: 1.4, h: 0.2, color: "#e8e8e8", weight: 600 }); return R; },
    update(R, t, k, d) { R.dust.set(t); upd(R, t); R.s.position.set(0, TOP + 1.78, 0.4); pop(R.s, t, 0.1); R.ad.position.set(0, TOP + 1.55, 0.4); C(t, d, 7.0, 6.7); } });
  const NY = "#2b2f3a", NY2 = "#4a5262";
  const curve = (pts) => new kit.THREE.CatmullRomCurve3(pts.map(q => new kit.THREE.Vector3(...q)));
  const cable = (g, pts) => { const cv = curve(pts); const geo = new kit.THREE.TubeGeometry(cv, 120, 0.026, 10, false);
    const cvs = document.createElement("canvas"); cvs.width = 64; cvs.height = 64; const x = cvs.getContext("2d"); x.fillStyle = NY; x.fillRect(0, 0, 64, 64); x.strokeStyle = NY2; x.lineWidth = 6; for (let i = -64; i < 128; i += 16) { x.beginPath(); x.moveTo(i, 0); x.lineTo(i + 64, 64); x.stroke(); }
    const tx = new kit.THREE.CanvasTexture(cvs); tx.wrapS = tx.wrapT = kit.THREE.RepeatWrapping; tx.repeat.set(60, 1); const m = new kit.THREE.Mesh(geo, new kit.THREE.MeshStandardMaterial({ map: tx, roughness: 0.8 })); g.add(m); m.cv = cv; return m; };
  const plug = (g, p, dir) => { const o = new kit.THREE.Group(); g.add(o); rbox(o, 0.09, 0.05, 0.2, 0.02, clay("#1d2028"), 0, 0, 0); rbox(o, 0.06, 0.022, 0.08, 0.01, metal("#d4d6dc"), 0, 0, 0.13); o.position.set(...p); o.rotation.y = dir; return o; };
  const base = (g) => room0(g, true);
  const pts = [[-1.0, 0.04, 0.35], [-0.6, 0.04, 0.6], [-0.1, 0.04, 0.3], [0.2, 0.04, -0.1], [0.6, 0.04, 0.1], [0.95, 0.04, 0.45]];
  const setup = (g, R) => { R.m = new kit.THREE.Group(); g.add(R.m); R.c = cable(R.m, pts); R.p1 = plug(R.m, [-1.05, 0.04, 0.22], Math.PI * 0.95); R.p2 = plug(R.m, [1.0, 0.04, 0.58], -0.15);
    R.bolt = sign(g, "⚡", { w: 0.28, h: 0.28, size: 0.8, color: AC, weight: 900 }); R.m.position.set(0, TOP + 0.75, 0.1); R.m.rotation.x = 0.85; R.m.scale.setScalar(0.8); };
  const run = (R, t) => { const u = (t * 0.45) % 1; const p = R.c.cv.getPointAt(u); const q = p.clone(); R.m.localToWorld(q); R.bolt.position.set(q.x, q.y + 0.12, q.z + 0.1); R.m.rotation.z = Math.sin(t * 0.6) * 0.05; };
  const tag = (g, s, w, bad) => sign(g, s, { w, h: 0.27, size: 0.5, color: bad ? "#fff" : GREEN, bg: bad ? RED : AC, weight: 900 });
  const tags = (R, t, list) => list.forEach(([o, y, t0]) => { o.position.set(0, TOP + y, 0.5); pop(o, t, t0); });
  return {
    b1: { build(g) { const R = base(g); setup(g, R); R.s = tag(g, "CABLE BROKE?", 1.25, 1); return R; },
      update(R, t, k, d) { R.dust.set(t); const s = prog(t, 0, 0.45, ease.drop); R.m.position.y = TOP + 0.75 + (1 - s) * 1.2; run(R, t); R.m.rotation.y = (1 - s) * 2.5;
        tags(R, t, [[R.s, 0.32, at("പൊട്ടുന്നോ", 1.0) - 0.2]]); C(t, Math.min(d, 2.6), 8.6, 5.8, 1.2); } },
    b2: { build(g) { const R = base(g); setup(g, R); R.s = tag(g, "60W PD", 0.9); R.s2 = tag(g, "TYPE-C ↔ TYPE-C", 1.45); return R; },
      update(R, t, k, d) { R.dust.set(t); run(R, t); tags(R, t, [[R.s, 1.72, at("60W", 1.6) - 0.2], [R.s2, 1.44, 0.4]]); C(t, d, 6.6, 6.1, 1.35); } },
    b3: { build(g) { const R = base(g); setup(g, R); R.a = tag(g, "NYLON BRAIDED", 1.35); R.b = tag(g, "DATA + CHARGE", 1.35); return R; },
      update(R, t, k, d) { R.dust.set(t); run(R, t); tags(R, t, [[R.a, 1.72, 0.3], [R.b, 1.44, at("ചെയ്യാം", 2.4) - 0.3]]); C(t, d, 6.4, 6.0, 1.35); } },
    b4: { build(g) { const R = base(g); setup(g, R); R.a = tag(g, "NO USB-A END", 1.3, 1); R.b = tag(g, "1 METRE ONLY", 1.25, 1); return R; },
      update(R, t, k, d) { R.dust.set(t); run(R, t); tags(R, t, [[R.a, 1.72, at("ഇല്ല", 1.6) - 0.3], [R.b, 1.44, at("മീറ്റർ", 2.6) - 0.3]]); C(t, d, 6.2, 5.9, 1.35); } },
    b5: linkB((g) => { const R = base(g); setup(g, R); return R; }, (R, t) => run(R, t)),
  };
};
