// OneBible • prop/sack
/* 素材 prop/sack */
(function () {
  var A = BS.assets, U = BS.util, K = BS.assetKit, TAU = Math.PI * 2, PI = Math.PI, hash = U.hash, mix = U.mix, ink = K.ink, quad = K.quad, blob = K.blob, puff = K.puff;
  A.define('prop/sack', { terms: { zh: ['口袋'], en: ['sack'], ja: ['袋'] }, draw: function (g, x, y, o) { var w = o.w || 0.6; g.curve([[x - w * 0.5, y], [x - w * 0.65, y + w * 0.6], [x - w * 0.15, y + w * 0.95], [x, y + w * 1.15], [x + w * 0.15, y + w * 0.95], [x + w * 0.65, y + w * 0.6], [x + w * 0.5, y]], { fill: o.color || '#b9a27c', stroke: ink(g), lw: 'fine', seed: o.seed || 1 }, true); g.line(x - w * 0.14, y + w * 0.93, x + w * 0.14, y + w * 0.93, { stroke: '#6b3f28', lw: 'fine', flat: true }); } });
})();


