// OneBible • fx/cloud
/* 素材 fx/cloud */
(function () {
  var A = BS.assets, U = BS.util, K = BS.assetKit, TAU = Math.PI * 2, PI = Math.PI, hash = U.hash, mix = U.mix, ink = K.ink, quad = K.quad, blob = K.blob, puff = K.puff;
  A.define('fx/cloud', { terms: { zh: ['云', '云彩'], en: ['cloud'], ja: ['雲'] }, draw: function (g, x, y, o) { var w = o.w || 10, i, s = o.seed || 1, al = o.alpha == null ? 0.95 : o.alpha, n = 6, px, py, r; g.ellipse(x, y - w * 0.03, w * 0.5, w * 0.07, { fill: '#b9bfc4', alpha: al * 0.55, flat: true }); for (i = 0; i < n; i++) { px = x + (i - (n - 1) / 2) * w * 0.15; r = w * (0.1 + 0.07 * Math.sin((i + 0.5) / n * PI) + hash(i, s) * 0.03); py = y + r * 0.55; g.circle(px - r * 0.04, py + r * 0.06, r, { fill: o.color || '#fbf7ea', alpha: al, flat: true }); } g.ellipse(x, y + w * 0.02, w * 0.46, w * 0.06, { fill: o.color || '#fbf7ea', alpha: al, flat: true }); } });
})();


