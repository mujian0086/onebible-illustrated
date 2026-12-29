// OneBible • prop/staff
/* 素材 prop/staff */
(function () {
  var A = BS.assets, U = BS.util, K = BS.assetKit, TAU = Math.PI * 2, PI = Math.PI, hash = U.hash, mix = U.mix, ink = K.ink, quad = K.quad, blob = K.blob, puff = K.puff;
  A.define('prop/staff', { terms: { zh: ['杖'], en: ['staff'], ja: ['杖'] }, draw: function (g, x, y, o) { g.polyline([[x + 0.05, o.hip], [x, y + o.H * 0.22]], { stroke: '#6b4a2e', lw: 0.05, flat: true }); } });
})();


