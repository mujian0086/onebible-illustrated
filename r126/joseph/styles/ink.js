/* 画风配置。调整画风只改这里的数值，场景文件不用动。
   ink：墨线水彩（第一套）。flat：平涂色块加投影（用来验证画风可以整套更换）。 */
(function () {
  var ZH = '"Kaiti SC","STKaiti","KaiTi","LXGW WenKai","Noto Serif CJK SC","Songti SC","SimSun",serif';
  var EN = 'Georgia,"Iowan Old Style","Palatino Linotype","Times New Roman",serif';
  var JA = '"Hiragino Mincho ProN","Yu Mincho","Noto Serif CJK JP","MS PMincho",serif';
  var palette = {
    skin: ['#c68a5c', '#d9a074', '#a86f47', '#b97b52', '#8f5c3a'],
    hair: ['#2b2320', '#1c1b22', '#4a3423', '#5a4636', '#d8d5cc'],
    cloth: ['#b79a6c', '#e3d7bb', '#8f7d5f', '#7d8a6a', '#b5a184', '#9c6b4a', '#6f7f8a', '#c2a468', '#a4492f', '#8a6f8f', '#d9cdb8', '#5f7a6a'],
    accent: ['#a4492f', '#6b3f28', '#2f6f8f', '#c9a24a', '#5c4630', '#7a4a3a'],
    stone: ['#cdbf9f', '#9c8f76', '#b3a688'], soil: ['#6f5438', '#a17f58'], grass: ['#8a9455', '#a79a56', '#6f7f4a'],
    water: ['#6fb0c8', '#5f9fbf', '#cfe6ef'], fire: ['#ffd34d', '#f59a23', '#d9562b'], light: ['#fffbe6', '#fff3c4', '#ffe9a3'],
    sky: ['#a9c8d8', '#f1e4c6'], leaf: ['#7f8f62', '#6f8450', '#8a9668', '#55703f'], wood: ['#9a6f43', '#7a5230', '#5a4026']
  };
  /* 矢量零件里的角色色：零件只写角色名，颜色在这里定。人物的肤色、衣服这些由各人的服装表给 */
  var roles = { wood: '#8a5f3a', wood2: '#5a4026', metal: '#b08d4f', iron: '#5f5a58', clay: '#b5653f', stone: '#b9ae9a', cloth: '#d9cdb8', leaf: '#6f8450', water: '#6fb0c8', fire: '#f59a23', flame: '#ffd34d', gold: '#d8b24a', white: '#f4efe0', dark: '#3a302a', red: '#a4492f', blue: '#3f6f8f', purple: '#6a4a7a' };
  var cuts = {
    limestone: { base: '#cbbd94', mark: '#5f4f3a', kind: 'ticks', gap: 10, alpha: 0.7 },
    dolomite: { base: '#9a8d7a', mark: '#4f443a', kind: 'diag', gap: 8, alpha: 0.5 },
    chalk: { base: '#e6dec4', mark: '#7a6a52', kind: 'ticks', gap: 13, alpha: 0.5 },
    soil: { base: '#7a5a3c', mark: '#4a3524', kind: 'dots', gap: 4.5, alpha: 0.6 },
    gravel: { base: '#a89a7a', mark: '#5f5140', kind: 'pebble', gap: 7, alpha: 0.6 }
  };
  BS.styles.ink = {
    name: 'ink', kit: 'ink', label: { zh: '墨线水彩', en: 'Ink and wash', ja: '墨線水彩' },
    line: { ink: '#3a2a20', widths: { hair: 0.7, fine: 1.1, obj: 1.6, cut: 2.4 }, jitter: 0.9, step: 5, freq: 0.045, redraw: 0.35, vary: 0.6 },
    wash: { layers: 2, alpha: 0.22, thin: 0.08, deepen: 0.16, bleed: 0.9, edge: 0.3, grain: 0.55, shade: 0.3 },
    paper: { color: '#efe5cc', grain: 0.2 },
    palette: palette, roles: roles, cuts: cuts,
    type: { text: { zh: ZH, en: EN, ja: JA }, title: { zh: ZH, en: EN, ja: JA }, titleWeight: '600' },
    ui: { pin: '#f6edd6', pinAdded: '#cfe0c4', pinOn: '#a4492f' }
  };
  BS.styles.flat = {
    name: 'flat', kit: 'flat', label: { zh: '平涂剪影', en: 'Flat cut-out', ja: '切り絵' },
    line: { ink: '#2a1c12', widths: { hair: 0.5, fine: 0.8, obj: 1.2, cut: 1.8 }, alpha: 0.55 },
    shadow: { color: 'rgba(40,24,10,0.35)', blur: 5, dy: 2 },
    paper: { color: '#f3e6c8', grain: 0 },
    palette: palette, roles: roles, cuts: cuts,
    type: { text: { zh: ZH, en: EN, ja: JA }, title: { zh: ZH, en: EN, ja: JA }, titleWeight: '700' },
    ui: { pin: '#fff7e2', pinAdded: '#d5e6cb', pinOn: '#7a1f12' }
  };
})();
