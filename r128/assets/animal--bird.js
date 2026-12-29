// OneBible • animal/bird
/* 素材 animal/bird */
(function () {
  var A = BS.assets, U = BS.util, K = BS.assetKit, TAU = Math.PI * 2, PI = Math.PI, hash = U.hash, mix = U.mix, ink = K.ink, quad = K.quad, blob = K.blob, puff = K.puff;
  A.define('animal/bird', { label: 'n_bird', terms: { zh: ['飞鸟', '鸟'], en: ['bird'], ja: ['鳥'] }, draw: function (g, x, y, o) { var s = o.size || 0.5, f = Math.sin(g.t * 7 + (o.seed || 0)) * 0.45; g.polyline([[x - s, y + s * f], [x - s * 0.4, y + s * 0.1], [x, y], [x + s * 0.4, y + s * 0.1], [x + s, y + s * f]], { stroke: '#5a5048', lw: 'fine', flat: true }); } });
})();


