export default (kit) => {
  const { room, cam, drift, prog, ease, lerp, clay, metal, glow, rbox, box, cyl, panel, sign, spill, motes, O } = kit;
  const T = kit.THREE, AC = "#FF8A3D", RED = "#ff4d4f", NAVY = "#1a0d05", TOP = 1.0;
  const at = (w, f) => { try { return kit.at(w); } catch (e) { return f; } };
  const C = (t, d, a, b, ty = 1.5) => { const dr = drift(t, 0.012); cam(dr.x, 2.5 + dr.y, lerp(a, b, prog(t, 0, d, ease.out)), 0, ty, 0, 32); };
  const pop = (o, t, t0) => o.scale.setScalar(Math.max(0.001, prog(t, t0, t0 + 0.35, ease.back)));
  const base = (g) => { if (kit.bloom) kit.bloom.strength = 0.45;
    const r = room(g, "night", { keyPower: 70, fillPower: 1.3, wallZ: -3.2, wallColor: "#24140a", floorColor: "#0d0805" });
    const s = spill(g, 5, 4, "#b8561a", 0.55); s.position.set(0, 2.2, r.wall.position.z + 0.05); s.set(1);
    O.table(g, { w: 3.6, d: 1.9, color: "#2a2f38" }); return { dust: motes(g, { box: [4, 3, 2], n: 22 }) }; };
  const txt = (x, s, X, Y, px, c = "#fff", al = "center", wt = 800) => { x.fillStyle = c; x.font = `${wt} ${px}px Inter`; x.textAlign = al; x.textBaseline = "middle"; x.fillText(s, X, Y); };
  const laptop = (g, X, Z, s = 1) => { const L = new T.Group(); g.add(L); rbox(L, 1.3, 0.05, 0.85, 0.03, metal("#8a8f99"), 0, 0.025, 0);
    box(L, 1.1, 0.006, 0.45, clay("#2a2d33"), 0, 0.052, -0.08); const lid = new T.Group(); L.add(lid); lid.position.set(0, 0.05, -0.42);
    rbox(lid, 1.3, 0.85, 0.035, 0.03, metal("#8a8f99"), 0, 0.425, 0); L.scr = panel(lid, 1.2, 0.75, (x, w, h) => { x.fillStyle = "#0a0d14"; x.fillRect(0, 0, w, h); }, { power: 0.85 }); L.scr.position.set(0, 0.425, 0.02);
    lid.rotation.x = -0.25; L.lid = lid; L.position.set(X, TOP, Z); L.scale.setScalar(s); return L; };
  const ram = (g, X, Y, Z, s = 1) => { const R = new T.Group(); g.add(R); box(R, 1.0, 0.24, 0.02, clay("#1f7a4a"), 0, 0, 0);
    for (let i = 0; i < 8; i++) box(R, 0.1, 0.13, 0.025, clay("#111317"), -0.42 + i * 0.12, 0.02, 0.012); box(R, 0.95, 0.03, 0.022, metal("#d9b44a"), 0, -0.11, 0);
    R.position.set(X, Y, Z); R.scale.setScalar(s); return R; };
  const rack = (g, X, Z) => { const R = new T.Group(); g.add(R); rbox(R, 0.55, 1.6, 0.5, 0.02, clay("#15181e"), 0, 0.8, 0); R.leds = [];
    for (let i = 0; i < 9; i++) { box(R, 0.5, 0.12, 0.01, clay("#22262e"), 0, 0.15 + i * 0.16, 0.255); R.leds.push(box(R, 0.04, 0.03, 0.012, glow(i % 3 ? "#3ddc84" : "#4fc3f7", 2), 0.18, 0.15 + i * 0.16, 0.262)); }
    R.position.set(X, 0, Z); return R; };
  const tag = (g, s, w, bg, fg) => sign(g, s, { w, h: 0.28, size: 0.5, color: fg || NAVY, bg: bg || AC, weight: 900 });
  const tags = (t, list) => list.forEach(([o, y, t0]) => { o.position.set(0, TOP + y, 0.6); pop(o, t, t0); });
  const price = (x, w, h, v, up) => { x.fillStyle = "#0a0d14"; x.fillRect(0, 0, w, h); txt(x, "LAPTOP PRICE", w / 2, h * 0.2, w * 0.07, "#cfd6e4");
    txt(x, "₹" + Math.round(v).toLocaleString("en-IN"), w / 2, h * 0.5, w * 0.14, up ? RED : "#fff", "center", 900); if (up) txt(x, "▲ " + up, w / 2, h * 0.8, w * 0.08, RED, "center", 900); };
  return {
    b1: { build(g) { const R = base(g); R.l = laptop(g, 0, 0.1); R.s = tag(g, "WHY SO COSTLY?", 1.4, RED, "#fff"); return R; },
      update(R, t, k, d) { R.dust.set(t); const s = prog(t, 0, 0.45, ease.drop); R.l.position.y = TOP + (1 - s) * 1.3; R.l.rotation.y = (1 - s) * 3;
        const v = 40000 + 9000 * prog(t, 0.5, d); R.l.scr.paint((x, w, h) => price(x, w, h, v, t > 0.6 ? "rising" : ""));
        R.s.position.set(0, TOP + 1.18, 0.7); pop(R.s, t, at("കൂടുന്നത്", 1.2) - 0.2); C(t, Math.min(d, 2.4), 8.6, 5.4, 1.45); } },
    b2: { build(g) { const R = base(g); R.l = laptop(g, 0, 0.0); R.s = tag(g, "LAPTOPS +13.5%", 1.4, RED, "#fff"); R.s2 = tag(g, "BUDGET +20%", 1.2); R.src = sign(g, "Techarc · 2025 → 2026", { w: 1.5, h: 0.2, color: "#e8e8e8", weight: 600 }); return R; },
      update(R, t, k, d) { R.dust.set(t); const p = prog(t, 0.3, d * 0.6); R.l.scr.paint((x, w, h) => price(x, w, h, 40000 * (1 + 0.135 * p), "+" + (13.5 * p).toFixed(1) + "%"));
        tags(t, [[R.s, 1.75, at("13", 1.5) - 0.3], [R.s2, 1.47, at("20", 3.5) - 0.3]]); R.src.position.set(0, TOP + 1.25, 0.6); pop(R.src, t, 0.5); C(t, d, 6.4, 6.0); } },
    b3: { build(g) { const R = base(g); R.r = [0, 1, 2].map(i => ram(g, 0, TOP + 0.5 + i * 0.32, 0.2, 0.9)); R.s = tag(g, "MEMORY SHORTAGE", 1.5, RED, "#fff"); return R; },
      update(R, t, k, d) { R.dust.set(t); R.r.forEach((r, i) => { r.rotation.y = Math.sin(t + i) * 0.3; r.position.y = TOP + 0.45 + i * 0.32 + Math.sin(t * 1.5 + i) * 0.04; r.visible = !(i === 2 && t > at("memory", 1.2)) && !(i === 0 && t > at("memory", 1.2) + 0.5); });
        tags(t, [[R.s, 1.6, at("memory", 1.2) - 0.2]]); C(t, d, 6.6, 6.2, 1.6); } },
    b4: { build(g) { const R = base(g); R.k = [-1.0, -0.4, 0.2, 0.8].map(x => rack(g, x + 0.1, -1.2)); R.r = [0, 1, 2, 3].map(() => ram(g, 0, 0, 0, 0.3)); R.s = tag(g, "AI DATA CENTRES", 1.5); R.s2 = tag(g, "SERVERS FIRST", 1.35, "#ffd3ad"); return R; },
      update(R, t, k, d) { R.dust.set(t); R.k.forEach((r, j) => r.leds.forEach((l, i) => l.visible = (Math.floor(t * 6 + i * 1.7 + j) % 3) !== 0));
        R.r.forEach((r, i) => { const f = (t * 0.5 + i / 4) % 1; r.position.set(lerp(1.4, -0.2, f), TOP + 0.3 + Math.sin(f * 3.14) * 0.6, lerp(0.6, -1.0, f)); r.rotation.z = f * 3; });
        tags(t, [[R.s, 2.05, 0.2], [R.s2, 1.77, at("server", 1.6) - 0.2]]); C(t, d, 7.2, 6.8, 1.6); } },
    b5: { build(g) { const R = base(g); R.l = laptop(g, 0, 0.1); R.s = tag(g, "CHECK RAM + SSD", 1.45); R.s2 = tag(g, "LOW SPECS = SLOW", 1.5, RED, "#fff"); return R; },
      update(R, t, k, d) { R.dust.set(t); const T0 = at("Specs", 2.6);
        R.l.scr.paint((x, w, h) => { x.fillStyle = "#0a0d14"; x.fillRect(0, 0, w, h); txt(x, "SPECS", w / 2, h * 0.15, w * 0.07, "#cfd6e4");
          [["RAM", t > T0 ? "16 GB ✓" : "4 GB ✗"], ["SSD", t > T0 ? "512 GB ✓" : "64 GB ✗"]].forEach(([a, b], i) => { txt(x, a, w * 0.2, h * (0.42 + i * 0.25), w * 0.08, "#fff", "left"); txt(x, b, w * 0.8, h * (0.42 + i * 0.25), w * 0.08, t > T0 ? "#3ddc84" : RED, "right", 900); }); });
        tags(t, [[R.s2, 1.75, 0.5], [R.s, 1.47, T0 - 0.2]]); C(t, d, 6.2, 5.8); } },
    b6: { build(g) { const R = base(g); R.l = laptop(g, 0, 0.1); R.s = tag(g, "2027: STILL HIGH", 1.5, RED, "#fff"); R.src = sign(g, "Techarc forecast", { w: 1.2, h: 0.18, color: "#e8e8e8", weight: 600 }); return R; },
      update(R, t, k, d) { R.dust.set(t); R.l.scr.paint((x, w, h) => { x.fillStyle = "#0a0d14"; x.fillRect(0, 0, w, h); x.strokeStyle = RED; x.lineWidth = w * 0.02; x.beginPath();
          const n = Math.max(2, Math.floor(prog(t, 0.2, d) * 20)); for (let i = 0; i < n; i++) { const X = w * (0.1 + 0.8 * i / 19), Y = h * (0.8 - 0.55 * Math.pow(i / 19, 0.6)); i ? x.lineTo(X, Y) : x.moveTo(X, Y); } x.stroke();
          txt(x, "2025", w * 0.12, h * 0.92, w * 0.05, "#8a93a6"); txt(x, "2027", w * 0.88, h * 0.92, w * 0.05, "#8a93a6"); });
        tags(t, [[R.s, 1.75, at("കുറയില്ല", 1.6) - 0.3]]); R.src.position.set(0, TOP + 1.5, 0.6); pop(R.src, t, at("കുറയില്ല", 1.6)); C(t, d, 6.2, 5.8); } },
    b7: { build(g) { const R = base(g); R.l = laptop(g, 0, 0.1); R.l.scr.paint((x, w, h) => { x.fillStyle = "#0a0d14"; x.fillRect(0, 0, w, h); txt(x, "📲 Share", w / 2, h * 0.4, w * 0.12, AC, "center", 900); txt(x, "403 UNLOCKED", w / 2, h * 0.65, w * 0.08, "#fff", "center", 900); });
        R.ck = sign(g, "✓", { w: 0.45, h: 0.45, size: 0.8, color: "#fff", bg: "#2ecc71", weight: 900 }); return R; },
      update(R, t, k, d) { R.dust.set(t); R.ck.position.set(0, TOP + 1.65, 0.6); pop(R.ck, t, 0.3); C(t, d, 6.0, 6.6); } },
  };
};
