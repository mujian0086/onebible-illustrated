// OneBible • prop/firepot
/* 素材 prop/firepot */
(function () {
  var A = BS.assets, U = BS.util, K = BS.assetKit, TAU = Math.PI * 2, PI = Math.PI, hash = U.hash, mix = U.mix, ink = K.ink, quad = K.quad, blob = K.blob, puff = K.puff;
  A.define('prop/firepot', { terms: { zh: ['火'], en: ['fire'], ja: ['火'] }, draw: function (g, x, y, o) { var t = g.t; g.line(x, y, x, y - 0.14, { stroke: '#6b3f28', lw: 'hair', flat: true }); y -= 0.32; g.curve([[x - 0.1, y + 0.16], [x - 0.16, y], [x - 0.06, y], [x, y - 0.01], [x + 0.06, y], [x + 0.16, y], [x + 0.1, y + 0.16]], { fill: '#b5613c', stroke: ink(g), lw: 'hair', seed: 1 }, true); g.ellipse(x, y + 0.17, 0.085, 0.03 + 0.012 * Math.sin(t * 9), { fill: U.noise(t * 6, 2) > 0.5 ? '#ffd34d' : '#f59a23', flat: true }); } });
})();


