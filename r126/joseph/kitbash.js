/* 高复用模块化拼装引擎（Kitbash Stamps + Diablo II Colormap + UbiArt Spline Friezes）
   所有图章全部走 BS.G 原生矢量通道（poly/spline/curve/ellipse），自动兼容层叠剪纸、墨线水彩、平涂与预览轮廓测量。 */
(function () {
  'use strict';
  var U = BS.util, TAU = Math.PI * 2, PI = Math.PI;
  var hash = U.hash, mix = U.mix, clamp = U.clamp, shade = U.shade;

  /* ------------------------------------------------------------------ 1. 生态调色盘（Palette Shifting） */
  var BIOMES = BS.biomes = {
    moriah: {
      id: 'moriah', label: { zh: '摩利亚正午', en: 'Moriah Noon' },
      skyTop: '#dfd7be', skyBot: '#f6edd5',
      farMtn: '#cfc8b3', midMtn: '#c4ba9a', ridge: '#b8a87e',
      hillA: '#d4b576', hillB: '#c29c5c', hillC: '#a7824a', trail: '#eadbc0',
      rockLit: '#cfc3aa', rockMid: '#b0a287', rockDark: '#877a63',
      leafLit: '#8d9b64', leafMid: '#6f7e49', leafDark: '#516036',
      barkLit: '#8b623f', barkDark: '#5f4127',
      grassA: '#7a8a4e', grassB: '#9aa05c', shadow: '#3a2a20'
    },
    dawn: {
      id: 'dawn', label: { zh: '清晨微雾', en: 'Misty Dawn' },
      skyTop: '#a4bdd0', skyBot: '#f4e4c4',
      farMtn: '#b8c6cc', midMtn: '#b7bfba', ridge: '#b5b89e',
      hillA: '#cbb584', hillB: '#b49868', hillC: '#947952', trail: '#efe1c8',
      rockLit: '#d3cab7', rockMid: '#a89f90', rockDark: '#7c7569',
      leafLit: '#859668', leafMid: '#687b4e', leafDark: '#485938',
      barkLit: '#7d593c', barkDark: '#543b27',
      grassA: '#6e8152', grassB: '#8e9864', shadow: '#2d2624'
    },
    dusk: {
      id: 'dusk', label: { zh: '黄昏余晖', en: 'Amber Dusk' },
      skyTop: '#c49678', skyBot: '#f5cfa0',
      farMtn: '#c8ac94', midMtn: '#bc9675', ridge: '#ad7d55',
      hillA: '#cd995c', hillB: '#b57b43', hillC: '#8f5c34', trail: '#edd0a8',
      rockLit: '#d4b594', rockMid: '#ad8b6b', rockDark: '#7d5f47',
      leafLit: '#938f52', leafMid: '#6f723e', leafDark: '#4e522c',
      barkLit: '#7f5032', barkDark: '#52321e',
      grassA: '#7b7c42', grassB: '#9e914e', shadow: '#382218'
    },
    sinai: {
      id: 'sinai', label: { zh: '西奈沙金', en: 'Sinai Sandstone' },
      skyTop: '#c8d6df', skyBot: '#f5e7c2',
      farMtn: '#d7c8ac', midMtn: '#ccb189', ridge: '#bf9b68',
      hillA: '#dfb876', hillB: '#c89752', hillC: '#a6743c', trail: '#f2e2bf',
      rockLit: '#dcc6a0', rockMid: '#bc9e74', rockDark: '#8f724d',
      leafLit: '#94985a', leafMid: '#737b45', leafDark: '#545c32',
      barkLit: '#8e623a', barkDark: '#5e3e22',
      grassA: '#828749', grassB: '#a8a056', shadow: '#3f2c1c'
    }
  };

  function getBiome(name) { return BIOMES[name] || BIOMES.moriah; }
  function mixBiome(a, b, t) {
    var ba = typeof a === 'string' ? getBiome(a) : a;
    var bb = typeof b === 'string' ? getBiome(b) : b;
    if (!t || t <= 0) return ba;
    if (t >= 1) return bb;
    var out = {}, k;
    for (k in ba) {
      if (typeof ba[k] === 'string' && ba[k].charAt(0) === '#') out[k] = mix(ba[k], bb[k], t);
      else out[k] = ba[k];
    }
    return out;
  }

  /* ------------------------------------------------------------------ 2. 复用统计遥测 */
  var stats = {
    staticByType: Object.create(null),
    liveByType: Object.create(null),
    staticPrototypes: 0, staticInstances: 0,
    livePrototypes: 0, liveInstances: 0,
    prototypes: 0, instances: 0
  };
  function resetStats(kind) {
    if (kind === 'static') { stats.staticByType = Object.create(null); stats.staticPrototypes = 0; stats.staticInstances = 0; }
    else if (kind === 'live') { stats.liveByType = Object.create(null); stats.livePrototypes = 0; stats.liveInstances = 0; }
    else { resetStats('static'); resetStats('live'); }
  }
  function track(proto, g) {
    var isStatic = !!(g && g.static);
    var map = isStatic ? stats.staticByType : stats.liveByType;
    if (!map[proto]) map[proto] = 0;
    map[proto]++;
    if (isStatic) {
      stats.staticInstances++;
      stats.staticPrototypes = Object.keys(stats.staticByType).length;
    } else {
      stats.liveInstances++;
      stats.livePrototypes = Object.keys(stats.liveByType).length;
    }
    var merged = Object.create(null), k;
    for (k in stats.staticByType) merged[k] = 1;
    for (k in stats.liveByType) merged[k] = 1;
    stats.prototypes = Object.keys(merged).length;
    stats.instances = stats.staticInstances + stats.liveInstances;
  }

  function ink(g) { return g.style.line.ink; }

  /* ------------------------------------------------------------------ 3. 模块化高精度图章 */

  /* 切面岩石图章：接触阴影 + 不规则主体 + 受光左上切面 + 背光阴影切面 + 近景裂纹 */
  function rock(g, x, y, o) {
    o = o || {}; track('rock', g);
    var w = o.w || 0.55, h = o.h || 0.34, sd = o.seed || 1, bm = o.biome || BIOMES.moriah, INK = ink(g);
    var a = hash(sd, 1) * 0.22, b = hash(sd, 2) * 0.24, c = hash(sd, 3);
    var baseCol = o.color || mix(bm.rockMid, bm.rockLit, c * 0.45);
    var litCol = o.lit || shade(baseCol, 0.16);
    var dkCol = o.dark || shade(baseCol, -0.22);
    if (!o.noShadow && w * g.px > 8 * g.dpr) {
      g.ellipse(x + w * 0.52, y + h * 0.04, w * 0.52, h * 0.14, { fill: bm.shadow, alpha: 0.16, flat: true });
    }
    var ridgeX = w * (0.42 + a * 0.45), ridgeY = h * (0.58 + b * 0.25);
    var pts = [
      [x + w * 0.06, y + h * 0.04],
      [x + w * 0.94, y + h * (0.02 + a * 0.12)],
      [x + w, y + h * (0.42 + b * 0.42)],
      [x + w * (0.76 - a * 0.25), y + h * (0.94 + b * 0.15)],
      [x + w * (0.24 + b * 0.28), y + h],
      [x, y + h * (0.48 + a * 0.35)]
    ];
    g.poly(pts, { fill: baseCol, stroke: INK, lw: 'fine', elev: o.elev == null ? 0.75 : o.elev, seed: sd });
    if (w * g.px > 12 * g.dpr) {
      /* 左上受光斜面 */
      g.poly([pts[5], pts[4], [x + ridgeX, y + ridgeY], [x + w * 0.22, y + h * 0.16]], { fill: litCol, alpha: 0.55, flat: true });
      /* 右下背光切面 */
      g.poly([[x + ridgeX, y + ridgeY], pts[3], pts[2], pts[1], [x + w * 0.66, y + h * 0.1]], { fill: dkCol, alpha: 0.45, flat: true });
      if (w * g.px > 24 * g.dpr) {
        g.polyline([[x + w * 0.24, y + h * 0.92], [x + ridgeX, y + ridgeY], [x + w * 0.64, y + h * 0.1]], { stroke: INK, lw: 'hair', alpha: 0.42, flat: true });
      }
    }
  }

  /* 阶梯岩崖图章（如 R1_02_moriah 山顶石台与台阶） */
  function crag(g, x, y, o) {
    o = o || {}; track('crag', g);
    var w = o.w || 14, h = o.h || 4.8, sd = o.seed || 10, bm = o.biome || BIOMES.moriah, INK = ink(g);
    var topY = y + h, i;
    /* 底层宽岩盘 */
    g.poly([
      [x - w * 0.52, y],
      [x + w * 0.54, y],
      [x + w * 0.46, y + h * 0.55],
      [x + w * 0.38, topY - h * 0.08],
      [x - w * 0.36, topY - h * 0.06],
      [x - w * 0.48, y + h * 0.48]
    ], { fill: bm.rockMid, stroke: INK, lw: 'fine', elev: 1.0, seed: sd });
    /* 顶部浅色岩盖 */
    g.poly([
      [x - w * 0.4, topY - h * 0.18],
      [x - w * 0.36, topY],
      [x + w * 0.36, topY],
      [x + w * 0.4, topY - h * 0.18],
      [x + w * 0.12, topY - h * 0.28],
      [x - w * 0.18, topY - h * 0.24]
    ], { fill: bm.rockLit, stroke: INK, lw: 'hair', elev: 0.6, seed: sd + 1 });
    /* 纵向岩壁阴影切块 */
    g.poly([
      [x + w * 0.04, topY - h * 0.24],
      [x + w * 0.38, topY - h * 0.16],
      [x + w * 0.5, y + h * 0.05],
      [x + w * 0.12, y + h * 0.05]
    ], { fill: bm.rockDark, alpha: 0.42, flat: true });
    /* 横向层理裂隙与散石块 */
    for (i = 0; i < 4; i++) {
      var lx = x - w * (0.34 - i * 0.18), ly = y + h * (0.2 + (i % 2) * 0.25);
      rock(g, lx, ly, { w: w * 0.17, h: h * 0.24, seed: sd + 20 + i, biome: bm, elev: 0.45, noShadow: true });
    }
    if (o.steps) {
      /* 左侧上山石阶（类似 R1_02_moriah） */
      for (i = 0; i < 5; i++) {
        var sx = x - w * 0.48 + i * (w * 0.06), sy = y + i * (h * 0.16);
        rock(g, sx, sy, { w: w * 0.13, h: h * 0.18, seed: sd + 50 + i, biome: bm, color: bm.rockLit, elev: 0.4 });
      }
    }
  }

  /* 干砌乱石祭坛图章（R1_03_altar 风格）：支持逐块渐进垒起（nPlaced / total） */
  function stoneAltar(g, cx, y, w, h, nPlaced, total, o) {
    o = o || {}; track('stoneAltar', g);
    var bm = o.biome || BIOMES.moriah;
    var rows = 3, perRow = [4, 4, 3], stones = [], r, i, idx = 0;
    for (r = 0; r < rows; r++) {
      var cnt = perRow[r], rowW = w * (r === 2 ? 0.86 : 0.96), rowH = h / rows;
      for (i = 0; i < cnt; i++) {
        var sw = rowW / cnt * (0.98 + hash(idx, 13) * 0.14);
        var sx = cx - rowW / 2 + (i / cnt) * rowW + (r % 2 ? 0.03 : -0.02);
        var sy = y + r * rowH * 0.88;
        stones.push([sx, sy, sw, rowH * 1.18, 20 + idx]);
        idx++;
      }
    }
    var count = nPlaced == null ? stones.length : Math.min(stones.length, nPlaced);
    var pile = stones.length - count;
    if (count > 0) {
      g.ellipse(cx, y + 0.02, w * 0.56, 0.08, { fill: bm.shadow, alpha: 0.22, flat: true });
    }
    /* 未垒完时旁边地上放着备好的乱石堆 */
    for (i = 0; i < pile; i++) {
      rock(g, cx - w * 1.55 + (i % 4) * 0.36 + (Math.floor(i / 4) % 2) * 0.16, y - 0.02 + Math.floor(i / 4) * 0.18, {
        w: 0.42, h: 0.25, seed: i + 70, biome: bm, elev: 0.55
      });
    }
    for (i = 0; i < count; i++) {
      var st = stones[i];
      rock(g, st[0], st[1], { w: st[2], h: st[3], seed: st[4], biome: bm, elev: 0.75 });
    }
  }

  /* 扇贝形锯齿叶簇：替代正圆，做出手剪绘本植物质感 */
  function foliageCluster(g, cx, cy, rx, ry, col, sd, o) {
    o = o || {};
    var n = o.lobes || 11, pts = [], i, INK = ink(g);
    for (i = 0; i < n; i++) {
      var a = (i / n) * TAU, wave = 0.82 + hash(i, sd) * 0.34;
      var bump = i % 2 ? 1.04 : 0.86;
      pts.push([cx + Math.cos(a) * rx * wave * bump, cy + Math.sin(a) * ry * wave * bump]);
    }
    g.spline(pts, { fill: col, stroke: INK, lw: o.lw || 'fine', elev: o.elev == null ? 0.9 : o.elev, seed: sd }, true);
    if (!o.noHighlight && rx * g.px > 16 * g.dpr) {
      /* 左上受光弧面 */
      g.ellipse(cx - rx * 0.24, cy + ry * 0.22, rx * 0.48, ry * 0.36, { fill: shade(col, 0.2), alpha: 0.36, flat: true }, -0.45);
      /* 右下叠影 */
      g.ellipse(cx + rx * 0.22, cy - ry * 0.24, rx * 0.52, ry * 0.38, { fill: shade(col, -0.22), alpha: 0.24, flat: true }, -0.35);
    }
  }

  /* 三层盘根橄榄树（R1_02_moriah 质感） */
  function oliveTree(g, x, y, o) {
    o = o || {}; track('oliveTree', g);
    var h = o.h || 4.5, sd = o.seed || 1, bm = o.biome || BIOMES.moriah, INK = ink(g);
    var col = o.color || bm.leafMid, litCol = shade(col, 0.2), dkCol = shade(col, -0.2);
    var tr = o.trunk || bm.barkLit, trDk = shade(tr, -0.28), tw = h * 0.048, cy = y + h * 0.72, R = h * 0.21, i;
    if (!o.noShadow && h * g.px > 12 * g.dpr) {
      g.ellipse(x, y, h * 0.24, h * 0.032, { fill: bm.shadow, alpha: 0.16, flat: true });
    }
    /* 树干与分叉主枝 */
    g.curve([
      [x - tw * 1.7, y], [x - tw * 0.85, y + h * 0.22], [x - tw * 0.72, y + h * 0.48],
      [x - tw * 1.65, y + h * 0.6], [x - h * 0.18, y + h * 0.71], [x - tw * 0.6, y + h * 0.64],
      [x, y + h * 0.56], [x + tw * 0.72, y + h * 0.65], [x + h * 0.17, y + h * 0.72],
      [x + tw * 1.6, y + h * 0.58], [x + tw * 0.78, y + h * 0.48], [x + tw * 0.92, y + h * 0.22],
      [x + tw * 1.7, y]
    ], { fill: tr, stroke: INK, lw: 'fine', elev: 0.85, seed: sd }, true);
    /* 右侧树干暗面 */
    if (h * g.px > 20 * g.dpr) {
      g.curve([[x + tw * 0.15, y + h * 0.02], [x + tw * 0.5, y + h * 0.48], [x + tw * 1.5, y + h * 0.02]], { fill: trDk, alpha: 0.48, flat: true }, true);
    }
    if (h * g.px > 55 * g.dpr) {
      for (i = 0; i < 4; i++) {
        g.curve([[x + (i - 1.5) * tw * 0.48, y + h * 0.05], [x + (i - 1.5) * tw * 0.38 + tw * 0.22, y + h * 0.26], [x + (i - 1.5) * tw * 0.35, y + h * 0.46]], { stroke: trDk, lw: 'hair', alpha: 0.68, seed: sd + i });
      }
    }
    /* 三层剪纸树冠：深背影层 → 中层 → 左上受光冠层 */
    var tiers = [
      [-0.85, -0.14, 0.92, dkCol], [0.84, -0.08, 0.96, dkCol],
      [-0.25, 0.42, 1.02, col], [0.42, 0.48, 0.92, col],
      [-0.08, 0.04, 1.08, col], [-0.36, 0.26, 0.88, litCol]
    ];
    for (i = 0; i < tiers.length; i++) {
      var ti = tiers[i];
      foliageCluster(
        g,
        x + (ti[0] + (hash(i, sd) - 0.5) * 0.22) * R,
        cy + (ti[1] + (hash(i, sd + 1) - 0.5) * 0.18) * R,
        R * ti[2] * (0.9 + hash(i, sd + 2) * 0.2),
        R * ti[2] * 0.84,
        ti[3], sd * 10 + i, { elev: 0.85 + i * 0.05 }
      );
    }
    /* 近景微叶芽高光 */
    if (h * g.px > 80 * g.dpr) {
      for (i = 0; i < 24; i++) {
        var a = hash(i, sd + 5) * TAU, rr = Math.sqrt(hash(i, sd + 6)) * R * 1.35;
        var lx = x + Math.cos(a) * rr, ly = cy + Math.sin(a) * rr * 0.72 + R * 0.12;
        g.ellipse(lx, ly, h * 0.015, h * 0.007, { fill: i % 2 ? shade(col, 0.28) : shade(col, -0.3), flat: true }, a);
      }
    }
  }

  /* 多层雕刻感柏树 */
  function cypress(g, x, y, o) {
    o = o || {}; track('cypress', g);
    var h = o.h || 5, w = h * 0.15, bm = o.biome || BIOMES.moriah, col = o.color || bm.leafDark, INK = ink(g);
    g.ellipse(x, y, w * 0.9, h * 0.025, { fill: bm.shadow, alpha: 0.16, flat: true });
    g.rect(x - h * 0.022, y, h * 0.044, h * 0.22, { fill: bm.barkDark, flat: true });
    g.spline([[x, y + h * 0.12], [x + w, y + h * 0.28], [x + w * 0.86, y + h * 0.62], [x + w * 0.34, y + h * 0.88], [x, y + h], [x - w * 0.34, y + h * 0.88], [x - w * 0.86, y + h * 0.62], [x - w, y + h * 0.28]], { fill: col, stroke: INK, lw: 'fine', elev: 0.9, seed: o.seed || 2 }, true);
    /* 受光左半边 + 中轴叠叶 */
    if (h * g.px > 16 * g.dpr) {
      g.spline([[x - w * 0.05, y + h * 0.16], [x - w * 0.85, y + h * 0.32], [x - w * 0.68, y + h * 0.64], [x, y + h * 0.96], [x + w * 0.08, y + h * 0.55]], { fill: shade(col, 0.18), alpha: 0.55, flat: true }, true);
      g.spline([[x, y + h * 0.28], [x + w * 0.42, y + h * 0.42], [x + w * 0.26, y + h * 0.72], [x, y + h * 0.85], [x - w * 0.26, y + h * 0.72], [x - w * 0.42, y + h * 0.42]], { fill: shade(col, -0.14), alpha: 0.35, flat: true }, true);
    }
  }

  /* 分层扇贝形灌木 */
  function shrub(g, x, y, o) {
    o = o || {}; track('shrub', g);
    var w = o.w || 1.2, sd = o.seed || 1, bm = o.biome || BIOMES.moriah, col = o.color || bm.leafMid;
    if (!o.noShadow && w * g.px > 10 * g.dpr) {
      g.ellipse(x + w * 0.5, y + 0.02, w * 0.46, w * 0.08, { fill: bm.shadow, alpha: 0.15, flat: true });
    }
    var i, cols = [shade(col, -0.16), col, shade(col, 0.12)];
    for (i = 0; i < 3; i++) {
      foliageCluster(
        g,
        x + w * (0.24 + i * 0.26),
        y + w * (0.2 + (i === 1 ? 0.12 : 0.04) + hash(i, sd) * 0.05),
        w * (0.25 + hash(i, sd + 3) * 0.07),
        w * (0.2 + hash(i, sd + 4) * 0.05),
        cols[i], sd * 7 + i, { elev: 0.7 + i * 0.08, lobes: 9 }
      );
    }
  }

  /* 剪纸草簇 */
  function grassTuft(g, x, y, o) {
    o = o || {}; track('grassTuft', g);
    var h = o.h || 0.32, sd = o.seed || 1, bm = o.biome || BIOMES.moriah, col = o.color || bm.grassA, i;
    var n = o.n || 4;
    for (i = 0; i < n; i++) {
      var spread = ((i / (n - 1 || 1)) - 0.5) * h * 1.15;
      var tipH = h * (0.68 + hash(i, sd) * 0.42);
      g.poly([[x - h * 0.08, y], [x + spread, y + tipH], [x + h * 0.08, y]], { fill: i % 2 ? col : bm.grassB, flat: true });
    }
  }

  /* 雕刻感原木段（带浅色切口年轮端面） */
  function log(g, x0, y0, x1, y1, r, o) {
    o = o || {}; track('log', g);
    var dx = x1 - x0, dy = y1 - y0, L = Math.sqrt(dx * dx + dy * dy) || 1;
    var nx = -dy / L, ny = dx / L, col = o.color || '#8c5f38', dk = shade(col, -0.28), lt = shade(col, 0.16), endCol = '#e0c69a', INK = ink(g);
    g.poly([[x0 + nx * r, y0 + ny * r], [x1 + nx * r, y1 + ny * r], [x1 - nx * r, y1 - ny * r], [x0 - nx * r, y0 - ny * r]], { fill: col, stroke: INK, lw: 'hair', elev: o.elev == null ? 0.45 : o.elev, seed: o.seed || 1 });
    if (L * g.px > 12 * g.dpr) {
      g.poly([[x0 + nx * r * 0.9, y0 + ny * r * 0.9], [x1 + nx * r * 0.9, y1 + ny * r * 0.9], [x1 + nx * r * 0.25, y1 + ny * r * 0.25], [x0 + nx * r * 0.25, y0 + ny * r * 0.25]], { fill: lt, alpha: 0.55, flat: true });
      g.poly([[x0 - nx * r * 0.2, y0 - ny * r * 0.2], [x1 - nx * r * 0.2, y1 - ny * r * 0.2], [x1 - nx * r * 0.92, y1 - ny * r * 0.92], [x0 - nx * r * 0.92, y0 - ny * r * 0.92]], { fill: dk, alpha: 0.5, flat: true });
      var ang = Math.atan2(dy, dx);
      g.ellipse(x1, y1, r * 0.52, r * 0.92, { fill: endCol, stroke: INK, lw: 'hair', flat: true }, ang);
    }
  }

  /* 交叉柴堆（R1_03_altar 风格） */
  function logPile(g, x, y, o) {
    o = o || {}; track('logPile', g);
    var n = o.n || 6, len = o.len || 1, sd = o.seed || 4, i;
    for (i = 0; i < n; i++) {
      var r = Math.floor(i / 4), tilt = (i % 2 ? 1 : -1) * (0.04 + hash(i, sd + 3) * 0.08);
      var lx = x + ((i % 4) - 1.5) * 0.06, ly = y + 0.055 + r * 0.085;
      var hw = len * (0.42 + hash(i, sd) * 0.12);
      log(g, lx - hw, ly - tilt, lx + hw, ly + tilt, 0.048, { color: i % 3 ? '#9a6f43' : '#7a5230', seed: sd + i, elev: 0.5 });
    }
  }

  /* 荆棘背景灌木（放在地面层，衬托公羊剪影） */
  function thornBackdrop(g, x0, x1, y, o) {
    o = o || {}; track('thornBackdrop', g);
    var bm = o.biome || BIOMES.moriah;
    shrub(g, x0 + 0.05, y - 0.05, { w: (x1 - x0) * 1.05, seed: 39, biome: bm, color: bm.leafDark, noShadow: true });
  }

  /* 稠密荆棘枝条（前景层：只画交错枝条与少量点缀叶，不遮挡公羊主体） */
  function thornThicket(g, x0, x1, y, o) {
    o = o || {}; track('thornThicket', g);
    var bm = o.biome || BIOMES.moriah, INK = ink(g), i, j;
    for (i = 0; i < 20; i++) {
      var bx = x0 + 0.12 + hash(i, 31) * (x1 - x0 - 0.24);
      var a = 1.57 + (hash(i, 32) - 0.5) * 1.45, L = 0.72 + hash(i, 33) * 1.18;
      var mx = bx + (hash(i, 34) - 0.5) * 0.72, ex = bx + Math.cos(a) * L, ey = y + Math.sin(a) * L;
      g.curve([[bx, y], [mx, y + L * 0.5], [ex, ey]], { stroke: i % 3 ? bm.barkLit : bm.barkDark, lw: i % 4 ? 'fine' : 'obj', flat: true });
      for (j = 1; j < 4; j++) {
        var u = j / 3.6, lx = (1 - u) * (1 - u) * bx + 2 * u * (1 - u) * mx + u * u * ex;
        var ly = y + (2 * u * (1 - u) * 0.5 + u * u * Math.sin(a)) * L;
        g.ellipse(lx + (j % 2 ? 0.06 : -0.06), ly + 0.02, 0.085, 0.038, { fill: (i + j) % 3 ? bm.leafMid : bm.leafLit, stroke: INK, lw: 'hair', flat: true }, (j % 2 ? 0.6 : -0.6) + a - 1.57);
      }
    }
  }

  /* UbiArt 样条地形镶边器：沿一条山坡折线自动铺设多层斜坡纸层、路带、碎石与草簇 */
  function terraceFrieze(g, prof, o) {
    o = o || {}; track('terraceFrieze', g);
    var bm = o.biome || BIOMES.moriah, bot = o.bot != null ? o.bot : -20, i;
    function surfAt(x) {
      if (x <= prof[0][0]) return prof[0][1];
      for (var k = 1; k < prof.length; k++) if (x <= prof[k][0]) {
        var a = prof[k - 1], b = prof[k];
        return a[1] + (b[1] - a[1]) * (x - a[0]) / (b[0] - a[0]);
      }
      return prof[prof.length - 1][1];
    }
    var x0 = prof[0][0], x1 = prof[prof.length - 1][0];
    if (o.fillBody) {
      /* 纯净绘本全山体：4 层梯田状剪纸叠坡（无需手动写死多个曲线） */
      var bodyPts = prof.slice(); bodyPts.push([x1, bot], [x0, bot]);
      g.poly(bodyPts, { fill: bm.hillA, stroke: ink(g), lw: 'fine', elev: 0.9, seed: 4 });
      var bands = [
        { drop: 2.2, wave: 1.4, col: bm.hillB, elev: 0.85, sd: 5 },
        { drop: 6.4, wave: 1.9, col: bm.hillC, elev: 0.95, sd: 6 },
        { drop: 12.2, wave: 1.1, col: shade(bm.hillC, -0.18), elev: 1.05, sd: 7 }
      ];
      bands.forEach(function (bd) {
        var pts = [], x;
        for (x = x0; x <= x1; x += 4.5) {
          var sy = surfAt(x) - bd.drop + Math.sin(x * 0.08 + bd.sd) * bd.wave;
          pts.push([x, sy]);
        }
        pts.push([x1, surfAt(x1) - bd.drop], [x1, bot], [x0, bot]);
        g.spline(pts, { fill: bd.col, elev: bd.elev, seed: bd.sd }, true);
      });
    }
    /* 顺坡沙路与路缘石块 */
    if (o.pathRange) {
      var p0 = o.pathRange[0], p1 = o.pathRange[1], pathPts = [], x;
      for (i = 0; i < prof.length; i++) if (prof[i][0] >= p0 && prof[i][0] <= p1) pathPts.push([prof[i][0], prof[i][1] + 0.04]);
      if (pathPts.length >= 2) g.polyline(pathPts, { stroke: bm.trail, lw: 0.28, alpha: 0.95 });
      if (g.px > 7 * g.dpr) {
        for (x = p0 + 1; x < p1 - 1; x += 1.45) {
          if (o.skip && o.skip(x)) continue;
          var px = x + (hash(Math.round(x * 10), 17) - 0.5) * 0.5, py = surfAt(px) - 0.1;
          g.ellipse(px, py, 0.2 + hash(Math.round(x * 7), 18) * 0.15, 0.055, { fill: bm.trail, alpha: 0.85, flat: true }, (surfAt(px + 0.4) - surfAt(px - 0.4)) * 0.8);
          if (hash(Math.round(x * 5), 29) > 0.62) {
            rock(g, px + 0.4, py - 0.24, { w: 0.34, h: 0.2, seed: Math.round(x * 3), biome: bm, elev: 0.4, noShadow: true });
          }
        }
      }
    }
    /* 沿坡草簇散射 */
    if (o.grass && g.px > 5 * g.dpr) {
      for (var gx = x0 + 0.5; gx < x1 - 0.5; gx += 1.15) {
        if ((o.skip && o.skip(gx)) || hash(Math.round(gx * 10), 43) < 0.42) continue;
        grassTuft(g, gx, surfAt(gx) - 0.03, { h: 0.22 + hash(Math.round(gx * 7), 44) * 0.16, seed: Math.round(gx * 11), biome: bm, n: 3 });
      }
    }
  }

  /* ==================================================================
     6. 博物馆级地质与圣经考古剖面图章（Cutaway Geology & Karst Grotto）
     ================================================================== */
  function cutawayStrata(g, prof, o) {
    o = o || {}; track('cutawayStrata', 1);
    var INK = g.style.line.ink, bot = o.bot == null ? -13.5 : o.bot;
    var getSoilD = typeof o.soilD === 'function' ? o.soilD : function () { return o.soilD == null ? 0.92 : o.soilD; };
    var x0 = prof[0][0], x1 = prof[prof.length - 1][0], i, x;
    function surfAt(px) {
      if (px <= x0) return prof[0][1];
      if (px >= x1) return prof[prof.length - 1][1];
      for (var k = 1; k < prof.length; k++) {
        if (px <= prof[k][0]) {
          var t = (px - prof[k - 1][0]) / Math.max(0.0001, prof[k][0] - prof[k - 1][0]);
          return prof[k - 1][1] + (prof[k][1] - prof[k - 1][1]) * t;
        }
      }
      return prof[prof.length - 1][1];
    }
    var underProf = prof.map(function (p) { return [p[0], p[1] - getSoilD(p[0])]; });
    var clipPoly = underProf.concat([[x1, bot], [x0, bot]]);
    g.clip(clipPoly, function () {
      /* 基底层：耶路撒冷石灰岩底座 + 柔和水平/缓倾沉积纹理带 */
      g.rect(x0, bot, x1 - x0, 46, { cut: 'limestone', elev: 0.4 });
      var strataCols = ['#dfd0b0', '#d4c09a', '#cbb48b', '#c1a77c'];
      for (i = 0; i < 4; i++) {
        var sy0 = -3.8 + i * 4.9, sy1 = sy0 + 2.3;
        g.poly([
          [x0, sy0 - 1.1], [15, sy0 - 0.3], [45, sy0 + 0.5], [x1, sy0 + 1.2],
          [x1, sy1 + 1.2], [45, sy1 + 0.5], [15, sy1 - 0.3], [x0, sy1 - 1.1]
        ], { fill: strataCols[i], alpha: 0.36, flat: true });
      }
      /* 深层白云岩基座（Cenomanian-Turonian Dolomite） */
      g.poly([[x0, bot], [x1, bot], [x1, -4.6], [42, -6.4], [0, -7.8], [x0, -8.8]], { cut: 'dolomite', elev: 0.35 });
      g.polyline([[x0, -8.8], [0, -7.8], [42, -6.4], [x1, -4.6]], { stroke: INK, lw: 'fine', alpha: 0.72 });
      /* 上部倾斜塞诺期白垩岩与燧石结核带（Senonian Chalk + Flint Nodules） */
      g.poly([[21, 13.5], [x1, 16.4], [x1, 31], [21, 31]], { cut: 'chalk', elev: 0.35 });
      g.polyline([[21, 13.5], [x1, 16.4]], { stroke: INK, lw: 'fine', alpha: 0.75 });
      /* 精细岩层层理线与构造节理裂隙 */
      for (i = 0; i < 6; i++) {
        g.polyline([[x0, -5.2 + i * 3.7], [28, -3.5 + i * 3.7], [x1, -1.8 + i * 3.7]], { stroke: '#7a644b', lw: 'hair', alpha: 0.32, dash: [16, 7] });
      }
      if (g.px > 4.5 * g.dpr) {
        [6, 17, 29, 39, 51, 61, 74].forEach(function (jx, k) {
          var topY = surfAt(jx) - getSoilD(jx), botY = Math.max(bot + 1.4, -7.2 + k * 0.45);
          g.polyline([[jx, topY], [jx + (k % 2 ? 0.55 : -0.45), (topY + botY) * 0.52], [jx + 0.2, botY]], { stroke: '#6c563f', lw: 'hair', alpha: 0.26, dash: [8, 5] });
        });
      }
      /* 两组燧石结核层（严格分布于白垩岩与表土底界之间，带高光棱） */
      for (i = 0; i < 32; i++) {
        x = 39 + hash(i, 61) * 43;
        var baseChalk = 13.5 + (x - 21) / (x1 - 21) * 2.9;
        var capChalk = surfAt(x) - getSoilD(x) - 0.55;
        if (capChalk <= baseChalk + 0.7) continue;
        var bandFrac = (i % 2) ? 0.28 : 0.56;
        var ny = baseChalk + (capChalk - baseChalk) * bandFrac + (hash(i, 62) - 0.5) * 0.45;
        var rx = 0.28 + hash(i, 63) * 0.24, ry = 0.12 + hash(i, 65) * 0.05, rot = (hash(i, 64) - 0.5) * 0.4;
        g.ellipse(x, ny, rx, ry, { fill: '#4e463d', stroke: INK, lw: 'hair', flat: true }, rot);
        if (g.px > 7 * g.dpr) g.ellipse(x - rx * 0.18, ny + ry * 0.28, rx * 0.55, ry * 0.32, { fill: '#f6edd8', alpha: 0.38, flat: true }, rot);
      }
      /* 谷地冲积砾石透镜体与浅层潜流含水层 */
      g.poly([[x0, -1.1], [-8.5, -1.0], [0.5, -0.35], [3.2, -3.5], [-10, -4.35], [x0, -3.95]], { cut: 'gravel', elev: 0.3 });
      g.polyline([[x0, -3.95], [-10, -4.35], [3.2, -3.5], [0.5, -0.35]], { stroke: '#7b6852', lw: 'hair', alpha: 0.55 });
      if (g.px > 5 * g.dpr) {
        for (i = 0; i < 24; i++) {
          var px = x0 + 1.5 + hash(i, 121) * 42, py = -1.6 - hash(i, 122) * 2.1;
          g.ellipse(px, py, 0.22 + hash(i, 123) * 0.18, 0.12 + hash(i, 124) * 0.06, { fill: i % 2 ? '#8f7e67' : '#a7957b', alpha: 0.48, stroke: INK, lw: 'hair', flat: true }, hash(i, 125) * 0.6);
        }
      }
      g.rect(x0, -4.35, 45.5, 1.35, { fill: '#5b9ab8', alpha: 0.28, flat: true });
    });
    /* 表土覆盖带 + 光洁博物馆剖面底框（去掉锯齿折线） */
    g.poly(prof.concat(underProf.slice().reverse()), { cut: 'soil', elev: 0.65 });
    g.polyline(underProf, { stroke: INK, lw: 'fine', alpha: 0.72 });
    g.polyline(prof, { stroke: INK, lw: 'cut' });
    g.polyline([[x0, surfAt(x0)], [x0, bot], [x1, bot], [x1, surfAt(x1)]], { stroke: INK, lw: 'cut', alpha: 0.88 });
    /* 左缘高程刻度标尺 */
    if (g.px > 4.5 * g.dpr) {
      [-10, -5, 0, 10, 20].forEach(function (ev) {
        if (ev < surfAt(x0) + 1) {
          g.line(x0, ev, x0 + 0.85, ev, { stroke: INK, lw: 'fine', alpha: 0.65 });
        }
      });
    }
  }

  function karstGrotto(g, cx, cy, o) {
    o = o || {}; track('karstGrotto', 1);
    var INK = g.style.line.ink, i;
    /* 1. 天然喀斯特岩隙渗水脉：从上方白垩岩界顺裂隙蜿蜒注入溶洞顶，再西流汇入山谷水塘 */
    g.curve([[28.8, 13.7], [28.0, 12.1], [28.7, 10.6], [27.9, 9.2], [28.4, 7.6]], { stroke: '#7fb5cf', lw: 0.26, alpha: 0.36 });
    g.curve([[28.8, 13.7], [28.0, 12.1], [28.7, 10.6], [27.9, 9.2], [28.4, 7.6]], { stroke: '#457c9c', lw: 'fine', alpha: 0.88 });
    g.curve([[24.6, 12.1], [25.2, 10.4], [24.7, 8.9], [25.3, 7.4]], { stroke: '#4d87a8', lw: 'hair', alpha: 0.65, dash: [6, 4] });
    g.curve([[20.4, 3.8], [16.8, 2.7], [11.2, 1.3], [4.5, 0.25], [-2.0, -0.32], [-8.0, -0.45], [-11.8, -0.35]], { stroke: '#7eb4ce', lw: 0.34, alpha: 0.32 });
    g.curve([[20.4, 3.8], [16.8, 2.7], [11.2, 1.3], [4.5, 0.25], [-2.0, -0.32], [-8.0, -0.45], [-11.8, -0.35]], { stroke: '#4780a0', lw: 'obj', alpha: 0.8, dash: [7, 4] });

    /* 2. 三重纵深雕刻石灰华溶洞（外岩框 -> 中穹顶 -> 深暗内壁） */
    var outer = [
      [cx - 5.9, cy - 1.2], [cx - 5.2, cy + 0.9], [cx - 3.3, cy + 2.25], [cx - 0.8, cy + 2.75],
      [cx + 1.4, cy + 2.35], [cx + 3.6, cy + 2.6], [cx + 5.3, cy + 1.45], [cx + 5.9, cy - 0.3],
      [cx + 4.9, cy - 1.55], [cx + 2.0, cy - 1.95], [cx - 2.2, cy - 1.95]
    ];
    var mid = [
      [cx - 4.7, cy - 0.8], [cx - 3.8, cy + 0.95], [cx - 1.8, cy + 1.85], [cx + 0.8, cy + 2.05],
      [cx + 3.1, cy + 1.75], [cx + 4.6, cy + 0.7], [cx + 4.8, cy - 0.7], [cx + 3.4, cy - 1.45],
      [cx + 0.4, cy - 1.6], [cx - 2.9, cy - 1.5]
    ];
    var inner = [
      [cx - 3.1, cy - 0.3], [cx - 2.2, cy + 1.15], [cx + 0.4, cy + 1.5], [cx + 2.7, cy + 1.1],
      [cx + 3.4, cy - 0.2], [cx + 2.1, cy - 1.0], [cx - 1.4, cy - 1.0]
    ];
    g.spline(outer, { fill: '#645447', stroke: INK, lw: 'cut', elev: 0.95, seed: 31 }, true);
    g.spline(mid, { fill: '#7e6c5c', elev: 0.45, seed: 32 }, true);
    g.spline(inner, { fill: '#453831', alpha: 0.82, flat: true, seed: 33 }, true);
    /* 右侧溶洞石灰华柱基与壁龛折光 */
    g.spline([[cx + 3.3, cy + 1.7], [cx + 3.9, cy + 0.6], [cx + 3.8, cy - 1.2], [cx + 4.5, cy - 1.1], [cx + 4.4, cy + 0.7], [cx + 3.8, cy + 1.8]], { fill: '#c8b694', stroke: INK, lw: 'hair' }, true);

    /* 3. 松绿泉水塘与双层反光涟漪 */
    g.curve([[cx - 4.4, cy - 1.0], [cx - 0.2, cy - 0.82], [cx + 4.5, cy - 0.96], [cx + 3.8, cy - 1.65], [cx + 0.6, cy - 1.85], [cx - 3.4, cy - 1.7], [cx - 4.4, cy - 1.0]], { fill: '#3d6375', stroke: INK, lw: 'fine' }, true);
    g.curve([[cx - 3.8, cy - 1.04], [cx + 0.1, cy - 0.9], [cx + 3.9, cy - 1.02], [cx + 2.9, cy - 1.48], [cx - 0.3, cy - 1.58], [cx - 3.0, cy - 1.46], [cx - 3.8, cy - 1.04]], { fill: '#6eb3ca' }, true);
    g.polyline([[cx - 2.6, cy - 1.08], [cx - 0.8, cy - 1.02], [cx + 1.1, cy - 1.06]], { stroke: '#dbf5fb', lw: 'hair', alpha: 0.75 });
    g.polyline([[cx + 1.9, cy - 1.24], [cx + 3.1, cy - 1.2]], { stroke: '#dbf5fb', lw: 'hair', alpha: 0.6 });

    /* 4. 簇生喀斯特钟乳石、壁帷与台缘石笋（自然疏密错落，避免锯齿感） */
    var CT = [[cx - 4.7, cy + 0.75], [cx - 3.2, cy + 1.75], [cx - 1.0, cy + 2.3], [cx + 1.2, cy + 2.0], [cx + 3.2, cy + 2.2], [cx + 4.7, cy + 1.2]];
    function ceilAt(qx) {
      for (var k = 1; k < CT.length; k++) if (qx <= CT[k][0]) return CT[k - 1][1] + (CT[k][1] - CT[k - 1][1]) * (qx - CT[k - 1][0]) / (CT[k][0] - CT[k - 1][0]);
      return cy + 1.2;
    }
    /* 两侧石灰华壁帷（flowstone drapery） */
    g.spline([[cx - 4.9, cy + 0.5], [cx - 4.3, cy + 0.9], [cx - 4.1, cy - 0.5], [cx - 4.6, cy - 1.0]], { fill: '#b8a585', alpha: 0.7, stroke: INK, lw: 'hair' }, true);
    /* 3 组疏密自然的钟乳石群：左群、中微簇、右滴水簇 */
    [
      { dx: -3.75, len: 0.72, w: 0.22 }, { dx: -3.32, len: 1.18, w: 0.26 }, { dx: -2.85, len: 0.52, w: 0.16 },
      { dx: -1.15, len: 0.56, w: 0.17 }, { dx: -0.78, len: 0.84, w: 0.21 },
      { dx: 0.45, len: 0.44, w: 0.15 },
      { dx: 2.52, len: 0.78, w: 0.21 }, { dx: 2.94, len: 1.22, w: 0.25 }, { dx: 3.42, len: 0.62, w: 0.18 }
    ].forEach(function (st) {
      var sx = cx + st.dx, sy = ceilAt(sx) - 0.04, len = st.len, w0 = st.w;
      g.spline([
        [sx - w0, sy + 0.16], [sx + w0, sy + 0.16],
        [sx + w0 * 0.44, sy - len * 0.48], [sx + 0.025, sy - len],
        [sx - w0 * 0.40, sy - len * 0.45]
      ], { fill: '#d6c8aa', stroke: INK, lw: 'hair' }, true);
      if (g.px > 8 * g.dpr) g.line(sx - w0 * 0.38, sy + 0.02, sx - 0.01, sy - len * 0.82, { stroke: '#f7efd9', lw: 'hair', alpha: 0.78 });
    });
    /* 池岸台缘石笋（生在岩石台面上，不悬于水中） */
    [
      { dx: -3.65, by: cy - 1.16, h: 0.58, w: 0.24 },
      { dx: -3.12, by: cy - 1.20, h: 0.38, w: 0.17 },
      { dx: 3.15, by: cy - 1.18, h: 0.66, w: 0.23 }
    ].forEach(function (sg) {
      var bx = cx + sg.dx, by = sg.by;
      g.spline([
        [bx - sg.w, by], [bx + sg.w, by],
        [bx + sg.w * 0.45, by + sg.h * 0.58], [bx, by + sg.h],
        [bx - sg.w * 0.48, by + sg.h * 0.52]
      ], { fill: '#c8b694', stroke: INK, lw: 'hair' }, true);
    });

    /* 5. 地下主根与毛细根系（粗细渐变嵌入泥土-基岩缝隙） */
    if (o.roots) {
      o.roots.forEach(function (r, k) {
        var rx = r[0], ry = r[1], rl = r[2] || 2.2;
        g.curve([[rx, ry], [rx + (k % 2 ? 0.18 : -0.16), ry - rl * 0.48], [rx + (k % 2 ? -0.1 : 0.14), ry - rl * 1.05]], { stroke: '#5a3e24', lw: 'obj' });
        for (i = 0; i < 4; i++) {
          var ang = -1.57 + (i - 1.5) * 0.44, ll = rl * (0.62 + hash(i, k + 90) * 0.48);
          var mx = rx + Math.cos(ang) * ll * 0.52 + (i % 2 ? 0.2 : -0.18), my = ry + Math.sin(ang) * ll * 0.44;
          var ex = rx + Math.cos(ang) * ll, ey = ry + Math.sin(ang) * ll;
          g.curve([[rx, ry], [mx, my], [ex, ey]], { stroke: i % 2 ? '#6e5032' : '#563c24', lw: 'fine', alpha: 0.9 });
          if (g.px > 8 * g.dpr) g.line(mx, my, mx + (ex - mx) * 0.55 + 0.16, ey + 0.08, { stroke: '#7b5d3e', lw: 'hair', alpha: 0.7 });
        }
      });
    }
  }

  function karstLiveFX(g, cx, cy) {
    var cycle = (g.t * 0.62) % 1, dropX = cx + 2.94, tipY = cy + 1.32, poolY = cy - 1.05;
    if (cycle < 0.62) {
      var u = cycle / 0.62, dy = tipY - (tipY - poolY) * (u * u);
      g.ellipse(dropX, dy, 0.075, 0.13, { fill: '#dff6fd', alpha: 0.9, flat: true });
    } else {
      var ru = (cycle - 0.62) / 0.38;
      g.ellipse(dropX, poolY, 0.18 + ru * 1.05, 0.06 + ru * 0.22, { stroke: '#e6f8fd', lw: 'hair', alpha: (1 - ru) * 0.8, flat: true });
    }
  }

  function cutawayArchivalBar(g, o) {
    o = o || {};
    var INK = g.style.line.ink, S = o.S, bot = o.bot == null ? -13.5 : o.bot, topY = bot - 0.7, barH = 6.9;
    var x0 = o.x0 == null ? -43.2 : o.x0, x1 = o.x1 == null ? 89.2 : o.x1;
    /* 档案馆底注卡片底板 */
    g.rect(x0, topY - barH, x1 - x0, barH, { fill: '#f0e4cc', stroke: '#92795c', lw: 'fine', elev: 0.35, alpha: 0.95 });
    g.line(x0 + 0.8, topY - 0.18, x1 - 0.8, topY - 0.18, { stroke: '#bba585', lw: 'hair', alpha: 0.65 });
    if (g.px < 6.0 * g.dpr) return;

    /* 1. 左-中区：别是巴 → 摩利亚 70 km 三日山脊行程弧线 */
    var xs = [-37, -14, 11, 35], ay = topY - 3.35, curvePts = [[-37, ay - 0.35], [-25, ay - 0.05], [-14, ay + 0.1], [-1, ay - 0.15], [11, ay + 0.15], [23, ay + 0.45], [35, ay + 0.85]];
    if (S && S.t) g.text(S.t('trip_title'), -38.5, topY - 1.25, { size: 1.08, align: 'left', title: true });
    g.curve(curvePts, { stroke: INK, lw: 'obj', dash: [7, 4], alpha: 0.85 });
    g.poly([[33.9, ay + 1.22], [35.0, ay + 2.48], [36.2, ay + 1.22]], { fill: '#cfc3a4', stroke: INK, lw: 'fine' });
    ['trip_a', 'trip_b', 'trip_c', 'trip_d'].forEach(function (k, idx) {
      var py = idx === 0 ? ay - 0.35 : idx === 1 ? ay + 0.1 : idx === 2 ? ay + 0.15 : ay + 0.85;
      g.circle(xs[idx], py, 0.32, { fill: idx === 3 ? '#a4492f' : '#f7efe0', stroke: INK, lw: 'obj' });
      if (S && S.t) g.text(S.t(k), xs[idx], py - 1.18, { size: 0.88 });
    });

    /* 分割竖线 */
    g.line(43.2, topY - 0.7, 43.2, topY - barH + 0.7, { stroke: '#baa383', lw: 'hair', alpha: 0.75 });

    /* 2. 右中区：三大岩性剖面图例 + 比例尺 */
    ['chalk', 'limestone', 'dolomite'].forEach(function (ck, idx) {
      var ry = topY - 1.65 - idx * 1.48;
      g.rect(45.5, ry - 0.46, 1.8, 0.92, { cut: ck, stroke: INK, lw: 'hair', flat: true });
      if (S && S.t) g.text(S.t(['rock_a', 'rock_b', 'rock_c'][idx]), 48.0, ry, { size: 0.88, align: 'left' });
    });
    g.line(45.5, topY - 5.95, 55.5, topY - 5.95, { stroke: INK, lw: 'fine', alpha: 0.8 });
    g.line(45.5, topY - 5.75, 45.5, topY - 6.15, { stroke: INK, lw: 'fine', alpha: 0.8 });
    g.line(55.5, topY - 5.75, 55.5, topY - 6.15, { stroke: INK, lw: 'fine', alpha: 0.8 });
    if (S && S.t) g.text(S.t('elev_label'), 56.3, topY - 5.95, { size: 0.8, align: 'left', color: '#6b5744' });

    /* 分割竖线 */
    g.line(67.5, topY - 0.7, 67.5, topY - barH + 0.7, { stroke: '#baa383', lw: 'hair', alpha: 0.75 });

    /* 3. 最右区：圣经历史地标考证（代下 3:1）与剖面声明 */
    if (S && S.t) {
      g.text(S.t('temple_note_t'), 69.0, topY - 1.35, { size: 0.98, align: 'left', title: true });
      g.text(S.t('archival_temple'), 69.0, topY - 3.2, { size: 0.78, align: 'left', color: '#4d3a2c' });
      g.text(S.t('schematic'), 69.0, topY - 5.4, { size: 0.78, align: 'left', color: '#7a6653' });
    }
  }

  BS.kitbash = {
    biome: getBiome, mixBiome: mixBiome,
    stats: stats, resetStats: resetStats, track: track,
    rock: rock, crag: crag, stoneAltar: stoneAltar,
    foliageCluster: foliageCluster, oliveTree: oliveTree, cypress: cypress, shrub: shrub, grassTuft: grassTuft,
    log: log, logPile: logPile, thornBackdrop: thornBackdrop, thornThicket: thornThicket, terraceFrieze: terraceFrieze,
    cutawayStrata: cutawayStrata, karstGrotto: karstGrotto, karstLiveFX: karstLiveFX, cutawayArchivalBar: cutawayArchivalBar
  };
})();
