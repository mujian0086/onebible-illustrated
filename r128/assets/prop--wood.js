// OneBible • prop/wood
/* 素材 prop/wood */
(function () {
  var A = BS.assets, U = BS.util, K = BS.assetKit, TAU = Math.PI * 2, PI = Math.PI, hash = U.hash, mix = U.mix, ink = K.ink, quad = K.quad, blob = K.blob, puff = K.puff;
  A.define('prop/wood', { terms: { zh: ['柴', '燔祭的柴'], en: ['wood'], ja: ['薪', 'たきぎ'], he: ['עֵצִים'] }, draw: function (g, x, y, o) {
    if (BS.kitbash) { BS.kitbash.logPile(g, x, y, o); return; }
    var n = o.n || 6, len = o.len || 1, s = o.seed || 4, i;
    for (i = 0; i < n; i++) { var r = Math.floor(i / 4), cx = (i % 4) * 0.085 - 0.13 + (r % 2) * 0.04; g.line(x - len / 2 + hash(i, s) * 0.12, y + 0.045 + r * 0.08 + cx * 0.02, x + len / 2 - hash(i, s + 1) * 0.12, y + 0.045 + r * 0.08 + (hash(i, s + 2) - 0.5) * 0.05, { stroke: i % 3 ? '#9a6f43' : '#7a5230', lw: 0.075, flat: true }); }
  } });
})();


