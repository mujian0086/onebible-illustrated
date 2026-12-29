/* 素材共用的画法：四足动物骨架（含接触阴影、卷毛羊簇、驮包驴鞍）、树冠的团、不规则的团。各素材文件通过 BS.assetKit 取用。 */
(function () {
  var U = BS.util, TAU = Math.PI * 2, PI = Math.PI, hash = U.hash, mix = U.mix;
  function ink(g) { return g.style.line.ink; }
  function quad(g, x, y, o) {
    var h = o.h || 0.8, f = o.facing < 0 ? -1 : 1, body = o.color || '#e9e0c8', dark = o.dark || '#5a4636', INK = ink(g), i, sw = o.moving ? Math.sin((o.ph || 0) * 1.6) * 0.16 : 0, graze = o.graze, lg = o.leg || 0.55;
    if (h * g.px < 4 * g.dpr) { g.rect(x - h * 0.5, y + h * 0.4, h, h * 0.5, { fill: body, flat: true }); return; }
    if (BS.kitbash) BS.kitbash.track(o.wool ? 'quad-wool' : (o.pack ? 'quad-pack' : 'quad'), g);
    g.push().translate(x, y).scale(f * h, h); var sb = g.seedBase; g.seedBase = (o.seed || 0) * 53;
    /* 接地阴影 */
    g.ellipse(0.05, 0, 0.54, 0.06, { fill: '#3a2a20', alpha: 0.16, flat: true });
    /* 四足与蹄 */
    for (i = 0; i < 4; i++) {
      var lx = [-0.35, -0.24, 0.24, 0.35][i], k = (i % 2 ? -1 : 1) * sw, lcol = i % 2 ? U.shade(dark, -0.18) : dark;
      g.poly([[lx - 0.045, lg], [lx + 0.045, lg], [lx + k + 0.032, 0.04], [lx + k - 0.032, 0.04]], { fill: lcol, stroke: INK, lw: 'hair', flat: true });
      g.ellipse(lx + k + 0.01, 0.025, 0.045, 0.026, { fill: '#3a302a', flat: true });
    }
    /* 躯干：羊类用蓬松扇贝卷毛轮廓，其它四足用受光分色椭躯 */
    if (o.wool && BS.kitbash) {
      BS.kitbash.foliageCluster(g, 0, lg + 0.22, 0.54, (o.fat || 0.28) * 1.15, body, (o.seed || 1) * 3, { lobes: 14, elev: 0.7, noHighlight: true });
      g.ellipse(-0.04, lg + 0.3, 0.4, (o.fat || 0.28) * 0.58, { fill: U.shade(body, 0.12), alpha: 0.45, flat: true });
    } else {
      g.ellipse(0, lg + 0.2, 0.52, o.fat || 0.28, { fill: body, stroke: INK, lw: 'fine', elev: 0.7, seed: 1 });
      g.ellipse(-0.04, lg + 0.28, 0.42, (o.fat || 0.28) * 0.52, { fill: U.shade(body, 0.1), alpha: 0.35, flat: true });
    }
    if (o.wool && g.px * h > 16 * g.dpr) for (i = 0; i < 7; i++) g.arc(-0.34 + i * 0.11, lg + 0.18 + (i % 2) * 0.1, 0.068, 0.3, 2.6, { stroke: mix(body, '#6b5a40', 0.45), lw: 'hair', flat: true });
    /* 驴子行囊：编织鞍毯 + 藤编驮筐 + 卷毯（对照 R1_01_lineup / R1_02_moriah） */
    if (o.pack) {
      g.poly([[-0.26, lg + 0.44], [0.22, lg + 0.45], [0.24, lg + 0.08], [-0.28, lg + 0.08]], { fill: '#a4492f', stroke: INK, lw: 'hair', elev: 0.4, seed: 11 });
      g.polyline([[-0.24, lg + 0.14], [0.22, lg + 0.14]], { stroke: '#e8d8b0', lw: 0.032, flat: true });
      g.poly([[-0.22, lg + 0.56], [0.16, lg + 0.58], [0.18, lg + 0.18], [-0.2, lg + 0.18]], { fill: '#b8945e', stroke: INK, lw: 'hair', elev: 0.5, seed: 12 });
      g.ellipse(0.02, lg + 0.62, 0.24, 0.09, { fill: '#dfd2b4', stroke: INK, lw: 'hair', elev: 0.45 }, -0.06);
      g.line(-0.08, lg + 0.68, -0.08, lg + 0.16, { stroke: '#5a4026', lw: 0.028, flat: true });
      g.line(0.1, lg + 0.68, 0.1, lg + 0.16, { stroke: '#5a4026', lw: 0.028, flat: true });
    }
    if (o.tail === 'tuft') { g.polyline([[-0.5, lg + 0.3], [-0.62, lg + 0.05], [-0.6, lg - 0.2]], { stroke: dark, lw: 0.03, flat: true }); g.ellipse(-0.6, lg - 0.24, 0.035, 0.07, { fill: o.mane || dark, flat: true }); }
    else g.ellipse(-0.52, lg + 0.26, 0.07, 0.11, { fill: body, stroke: INK, lw: 'hair', seed: 2 });
    var hx = graze ? 0.6 : 0.62, hy = graze ? lg - 0.12 : lg + 0.5 + (o.neck || 0), nx = 0.38, ny = lg + 0.36;
    g.poly([[nx - 0.06, ny], [nx + 0.1, ny - 0.22], [hx + 0.04, hy - 0.08], [hx - 0.08, hy + 0.1]], { fill: body, stroke: INK, lw: 'hair', seed: 3 });
    if (o.mane) g.polyline([[nx - 0.04, ny + 0.02], [hx - 0.1, hy + 0.1]], { stroke: o.mane, lw: 0.05, flat: true });
    g.ellipse(hx + 0.07, hy, o.headL || 0.15, 0.095, { fill: o.headColor || dark, stroke: INK, lw: 'hair', seed: 4 }, graze ? -0.9 : -0.35);
    if (o.muzzle) g.ellipse(hx + 0.16, hy - (graze ? 0.1 : 0.05), 0.06, 0.055, { fill: o.muzzle, flat: true });
    if (o.pack) { g.polyline([[hx + 0.02, hy + 0.06], [hx + 0.12, hy - 0.08]], { stroke: '#5a4026', lw: 0.02, flat: true }); }
    if (h * g.px > 14 * g.dpr) g.circle(hx + 0.08, hy + 0.03, 0.018, { fill: INK, flat: true });
    if (o.ears === 'long') { g.ellipse(hx - 0.02, hy + 0.17, 0.035, 0.13, { fill: o.headColor || dark, stroke: INK, lw: 'hair', seed: 5 }, 0.25); g.ellipse(hx + 0.05, hy + 0.17, 0.03, 0.12, { fill: o.headColor || dark, stroke: INK, lw: 'hair', seed: 6 }, -0.1); }
    else if (!o.horn) g.ellipse(hx - 0.06, hy + 0.08, 0.05, 0.03, { fill: dark, flat: true }, 0.5);
    if (o.horn) { g.arc(hx - 0.03, hy + 0.05, 0.155, 0.3, 4.6, { stroke: INK, lw: 0.1, flat: true }); g.arc(hx - 0.03, hy + 0.05, 0.155, 0.3, 4.6, { stroke: '#cbb48a', lw: 0.072, flat: true }); }
    g.seedBase = sb; g.pop();
  }
  function blob(g, x, y, r, col, seed, sq) { var p = [], i, n = 9; for (i = 0; i < n; i++) { var a = i / n * TAU, k = r * (0.78 + hash(i, seed) * 0.4); p.push([x + Math.cos(a) * k, y + Math.sin(a) * k * (sq || 0.8)]); } g.spline(p, { fill: col, stroke: ink(g), lw: 'hair', seed: seed }, true); }
  function puff(g, x, y, r, col, seed) { g.circle(x, y, r, { fill: col, stroke: ink(g), lw: 'fine', seed: seed }); if (r * g.px > 9 * g.dpr) { g.ellipse(x + r * 0.28, y - r * 0.32, r * 0.62, r * 0.5, { fill: U.shade(col, -0.25), alpha: 0.3, flat: true }, -0.5); g.circle(x - r * 0.3, y + r * 0.34, r * 0.36, { fill: U.shade(col, 0.3), alpha: 0.4, flat: true }); } }
  BS.assetKit = { ink: ink, quad: quad, blob: blob, puff: puff };
})();
