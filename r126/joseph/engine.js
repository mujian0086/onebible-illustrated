/* 圣经场景引擎（Bible Scenes）0.1：从零编写的 Canvas 2D 小引擎。
   世界坐标用米，y 朝上。画面完全由故事时钟 s 决定。画风是一份可替换的配置（见 styles/）。 */
(function () {
'use strict';
var BS = window.BS = { version: '0.8', styles: {}, kits: {}, scenes: {}, text: {}, poses: {}, partPacks: {}, partPack: 'default' };
var TAU = Math.PI * 2, PI = Math.PI;

/* ------------------------------------------------------------------ 工具 */
var U = BS.util = {};
U.clamp = function (v, a, b) { return v < a ? a : v > b ? b : v; };
U.lerp = function (a, b, t) { return a + (b - a) * t; };
U.map = function (v, a, b, c, d) { return c + (d - c) * U.clamp((v - a) / (b - a), 0, 1); };
U.smooth = function (t) { t = U.clamp(t, 0, 1); return t * t * (3 - 2 * t); };
U.hash = function (i, seed) { var x = Math.sin(i * 127.1 + (seed || 0) * 311.7) * 43758.5453; return x - Math.floor(x); };
U.noise = function (x, seed) { var i = Math.floor(x), f = x - i, u = f * f * (3 - 2 * f); return U.hash(i, seed) * (1 - u) + U.hash(i + 1, seed) * u; };
function hex(c) { if (typeof c !== 'string') return null; if (c.charAt(0) === 'r') { var m = c.match(/[\d.]+/g); return m && m.length >= 3 ? [+m[0], +m[1], +m[2]] : null; } if (c.charAt(0) !== '#') return null; if (c.length === 4) c = '#' + c[1] + c[1] + c[2] + c[2] + c[3] + c[3]; return [parseInt(c.substr(1, 2), 16), parseInt(c.substr(3, 2), 16), parseInt(c.substr(5, 2), 16)]; }
function rgb(a) { return 'rgb(' + Math.round(a[0]) + ',' + Math.round(a[1]) + ',' + Math.round(a[2]) + ')'; }
U.mix = function (c1, c2, t) { var a = hex(c1), b = hex(c2); if (!a || !b) return c1; return rgb([a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t]); };
U.shade = function (c, k) { return k < 0 ? U.mix(c, '#000000', -k) : U.mix(c, '#ffffff', k); };

var errors = [];
function fail(msg) { errors.push(String(msg)); if (window.console) console.error('[BS] ' + msg); }

/* ------------------------------------------------------------------ 素材登记：名字 + 经文词语 */
/* 名字用“类别/名称”，例如 person/abraham、animal/ram、plant/olive。terms 记录各语言里对应的词，
   阅读器以后可以按经文里出现的词自动找到素材。 */
var A = BS.assets = { all: {}, used: {} };
A.define = function (name, def) { def.name = name; def.kind = name.split('/')[0]; A.all[name] = def; return def; };
/* 素材库：assets/类别/名字.js，一个素材一个文件；assets/index.js 是整本名录的索引（A.catalog）。
   A.load 按编号把文件加载进来。名录里有、但还没画的素材，仅在预览页标记（人物用通用小人）。 */
A.base = 'assets/'; A.catalog = {};
/* 矢量零件：由 tools/build-assets.py 把 assets/类别/名字/*.svg 转成 parts.js，登记到 A.parts[编号][零件名]。
   零件包（partPacks）：允许按画风/作者切换不同的 SVG 零件包（assets/packs/<packId>/）或内置基准画法。 */
A.parts = {}; A.packParts = {}; A.packManifest = {};
BS.definePartPack = function (id, def) { BS.partPacks[id] = Object.assign({ id: id }, def); return BS.partPacks[id]; };
BS.definePartPack('default', { label: { zh: '精绘基准包', en: 'Refined Benchmark Pack', ja: '精細基準パック' }, mode: 'portrait' });
BS.definePartPack('svg-parts', { label: { zh: '矢量零件包', en: 'SVG Parts Pack', ja: 'ベクターパーツ' }, mode: 'parts' });
A.defineParts = function (id, parts) { A.parts[id] = parts; };
A.definePackParts = function (packId, assetId, parts) {
  if (!A.packParts[packId]) A.packParts[packId] = {};
  A.packParts[packId][assetId] = parts;
};
A.injectPart = function (packId, assetId, partName, compiledPart) {
  if (!BS.partPacks[packId]) BS.definePartPack(packId, { label: { zh: '预览零件包 (' + packId + ')', en: 'Preview Pack (' + packId + ')', ja: packId }, mode: 'parts' });
  if (!A.packParts[packId]) A.packParts[packId] = {};
  if (!A.packParts[packId][assetId]) A.packParts[packId][assetId] = {};
  A.packParts[packId][assetId][partName] = compiledPart;
};
A.loadPartPack = function (packId, cb) {
  if (!packId || packId === 'default' || packId === 'svg-parts' || A.packParts[packId]) { if (cb) cb(); return; }
  var m = A.packManifest[packId];
  if (!m || !m.src) { if (cb) cb(); return; }
  var s = document.createElement('script'); s.src = m.src;
  s.onload = function () { if (cb) cb(); };
  s.onerror = function () { fail('零件包加载失败：' + m.src); if (cb) cb(); };
  document.head.appendChild(s);
};
/* 找零件：先找当前激活零件包，再找基础零件库。时期变体优先，Q 版先找带 .chibi 的。strict 为真时 Q 版只认 .chibi 的文件 */
A.part = function (id, name, strict, packId) {
  var sp = A.split(id), v = A.variant(id), q = BS.proportion.name === 'chibi', c = [], i, pk = packId || BS.partPack;
  if (q) c.push(v && name + '.' + v + '.chibi', name + '.chibi');
  if (!(q && strict)) c.push(v && name + '.' + v, name);
  var pps = pk && A.packParts[pk] && A.packParts[pk][sp[0]];
  if (pps) for (i = 0; i < c.length; i++) if (c[i] && pps[c[i]]) return pps[c[i]];
  var ps = A.parts[sp[0]];
  if (!ps) return null;
  for (i = 0; i < c.length; i++) if (c[i] && ps[c[i]]) return ps[c[i]];
  return null;
};
A.drawPart = function (g, part, k, colors, over, grp) { var S = g.style, roles = S.roles || {}, i, q, col, st, pts, j;
  function res(r, sh) { if (!r || r === 'none') return null; var c = r === 'ink' ? S.line.ink : (colors && colors[r]) || roles[r] || (r.charAt(0) === '#' ? r : '#b79a6c'); return sh ? U.shade(c, sh) : c; }
  for (i = 0; i < part.paths.length; i++) { q = part.paths[i]; if (!!q.over !== !!over || (grp && (grp === 'back') !== !!q.back)) continue; pts = []; for (j = 0; j < q.p.length; j += 2) pts.push([q.p[j] * k, q.p[j + 1] * k]);
    st = { seed: 60 + i, lw: q.lw || 'fine' }; col = res(q.f, q.sh); if (col && q.c) st.fill = col; col = res(q.s, q.f ? 0 : q.sh); if (col) st.stroke = col; if (q.a != null) st.alpha = q.a; if (q.flat) st.flat = true; st.part = true; if (st.fill || st.stroke) g.shape(pts, !!q.c, st); } };
A.load = function (ids, cb) { var pend = 0, seen = Object.create(null); (ids || []).forEach(function (id) { id = id.split('@')[0]; if (seen[id]) return; seen[id] = true; var c = A.catalog[id]; if (A.all[id] || (c && !c.done)) return; if (c && c.parts) one(A.base + id + '/parts.js', id); one(A.base + id + '.js', id); }); function one(src, id) { pend++; var s = document.createElement('script'); s.src = src; s.onload = function () { if (--pend === 0 && cb) cb(); }; s.onerror = function () { fail('素材文件加载失败：' + src); if (--pend === 0 && cb) cb(); }; document.head.appendChild(s); } if (!pend && cb) cb(); };
function lightOnly(id) {
  return /^being\/(god-presence|angel-human|angel-of-lord|gabriel|michael|heavenly-host|cherub|seraph)$/.test(id);
}
function lightFigure(g,x,y,o) {
  var h = (o.H || 1.7) * (o.scale || 1), cy = y + h * .62;
  for (var i=8;i>0;i--) g.circle(x,cy,h*i*.058,{fill:i>3?'#ffce66':'#fffdf1',alpha:i>3?.12:.48,flat:true});
  return {head:[x,cy],hand:[x,cy],top:y+h,H:h};
}
function placeholder(name,c) {
  var d={name:name,kind:name.split('/')[0],terms:{zh:c.match||[],en:[c.en],ja:[c.ja]},todo:true};
  if (lightOnly(name)) { d.draw=lightFigure; d.todo=false; }
  else if (d.kind==='person' || d.kind==='being') {
    d.costume=BS.variant(name);
    if (d.kind==='being' || name==='person/jesus') d.costume.face='none';
  } else d.draw=function(){};
  return d;
}
A.get = function (name) { name = name.split('@')[0]; var d = A.all[name], c; if (!d) { c = A.catalog[name]; if (c && !c.done) d = A.all[name] = placeholder(name, c); else if (c) fail('素材还没有加载（场景的 assets 里漏了它）：' + name); else fail('没有登记的素材：' + name); } if (d) A.used[name] = 1; return d; };
A.draw = function (g, name, x, y, o) { var d = A.get(name), b; o = o || {}; if (d && d.kind === 'animal' && BS.proportion.name === 'chibi' && !g.raw) { BS.sticker(g, 0.26 * (o.scale || 1), function () { A.draw(g, name, x, y, o); }); return; } if (d && d.draw) d.draw(g, x, y, o); else if (d && (b = A.part(name, 'body'))) { g.push().translate(x, y).scale((o.facing < 0 ? -1 : 1) * (o.scale || 1), o.scale || 1); var sb = g.seedBase; g.seedBase = (o.seed || 0) * 37; A.drawPart(g, b, 1, o.colors, false); A.drawPart(g, b, 1, o.colors, true); g.seedBase = sb; g.pop(); } };
/* 按经文里的词找素材：先看已加载素材的词条，再看名录（中文用 match 词表，英文日文用名字）。返回编号，没画的也返回 */
A.byTerm = function (lang, word) { var out = [], k, c, lw = String(word).toLowerCase(); for (k in A.all) { var t = A.all[k].terms; if (t && t[lang] && t[lang].indexOf(word) >= 0) out.push(k); } for (k in A.catalog) { c = A.catalog[k]; if (out.indexOf(k) >= 0 || (c.exclude && c.exclude.indexOf(word) >= 0)) continue; if (lang === 'zh' ? (c.match && c.match.indexOf(word) >= 0) || c.zh === word : c[lang] && String(c[lang]).toLowerCase() === lw) out.push(k); } return out; };
A.list = function (kind) { var out = [], k; for (k in A.all) if (!kind || A.all[k].kind === kind) out.push(k); return out.sort(); };

/* ------------------------------------------------------------------ 绘图对象 */
function G(ctx, style, dpr) { this.ctx = ctx; this.style = style; this.kit = BS.kits[style.kit]; this.dpr = dpr || 1; this.m = [1, 0, 0, 1, 0, 0]; this.stack = []; this.px = 1; this.t = 0; this.seedBase = 0; }
var gp = G.prototype; BS.G = G;
gp.setView = function (v, W, H) { var k = W / v.w; this.m = [k, 0, 0, -k, W / 2 - v.x * k, H / 2 + v.y * k]; this.stack.length = 0; this.px = k; this.W = W; this.H = H; this.view = v; };
gp.push = function () { this.stack.push(this.m.slice(), this.px); return this; };
gp.pop = function () { this.px = this.stack.pop(); this.m = this.stack.pop(); return this; };
gp.translate = function (x, y) { var m = this.m; m[4] += m[0] * x + m[2] * y; m[5] += m[1] * x + m[3] * y; return this; };
gp.scale = function (sx, sy) { var m = this.m; if (sy == null) sy = sx; m[0] *= sx; m[1] *= sx; m[2] *= sy; m[3] *= sy; this.px *= Math.abs(sy); return this; };
gp.rotate = function (a) { var m = this.m, c = Math.cos(a), s = Math.sin(a), a0 = m[0], a1 = m[1]; m[0] = a0 * c + m[2] * s; m[1] = a1 * c + m[3] * s; m[2] = -a0 * s + m[2] * c; m[3] = -a1 * s + m[3] * c; return this; };
gp.pt = function (x, y) { var m = this.m; return [m[0] * x + m[2] * y + m[4], m[1] * x + m[3] * y + m[5]]; };
gp._tr = function (pts) { var out = new Array(pts.length), m = this.m, i, p; for (i = 0; i < pts.length; i++) { p = pts[i]; out[i] = [m[0] * p[0] + m[2] * p[1] + m[4], m[1] * p[0] + m[3] * p[1] + m[5]]; } return out; };
function pairs(a) { if (!a.length || typeof a[0] !== 'number') return a; var o = [], i; for (i = 0; i < a.length; i += 2) o.push([a[i], a[i + 1]]); return o; }
function st(s) { return typeof s === 'string' ? { fill: s } : (s || {}); }
/* 每个形状的抖动种子取自它在局部坐标里的位置，所以形状移动时线条不会乱跳 */
gp._seed = function (pts, s) { if (s.seed != null) return s.seed + this.seedBase; var p = pts[0], q = pts[pts.length >> 1]; return Math.round((p[0] * 7.3 + p[1] * 13.7 + q[0] * 3.1 + q[1] * 5.9) * 10) + pts.length + this.seedBase; };
gp.lw = function (s) { var v = s.lw; if (v == null) v = 'fine'; return typeof v === 'string' ? (this.style.line.widths[v] || 1) * this.dpr : v * this.px; };
gp.shape = function (pts, closed, s) {
  s = st(s); pts = pairs(pts); if (pts.length < 2) return this;
  if (this.raw) return this._raw(pts, closed, s);
  var seed = this._seed(pts, s), sp = this._tr(pts);
  if (s.cut) this.kit.cut(this, sp, s, seed); else if (s.fill && closed !== false) this.kit.fill(this, sp, s, seed);
  if (s.stroke) this.kit.stroke(this, sp, !!closed, s, seed);
  return this;
};
/* 不经过画风套件，直接平涂加线（Q 版贴纸用）。this.sil 有值时只画剪影：把形状按 grow 向外扩一圈，用来做白边和外描边 */
gp._raw = function (pts, closed, s) { var c = this.ctx, p = this._tr(pts), sil = this.sil, a = s.alpha == null ? 1 : s.alpha, fill = s.fill || (s.cut && this.style.cuts[s.cut] && this.style.cuts[s.cut].base), shut = !!closed;
  if (sil && a < 0.6) return this; c.save(); c.lineJoin = c.lineCap = 'round'; trace(c, p, shut);
  if (sil) { c.strokeStyle = c.fillStyle = sil.color; c.lineWidth = (s.stroke ? this.lw(s) : 0) + 2 * sil.grow; c.stroke(); if (fill && shut) c.fill(); }
  else { c.globalAlpha = a; if (fill && closed !== false) { c.fillStyle = fill; c.fill(); } if (s.stroke) { c.strokeStyle = s.stroke === true ? this.style.line.ink : s.stroke; c.lineWidth = this.lw(s); if (s.dash) c.setLineDash(s.dash.map(function (v) { return v * 1; })); c.stroke(); } }
  c.restore(); return this; };
gp.poly = function (pts, s) { return this.shape(pts, true, s); };
gp.polyline = function (pts, s) { s = st(s); if (!s.stroke) s = { stroke: s.fill || this.style.line.ink, lw: s.lw, alpha: s.alpha, dash: s.dash }; return this.shape(pts, false, s); };
gp.line = function (x0, y0, x1, y1, s) { return this.polyline([[x0, y0], [x1, y1]], s); };
gp.rect = function (x, y, w, h, s) { return this.shape([[x, y], [x + w, y], [x + w, y + h], [x, y + h]], true, s); };
gp.ellipse = function (x, y, rx, ry, s, rot) { var n = Math.max(10, Math.min(40, Math.round((rx + ry) * this.px * 0.6))), p = [], i, a, c = Math.cos(rot || 0), sn = Math.sin(rot || 0), ex, ey; for (i = 0; i < n; i++) { a = i / n * TAU; ex = Math.cos(a) * rx; ey = Math.sin(a) * ry; p.push([x + ex * c - ey * sn, y + ex * sn + ey * c]); } return this.shape(p, true, s); };
gp.circle = function (x, y, r, s) { return this.ellipse(x, y, r, r, s); };
gp.arc = function (x, y, r, a0, a1, s) { var n = Math.max(6, Math.round(Math.abs(a1 - a0) * r * this.px * 0.3)), p = [], i; for (i = 0; i <= n; i++) p.push([x + Math.cos(a0 + (a1 - a0) * i / n) * r, y + Math.sin(a0 + (a1 - a0) * i / n) * r]); return this.polyline(p, s); };
/* 过各点的平滑曲线（Catmull-Rom 采样） */
gp.spline = function (pts, s, closed) {
  pts = pairs(pts); var n = pts.length, out = [], i, j, p0, p1, p2, p3, t, t2, t3, last = closed ? n : n - 1;
  for (i = 0; i < last; i++) {
    p0 = pts[closed ? (i - 1 + n) % n : Math.max(0, i - 1)]; p1 = pts[i % n]; p2 = pts[(i + 1) % n]; p3 = pts[closed ? (i + 2) % n : Math.min(n - 1, i + 2)];
    for (j = 0; j < 8; j++) { t = j / 8; t2 = t * t; t3 = t2 * t; out.push([0.5 * (2 * p1[0] + (p2[0] - p0[0]) * t + (2 * p0[0] - 5 * p1[0] + 4 * p2[0] - p3[0]) * t2 + (3 * p1[0] - p0[0] - 3 * p2[0] + p3[0]) * t3), 0.5 * (2 * p1[1] + (p2[1] - p0[1]) * t + (2 * p0[1] - 5 * p1[1] + 4 * p2[1] - p3[1]) * t2 + (3 * p1[1] - p0[1] - 3 * p2[1] + p3[1]) * t3)]); }
  }
  if (!closed) out.push(pts[n - 1]);
  return this.shape(out, !!closed, s);
};
/* 二次曲线段：[起点, 控制点, 终点, 控制点, 终点…]，用于叶子、布料这类形状 */
gp.curve = function (pts, s, closed) { pts = pairs(pts); var out = [pts[0]], i, j, a, c, b, t; for (i = 0; i + 2 < pts.length; i += 2) { a = pts[i]; c = pts[i + 1]; b = pts[i + 2]; for (j = 1; j <= 8; j++) { t = j / 8; out.push([(1 - t) * (1 - t) * a[0] + 2 * t * (1 - t) * c[0] + t * t * b[0], (1 - t) * (1 - t) * a[1] + 2 * t * (1 - t) * c[1] + t * t * b[1]]); } } return this.shape(out, !!closed, s); };
gp.clip = function (pts, fn) { var c = this.ctx, sp = this._tr(pairs(pts)), i; c.save(); c.beginPath(); c.moveTo(sp[0][0], sp[0][1]); for (i = 1; i < sp.length; i++) c.lineTo(sp[i][0], sp[i][1]); c.closePath(); c.clip(); fn(this); c.restore(); return this; };
gp.text = function (str, x, y, o) {
  if (this.sil) return this; o = o || {}; var size = (o.size || 1) * this.px, c = this.ctx, p = this.pt(x, y), f = this.style.type;
  if (size < (o.minPx || 7) * this.dpr) return this; if (o.maxPx && size > o.maxPx * this.dpr) size = o.maxPx * this.dpr;
  c.save(); c.globalAlpha = o.alpha == null ? 1 : o.alpha; c.font = (o.title ? f.titleWeight + ' ' : '') + size + 'px ' + (o.title ? f.title : f.text)[BS.lang || 'zh']; c.textAlign = o.align || 'center'; c.textBaseline = 'middle';
  if (o.halo) { c.lineWidth = size * 0.28; c.strokeStyle = o.halo; c.lineJoin = 'round'; c.strokeText(str, p[0], p[1]); }
  c.fillStyle = o.color || this.style.line.ink; c.fillText(str, p[0], p[1]); c.restore(); return this;
};
/* 线性渐变色带（天空用）：自上而下若干条 */
gp.bands = function (y0, y1, top, bottom) { var c = this.ctx, a = this.pt(0, y0), b = this.pt(0, y1), gr = c.createLinearGradient(0, a[1], 0, b[1]); gr.addColorStop(0, bottom); gr.addColorStop(1, top); c.save(); c.fillStyle = gr; c.fillRect(0, Math.min(a[1], b[1]), this.W, Math.abs(a[1] - b[1])); c.restore(); return this; };

/* ------------------------------------------------------------------ 画风套件：ink（墨线水彩） */
function trace(c, p, closed) { var i; c.beginPath(); c.moveTo(p[0][0], p[0][1]); for (i = 1; i < p.length; i++) c.lineTo(p[i][0], p[i][1]); if (closed) c.closePath(); }
/* 沿路径重新取点，并按平滑噪声向两侧偏移，得到手抖的线 */
function wobble(p, closed, amp, step, freq, seed) {
  if (amp <= 0) return p; var out = [], n = p.length, cnt = closed ? n : n - 1, i, a, b, dx, dy, len, k, j, t, nx, ny, d, acc = 0;
  for (i = 0; i < cnt; i++) { a = p[i]; b = p[(i + 1) % n]; dx = b[0] - a[0]; dy = b[1] - a[1]; len = Math.sqrt(dx * dx + dy * dy); if (len < 0.01) continue; k = Math.max(1, Math.round(len / step)); nx = -dy / len; ny = dx / len;
    for (j = 0; j < k; j++) { t = j / k; d = (U.noise((acc + len * t) * freq, seed) - 0.5) * 2 * amp; out.push([a[0] + dx * t + nx * d, a[1] + dy * t + ny * d]); } acc += len; }
  if (!closed) { b = p[n - 1]; out.push([b[0], b[1]]); } return out.length > 1 ? out : p;
}
/* 二维平滑噪声（格点按 per 取模，做出来的贴图可以无缝平铺） */
function n2(x, y, per, seed) { var ix = Math.floor(x), iy = Math.floor(y), fx = x - ix, fy = y - iy, a, b, c2, d2; fx = fx * fx * (3 - 2 * fx); fy = fy * fy * (3 - 2 * fy); function h(i, j) { return U.hash(((i % per) + per) % per * 73 + ((j % per) + per) % per * 179, seed); } a = h(ix, iy); b = h(ix + 1, iy); c2 = h(ix, iy + 1); d2 = h(ix + 1, iy + 1); return a + (b - a) * fx + (c2 - a) * fy + (a - b - c2 + d2) * fx * fy; }
/* 水彩颗粒贴图：按 (ctx, dpr) 缓存 CanvasPattern 并支持锚定世界坐标，避免平移缩放产生“毛玻璃错位” */
var _mot = null, _motCache = typeof WeakMap === 'function' ? new WeakMap() : null;
function anchorPattern(pt, d, size, g) {
  if (!pt || !pt.setTransform) return;
  var ox = 0, oy = 0, span = size * d;
  if (g && g.pt) {
    var o = g.pt(0, 0);
    ox = ((o[0] % span) + span) % span;
    oy = ((o[1] % span) + span) % span;
  }
  pt.setTransform(new DOMMatrix().translate(ox, oy).scale(d));
}
function mottle(c, d, g) {
  if (!_mot) { var cv = document.createElement('canvas'), n = 256, x = cv.getContext('2d'), i, u, v2, k; cv.width = cv.height = n; var im = x.createImageData(n, n); for (i = 0; i < n * n; i++) { u = i % n; v2 = (i / n) | 0; k = 255 - 92 * (0.5 * n2(u / 32, v2 / 32, 8, 3) + 0.32 * n2(u / 9, v2 / 9, 28, 5) + 0.18 * U.hash(i, 7)); im.data[i * 4] = k; im.data[i * 4 + 1] = k - 3; im.data[i * 4 + 2] = k - 8; im.data[i * 4 + 3] = 255; } x.putImageData(im, 0, 0); _mot = cv; }
  var pt = _motCache ? _motCache.get(c) : null;
  if (!pt) { pt = c.createPattern(_mot, 'repeat'); if (_motCache) _motCache.set(c, pt); }
  anchorPattern(pt, d, 256, g);
  return pt;
}
/* 粗细有变化的线：逐段换线宽，开口的线两头收细 */
function varStroke(c, p, closed, lw, vary, seed, d) { var n = p.length, cnt = closed ? n : n - 1, acc = 0, tot = 0, i, a, b, len, w, ed; if (!closed) for (i = 0; i < cnt; i++) tot += Math.hypot(p[i + 1][0] - p[i][0], p[i + 1][1] - p[i][1]); for (i = 0; i < cnt; i++) { a = p[i]; b = p[(i + 1) % n]; len = Math.hypot(b[0] - a[0], b[1] - a[1]); w = lw * (1 - vary * 0.45 + vary * U.noise(acc * 0.03 / d, seed + 41)); if (!closed) { ed = Math.min(acc + len / 2, tot - acc - len / 2); w *= Math.min(1, 0.35 + ed / (lw * 5)); } c.lineWidth = w; c.beginPath(); c.moveTo(a[0], a[1]); c.lineTo(b[0], b[1]); c.stroke(); acc += len; } }
function extent(p) { var x0 = 1e9, y0 = 1e9, x1 = -1e9, y1 = -1e9, i; for (i = 0; i < p.length; i++) { if (p[i][0] < x0) x0 = p[i][0]; if (p[i][0] > x1) x1 = p[i][0]; if (p[i][1] < y0) y0 = p[i][1]; if (p[i][1] > y1) y1 = p[i][1]; } return [x0, y0, x1, y1]; }
function offscreen(g, e) { return e[2] < -20 || e[3] < -20 || e[0] > g.W + 20 || e[1] > g.H + 20; }
BS.kits.ink = {
  fill: function (g, p, s, seed) {
    var c = g.ctx, S = g.style, e = extent(p); if (offscreen(g, e)) return; var size = Math.max(e[2] - e[0], e[3] - e[1]), a = s.alpha == null ? 1 : s.alpha, w = S.wash, d = g.dpr;
    c.save(); c.globalAlpha = a;
    if (s.flat || size < 9 * d) { trace(c, p, true); c.fillStyle = s.fill; c.fill(); c.restore(); return; }
    var p1 = wobble(p, true, w.bleed * d, 7 * d, 0.05 / d, seed);
    trace(c, p1, true); c.fillStyle = U.mix(s.fill, S.paper.color, w.thin); c.fill();
    if (w.layers > 1 && size > 16 * d) { c.globalAlpha = a * w.alpha; trace(c, wobble(p, true, w.bleed * 2.2 * d, 9 * d, 0.031 / d, seed + 17), true); c.fillStyle = U.shade(s.fill, -w.deepen); c.fill(); }
    if (!s.plain && a > 0.5 && ((w.grain && size > 26 * d) || (w.shade && size > 11 * d))) { c.save(); trace(c, p1, true); c.clip(); c.globalCompositeOperation = 'multiply';
      if (w.grain && size > 26 * d) { c.globalAlpha = a * w.grain; c.fillStyle = mottle(c, d, g); c.fillRect(e[0] - 4, e[1] - 4, e[2] - e[0] + 8, e[3] - e[1] + 8); }
      if (w.shade && !s.noShade && size < 900 * d) { var gr = c.createLinearGradient(e[0], e[1], e[0] + (e[2] - e[0]) * 0.45, e[3]); gr.addColorStop(0, 'rgba(255,255,255,1)'); gr.addColorStop(0.45, 'rgba(255,255,255,1)'); gr.addColorStop(1, U.mix('#ffffff', U.shade(s.fill, -0.5), w.shade)); c.globalAlpha = a; c.fillStyle = gr; c.fillRect(e[0] - 4, e[1] - 4, e[2] - e[0] + 8, e[3] - e[1] + 8); }
      c.restore(); }
    if (w.edge > 0 && !s.stroke) { c.globalAlpha = a * w.edge; trace(c, p1, true); c.strokeStyle = U.shade(s.fill, -0.35); c.lineWidth = 1.4 * d; c.lineJoin = 'round'; c.stroke(); }
    c.restore();
  },
  stroke: function (g, p, closed, s, seed) {
    var c = g.ctx, L = g.style.line, e = extent(p); if (offscreen(g, e)) return; var d = g.dpr, lw = g.lw(s), size = Math.max(e[2] - e[0], e[3] - e[1]), a = s.alpha == null ? 1 : s.alpha;
    var amp = (s.flat || size < 8 * d) ? 0 : L.jitter * d * Math.min(1, size / (40 * d) + 0.35);
    c.save(); c.lineCap = s.cap || 'round'; c.lineJoin = 'round'; c.strokeStyle = s.stroke === true ? L.ink : s.stroke; c.globalAlpha = a; c.lineWidth = lw;
    if (s.dash) c.setLineDash(s.dash.map(function (v) { return v * d; }));
    var wp = wobble(p, closed, amp, L.step * d, L.freq / d, seed + 3);
    if (L.vary && a >= 1 && !s.dash && amp > 0 && size > 14 * d) varStroke(c, wp, closed, lw, L.vary, seed, d); else { trace(c, wp, closed); c.stroke(); }
    if (L.redraw > 0 && amp > 0 && !s.dash && size > 26 * d) { c.globalAlpha = a * L.redraw; c.lineWidth = Math.max(0.5 * d, lw * 0.55); trace(c, wobble(p, closed, amp * 1.7, L.step * 1.6 * d, L.freq * 0.7 / d, seed + 29), closed); c.stroke(); }
    c.restore();
  },
  /* 剖面：底色加材料花纹，花纹锚在世界坐标上 */
  cut: function (g, p, s, seed) {
    var c = g.ctx, def = g.style.cuts[s.cut], e = extent(p), d = g.dpr, i, x, y; if (!def) { fail('没有这种剖面花纹：' + s.cut); return; } if (offscreen(g, e)) return;
    this.fill(g, p, { fill: def.base, alpha: s.alpha, noShade: true }, seed);
    var gap = (def.gap || 9) * d * U.clamp(g.px / (12 * d), 0.6, 2.2), o = g.pt(0, 0); if (gap < 4 * d) return;
    c.save(); trace(c, p, true); c.clip(); c.strokeStyle = def.mark; c.fillStyle = def.mark; c.lineWidth = 0.9 * d; c.globalAlpha = def.alpha || 0.75; c.beginPath();
    var x0 = e[0] - ((e[0] - o[0]) % gap + gap) % gap - gap, y0 = e[1] - ((e[1] - o[1]) % gap + gap) % gap - gap, h = e[3] - e[1] + gap * 2, ix, iy;
    if (def.kind === 'ticks') { c.lineWidth = 1.0 * d; c.lineCap = 'round'; for (y = y0, iy = 0; y < e[3] + gap; y += gap, iy++) for (x = x0 - (iy % 2) * gap * 0.5, ix = 0; x < e[2] + gap; x += gap, ix++) { var cx = Math.round((x - o[0]) / gap * 2), cy = Math.round((y - o[1]) / gap), r1 = U.hash(cx * 31 + cy * 57, 5), r2 = U.hash(cx * 13 + cy * 91, 6), k2, nn = 1 + Math.floor(r1 * 2.6); if (r2 < 0.18) continue; for (k2 = 0; k2 < nn; k2++) { var bx = x + r1 * gap * 0.5 + k2 * gap * 0.2, by = y + r2 * gap * 0.5 + k2 * gap * 0.06, L3 = gap * (0.34 + r2 * 0.3); c.moveTo(bx, by + L3); c.lineTo(bx + L3 * 0.55, by); if (k2 === 0 && r1 > 0.55) c.lineTo(bx + L3 * 1.15, by + L3 * 0.12); } } c.stroke(); }
    else if (def.kind === 'diag') { for (x = x0 - h; x < e[2] + gap; x += gap) { c.moveTo(x, y0); c.lineTo(x + h, y0 + h); } c.stroke(); }
    else if (def.kind === 'broken') { for (y = y0, iy = 0; y < e[3] + gap; y += gap, iy++) for (x = x0, ix = 0; x < e[2] + gap; x += gap * 2.2, ix++) { var r = U.hash(Math.round((x - o[0]) / gap) * 31 + Math.round((y - o[1]) / gap), 5); c.moveTo(x + r * gap, y + r * 2); c.lineTo(x + r * gap + gap * (0.6 + r), y + r * 2 + (r - 0.5) * 2 * d); } c.stroke(); }
    else { for (y = y0; y < e[3] + gap; y += gap) for (x = x0; x < e[2] + gap; x += gap) { var q = U.hash(Math.round((x - o[0]) / gap) * 17 + Math.round((y - o[1]) / gap), 9), rr = def.kind === 'pebble' ? (1.2 + q * 1.6) * d : 0.9 * d; c.moveTo(x + q * gap + rr, y + (1 - q) * gap * 0.7); c.arc(x + q * gap, y + (1 - q) * gap * 0.7, rr, 0, TAU); } if (def.kind === 'pebble') c.stroke(); else c.fill(); }
    c.restore();
  },
  paper: function (ctx, W, H, S, dpr) {
    if (!S.paper.grain) return; var key = S.name + dpr, t = this._tile;
    if (!t || t.key !== key) { var cv = document.createElement('canvas'), n = 160, x, i; cv.width = cv.height = n; x = cv.getContext('2d'); var im = x.createImageData(n, n), v; for (i = 0; i < n * n; i++) { v = 255 - 105 * (0.4 * n2((i % n) / 40, ((i / n) | 0) / 40, 4, 11) + 0.3 * n2((i % n) / 10, ((i / n) | 0) / 10, 16, 12) + 0.3 * U.hash(i, 3)); im.data[i * 4] = im.data[i * 4 + 1] = im.data[i * 4 + 2] = v; im.data[i * 4 + 3] = 255; } x.putImageData(im, 0, 0); t = this._tile = { key: key, cv: cv }; }
    ctx.save(); ctx.globalAlpha = S.paper.grain; ctx.globalCompositeOperation = 'multiply'; ctx.fillStyle = ctx.createPattern(t.cv, 'repeat'); ctx.fillRect(0, 0, W, H); ctx.restore();
  }
};
/* 画风套件：flat（平涂色块加投影），用来证明画风可以整套更换 */
BS.kits.flat = {
  fill: function (g, p, s) { var c = g.ctx, e = extent(p); if (offscreen(g, e)) return; c.save(); c.globalAlpha = s.alpha == null ? 1 : s.alpha; var big = Math.max(e[2] - e[0], e[3] - e[1]) > 30 * g.dpr; if (big && !s.flat && g.style.shadow) { c.shadowColor = g.style.shadow.color; c.shadowBlur = g.style.shadow.blur * g.dpr; c.shadowOffsetY = g.style.shadow.dy * g.dpr; } trace(c, p, true); c.fillStyle = s.fill; c.fill(); c.restore(); },
  stroke: function (g, p, closed, s) { var c = g.ctx, e = extent(p); if (offscreen(g, e)) return; c.save(); c.globalAlpha = (s.alpha == null ? 1 : s.alpha) * g.style.line.alpha; c.lineCap = 'round'; c.lineJoin = 'round'; c.strokeStyle = s.stroke === true ? g.style.line.ink : s.stroke; c.lineWidth = g.lw(s); if (s.dash) c.setLineDash(s.dash.map(function (v) { return v * g.dpr; })); trace(c, p, closed); c.stroke(); c.restore(); },
  cut: function (g, p, s) { var def = g.style.cuts[s.cut]; if (def) this.fill(g, p, { fill: def.base, alpha: s.alpha }); },
  paper: function () {}
};

/* 画风套件：papercut（层叠剪纸，写实定稿 R1）。支持 elev 海拔投影倍率（0 关闭远景投影，>1 加强前景立体感）与世界坐标锚定纸纹。 */
var _fib = null, _fibCache = typeof WeakMap === 'function' ? new WeakMap() : null;
function fibre(c, d, g) {
  if (!_fib) { var cv = document.createElement('canvas'), n = 128, x = cv.getContext('2d'), i, u, v2, k; cv.width = cv.height = n; var im = x.createImageData(n, n); for (i = 0; i < n * n; i++) { u = i % n; v2 = (i / n) | 0; k = 255 - 70 * (0.45 * n2(u / 2.2, v2 / 13, 9, 21) + 0.3 * n2(u / 15, v2 / 2.5, 8, 22) + 0.25 * U.hash(i, 23)); im.data[i * 4] = k; im.data[i * 4 + 1] = k - 2; im.data[i * 4 + 2] = k - 6; im.data[i * 4 + 3] = 255; } x.putImageData(im, 0, 0); _fib = cv; }
  var pt = _fibCache ? _fibCache.get(c) : null;
  if (!pt) { pt = c.createPattern(_fib, 'repeat'); if (_fibCache) _fibCache.set(c, pt); }
  anchorPattern(pt, d, 128, g);
  return pt;
}
BS.fibrePattern = fibre;
BS.kits.papercut = {
  fill: function (g, p, s) {
    var c = g.ctx, P = g.style.sheet, e = extent(p); if (offscreen(g, e)) return; var d = g.dpr, size = Math.max(e[2] - e[0], e[3] - e[1]), a = s.alpha == null ? 1 : s.alpha, elev = s.elev == null ? 1 : s.elev;
    var sheet = !s.plain && a > 0.6 && size > P.min * d && !s.flat;
    c.save(); c.globalAlpha = a; trace(c, p, true); c.fillStyle = s.fill;
    if (sheet && elev > 0) { c.shadowColor = P.shadow; c.shadowBlur = P.blur * d * elev; c.shadowOffsetX = P.dx * d * elev; c.shadowOffsetY = P.dy * d * elev; }
    c.fill();
    if (sheet) { c.shadowColor = 'rgba(0,0,0,0)'; c.shadowBlur = 0; c.shadowOffsetX = c.shadowOffsetY = 0;
      if (P.grain && size > 22 * d) { c.globalCompositeOperation = 'multiply'; c.globalAlpha = a * P.grain; c.fillStyle = fibre(c, d, g); c.fill(); c.globalCompositeOperation = 'source-over'; }
      if (P.rim && size > 14 * d) { c.globalAlpha = a * P.rim; c.strokeStyle = '#fffaf0'; c.lineWidth = 0.9 * d; c.lineJoin = 'round'; c.stroke(); } }
    c.restore();
  },
  stroke: function (g, p, closed, s) {
    if (s.fill && closed) return; var L = g.style.line, thick = typeof s.lw === 'number' || s.keep; if (s.part && !thick) return;
    var c = g.ctx, e = extent(p), a = (s.alpha == null ? 1 : s.alpha) * (thick ? 1 : L.detail); if (a < 0.02 || offscreen(g, e)) return;
    c.save(); c.globalAlpha = a; c.lineCap = s.cap || 'round'; c.lineJoin = 'round'; c.strokeStyle = s.stroke === true ? L.ink : s.stroke; c.lineWidth = g.lw(s); if (s.dash) c.setLineDash(s.dash.map(function (v) { return v * g.dpr; })); trace(c, p, closed); c.stroke(); c.restore();
  },
  cut: function (g, p, s, seed) {
    var def = g.style.cuts && g.style.cuts[s.cut]; if (!def) return;
    var savedFill = this.fill;
    this.fill = function (gg, pp, ss, sd) { return savedFill.call(BS.kits.papercut, gg, pp, Object.assign({ elev: s.elev == null ? 0.45 : s.elev }, ss), sd); };
    try { BS.kits.ink.cut.call(this, g, p, s, seed); } finally { this.fill = savedFill; }
  },
  paper: function (ctx, W, H, S, dpr) { BS.kits.ink.paper.call(BS.kits.ink, ctx, W, H, S, dpr); }
};

/* ------------------------------------------------------------------ 人物 */
/* 姿势：返回 {legF:[大腿角,屈膝], legB, armF:[上臂角,屈肘], armB, lean, head, rot, sit}。
   角度以“垂直向下”为 0，朝面向的方向为正。脚、膝会自动落到地面上。 */
var P = BS.poses;
function base() { return { legF: [0.04, 0], legB: [-0.04, 0], armF: [0.1, 0.15], armB: [-0.06, 0.12], lean: 0, head: 0, rot: 0 }; }
P.stand = function (t, ph, sd) { var p = base(); p.lean = 0.01 * Math.sin(t * 1.3 + sd); return p; };
P.walk = function (t, ph) { var p = base(), s = Math.sin(ph), c = Math.cos(ph); p.legF = [0.48 * s, 0.75 * Math.max(0, -c) * (s < 0 ? 0.4 : 1) + 0.05]; p.legB = [-0.48 * s, 0.75 * Math.max(0, c) * (s > 0 ? 0.4 : 1) + 0.05]; p.armF = [-0.42 * s, 0.3]; p.armB = [0.42 * s, 0.3]; p.lean = 0.07; p.bob = Math.abs(c) * 0.02; return p; };
P.run = function (t, ph) { var p = P.walk(t, ph * 1.3); p.legF[0] *= 1.6; p.legB[0] *= 1.6; p.armF = [-0.9 * Math.sin(ph * 1.3), 1.3]; p.armB = [0.9 * Math.sin(ph * 1.3), 1.3]; p.lean = 0.26; return p; };
P.talk = function (t, ph, sd) { var p = base(); p.armF = [0.85 + 0.18 * Math.sin(t * 2.6 + sd), 0.95 + 0.2 * Math.sin(t * 3.7 + sd)]; p.head = 0.05 * Math.sin(t * 2 + sd); return p; };
P.listen = function (t, ph, sd) { var p = base(); p.armF = [0.35, 1.5]; p.armB = [0.3, 1.4]; p.head = 0.08; p.lean = 0.03; return p; };
P.point = function () { var p = base(); p.armF = [1.42, 0.06]; return p; };
P.pointUp = function () { var p = base(); p.armF = [2.45, 0.08]; p.head = 0.4; p.lean = -0.05; return p; };
P.lookup = function () { var p = base(); p.head = 0.45; p.lean = -0.06; p.armF = [0.5, 1.2]; return p; };
P.reach = function (t, ph, sd) { var p = base(), k = 0.08 * Math.sin(t * 2.2 + sd); p.lean = 0.36; p.armF = [1.15 + k, 0.2]; p.armB = [0.95 - k, 0.3]; p.legF = [0.25, 0.1]; p.legB = [-0.22, 0.2]; return p; };
P.kneel = function () { var p = base(); p.legF = [1.45, 1.5]; p.legB = [0.02, 1.52]; p.lean = 0.06; return p; };
P.pray = function () { var p = base(); p.armF = [0.95, 1.55]; p.armB = [0.9, 1.6]; p.head = -0.25; return p; };
P.bow = function () { var p = base(); p.lean = 0.95; p.head = -0.2; p.armF = [0.2, 0.1]; p.armB = [0.1, 0.1]; return p; };
P.sit = function () { var p = base(); p.legF = [1.42, 0.25]; p.legB = [1.25, 0.75]; p.lean = -0.08; p.armF = [0.7, 0.5]; p.armB = [0.5, 0.4]; p.sit = true; return p; };
P.crouch = function () { var p = base(); p.legF = [1.25, 2.15]; p.legB = [0.95, 2.2]; p.lean = 0.42; p.armF = [0.75, 0.35]; p.armB = [0.6, 0.3]; return p; };
P.lie = function () { var p = base(); p.rot = PI / 2; p.legF = [0.05, 0]; p.legB = [-0.02, 0.05]; p.armF = [0.15, 0.1]; p.armB = [-0.05, 0.1]; return p; };
P.sleep = function () { var p = P.lie(); p.closed = true; return p; };
P.carry = function () { var p = base(); p.armF = [0.75, 1.25]; p.armB = [0.7, 1.2]; return p; };
P.haul = function (t, ph, sd) { var p = base(), k = 0.06 * Math.sin(t * 5 + sd); p.lean = -0.24 + k; p.armF = [1.2, 0.1]; p.armB = [1.05, 0.15]; p.legF = [0.42, 0.1]; p.legB = [-0.36, 0.3]; return p; };
P.lift = function () { var p = base(); p.armF = [2.6, 0.2]; p.armB = [2.5, 0.25]; return p; };
P.lean = function () { var p = base(); p.lean = 0.12; p.armF = [0.9, 0.85]; p.legF = [0.16, 0]; return p; };
P.wave = function (t, ph, sd) { var p = base(); p.armF = [2.55 + 0.3 * Math.sin(t * 6 + sd), 0.4]; return p; };
/* 组合姿势 'kneel+pray'：下半身和重心取前一个，手臂和头取后一个 */
BS.pose = function (name, t, ph, sd) {
  var parts = (name || 'stand').split('+'), f = P[parts[0]], p, q; if (!f) { fail('没有这个姿势：' + parts[0]); f = P.stand; }
  p = f(t, ph, sd || 0);
  if (parts[1]) { if (!P[parts[1]]) fail('没有这个姿势：' + parts[1]); else { q = P[parts[1]](t, ph, sd || 0); p.armF = q.armF; p.armB = q.armB; p.head = q.head; if (q.closed) p.closed = true; } }
  return p;
};
function ang(a, len) { return [Math.sin(a) * len, -Math.cos(a) * len]; }
function add(a, b) { return [a[0] + b[0], a[1] + b[1]]; }
function rot(p, a) { var c = Math.cos(a), s = Math.sin(a); return [p[0] * c + p[1] * s, -p[0] * s + p[1] * c]; }
var FACES = { calm: 1, smile: 1, worried: 1, surprised: 1, pray: 1, lookup: 1 };
/* 画一个人。o: {costume, pose, facing, face, prop, back(背上的东西), ph, seed, heads, H} */
BS.figure = function (g, x, y, o) {
  var S = g.style, co = o.costume || {}, heads = o.heads || ((S.heads || BS.proportion.heads) - (co.youth ? 0.5 : 0)), H = (o.H || co.H || 1.7) * (co.build || 1) * BS.proportion.scale;
  var identity = (o.asset || '').split('@')[0];
  if (lightOnly(identity)) return lightFigure(g, x, y, o);
  if (identity === 'person/jesus' || identity === 'being/jesus') co = Object.assign({}, co, { face: 'none' });
  var pose = typeof o.pose === 'string' ? BS.pose(o.pose, g.t, o.ph || 0, o.seed || 0) : (o.pose || base());
  if (BS.proportion.name === 'chibi' && !o.heads) {
    var pk = BS.partPack || 'default';
    var custom = o.asset && (A.part(o.asset, 'head', true, pk) || A.part(o.asset, 'torso', false, pk));
    var packHasCustom = pk !== 'default' && pk !== 'svg-parts' && o.asset && A.packParts[pk] && A.packParts[pk][o.asset.split('@')[0]] && custom;
    if (o.forcePortrait) return BS.portrait(g, x, y, o, co, pose);
    if (o.useParts || pk === 'svg-parts' || packHasCustom) return figureQ(g, x, y, o, co, pose);
    if (BS.portrait && (co.portrait || !custom)) return BS.portrait(g, x, y, o, co, pose);
    return figureQ(g, x, y, o, co, pose);
  }
  var ov = S.kit === 'papercut' ? 1 : 0.86, dot = S.face === 'dot';
  var hr = H / heads / 2, B = H - 2 * hr, hh = B * (heads < 4 ? 0.42 : 0.52), tl = B - hh, th = hh / 2, ua = B * (heads < 4 ? 0.2 : 0.21), limb = H * (heads < 4 ? 0.078 : 0.058), INK = S.line.ink;
  if (H * g.px < 5 * g.dpr) { g.rect(x - H * 0.12, y, H * 0.24, H, { fill: co.garment || '#b79a6c', flat: true }); return; }
  /* 关节（以髋为原点） */
  var kF = ang(pose.legF[0], th), fF = add(kF, ang(pose.legF[0] - pose.legF[1], th)), kB = ang(pose.legB[0], th), fB = add(kB, ang(pose.legB[0] - pose.legB[1], th));
  var sh = [Math.sin(pose.lean) * tl, Math.cos(pose.lean) * tl], hd = add(sh, [Math.sin(pose.lean + pose.head * 0.3) * hr * (heads < 4 ? 1.05 : 1.3) + hr * 0.12, Math.cos(pose.lean) * hr * (heads < 4 ? 1.05 : 1.3)]);
  var aF = pose.armF[0] + pose.lean * 0.5, eF = add(sh, ang(aF, ua)), hF = add(eF, ang(aF + pose.armF[1], ua)), aB = pose.armB[0] + pose.lean * 0.5, eB = add(sh, ang(aB, ua)), hB = add(eB, ang(aB + pose.armB[1], ua));
  var pts = [kF, fF, kB, fB, sh, hd, eF, hF, eB, hB, [0, 0]], i, r = pose.rot || 0;
  if (r) for (i = 0; i < pts.length; i++) { var q = rot(pts[i], r); pts[i][0] = q[0]; pts[i][1] = q[1]; }
  var low = Math.min(kF[1], fF[1], kB[1], fB[1]) - limb * 0.5; if (pose.sit) low = Math.min(low, -limb * 1.3); if (r) low = Math.min(low, sh[1] - limb * 1.5, -limb * 1.4, hd[1] - hr);
  var f = o.facing < 0 ? -1 : 1, hipY = -low + (pose.bob || 0) * H;
  g.push().translate(x, y + hipY).scale(f, 1); var sb = g.seedBase; g.seedBase = (o.seed || 0) * 101;
  function ux0() { return H * (heads < 4 ? 0.13 : 0.085) * (1 + (co.girth || 0)); }
  function seg(a, b, col, w) { g.polyline([a, b], { stroke: INK, lw: w + 1.6 * g.dpr / g.px, flat: true }); g.polyline([a, b], { stroke: col, lw: w, flat: true }); }
  /* 肢体：两段，由粗到细，关节处是圆的。先画描边再盖一遍色，里面就没有接缝线 */
  function quadOf(a, b, wa, wb) { var dx = b[0] - a[0], dy = b[1] - a[1], L = Math.sqrt(dx * dx + dy * dy) || 1, nx = -dy / L, ny = dx / L; return [[a[0] + nx * wa, a[1] + ny * wa], [b[0] + nx * wb, b[1] + ny * wb], [b[0] - nx * wb, b[1] - ny * wb], [a[0] - nx * wa, a[1] - ny * wa]]; }
  function seg3(a, b, c2, col, w, k0, k2) { var w0 = w * 0.5 * (k0 || 1.15), w1 = w * 0.5 * 0.95, w2 = w * 0.5 * (k2 || 0.72), st = { fill: col, stroke: INK, lw: 'fine', flat: true }, fl = { fill: col, flat: true }; g.poly(quadOf(a, b, w0, w1), st); g.poly(quadOf(b, c2, w1, w2), st); g.circle(b[0], b[1], w1, st); g.circle(a[0], a[1], w0, st); g.poly(quadOf(a, b, w0 * ov, w1 * ov), fl); g.poly(quadOf(b, c2, w1 * ov, w2 * ov), fl); g.circle(b[0], b[1], w1 * ov, fl); g.circle(a[0], a[1], w0 * ov, fl); }
  var skin = co.skin || '#c68a5c', gar = co.garment || '#b79a6c', sleeve = U.shade(gar, -0.12), long = co.cut !== 'tunic', bare = co.legs === 'bare' || !long;
  g.ellipse(0, -hipY, H * 0.16, H * 0.016, { fill: INK, alpha: 0.16, flat: true });
  function foot(ft, col) { g.curve([[ft[0] - limb * 0.45, ft[1] - limb * 0.45], [ft[0] + limb * 0.5, ft[1] + limb * 0.3], [ft[0] + limb * 1.55, ft[1] - limb * 0.2], [ft[0] + limb * 1.7, ft[1] - limb * 0.55], [ft[0] - limb * 0.45, ft[1] - limb * 0.55]], { fill: col, stroke: INK, lw: 'hair', flat: true }, true); }
  /* 后臂、两腿 */
  var shB = [sh[0] - ux0() * 0.35, sh[1] - limb * 0.2], shF = [sh[0] + ux0() * 0.2, sh[1] - limb * 0.2];
  seg3(shB, eB, hB, co.sleeves === 'short' ? U.shade(skin, -0.1) : sleeve, limb * (co.sleeves === 'short' ? 1 : 1.25));
  seg3([0, 0], kB, fB, bare ? U.shade(skin, -0.1) : U.shade(gar, -0.2), limb * 1.25, 1.3, 0.62); seg3([0, 0], kF, fF, bare ? skin : U.shade(gar, -0.1), limb * 1.25, 1.3, 0.62);
  if (!r && !pose.sit) { foot(fB, U.shade(skin, -0.1)); foot(fF, skin); if (co.shoes && co.shoes !== 'none') { g.line(fB[0] - limb * 0.4, fB[1] - limb * 0.5, fB[0] + limb * 1.6, fB[1] - limb * 0.5, { stroke: co.shoes, lw: limb * 0.3, flat: true }); g.line(fF[0] - limb * 0.4, fF[1] - limb * 0.5, fF[0] + limb * 1.6, fF[1] - limb * 0.5, { stroke: co.shoes, lw: limb * 0.3, flat: true }); g.line(fF[0] + limb * 0.5, fF[1] - limb * 0.5, fF[0] + limb * 0.1, fF[1] + limb * 0.4, { stroke: co.shoes, lw: limb * 0.22, flat: true }); } }
  /* 衣服：从肩到下摆的弧形剪纸长袍，保留真实下摆与肩线过渡，兼顾 torso.svg 挂接 */
  var hemL = long ? 1.5 : 0.92, w = H * (heads < 4 ? 0.13 : 0.085) * (1 + (co.girth || 0));
  function along(k, ft, d) { return d <= 1 ? [k[0] * d, k[1] * d] : [k[0] + (ft[0] - k[0]) * (d - 1), k[1] + (ft[1] - k[1]) * (d - 1)]; }
  var h1 = along(kF, fF, hemL), h2 = along(kB, fB, hemL), front = h1[0] > h2[0] ? h1 : h2, back = h1[0] > h2[0] ? h2 : h1, ux = Math.cos(pose.lean + r), uy = -Math.sin(pose.lean + r);
  var body = [[sh[0] - ux * w * 0.92, sh[1] - uy * w * 0.92], [sh[0] + ux * w * 0.92, sh[1] + uy * w * 0.92], [ux * w * 1.12, uy * w * 1.12], [front[0] + ux * w * 1.18, front[1] + uy * w * 0.6], [back[0] - ux * w * 1.18, back[1] - uy * w * 0.6], [-ux * w * 1.12, -uy * w * 1.12]];
  var bodyCurve = [
    [sh[0] - ux * w * 0.92, sh[1] - uy * w * 0.92],
    [sh[0], sh[1] + limb * 0.25],
    [sh[0] + ux * w * 0.92, sh[1] + uy * w * 0.92],
    [ux * w * 1.12, uy * w * 1.12],
    [front[0] + ux * w * 1.18, front[1] + uy * w * 0.6],
    [(front[0] + back[0]) * 0.5, (front[1] + back[1]) * 0.5 - limb * 0.2],
    [back[0] - ux * w * 1.18, back[1] - uy * w * 0.6],
    [-ux * w * 1.12, -uy * w * 1.12]
  ];
  g.spline(bodyCurve, { fill: gar, stroke: INK, lw: 'fine', seed: 1 }, true);
  function bl(a, b, k) { return [a[0] + (b[0] - a[0]) * k, a[1] + (b[1] - a[1]) * k]; }
  if (H * g.px > 34 * g.dpr) {
    /* 背光的一侧、衣褶、下摆的边、领口细节 */
    g.poly([body[0], bl(body[0], body[1], 0.34), bl(body[5], body[2], 0.3), bl(body[4], body[3], 0.26), body[4], body[5]], { fill: U.shade(gar, -0.22), alpha: 0.42, flat: true });
    if (dot) {
      [0.28,0.56,0.78].forEach(function (k,n) {
        var a=bl(body[5],body[2],k), b=bl(body[4],body[3],k-.09), c=bl(body[4],body[3],k+.045);
        g.poly([bl(a,b,.08+n*.1),b,c],{fill:U.shade(gar,n===1?.12:-.17),flat:true});
      });
    } else [0.36, 0.6, 0.82].forEach(function (k, n) { var a = bl(body[5], body[2], k), b = bl(body[4], body[3], k * 0.9 + 0.06); g.curve([bl(a, b, 0.08 + n * 0.1), [(a[0] + b[0]) / 2 + w * 0.16 * (n - 1), (a[1] + b[1]) / 2], bl(a, b, 0.93)], { stroke: U.shade(gar, -0.38), lw: 'hair', alpha: 0.75, seed: 21 + n }); });
    g.polyline([bl(body[4], body[5], 0.07), bl(body[3], body[2], 0.07)], { stroke: co.trim || U.shade(gar, -0.3), lw: limb * 0.28, alpha: 0.8, flat: true });
    g.curve([bl(body[0], body[1], 0.25), [sh[0] + ux * w * 0.1, sh[1] - tl * 0.14], bl(body[0], body[1], 0.9)], { stroke: U.shade(gar, -0.4), lw: 'hair', seed: 25 });
  }
  if (co.belt) { g.polyline([[-ux * w * 1.1, -uy * w * 1.1 + tl * 0.12], [ux * w * 1.1, uy * w * 1.1 + tl * 0.12]], { stroke: co.belt, lw: limb * 0.55, flat: true }); g.polyline([[ux * w * 0.55, uy * w * 0.55 + tl * 0.12], [ux * w * 0.62, uy * w * 0.6 - th * 0.42], [ux * w * 0.8, uy * w * 0.6 - th * 0.5]], { stroke: co.belt, lw: limb * 0.3, flat: true }); }
  /* 繸子（民 15:38-39）：衣服下摆的两个角各一束，中间一根蓝细带子 */
  if (co.tassels) [body[3], body[4]].forEach(function (c0) { var tc = co.tassels === true ? '#efe6d0' : co.tassels, j; for (j = -1; j <= 1; j++) g.line(c0[0], c0[1] + limb * 0.1, c0[0] + j * limb * 0.24, c0[1] - limb * 1.15, { stroke: j === 0 ? '#3f5f9f' : tc, lw: limb * 0.14, flat: true }); g.circle(c0[0], c0[1] + limb * 0.05, limb * 0.2, { fill: tc, flat: true }); });
  var roleC = { skin: skin, hair: co.hair || '#2b2320', beard: co.beardColor || co.hair || '#2b2320', garment: gar, head: co.headColor || '#e6dcc2', band: co.band || '#6b3f28', belt: co.belt || '#6b3f28', cape: co.cape || U.shade(gar, -0.25), accent: co.accent || co.band || '#a4492f', shoe: co.shoes || '#8a5a36' }, pTorso = o.asset && A.part(o.asset, 'torso'), pHead = o.asset && A.part(o.asset, 'head');
  if (pTorso) { g.push().translate(sh[0], sh[1]).rotate(-(pose.lean + r)); A.drawPart(g, pTorso, tl, roleC, false); A.drawPart(g, pTorso, tl, roleC, true); g.pop(); }
  else if (co.cape) g.spline([[sh[0] - ux * w * 0.9, sh[1] - uy * w * 0.9], [sh[0] - ux * w * 0.15, sh[1] + hr * 0.22], [sh[0] + ux * w * 0.2, sh[1] - tl * 0.25], [-ux * w * 1.48, -uy * w * 1.4 - th * 0.52], [-ux * w * 1.25, -uy * w + tl * 0.1]], { fill: co.cape, stroke: INK, lw: 'hair', seed: 2 }, true);
  if (o.back) o.back(g, [sh[0] - ux * w * 1.6, sh[1] - tl * 0.35], H);
  /* 脖子 */
  if (co.halo) { var hl = co.halo === true ? '#e8c860' : co.halo; g.circle(hd[0], hd[1], hr * 1.75, { fill: hl, alpha: 0.36, flat: true }); g.circle(hd[0], hd[1], hr * 1.75, { stroke: hl, lw: hr * 0.1, alpha: 0.6, flat: true }); }
  var chibi = heads < 4, nk = hr * (chibi ? 0.3 : 0.36);
  g.poly(quadOf([sh[0] + nk * 0.2, sh[1] - nk * 0.3], [hd[0] - hr * 0.12, hd[1] - hr * 0.55], nk * 1.05, nk * 0.9), { fill: U.shade(skin, -0.08), stroke: INK, lw: 'hair', flat: true });
  /* 头：侧脸轮廓（前额、鼻子、嘴、下巴），再加耳朵、头发或头巾、胡须 */
  var tilt = pose.head, hairC = co.hair || '#2b2320', hs = co.hairStyle || (co.headwear ? 'short' : 'short'), hw = co.headwear, hc = co.headColor || '#e6dcc2', nz = chibi ? 0.45 : 1, hairS = { fill: hairC, stroke: INK, lw: 'hair', seed: 7 };
  function P(a) { return a.map(function (q) { return [q[0] * hr, q[1] * hr]; }); }
  g.push().translate(hd[0], hd[1]).rotate(-r + tilt * 0.6);
  if (pHead) A.drawPart(g, pHead, hr, roleC, false); else {
  if (hw === 'scarf') g.spline(P([[-0.2, 0.9], [-1.0, 0.5], [-1.22, -0.5], [-1.05, -1.7], [-0.55, -2.0], [-0.2, -1.5], [-0.3, -0.5]]), { fill: U.shade(hc, -0.1), stroke: INK, lw: 'hair', seed: 3 }, true);
  else if (hw === 'veil') g.spline(P([[0.2, 1.05], [-0.9, 0.7], [-1.25, -0.6], [-1.2, -2.3], [-0.5, -2.6], [-0.1, -1.6], [-0.2, -0.4]]), { fill: U.shade(hc, -0.1), stroke: INK, lw: 'hair', seed: 3 }, true);
  else if (hs === 'long') g.spline(P([[-0.2, 0.9], [-1.0, 0.4], [-1.15, -0.8], [-0.8, -1.5], [-0.3, -1.2], [-0.3, -0.3]]), hairS, true);
  if (co.face === 'none') g.ellipse(0, 0, hr * 0.9, hr, { fill: skin, stroke: INK, lw: 'fine', seed: 4 });
  else g.spline(P([[-0.92, 0.1], [-0.62, 0.78], [0, 1.0], [0.55, 0.82], [0.82, 0.4], [0.86, 0.12], [0.9 + 0.22 * nz, -0.16], [0.86, -0.3], [0.86 + 0.03 * nz, -0.45], [0.8, -0.58], [0.74, -0.84], [0.3, -1.0], [-0.3, -0.72], [-0.75, -0.45]]), { fill: skin, stroke: INK, lw: 'fine', seed: 4 }, true);
  if (co.face !== 'none' && !hw && hs !== 'long' && hr * g.px > 5 * g.dpr) { g.ellipse(-0.18 * hr, -0.02 * hr, hr * 0.15, hr * 0.22, { fill: U.shade(skin, -0.06), stroke: INK, lw: 'hair', flat: true }, 0.15); }
  /* 胡须 */
  var bc = co.beardColor || hairC, bS = { fill: bc, stroke: INK, lw: 'hair', seed: 5 };
  if (co.beard === 'long') { g.spline(P([[-0.42, -0.1], [-0.55, -0.8], [-0.2, -1.7], [0.35, -2.35], [0.75, -1.6], [0.98, -0.7], [0.9, -0.36], [0.55, -0.42], [0.2, -0.5]]), bS, true); if (hr * g.px > 9 * g.dpr) { g.curve(P([[0.1, -0.9], [0.2, -1.5], [0.35, -2.0]]), { stroke: U.shade(bc, -0.3), lw: 'hair', seed: 31 }); g.curve(P([[0.5, -0.8], [0.6, -1.3], [0.55, -1.8]]), { stroke: U.shade(bc, -0.3), lw: 'hair', seed: 32 }); } }
  else if (co.beard === 'full') g.spline(P([[-0.42, 0.0], [-0.6, -0.8], [-0.1, -1.35], [0.6, -1.4], [0.95, -0.8], [0.92, -0.36], [0.55, -0.4], [0.2, -0.45]]), bS, true);
  else if (co.beard === 'short') g.spline(P([[-0.4, -0.1], [-0.5, -0.7], [0.1, -1.12], [0.72, -1.02], [0.9, -0.62], [0.84, -0.4], [0.5, -0.5], [0.1, -0.5]]), bS, true);
  else if (co.beard === 'goatee') g.spline(P([[0.45, -0.62], [0.4, -1.0], [0.62, -1.45], [0.84, -0.95], [0.86, -0.6]]), bS, true);
  if (co.beard === 'stubble' || co.moustache) g.curve(P([[0.5, -0.36], [0.75, -0.3], [0.92, -0.42]]), { stroke: bc, lw: hr * 0.12, flat: true });
  /* 头发或头巾 */
  if (hw === 'scarf') { g.spline(P([[0.84, 0.42], [0.72, 0.85], [0.1, 1.12], [-0.62, 0.95], [-1.05, 0.35], [-1.12, -0.35], [-0.72, -0.5], [-0.5, 0.05], [0.1, 0.42]]), { fill: hc, stroke: INK, lw: 'hair', seed: 6 }, true); if (co.band) g.curve(P([[0.84, 0.52], [0.1, 0.62], [-1.04, 0.42]]), { stroke: co.band, lw: hr * 0.2, flat: true }); }
  else if (hw === 'veil') g.spline(P([[0.82, 0.35], [0.7, 0.9], [0.05, 1.14], [-0.7, 0.95], [-1.1, 0.3], [-1.05, -0.5], [-0.55, -0.6], [-0.35, 0.1], [0.3, 0.55]]), { fill: hc, stroke: INK, lw: 'hair', seed: 6 }, true);
  else if (hw === 'turban') { g.ellipse(-0.08 * hr, 0.72 * hr, hr * 1.02, hr * 0.5, { fill: hc, stroke: INK, lw: 'hair', seed: 6 }, 0.12); g.curve(P([[-0.9, 0.6], [-0.1, 0.95], [0.8, 0.7]]), { stroke: U.shade(hc, -0.3), lw: 'hair', seed: 33 }); g.curve(P([[-0.8, 0.85], [0, 0.6], [0.85, 0.9]]), { stroke: U.shade(hc, -0.3), lw: 'hair', seed: 34 }); }
  else if (hw === 'cap') g.spline(P([[0.8, 0.5], [0.5, 1.0], [-0.3, 1.08], [-0.9, 0.6], [-0.85, 0.35], [0, 0.5]]), { fill: hc, stroke: INK, lw: 'hair', seed: 6 }, true);
  else if (hs === 'bald') { g.spline(P([[-0.95, 0.2], [-0.8, -0.45], [-0.45, -0.5], [-0.4, 0.05], [-0.6, 0.35]]), hairS, true); }
  else if (hs === 'curly') { var cq = [[0.62, 0.72], [0.25, 1.0], [-0.22, 1.05], [-0.65, 0.85], [-0.95, 0.45], [-1.0, 0], [-0.82, -0.4]], ci; for (ci = 0; ci < cq.length; ci++) g.circle(cq[ci][0] * hr, cq[ci][1] * hr, hr * 0.33, hairS); g.spline(P([[0.6, 0.6], [0.1, 0.95], [-0.6, 0.8], [-0.9, 0.1], [-0.7, -0.35], [-0.45, 0.1], [0, 0.5]]), { fill: hairC, flat: true }, true); }
  else if (hs === 'bowl') g.spline(P([[0.88, 0.3], [0.8, 0.8], [0.15, 1.12], [-0.65, 0.98], [-1.05, 0.35], [-1.0, -0.35], [-0.5, -0.42], [-0.42, 0.12], [0.3, 0.3]]), hairS, true);
  else if (hs === 'topknot') { g.circle(-0.55 * hr, 1.05 * hr, hr * 0.3, hairS); g.spline(P([[0.78, 0.55], [0.4, 1.0], [-0.4, 1.04], [-0.98, 0.45], [-0.9, -0.2], [-0.5, -0.1], [-0.3, 0.45]]), hairS, true); }
  else g.spline(P([[0.76, 0.6], [0.45, 1.02], [-0.3, 1.08], [-0.9, 0.7], [-1.04, 0.1], [-0.86, -0.42], [-0.46, -0.3], [-0.42, 0.25], [0.1, 0.62]]), hairS, true);
  }
  /* 王冠：circlet 是一圈素环，tall 是高冠（上宽下窄的筒形）。头是零件也照样戴 */
  if (co.crown) { var cc = co.crownColor || (S.roles && S.roles.gold) || '#d8b24a', cS = { fill: cc, stroke: INK, lw: 'hair', seed: 8 };
    if (co.crown === 'tall') { g.poly(P([[-0.9, 0.46], [0.82, 0.6], [0.98, 1.52], [-0.94, 1.44]]), cS); g.poly(P([[-0.92, 0.44], [0.83, 0.58], [0.86, 0.82], [-0.93, 0.68]]), { fill: U.shade(cc, -0.2), stroke: INK, lw: 'hair', flat: true }); }
    else g.poly(P([[-1.0, 0.44], [0.86, 0.6], [0.86, 0.82], [-1.0, 0.66]]), cS); }
  /* 五官：头部够大才画。耶和华神和耶稣的素材写 face:'none' */
  var face = FACES[o.face] ? o.face : 'calm', hp = hr * 2 * g.px / g.dpr;
  var AN = pHead && pHead.anchors || null;
  if ((!BS.chapterPaperFace || !BS.chapterPaperFace(g,o,pHead,hr,skin,pose,co)) && co.face !== 'none' && hp >= 10 && !(pHead && !(AN && AN.eye))) {
    var ex = AN && AN.eye ? AN.eye[0] * hr : hr * 0.5, ey = (AN && AN.eye ? AN.eye[1] * hr : hr * 0.12) + (face === 'lookup' ? hr * 0.1 : 0), er = hr * (chibi ? 0.13 : 0.095), blink = pose.closed || (U.hash(Math.floor(g.t / 0.16), (o.seed || 0) + 11) > 0.965), eyeS = { stroke: INK, lw: dot ? hr * 0.07 : 'hair', flat: true };
    if (face === 'pray' || blink) g.line(ex - er * 1.2, ey, ex + er * 1.2, ey, eyeS);
    else if (face === 'smile') g.arc(ex, ey - er * 0.4, er * 1.2, 0.3, PI - 0.3, eyeS);
    else g.circle(ex, ey, face === 'surprised' ? er * 1.35 : er, { fill: INK, flat: true });
    if (!dot && hp >= 16 && !(AN && !AN.brow) && !(dot && face !== 'worried' && face !== 'surprised')) { var bw = face === 'worried' ? er * 0.9 : (face === 'surprised' ? -er * 0.2 : 0); g.line(ex - er * 2, ey + er * 2.3 - bw * 0.4 + (face === 'surprised' ? er * 0.6 : 0), ex + er * 1.7, ey + er * 2.1 + bw + (face === 'surprised' ? er * 0.6 : 0), { stroke: co.brow || co.beardColor || hairC, lw: hr * 0.1, flat: true }); }
    if (o.talking && hp >= 11 && Math.sin(g.t * 13 + (o.seed || 0)) > -0.25) g.ellipse(AN && AN.mouth ? AN.mouth[0] * hr : hr * 0.74, AN && AN.mouth ? AN.mouth[1] * hr : -hr * 0.54, hr * 0.075, hr * 0.11, { fill: '#6a2f24', flat: true });
    else if (!dot && hp >= 16 && (AN ? !!AN.mouth : !co.beard && !co.moustache)) { var mx = AN ? AN.mouth[0] * hr + er : hr * 0.7, my = AN ? AN.mouth[1] * hr : -hr * 0.5; if (face === 'smile') g.arc(mx - er, my + er * 1.2, er * 1.5, PI + 0.9, TAU - 0.4, eyeS); else if (face === 'surprised') g.circle(mx - er * 0.3, my - er * 0.3, er * 0.7, { fill: '#7a3a2a', flat: true }); else if (face === 'worried') g.arc(mx - er, my - er * 1.6, er * 1.5, 0.5, PI - 1.0, eyeS); else g.line(mx - er * 2, my, mx + er * 0.3, my, eyeS); }
    if (chibi && hp >= 20) g.circle(hr * 0.3, -hr * 0.3, hr * 0.17, { fill: '#e58f7a', alpha: 0.45, flat: true });
  }
  if (pHead) A.drawPart(g, pHead, hr, roleC, true);
  g.pop();
  /* 前臂和手里的东西 */
  seg3(shF, eF, hF, co.sleeves === 'short' ? skin : gar, limb * (co.sleeves === 'short' ? 1 : 1.25));
  if (co.sleeves === 'short') { var sl = quadOf(shF, [shF[0] + (eF[0] - shF[0]) * 0.6, shF[1] + (eF[1] - shF[1]) * 0.6], limb * 0.78, limb * 0.74); g.poly(sl, { fill: gar, stroke: INK, lw: 'fine', flat: true }); g.circle(shF[0], shF[1], limb * 0.76, { fill: gar, flat: true }); }
  g.circle(hF[0], hF[1], limb * 0.52, { fill: skin, stroke: INK, lw: 'hair', flat: true }); g.circle(hB[0], hB[1], limb * 0.48, { fill: U.shade(skin, -0.1), stroke: INK, lw: 'hair', flat: true });
  if (co.sleeves !== 'short' && H * g.px > 34 * g.dpr) { var cf = bl(hF, eF, 0.22); g.line(cf[0] - limb * 0.5, cf[1], cf[0] + limb * 0.5, cf[1], { stroke: U.shade(gar, -0.35), lw: 'hair', flat: true }); }
  if (o.prop) { var pd = A.get('prop/' + o.prop); if (pd) { g.push().translate(hF[0], hF[1]); if (pd.draw) pd.draw(g, 0, 0, { H: H, hip: -hipY - hF[1], arm: aF + pose.armF[1] }); else A.draw(g, 'prop/' + o.prop, 0, 0, {}); g.pop(); } }
  g.seedBase = sb; g.pop();
  return { hand: [x + f * hF[0], y + hipY + hF[1]], handB: [x + f * hB[0], y + hipY + hB[1]], backPt: [x + f * (sh[0] - ux * w * 1.2), y + hipY + sh[1] - tl * 0.3], head: [x + f * hd[0], y + hipY + hd[1]], top: y + hipY + hd[1] + hr, H: H };
};
/* 经文里的话：取一节里第 q 段引号内的文字（「」或 “”），q 为 'all' 时取整节。经文由应用按当前译本放进 BS.scripture。
   译本没有引号时取不到，返回空字符串，这时不显示对话框，人物仍然做说话的动作。引擎不改写经文。 */
BS.quote = function (book, v, q) { var t = ((BS.scripture[book] || {})[BS.lang || 'zh'] || {})[v], out = [], d = 0, st0 = 0, i, ch; if (!t) return ''; if (q === 'all') return t;
  for (i = 0; i < t.length; i++) { ch = t.charAt(i); if (ch === '「' || ch === '\u201c') { if (d === 0) st0 = i + 1; d++; } else if ((ch === '」' || ch === '\u201d') && d > 0) { d--; if (d === 0) out.push(t.slice(st0, i)); } }
  if (d > 0) out.push(t.slice(st0)); return out[q] || ''; };

/* ------------------------------------------------------------------ 人物的时期变体、可选画风包 */
/* 时期变体：素材里写 variants: { king: { label, costume: {只写不同的项} }, … }，可以再写 defaultVariant。
   用的时候编号后面加 @ 名字，例如 'person/david@king'。几个时期共用同一个头部零件（同一张脸），
   需要换的零件另交一个文件，文件名在零件名后面加变体名：torso.king.svg、head.old.chibi.svg。
   可选画风包：默认全部关闭，由用户自己打开。素材里写 packs: { halo: { costume: { halo: true } } }，包打开时这些项才并进服装表。 */
BS.packs = {}; BS.packsOn = {}; BS.packsVer = 0;
BS.definePack = function (id, def) { BS.packs[id] = def; return def; };
BS.setPack = function (id, on) { if (!BS.packs[id]) { fail('没有这个画风包：' + id); return; } BS.packsOn[id] = !!on; BS.packsVer++; };
BS.definePack('halo', { label: { zh: '光环（传统画法）', en: 'Halo (traditional art)', ja: '光輪（伝統的な描き方）' } });
BS.definePack('blue-mantle', { label: { zh: '蓝外衣（传统画法）', en: 'Blue mantle (traditional art)', ja: '青い外衣（伝統的な描き方）' } });
var _co = {};
A.split = function (name) { var i = name.indexOf('@'); return i < 0 ? [name, ''] : [name.slice(0, i), name.slice(i + 1)]; };
A.variant = function (name) { var sp = A.split(name), d = A.all[sp[0]], v = sp[1] || (d && d.defaultVariant) || ''; return d && d.variants && d.variants[v] ? v : ''; };
A.costume = function (name) {
  var key = name + '|' + BS.packsVer, c = _co[key]; if (c) return c; var sp = A.split(name), d = A.get(sp[0]), v, k, vn; if (!d) return {}; c = {};
  function merge(o) { if (o) for (k in o) c[k] = o[k]; }
  merge(d.costume); vn = A.variant(name); if (sp[1] && !vn) fail('素材 ' + sp[0] + ' 没有这个时期变体：' + sp[1]); v = vn ? d.variants[vn] : null; if (v) merge(v.costume);
  [d.packs, v && v.packs].forEach(function (ps) { var pk; if (ps) for (pk in ps) if (BS.packsOn[pk]) merge(ps[pk].costume); });
  return _co[key] = c;
};

/* ------------------------------------------------------------------ Q 版人物：正面立牌贴纸（Q 版定稿 Q1） */
/* 默认画四分之三侧面（BS.q.yaw，0 是正面），头占身高一半多一点。细的深棕描边，不加白边（BS.q.edgeW 大于 0 时才加）。头发有分组的发丝和高光，额头和脖子下有影子，颜色整体调柔。
   大眼睛、腮红、眉毛、嘴由引擎画。这一套不走画风套件，换画风时小人的样子不变，变的只是场景。 */
BS.q = { out: '#4a2f22', edge: '#fffdf6', outW: 0.03, edgeW: 0, line: 0.022, soft: 0.1, eye: '#3a2a22', blush: '#f58f8a', yaw: 0.75 };
/* 贴纸边：同一批形状画三遍，白边、深色外描边、本体。R 是头的半径（米） */
BS.sticker = function (g, R, fn) { var Q = BS.q, r0 = g.raw, s0 = g.sil, k = R * g.px; g.raw = true; if (Q.edgeW > 0) { g.sil = { color: Q.edge, grow: (Q.outW + Q.edgeW) * k }; fn(); } g.sil = { color: Q.out, grow: Q.outW * k }; fn(); g.sil = null; fn(); g.raw = r0; g.sil = s0; };
function capsule(a, b, wa, wb) { var a0 = Math.atan2(b[1] - a[1], b[0] - a[0]), p = [], i, th; for (i = 0; i <= 6; i++) { th = a0 + PI / 2 + PI * i / 6; p.push([a[0] + Math.cos(th) * wa, a[1] + Math.sin(th) * wa]); } for (i = 0; i <= 6; i++) { th = a0 - PI / 2 + PI * i / 6; p.push([b[0] + Math.cos(th) * wb, b[1] + Math.sin(th) * wb]); } return p; }
function figureQ(g, x, y, o, co, pose) {
  var Q = BS.q, S = g.style, H = (o.H || co.H || 1.7) * (co.build || 1) * BS.proportion.scale, R = H / 3.9, f = o.facing < 0 ? -1 : 1, sd = o.seed || 0, OUT = Q.out, lwI = Q.line * R;
  if (H * g.px < 5 * g.dpr) { g.rect(x - H * 0.2, y, H * 0.4, H, { fill: co.garment || '#b79a6c', flat: true }); return; }
  function sty(fill) { return { fill: fill, stroke: OUT, lw: lwI }; }
  function HP(a) { return a.map(function (q) { return [q[0] * R, q[1] * R]; }); }
  function tone(c) { return U.mix(c, '#f6ecdc', Q.soft); }   /* 颜色统一调柔一点 */
  var skin = tone(co.skin || '#c68a5c'), gar = tone(co.garment || '#b79a6c'), hairC = co.hair || '#2b2320', hc = tone(co.headColor || '#e6dcc2'), long = co.cut !== 'tunic', girth = 1 + (co.girth || 0) * 0.6;
  /* 朝向：th 是头绕竖轴转过的角度，0 是正面，约 0.75 是四分之三侧面。五官按这个角度在头上移位、变窄，看起来有立体感 */
  var th = o.yaw != null ? o.yaw : Q.yaw, ER = 0.84;
  function fx(a) { return Math.sin(th + a) * ER * R; } function fw(a) { return Math.max(0.42, Math.cos(th + a)); }
  var walking = pose.bob != null, lying = !!pose.rot, low = !!pose.sit || pose.legF[1] > 1.2, squash = low ? 0.72 : 1, ph = o.ph || 0;
  var sway = walking ? Math.sin(ph) * 0.045 : 0.015 * Math.sin(g.t * 1.3 + sd), hop = walking ? Math.abs(Math.sin(ph)) * 0.07 * R : (o.talking ? Math.abs(Math.sin(g.t * 6.5 + sd)) * 0.03 * R : 0), lean = U.clamp(pose.lean, -0.3, 1) * 0.5;
  var hy = low ? 0.05 * R : (long ? 0.18 * R : 0.72 * R), bodyTop = (0.2 + 1.88 * squash) * R, yH = bodyTop + 0.8 * R, sw = 0.4 * R * girth, hw = (low ? 0.78 : long ? 0.62 : 0.54) * R * girth;
  var aF = Math.max(-0.5, pose.armF[0] + pose.armF[1] * 0.5), aB = Math.max(-0.5, pose.armB[0] + pose.armB[1] * 0.5);
  var shY = bodyTop - 0.3 * R, La = 0.86 * R, wA = 0.125 * R, sF = [-0.1 * R, shY], sB = [0.26 * R, shY], hF = [sF[0] + Math.sin(aF) * La, sF[1] - Math.cos(aF) * La], hB = [sB[0] + Math.sin(aB) * La, sB[1] - Math.cos(aB) * La];
  var roleC = { skin: skin, hair: hairC, beard: co.beardColor || hairC, garment: gar, head: hc, band: co.band || '#6b3f28', belt: co.belt || '#6b3f28', cape: co.cape || U.shade(gar, -0.25), accent: co.accent || co.band || '#a4492f', shoe: co.shoes || '#8a5a36' };
  var pHead = o.asset && A.part(o.asset, 'head', true), pTorso = o.asset && A.part(o.asset, 'torso'), AN = pHead && pHead.anchors || {};
  var face = FACES[o.face] ? o.face : 'calm', hs = co.hairStyle || 'short', hw2 = co.headwear, bc = co.beardColor || hairC, tilt = pose.head * 0.35 - (walking ? sway * 0.6 : 0), par = Math.sin(th) * R;
  var sleeveC = co.sleeves === 'short' ? skin : gar;
  function arm(s0, h0, col) { g.poly(capsule(s0, h0, wA * 1.1, wA), sty(col)); if (co.sleeves === 'short') g.circle(s0[0], s0[1], wA * 1.25, sty(gar)); g.circle(h0[0], h0[1], 0.14 * R, sty(skin)); }
  function headBack() { g.push().translate(0, yH).rotate(-tilt);
    if (co.halo) { var hl = co.halo === true ? '#e8c860' : co.halo; g.circle(0, 0, 1.5 * R, { fill: hl, alpha: 0.38 }); g.circle(0, 0, 1.5 * R, { stroke: hl, lw: 0.07 * R, alpha: 0.55 }); }
    if (pHead) { g.push().translate(-par * 0.16, 0); A.drawPart(g, pHead, R, roleC, false, 'back'); g.pop(); }
    else if (hw2 === 'scarf' || hw2 === 'veil') { var dl = hw2 === 'veil' ? -1.85 : -1.4; g.spline(HP([[-0.1, 1.04], [-1.0, 0.6], [-1.22, -0.4], [-1.12, dl + 0.1], [-0.55, dl], [0.1, dl + 0.12], [0.3, -0.7], [0.2, 0.3]]), sty(U.shade(hc, -0.12)), true); }
    else if (hs === 'long') g.spline(HP([[-0.1, 1.0], [-1.0, 0.55], [-1.2, -0.4], [-1.08, -1.3], [-0.5, -1.4], [0.05, -1.25], [0.25, -0.6], [0.2, 0.3]]), sty(U.shade(hairC, -0.1)), true);
    g.pop(); }
  function eye(ex, ey, w, closed, big) { var rx = 0.175 * R * w, ry = 0.3 * R * big, ec = Q.eye;
    if (closed) { g.curve([[ex - rx, ey + 0.03 * R], [ex, ey - 0.14 * R], [ex + rx, ey + 0.03 * R]], { stroke: ec, lw: 0.065 * R }); return; }
    g.ellipse(ex, ey, rx * 1.14, ry * 1.04, { fill: '#fffaf2' }); g.ellipse(ex, ey, rx * 0.94, ry, { fill: ec }); g.ellipse(ex, ey - ry * 0.3, rx * 0.7, ry * 0.6, { fill: co.eye || '#8a5230' }); g.ellipse(ex, ey - ry * 0.62, rx * 0.5, ry * 0.22, { fill: U.mix(co.eye || '#8a5230', '#ffe9c0', 0.55) });
    g.ellipse(ex, ey + ry * 0.12, rx * 0.5, ry * 0.5, { fill: ec });
    g.circle(ex + rx * 0.28, ey + ry * 0.42, rx * 0.4, { fill: '#ffffff' }); g.circle(ex - rx * 0.36, ey - ry * 0.42, rx * 0.2, { fill: '#ffffff' });
    g.curve([[ex - rx * 1.12, ey + ry * 0.5], [ex, ey + ry * 1.3], [ex + rx * 1.12, ey + ry * 0.5]], { stroke: OUT, lw: 0.05 * R }); }
  function head() { g.push().translate(0, yH).rotate(-tilt); var i;
    if (pHead) { A.drawPart(g, pHead, R, roleC, false, 'main'); }
    else {
      g.spline(HP([[0, 0.96], [0.7, 0.74], [0.99, 0.1], [0.95, -0.36], [0.78, -0.74], [0.5, -0.97], [0.05, -0.93], [-0.5, -0.84], [-0.9, -0.48], [-1.0, 0.1], [-0.7, 0.74]]), sty(skin), true);
      /* 头发或头巾投在额头上的影子 */
      if (hs !== 'bald' || hw2) g.spline(HP([[-0.42, 0.24], [0.1, 0.5], [0.9, 0.56], [0.97, 0.2], [0.4, 0.16], [-0.1, -0.02], [-0.36, -0.2]]), { fill: U.shade(skin, -0.2), alpha: 0.4 }, true);
      /* 胡须：跟着脸转到前下方 */
      var bS = sty(bc);
      if (co.beard === 'long') g.spline(HP([[-0.4, -0.3], [-0.1, -0.56], [0.3, -0.52], [0.64, -0.6], [0.97, -0.42], [1.02, -0.84], [0.82, -1.32], [0.44, -1.8], [0.02, -1.42], [-0.3, -0.92]]), bS, true);
      else if (co.beard === 'full') g.spline(HP([[-0.4, -0.3], [-0.1, -0.56], [0.3, -0.52], [0.64, -0.6], [0.97, -0.42], [1.0, -0.8], [0.72, -1.2], [0.36, -1.32], [-0.04, -1.1], [-0.32, -0.76]]), bS, true);
      else if (co.beard === 'short') g.spline(HP([[-0.4, -0.34], [-0.1, -0.66], [0.4, -0.76], [0.95, -0.54], [0.96, -0.8], [0.5, -1.05], [0.0, -0.98], [-0.33, -0.72]]), bS, true);
      else if (co.beard === 'goatee') g.ellipse(fx(0) * 1.02, -0.9 * R, 0.26 * R, 0.22 * R, bS);
      if (co.beard === 'stubble' || co.moustache) g.curve([[fx(0) - 0.2 * R, -0.5 * R], [fx(0), -0.4 * R], [fx(0) + 0.2 * R, -0.5 * R]], { stroke: bc, lw: 0.08 * R });
      /* 头发或头巾：盖住头顶和后脑，前面留出脸 */
      var hS = sty(hairC), cS = sty(hc), outer = [[0.82, 0.54], [0.5, 0.94], [0, 1.06], [-0.55, 0.93], [-0.96, 0.5], [-1.08, 0], [-1.0, -0.5]];
      if (hw2 === 'scarf' || hw2 === 'veil') { g.spline(HP(outer.concat([[-0.9, -0.95], [-0.5, -1.0], [-0.36, -0.6], [-0.3, -0.1], [-0.08, 0.3], [0.36, 0.5]])), cS, true); g.curve(HP([[-0.3, 1.0], [-0.8, 0.4], [-0.7, -0.4]]), { stroke: U.shade(hc, -0.28), lw: lwI }); g.curve(HP([[-0.62, 0.5], [-0.3, 0.86], [0.4, 0.9]]), { stroke: U.mix(hc, '#ffffff', 0.5), lw: 0.06 * R, alpha: 0.55 }); if (co.band && hw2 === 'scarf') g.curve(HP([[-1.0, 0.36], [-0.2, 0.74], [0.82, 0.62]]), { stroke: co.band, lw: 0.12 * R }); }
      else if (hw2 === 'turban') { g.spline(HP([[-0.98, -0.1], [-0.7, -0.5], [-0.42, -0.2], [-0.5, 0.3]]), hS, true); g.ellipse(-0.04 * R, 0.62 * R, 1.08 * R, 0.5 * R, cS); g.curve(HP([[-0.9, 0.52], [-0.1, 0.9], [0.8, 0.5]]), { stroke: U.shade(hc, -0.3), lw: lwI }); g.curve(HP([[-0.7, 0.86], [0.1, 0.5], [0.9, 0.82]]), { stroke: U.shade(hc, -0.3), lw: lwI }); }
      else if (hw2 === 'cap') { g.spline(HP([[-0.98, -0.1], [-0.7, -0.5], [-0.42, -0.2], [-0.5, 0.3]]), hS, true); g.spline(HP([[0, 1.06], [0.62, 0.9], [0.96, 0.42], [0.5, 0.52], [0, 0.56], [-0.5, 0.5], [-0.98, 0.36], [-0.62, 0.9]]), cS, true); }
      else if (hs === 'bald') g.spline(HP([[-1.0, 0.1], [-0.96, -0.5], [-0.66, -0.6], [-0.46, -0.3], [-0.6, 0.12]]), hS, true);
      else { if (hs === 'curly') for (i = 0; i < 8; i++) g.circle(Math.cos(0.5 + i * 0.47) * 0.9 * R, (Math.sin(0.5 + i * 0.47) * 0.84 + 0.14) * R, 0.3 * R, hS); if (hs === 'topknot') g.circle(-0.25 * R, 1.16 * R, 0.3 * R, hS);
        var fr = hs === 'bowl' ? [[-0.7, -0.62], [-0.5, -0.3], [-0.38, -0.02], [0, 0.08], [0.45, 0.16], [0.9, 0.2]] : [[-0.72, -0.62], [-0.52, -0.3], [-0.42, 0.2], [-0.26, 0.0], [-0.08, 0.4], [0.1, 0.1], [0.3, 0.46], [0.5, 0.2], [0.68, 0.5]];
        g.spline(HP(outer.concat(fr)), hS, true);
        /* 发丝分组和高光 */
        g.curve(HP([[-0.25, 1.0], [-0.62, 0.55], [-0.46, 0.12]]), { stroke: U.shade(hairC, -0.4), lw: lwI }); g.curve(HP([[0.12, 1.02], [0.22, 0.62], [0.1, 0.3]]), { stroke: U.shade(hairC, -0.4), lw: lwI }); g.curve(HP([[-0.9, 0.3], [-0.98, -0.1], [-0.8, -0.45]]), { stroke: U.shade(hairC, -0.4), lw: lwI });
        g.curve(HP([[-0.72, 0.6], [-0.2, 0.95], [0.5, 0.8]]), { stroke: U.mix(hairC, '#ffffff', 0.38), lw: 0.07 * R, alpha: 0.55 }); }
      if (!hw2 || hw2 === 'cap' || hw2 === 'turban') g.ellipse(fx(-1.5), -0.2 * R, 0.14 * R, 0.18 * R, sty(skin));
    }
    if (co.crown) crownQ();
    /* 五官：大眼睛，位置偏低，离镜头远的那只眼变窄 */
    if (co.face !== 'none' && !g.sil && R * g.px > 7 * g.dpr && !(pHead && !AN['eye-l'])) {
      var up = face === 'lookup' ? 0.08 * R : 0, big = face === 'surprised' ? 1.15 : 1, closed = pose.closed || face === 'pray' || U.hash(Math.floor(g.t / 0.16), sd + 11) > 0.965, ey0 = (AN['eye-l'] ? (AN['eye-l'][1] + AN['eye-r'][1]) / 2 : -0.24) * R + up;
      [-0.4, 0.4].forEach(function (a, n) {
        var anchor=AN[n?'eye-r':'eye-l'];
        var ex=anchor ? R*(anchor[0]*Math.cos(th*.7)+.33*Math.sin(th)) : fx(a), w = fw(a), sgn = n ? 1 : -1, bw = face === 'worried' ? 0.1 : face === 'surprised' ? -0.02 : 0, by = ey0 + (face === 'surprised' ? 0.5 : 0.44) * R;
        g.ellipse(fx(a * 1.25) - 0.02 * R, ey0 - 0.36 * R, 0.2 * R * fw(a * 1.25), 0.1 * R, { fill: Q.blush, alpha: 0.36 });
        eye(ex, ey0, w, closed, big);
        g.line(ex - 0.15 * R * w, by + sgn * bw * R, ex + 0.15 * R * w, by - sgn * bw * R * 0.6, { stroke: co.brow || U.shade(bc, -0.1), lw: 0.065 * R }); });
      var beardy = co.beard === 'long' || co.beard === 'full' || co.beard === 'short', mx = fx(0) * 0.96, my = (AN.mouth ? AN.mouth[1] : -0.6) * R, mS = { stroke: OUT, lw: 0.05 * R };
      if (o.talking && Math.sin(g.t * 13 + sd) > -0.25) g.ellipse(mx, my - 0.02 * R, 0.085 * R, 0.1 * R, { fill: '#8a3a2c', stroke: OUT, lw: 0.03 * R });
      else if (pHead ? !!AN.mouth : !beardy) { if (face === 'smile') g.curve([[mx - 0.13 * R, my + 0.04 * R], [mx, my - 0.14 * R], [mx + 0.13 * R, my + 0.04 * R]], mS); else if (face === 'surprised') g.ellipse(mx, my - 0.02 * R, 0.06 * R, 0.08 * R, { fill: '#8a3a2c' }); else if (face === 'worried') g.curve([[mx - 0.1 * R, my - 0.05 * R], [mx, my + 0.04 * R], [mx + 0.1 * R, my - 0.05 * R]], mS); else g.curve([[mx - 0.07 * R, my], [mx, my - 0.06 * R], [mx + 0.07 * R, my]], mS); }
    }
    if (pHead) { g.push().translate(par * 0.22, 0); A.drawPart(g, pHead, R, roleC, true); g.pop(); }
    g.pop(); }
  function crownQ() { var cc = co.crownColor || (S.roles && S.roles.gold) || '#d8b24a';
    if (co.crown === 'tall') { g.poly(HP([[-0.7, 0.62], [-0.8, 1.5], [0.84, 1.5], [0.76, 0.6]]), sty(cc)); g.poly(HP([[-0.74, 0.6], [-0.77, 0.86], [0.8, 0.86], [0.78, 0.58]]), sty(U.shade(cc, -0.2))); }
    else g.spline(HP([[-0.99, 0.4], [-0.4, 0.6], [0.3, 0.66], [0.9, 0.48], [0.9, 0.7], [0.3, 0.9], [-0.4, 0.84], [-0.97, 0.64]]), sty(cc), true); }
  function all() {
    headBack(); if (o.back) o.back(g, [-0.62 * R, bodyTop - 0.4 * R], H);
    arm(sB, hB, U.shade(sleeveC, -0.1));
    if (!low) { var stp = walking ? Math.sin(ph) : 0, lf = walking ? Math.cos(ph) : 0, shoe = co.shoes && co.shoes !== 'none' ? co.shoes : skin, fB2 = [(0.2 - stp * 0.26) * R, (0.13 + Math.max(0, lf) * 0.1) * R], fF2 = [(-0.12 + stp * 0.26) * R, (0.13 + Math.max(0, -lf) * 0.1) * R];
      if (!long) { g.poly(capsule([0.16 * R, 0.86 * R], [fB2[0] - 0.06 * R, fB2[1] + 0.1 * R], 0.15 * R, 0.12 * R), sty(U.shade(skin, -0.08))); g.poly(capsule([-0.12 * R, 0.86 * R], [fF2[0] - 0.06 * R, fF2[1] + 0.1 * R], 0.15 * R, 0.12 * R), sty(skin)); }
      g.ellipse(fB2[0] + 0.06 * R, fB2[1], 0.22 * R, 0.11 * R, sty(U.shade(shoe, -0.1))); g.ellipse(fF2[0] + 0.06 * R, fF2[1], 0.22 * R, 0.11 * R, sty(shoe)); }
    var body = [[-sw * 0.8, bodyTop], [sw * 0.8, bodyTop], [sw * 1.08, bodyTop - 0.4 * R], [hw, hy + 0.28 * R], [hw * 0.9, hy], [0, hy - 0.04 * R], [-hw * 0.9, hy], [-hw, hy + 0.28 * R], [-sw * 1.08, bodyTop - 0.4 * R]];
    g.spline(body, sty(gar), true);
    g.spline([[-sw * 0.9, bodyTop - 0.1 * R], [-sw * 0.4, bodyTop - 0.3 * R], [-hw * 0.45, hy + 0.12 * R], [-hw * 0.88, hy + 0.1 * R], [-hw * 0.96, hy + 0.32 * R], [-sw * 1.02, bodyTop - 0.42 * R]], { fill: U.shade(gar, -0.22), alpha: 0.4 }, true);
    g.curve([[-hw * 0.84, hy + 0.15 * R], [0, hy + 0.07 * R], [hw * 0.84, hy + 0.15 * R]], { stroke: co.trim || U.shade(gar, -0.3), lw: 0.065 * R, alpha: 0.85 });
    g.ellipse(0.06 * R, bodyTop - 0.1 * R, sw * 0.95, 0.2 * R, { fill: U.shade(gar, -0.28), alpha: 0.45 }); g.curve([[sw * 0.3, bodyTop - 0.5 * R], [sw * 0.5, (bodyTop + hy) / 2], [hw * 0.35, hy + 0.2 * R]], { stroke: U.shade(gar, -0.3), lw: lwI, alpha: 0.8 });
    if (pTorso) { var Tl = (bodyTop - hy) * 0.6, xs = sw / (0.22 * Tl); g.push().translate(0, bodyTop).scale(xs, 1); A.drawPart(g, pTorso, Tl, roleC, false); A.drawPart(g, pTorso, Tl, roleC, true); g.pop(); }
    else if (co.cape) g.spline([[-sw * 0.85, bodyTop + 0.02 * R], [sw * 0.2, bodyTop], [-0.05 * R, bodyTop - 0.7 * R * squash], [-hw * 0.5, hy + 0.42 * R], [-hw * 1.02, hy + 0.5 * R], [-sw * 1.14, bodyTop - 0.42 * R]], sty(co.cape), true);
    if (co.belt) { var by2 = bodyTop - 1.0 * R * squash, bw2 = sw + (hw - sw) * 0.5; g.curve([[-bw2 * 1.02, by2], [0, by2 - 0.06 * R], [bw2 * 1.02, by2]], { stroke: co.belt, lw: 0.12 * R }); }
    if (co.tassels) [-1, 1].forEach(function (sg) { var tc = co.tassels === true ? '#efe6d0' : co.tassels, tx = sg * hw * 0.82, ty = hy + 0.06 * R, j; for (j = -1; j <= 1; j++) g.line(tx, ty, tx + j * 0.07 * R, ty - 0.24 * R, { stroke: j === 0 ? '#3f5f9f' : tc, lw: 0.05 * R }); g.circle(tx, ty, 0.07 * R, sty(tc)); });
    if (aF <= 1.9) arm(sF, hF, sleeveC);
    head();
    if (aF > 1.9) arm(sF, hF, sleeveC);
    if (o.prop) { var pd = A.get('prop/' + o.prop); if (pd) { g.push().translate(hF[0], hF[1]); if (pd.draw) pd.draw(g, 0, 0, { H: H, hip: -hF[1], arm: aF }); else A.draw(g, 'prop/' + o.prop, 0, 0, {}); g.pop(); } }
  }
  g.ellipse(x, y, R * 0.9, R * 0.12, { fill: S.line.ink, alpha: 0.16, flat: true });
  g.push().translate(x, y + hop).scale(f, 1); var sb = g.seedBase; g.seedBase = sd * 101;
  if (lying) g.translate(0, 0.92 * R).rotate(-PI / 2); else g.rotate(-(sway + lean));
  BS.sticker(g, R, all);
  g.seedBase = sb; g.pop();
  if (lying) return { hand: [x + f * hF[1], y + R], handB: [x + f * hB[1], y + R], head: [x + f * yH, y + R], top: y + 2 * R, H: 2 * R };
  return { hand: [x + f * hF[0], y + hop + hF[1]], handB: [x + f * hB[0], y + hop + hB[1]], backPt: [x - f * 0.62 * R, y + hop + bodyTop - 0.4 * R], head: [x, y + hop + yH], top: y + hop + yH + R * 1.1, H: yH + R };
}
BS.proportion = { name: 'real', heads: 7, scale: 1 };
BS.proportions = { real: { name: 'real', heads: 7, scale: 1 }, chibi: { name: 'chibi', heads: 2, scale: 0.8 } };
/* 没有专门素材的人物：用名字做种子，从色板里挑衣服、头巾、胡子，让一大批人名各不相同 */
BS.variant = function (name, o) {
  o = o || {}; var s = 0, i, pal = BS.style.palette, h = function (k) { return U.hash(s, k); }; for (i = 0; i < name.length; i++) s = (s * 31 + name.charCodeAt(i)) % 100003;
  function pick(a, k) { return a[Math.floor(h(k) * a.length) % a.length]; }
  var co = { skin: pick(pal.skin, 1), hair: pick(pal.hair, 2), garment: pick(pal.cloth, 3), cut: h(4) > 0.5 ? 'robe' : 'tunic', belt: pick(pal.accent, 5), shoes: '#8a5a36', build: 0.94 + h(6) * 0.1, girth: (h(7) - 0.5) * 0.3 };
  if (o.sex === 'f') { co.headwear = 'scarf'; co.headColor = pick(pal.cloth, 8); co.cut = 'robe'; } else { if (h(9) > 0.45) { co.headwear = 'scarf'; co.headColor = pick(pal.cloth, 10); if (h(11) > 0.5) co.band = pick(pal.accent, 12); } if (h(13) > 0.4) { co.beard = h(14) > 0.7 ? 'long' : 'short'; co.beardColor = o.old ? '#e4e0d4' : co.hair; } }
  if (!co.headwear) co.hairStyle = ['short', 'curly', 'bowl', 'bald', 'topknot'][Math.floor(h(15) * 5) % 5]; else if (o.sex !== 'f' && h(16) > 0.7) co.headwear = h(17) > 0.5 ? 'turban' : 'cap'; if (o.sex === 'f') { co.headwear = 'veil'; co.hairStyle = 'long'; } else if (!co.beard && h(18) > 0.6) co.beard = h(19) > 0.5 ? 'goatee' : 'full'; if (co.beard && !co.beardColor) co.beardColor = co.hair;
  if (co.cut === 'tunic') { co.legs = 'bare'; co.sleeves = 'short'; } return co;
};

/* ------------------------------------------------------------------ 剧本 */
function Actor(scene, id, def) { this.scene = scene; this.id = id; this.def = def; this.segs = []; this.t = 0; this.x = 0; this.y = 0; this.cur = { facing: 1, prop: null, note: null, face: 'calm' }; }
var ap = Actor.prototype;
ap._push = function (o) { var c = this.cur, k; o.t0 = this.t; o.facing = o.facing || c.facing; o.prop = c.prop; o.note = c.note; if (!o.face) o.face = c.face; this.segs.push(o); this.t = o.t1; return this; };
ap.at = function (x, y, facing) { this.x = x; this.y = y == null ? this.scene.ground(x) : y; if (facing) this.cur.facing = facing; return this; };
ap.face = function (d) { this.cur.facing = d; return this; };
ap.prop = function (p) { this.cur.prop = p || null; return this; };
ap.note = function (k) { this.cur.note = k; return this; };
ap.look = function (f) { this.cur.face = f; return this; };
ap.pose = function (name, secs, o) { o = o || {}; if (o.facing) this.cur.facing = o.facing; return this._push({ kind: 'hold', pose: name, t1: this.t + secs, x: this.x, y: this.y, hidden: o.hidden }); };
ap.until = function (time, name, o) { if (time < this.t - 0.001) { fail(this.id + '：until(' + time + ') 早于当前时刻 ' + this.t.toFixed(1)); time = this.t; } return this.pose(name, time - this.t, o); };
ap.hide = function (secs) { return this.pose('stand', secs, { hidden: true }); };
ap.teleport = function (x, y) { this.x = x; this.y = y == null ? this.scene.ground(x) : y; return this; };
/* walkTo(x)：沿地形走到 x。walkTo([[x,y]…])：沿给定路径走。{speed 米每秒, by 到达时刻} 二选一 */
ap.walkTo = function (to, o) {
  o = o || {}; var pts = [[this.x, this.y]], i, x, d, sc = this.scene, len = 0, cum = [0];
  if (typeof to === 'number') { d = to > this.x ? 1 : -1; for (x = this.x + d; (to - x) * d > 0; x += d) pts.push([x, sc.ground(x)]); pts.push([to, o.y == null ? sc.ground(to) : o.y]); } else for (i = 0; i < to.length; i++) pts.push(to[i]);
  for (i = 1; i < pts.length; i++) { len += Math.sqrt(Math.pow(pts[i][0] - pts[i - 1][0], 2) + Math.pow(pts[i][1] - pts[i - 1][1], 2)); cum.push(len); }
  var dur = o.by != null ? o.by - this.t : len / (o.speed || 1.2); if (dur <= 0) { fail(this.id + '：walkTo 没有时间可走，当前时刻 ' + this.t.toFixed(1)); dur = 0.01; }
  var last = pts[pts.length - 1]; this.cur.facing = last[0] >= this.x ? 1 : -1; this._push({ kind: 'walk', pose: o.pose || 'walk', t1: this.t + dur, pts: pts, cum: cum, len: len }); this.x = last[0]; this.y = last[1]; return this;
};
function blendPose(a, b, t) {
  if (!a || !b || t >= 1 || a.rot || b.rot) return b;
  if (t <= 0) return a;
  return {
    legF: [U.lerp(a.legF[0], b.legF[0], t), U.lerp(a.legF[1], b.legF[1], t)],
    legB: [U.lerp(a.legB[0], b.legB[0], t), U.lerp(a.legB[1], b.legB[1], t)],
    armF: [U.lerp(a.armF[0], b.armF[0], t), U.lerp(a.armF[1], b.armF[1], t)],
    armB: [U.lerp(a.armB[0], b.armB[0], t), U.lerp(a.armB[1], b.armB[1], t)],
    lean: U.lerp(a.lean || 0, b.lean || 0, t),
    head: U.lerp(a.head || 0, b.head || 0, t),
    rot: b.rot || 0,
    sit: b.sit,
    closed: b.closed,
    bob: b.bob != null ? U.lerp(a.bob || 0, b.bob || 0, t) : a.bob != null ? U.lerp(a.bob, 0, t) : undefined
  };
}
ap.state = function (s) {
  var a = this.segs, lo = 0, hi = a.length - 1, m, g, idx = 0; if (!a.length) return null;
  if (s <= a[0].t0) { idx = 0; g = a[0]; }
  else if (s >= a[hi].t1) { idx = hi; g = a[hi]; }
  else { while (lo < hi) { m = (lo + hi) >> 1; if (a[m].t1 <= s) lo = m + 1; else hi = m; } idx = lo; g = a[lo]; }
  var r = { pose: g.pose, facing: g.facing, prop: g.prop, note: g.note, face: g.face, hidden: !!g.hidden, ph: 0, moving: false, x: g.x, y: g.y };
  if (g.kind === 'walk') { var u = U.clamp((s - g.t0) / (g.t1 - g.t0), 0, 1), d = u * g.len, i = 1; while (i < g.cum.length - 1 && g.cum[i] < d) i++; var k = (d - g.cum[i - 1]) / Math.max(1e-6, g.cum[i] - g.cum[i - 1]), p = g.pts[i - 1], q = g.pts[i]; r.x = p[0] + (q[0] - p[0]) * k; r.y = p[1] + (q[1] - p[1]) * k; r.ph = d / 0.34; r.moving = u > 0 && u < 1; r.slope = (q[1] - p[1]) / Math.max(0.01, Math.abs(q[0] - p[0])); if (!r.moving) r.pose = 'stand'; }
  if (idx > 0 && !g.hidden && s >= g.t0 && s - g.t0 < 0.32) {
    var prev = a[idx - 1];
    if (prev && !prev.hidden && Math.abs((prev.kind === 'walk' ? prev.pts[prev.pts.length - 1][0] : prev.x) - (g.kind === 'walk' ? g.pts[0][0] : g.x)) < 0.8) {
      r.prevPose = prev.kind === 'walk' ? 'stand' : prev.pose;
      r.blend = U.smooth((s - g.t0) / 0.32);
    }
  }
  return r;
};

/* ------------------------------------------------------------------ 场景 */
function Scene(def) { this.def = def; this.id = def.id; this.layers = { under: [], back: [], mid: [], front: [], fx: [] }; this.actors = {}; this.people = []; this.hotspots = []; this.actions = def.actions || []; this.tour = def.tour || []; this.verses = def.verses || []; this.speech = def.speech || []; this.book = def.scripture || ''; this.end = def.end || 60; this.ground = def.ground || function () { return 0; }; }
var sp = Scene.prototype;
sp.t = function (key) { var tb = (BS.text[this.id] || {})[BS.lang || 'zh'] || {}, v = tb[key]; if (v == null) { if (key != null) fail('缺少文字：' + this.id + ' / ' + BS.lang + ' / ' + key); return key || ''; } return v; };
['under', 'back', 'mid', 'front', 'fx'].forEach(function (L) { sp[L] = function (o, fn) { if (typeof o === 'function') { fn = o; o = {}; } this.layers[L].push({ z: o.z || 0, fn: fn, name: o.name }); this.layers[L].sort(function (a, b) { return a.z - b.z; }); return this; }; });
/* 有剧本的演员。def: {asset:'person/abraham'} 或 {costume} 或 {animal:'animal/ram'} */
sp.actor = function (id, def) { var a = new Actor(this, id, def || {}); this.actors[id] = a; this.people.push(a); a.seed = this.people.length * 7 + 1; return a; };
/* 没有剧本的人：state(s) 每帧返回 {x, pose, facing, note, face} */
sp.person = function (id, def) { def.id = id; def.fixed = true; def.seed = (this.people.length + 1) * 7 + 1; this.people.push(def); return this; };
sp.hotspot = function (h) { this.hotspots.push(h); return this; };
/* 这一刻谁在说话。speech 的一项：{ who: 演员编号或 'heaven', v: 节, q: 这一节里第几段引号（从 0 数）或 'all', t0, t1, name: 'heaven' 时显示的称呼 } */
sp.speechAt = function (s) { var a = this.speech, i; for (i = 0; i < a.length; i++) if (s >= a[i].t0 && s < a[i].t1) return a[i]; return null; };
sp.verseAt = function (s) { var v = this.verses, i; for (i = v.length - 1; i >= 0; i--) if (s >= v[i].t0) return v[i]; return v[0]; };
sp.timeOf = function (verse, frac) { var v = this.verses, i; for (i = 0; i < v.length; i++) if (v[i].v === verse) return v[i].t0 + (v[i].t1 - v[i].t0) * U.clamp(frac || 0, 0, 1); return 0; };
BS.scene = function (def) { BS.scenes[def.id] = def; };

/* ------------------------------------------------------------------ 运行时 */
BS.mount = function (canvas, id, opt) {
  opt = opt || {}; var def = BS.scenes[id]; if (!def) { fail('没有这个场景：' + id); return null; }
  var rtState = {
    style: BS.styles[opt.style || 'ink'],
    lang: opt.lang || 'zh',
    proportion: opt.proportion ? BS.proportions[opt.proportion] : BS.proportion,
    partPack: opt.partPack || BS.partPack || 'default',
    cutaway: opt.cutaway !== false,
    reduced: !!opt.reducedMotion
  };
  BS.style = rtState.style; BS.lang = rtState.lang; BS.proportion = rtState.proportion; BS.partPack = rtState.partPack;
  var S = new Scene(def), ctx = canvas.getContext('2d'), dpr = 1, W = 1, H = 1, rt = { scene: S, canvas: canvas, labels: true };
  S.state = {}; S.cutaway = rtState.cutaway; S.placedMap = Object.create(null); def.build(S);
  var view = { x: def.home.x, y: def.home.y, w: def.home.w }, s = 0, target = null, mode = 'scroll', playing = false, speed = 1, amb = 0, last = 0, raf = 0, userHold = false, follow = null, tourAt = -1, action = null, cache = { back: null, front: null }, placed = [], shown = [], hoverSpot = null, dragging = false, camMoving = false, lastDraw = 0, dirty = true, noteKey = null, verseNo = -1, destroyed = false;
  var b = def.bounds;
  function syncGlobal() {
    BS.style = rtState.style; BS.lang = rtState.lang; BS.proportion = rtState.proportion; BS.partPack = rtState.partPack;
    S.cutaway = rtState.cutaway;
  }
  function fitHome() { var h = def.home; return { x: h.x, y: h.y, w: h.w }; }
  function resize() { var r = canvas.getBoundingClientRect(); dpr = Math.min(opt.dpr || window.devicePixelRatio || 1, 2.5); W = Math.max(2, Math.round(r.width * dpr)); H = Math.max(2, Math.round(r.height * dpr)); if (canvas.width !== W || canvas.height !== H) { canvas.width = W; canvas.height = H; cache.back = cache.front = null; dirty = true; } }
  function vh(v) { return v.w * H / W; }
  /* 镜头目标：用户拖动 > 导览 > 段落 > 经节 > 默认 */
  function camTarget() {
    if (userHold) return null; var c = null, vs;
    if (tourAt >= 0) c = S.tour[tourAt]; else if (follow) { var p = placed.filter(function (q) { return q.id === follow; })[0]; if (p) c = { x: p.x, y: p.y + 1.2, w: Math.min(view.w, 18) }; }
    if (!c && action && action.cam) c = action.cam; if (!c) { vs = S.verseAt(s); c = vs && vs.cam; }
    if (!c) return fitHome();
    if (typeof c === 'function') c = c(s, S);
    if (c.follow) { var q = S.actors[c.follow].state(s); c = { x: q.x + (c.dx || 0), y: q.y + (c.dy == null ? 1.6 : c.dy), w: c.w || 16, person: true }; }
    var w = c.w, minW = c.h ? c.h * W / H : 0; if (minW > w) w = minW; /* 竖屏时保证高度方向装得下 */
    if (c.follow !== undefined || c.person) { var maxW = (W / dpr) / 48 * 1.7; if (w > maxW) w = maxW; }   /* 跟随时人物至少 48 像素高 */
    return { x: c.x, y: c.y, w: w };
  }
  function clampView(v) { v = v || view; v.w = U.clamp(v.w, 5, (b.x1 - b.x0) * 1.15); var hw = v.w / 2, hh = vh(v) / 2; v.x = U.clamp(v.x, b.x0 + Math.min(hw, (b.x1 - b.x0) / 2), b.x1 - Math.min(hw, (b.x1 - b.x0) / 2)); v.y = U.clamp(v.y, b.y0 + Math.min(hh, (b.y1 - b.y0) / 2), b.y1 - Math.min(hh, (b.y1 - b.y0) / 2)); }
  function update(dt) {
    if (!rtState.reduced) amb += dt;
    if (playing) { var spd = speed, sk = S.speechAt(s), tx = sk ? BS.quote(S.book, sk.v, sk.q) : ''; if (tx) spd = Math.min(speed, (sk.t1 - sk.t0) / (1.2 + tx.length * (BS.lang === 'en' ? 0.05 : 0.13))); s += dt * spd; if (action && s >= action.t1) { s = action.t1; playing = false; action = null; emit('play', false); } if (s >= S.end) { s = S.end; playing = false; emit('play', false); } }
    else if (target != null) { var d = target - s; if (rtState.reduced || Math.abs(d) < 0.02) { s = target; target = null; } else s += d * Math.min(1, dt * 7); }
    var c = camTarget(); camMoving = false;
    
    if (c) {
      clampView(c);
      var dx = c.x - view.x, dy = c.y - view.y, dw = c.w - view.w;
      camMoving = !rtState.reduced && Math.abs(dx) + Math.abs(dy) + Math.abs(dw) > 0.025;
      if (camMoving) {
        var k = 1 - Math.exp(-dt * 4.5);
        view.x += dx * k; view.y += dy * k; view.w += dw * k;
      } else view = c;
    }
    clampView();
    var vs = S.verseAt(s); if (vs && vs.v !== verseNo) { verseNo = vs.v; emit('verse', verseNo); }
  }
  /* 静态图层缓存：比视口大一圈的位图，视口走出去或缩放变了才重画 */
  function staticLayer(name) {
    var c = cache[name], k = W / view.w, hw = view.w / 2, hh = vh(view) / 2, m = 0.5;
    var ok = c && c.style === rtState.style && c.prop === rtState.proportion && c.cutaway === rtState.cutaway && c.biome === S.biomeOverride && view.x - hw >= c.x0 && view.x + hw <= c.x1 && view.y - hh >= c.y0 && view.y + hh <= c.y1 && Math.abs(c.k / k - 1) < 0.02;
    if (!ok) { if (c && Math.abs(c.k / k - 1) >= 0.02 && Math.abs(c.k / k - 1) < 0.5 && c.wait < 8 && view.x - hw >= c.x0 && view.x + hw <= c.x1 && view.y - hh >= c.y0 && view.y + hh <= c.y1) { c.wait++; } else {
      if (BS.kitbash && name === 'back') BS.kitbash.resetStats('static');
      var cv = (c && c.cv) || document.createElement('canvas'), cw = Math.round(W * (1 + 2 * m)), ch = Math.round(H * (1 + 2 * m)); cv.width = cw; cv.height = ch; var g = new G(cv.getContext('2d'), rtState.style, dpr), v = { x: view.x, y: view.y, w: view.w * (1 + 2 * m) }; g.setView(v, cw, ch); g.t = 0; g.s = s; g.static = true;
      S.layers[name].forEach(function (L) { try { L.fn(g, s, S); } catch (e) { fail(name + ' / ' + (L.name || '') + '：' + e.message); } });
      c = cache[name] = { cv: cv, k: k, x0: view.x - hw * (1 + 2 * m), x1: view.x + hw * (1 + 2 * m), y0: view.y - hh * (1 + 2 * m), y1: view.y + hh * (1 + 2 * m), cx: view.x, cy: view.y, style: rtState.style, prop: rtState.proportion, cutaway: rtState.cutaway, biome: S.biomeOverride, wait: 0 }; } }
    else c.wait = 0;
    var sc = k / c.k, dw = c.cv.width * sc, dh = c.cv.height * sc; ctx.drawImage(c.cv, W / 2 - (view.x - c.cx) * k - dw / 2, H / 2 + (view.y - c.cy) * k - dh / 2, dw, dh);
  }
  function live(name, g) { S.layers[name].forEach(function (L) { try { L.fn(g, s, S); } catch (e) { fail(name + ' / ' + (L.name || '') + '：' + e.message); } }); }
  function drawPeople(g) {
    placed.length = 0; S.placedMap = Object.create(null); var cur = null;
    S.people.forEach(function (p) {
      var st2, d, id = p.id;
      if (p.fixed) { st2 = p.state ? p.state(s, S) : {}; d = p; if (st2.x == null) st2.x = p.x; if (st2.y == null) st2.y = S.ground(st2.x); } else { st2 = p.state(s); d = p.def; if (!st2) return; }
      if (st2.hidden) return; var asset = d.asset ? A.get(d.asset) : null, name = d.name || (asset && asset.label) || id;
      if (d.animal) { A.draw(g, d.animal, st2.x, st2.y, { facing: st2.facing, ph: st2.ph, moving: st2.moving, pose: st2.pose, seed: p.seed, opts: st2.opts || d.opts }); var anm = { id: id, x: st2.x, y: st2.y, h: 1, name: name, note: st2.note, facing: st2.facing || 1 }; placed.push(anm); S.placedMap[id] = anm; return; }
      var spk = S.speechAt(s), talking = !!(spk && spk.who === id); var pose = st2.pose; if (talking && typeof pose === 'string' && /^(stand|listen|talk|lookup|lean)$/.test(pose)) pose = 'talk';   /* 上坡前倾由 walk 姿势加 lean 处理 */
      var pr = typeof pose === 'string' ? BS.pose(pose, amb, st2.ph, p.seed) : pose;
      if (st2.prevPose && st2.blend != null && st2.blend < 1) {
        var pr0 = typeof st2.prevPose === 'string' ? BS.pose(st2.prevPose, amb, st2.ph, p.seed) : st2.prevPose;
        pr = blendPose(pr0, pr, st2.blend);
      }
      if (st2.moving && st2.slope) pr.lean += U.clamp(st2.slope, -0.3, 0.6) * 0.25;
      var out = BS.figure(g, st2.x, st2.y, { asset: asset && d.asset, costume: (asset && A.costume(d.asset)) || d.costume, pose: pr, facing: st2.facing, face: st2.face, prop: st2.prop, back: d.back && d.back(s, S), ph: st2.ph, seed: p.seed, talking: talking });
      var entry = { id: id, x: st2.x, y: st2.y, top: out ? out.top : st2.y + 1.7, hx: out ? out.head[0] : st2.x, h: out ? out.H : 1.7, hand: out && out.hand, handB: out && out.handB, backPt: out && out.backPt, facing: st2.facing || 1, name: name, note: st2.note, lead: !!d.lead };
      placed.push(entry); S.placedMap[id] = entry; if (d.lead && st2.note) cur = st2.note;
    });
    if (cur !== noteKey) { noteKey = cur; emit('note', cur ? S.t(cur) : ''); }
  }
  function drawHotspots(g) {
    shown.length = 0; if (rt.labels === false) return; var list = S.hotspots.slice().sort(function (a, c) { return (c.priority || 5) - (a.priority || 5); }), d = g.dpr, c = g.ctx, pulse = 0.5 + 0.5 * Math.sin(amb * 3.2);
    list.forEach(function (h) {
      if (h.guide && rt.fieldNotes !== true) return;
      if (h.cutawayOnly && S.cutaway === false) return;
      if (h.storybookOnly && S.cutaway !== false) return;
      if (h.minPx && g.px / d < h.minPx) return; var p = g.pt(h.x, h.y), j; if (p[0] < 12 * d || p[1] < 12 * d || p[0] > W - 12 * d || p[1] > H - 12 * d) return;
      for (j = 0; j < shown.length; j++) if (Math.abs(shown[j].sx - p[0]) < 30 * d && Math.abs(shown[j].sy - p[1]) < 30 * d) return;
      shown.push({ h: h, sx: p[0], sy: p[1] });
      var sel = rt.openSpot === h, hov = hoverSpot === h, r = (sel || hov ? 9.5 : 8) * d;
      c.save();
      if (sel || hov) { c.beginPath(); c.arc(p[0], p[1], r + (4 + 2 * pulse) * d, 0, TAU); c.fillStyle = sel ? 'rgba(164,73,47,0.22)' : 'rgba(255,248,220,0.42)'; c.fill(); }
      else { c.beginPath(); c.arc(p[0], p[1], r + (2.5 + 1.5 * pulse) * d, 0, TAU); c.strokeStyle = h.added ? 'rgba(130,160,110,0.35)' : 'rgba(164,73,47,0.28)'; c.lineWidth = 1.2 * d; c.stroke(); }
      c.beginPath(); c.arc(p[0], p[1], r, 0, TAU);
      c.fillStyle = sel ? BS.style.ui.pinOn : (h.added ? BS.style.ui.pinAdded : BS.style.ui.pin);
      c.globalAlpha = sel || hov ? 0.98 : 0.84; c.fill();
      c.globalAlpha = sel || hov ? 1 : 0.85; c.lineWidth = 1.25 * d; c.strokeStyle = BS.style.line.ink; c.stroke();
      c.fillStyle = sel ? '#fff' : BS.style.line.ink; c.font = '600 ' + (h.added ? 10 : 9) * d + 'px ' + BS.style.type.text[BS.lang]; c.textAlign = 'center'; c.textBaseline = 'middle';
      c.fillText(h.guide ? '◈' : (h.added ? '+' : '✦'), p[0], p[1] + 0.4 * d);
      if (hov && !sel) {
        var title = h.label || S.t(h.title);
        c.font = '600 ' + 11.5 * d + 'px ' + BS.style.type.text[BS.lang];
        var tw = c.measureText(title).width + 14 * d, th = 22 * d, tx = U.clamp(p[0] - tw / 2, 6 * d, W - tw - 6 * d), ty = p[1] - r - th - 6 * d;
        if (ty < 6 * d) ty = p[1] + r + 6 * d;
        c.globalAlpha = 0.94; c.fillStyle = '#fffdf6'; c.beginPath(); c.roundRect ? c.roundRect(tx, ty, tw, th, 6 * d) : c.rect(tx, ty, tw, th); c.fill();
        c.strokeStyle = BS.style.line.ink; c.lineWidth = 1 * d; c.stroke();
        c.fillStyle = BS.style.line.ink; c.textAlign = 'center'; c.fillText(title, tx + tw / 2, ty + th / 2 + 0.5 * d);
      }
      c.restore();
    });
  }
  /* 对话框：人物的话画在头顶，尾巴指向说话的人；从天上来的话画在画面上方，后面有一团光，不画形象。
     字号和宽度跟着画布宽度走，手机竖屏也放得下。文字是经文原文，由 BS.quote 取。 */
  function wrapText(c, text, maxW) { var lines = [], cur = '', i, ch, words = /[\u3000-\u9fff\uff00-\uffef]/.test(text) ? text.split('') : (text.match(/\S+\s*/g) || [text]); for (i = 0; i < words.length; i++) { ch = words[i]; if (cur && c.measureText(cur + ch).width > maxW && !/^[，。！？；：、」』）”’,.!?;:]/.test(ch)) { lines.push(cur); cur = ch; } else cur += ch; } if (cur) lines.push(cur); return lines; }
  function drawSpeech(g) {
    var sk = S.speechAt(s); if (!sk) return; var text = BS.quote(S.book, sk.v, sk.q); if (!text) return;
    var c = ctx, d = dpr, cw = W / d, fs = U.clamp(cw / 27, 14, 19) * d, pad = 10 * d, heaven = sk.who === 'heaven', tag = heaven && sk.name ? S.t(sk.name) : '', font = BS.style.type.text[BS.lang || 'zh'], al = U.clamp((s - sk.t0) / 0.5, 0, 1) * U.clamp((sk.t1 - s) / 0.4, 0, 1), p = null, i;
    if (!heaven) { for (i = 0; i < placed.length; i++) if (placed[i].id === sk.who) p = placed[i]; if (!p) return; }
    c.save(); c.font = fs + 'px ' + font; var lines = wrapText(c, text, Math.min(W * (heaven ? 0.9 : 0.8), (heaven ? 26 : 19) * fs) - pad * 2), lh = fs * 1.5, bw = pad * 2, th2 = tag ? fs * 1.15 : 0, bh, bx, by, pt;
    lines.forEach(function (L) { bw = Math.max(bw, c.measureText(L).width + pad * 2); }); bh = lines.length * lh + pad * 1.6 + th2;
    if (heaven) { bx = (W - bw) / 2; by = 14 * d; var gr = c.createRadialGradient(W / 2, -H * 0.05, 0, W / 2, -H * 0.05, Math.max(W * 0.45, bh * 1.8)); gr.addColorStop(0, 'rgba(255,246,205,' + 0.6 * al + ')'); gr.addColorStop(1, 'rgba(255,246,205,0)'); c.fillStyle = gr; c.fillRect(0, 0, W, H); }
    else { pt = g.pt(p.hx, p.top + 0.12); bx = U.clamp(pt[0] - bw * 0.5, 6 * d, Math.max(6 * d, W - bw - 6 * d)); by = Math.max(6 * d, pt[1] - bh - 12 * d); }
    c.globalAlpha = al; var r = 12 * d, x1 = bx + bw, y1 = by + bh; c.beginPath(); c.moveTo(bx + r, by); c.arcTo(x1, by, x1, y1, r); c.arcTo(x1, y1, bx, y1, r);
    if (!heaven && pt[1] > y1 + 4 * d) { var tx0 = U.clamp(pt[0], bx + r + 8 * d, x1 - r - 8 * d); c.lineTo(tx0 + 8 * d, y1); c.lineTo(pt[0], Math.min(pt[1], y1 + 12 * d)); c.lineTo(tx0 - 8 * d, y1); }
    c.arcTo(bx, y1, bx, by, r); c.arcTo(bx, by, x1, by, r); c.closePath();
    c.shadowColor = 'rgba(60,40,20,0.25)'; c.shadowBlur = 6 * d; c.shadowOffsetY = 2 * d; c.fillStyle = heaven ? '#fff8dc' : '#fffdf4'; c.fill(); c.shadowColor = 'rgba(0,0,0,0)'; c.lineWidth = 1.5 * d; c.strokeStyle = heaven ? '#c9a24a' : BS.style.line.ink; c.lineJoin = 'round'; c.stroke();
    c.textBaseline = 'middle'; c.textAlign = 'left'; if (tag) { c.font = '600 ' + fs * 0.72 + 'px ' + font; c.fillStyle = '#9a6a1e'; c.fillText(tag, bx + pad, by + pad * 0.8 + fs * 0.4); c.font = fs + 'px ' + font; }
    c.fillStyle = BS.style.line.ink; lines.forEach(function (L, n) { c.fillText(L, bx + pad, by + pad * 0.8 + th2 + lh * (n + 0.5)); }); c.restore();
  }
  function render() {
    if (destroyed) return;
    syncGlobal(); resize(); dirty = false; var g = new G(ctx, rtState.style, dpr); g.setView(view, W, H); g.t = amb; g.s = s;
    if (BS.kitbash) BS.kitbash.resetStats('live');
    ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.fillStyle = rtState.style.paper.color; ctx.fillRect(0, 0, W, H);
    live('under', g); staticLayer('back'); live('mid', g); drawPeople(g); staticLayer('front'); live('fx', g);
    g.kit.paper(ctx, W, H, rtState.style, dpr); drawHotspots(g); drawSpeech(g); rt.g = g;
  }
  function frame(now) {
    if (destroyed) return;
    raf = requestAnimationFrame(frame);
    if (document.hidden) { last = now; return; }
    // Resolve new targets and size changes even when the paused scene is asleep.
    resize();
    var active = dirty || playing || target != null || dragging || camMoving;
    if (!active && (rtState.reduced || opt.idleAnimation === false)) { last = now; return; }
    if (!active && now - lastDraw < 40) return;
    var dt = Math.min(0.1, (now - last) / 1000 || 0); last = now; lastDraw = now;
    update(dt); render(); emit('tick', s);
  }
  var subs = {}; function emit(ev, v) { (subs[ev] || []).forEach(function (f) { f(v); }); }
  rt.on = function (ev, f) { (subs[ev] = subs[ev] || []).push(f); return rt; };
  rt.start = function () { resize(); view = fitHome(); last = lastDraw = performance.now(); if (!raf) raf = requestAnimationFrame(frame); return rt; };
  rt.stop = function () { cancelAnimationFrame(raf); raf = 0; };
  // An inline reference reader suspends this same canvas without resetting the camera.
  rt.suspend = function () {
    var wasRunning = !!raf, resumed = false;
    rt.stop();
    return function () {
      if (resumed || destroyed) return;
      resumed = true; last = lastDraw = performance.now();
      if (wasRunning && !raf) raf = requestAnimationFrame(frame);
    };
  };
  /* 读经滚动：读到第 verse 节的 frac（0 到 1） */
  rt.read = function (verse, frac) { target = S.timeOf(verse, frac); playing = false; action = null; userHold = false; tourAt = -1; follow = null; };
  rt.invalidate = function () { dirty = true; };
  rt.setReducedMotion = function (on) { rtState.reduced = !!on; dirty = true; };
  rt.seek = function (timeSec, options) { s = U.clamp(timeSec, 0, S.end); target = null; playing = false; action = null; var vs = S.verseAt(s); if (vs && vs.v !== verseNo) { verseNo = vs.v; emit('verse', verseNo); } if (options && options.frame) {
    userHold = false; follow = null; tourAt = -1;
    resize(); var shot = camTarget(); if (shot) { clampView(shot); view = shot; } camMoving = false;
  }
  emit('play', false); render(); emit('tick', s); };
  rt.play = function (on, sp2) { playing = on; if (sp2) speed = sp2; if (on) { userHold = false; tourAt = -1; target = null; if (s >= S.end - 0.01) s = 0; } emit('play', on); };
  rt.isPlaying = function () { return playing; };
  rt.setSpeed = function (v) { speed = v; };
  rt.runAction = function (id) { var a = S.actions.filter(function (q) { return q.id === id; })[0]; if (!a) return; action = a; s = a.t0; target = null; userHold = false; tourAt = -1; follow = null; rt.play(true); };
  rt.tourTo = function (i) { dirty = true; tourAt = i; userHold = false; follow = null; if (i >= 0 && S.tour[i].t != null) { target = S.tour[i].t; playing = false; } return S.tour[i]; };
  rt.time = function () { return s; };
  rt.release = function () { userHold = false; follow = null; view = Object.assign({}, view); dirty = true; };
  rt.focusWorld = function (x, y, w) { userHold = true; follow = null; tourAt = -1; view.x = x; view.y = y; if (w) view.w = w; clampView(); emit('hold', true); render(); };
  rt.focusActor = function (actorId) { var p = S.placedMap && S.placedMap[actorId]; if (!p) return false; follow = actorId; userHold = false; tourAt = -1; dirty = true; emit('person', { id: p.id, name: S.t(p.name), note: p.note ? S.t(p.note) : '' }); return true; };
  rt.setStyle = function (name) { rtState.style = BS.styles[name]; BS.style = rtState.style; cache.back = cache.front = null; render(); };
  rt.setPack = function (id, on) { BS.setPack(id, on); cache.back = cache.front = null; render(); };
  rt.setPartPack = function (packId, cb) { A.loadPartPack(packId, function () { rtState.partPack = packId || 'default'; BS.partPack = rtState.partPack; cache.back = cache.front = null; emit('partPack', rtState.partPack); render(); if (cb) cb(); }); };
  rt.setCutaway = function (on) { rtState.cutaway = !!on; S.cutaway = rtState.cutaway; cache.back = null; emit('cutaway', rtState.cutaway); render(); };
  rt.setBiome = function (name) { S.biomeOverride = name || null; cache.back = cache.front = null; emit('biome', S.biomeOverride); render(); };
  rt.setProportion = function (name) { rtState.proportion = BS.proportions[name]; BS.proportion = rtState.proportion; cache.back = cache.front = null; render(); };
  rt.setLang = function (l) { rtState.lang = l; BS.lang = l; cache.back = cache.front = null; noteKey = '?'; render(); };
  rt.zoomBy = function (f) { zoomAt([W / 2, H / 2], f); render(); };
  /* 手势：拖动、滚轮和双指缩放、点人物跟随、点标注展开与悬停提示 */
  var ptrs = {}, moved = 0, pinch = 0;
  function local(e) { var r = canvas.getBoundingClientRect(); return [(e.clientX - r.left) * dpr, (e.clientY - r.top) * dpr]; }
  function zoomAt(p, f) { var k = W / view.w, wx = view.x + (p[0] - W / 2) / k, wy = view.y - (p[1] - H / 2) / k; view.w = U.clamp(view.w / f, 5, (b.x1 - b.x0) * 1.15); k = W / view.w; view.x = wx - (p[0] - W / 2) / k; view.y = wy + (p[1] - H / 2) / k; userHold = true; emit('hold', true); }
  function onDown(e) { canvas.setPointerCapture(e.pointerId); ptrs[e.pointerId] = local(e); moved = 0; pinch = 0; dragging = true; }
  function onMove(e) {
    var p = local(e), p0 = ptrs[e.pointerId];
    if (!p0) {
      var found = null, i;
      for (i = 0; i < shown.length; i++) if (Math.abs(shown[i].sx - p[0]) < 15 * dpr && Math.abs(shown[i].sy - p[1]) < 15 * dpr) { found = shown[i].h; break; }
      if (found !== hoverSpot) { hoverSpot = found; dirty = true; canvas.style.cursor = found ? 'pointer' : 'grab'; }
      return;
    }
    var ids = Object.keys(ptrs), k = W / view.w;
    if (ids.length === 1) { moved += Math.abs(p[0] - p0[0]) + Math.abs(p[1] - p0[1]); if (moved > 6 * dpr) { view.x -= (p[0] - p0[0]) / k; view.y += (p[1] - p0[1]) / k; userHold = true; follow = null; emit('hold', true); } }
    ptrs[e.pointerId] = p;
    if (ids.length === 2) { var a = ptrs[ids[0]], c = ptrs[ids[1]], d = Math.sqrt(Math.pow(a[0] - c[0], 2) + Math.pow(a[1] - c[1], 2)); if (pinch) zoomAt([(a[0] + c[0]) / 2, (a[1] + c[1]) / 2], d / pinch); pinch = d; moved = 99; }
  }
  function up(e) { var p = ptrs[e.pointerId]; delete ptrs[e.pointerId]; if (!Object.keys(ptrs).length) dragging = false; pinch = 0; if (!p || moved > 6 * dpr || e.type === 'pointercancel') return; rt.tap(p[0], p[1]); }
  function onWheel(e) { e.preventDefault(); dirty = true; zoomAt(local(e), Math.exp(-e.deltaY * 0.0015)); }
  canvas.addEventListener('pointerdown', onDown);
  canvas.addEventListener('pointermove', onMove);
  canvas.addEventListener('pointerup', up); canvas.addEventListener('pointercancel', up);
  canvas.addEventListener('wheel', onWheel, { passive: false });
  rt.tap = function (sx, sy) {
    dirty = true; var i, best = null, k = W / view.w;
    for (i = 0; i < shown.length; i++) if (Math.abs(shown[i].sx - sx) < 16 * dpr && Math.abs(shown[i].sy - sy) < 16 * dpr) { rt.openSpot = shown[i].h; emit('spot', shown[i].h); return; }
    var wx = view.x + (sx - W / 2) / k, wy = view.y - (sy - H / 2) / k; placed.forEach(function (p) { if (Math.abs(p.x - wx) < Math.max(0.8, 14 * dpr / k) && wy > p.y - 0.4 && wy < p.y + p.h + 0.6) best = p; });
    if (best) { follow = best.id; userHold = false; tourAt = -1; dirty = true; emit('person', { id: best.id, name: S.t(best.name), note: best.note ? S.t(best.note) : '' }); return; }
    rt.openSpot = null; emit('spot', null);
  };
  rt.destroy = function () {
    destroyed = true; rt.stop();
    canvas.removeEventListener('pointerdown', onDown);
    canvas.removeEventListener('pointermove', onMove);
    canvas.removeEventListener('pointerup', up);
    canvas.removeEventListener('pointercancel', up);
    canvas.removeEventListener('wheel', onWheel);
    if (cache.back && cache.back.cv) cache.back.cv.width = cache.back.cv.height = 0;
    if (cache.front && cache.front.cv) cache.front.cv.width = cache.front.cv.height = 0;
    cache.back = cache.front = null; subs = {};
  };
  /* 开发接口：测试用 */
  BS.dev = { setTime: function (t) { s = t; target = t; playing = false; }, setView: function (v) { if (v) { view = { x: v.x, y: v.y, w: v.w }; userHold = true; } else userHold = false; }, render: function (dt) { update(dt || 0); render(); }, settle: function () { var i; userHold = false; for (i = 0; i < 80; i++) update(0.1); render(); }, errors: function () { return errors.slice(); }, rt: rt, view: function () { return view; } };
  return rt;
};
BS.errors = function () { return errors.slice(); };
})();
