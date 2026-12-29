/* R120 original layered landscapes. Scope: story objects, not archaeological claims. */
(function(){
const K=BS.chapterRecipe,A=BS.assets,U=BS.util;
const J='person/jacob',E='person/esau',L='person/leah',R='person/rachel',S='person/shepherd',WOM='person/woman',EL='person/elder';
function beat(a,b,title,text,profile,palette,x=0,ground='ridge',width=17.5){
 return {a,b,title,text,profile,palette,ground,phone:.87,camera:[[x,2.55,width],[x,1.58,10.8],[x,1.23,7.5]]};
}
const backdropLayer=document.createElement('canvas');
function asset(g,id,x,y,d,s=1){
 const w=g.W,h=g.H;
 if(backdropLayer.width!==w||backdropLayer.height!==h){backdropLayer.width=w;backdropLayer.height=h;}
 const c=backdropLayer.getContext('2d',{alpha:true});
 c.clearRect(0,0,w,h);
 const back=new BS.G(c,g.style,g.dpr);
 back.m=g.m.slice();back.px=g.px;back.W=w;back.H=h;back.t=g.t;back.view=g.view;back.cssPixelRatio=g.cssPixelRatio;
 back.translate(x,y).scale(s,s);
 A.draw(back,id,0,0,{opts:{detail:d}});
 const lo=back.pt(-8,0)[0],hi=back.pt(8,0)[0],span=hi-lo;
 c.save();c.globalCompositeOperation='destination-in';let mask=c.createLinearGradient(lo,0,hi,0);
 mask.addColorStop(0,'transparent');mask.addColorStop(.076,'rgba(0,0,0,.16)');mask.addColorStop(.20,'black');mask.addColorStop(.80,'black');mask.addColorStop(.924,'rgba(0,0,0,.16)');mask.addColorStop(1,'transparent');
 c.fillStyle=mask;c.fillRect(0,0,w,h);
 if(id!=='place/egypt-nile'){
  let land=c.createLinearGradient(0,back.pt(0,.05)[1],0,back.pt(0,.95)[1]);
  land.addColorStop(0,'transparent');land.addColorStop(.40,'rgba(0,0,0,.27)');land.addColorStop(1,'black');
  c.fillStyle=land;c.fillRect(0,0,w,h);
 }
 c.restore();g.ctx.drawImage(backdropLayer,0,0);
}
function body(k,g,id,x,y,f,pose,d,h){return k.person(g,[id,x,y,f,pose,h],d);}
function dots(k,g,x,y,h,d,c='#aa9673',seed=1){
 k.p(g,[[x-.18*h,y],[x-.135*h,y+.59*h],[x-.02*h,y+.77*h],[x+.10*h,y+.75*h],[x+.197*h,y+.28*h],[x+.145*h,y]],c,.96);
 k.oval(g,x+.03*h,y+.85*h,.10*h,.126*h,'#a38466',.96);
 if(d>0)k.l(g,[[x-.084*h,y+.67*h],[x+.051*h,y+.70*h],[x+.124*h,y+.609*h]],'#cbba92',.025*h,.88);
}
function stepped(k,g,x,y,w,h,d,seed,cols=['#9b8c70','#b8a483','#746b54']){
 const {p,l}=k;
 for(let r=0;r<Math.max(2,Math.round(h/.36));r++){
  const sx=x-.5*w,base=y+r*.35;
  for(let i=0;i<Math.max(4,Math.round(w/.45));i++){
   const dx=i*.48-(r%2)*.13,xx=sx+dx,z=.42+.038*U.hash(i+23*r,seed);
   if(xx<sx-.04||xx+z>x+.5*w+.12)continue;
   p(g,[[xx,base],[xx-.018,base+.26],[xx+.13,base+.322],[xx+z*.84,base+.305],[xx+z,base+.040],[xx+.28,base-.015]],cols[(i+r)%3],.95);
   if(d>0)l(g,[[xx+.05,base+.20],[xx+.18,base+.242],[xx+.35,base+.208]],'#d6c4a0',.017,.61);
  }
 }
}
function oak(k,g,x,y,s,d,mode){
 const {p,q,l,oval}=k;g.push().translate(x,y).scale(s,s);
 oval(g,.3,.01,1.90,.239,'#6f6450',.28);
 p(g,[[-.48,-.075],[-.22,.68],[-.04,1.71],[.155,2.91],[.34,3.40],[.50,3.35],[.42,2.64],[.39,1.23],[.47,.50],[.64,-.09],[.18,.07]],'#7e654e');
 p(g,[[-.04,1.77],[-.38,2.29],[-.82,2.79],[-1.38,3.12],[-1.33,3.28],[-.58,3.03],[.08,2.44]],'#826951');
 p(g,[[.25,1.75],[.83,2.18],[1.47,2.85],[1.48,3.07],[.95,2.73],[.28,2.15]],'#6c5e48');
 for(const [cx,cy,sx,sy,color]of [[-1.12,2.59,1.22,.65,'#7d8060'],[-.86,3.04,1.3,.79,'#73795a'],[.27,3.12,1.59,1.07,'#858a64'],[1.24,2.84,1.17,.72,'#767b5e'],[1.55,3.1,.89,.67,'#99906d'],[-1.36,3.27,1.02,.69,'#929574'],[-.28,3.72,1.36,.56,'#9d9e72'],[.59,3.72,1.14,.61,'#949365']]){
  const ring=Array.from({length:22},(_,i)=>{let a=i*Math.PI/11,r=.9+.13*U.hash(i+Math.floor((cx+3)*120),62);return [cx+sx*r*Math.cos(a),cy+sy*r*Math.sin(a)]});
  q(g,ring,color,.97);
 }
 if(d)for(let i=0;i<(d===2?85:40);i++){
  const a=U.hash(i,71)*2*Math.PI,r=Math.sqrt(U.hash(i,31)),xx=2.02*r*Math.cos(a),yy=3.22+1.02*r*Math.sin(a),t=.029+.055*U.hash(i,7);
  p(g,[[xx-t,yy],[xx,yy+t*.83],[xx+t*.55,yy+t*.47],[xx+t,yy-.006],[xx,yy-t*.5]],i%3?'#b2a982':'#657054',.65);
 }
 if(d===2)for(let i=0;i<10;i++)l(g,[[.06+i*.027,.28+i*.031],[.087+i*.021,.97],[.21+i*.014,1.67]],i%2?'#ad906e':'#645745',.013,.74);
 g.pop();
}
function post(k,g,x,y,d,lib=false){k.masonry(g,x,y,lib?.78:.49,lib?1.22:.81,lib?97:55,d);}
function pots(k,g,x,y,d){k.bowl(g,x,y,.32);k.crock(g,x+.65,y,.63);if(d)k.oval(g,x-.29,y+.081,.12,.043,'#baa88a',.85);}
function label(k,g,x,y,s,d,c){k.wrap(g,x,y,c||'#a98f74',d);if(d===2)k.l(g,[[x-.29,y+.14],[x+.05,y+.26],[x+.29,y+.15]],'#d9bb91',.022,.86);}
const Q={beat,asset,body,dots,stepped,oak,post,pots,label};
globalThis.OneBibleR120=Object.freeze(Q);
const c34=[
 beat(1,4,'从城外望示剑','底拿出去见当地女子，下一节叙述侵犯。画面留在城外，不再现侵犯，也不把它描成爱情。','visiting','field',-.25),
 beat(5,7,'田间的人回来','营地前的空处留给尚未回来的人。下一节，雅各的儿子从田间回来。','return-field','yard',-.7),
 beat(8,19,'两边的说法','席上两边相对，区分对话和事实。哈抹与示剑的请求、兄弟带欺骗的应答，分别留在原文。','negotiation','noon',.0),
 beat(20,24,'话传到城门','城门内外与原先营地不同。画人群在门前听话，不画身体细节。','gate-assembly','sunrise',.35),
 beat(25,26,'城门后的空处','用空城门与门外的路表现后果，不演示杀戮、不画武器，也不擅自给底拿添加表情或对话。','closed-city','dusk',.38),
 beat(27,29,'事后 · 牲畜与掳掠','近处只见空落的器物；远处群畜离城。人受的伤害只由经文叙述。','aftermath','ridge',.56),
 beat(30,31,'回到营地后的对话','城仍在远处。雅各与儿子的两种说法并列；画面不把任何一方的话当结论。','family-reckoning','yard',.08)
];
const cap34={
 1:{time:'底拿去见当地女子',tags:{action:'visit'}},
 2:{time:'此节只读 · 不再现侵犯',tags:{depiction:'location only'}},
 7:{time:'儿子从田间回来',tags:{scene:'from field'}},
 13:{time:'应答带着欺骗',tags:{voices:'narrator identifies deceit'}},
 20:{time:'城门 · 向城民说话',tags:{site:'schematic public gate'}},
 25:{time:'第三天 · 正文叙述，图只看地点',tags:{depiction:'empty city, no violent action'}},
 26:{time:'底拿被带出来',tags:{depiction:'no reenactment'}},
 29:{time:'掳掠不以人为图中物件',tags:{depiction:'aftermath, no people as props'}},
 30:{time:'雅各担心全家处境',tags:{voices:'Jacob'}},
 31:{time:'西缅和利未的反问',tags:{voices:'two sons'}}
};
function city(k,g,v,d){
 const {p,l,oval}=k;
 asset(g,'place/shechem',4.22,1.13,d,.63);
 stepped(k,g,.57,.12,7.5,1.13,d,15);
 g.push().translate(.78,.13);
 p(g,[[-1.34,0],[-1.37,1.98],[-.97,2.37],[1.1,2.29],[1.42,1.95],[1.38,0]],'#bba785');
 p(g,[[-.56,-.01],[-.58,1.18],[-.37,1.61],[.23,1.61],[.52,1.31],[.56,-.01]],'#625746');
 p(g,[[.48,.00],[.50,1.58],[.21,1.74],[.78,1.64],[.90,.00]],'#8f7d62');
 p(g,[[-1.41,1.94],[-1.46,2.08],[-1.13,2.42],[.96,2.43],[1.40,2.16],[1.47,2.05]],'#9c8766');
 if(d){for(const s of [1,-1])for(let i=0;i<5;i++)l(g,[[s*.74,.22+i*.3],[s*(1.03-.02*i),.26+i*.3],[s*1.24,.20+i*.3]],'#dbc8a3',.023,.8);}
 g.pop();oval(g,.70,-.016,1.67,.15,'#7e6f57',.28);
}
function draw34(k,g,v,d,c,b){
 const {clothTent,flock,p,l,oval,crock}=k;
 if(b.profile==='visiting'){
  asset(g,'place/shechem',4.22,.59,d,.65);clothTent(g,-5.24,.12,.82,72,d,'#9c7f64');
  p(g,[[-4,-.64],[-2,-.27],[.34,.42],[3.2,1.00],[3.3,.91],[-.4,.05],[-2,-.39]],'#d5bd95',.86);
  if(v===1){body(k,g,WOM,-1.64,.12,1,'walk',d,1.53);dots(k,g,2.89,.43,1.53,d,'#a2977d');dots(k,g,3.53,.46,1.53,d,'#a99a76');}
  return;
 }
 if(['return-field','negotiation','family-reckoning'].includes(b.profile)){
  clothTent(g,-3.02,.21,1.03,56,d,'#8c745d');asset(g,'place/shechem',7.23,1.08,d,.46);
  body(k,g,J,-1.3,.11,1,v===5?'sit':'stand',d,1.63);
  if(b.profile==='return-field'){flock(g,[[3.02,.2,6,false]],d);if(v>=7){dots(k,g,1.42,.14,1.66,d);dots(k,g,2.27,.21,1.58,d,'#8f775d');}return;}
  if(b.profile==='negotiation'){
   k.oval(g,.03,-.012,2.53,.20,'#a48363',.32);body(k,g,EL,.91,.11,-1,'stand',d,1.63);dots(k,g,1.78,.17,1.63,d,'#9a8b69');
   dots(k,g,-2.39,.18,1.54,d,'#956d58');pots(k,g,-.24,.07,d);return;
  }
  dots(k,g,1.26,.12,1.63,d,'#9a715a');dots(k,g,2.17,.12,1.59,d,'#ae8b63');
  if(v===31&&d)l(g,[[1.16,.83],[1.12,.92],[.97,.99]],'#b89c76',.057,.92);return;
 }
 city(k,g,v,d);
 if(b.profile==='gate-assembly'){
  body(k,g,EL,.62,.105,-1,'stand',d,1.60);dots(k,g,1.47,.17,1.54,d);
  for(const [i,x] of [[1,-2.75],[2,-1.96],[3,-1.10],[4,2.65],[5,3.38]])dots(k,g,x,.13,1.45+(i%2)*.10,d,i%3?'#867b5d':'#af936c');
 }else if(b.profile==='aftermath'){
  flock(g,[[2.64,.03,4,false]],d);
  crock(g,-1.23,.06,.56,-.4);
  if(d>0)for(let i=0;i<6;i++)p(g,[[-1.02+i*.12,.045],[-.97+i*.12,.085],[-.90+i*.12,.073],[-.92+i*.12,.025]],'#ab875b',.75);
 }
}
const c35=[
 beat(1,4,'起身 · 示剑的橡树','从前一章的营地出发。橡树下画被覆盖的物件与耳环，不猜神像造型。','shechem-oak','field',-.12),
 beat(5,6,'从示剑到路斯','左边城池，右边山路，绝非可照走的地图。路斯是本节所称的伯特利。','route-bethel','ridge',.02),
 beat(7,8,'伯特利的坛与山下之树','坛在较高处，山下橡树属底波拉一节。不要与示剑橡树混同。','altar-and-oak','yard',.23),
 beat(9,13,'雅各再得名以色列','以伯特利的一片静处放祷告后的文本；不画神的形体，不给应许补地界图。','identity','dream',.30),
 beat(14,15,'石柱、酒与油','镜头从人挪到立石和器物，材料只作示意。与创28枕石段互读。','standing-stone','sunrise',.07),
 beat(16,20,'以法他路边 · 拉结与便雅悯','经过难产与去世，只用静物、新生和石碑。经文并列两个名字；地点不指认今日墓址。','road-memorial','dusk',.36),
 beat(21,26,'家中十二子','营地四组示意家系；所列母系是利亚、拉结、辟拉与悉帕。第22节前半只读。','household-register','ridge',.12),
 beat(27,29,'幔利 · 一同送别以撒','画回到幔利的路和两个儿子，不编造墓穴平面或葬礼动作。','hebron-farewell','yard',.14)
];
const cap35={
 4:{time:'示剑橡树 · 掩藏耳环与旧物',tags:{tree:'Shechem'},x:-.25},
 6:{time:'路斯就是伯特利',tags:{region:'Bethel'}},
 7:{time:'先筑坛',tags:{object:'altar'}},
 8:{time:'伯特利下边另一棵橡树',tags:{tree:'Allon-bacuth, distinct from Shechem'},x:1.20},
 10:{time:'再一次称以色列',tags:{name:'以色列'}},
 14:{time:'石柱上奠酒、浇油',tags:{object:'pillar and two vessels'}},
 18:{time:'便·俄尼 / 便雅悯',tags:{names:['便·俄尼','便雅悯']}},
 20:{time:'路旁墓碑 · 不定位今日墓址',tags:{object:'roadside memorial'}},
 22:{time:'亲密关系只照原文，不演出',tags:{depiction:'text only for intimacy'}},
 24:{time:'拉结所生 · 约瑟、便雅悯',tags:{family:'Rachel'}},
 29:{time:'以扫和雅各同在',tags:{people:['Esau','Jacob']}}
};
function draw35(k,g,v,d,c,b){
 const {p,l,q,oval,clothTent,flock,crock,masonry,wrap}=k;
 if(b.profile==='shechem-oak'){
  asset(g,'place/shechem',6.61,1.06,d,.47);oak(k,g,-.86,.11,1.02,d);
  if(v>=4){oval(g,.38,.006,.80,.19,'#89735b',.48);p(g,[[-.19,.07],[.12,.27],[.91,.20],[1.22,.04],[.78,-.026]],'#aa8d66',.84);
   if(d>0){for(const xx of [.51,.78])l(g,Array.from({length:19},(_,i)=>[xx+.066*Math.sin(i*.349),.174+.048*Math.cos(i*.349)]),'#b59d6c',.025,.94);}
  }
  body(k,g,J,1.38,.10,-1,v===4?'kneel':'stand',d);return;
 }
 if(b.profile==='route-bethel'){
  asset(g,'place/bethel',4.14,1.27,d,.68);asset(g,'place/shechem',-5.70,.80,d,.48);
  l(g,[[-6,.15],[-2.25,.05],[.82,.13],[3.13,.53],[4.62,1.10]],'#dfc8a1',.63,.65);
  body(k,g,J,-.89,.11,1,'walk',d);body(k,g,R,.19,.14,1,'walk',d,1.58);flock(g,[[-4.27,.18,4,false]],d);return;
 }
 if(b.profile==='altar-and-oak'){
  asset(g,'place/bethel',-4.88,.82,d,.50);oak(k,g,2.50,.06,.83,d);
  for(let i=0;i<4;i++)masonry(g,-1.07+i*.54,.39,.56,.41,66+i,d);
  for(let i=0;i<3;i++)masonry(g,-.88+i*.54,.72,.58,.31,66+i,d);
  if(v===8)post(k,g,2.0,.089,d,false);
  body(k,g,J,v===8?1.32:-.74,.09,1,v===8?'stand':'kneel',d);return;
 }
 if(b.profile==='identity'||b.profile==='standing-stone'){
  asset(g,'place/bethel',5.22,.94,d,.54);
  if(b.profile==='standing-stone'){post(k,g,.39,.13,d,true);crock(g,-.23,.09,.63);crock(g,.96,.08,.45);}
  else{oval(g,.30,.32,2.5,.91,'#caaf82',.30);if(d>0)l(g,[[-.9,-.055],[-.30,.041],[.30,.13],[1.05,.24]],'#c4b69a',.03,.74);}
  body(k,g,J,-1.16,.10,1,b.profile==='standing-stone'&&v===14?'kneel':'stand',d);return;
 }
 if(b.profile==='road-memorial'){
  asset(g,'place/bethlehem',4.65,.88,d,.53);clothTent(g,-2.96,.13,.79,45,d,'#806f62');
  if(v>=19)post(k,g,.96,.19,d,false);else if(v===18)label(k,g,.10,.075,d,'#cbb294');
  body(k,g,J,-.58,.12,1,v>=19?'kneel':'stand',d);
  if(v<18)body(k,g,WOM,.55,.12,-1,'stand',d,1.52);
  return;
 }
 if(b.profile==='household-register'){
  const x=[-3.52,-1.22,1.03,3.20], tones=['#978263','#977967','#a28c69','#8d896b'],count=[6,2,2,2],focus=v>=23?v-23:-1;
  for(let j=0;j<4;j++){
   label(k,g,x[j],.10,d,tones[j]);
   if(focus===j)oval(g,x[j],.00,1.10,.25,'#dfbd87',.74);
   for(let i=0;i<count[j];i++){const xx=x[j]-(count[j]-1)*.145+i*.29;p(g,[[xx-.088,.44],[xx-.072,.60],[xx+.047,.64],[xx+.091,.52],[xx+.07,.43]],focus===j?'#886747':'#a69473');}
   dots(k,g,x[j],.63,1.21,d,tones[j]);
  }
  return;
 }
 asset(g,'place/hebron-mamre',4.52,.73,d,.64);oak(k,g,-1.56,.09,.95,d);
 if(v===29){body(k,g,J,-.07,.12,1,'stand',d);body(k,g,E,1.67,.12,-1,'stand',d,1.75);}
 else{body(k,g,J,-.37,.10,1,'walk',d);if(v===28)body(k,g,EL,1.51,.12,-1,'sit',d);}
}
K.register('GEN.34',{beats:c34,close:[1,7,20,25,29,30],captions:cap34,paint:draw34});
K.register('GEN.35',{beats:c35,close:[4,7,8,14,18,20,24,29],captions:cap35,paint:draw35});
})();
