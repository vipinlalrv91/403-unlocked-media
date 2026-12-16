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
  const linkB = (build, upd) => ({ build(g) { const R = build(g); R.s = sign(g, "LINKS IN BIO  #19", { w: 1.7, h: 0.3, size: 0.5, color: GREEN, bg: AC, weight: 900 });
      R.ad = sign(g, "#ad · Amazon affiliate", { w: 1.4, h: 0.2, color: "#e8e8e8", weight: 600 }); return R; },
    update(R, t, k, d) { R.dust.set(t); upd(R, t); R.s.position.set(0, TOP + 1.78, 0.4); pop(R.s, t, 0.1); R.ad.position.set(0, TOP + 1.55, 0.4); C(t, d, 7.0, 6.7); } });
  const base = (g) => room0(g, true);
  const phone = (g) => { const o = new kit.THREE.Group(); g.add(o); rbox(o, 0.62, 1.2, 0.05, 0.07, clay("#19181f"), 0, 0, 0);
    o.scr = kit.panel(o, 0.56, 1.12, (x, w, h) => { const gr = x.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, "#1f6b4f"); gr.addColorStop(1, "#0b2b20"); x.fillStyle = gr; x.fillRect(0, 0, w, h); x.fillStyle = "#F5BC3A"; x.font = "900 60px Inter"; x.textAlign = "center"; x.fillText("▶", w / 2, h / 2 + 20); }, { power: 0.8 }); o.scr.position.z = 0.03; return o; };
  const setup = (g, R) => { R.m = new kit.THREE.Group(); g.add(R.m);
    cyl(R.m, 0.32, 0.36, 0.08, clay("#eeeeee"), 0, 0.04, 0); cyl(R.m, 0.04, 0.04, 0.55, clay("#dddddd"), 0, 0.35, 0);
    R.head = new kit.THREE.Group(); R.head.position.set(0, 0.85, 0); R.m.add(R.head);
    const back = cyl(R.head, 0.14, 0.12, 0.2, clay("#eeeeee"), 0, 0, -0.14); back.rotation.x = Math.PI / 2;
    const g1 = torus(R.head, 0.42, 0.018, clay("#f2f2f2"), 0, 0, 0.02); const g2 = torus(R.head, 0.42, 0.018, clay("#f2f2f2"), 0, 0, 0.1);
    for (let i = 0; i < 12; i++) { const a = i / 12 * Math.PI * 2; const r = cyl(R.head, 0.006, 0.006, 0.84, clay("#e8e8e8"), 0, 0, 0.11); r.rotation.z = a; }
    R.bl = new kit.THREE.Group(); R.bl.position.set(0, 0, 0.06); R.head.add(R.bl);
    for (let i = 0; i < 3; i++) { const b = rbox(R.bl, 0.13, 0.34, 0.015, 0.06, clay("#2c46a8"), 0, 0.2, 0); const p = new kit.THREE.Group(); p.add(b); p.rotation.z = i * 2.094; R.bl.add(p); }
    cyl(R.bl, 0.07, 0.07, 0.05, clay("#F5BC3A"), 0, 0, 0.02).rotation.x = Math.PI / 2;
    R.ring = torus(R.m, 0.45, 0.012, glow(AC, 1.5), 0, 0.01, 0); R.ring.rotation.x = Math.PI / 2;
    R.m.position.set(0, TOP + 0.2, 0.15); R.m.scale.setScalar(1.15); };
  const run = (R, t) => { R.bl.rotation.z = -t * 14; R.head.rotation.y = Math.sin(t * 0.6) * 0.5; R.m.rotation.y = Math.sin(t * 0.3) * 0.2; };
  const tag = (g, s, w, bad) => sign(g, s, { w, h: 0.27, size: 0.5, color: bad ? "#fff" : GREEN, bg: bad ? RED : AC, weight: 900 });
  const tags = (R, t, list) => list.forEach(([o, y, t0]) => { o.position.set(0, TOP + y, 0.5); pop(o, t, t0); });
  return {
    b1: { build(g) { const R = base(g); setup(g, R); R.s = tag(g, "NEED A SMALL FAN?", 1.6, 1); return R; },
      update(R, t, k, d) { R.dust.set(t); run(R, t); R.m.position.x += Math.sin(t * 30) * 0.03 * (1 - prog(t, 1.2, 1.8)); tags(R, t, [[R.s, 2.1, at("fan", 1.0) - 0.2]]); C(t, Math.min(d, 2.6), 8.4, 6.6, 1.6); } },
    b2: { build(g) { const R = base(g); setup(g, R); R.s = tag(g, "TABLE OR WALL", 1.4); return R; },
      update(R, t, k, d) { R.dust.set(t); run(R, t); R.m.rotation.y = t * 1.0; tags(R, t, [[R.s, 2.1, at("തൂക്കാം", 1.2) - 0.2]]); C(t, d, 6.7, 6.4, 1.65); } },
    b3: { build(g) { const R = base(g); setup(g, R); R.a = tag(g, "COPPER MOTOR", 1.4); R.b = tag(g, "2-YR WARRANTY", 1.45); return R; },
      update(R, t, k, d) { R.dust.set(t); run(R, t); tags(R, t, [[R.a, 2.25, 0.3], [R.b, 1.97, at("warranty", 2.2) - 0.3]]); C(t, d, 6.7, 6.4, 1.65); } },
    b4: { build(g) { const R = base(g); setup(g, R); R.a = tag(g, "PERSONAL SIZE 180MM", 1.75, 1); R.b = tag(g, "WALL MOUNT = DRILLING", 1.8, 1); return R; },
      update(R, t, k, d) { R.dust.set(t); run(R, t); tags(R, t, [[R.a, 2.25, at("മാത്രം", 1.4) - 0.3], [R.b, 1.97, at("drill", 2.4) - 0.3]]); C(t, d, 6.7, 6.4, 1.65); } },
    b5: linkB((g) => { const R = base(g); setup(g, R); return R; }, (R, t) => run(R, t)),
  };
};
