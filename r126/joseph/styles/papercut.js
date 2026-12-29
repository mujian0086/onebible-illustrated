/* 画风配置：papercut（层叠剪纸，写实定稿 R1）。没有描边线，一块颜色就是一张纸，纸和纸之间有窄而软的投影。
   调这套画风只改这里的数值。颜色角色、剖面花纹沿用 ink 的表，剖面花纹调淡。 */
(function () {
  var I = BS.styles.ink, cuts = {}, palette = {}, k;
  for (k in I.cuts) { cuts[k] = Object.assign({}, I.cuts[k]); cuts[k].alpha = (I.cuts[k].alpha || 0.75) * 0.4; }
  for (k in I.palette) palette[k] = I.palette[k];
  /* 没有专门素材的人物从这里挑衣服颜色：赭石、沙色、橄榄绿、深红棕、灰蓝、米白 */
  palette.cloth = ['#c9963f', '#d9c39a', '#7d8450', '#8a3f2c', '#6f8796', '#efe6d0', '#b5793f', '#a8a07a'];
  BS.styles.papercut = {
    name: 'papercut', kit: 'papercut', label: { zh: '层叠剪纸', en: 'Layered paper-cut', ja: '重ね切り絵' },
    heads: 6,            /* 写实比例下成人约 6 头身（少年 5.5） */
    face: 'dot',         /* 眼睛只画一个深色圆点；担忧、惊讶时才加眉毛和嘴 */
    line: { ink: '#3b2a20', widths: I.line.widths, detail: 0.22 },   /* detail：只有描边的细线（衣褶、发丝）按这个透明度画成压痕，0 就是完全不画 */
    sheet: { shadow: 'rgba(54,34,16,0.34)', blur: 2.8, dx: 1.0, dy: 1.9, grain: 0.42, rim: 0.2, min: 9 },   /* 纸层：投影颜色、软硬、偏移，纤维纹深浅，纸边的亮线，小于 min 像素的不投影 */
    paper: { color: '#efe6d2', grain: 0.14 },
    palette: palette, roles: I.roles, cuts: cuts, type: I.type, ui: I.ui
  };
})();
