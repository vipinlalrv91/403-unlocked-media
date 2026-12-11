export default (kit) => {
  const { room, cam, drift, prog, ease, lerp, clay, metal, glow, rbox, box, cyl, panel, sign, spill, motes, O } = kit;
  const T = kit.THREE, AC = "#5AC8FA", RED = "#ff5a5f", NAVY = "#0b1a2a", TOP = 1.0, TH = 1.0;
  const at = (w, f) => { try { return kit.at(w); } catch (e) { return f; } };
  const C = (t, d, a, b, ty = 1.45) => { const dr = drift(t, 0.012); cam(dr.x, 2.45 + dr.y, lerp(a, b, prog(t, 0, d, ease.out)), 0, ty, 0, 32); };
  const pop = (o, t, t0) => o.scale.setScalar(Math.max(0.001, prog(t, t0, t0 + 0.35, ease.back)));
  const base = (g) => { if (kit.bloom) kit.bloom.strength = 0.45;
    const r = room(g, "night", { keyPower: 70, fillPower: 1.3, wallZ: -3.2, wallColor: "#0a1c2c", floorColor: "#06101a" });
    const s = spill(g, 5, 4, "#2b7fb8", 0.55); s.position.set(0, 2.2, r.wall.position.z + 0.05); s.set(1);
    O.table(g, { w: 3.6, d: 1.9, color: "#2a2f38" }); return { dust: motes(g, { box: [4, 3, 2], n: 22 }) }; };
  const txt = (x, s, X, Y, px, c = "#fff", al = "center", wt = 800) => { x.fillStyle = c; x.font = `${wt} ${px}px Inter`; x.textAlign = al; x.textBaseline = "middle"; x.fillText(s, X, Y); };
  const scr = (x, w, h, o) => { const gr = x.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, "#14202e"); gr.addColorStop(1, "#05080d"); x.fillStyle = gr; x.fillRect(0, 0, w, h);
    txt(x, "9:41", w * 0.16, h * 0.04, w * 0.07, "#fff", "center", 700); x.fillStyle = "#000"; x.beginPath(); x.roundRect(w * 0.35, h * 0.02, w * 0.3, h * 0.035, h * 0.02); x.fill();
    if (o.icon) txt(x, o.icon, w / 2, h * 0.36, w * 0.32, "#fff", "center", 800);
    if (o.big) txt(x, o.big, w / 2, h * 0.55, w * 0.13, o.c || AC, "center", 900);
    if (o.small) txt(x, o.small, w / 2, h * 0.64, w * 0.075, "#cfe6f5", "center", 700);
    if (o.bar != null) { x.fillStyle = "#223244"; x.beginPath(); x.roundRect(w * 0.15, h * 0.72, w * 0.7, h * 0.03, h * 0.015); x.fill(); x.fillStyle = o.c || AC; x.beginPath(); x.roundRect(w * 0.15, h * 0.72, w * 0.7 * o.bar, h * 0.03, h * 0.015); x.fill(); } };
  const phone = (g, X, Z, o0) => { const p = new T.Group(); g.add(p); rbox(p, 0.54, 0.05, 1.06, 0.07, metal("#3a3f48"), 0, 0.025, 0);
    p.s = panel(p, 0.5, 1.02, (x, w, h) => scr(x, w, h, o0 || {}), { power: 1.15 }); p.s.rotation.x = -Math.PI / 2; p.s.position.y = 0.052;
    box(p, 0.14, 0.02, 0.03, clay("#111"), 0, 0.02, 0.53); p.rotation.x = TH; p.position.set(X, TOP + 0.47, Z);
    const st = rbox(g, 0.5, 0.06, 0.3, 0.02, clay("#1c2026"), X, TOP + 0.03, Z - 0.05); p.port = [X, TOP + 0.05, Z + 0.33]; return p; };
  const cable = (g, pts) => { const cv = new T.CatmullRomCurve3(pts.map(q => new T.Vector3(...q))); const geo = new T.TubeGeometry(cv, 80, 0.02, 10, false);
    const m = new T.Mesh(geo, clay("#f4f4f4", { roughness: 0.4 })); g.add(m); const n = geo.index.count; m.grow = (k) => geo.setDrawRange(0, Math.floor(n * Math.max(0, Math.min(1, k)) / 6) * 6); m.grow(0); return m; };
  const pods = (g, X, Z) => { const p = new T.Group(); g.add(p); rbox(p, 0.36, 0.2, 0.26, 0.09, clay("#f3f4f6", { roughness: 0.3 }), 0, 0.1, 0); box(p, 0.36, 0.006, 0.26, clay("#d3d5da"), 0, 0.15, 0);
    p.led = box(p, 0.04, 0.02, 0.01, glow("#ffb020", 1.6), 0, 0.09, 0.131); p.position.set(X, TOP, Z); return p; };
  const watch = (g, X, Z) => { const p = new T.Group(); g.add(p); box(p, 0.16, 0.02, 0.7, clay("#2b3a4a"), 0, 0.01, 0); rbox(p, 0.3, 0.08, 0.34, 0.06, metal("#4a4f58"), 0, 0.06, 0);
    p.sc = panel(p, 0.24, 0.28, (x, w, h) => { x.fillStyle = "#000"; x.fillRect(0, 0, w, h); }, { power: 1.2 }); p.sc.rotation.x = -Math.PI / 2; p.sc.position.y = 0.102; p.position.set(X, TOP, Z); return p; };
  const ring = (x, w, h, k, c) => { x.fillStyle = "#000"; x.fillRect(0, 0, w, h); x.strokeStyle = "#1d2a1d"; x.lineWidth = w * 0.1; x.beginPath(); x.arc(w / 2, h / 2, w * 0.33, 0, 7); x.stroke();
    x.strokeStyle = c; x.beginPath(); x.arc(w / 2, h / 2, w * 0.33, -Math.PI / 2, -Math.PI / 2 + 6.283 * k); x.stroke(); txt(x, "⚡", w / 2, h / 2, w * 0.3, c, "center", 900); };
  const tag = (g, s, w, bg, fg) => sign(g, s, { w, h: 0.28, size: 0.5, color: fg || NAVY, bg: bg || AC, weight: 900 });
  const tags = (R, t, list) => list.forEach(([o, y, t0]) => { o.position.set(0, TOP + y, 0.55); pop(o, t, t0); });
  return {
    b1: { build(g) { const R = base(g); R.p = phone(g, 0, 0.1, { icon: "🔌", big: "1 CABLE", small: "many jobs" }); const P = R.p.port;
        R.c = cable(g, [P, [P[0] + 0.3, TOP + 0.03, P[2] + 0.35], [0.9, TOP + 0.03, 0.5], [1.4, TOP + 0.03, 0.2]]); R.s = tag(g, "ONE CABLE", 1.1); return R; },
      update(R, t, k, d) { R.dust.set(t); const s = prog(t, 0, 0.45, ease.drop); R.p.position.y = TOP + 0.47 + (1 - s) * 1.3; R.p.rotation.y = (1 - s) * 3; R.c.grow(prog(t, 0.4, 1.4));
        R.s.position.set(0, TOP + 1.18, 0.55); pop(R.s, t, at("ജോലി", 1.0) - 0.15); C(t, Math.min(d, 2.4), 8.6, 5.4, 1.35); } },
    b2: { build(g) { const R = base(g); R.p = phone(g, -0.55, 0.05); R.a = pods(g, 0.55, 0.45); R.w = watch(g, 0.75, -0.25); const P = R.p.port;
        R.c = cable(g, [P, [P[0] + 0.2, TOP + 0.03, P[2] + 0.3], [0.3, TOP + 0.03, 0.75], [0.55, TOP + 0.05, 0.6], [0.55, TOP + 0.08, 0.58]]); R.s = tag(g, "CHARGE AIRPODS", 1.35); R.s2 = tag(g, "+ WATCH", 0.9); return R; },
      update(R, t, k, d) { R.dust.set(t); const T0 = at("charge", 2.2); R.c.grow(prog(t, 0.1, 1.0)); const on = t > 1.0;
        R.a.led.material.color.set(on ? "#3ddc84" : "#ffb020"); R.a.led.visible = !on || Math.floor(t * 2.5) % 2 === 0;
        R.p.s.paint((x, w, h) => scr(x, w, h, { icon: "🎧", big: on ? "Charging" : "Connect", small: "AirPods · Watch", bar: on ? 0.3 + 0.6 * prog(t, 1.0, d) : null, c: "#3ddc84" }));
        R.w.sc.paint((x, w, h) => ring(x, w, h, 0.25 + 0.6 * prog(t, 0.5, d), "#3ddc84"));
        tags(R, t, [[R.s, 1.5, T0 - 0.3], [R.s2, 1.22, T0 + 0.3]]); C(t, d, 6.0, 5.6); } },
    b3: { build(g) { const R = base(g); R.p = phone(g, -0.6, 0.05); R.q = phone(g, 0.6, 0.05); const A = R.p.port, B = R.q.port;
        R.c = cable(g, [A, [A[0] + 0.2, TOP + 0.03, A[2] + 0.35], [0, TOP + 0.03, 0.75], [B[0] - 0.2, TOP + 0.03, B[2] + 0.35], B]); R.s = tag(g, "WIRED TRANSFER", 1.35); R.s2 = tag(g, "OLD → NEW iPHONE", 1.45, "#cfe0ea"); return R; },
      update(R, t, k, d) { R.dust.set(t); R.c.grow(prog(t, 0.1, 1.0)); const f = prog(t, 1.0, d);
        R.p.s.paint((x, w, h) => scr(x, w, h, { icon: "📤", big: "Old iPhone", small: "sending...", bar: f }));
        R.q.s.paint((x, w, h) => scr(x, w, h, { icon: "📥", big: Math.floor(f * 100) + "%", small: "New iPhone", bar: f }));
        tags(R, t, [[R.s, 1.5, at("wired", 2.4) - 0.3], [R.s2, 1.22, 0.6]]); C(t, d, 6.9, 6.4); } },
    b4: { build(g) { const R = base(g); R.p = phone(g, -0.6, 0.25); const tv = new T.Group(); g.add(tv); rbox(tv, 1.9, 1.1, 0.07, 0.03, clay("#0c0d10"), 0, 0, 0);
        R.tv = panel(tv, 1.8, 1.0, (x, w, h) => { x.fillStyle = "#000"; x.fillRect(0, 0, w, h); }, { power: 1.15 }); R.tv.position.z = 0.04; box(tv, 0.08, 0.35, 0.08, clay("#15171c"), 0, -0.72, -0.02);
        tv.position.set(0.35, TOP + 0.95, -0.55); R.tvg = tv; R.ad = rbox(g, 0.22, 0.05, 0.12, 0.02, clay("#e8e8ea"), 0.2, TOP + 0.03, 0.55); const P = R.p.port;
        R.c = cable(g, [P, [P[0] + 0.25, TOP + 0.03, P[2] + 0.2], [0.1, TOP + 0.03, 0.55]]); R.c2 = cable(g, [[0.31, TOP + 0.03, 0.55], [0.5, TOP + 0.03, 0.3], [0.35, TOP + 0.03, -0.45], [0.35, TOP + 0.3, -0.58]]);
        R.s = tag(g, "USB-C → HDMI", 1.25); R.s.userData.y = 2.05; return R; },
      update(R, t, k, d) { R.dust.set(t); R.c.grow(prog(t, 0.1, 0.8)); R.c2.grow(prog(t, 0.7, 1.5)); const T0 = at("TV", 2.2); const on = t > T0 - 0.2;
        const o = { icon: "🎬", big: on ? "On TV!" : "Mirror", small: "Screen mirroring" }; R.p.s.paint((x, w, h) => scr(x, w, h, o));
        R.tv.paint((x, w, h) => { if (!on) { x.fillStyle = "#000"; x.fillRect(0, 0, w, h); return; } const f = prog(t, T0 - 0.2, T0 + 0.3); x.globalAlpha = f; x.save(); x.translate(w * 0.36, 0); scr(x, w * 0.28, h, o); x.restore();
          x.fillStyle = "#0a0f16"; x.fillRect(0, 0, w * 0.36, h); x.fillRect(w * 0.64, 0, w * 0.36, h); x.globalAlpha = 1; });
        R.s.position.set(0, TOP + 2.05, 0.55); pop(R.s, t, 0.5); C(t, d, 6.8, 6.3, 1.7); } },
    b5: { build(g) { const R = base(g); R.p = phone(g, -0.55, 0.05); R.d = rbox(g, 0.36, 0.07, 0.55, 0.04, metal("#6b7380"), 0.6, TOP + 0.035, 0.25); R.led = box(g, 0.03, 0.01, 0.03, glow(AC, 1.8), 0.6, TOP + 0.075, 0.48);
        const P = R.p.port; R.c = cable(g, [P, [P[0] + 0.25, TOP + 0.03, P[2] + 0.3], [0.35, TOP + 0.03, 0.75], [0.6, TOP + 0.03, 0.56]]);
        R.s = tag(g, "USB 3 · 10Gb/s", 1.3); R.s2 = tag(g, "PRO MODELS", 1.05, "#cfe0ea"); return R; },
      update(R, t, k, d) { R.dust.set(t); R.c.grow(prog(t, 0.1, 0.9)); const f = prog(t, 1.0, d - 0.3); R.led.visible = Math.floor(t * 8) % 2 === 0;
        R.p.s.paint((x, w, h) => scr(x, w, h, { icon: "🎥", big: f >= 1 ? "Done ✓" : "Copying", small: "4K video → SSD", bar: f }));
        tags(R, t, [[R.s, 1.5, at("വേഗം", 2.5) - 0.3], [R.s2, 1.22, 0.4]]); C(t, d, 6.0, 5.6); } },
    b6: { build(g) { const R = base(g); R.p = phone(g, 0, 0.1, { icon: "⚠️", big: "Box cable", small: "USB 2 speed", c: "#ffb020" }); const P = R.p.port;
        R.c = cable(g, [P, [P[0] + 0.3, TOP + 0.03, P[2] + 0.35], [0.9, TOP + 0.03, 0.5], [1.4, TOP + 0.03, 0.2]]); R.c.grow(1);
        R.s = tag(g, "BOX CABLE = USB 2", 1.5, RED, "#fff"); R.s2 = tag(g, "iPHONE 15 & LATER", 1.5); return R; },
      update(R, t, k, d) { R.dust.set(t); R.p.rotation.z = Math.sin(t * 2.2) * 0.03; tags(R, t, [[R.s, 1.5, 0.2], [R.s2, 1.22, at("മാത്രം", 1.6) - 0.2]]); C(t, d, 6.0, 5.7); } },
    b7: { build(g) { const R = base(g); R.p = phone(g, 0, 0.0, { icon: "📲", big: "Share!", small: "iPhone friends" }); R.a = pods(g, -1.0, 0.35); R.w = watch(g, 1.0, 0.1);
        R.w.sc.paint((x, w, h) => ring(x, w, h, 1, "#3ddc84")); const P = R.p.port; R.c = cable(g, [P, [P[0] - 0.3, TOP + 0.03, P[2] + 0.3], [-0.8, TOP + 0.03, 0.6], [-1.0, TOP + 0.06, 0.5]]); R.c.grow(1);
        R.ck = sign(g, "✓", { w: 0.45, h: 0.45, size: 0.8, color: "#fff", bg: "#2ecc71", weight: 900 }); return R; },
      update(R, t, k, d) { R.dust.set(t); R.a.led.material.color.set("#3ddc84"); R.ck.position.set(0, TOP + 1.45, 0.55); pop(R.ck, t, 0.3); C(t, d, 6.2, 6.9); } },
  };
};
