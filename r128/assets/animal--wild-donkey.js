// OneBible • animal/wild-donkey
/* 素材 animal/wild-donkey */
(function () {
  var A = BS.assets, U = BS.util, K = BS.assetKit, TAU = Math.PI * 2, PI = Math.PI, hash = U.hash, mix = U.mix, ink = K.ink, quad = K.quad, blob = K.blob, puff = K.puff;
  A.define('animal/wild-donkey', { label: 'n_wild_donkey', terms: { zh: ['野驴'], en: ['donkey', 'ass'], ja: ['ろば'], he: ['חֲמוֹר'] }, draw: function (g, x, y, o) { var p = o.opts || {}; quad(g, x, y, { h: 1.15, leg: 0.6, fat: 0.25, facing: o.facing, ph: o.ph, moving: o.moving, seed: o.seed, color: '#bc9570', dark: '#5f564e', headColor: '#af8964', headL: 0.19, muzzle: '#e6dfd2', ears: 'long', mane: '#3a3230', tail: 'tuft', neck: 0.05, graze: p.graze, pack: false }); } });
})();


