// OneBible • animal/ram
/* 素材 animal/ram */
(function () {
  var A = BS.assets, U = BS.util, K = BS.assetKit, TAU = Math.PI * 2, PI = Math.PI, hash = U.hash, mix = U.mix, ink = K.ink, quad = K.quad, blob = K.blob, puff = K.puff;
  A.define('animal/ram', { label: 'n_ram', terms: { zh: ['公羊', '公绵羊'], en: ['ram'], ja: ['雄羊'], he: ['אַיִל'] }, draw: function (g, x, y, o) { var p = o.opts || {}; quad(g, x, y, { h: p.h || 0.82, facing: o.facing, ph: o.ph, moving: o.moving, seed: o.seed, horn: true, wool: true, graze: o.pose === 'graze' || p.graze }); } });
})();


