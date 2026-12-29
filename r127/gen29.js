(function(){
'use strict';
const A=BS.assets, rnd=BS.util.hash;
const beats=[
 {a:1,b:3,title:'平原上 · 三群羊与井',text:'三群羊在井边等候。近看井壁与压在井口的石头。',cam:[[.1,2.43,18.3],[.05,1.72,10.9],[.05,1.21,5.65]],land:0,pal:0},
 {a:4,b:8,title:'井旁 · 说起哈兰',text:'牧人来自哈兰。人没有把羊饮完再放走，因为他们说要等各群聚齐。',cam:[[.12,2.42,17.8],[-.78,1.63,10.6],[-.66,1.23,6.5]],land:0,pal:0},
 {a:9,b:12,title:'在井边认亲',text:'拉结自己牧放父亲的羊。雅各把同一块石从井口转走，随后拉结回去报信。',cam:[[.0,2.41,17.8],[.4,1.55,10.2],[.20,1.18,5.9]],land:0,pal:0},
 {a:13,b:17,title:'进了拉班家',text:'拉班迎进雅各，并带他回家。经文之后介绍利亚和拉结，不用面部特征给她们下定义。',cam:[[.5,2.68,17.2],[.2,1.65,10.4],[.38,1.21,6.70]],land:1,pal:1},
 {a:18,b:20,title:'约定，以及头七年',text:'七年用同一片原野的几种颜色表现，不是经文记了哪年旱、哪年丰。',cam:[[.8,2.39,17.8],[1.74,1.46,10.40],[1.26,1.08,6.9]],land:0,pal:2},
 {a:21,b:24,title:'桌上的筵席，门后的夜',text:'由席面转到夜里的门帘。经文留在下方；不演出寝室、亲密行为或把使女当物件摆画。',cam:[[.15,2.58,16.3],[.2,1.65,10.0],[.44,1.30,6.1]],land:1,pal:3},
 {a:25,b:30,title:'天亮后的质问',text:'拉班说这地方不先嫁小女儿。这里是经文中他的说法，不扩称为全地区习俗。',cam:[[.2,2.60,17.4],[.28,1.65,9.3],[.15,1.26,6.52]],land:1,pal:4},
 {a:31,b:35,title:'利亚与四次命名',text:'从利亚身边的襁褓取景，每一节回到原来名字与说话，不画生育，不追加人物心理。',cam:[[.0,2.56,17.8],[.10,1.52,10.1],[-.05,1.16,6.12]],land:1,pal:5}
];
const time={
 14:'同住一个月',18:'约定服事七年',20:'头七年过去',21:'头七年期满',22:'头七年后 · 筵席',23:'到了晚上',
 24:'夜段 · 悉帕',25:'第二天清晨',26:'清晨的谈话',27:'先满婚期七日 · 再服事七年',28:'利亚七日已满',29:'七日之后 · 辟拉',30:'又服事七年',
 31:'家室渐长 · 各段间隔未记',32:'吕便 · 耶和华看见',33:'西缅 · 耶和华听见',34:'利未 · 联合',35:'犹大 · 赞美'
};
const captionText={
 1:'从上一章的路斯走到东方人之地。经文没给这段路的天数或精确路线。',
 2:'三群羊卧在井旁。井盖关着，羊群在周围等候。',
 3:'这节先说平日的做法：群羊会合、移开大石、饮羊、还石。画仍保留故事开始时的闭井。',
 6:'先听到拉结将到，羊群在平原远处；这一节不把远景画成人已经站在井边。',
 7:'雅各说日头还高，应该先饮羊，再放一放。',
 8:'牧人解释，等聚齐以后才移石。井口仍被盖住。',
 9:'拉结的羊从另一侧进来。三群已在旁等候，来的是拉班的羊。',
 10:'井盖已经移到右边。雅各探身取水，羊低头靠近水槽；水具和姿势是画面演绎。',
 11:'经文写雅各亲嘴、放声而哭；这里取相向目光，眼下只留一笔，不重演亲密动作。',
 12:'拉结转身跑去报信，井边留在原地。',
 14:'一个月之后从这里谈工价。引入庭院是取景，不表示知道拉班家的布局。',
 17:'原文照录；画面不把经文中对外貌的说法画成夸张特征。',
 20:'取景仍在原野。七段时间在字幕中说明，不为七年编造七件具体事情。',
 22:'经文只说设筵席、请了很多人；器皿和布属于演绎。',
 23:'夜色和门帘提示切换。一切亲密行动只留经文。',
 24:'悉帕的身份由经文说明。她没有固定肖像，本节留画面空位，不以匿名旧脸代替。',
 25:'天亮才认出利亚，雅各向拉班质问；不把利亚画成欺骗的策划者。',
 26:'拉班提出先嫁长女的理由；这里只呈现他的陈述。',
 27:'七日是前一段婚期；约定的是另外服事七年，不是再等七年才和拉结成婚。',
 28:'七日一满，拉结成为雅各的妻子。孩子尚未出现在画里。',
 29:'辟拉的身份由经文说明，和悉帕分开阅读，不借用同一个匿名肖像。',
 30:'又服事拉班七年。不能从成婚日起读成要等第二个七年才见拉结。',
 31:'画面回到利亚；不拟人画神，也不使用图形暗示谁有过错。',
 32:'吕便的名字与利亚所说的话由经文说明。画只给一件不见面部的襁褓。',
 33:'这一节的襁褓指西缅，旁边只是同一个庭院，不画前一节已长成的吕便。',
 34:'这节的襁褓指利未。经文没说三个孩子相隔多久。',
 35:'襁褓指犹大；结尾取利亚，而不是重画或提前呈现旁支事件。'
};
const pal=[
 {sky:'#d7d3ac',low:'#e4d8aa',haze:'#d2c395',plain:'#b6ae7a',rib:'#c7b584',loam:'#ab9c71',path:'#d6bf91',green:'#8f9470',deep:'#717d61',light:'#e1cb9d'},
 {sky:'#d7cfac',low:'#e7d3a7',haze:'#cdb88b',plain:'#b6aa7c',rib:'#c0ab79',loam:'#a3926f',path:'#d3b88d',green:'#899172',deep:'#616e54',light:'#dfc6a2'},
 {sky:'#e0c399',low:'#e2b88b',haze:'#c6ac7d',plain:'#a8a275',rib:'#b7a177',loam:'#a28a67',path:'#c9a581',green:'#7b865e',deep:'#5e6f55',light:'#d6ba91'},
 {sky:'#64757b',low:'#929285',haze:'#8d8977',plain:'#8d9078',rib:'#8d846a',loam:'#77715f',path:'#a79677',green:'#7c846c',deep:'#566961',light:'#b1a184'},
 {sky:'#d2c8a2',low:'#e7cea2',haze:'#d0b486',plain:'#b0a679',rib:'#c2ac7e',loam:'#a58c6a',path:'#ceb186',green:'#86916b',deep:'#6f765b',light:'#e5c89c'},
 {sky:'#dfcda9',low:'#ebd6a7',haze:'#ccb68c',plain:'#b2a67f',rib:'#c7ac82',loam:'#ab9173',path:'#d8b992',green:'#92976f',deep:'#66755e',light:'#ead0a6'}
];
const ix=v=>beats.findIndex(b=>v>=b.a&&v<=b.b);
const poly=(g,a,c,alpha=1)=>g.poly(a,{fill:c,alpha,flat:true});
const curve=(g,a,c,alpha=1)=>g.curve(a,{fill:c,alpha,flat:true},true);
const line=(g,a,c,w=.034,alpha=1)=>g.polyline(a,{stroke:c,lw:w,alpha,flat:true});
const arc=(g,a,c,w=.034,alpha=1)=>g.curve(a,{stroke:c,lw:w,alpha,flat:true});
function oval(g,x,y,rx,ry,c,al=1){
 const pts=Array.from({length:30},(_,i)=>{const a=i*Math.PI/15;return[x+rx*Math.cos(a),y+ry*Math.sin(a)];});
 return poly(g,pts,c,al);
}
const person=(g,id,x,y,o={})=>BS.figure(g,x,y,{asset:id,H:o.h||1.69,pose:o.pose||'stand',facing:o.f||1,ph:o.ph||.1,seed:o.seed||21,still:true,chapterFace:o.faceMode,costume:{...A.costume(id),...(o.costume||{})}});
function sheep(g,x,y,h,f,s,act) {
 if(act==='rest')g.push().translate(x,y+.035).scale(1,.68);
 A.draw(g,'animal/sheep',act==='rest'?0:x,act==='rest'?0:y,{opts:{h,graze:act==='graze',color:s%3===0?'#b9a47e':'#d2bd94'},facade:true,facing:f,ph:s*.19,seed:s,moving:act==='move'});
 if(act==='rest')g.pop();
}
function base(g,p,v,d,court){
 poly(g,[[-48,-30],[48,-30],[48,30],[-48,30]],p.sky);
 for(let i=0;i<8;i++){
  const y=2.34+i*.28; poly(g,[[-48,y],[48,y],[48,y+.28],[-48,y+.28]],p.low,.23-i*.022);
 }
 const sun= v>=23&&v<=24 ? '#d2b890':'#e8c277';
 const sx=(v>=13&&v<=18)?-7.5:-6.7;
 if(v<23||v>24){
  oval(g,sx,3.38,.39,.39,sun,.65);oval(g,sx,3.38,.50,.50,sun,.15);
 }else{
  for(let i=0;i<17;i++){const x=-9+rnd(i,115)*18,y=2.95+rnd(i,27)*3.33;
   poly(g,[[x-.015,y],[x,y+.031],[x+.019,y],[x,y-.019]],'#ddd5ae',.65);}
 }
 for(const [x,y,w] of [[-11.3,3.31,4.0],[.5,3.68,2.9],[2.7,4.12,4.0],[7.0,2.91,4.5]]){
  const hue=v===23||v===24?'#aaa68d':'#e5d5a7';
  curve(g,[[x-w,y-.03],[x-w*.50,y+.06],[x-w*.27,y+.14],[x+.02,y+.08],[x+w*.47,y+.025],[x+w,y-.07],[x+w*.1,y-.11],[x-w*.64,y-.09]],hue,.64);
  if(d>0)arc(g,[[x-w*.65,y-.065],[x-w*.22,y-.05],[x+w*.32,y-.075]],p.haze,.025,.55);
 }
 // Harran existing candidate reused as a regional material sample, not a site map.
 g.push().translate(0,-.87).scale(1.96,1.22);A.draw(g,'place/haran',0,0,{opts:{detail:d,variant:false}});g.pop();
 curve(g,[[-22,.69],[-13,.99],[-8,.80],[-3,.84],[3,.69],[8,.71],[15,1.05],[22,1.18],[22,-3],[-22,-3]],p.plain);
 curve(g,[[-22,-.10],[-13,.16],[-8,.05],[-3,.23],[.1,.285],[4,.195],[8,.19],[14,.33],[22,.25],[22,-6],[-22,-6]],p.loam);
 curve(g,[[-15,-1.86],[-10,-1.94],[-7,-1.34],[-3.17,-.75],[.56,-.21],[4.53,.07],[6.87,.33],[6.8,.395],[4.0,.34],[.2,.04],[-4,-.28],[-10,-.75]],p.path,.79);
 curve(g,[[-14,-1.28],[-9,-.88],[-5,-.43],[.3,.01],[3.6,.23],[3.85,.275],[-.2,.08],[-7,-.38],[-12,-.91]],p.light,.42);
 // Small surface folds/rills instead of a blank horizontal strip behind the actors.
 for(const [x,y,w,c] of [[-6.5,1.16,3.19,p.haze],[-4.4,1.21,2.08,p.light],[-1.5,.94,3.08,p.rib],[3.9,.84,1.65,p.light],[7.1,1.02,3.28,p.haze]]){
  curve(g,[[x-w,y-.10],[x-w*.6,y+.05],[x-w*.28,y+.112],[x+.29*w,y+.13],[x+.62*w,y+.087],[x+w,y+.006],[x+.54*w,y-.005],[x-.11*w,y+.017],[x-.60*w,y-.032]],c,.62);
 }
 for(let i=0;i<18;i++){
  const x=-10.3+rnd(i,210)*20.6,y=.25+rnd(i,19)*.48,z=(.032+rnd(i,74)*.104);
  if(i%2)curve(g,[[x-z,y],[x-z*.85,y+z*.48],[x-z*.50,y+z*.63],[x-z*.18,y+z*.29],[x+z*.09,y+z*.53],[x+z*.54,y+z*.24],[x+z,y],[x+.48*z,y-z*.15]],p.green,.74);
  else poly(g,[[x-z,y],[x-z*.42,y+z*.29],[x+z*.01,y+z*.37],[x+.64*z,y+z*.081],[x+.78*z,y]],p.path,.72);
 }
 if(v===20||v===30){
  for(let i=0;i<4;i++){let y=.64+i*.16;arc(g,[[-8,y],[-5,y-.07],[-1,y-.077],[2,y-.095],[5.5,y+.1],[8,y+.17]],['#a18e68','#c1b380','#d3ba84','#88916d'][i],.13,.7);}
 }
 if(d>0){
  for(let i=0;i<108;i++){const x=-13+rnd(i,18)*26,y=-1.2+rnd(i,28)*1.95,s=.024+rnd(i,289)*.096;
   poly(g,[[x-s,y],[x-s*.43,y+s*.52],[x+s*.27,y+s*.47],[x+s,y],[x+s*.33,y-.25*s]],i%4===2?p.light:i%4===1?p.green:p.rib,.54);}
  for(let i=0;i<8;i++){const y=-.42-i*.08;arc(g,[[-12+y*.32,y-.24],[-10,y-.22],[-7,y+.03],[-4,y+.07]],p.rib,.019,.71);}
 }
 if(d===2){
  for(let i=0;i<148;i++){const x=-6+rnd(i,19)*12,y=-.62+rnd(i,128)*1.59,s=.019+rnd(i,89)*.061;
   line(g,[[x-s,y],[x-s*.02,y+.54*s],[x+s*.59,y+.23*s]],i%4===1?p.light:p.rib,.01,.65);}
 }
 const grass=[[.4,-.2,.12],[-2.4,-.31,.18],[2.5,.03,.19],[-5.4,-.06,.30],[3.9,-.35,.31],[-8.1,-.39,.48],[6.8,-.18,.39]];
 for(const [x,y,w] of grass)for(let i=0;i<(d===0?3:8);i++){
  const a=x+(rnd(i,12+x)*1.7-.85)*w,z=w*(.25+rnd(i,x)*.8);
  arc(g,[[a,y],[a-z*.05,y+z*.41],[a-z*.26+z*.56*rnd(i,2),y+z]],i%3===0?p.deep:p.green,.017+d*.005,.83);
 }
 if(d>0){
  const c=court?2.1:-1.04;
  for(let i=0;i<9;i++){const x=c+i*.087,y=-.51+.12*Math.sin(i*.65);line(g,[[x-.025,y+.012],[x+.01,y+.021],[x+.037,y]],p.light,.016,.65);}
 }
}
const ground=[[-5.78,.08,[0,.86,-.65,.43],1],[5.15,.15,[0,.86,.49,-.69],9],[-.65,.66,[0,-.66,.84,.36],16]];
const wellPart=A.part('building/well','body');
if(!wellPart||wellPart.paths.length!==13||wellPart.paths[5].f!=='dark'||wellPart.paths[6].f!=='water'
   ||wellPart.paths[7].f!=='stone'||wellPart.paths[8].f!=='stone')throw Error('GEN.29 well path contract changed');
const rim=new Set([7,8]), interior=new Set([5,6]);
const bodyOpen={...wellPart,paths:wellPart.paths.filter((_,k)=>!rim.has(k))};
const bodyClosed={...wellPart,paths:wellPart.paths.filter((_,k)=>!rim.has(k)&&!interior.has(k))};
const originalLid={...wellPart,paths:wellPart.paths.filter((_,k)=>rim.has(k))};
function wellParts(g,y,open,d){
 const part=A.get('building/well');
 // Reuse measured vector geometry; don't modify its global registration. The well authored for
 // the library is a fixed partially open pose. Its original lid now has two local transforms.
 const sb=g.seedBase;g.seedBase=259;
 g.push().translate(0,y);
 const b=open?bodyOpen:bodyClosed, colors={stone:'#a89475',dark:'#3b4845',water:'#739b91'};
 A.drawPart(g,b,1,colors,false);A.drawPart(g,b,1,colors,true); 
 const px=g.px/(g.cssPixelRatio||1), pat=BS.util.smooth((px-43)/36);
 if(d>=1&&pat>.004){
  // Wear in contact surfaces: rim nicks, horizontal stone bedding and papery curved edges.
  [[-.81,.81,-.05],[-.66,.93,-.10],[-.53,.979,.10],[-.26,1.023,-.02],[.38,1.024,-.18],[.68,.933,-.12],[.83,.849,.07]].forEach(([x,y,t],i)=>{
   line(g,[[x,y],[x+.026+t*.1,y-.023],[x+.047,y-.025]],i%3?'#d6c3a0':'#8a765d',.012,pat*.81);
  });
  for(let i=0;i<13;i++){
   const x=-.83+.138*i,y=.205+.049*Math.cos(x*4)+.055*rnd(i,81);
   line(g,[[x,y],[x+.042,y-.003],[x+.079,y-.014]],i%3?'#cbb28a':'#8c785c',.014,pat*.78);
  }
 }
 if(open)g.translate(1.16,-.79).rotate(-.135);
 else g.translate(-.27,.007).scale(1.15,1);
 A.drawPart(g,originalLid,1,colors,false);A.drawPart(g,originalLid,1,colors,true);
 if(d>0)line(g,[[.17,.986],[.23,.951],[.17,.912],[.22,.873]],'#7c6b58',.019,.63);
 if(d===2)for(let i=0;i<10;i++){const x=-.29+rnd(i,44)*.96,y=.882+rnd(i,99)*.045;line(g,[[x,y],[x+.021,y+.006],[x+.041,y]],'#ccb795',.008,.51);}
 g.pop();g.seedBase=sb;
}
function wellScene(g,v,d,p){
 const on=v>=10, y=.165;
 for(const [x,f,ds,start] of ground)for(let i=0;i<ds.length;i++)sheep(g,x+ds[i],f+i*.06,.58+i%2*.07,x>0?-1:1,start+i,v<10?'rest':'graze');
 if(v<9&&v>=6){for(let i=0;i<4;i++)sheep(g,6.95+i*.43,.51+i*.04,.40,-1,42+i,'move'); person(g,'person/rachel',8.56,.65,{h:1.12,f:-1,pose:'walk',seed:33});}
 if(v>=9){for(let i=0;i<5;i++)sheep(g,(v===9?2.34:1.67)+i*.55,y-.035+(i%2)*.14,.62+i%3*.065,-1,i+38,v===9?'move':'graze');}
 if(v>=2&&v<=10){
  person(g,'person/shepherd',-3.66,.14,{h:1.62,f:1,seed:7,costume:{garment:'#a39174',cape:'#7c8868'}});
  person(g,'person/shepherd',-5.43,.21,{h:1.58,f:1,seed:38,costume:{garment:'#937b63',cape:'#776e55'}});
 }
 if(v===1)person(g,'person/jacob',-4.8,.10,{pose:'walk',f:1});
 else if(v<9)person(g,'person/jacob',v===2?-2.9:-2.51,.115,{f:v<4?1:-1});
 let forward;
 if(v>=9){
  const x=v===12?3.60:v===9?2.24:1.83;
  const rFace=v===10?{gaze:.61,drop:-.95,mood:'work'}:v===11?{gaze:.82,drop:-.31,mood:'soft'}:v===12?{gaze:.5,drop:.2,mood:'soft'}:null;
  const jFace=v===10?{gaze:.63,drop:-.95,mood:'work'}:v===11?{gaze:.74,drop:.18,mood:'tear'}:v===12?{gaze:.69,drop:.23,mood:'soft'}:null;
  const mode=v===10?({...BS.pose('crouch+reach',0,.35,71),lean:.27,head:-.10, armF:[1.22,.36],armB:[1.01,.38]}):v===11?({...BS.pose('stand',0,.2,7),head:.025,armF:[.27,.32],lean:.019}):'stand';
  person(g,'person/rachel',x,.18,{h:1.64,f:v===12?1:-1,pose:v===9||v===12?'walk':'stand',ph:v===12?.6:.36,faceMode:rFace});
  forward=person(g,'person/jacob',v===11?-1.31:v===10?-1.49:-1.90,.13,{pose:mode,f:1,ph:v===10?.46:.1,faceMode:jFace});
 }

 // Existing R1 base contains its exposed opening. Close/open attaches here, not a replacement asset.
 wellParts(g,y,on,d);
 if(on){
  if(d>0){arc(g,[[-.47,1.004],[-.22,1.02],[.08,1.012],[.29,1.00]],'#a4b6a0',.022,.77);
   arc(g,[[-.29,.967],[-.10,.976],[.15,.970],[.30,.955]],'#b7c0a1',.018,.67);}
  if(v===10){
   // A plain catch basin as an illustration of watering, not an asserted local artefact.
   g.push().translate(.45,0).scale(.64,1);
   oval(g,2.45,.137,.84,.135,'#786455',.72);
   poly(g,[[1.62,.235],[1.82,.111],[2.98,.106],[3.26,.218]],'#937a61');
   oval(g,2.45,.238,.82,.14,'#c1a882',.98);
   oval(g,2.45,.244,.67,.081,'#678b86',.95);
   if(d>0){arc(g,[[2.05,.247],[2.44,.278],[2.83,.249]],'#b2c5a5',.016,.79);arc(g,[[2.32,.233],[2.59,.242],[2.79,.239]],'#c6ceaa',.010,.69);}
   g.pop();
   if(forward?.hand){
    const [hx,hy]=forward.hand;
    g.push().translate(hx+.08,hy-.21).rotate(-.32);A.draw(g,'prop/jar',0,0,{seed:94,h:.38});g.pop();
    // Thin textile/rope curve belongs on the rim only and has no historical metadata.
    if(d>0)arc(g,[[hx-.018,hy+.03],[hx+.051,hy-.015],[hx+.122,hy-.026]],'#d0b991',.020,.91);
   }
  }
 }
}
function wall(g,p,d,night,v){
 const x=-1.1,f=.23;
 oval(g,1.45,.02,6.4,.39,'#847459',.30);
 poly(g,[[-6.03,.23],[-6.06,1.44],[-5.67,1.57],[-3.01,1.53],[-2.91,.22]],night?'#93846c':'#c0a77d');
 poly(g,[[-2.98,f],[-3.02,2.67],[-2.82,2.88],[3.82,2.87],[3.92,2.59],[3.85,f]],night?'#b09a7e':'#c6a579');
 poly(g,[[3.85,f],[3.92,2.60],[4.83,2.24],[4.75,.31]],night?'#857b69':'#a18865');
 poly(g,[[-3.03,2.62],[-3.06,2.83],[3.90,2.83],[4.90,2.37],[4.89,2.20],[3.89,2.64]],night?'#a89a7b':'#d3b48b');
 poly(g,[[-2.84,.40],[-2.77,2.47],[-2.67,2.42],[-2.70,.49],[3.82,.51],[3.76,.37]],night?'#a09174':'#b99771',.82);
 poly(g,[[x-.78,.23],[x-.80,2.23],[x-.59,2.39],[x+.66,2.32],[x+.78,2.21],[x+.73,.23]],night?'#4b5757':'#694f3b');
 poly(g,[[x-.65,.25],[x-.68,2.18],[x-.50,2.29],[x+.59,2.24],[x+.65,.25]],night?'#685e5a':'#7f6248');
 poly(g,[[x-.69,.26],[x-.58,2.08],[x+.52,2.07],[x+.60,.27]],night?'#394c51':'#654e3a',.94);
 const shutter=night||v===28||v===29;
 if(shutter){
  curve(g,[[x-.65,2.17],[x-.27,2.22],[x+.17,2.18],[x+.61,2.16],[x+.44,1.38],[x+.55,.44],[x+.20,.33],[x-.12,.37],[x-.61,.38],[x-.58,.93]],night?'#846d63':'#ae8565');
  if(d>0)for(let i=0;i<10;i++){const a=x-.53+i*.112;arc(g,[[a,2.13],[a-.05,1.76],[a-.06,1.22],[a-.02,.56]],night?'#9b8172':'#c5a27c',.015,.74);}
 }
 poly(g,[[1.68,1.33],[1.62,1.91],[2.18,2.04],[2.37,1.93],[2.38,1.42]],night?'#6b6056':'#8d7156');
 poly(g,[[1.78,1.41],[1.73,1.88],[2.15,1.94],[2.27,1.87],[2.27,1.49]],night?'#a88b62':'#765d48');
 curve(g,[[-2.96,.24],[-2.94,.71],[-2.54,.64],[-2.14,.72],[-1.95,.56],[-1.92,.41],[-1.92,.23]],night?'#938372':'#b59472',.96);
 curve(g,[[-.32,.22],[-.30,.49],[.41,.58],[.89,.52],[1.27,.63],[1.76,.68],[2.20,.62],[2.55,.73],[3.13,.66],[3.89,.57],[3.83,.24]],night?'#91806b':'#af9171',.86);
 if(d>0){
  for(let i=0;i<27;i++){const x=-2.9+i*.25,y=2.64+rnd(i,18)*.025;line(g,[[x,y],[x+.122,y+.01],[x+.163,y-.008]],night?'#867a6b':'#a98a64',.016,.88);}
 }
 if(d>=1){
  for(let k=0;k<9;k++){const y=.56+k*.181;
   for(let i=0;i<10;i++){const j=k%2*.25,x=-2.87+i*.63+j;if((x<-1.98||x>-.23)&&!(y>1.25&&y<2.07&&x>1.4&&x<2.5)){
     line(g,[[x,y+.005],[x+.24,y+.012],[x+.46,y-.009]],night?'#978672':'#a98a66',.016,.52);
     if(d>=2)line(g,[[x+.455,y],[x+.446,y+.087],[x+.455,y+.129]],night?'#978672':'#a98a66',.013,.49);
    }
   }
  }
 }
 if(d===2){
  for(let i=0;i<80;i++){const x=-2.6+rnd(i,35)*6.0,y=.45+rnd(i,57)*2.0;
   if((x< -1.90||x>-.14)&&!(x>1.65&&x<2.32&&y>1.41&&y<1.98))line(g,[[x,y],[x+.019,y+.007],[x+.049,y+.019]],night?'#b5a08a':'#e1ba8b',.01,.55);}
 }
 A.draw(g,'prop/jar',3.28,.22,{seed:29,opts:{h:.67}});
 g.push().translate(3.78,.13).scale(.63,.63);A.draw(g,'prop/jar',0,0,{seed:30});g.pop();
}
function lowSeat(g,x,y,d,p,wide=.74){
 oval(g,x,y+.028,wide*.64,.075,'#7d6a50',.34);
 poly(g,[[x-wide*.49,y+.06],[x-wide*.48,y+.423],[x+wide*.43,y+.459],[x+wide*.43,y+.045]],'#937456');
 poly(g,[[x-wide*.48,y+.423],[x-wide*.39,y+.487],[x+wide*.42,y+.53],[x+wide*.54,y+.464],[x+wide*.42,y+.413]],'#b49a71');
 poly(g,[[x+wide*.43,y+.041],[x+wide*.43,y+.417],[x+wide*.55,y+.467],[x+wide*.53,y+.072]],'#805f48');
 if(d)for(let i=0;i<5;i++){
  const dy=i*.055;line(g,[[x-wide*.42,y+.126+dy],[x+wide*.37,y+.144+dy]],i%3===0?'#c0a57a':'#8c7153',.013,.86);
 }
}
function spread(g,p,d,night,v){
 const c=night?'#ae8264':'#c29470';
 poly(g,[[-2.77,-.41],[-2.36,-.12],[3.49,-.07],[4.10,-.39],[3.76,-.49],[-2.42,-.52]],night?'#744f4a':'#ad6e55',.92);
 poly(g,[[-2.55,-.30],[-2.22,-.14],[3.41,-.10],[3.80,-.30]],c);
 for(let k=0;k<5;k++)line(g,[[-2.51,-.27-k*.048],[-.16,-.239-k*.048],[1.87,-.23-k*.048],[3.77,-.26-k*.048]],k%2===0?'#e4c09b':'#806954',.024,.62);
 if(d>0)for(let i=0;i<38;i++){const x=-2.44+i*.157;line(g,[[x,-.452],[x+.05,-.392],[x+.078,-.451]],'#d8b797',.013,.72);}
 for(const [x,y,h,s] of [[-1.69,-.19,.56,22],[-.43,-.22,.37,73],[1.34,-.23,.40,18],[2.24,-.22,.57,30]]){
  g.push().translate(x,y).scale(h,h);A.draw(g,'prop/jar',0,0,{seed:s,h:.66+s%3*.14});g.pop();
 }
 if(d>0&&v===22){
  for(const [x,y] of [[-1.08,-.31],[.51,-.34],[2.92,-.29]]){
   oval(g,x,y,.24,.061,'#85664d');oval(g,x,y+.025,.204,.049,'#b3946d');
   poly(g,[[x-.13,y+.03],[x-.06,y+.09],[x+.052,y+.099],[x+.12,y+.067],[x+.074,y+.022]],'#d6b680');
  }
 }
}
function childCue(g,x,y,shade,d){
 // One story-specific nonfigural cloth bundle; not an ID or an attempt at likeness.
 oval(g,x,y-.014,.46,.072,'#735c49',.4);
 curve(g,[[x-.43,y+.03],[x-.33,y+.19],[x-.04,y+.22],[x+.32,y+.16],[x+.45,y+.075],[x+.34,y-.006],[x+.05,y-.023],[x-.35,y-.003]],shade);
 line(g,[[x-.36,y+.12],[x-.15,y+.085],[x+.06,y+.095],[x+.37,y+.056]],'#e2c2a0',.022,.93);
 if(d>0){
  for(let i=0;i<6;i++){const a=x-.30+i*.105;line(g,[[a,y+.018],[a-.094,y+.145]],'#785d57',.017,.48);}
  arc(g,[[x-.39,y+.053],[x-.17,y+.047],[x+.06,y+.029],[x+.34,y+.003]],'#ded0af',.014,.91);
 }
}
function yardScene(g,v,d,p){
 const night=v>=23&&v<=24, left=-2.40;
 wall(g,p,d,night,v);
 if(v<18){
   person(g,'person/laban',v===13?-1.19:-.25,.135,{h:1.71,f:1,pose:v===13?'walk':'stand',ph:.52,seed:51});
   person(g,'person/jacob',v===13?.78:1.0,.149,{f:-1,pose:v===13?'walk':'stand',ph:.27});
   if(v>=16){person(g,'person/leah',-2.65,.17,{h:1.61,f:1});person(g,'person/rachel',2.89,.178,{h:1.64,f:-1});}
 }else if(v===21){
   person(g,'person/laban',-.12,.17,{h:1.71,f:1,seed:51});person(g,'person/jacob',1.50,.16,{f:-1});
 }else if(v===22){
   person(g,'person/laban',2.2,.14,{h:1.67,f:-1,seed:51});
   lowSeat(g,-2.46,.048,d,p);lowSeat(g,.30,.271,d,p);
   person(g,'person/elder',-2.4,.02,{h:1.61,f:1,pose:'sit',seed:35,costume:{cape:'#875d53'}});
   person(g,'person/woman',.36,.24,{h:1.62,f:-1,pose:'sit',seed:77,costume:{cape:'#8a9071'}});
   spread(g,p,d,night,v);
 }else if(v===23){
   // Empty threshold: no action, identity likeness, or bedroom is drawn.
   oval(g,1.98,1.70,.69,.45,'#e0ba76',.21);
 }else if(v===24||v===29){
   if(v===24)person(g,'person/leah',2.31,.15,{h:1.61,f:-1});
   else person(g,'person/rachel',2.31,.15,{h:1.64,f:-1});
 }else if(v<=27){
   person(g,'person/leah',left,.14,{h:1.61,f:1});person(g,'person/laban',1.52,.14,{f:-1,seed:51});person(g,'person/jacob',.08,.124,{f:1,pose:'stand'});
 }else if(v<=30){
   person(g,'person/rachel',left,.14,{h:1.64,f:1});person(g,'person/jacob',.71,.156,{f:-1});
 }else{
   lowSeat(g,-.81,.13,d,p,.87);
   person(g,'person/leah',-.76,.13,{h:1.61,f:1,pose:'sit',seed:86});
   if(v===31){person(g,'person/rachel',3.24,.23,{h:1.60,f:-1,seed:51});}
   else{
    const xx=.44+(v-32)*.112;
    lowSeat(g,xx,-.085,d,p,1.06);
    childCue(g,xx,.43,['#b29276','#9c907d','#b49c7b','#bd927b'][v-32],d);
   }
 }
}
function serviceScene(g,v,d,p){
 const t=v===20?1:0;
 for(let i=0;i<5;i++){
  sheep(g,2.72+i*.7,.05+i%2*.22,.58+i%3*.055,-1,i+21,'graze');
  if(d>0&&t)sheep(g,5.65+i*.47,.62+i%3*.05,.53,-1,i+30,'graze');
 }
 if(v===18||v===19){
  person(g,'person/laban',-.05,.12,{h:1.70,f:1,seed:51});person(g,'person/jacob',1.38,.11,{f:-1});
  person(g,'person/rachel',3.98,.18,{h:1.64,f:-1});
 }else{
  person(g,'person/jacob',1.01,.10,{pose:'walk',f:1,ph:.59});

 }
}
function camera(v,z,width){
 const j=ix(v),c=beats[j].cam[z].slice();
 if(z>0&&(v===6||v===9))c[0]+=v===6?2.69:.94;
 if(z>0&&v===12)c[0]+=1.14;
 if(z>0&&(v===23||v===24))c[0]=v===23?-1.1:.32;
 if(width<=470)c[2]*=.83;
  else if(z>0)c[1]-=z===2?.16:.13;
 return c;
}
function paint(g,v,z,t,reduced){
 const b=beats[ix(v)],p=pal[v===22?1:v===23||v===24?3:b.pal];
 base(g,p,v,z,!!b.land);
 if(v<=12)wellScene(g,v,z,p);else if(v>=18&&v<=20)serviceScene(g,v,z,p);else yardScene(g,v,z,p);
}
(globalThis.OneBibleChapterArt||={})['GEN.29']={
 beats,camera,paint,chooseZoom:v=>[10,20,22,32,33,34,35].includes(v)?1:0,
 caption:v=>({time:time[v],text:captionText[v]}),
 markers:v=>({well:v<=12?(v===1?'visible at approach':v<10?'covered':'uncovered'):null,case:'GEN.29.'+v,time:time[v]||null,knownPeopleWithoutLikeness:v===24?'悉帕':v===29?'辟拉':null,childName:['吕便','西缅','利未','犹大'][v-32]||null})
};
})();