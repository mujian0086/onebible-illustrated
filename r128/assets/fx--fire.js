// OneBible • fx/fire
/* 素材 fx/fire */
(function () {
  var A = BS.assets, U = BS.util, K = BS.assetKit, TAU = Math.PI * 2, PI = Math.PI, hash = U.hash, mix = U.mix, ink = K.ink, quad = K.quad, blob = K.blob, puff = K.puff;
  A.define('fx/fire', { terms: { zh: ['火', '火焰'], en: ['fire', 'flame'], ja: ['火', '炎'] }, draw: function (g, x, y, o) {
    var w = o.w || 0.6, h = (o.h || 0.6) * (o.k == null ? 1 : o.k), t = g.t, i, cols = ['#d9562b', '#f59a23', '#ffd34d']; if (h < 0.03) return;
    for (i = 0; i < 3; i++) { var k = 1 - i * 0.28, sway = (U.noise(t * 3 + i * 7, o.seed || 1) - 0.5) * w * 0.5, hh = h * k * (0.85 + 0.3 * U.noise(t * 5 + i * 3, 9)), ww = w * k * 0.5;
      g.curve([[x - ww, y], [x - ww * 1.1, y + hh * 0.5], [x + sway, y + hh], [x + ww * 1.1, y + hh * 0.5], [x + ww, y]], { fill: cols[i], alpha: 0.9, flat: true }, true); }
  } });
})();


