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
  const linkB = (build, upd) => ({ build(g) { const R = build(g); R.s = sign(g, "LINKS IN BIO  #13", { w: 1.7, h: 0.3, size: 0.5, color: GREEN, bg: AC, weight: 900 });
      R.ad = sign(g, "#ad · Amazon affiliate", { w: 1.4, h: 0.2, color: "#e8e8e8", weight: 600 }); return R; },
    update(R, t, k, d) { R.dust.set(t); upd(R, t); R.s.position.set(0, TOP + 1.78, 0.4); pop(R.s, t, 0.1); R.ad.position.set(0, TOP + 1.55, 0.4); C(t, d, 7.0, 6.7); } });
  const base = (g) => room0(g, true);
  const phone = (g) => { const o = new kit.THREE.Group(); g.add(o); rbox(o, 0.62, 1.2, 0.05, 0.07, clay("#15181f"), 0, 0, 0);
    o.scr = kit.panel(o, 0.56, 1.12, (x, w, h) => { const gr = x.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, "#1f6b4f"); gr.addColorStop(1, "#0b2b20"); x.fillStyle = gr; x.fillRect(0, 0, w, h); x.fillStyle = "#F5BC3A"; x.font = "900 60px Inter"; x.textAlign = "center"; x.fillText("▶", w / 2, h / 2 + 20); }, { power: 0.8 }); o.scr.position.z = 0.03; return o; };
  const setup = (g, R) => { R.m = new kit.THREE.Group(); g.add(R.m);
    cyl(R.m, 0.36, 0.36, 0.05, clay("#1b1e24"), 0, 0.025, 0); cyl(R.m, 0.3, 0.3, 0.03, glass("#9ad0ff"), 0, 0.005, 0);
    R.arm = new kit.THREE.Group(); R.m.add(R.arm); R.arm.position.set(0, 0.05, 0); cyl(R.arm, 0.05, 0.05, 0.55, metal("#3a3f49"), 0, 0.28, 0);
    R.hold = new kit.THREE.Group(); R.arm.add(R.hold); R.hold.position.set(0, 0.6, 0.05); sphere(R.hold, 0.08, metal("#3a3f49"), 0, 0, 0);
    R.cr = new kit.THREE.Group(); R.hold.add(R.cr); R.cr.position.set(0, 0.45, 0.06);
    rbox(R.cr, 0.5, 0.5, 0.08, 0.05, clay("#20242b"), 0, 0, -0.02);
    R.ph = phone(R.cr); R.ph.position.set(0, 0, 0.05); R.ph.rotation.z = Math.PI / 2;
    R.jl = rbox(R.cr, 0.08, 0.36, 0.14, 0.03, clay("#2a2f37"), -0.66, 0, 0.06); R.jr = rbox(R.cr, 0.08, 0.36, 0.14, 0.03, clay("#2a2f37"), 0.66, 0, 0.06);
    R.btn = cyl(R.cr, 0.06, 0.06, 0.04, glow(AC, 1.4), 0, -0.28, 0.06); R.btn.rotation.x = Math.PI / 2;
    R.m.position.set(0, TOP + 0.0, 0.15); R.m.scale.setScalar(0.95); };
  const run = (R, t) => { R.m.rotation.y = Math.sin(t * 0.5) * 0.35; };
  const tag = (g, s, w, bad) => sign(g, s, { w, h: 0.27, size: 0.5, color: bad ? "#fff" : GREEN, bg: bad ? RED : AC, weight: 900 });
  const tags = (R, t, list) => list.forEach(([o, y, t0]) => { o.position.set(0, TOP + y, 0.5); pop(o, t, t0); });
  return {
    b1: { build(g) { const R = base(g); setup(g, R); R.s = tag(g, "MAP VIEW, HANDS FREE", 1.9); return R; },
      update(R, t, k, d) { R.dust.set(t); const s = prog(t, 0, 0.45, ease.drop); R.m.position.y = TOP + (1 - s) * 1.2; R.m.rotation.y = (1 - s) * 3; tags(R, t, [[R.s, 2.1, at("holder", 1.0) - 0.2]]); C(t, Math.min(d, 2.6), 8.4, 6.4, 1.6); } },
    b2: { build(g) { const R = base(g); setup(g, R); R.s = tag(g, "SUCTION CUP MOUNT", 1.7); return R; },
      update(R, t, k, d) { R.dust.set(t); run(R, t); const s = prog(t, 0.2, 0.9, ease.drop); R.m.position.y = TOP + (1 - s) * 0.5; tags(R, t, [[R.s, 2.1, at("ഒട്ടിക്കാം", 1.2) - 0.2]]); C(t, d, 6.6, 6.2, 1.6); } },
    b3: { build(g) { const R = base(g); setup(g, R); R.a = tag(g, "ONE-PUSH RELEASE", 1.6); R.b = tag(g, "ROTATES 360°", 1.3); return R; },
      update(R, t, k, d) { R.dust.set(t); run(R, t); const r = at("release", 1.0); const o = prog(t, r, r + 0.3); R.jl.position.x = -0.66 - 0.12 * o; R.jr.position.x = 0.66 + 0.12 * o; R.ph.position.z = 0.05 + 0.4 * prog(t, r + 0.2, r + 0.6); R.cr.rotation.z = prog(t, r + 0.9, d) * Math.PI * 2; tags(R, t, [[R.a, 2.25, r - 0.3], [R.b, 1.97, r + 0.8]]); C(t, d, 6.6, 6.3, 1.65); } },
    b4: { build(g) { const R = base(g); setup(g, R); R.a = tag(g, "PHONES ~4–6 INCH", 1.65, 1); R.b = tag(g, "ROUGH DASH? MAY SLIP", 1.95, 1); return R; },
      update(R, t, k, d) { R.dust.set(t); run(R, t); tags(R, t, [[R.a, 2.25, at("മാത്രം", 1.4) - 0.3], [R.b, 1.97, 2.6]]); C(t, d, 6.6, 6.3, 1.65); } },
    b5: linkB((g) => { const R = base(g); setup(g, R); return R; }, (R, t) => run(R, t)),
  };
};
