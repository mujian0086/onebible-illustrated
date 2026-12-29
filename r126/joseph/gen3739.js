/* Genesis 37–39 · linked but independently composed. All sensitive actions stay in the text. */
(function(){
const K=BS.chapterRecipe,A=BS.assets,U=BS.util;
const {beat,asset,body,dots,stepped,oak,post,pots,label}=OneBibleR120;
const J='person/jacob',JO='person/joseph-patriarch',Y='person/judah-patriarch',P='person/potiphar',EW='person/egyptian-woman',T='person/woman',EL='person/elder',S='person/shepherd';
const g37=[
 beat(1,4,'A robe from Jacob','','coated','field',-.15),
 beat(5,8,'The sheaves','','sheaf-dream','dream',.1),
 beat(9,11,'The sun, moon and stars','','star-dream','dream',.0),
 beat(12,14,'From Hebron toward Shechem','','sent','ridge',.3),
 beat(15,17,'Directions to Dothan','','ask-dothan','field',.27),
 beat(18,22,'Across the valley','','apart','yard',.1),
 beat(23,24,'An empty pit','','dry-pit','noon',.20),
 beat(25,28,'A caravan travels south','','southbound','dusk',.15),
 beat(29,32,'The robe left in Canaan','','left-coat','yard',.30),
 beat(33,35,'Jacob sees the robe','','mourning','dusk',-.40),
 beat(36,36,'Joseph reaches Egypt','','egypt-threshold','sunrise',.23)
];
g37[2].camera=[[0,1.65,13.6],[0,1.66,11.5],[0,1.62,10.1]];
g37[6].camera=[[.20,1.53,17.5],[.20,.81,10.80],[.20,.21,7.85]];
const c37={
 3:{time:'',tags:{object:'Canaan coat'}},7:{time:'',tags:{dream:'sheaves'}},
 9:{time:'',tags:{dream:'11 stars plus two lights'}},14:{time:'',tags:{path:'Hebron to Shechem'}},
 17:{time:'',tags:{site:'Dothan, regional'}},24:{time:'',tags:{pit:'dry, five geologic bands'}},
 25:{time:'',tags:{caravan:'packs, three named materials in text'}},28:{time:'',tags:{depiction:'departure only'}},
 32:{time:'',tags:{object:'same Canaan coat'}},33:{time:'',tags:{depiction:'no animal attack'}},
 36:{time:'',tags:{link:'GEN.39.1 same gate'}}
};
const g38=[
 beat(1,5,'Judah goes to Adullam','','adullam','yard',-.12),
 beat(6,10,'Tamar, Er and Onan','','empty-mats','dusk',.13),
 beat(11,13,'Back in her father’s house','','waiting','ridge',.07),
 beat(14,18,'Three pledges by the road','','road-pledge','field',.11),
 beat(19,23,'The search with the young goat','','undelivered','noon',.30),
 beat(24,26,'Tamar sends the pledges','','recognition','yard',.21),
 beat(27,30,'Two children and a scarlet thread','','twins','sunrise',.17)
];
const c38={
 5:{time:'',tags:{objects:'three household jars'}},
 9:{time:'',tags:{depiction:'two empty mats'}},
 11:{time:'',tags:{place:'father household'}},
 14:{time:'',tags:{place:'Enaim, schematic'}},
 18:{time:'',tags:{pledge:['seal','cord','staff']}},
 20:{time:'',tags:{action:'undelivered goat'}},
 24:{time:'',tags:{depiction:'no violence'}},
 25:{time:'',tags:{pledge:['seal','cord','staff']}},
 26:{time:'',tags:{focus:'acknowledgment'}},
 29:{time:'',tags:{order:['','']}},
 30:{time:'',tags:{object:'red thread on second cloth'}}
};
const g39=[
 beat(1,1,'At the gate in Egypt','','arrival','sunrise',.23),
 beat(2,6,'House and field','','estate','noon',.08),
 beat(7,10,'Joseph refuses','','apart-doors','yard',.24),
 beat(11,13,'A garment left behind','','left-linen','noon',.08),
 beat(14,19,'Two accounts of the garment','','allegation','dusk',.21),
 beat(20,21,'The prison','','detention','dream',.13),
 beat(22,23,'Responsibility in prison','','entrusted','ridge',.18)
];
const c39={
 1:{time:'',tags:{link:'GEN.37.36 same gate'}},
 4:{time:'',tags:{place:'Egyptian household'}},
 6:{time:'',tags:{object:'meal dish in separate recess'}},
 10:{time:'',tags:{depiction:'separate doorways'}},
 12:{time:'',tags:{object:'Egyptian linen, not Canaan coat',depiction:'no bodily contact'}},
 16:{time:'',tags:{object:'same Egyptian linen'}},
 19:{time:'',tags:{focus:'reported speech, not depicted as fact'}},
 20:{time:'',tags:{place:'conceptual prison'}},
 22:{time:'',tags:{place:'same prison',focus:'second stewardship'}}
};
function joseph(k,g,x,y,f,pose,d,where,coat=false,h=1.62){
 const dft=A.costume(JO,where==='can'?'youth':'egypt');
 const cfg=where==='can'?{garment:'#a7765a',cape:'#777c88',belt:'#a68b55'}:{garment:'#e6d9bd',cape:'#d4c39e',belt:'#a4916a',sleeves:'short'};
 if(coat)Object.assign(cfg,{garment:'#b27a67',cape:'#627e7c',trim:'#c39b62',accent:'#c39b62',sleeves:'long'});
 return BS.figure(g,x,y,{asset:JO,costume:{...dft,...cfg},H:h,pose,facing:f,still:true,seed:29,ph:.72});
}
function cloth(k,g,x,y,s,d,can){
 const {q,l,oval}=k;g.push().translate(x,y).scale(s,s);
 oval(g,0,-.025,1.08,.13,'#73634d',.30);
 q(g,[[-.97,.02],[-.65,.51],[-.31,.62],[-.15,.74],[.16,.75],[.34,.64],[.65,.56],[.93,.14],[.55,.09],[.44,.24],[.37,.07],[-.38,.04],[-.42,.31],[-.56,.19]],can?'#a97662':'#d3c6a7',.97);
 if(can){
  for(let i=0;i<4;i++){const yy=.116+i*.124;l(g,[[-.44,yy],[-.18,yy+.056],[.18,yy+.047],[.45,yy+.095]],i%2?'#cdab72':'#72867e',.064-i*.009,.88);}
 }else{for(let i=0;i<6;i++){const xx=-.37+i*.123;l(g,[[xx,.085],[xx+.06,.38],[xx+.073,.63]],'#b1a387',.025,.74);}}
 if(d>0)l(g,[[-.20,.69],[-.10,.60],[.08,.61],[.16,.69]],can?'#d1ae7f':'#f0e2c7',.028,.85);
 g.pop();
}
function hollow(k,g,d,x=.0){
 g.push().translate(x,0);const {p,l,oval}=k;
 const strata=[[.20,'#aa946e'],[-.026,'#947e63'],[-.33,'#82705b'],[-.70,'#aa9374'],[-.99,'#736655']];
 for(let i=0;i<strata.length;i++){
  const [y,col]=strata[i];
  p(g,[[-4.6,y+.09],[-2.44,y+.01],[-1.5,y+.038],[-.37,y-.061],[.56,y+.008],[2.4,y+.076],[4.71,y-.018],[4.67,y-1.1],[-4.63,y-1.1]],col);
  if(d)l(g,[[-4.31,y+.04],[-2.22,y-.01],[-.62,y-.035],[1.63,y+.043],[3.66,y+.018]],'#c3aa86',.028,.45);
 }
 p(g,[[-1.26,.29],[-1.18,-.15],[-.91,-.69],[-.75,-.99],[-.28,-1.16],[.49,-1.12],[.71,-.74],[.90,-.15],[1.00,.26],[.52,.147],[-.55,.143]],'#524d40',.98);
 p(g,[[-1.07,.185],[-.99,-.21],[-.68,-.77],[-.42,-1.047],[-.67,-.94],[-.93,-.45],[-1.21,.17]],'#8b7861',.84);
 oval(g,-.12,-1.07,.53,.061,'#998167',.56);
 for(let i=0;i<(d===2?24:7);i++){const xx=-.46+.90*U.hash(i,12),yy=-1.071+.036*U.hash(i,36),w=.015+.03*U.hash(i,51);p(g,[[xx-w,yy],[xx,yy+w*.35],[xx+w,yy],[xx,yy-.009]],'#b4a386',.77);}
 g.pop();
}
function band(k,g,xx,yy,w,d,colors=['#b68e5e','#78594a','#76877a','#cfb17f']){
 const {p,l}=k;
 p(g,[[xx,yy],[xx+w,yy],[xx+w,yy+.25],[xx,yy+.25]],colors[0],.94);
 l(g,[[xx,yy+.033],[xx+w,yy+.033]],colors[1],.043,.82);l(g,[[xx,yy+.215],[xx+w,yy+.215]],colors[3],.055,.96);
 if(d)for(let i=0;i<Math.floor(w/.36);i++){const x=xx+.18+i*.36;p(g,[[x-.096,yy+.065],[x,yy+.179],[x+.108,yy+.075],[x+.032,yy+.075]],i%2?colors[1]:colors[2],.87);}
}
function egypt(k,g,d,shape){
 const {p,l,oval,q,crock}=k, inside=['court','house','prison'].includes(shape);
 const hues=shape==='prison'?['#aaa18a','#b7a78a','#8c806d','#6d665b','#d3c199']:['#ecd7a8','#d7b581','#c5a476','#8c694b','#f1dfb8'];
 p(g,[[-16,-5],[16,-5],[16,9],[-16,9]],hues[0]);
 if(!inside){
  asset(g,'place/egypt-nile',-.15,.37,d,1.47);
  l(g,[[-19,.73],[-6.5,.64],[.1,.55],[6.3,.70],[18,.62]],'#a6956c',.19,.78);
  p(g,[[-22,-4],[22,-4],[22,.39],[6,.45],[-2,.26],[-22,.42]],'#c4a87b',.96);
  stepped(k,g,-.4,.10,6.84,1.60,d,18,['#ad865d','#c9a779','#b9986f']);
  g.push().translate(.70,.15);
  p(g,[[-1.36,-.03],[-1.35,2.21],[1.47,2.22],[1.48,-.03]],'#cba774');
  p(g,[[-.66,-.04],[-.67,1.72],[.75,1.72],[.74,-.03]],'#776451');
  p(g,[[-.61,-.03],[-.62,1.42],[-.37,1.67],[-.36,-.06]],'#ecd3a1',.84);
  band(k,g,-1.42,2.07,2.95,d);g.pop();
  if(d)for(let i=0;i<12;i++){const xx=-5.10+i*.43;l(g,[[xx,-.06],[xx+.15,.039],[xx+.26,.086]],'#d5bd92',.024,.75);}
  return;
 }
 p(g,[[-24,.31],[23,.31],[23,6.91],[-24,6.91]],hues[1]);
 band(k,g,-18,2.97,36,d,shape==='prison'?['#9a876c','#756652','#8b8973','#baa886']:undefined);
 p(g,[[-24,-5],[24,-5],[24,.33],[-24,.33]],hues[2]);
 if(d){for(let i=0;i<23;i++){const tx=(i-11)*.65;l(g,[[tx*1.16,-.83],[tx*.90,-.22],[tx*.68,.23]],hues[3],.021,.27);}for(const y of [-.63,-.31,-.062])l(g,[[-16,y],[16,y]],hues[3],.018,.20);}
 for(const [x,w] of [[-3.28,1.65],[2.00,1.62]]){
  p(g,[[x-w*.56,.29],[x-w*.55,2.50],[x+w*.54,2.50],[x+w*.57,.29]],hues[3]);
  p(g,[[x-w*.50,.29],[x-w*.50,2.26],[x-w*.25,2.29],[x-w*.27,.29]],hues[4],.57);
  l(g,[[x-w*.58,.23],[x+w*.60,.22]],hues[4],.071,.82);
  if(d)for(let i=0;i<6;i++)l(g,[[x-w*.59,.34+i*.29],[x-w*.42,.36+i*.29]],hues[4],.024,.72);
 }
 if(shape==='court'){
  p(g,[[.31,.25],[.33,1.34],[1.36,1.34],[1.34,.25]],'#bc9a68');
  for(let i=0;i<4;i++){crock(g,-1.66+i*.48,.11,(i%2?.62:.53));if(d)oval(g,-1.65+i*.48,.63+(i%2)*.09,.10,.021,'#dac090',.84);}
 }
 if(shape==='prison'){q(g,[[2.12,2.20],[2.86,2.20],[3.26,.62],[2.08,.52],[-1.51,-.12],[.52,-.22],[2.65,.48]],'#cabc99',.52);}
}
function eweMark(k,g,x,y,d){k.flock(g,[[x,y,2,false]],d);}
function bundle(k,g,x,y,s,d,lean=0){
 const {p,l,oval}=k;g.push().translate(x,y).rotate(lean);
 oval(g,0,.011,s*.33,.069,'#6e634f',.27);
 p(g,[[-s*.36,.01],[-s*.37,s*.93],[-s*.23,s*1.12],[s*.25,s*1.15],[s*.37,s*.86],[s*.28,.025]],'#b9995d',.95);
 for(let i=0;i<(d===2?16:7);i++){const u=(i/(d===2?15:6)-.5)*s*.71;l(g,[[u*.69,.06],[u*.61,s*.52],[u,s*(.9+(i%3)*.079)]],i%2?'#d8bf83':'#846e4e',.021,.87);}
 l(g,[[-s*.31,s*.51],[s*.21,s*.47],[s*.32,s*.55]],'#806953',.061,.96);g.pop();
}
function draw37(k,g,v,d,c,b){
 const {p,l,oval,clothTent,flock,camel,wrap}=k;
 if(b.profile==='coated'){
  asset(g,'place/hebron-mamre',6,.63,d,.50);clothTent(g,-3.42,.17,1.02,44,d,'#a08267');
  flock(g,[[2.20,.15,5,false]],d);body(k,g,J,-1.01,.12,1,v>=3?'reach':'stand',d);
  joseph(k,g,.75,.12,-1,v===3?'reach':'stand',d,'can',v>=3);return;
 }
 if(b.profile==='sheaf-dream'){
  oval(g,0,.30,4.5,1.35,'#b8a789',.40);
  for(const [x,y,s,r] of [[-3.6,.12,.94,-.64],[-2.24,.08,1.3,-.84],[-1.15,.22,1.2,-.59],[1.6,.22,1.17,.64],[2.9,.04,1.1,.73],[3.7,.36,.93,.59]])bundle(k,g,x,y,s,d,r);
  bundle(k,g,.19,-.08,1.58,d);return;
 }
 if(b.profile==='star-dream'){
  p(g,[[-20,-6],[20,-6],[20,10],[-20,10]],'#4e6770',.92);
  const solar=[-2.35,2.30],lunar=[2.26,2.28];
  oval(g,...solar,.54,.54,'#dec795',.93);
  oval(g,...lunar,.43,.43,'#d9d5b9',.98);oval(g,lunar[0]+.19,lunar[1]+.09,.38,.38,'#526b73',1);
  const xy=[[-4,1.24],[-3.05,1.01],[-2.35,.77],[-1.51,.58],[-.77,.43],[0,.38],[.78,.46],[1.48,.62],[2.23,.81],[3.03,1.02],[3.95,1.23]];
  for(const [i,[x,y]] of xy.entries()){const r=.071+.024*U.hash(i,49);p(g,[[x-r,y],[x,y+r*1.43],[x+r,y],[x,y-r*1.23]],'#ece0b8',.96);}
  if(d)l(g,[[-4.30,.92],[-2.05,.39],[0,.142],[2.10,.42],[4.10,.93]],'#a5b2aa',.025,.50);
  return;
 }
 if(b.profile==='sent'||b.profile==='ask-dothan'){
  if(v>=17)asset(g,'place/dothan',3.86,.69,d,.75);else{asset(g,'place/hebron-mamre',-5.53,.57,d,.48);asset(g,'place/shechem',4.65,.81,d,.52);}
  l(g,[[-7.2,-.25],[-2.45,.04],[.98,.06],[4.35,.57],[7.93,.68]],'#e3cc9f',.36,.81);
  joseph(k,g,-1.52,.13,1,'walk',d,'can',true);if(v>=15&&v<=17)dots(k,g,1.01,.12,1.58,d,'#998269');return;
 }
 if(b.profile==='apart'){
  asset(g,'place/dothan',5.17,1.01,d,.49);
  for(const x of [2.89,3.81,4.57,5.43])dots(k,g,x,.20,1.54,d,'#887c63');
  body(k,g,Y,1.69,.17,-1,'stand',d,1.76);joseph(k,g,-3.17,.11,1,'walk',d,'can',true);return;
 }
 if(['dry-pit','southbound','left-coat'].includes(b.profile)){
  asset(g,'place/dothan',5.38,1.13,d,.49);hollow(k,g,d,.06);
  if(b.profile==='dry-pit'){cloth(k,g,-2.14,.18,.8,d,true);return;}
  if(b.profile==='southbound'){
   for(let i=0;i<3;i++){const x=-5.17+i*1.48;camel(g,x,.28+i*.10,1.55,1,18+i,d);}
   body(k,g,Y,2.71,.18,-1,'stand',d);if(v===28)joseph(k,g,-2.83,.19,-1,'walk',d,'can',false);
  }else if(v<=30){dots(k,g,-1.78,.16,1.60,d,'#9b8569');}
  if(v>=31)cloth(k,g,-2.15,.17,1.04,d,true);
  return;
 }
 if(b.profile==='mourning'){
  clothTent(g,-3.16,.13,1.27,98,d,'#8b7667');cloth(k,g,.18,.15,1.12,d,true);
  body(k,g,J,-1.28,.13,1,'sit',d,1.66);dots(k,g,2.33,.14,1.53,d,'#8e806b');return;
 }
 drawArrival(k,g,d);
}
function drawArrival(k,g,d){egypt(k,g,d,'gate');joseph(k,g,-1.18,.13,1,'walk',d,'egypt');body(k,g,P,2.04,.13,-1,'stand',d,1.77);}
function pledge(k,g,x,y,d,base=true){
 const {p,q,l,oval}=k;
 if(base){oval(g,x+.15,y-.05,1.522,.17,'#857052',.24);p(g,[[x-1.48,y-.039],[x-1.22,y+.287],[x+1.18,y+.283],[x+1.42,y-.012]],'#c9ab7f',.94);}
 const a=x-.83;oval(g,a,y+.182,.285,.091,'#8f7356',.96);oval(g,a,y+.251,.255,.106,'#ad8d70',.98);
 if(d)l(g,[[a-.126,y+.273],[a-.016,y+.223],[a+.114,y+.279]],'#c7af8d',.024,.95);
 l(g,[[x-.48,y+.09],[x-.26,y+.241],[x-.037,y+.239],[x+.14,y+.129],[x+.13,y+.075],[x-.05,y+.040],[x-.30,y+.087],[x-.04,y+.179],[x+.23,y+.155]],'#85684f',.038,.96);
 l(g,[[x+.33,y+.12],[x+.75,y+.20],[x+1.23,y+.31],[x+1.46,y+.39],[x+1.54,y+.51]],'#795d47',.074,.96);
 if(d>0)l(g,[[x+.42,y+.15],[x+.79,y+.218],[x+1.19,y+.317]],'#b19472',.021,.93);
}
function door(k,g,x,y,d){
 stepped(k,g,x,y,3.22,1.62,d,47);
 k.p(g,[[x-.54,y-.01],[x-.54,y+1.47],[x+.22,y+1.49],[x+.55,y+1.26],[x+.56,y-.01]],'#655846');
 k.l(g,[[x-.56,y+1.50],[x+.24,y+1.52],[x+.58,y+1.32]],'#d5bd91',.057,.87);
}
function draw38(k,g,v,d,c,b){
 const {p,l,oval,clothTent,crock,flock,wrap}=k;
 if(['adullam','empty-mats','waiting'].includes(b.profile)){
  clothTent(g,-2.62,.13,1.12,99,d,'#997e65');door(k,g,3.10,.22,d);
  if(b.profile==='adullam'){for(let i=0;i<Math.min(3,Math.max(1,v-2));i++)crock(g,-.06+i*.63,.13,.51+i*.05);body(k,g,Y,-1.23,.14,1,'stand',d);}
  else if(b.profile==='empty-mats'){wrap(g,-.02,.07,'#90836e',d);if(v>=8)wrap(g,1.18,.10,'#a18a70',d);body(k,g,T,-1.3,.13,1,'stand',d,1.58);}
  else{body(k,g,T,1.77,.14,-1,'stand',d,1.58);if(v>=12){flock(g,[[-4.65,.30,4,false]],d);body(k,g,Y,-2.56,.23,-1,'walk',d);}}
  return;
 }
 if(['road-pledge','undelivered'].includes(b.profile)){
  door(k,g,2.45,.18,d);l(g,[[-7.2,-.50],[-3.2,-.08],[.55,.07],[3.14,.37],[7.1,.72]],'#d6b887',.58,.79);
  if(b.profile==='road-pledge'){
   body(k,g,T,-.64,.13,1,'sit',d,1.56);body(k,g,Y,1.04,.13,-1,'stand',d,1.72);
   if(v>=18)pledge(k,g,-.29,.04,d);
  }else{if(v>=20&&v<=21){body(k,g,EL,-.49,.12,1,'walk',d,1.58);A.draw(g,'animal/goat',.71,.09,{facing:1,opts:{h:.51},seed:36});}}
  return;
 }
 if(b.profile==='recognition'){
  clothTent(g,3.82,.16,.89,18,d,'#a78c72');body(k,g,T,-1.82,.12,1,'stand',d,1.59);
  body(k,g,Y,1.86,.13,-1,v===26?'kneel':'stand',d,1.73);
  if(v>=25)pledge(k,g,.03,.133,d);return;
 }
 clothTent(g,-3.54,.17,.86,36,d,'#9a8168');
 label(k,g,-.74,.10,d,'#d5ba90');label(k,g,.92,.15,d,'#baa78a');
 if(v>=28)l(g,[[.57,.291],[.76,.321],[.85,.235],[1.005,.232],[1.09,.302]],'#9c514c',.055,.96);
 if(v>=29)oval(g,-.78,.015,.49,.055,'#aa8663',.48);
}
function draw39(k,g,v,d,c,b){
 const {p,l,oval,crock,bowl}=k;
 if(b.profile==='arrival'){drawArrival(k,g,d);return;}
 if(b.profile==='estate'){
  egypt(k,g,d,'court');joseph(k,g,-.57,.13,1,'stand',d,'egypt');
  if(v<=4)body(k,g,P,1.52,.13,-1,'stand',d,1.78);
  if(v===6){p(g,[[1.05,.29],[1.13,.08],[2.60,.09],[2.58,.29]],'#9c7956',.96);bowl(g,1.94,.32,.40,'#985f44');}
  return;
 }
 if(['apart-doors','left-linen','allegation'].includes(b.profile)){
  egypt(k,g,d,'house');
  if(b.profile==='apart-doors'){
   joseph(k,g,-2.35,.14,-1,v!==7?'walk':'stand',d,'egypt');
   body(k,g,EW,1.92,.13,-1,'stand',d,1.59);return;
  }
  cloth(k,g,.08,.077,1.10,d,false);
  if(b.profile==='left-linen'){
   if(v===11)joseph(k,g,-2.83,.13,1,'walk',d,'egypt');else if(v===12)joseph(k,g,-3.53,.15,-1,'walk',d,'egypt');
   return;
  }
  body(k,g,EW,1.95,.12,-1,'stand',d,1.59);
  if(v>=17)body(k,g,P,-2.21,.13,1,'stand',d,1.78);
  else if(v<=15){dots(k,g,-2.43,.17,1.57,d,'#ad9574');dots(k,g,-3.14,.19,1.52,d,'#a99070');}
  return;
 }
 egypt(k,g,d,'prison');
 if(b.profile==='detention'){
  joseph(k,g,-.58,.13,1,v===20?'walk':'sit',d,'egypt');if(v>=21)dots(k,g,2.01,.14,1.66,d,'#9d896a');return;
 }
 joseph(k,g,-.48,.13,1,'stand',d,'egypt');
 for(let i=0;i<3;i++)crock(g,-1.84+i*.45,.13,.40+i*.047);
 dots(k,g,2.01,.14,1.66,d,'#9d896a');dots(k,g,2.85,.14,1.54,d,'#8f826d');dots(k,g,3.60,.16,1.54,d,'#ad967a');
}
K.register('GEN.37',{beats:g37,close:[3,7,9,17,24,28,33,36],captions:c37,paint:draw37});
K.register('GEN.38',{beats:g38,close:[11,14,18,20,25,26,30],captions:c38,paint:draw38});
K.register('GEN.39',{beats:g39,close:[1,4,10,12,16,20,22],captions:c39,paint:draw39});
})();
