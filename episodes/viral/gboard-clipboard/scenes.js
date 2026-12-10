export default (kit) => {
  const { room, cam, drift, prog, ease, lerp, clay, rbox, panel, spill, motes } = kit;
  const AC = "#22B8CF";
  const phone = (g) => { const ph = new kit.THREE.Group(); g.add(ph); rbox(ph, 1.2, 2.3, 0.1, 0.15, clay("#16131a"), 0, 0, -0.04);
    ph.scr = panel(ph, 1.08, 2.16, (x, w, h) => { x.fillStyle = "#0d0f16"; x.fillRect(0, 0, w, h); }, { power: 1.05 }); ph.scr.position.z = 0.03; return ph; };
  const base = (g) => {
    if (kit.bloom) kit.bloom.strength = 0.3;
    const r = room(g, "night", { keyPower: 60, fillPower: 1.0, wallZ: -3.2, wallColor: "#06202a", floorColor: "#07080d" });
    const s = spill(g, 5, 4, "#1b8fa3", 0.5); s.position.set(0, 2, r.wall.position.z + 0.05);
    const ph = phone(g); ph.position.set(0, 2.3, 0); return { ph, dust: motes(g, { box: [4, 3, 2], n: 20 }) };
  };
  const C = (t, d, a = 7.4, b = 6.9) => { const dr = drift(t, 0.01); cam(dr.x, 2.35 + dr.y, lerp(a, b, prog(t, 0, d, ease.out)), 0, 2.3, 0, 32); };
  const check = (g) => panel(g, 0.5, 0.5, (x, w, h) => { x.fillStyle = "#2ecc71"; x.beginPath(); x.arc(w / 2, h / 2, w * 0.48, 0, 7); x.fill(); x.strokeStyle = "#fff"; x.lineWidth = w * 0.1; x.beginPath(); x.moveTo(w * 0.28, h * 0.52); x.lineTo(w * 0.44, h * 0.68); x.lineTo(w * 0.74, h * 0.34); x.stroke(); }, { power: 1.1 });
  const txt = (x, s, X, Y, px, c = "#fff", al = "left", wt = 700) => { x.fillStyle = c; x.font = `${wt} ${px}px Inter`; x.textAlign = al; x.textBaseline = "middle"; x.fillText(s, X, Y); };
  const bar = (x, X, Y, W, H, c) => { x.fillStyle = c; x.beginPath(); x.roundRect(X, Y, W, H, H / 2); x.fill(); };
  const at = (w, f) => { try { return kit.at(w); } catch (e) { return f; } };
  const bg = (x, w, h) => { x.fillStyle = "#0d0f16"; x.fillRect(0, 0, w, h); };
  const TILES = ["OTP 482913", "Flat 4B, MG Road", "meet.google.com/abc", "IFSC SBIN0001234"];
  const top = (x, w, h, s) => { txt(x, "Messages", w * 0.07, h * 0.06, w * 0.065, "#fff", "left", 800); bar(x, w * 0.06, h * 0.18, w * 0.88, h * 0.06, "#1d2230"); txt(x, s || "Type a message", w * 0.1, h * 0.21, w * 0.045, s ? "#fff" : "#7a8294", "left", 600); };
  const toolbar = (x, w, h, hi) => { x.fillStyle = "#171b24"; x.fillRect(0, h * 0.28, w, h * 0.07); ["😊", "GIF", "⚙", "📋", "🎤"].forEach((s, i) => { const X = w * (0.12 + i * 0.19);
    if (i === 3 && hi) { x.fillStyle = AC; x.beginPath(); x.arc(X, h * 0.315, w * 0.065, 0, 7); x.fill(); } txt(x, s, X, h * 0.315, w * 0.055, "#cfd6e4", "center", 800); }); };
  const keys = (x, w, h) => { x.fillStyle = "#11141b"; x.fillRect(0, h * 0.35, w, h * 0.45); ["qwertyuiop", "asdfghjkl", "zxcvbnm"].forEach((r, j) => { const n = r.length, kw = w * 0.088;
    [...r].forEach((c, i) => { const X = w / 2 + (i - (n - 1) / 2) * kw * 1.08; bar(x, X - kw / 2, h * (0.38 + j * 0.1), kw, h * 0.08, "#262b36"); txt(x, c, X, h * (0.42 + j * 0.1), w * 0.045, "#fff", "center", 700); }); }); };
  const clip = (x, w, h, n, pin, del) => { x.fillStyle = "#11141b"; x.fillRect(0, h * 0.35, w, h * 0.45); txt(x, "Clipboard", w * 0.07, h * 0.39, w * 0.05, AC, "left", 800);
    TILES.slice(0, n).forEach((s, i) => { if (del && i === 3) return; const X = w * (0.05 + (i % 2) * 0.46), Y = h * (0.43 + Math.floor(i / 2) * 0.15); x.fillStyle = "#262b36"; x.beginPath(); x.roundRect(X, Y, w * 0.44, h * 0.13, h * 0.015); x.fill();
      txt(x, s.length > 14 ? s.slice(0, 13) + "…" : s, X + w * 0.03, Y + h * 0.065, w * 0.04, "#fff", "left", 700); if (pin && i === 1) txt(x, "📌", X + w * 0.4, Y + h * 0.025, w * 0.045, "#fff", "center", 800); }); };
  const scene = (x, w, h, o) => { top(x, w, h, o.msg); toolbar(x, w, h, o.hi); if (o.clip) clip(x, w, h, o.n ?? 4, o.pin, o.del); else keys(x, w, h); if (o.over) o.over(x, w, h); };
  const P = (R, f) => R.ph.scr.paint((x, w, h) => { bg(x, w, h); f(x, w, h); });
  return {
    b1: { build: base, update(R, t, k, d) { R.dust.set(t); const g = prog(t, at("പോയോ", 0.8) - 0.5, at("പോയോ", 0.8) + 0.1);
      P(R, (x, w, h) => scene(x, w, h, { over: (x, w, h) => { x.globalAlpha = 1 - g; bar(x, w * 0.2, h * 0.09, w * 0.6, h * 0.07, AC); txt(x, "Copied ✓  OTP 482913", w / 2, h * 0.125, w * 0.045, "#fff", "center", 800); x.globalAlpha = 1; if (g > 0.9) txt(x, "❓", w / 2, h * 0.125, w * 0.12, "#fff", "center", 800); } }));
      const s = prog(t, 0, 0.45, ease.out); R.ph.position.y = lerp(3.4, 2.3, s); R.ph.rotation.y = (1 - prog(t, 0, 0.9, ease.out)) * 6.28; const dr = drift(t, 0.02); cam(dr.x, 2.35 + dr.y, lerp(10.5, 6.4, prog(t, 0, 1.4, ease.out)), 0, 2.3, 0, 32); } },
    b2: { build: base, update(R, t, k, d) { R.dust.set(t); P(R, (x, w, h) => scene(x, w, h, { hi: t > at("clipboard", 1.4) - 0.15 })); C(t, d, 6.8, 6.2); } },
    b3: { build: base, update(R, t, k, d) { R.dust.set(t); P(R, (x, w, h) => scene(x, w, h, { hi: true, clip: true, n: 1 + Math.floor(prog(t, 0.1, d - 0.4) * 3.99) })); C(t, d, 6.6, 6.0); } },
    b4: { build: base, update(R, t, k, d) { R.dust.set(t); P(R, (x, w, h) => scene(x, w, h, { hi: true, clip: true, pin: t > at("Pin", 1.2) - 0.1 })); C(t, d, 6.6, 6.1); } },
    b5: { build: base, update(R, t, k, d) { R.dust.set(t); const f = prog(t, 0.3, d - 0.3); P(R, (x, w, h) => { scene(x, w, h, { hi: true, clip: true, pin: true });
      x.fillStyle = "rgba(10,12,18,.75)"; x.fillRect(0, 0, w, h); x.strokeStyle = "#ffb703"; x.lineWidth = w * 0.02; x.beginPath(); x.arc(w / 2, h * 0.42, w * 0.15, -Math.PI / 2, -Math.PI / 2 + f * 6.283); x.stroke();
      txt(x, "1 HOUR", w / 2, h * 0.42, w * 0.06, "#fff", "center", 900); txt(x, "📌 pinned stays", w / 2, h * 0.58, w * 0.05, AC, "center", 800); }); C(t, d, 6.5, 6.0); } },
    b6: { build: base, update(R, t, k, d) { R.dust.set(t); const g = t > at("delete", 1.5); P(R, (x, w, h) => { scene(x, w, h, { hi: true, clip: true, pin: true, del: g });
      if (!g) { const X = w * 0.51, Y = h * 0.58; x.strokeStyle = "#ff6b6b"; x.lineWidth = w * 0.012; x.strokeRect(X, Y, w * 0.44, h * 0.13); txt(x, "🔑 password", X + w * 0.22, Y - h * 0.02, w * 0.04, "#ff6b6b", "center", 800); }
      else txt(x, "🗑 Deleted", w * 0.73, h * 0.64, w * 0.05, "#ff6b6b", "center", 800); }); R.ph.rotation.z = Math.sin(t * 2) * 0.02; C(t, d, 6.6, 6.1); } },
    b7: { build(g) { const R = base(g); R.ck = check(g); return R; }, update(R, t, k, d) { R.dust.set(t); P(R, (x, w, h) => scene(x, w, h, { hi: true, clip: true, pin: true })); R.ck.position.set(0.6, 3.3, 0.4); R.ck.scale.setScalar(Math.max(0.001, prog(t, 0.2, 0.6, ease.back))); C(t, d, 7.0, 7.8); } },
  };
};
