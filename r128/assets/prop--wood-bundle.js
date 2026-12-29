// OneBible • prop/wood-bundle
/* 素材 prop/wood-bundle */
(function () {
  var A = BS.assets, U = BS.util, K = BS.assetKit, TAU = Math.PI * 2, PI = Math.PI, hash = U.hash, mix = U.mix, ink = K.ink, quad = K.quad, blob = K.blob, puff = K.puff;
  A.define('prop/wood-bundle', { terms: { zh: ['柴'], en: ['wood'], ja: ['薪'] }, draw: function (g, x, y, o) {
    var H = o.H || 1.5, i, KB = BS.kitbash;
    g.push().translate(x, y).rotate(-0.22);
    if (KB) {
      for (i = 0; i < 6; i++) {
        var bx = ((i % 3) - 1) * 0.065;
        var by0 = -H * 0.22 + hash(i, 3) * 0.06, by1 = H * 0.29 - hash(i, 4) * 0.08;
        KB.log(g, bx, by0, bx + (hash(i, 5) - 0.5) * 0.03, by1, 0.038, { color: i % 2 ? '#9a6f43' : '#7a5230', seed: i + 10, elev: 0.4 });
      }
    } else {
      for (i = 0; i < 7; i++) g.line((i % 3) * 0.07 - 0.07, -H * 0.24 + hash(i, 3) * 0.08, (i % 3) * 0.07 - 0.07 + (hash(i, 5) - 0.5) * 0.04, H * 0.3 - hash(i, 4) * 0.1, { stroke: i % 2 ? '#9a6f43' : '#7a5230', lw: 0.07, flat: true });
    }
    g.rect(-0.14, 0.09, 0.28, 0.045, { fill: '#b38650', stroke: ink(g), lw: 'hair', flat: true });
    g.rect(-0.14, -0.2, 0.28, 0.045, { fill: '#b38650', stroke: ink(g), lw: 'hair', flat: true });
    g.pop();
  } });
})();


