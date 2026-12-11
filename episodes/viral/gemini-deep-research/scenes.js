export default (kit) => {
  const { room, cam, drift, prog, ease, lerp, clay, rbox, panel, spill, motes } = kit;
  const AC = "#4C8DF6";
  const phone = (g) => { const ph = new kit.THREE.Group(); g.add(ph); rbox(ph, 1.2, 2.3, 0.1, 0.15, clay("#16131a"), 0, 0, -0.04);
    ph.scr = panel(ph, 1.08, 2.16, (x, w, h) => { x.fillStyle = "#0d0f16"; x.fillRect(0, 0, w, h); }, { power: 1.05 }); ph.scr.position.z = 0.03; return ph; };
  const base = (g) => {
    if (kit.bloom) kit.bloom.strength = 0.3;
    const r = room(g, "night", { keyPower: 60, fillPower: 1.0, wallZ: -3.2, wallColor: "#0a1530", floorColor: "#07080d" });
    const s = spill(g, 5, 4, "#2a5bd0", 0.5); s.position.set(0, 2, r.wall.position.z + 0.05);
    const ph = phone(g); ph.position.set(0, 2.3, 0); return { ph, dust: motes(g, { box: [4, 3, 2], n: 20 }) };
  };
  const C = (t, d, a = 7.4, b = 6.9) => { const dr = drift(t, 0.01); cam(dr.x, 2.35 + dr.y, lerp(a, b, prog(t, 0, d, ease.out)), 0, 2.3, 0, 32); };
  const check = (g) => panel(g, 0.5, 0.5, (x, w, h) => { x.fillStyle = "#2ecc71"; x.beginPath(); x.arc(w / 2, h / 2, w * 0.48, 0, 7); x.fill(); x.strokeStyle = "#fff"; x.lineWidth = w * 0.1; x.beginPath(); x.moveTo(w * 0.28, h * 0.52); x.lineTo(w * 0.44, h * 0.68); x.lineTo(w * 0.74, h * 0.34); x.stroke(); }, { power: 1.1 });
  const txt = (x, s, X, Y, px, c = "#fff", al = "left", wt = 700) => { x.fillStyle = c; x.font = `${wt} ${px}px Inter`; x.textAlign = al; x.textBaseline = "middle"; x.fillText(s, X, Y); };
  const bar = (x, X, Y, W, H, c) => { x.fillStyle = c; x.beginPath(); x.roundRect(X, Y, W, H, H / 2); x.fill(); };
  const at = (w, f) => { try { return kit.at(w); } catch (e) { return f; } };
  const bg = (x, w, h) => { x.fillStyle = "#0d0f16"; x.fillRect(0, 0, w, h); };
  const head = (x, w, h) => { txt(x, "✦ Gemini", w * 0.07, h * 0.06, w * 0.07, "#fff", "left", 800); };
  const chip = (x, w, h, y, on, sc = 1) => { x.save(); x.translate(w * 0.36, y); x.scale(sc, sc); bar(x, -w * 0.28, -h * 0.03, w * 0.56, h * 0.06, on ? AC : "#2a3040"); txt(x, "🔍 Deep Research", 0, 0, w * 0.052, "#fff", "center", 800); x.restore(); };
  const PLAN = ["1. Kerala tourism data", "2. Visitor trends", "3. Compare sources", "4. Write report"];
  const plan = (x, w, h, k, press) => { head(x, w, h); txt(x, "Research plan", w * 0.07, h * 0.14, w * 0.065, AC, "left", 900);
    PLAN.forEach((s, i) => { if (k > i / PLAN.length) { bar(x, w * 0.07, h * (0.2 + i * 0.075), w * 0.86, h * 0.06, "#1d2230"); txt(x, s, w * 0.11, h * (0.23 + i * 0.075), w * 0.048, "#fff", "left", 700); } });
    const sc = press ? 0.9 : 1; x.save(); x.translate(w / 2, h * 0.56); x.scale(sc, sc); bar(x, -w * 0.3, -h * 0.035, w * 0.6, h * 0.07, k > 0.95 ? AC : "#2a3040"); txt(x, "Start research", 0, 0, w * 0.055, "#fff", "center", 900); x.restore(); };
  const REP = ["Kerala Tourism Report", "Summary", "", "", "Key findings", "", ""];
  const report = (x, w, h, k) => { head(x, w, h); x.fillStyle = "#f4f6fb"; x.beginPath(); x.roundRect(w * 0.06, h * 0.12, w * 0.88, h * 0.66, h * 0.02); x.fill();
    const n = Math.floor(k * REP.length + 0.001); REP.slice(0, n).forEach((s, i) => { const y = h * (0.17 + i * 0.075);
      if (s) txt(x, s, w * 0.11, y, w * (i ? 0.05 : 0.06), i === 0 ? AC : "#222", "left", 900); else { x.fillStyle = "#c9cfdc"; x.fillRect(w * 0.11, y - h * 0.008, w * (0.55 + 0.2 * (i % 2)), h * 0.016); } });
    if (n >= REP.length) { bar(x, w * 0.11, h * 0.7, w * 0.4, h * 0.05, "#dbe6ff"); txt(x, "📎 32 sources", w * 0.31, h * 0.725, w * 0.042, AC, "center", 800); } };
  const reading = (x, w, h, k) => { head(x, w, h); const n = Math.floor(lerp(1, 32, k)); txt(x, "Researching...", w * 0.5, h * 0.2, w * 0.07, "#fff", "center", 800);
    txt(x, `${n} websites`, w * 0.5, h * 0.3, w * 0.11, AC, "center", 900);
    for (let i = 0; i < 6; i++) { const on = k > i / 6; bar(x, w * 0.12, h * (0.4 + i * 0.06), w * 0.76, h * 0.04, on ? "#1f3a6e" : "#1d2230"); txt(x, on ? "✓ web page " + (i + 1) : "", w * 0.17, h * (0.42 + i * 0.06), w * 0.04, "#cfe0ff", "left", 700); } };
  const notif = (x, w, h, k) => { report(x, w, h, 1); x.fillStyle = "rgba(10,12,18,.55)"; x.fillRect(0, 0, w, h); const y = lerp(-h * 0.12, h * 0.05, ease.back ? ease.back(Math.min(1, k)) : Math.min(1, k));
    x.fillStyle = "#232a3a"; x.beginPath(); x.roundRect(w * 0.05, y, w * 0.9, h * 0.1, h * 0.02); x.fill(); txt(x, "✦ Gemini", w * 0.1, y + h * 0.03, w * 0.042, AC, "left", 800); txt(x, "Your report is ready", w * 0.1, y + h * 0.068, w * 0.052, "#fff", "left", 800); };
  const warn = (x, w, h) => { report(x, w, h, 1); x.fillStyle = "rgba(10,12,18,.82)"; x.fillRect(0, 0, w, h);
    bar(x, w * 0.08, h * 0.16, w * 0.84, h * 0.07, "#ffb703"); txt(x, "Free: few times / month", w * 0.5, h * 0.195, w * 0.052, "#1a1200", "center", 800);
    bar(x, w * 0.08, h * 0.27, w * 0.84, h * 0.07, "#2ecc71"); txt(x, "✔ Check the sources", w * 0.5, h * 0.305, w * 0.052, "#fff", "center", 800); };
  const hook = (x, w, h, k) => { head(x, w, h); const f = Math.min(1, k); x.save(); x.translate(w / 2, h * 0.32); x.scale(1, Math.abs(Math.cos(f * Math.PI)) + 0.001);
    const back = f > 0.5; bar(x, -w * 0.4, -h * 0.09, w * 0.8, h * 0.18, back ? AC : "#2a3040"); txt(x, back ? "📑 REPORT READY" : "One question...", 0, 0, w * 0.07, "#fff", "center", 900); x.restore();
    bar(x, w * 0.05, h * 0.86, w * 0.9, h * 0.09, "#1d2230"); txt(x, "Ask Gemini", w * 0.1, h * 0.885, w * 0.042, "#9aa3b5", "left", 600); };
  const P = (R, f) => R.ph.scr.paint((x, w, h) => { bg(x, w, h); f(x, w, h); });
  return {
    b1: { build: base, update(R, t, k, d) { R.dust.set(t); P(R, (x, w, h) => hook(x, w, h, prog(t, at("report", 1.0) - 0.4, at("report", 1.0) + 0.2)));
      const s = prog(t, 0, 0.45, ease.out); R.ph.position.y = lerp(3.4, 2.3, s); R.ph.rotation.y = (1 - prog(t, 0, 0.9, ease.out)) * 6.28; const dr = drift(t, 0.02); cam(dr.x, 2.35 + dr.y, lerp(10.5, 6.4, prog(t, 0, 1.4, ease.out)), 0, 2.3, 0, 32); } },
    b2: { build: base, update(R, t, k, d) { R.dust.set(t); P(R, (x, w, h) => { head(x, w, h); const T = at("Deep", 1.5); const on = t > T - 0.15;
      bar(x, w * 0.05, h * 0.3, w * 0.9, h * 0.2, "#1d2230"); txt(x, "Ask Gemini", w * 0.1, h * 0.35, w * 0.055, "#9aa3b5", "left", 700);
      chip(x, w, h, h * 0.44, on, on ? 1 + 0.15 * Math.max(0, 1 - (t - T) * 3) : 1); }); C(t, d, 6.8, 6.2); } },
    b3: { build: base, update(R, t, k, d) { R.dust.set(t); P(R, (x, w, h) => plan(x, w, h, prog(t, 0.2, d - 0.5), false)); C(t, d, 6.6, 6.0); } },
    b4: { build: base, update(R, t, k, d) { R.dust.set(t); const T = at("report", d * 0.7); P(R, (x, w, h) => t < 0.5 ? plan(x, w, h, 1, true) : t < T - 0.2 ? reading(x, w, h, prog(t, 0.5, T - 0.2)) : report(x, w, h, prog(t, T - 0.2, d - 0.2))); C(t, d, 6.6, 6.1); } },
    b5: { build: base, update(R, t, k, d) { R.dust.set(t); const T = at("notification", 1.2); P(R, (x, w, h) => t < T - 0.3 ? report(x, w, h, 1) : notif(x, w, h, prog(t, T - 0.3, T + 0.3))); C(t, d, 6.5, 6.0); } },
    b6: { build: base, update(R, t, k, d) { R.dust.set(t); P(R, warn); R.ph.rotation.z = Math.sin(t * 2) * 0.02; C(t, d, 6.6, 6.1); } },
    b7: { build(g) { const R = base(g); R.ck = check(g); return R; }, update(R, t, k, d) { R.dust.set(t); P(R, (x, w, h) => report(x, w, h, 1)); R.ck.position.set(0.6, 3.3, 0.4); R.ck.scale.setScalar(Math.max(0.001, prog(t, 0.2, 0.6, ease.back))); C(t, d, 7.0, 7.8); } },
  };
};
