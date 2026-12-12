export default (kit) => {
  const { room, cam, drift, prog, ease, lerp, clay, rbox, panel, spill, motes } = kit;
  const AC = "#2EC4B6", WALL = "#06221f", SP = "#1a9c90";
  const phone = (g) => { const ph = new kit.THREE.Group(); g.add(ph); rbox(ph, 1.2, 2.3, 0.1, 0.15, clay("#16131a"), 0, 0, -0.04);
    ph.scr = panel(ph, 1.08, 2.16, (x, w, h) => { x.fillStyle = "#0d0f16"; x.fillRect(0, 0, w, h); }, { power: 1.05 }); ph.scr.position.z = 0.03; return ph; };
  const base = (g) => { if (kit.bloom) kit.bloom.strength = 0.3;
    const r = room(g, "night", { keyPower: 60, fillPower: 1.0, wallZ: -3.2, wallColor: WALL, floorColor: "#07080d" });
    const s = spill(g, 5, 4, SP, 0.5); s.position.set(0, 2, r.wall.position.z + 0.05);
    const ph = phone(g); ph.position.set(0, 2.3, 0); return { ph, dust: motes(g, { box: [4, 3, 2], n: 20 }) }; };
  const C = (t, d, a = 7.0, b = 6.4) => { const dr = drift(t, 0.01); cam(dr.x, 2.35 + dr.y, lerp(a, b, prog(t, 0, d, ease.out)), 0, 2.3, 0, 32); };
  const txt = (x, s, X, Y, px, c = "#fff", al = "left", wt = 700) => { x.fillStyle = c; x.font = `${wt} ${px}px Inter`; x.textAlign = al; x.textBaseline = "middle"; x.fillText(s, X, Y); };
  const bar = (x, X, Y, W, H, c) => { x.fillStyle = c; x.beginPath(); x.roundRect(X, Y, W, H, Math.min(H, W) / 2); x.fill(); };
  const at = (w, f) => { try { return kit.at(w); } catch (e) { return f; } };
  const bg = (x, w, h) => { x.fillStyle = "#0d0f16"; x.fillRect(0, 0, w, h); txt(x, "9:41", w * 0.08, h * 0.025, w * 0.045, "#fff", "left", 700); };
  const head = (x, w, h, s) => txt(x, s, w * 0.07, h * 0.08, w * 0.075, "#fff", "left", 800);
  const row = (x, w, h, i, s, o = {}) => { const Y = h * (0.15 + i * 0.085); bar(x, w * 0.05, Y, w * 0.9, h * 0.07, o.hi ? AC : "#1a1f2b");
    if (o.icon) txt(x, o.icon, w * 0.12, Y + h * 0.035, w * 0.06, "#fff", "center", 800);
    txt(x, s, w * (o.icon ? 0.2 : 0.1), Y + h * 0.035, w * 0.05, o.hi ? "#0b0f14" : "#fff", "left", 800);
    if (o.sw != null) { const on = o.sw > 0.5; bar(x, w * 0.75, Y + h * 0.018, w * 0.14, h * 0.034, on ? (o.hi ? "#0b0f14" : AC) : "#3a4150"); x.fillStyle = "#fff"; x.beginPath(); x.arc(w * (0.775 + 0.09 * o.sw), Y + h * 0.035, h * 0.014, 0, 7); x.fill(); }
    if (o.sub) txt(x, o.sub, w * 0.88, Y + h * 0.035, w * 0.04, o.hi ? "#0b0f14" : "#8a93a6", "right", 700); };
  const dim = (x, w, h, a = 0.8) => { x.fillStyle = `rgba(10,12,18,${a})`; x.fillRect(0, 0, w, h); };
  const card = (x, w, h, Y, H, c) => { x.fillStyle = c || "#1d2333"; x.beginPath(); x.roundRect(w * 0.07, h * Y, w * 0.86, h * H, w * 0.04); x.fill(); };
  const wrap = (x, s, X, Y, mw, px, c, lh = 1.3) => { x.font = `700 ${px}px Inter`; let line = "", y = Y; for (const word of s.split(" ")) { const tst = line ? line + " " + word : word; if (x.measureText(tst).width > mw && line) { txt(x, line, X, y, px, c); line = word; y += px * lh; } else line = tst; } txt(x, line, X, y, px, c); return y; };
  const check = (x, w, h, k, Y = 0.5) => { if (k <= 0) return; x.save(); x.translate(w / 2, h * Y); x.scale(k, k); x.fillStyle = "#2ecc71"; x.beginPath(); x.arc(0, 0, w * 0.16, 0, 7); x.fill(); x.strokeStyle = "#fff"; x.lineWidth = w * 0.03; x.beginPath(); x.moveTo(-w * 0.07, 0); x.lineTo(-w * 0.02, w * 0.05); x.lineTo(w * 0.07, -w * 0.05); x.stroke(); x.restore(); };
  const P = (R, f) => R.ph.scr.paint((x, w, h) => { bg(x, w, h); f(x, w, h); });
  const intro = (R, t) => { const s = prog(t, 0, 0.45, ease.out); R.ph.position.y = lerp(3.4, 2.3, s); R.ph.rotation.y = (1 - prog(t, 0, 0.9, ease.out)) * 6.28; const dr = drift(t, 0.02); cam(dr.x, 2.35 + dr.y, lerp(10.5, 6.4, prog(t, 0, 1.4, ease.out)), 0, 2.3, 0, 32); };
  const B = {
 b1: (x, w, h, t) => { const T = at("call", 1.1); const on = t > T - 0.15; txt(x, on ? "📶 Wi-Fi Call" : "✕ No signal", w / 2, h * 0.08, w * 0.06, on ? AC : "#ff5a5f", "center", 800);
   txt(x, "Amma ❤️", w / 2, h * 0.25, w * 0.1, "#fff", "center", 900); txt(x, on ? "Calling over Wi-Fi..." : "No network", w / 2, h * 0.32, w * 0.05, "#8a93a6", "center", 700);
   txt(x, on ? "📶" : "📵", w / 2, h * 0.47, w * 0.22, "#fff", "center", 800); x.fillStyle = on ? "#2ecc71" : "#ff5a5f"; x.beginPath(); x.arc(w / 2, h * 0.7, w * 0.1, 0, 7); x.fill(); txt(x, "📞", w / 2, h * 0.7, w * 0.08, "#fff", "center", 800); },
 b2: (x, w, h, t) => { head(x, w, h, "Home"); card(x, w, h, 0.15, 0.12); txt(x, "Mobile signal", w * 0.11, h * 0.21, w * 0.055, "#fff"); [0, 1, 2, 3].forEach(i => bar(x, w * (0.68 + i * 0.05), h * (0.24 - i * 0.02), w * 0.035, h * (0.02 + i * 0.02), i === 0 ? "#ff5a5f" : "#3a4150"));
   card(x, w, h, 0.3, 0.12, t > at("മതി", 1.6) - 0.2 ? AC : "#1d2333"); txt(x, "Wi-Fi  ✓ Connected", w * 0.11, h * 0.36, w * 0.055, t > at("മതി", 1.6) - 0.2 ? "#0b0f14" : "#fff", "left", 800); },
 b3: (x, w, h, t) => { head(x, w, h, "Settings"); const T = at("Mobile network", 1.6); ["Wi-Fi", "Bluetooth", "SIM & Mobile network", "Display", "Battery"].forEach((s, i) => row(x, w, h, i, s, { icon: ["📶", "🔵", "📱", "🌙", "🔋"][i], hi: i === 2 && t > T - 0.2 })); },
 b4: (x, w, h, t) => { head(x, w, h, "SIM 1"); const T = at("Wi-Fi Calling", 0.6); row(x, w, h, 0, "Mobile data", { sw: 1 }); row(x, w, h, 1, "VoLTE calls", { sw: 1 }); row(x, w, h, 2, "Wi-Fi Calling", { sw: prog(t, T + 0.2, T + 0.6, ease.out), hi: t > T - 0.1 }); row(x, w, h, 3, "Preferred network", { sub: "5G" });
   check(x, w, h, prog(t, T + 0.7, T + 1.1, ease.back), 0.6); },
 b5: (x, w, h, t) => { txt(x, "📶 Wi-Fi Call", w / 2, h * 0.08, w * 0.06, AC, "center", 800); txt(x, "Amma ❤️", w / 2, h * 0.25, w * 0.1, "#fff", "center", 900);
   const s = Math.floor(t + 4); txt(x, `00:${String(s).padStart(2, "0")}`, w / 2, h * 0.32, w * 0.06, "#cfd6e4", "center", 800); [0, 1, 2].forEach(i => { x.strokeStyle = AC; x.globalAlpha = 1 - ((t * 0.8 + i / 3) % 1); x.lineWidth = w * 0.015; x.beginPath(); x.arc(w / 2, h * 0.5, w * (0.1 + ((t * 0.8 + i / 3) % 1) * 0.25), 0, 7); x.stroke(); }); x.globalAlpha = 1;
   txt(x, "📶", w / 2, h * 0.5, w * 0.14, "#fff", "center", 800); x.fillStyle = "#ff5a5f"; x.beginPath(); x.arc(w / 2, h * 0.72, w * 0.1, 0, 7); x.fill(); txt(x, "📞", w / 2, h * 0.72, w * 0.08, "#fff", "center", 800); },
 b6: (x, w, h, t) => { head(x, w, h, "Note ⚠️"); card(x, w, h, 0.15, 0.12); txt(x, "💰 Same as a normal call", w * 0.11, h * 0.21, w * 0.05, "#fff", "left", 800);
   if (t > at("support", 2.5) - 0.4) { card(x, w, h, 0.3, 0.12, "#ffb020"); txt(x, "Phone + operator support", w * 0.11, h * 0.36, w * 0.05, "#0b0f14", "left", 900); } },
 b7: (x, w, h, t) => { head(x, w, h, "Share 📶"); check(x, w, h, prog(t, 0.2, 0.6, ease.back), 0.35); txt(x, "403 UNLOCKED", w / 2, h * 0.55, w * 0.085, AC, "center", 900); txt(x, "Follow for daily phone tips", w / 2, h * 0.61, w * 0.05, "#cfd6e4", "center", 700); }
};
  const out = {}; for (const k in B) out[k] = { build: base, update(R, t, kk, d) { R.dust.set(t); P(R, (x, w, h) => B[k](x, w, h, t, d)); if (k === "b1") intro(R, t); else C(t, d); } };
  return out;
};
