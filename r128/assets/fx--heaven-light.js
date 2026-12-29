// OneBible • fx/heaven-light
/* 素材 fx/heaven-light */
(function () {
  var A = BS.assets, U = BS.util, K = BS.assetKit, TAU = Math.PI * 2, PI = Math.PI, hash = U.hash, mix = U.mix, ink = K.ink, quad = K.quad, blob = K.blob, puff = K.puff;
  A.define('fx/heaven-light', { terms: { zh: ['从天上', '耶和华的使者'], en: ['from heaven', 'angel of the LORD'], ja: ['天から', '主の御使い'] }, draw: function (g, x, y, o) {
    var a = o.alpha == null ? 1 : o.alpha, t = g.t, i, s, tx = o.tx != null ? o.tx : x - 2, ty = o.ty != null ? o.ty : y - 16;
    if (a <= 0.01) return;
    if (BS.kitbash) BS.kitbash.track('heavenLight', g);
    /* 分层柔和体积光束：沿光柱纵向分 4 段渐隐，兼容所有画风且可被预览器量测轮廓 */
    var segs = 4;
    for (i = 0; i < 4; i++) {
      var w0 = 1.2 + i * 0.9, w1 = 3.2 + i * 2.4;
      var baseA = a * (0.14 - i * 0.025 + 0.015 * Math.sin(t * 1.4 + i));
      for (s = 0; s < segs; s++) {
        var u0 = s / segs, u1 = (s + 1) / segs;
        var x0 = U.lerp(x, tx, u0), y0 = U.lerp(y, ty, u0), hw0 = U.lerp(w0, w1, u0);
        var x1 = U.lerp(x, tx, u1), y1 = U.lerp(y, ty, u1), hw1 = U.lerp(w0, w1, u1);
        g.poly([[x0 - hw0, y0], [x0 + hw0, y0], [x1 + hw1, y1], [x1 - hw1, y1]], {
          fill: i < 2 ? '#fff8dc' : '#ffefba',
          alpha: baseA * (1 - u0 * 0.72),
          flat: true
        });
      }
    }
    g.circle(x, y, 5.2, { fill: '#fff5ce', alpha: a * 0.25, flat: true });
    g.circle(x, y, 2.5 + 0.2 * Math.sin(t * 2), { fill: '#fffbe8', alpha: a * 0.78, flat: true });
  } });
})();


