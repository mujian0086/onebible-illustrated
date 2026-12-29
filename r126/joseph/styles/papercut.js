
(function () {
  var I = BS.styles.ink, cuts = {}, palette = {}, k;
  for (k in I.cuts) { cuts[k] = Object.assign({}, I.cuts[k]); cuts[k].alpha = (I.cuts[k].alpha || 0.75) * 0.4; }
  for (k in I.palette) palette[k] = I.palette[k];
  
  palette.cloth = ['#c9963f', '#d9c39a', '#7d8450', '#8a3f2c', '#6f8796', '#efe6d0', '#b5793f', '#a8a07a'];
  BS.styles.papercut = {
    name: 'papercut', kit: 'papercut', label: { zh: '', en: 'Layered paper-cut', ja: '' },
    heads: 6,            
    face: 'dot',         
    line: { ink: '#3b2a20', widths: I.line.widths, detail: 0.22 },   
    sheet: { shadow: 'rgba(54,34,16,0.34)', blur: 2.8, dx: 1.0, dy: 1.9, grain: 0.42, rim: 0.2, min: 9 },   
    paper: { color: '#efe6d2', grain: 0.14 },
    palette: palette, roles: I.roles, cuts: cuts, type: I.type, ui: I.ui
  };
})();
