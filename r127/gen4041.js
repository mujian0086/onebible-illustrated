/* Original plot panels for Genesis 40–41, using the shared OneBible paper renderer.
 * Dream panels are explicitly dreams, not a depiction of observed sites or events. */
(()=>{
'use strict';
const K=BS.chapterRecipe,A=BS.assets,U=BS.util;
const {beat}=OneBibleR120;
const body=(k,g,pose,d)=>k.person(g,pose,d);
function bundle(k,g,x,y,s,c,d){g.push().translate(x,y).scale(s,s);k.wrap(g,0,0,c,d);g.pop();}
const JO='person/joseph-patriarch',EL='person/elder',PR='person/potiphar';
const prison=[
 beat(1,4,'两个官员进了监里','酒政和膳长在同一处被看管，约瑟被派去照应他们。','custody','noon',0),
 beat(5,8,'同一夜的两个梦','这里只看清两人同时困惑；梦的具体内容由两人随后说出。','two-dreamers','dusk',-.1),
 beat(9,15,'酒政的梦：葡萄和杯','三根枝子、葡萄、杯子是他所述梦境；第 14 节是约瑟自己的请求。','cup-and-vine','field',.1),
 beat(16,19,'膳长的梦：三个筐','三筐和飞鸟来自梦，不画刑罚。','three-baskets','dusk',.12),
 beat(20,23,'杯子归位，约瑟未被记念','摆在宴席上的杯子和仍在监中的门形成对照。','forgotten','dusk',.1)
];
const pharaoh=[
 beat(1,8,'法老的梦：尼罗河与麦穗','同一朝夜有两段梦，牛与麦穗只按讲述入画。','royal-dream','sunrise',.16),
 beat(9,13,'酒政开口回想','酒政记起监中发生的事，面对法老复述。','remembers','dusk',.2),
 beat(14,16,'约瑟从监里被召来','画门内外的光线差别，只用画面标出地点转变。','summoned','sunrise',-.15),
 beat(17,24,'两组牛、两组穗','第17–21节讲河边先后出现的牛；第22–24节改讲麦穗。','two-images','field',.2),
 beat(25,32,'两个梦指向同一件事','七丰年与七荒年用并列形状呈现；不把颜色当真实年代表。','two-sevens','yard',0),
 beat(33,36,'把丰年的粮储下来','陶罐、粮仓和逐年存粮是约瑟对法老的建议；未宣称一座具体考古建筑。','store-advice','yard',.05),
 beat(37,45,'戒指、细麻与车','三件物件跟着经文提示约瑟的新职分；衣服纹样是演绎。','commission','sunrise',.1),
 beat(46,52,'粮堆起来；家中有了两个孩子','粮仓和家中用两个空间表现；孩子不做历史肖像。','plenty','field',.12),
 beat(53,57,'荒年到来，仓门打开','同一粮仓从储存转到给人取粮，与先前预备相接。','open-granaries','dusk',.17)
];
for(const [i,c]of [
 [1,[[-.67,1.4,15.7],[-.64,1.28,12.1],[-.60,1.09,8.5]]],
 [2,[[.05,1.35,17],[.04,1.28,12],[.15,1.19,8.8]]],
 [3,[[.10,1.30,16],[.10,1.24,12],[.12,1.16,8.1]]]
])prison[i].camera=c;
pharaoh[0].camera=[[0,1.26,21],[.14,1.30,16.6],[.18,1.22,11.0]];
pharaoh[4].camera=[[0,1.52,20],[0,1.53,15.2],[.10,1.44,11.0]];
pharaoh[5].camera=[[.3,1.25,19.8],[.31,1.32,15.2],[.36,1.18,10.5]];
const stroke=(k,g,pts,c,w=.039,a=1)=>k.l(g,pts,c,w,a);
function column(k,g,x,y,h,c='#b89d71'){
 k.p(g,[[x-.22,y],[x-.15,y+h],[x+.14,y+h],[x+.23,y]],c);
 k.p(g,[[x+.09,y],[x+.07,y+h],[x+.14,y+h],[x+.23,y]],'#8f7958',.56);
 k.p(g,[[x-.36,y+h],[x-.31,y+h+.16],[x+.33,y+h+.16],[x+.38,y+h]],'#a58b63');
}
function room(k,g,d,kind){
 const egypt=kind==='egypt';
 k.p(g,[[-12,-.47],[-12,5.2],[12,5.2],[12,-.47]],egypt?'#bba476':'#817863');
 k.p(g,[[-12,.14],[-12,3.27],[12,3.27],[12,.14]],egypt?'#d6bd88':'#a19477');
 for(let j=0;j<3;j++)stroke(k,g,[[-12,.26+j*.30],[12,.26+j*.30]],egypt?'#b0956b':'#6d6654',.024,.57);
 for(let j=0;j<2;j++)stroke(k,g,[[-12,2.9+j*.24],[12,2.9+j*.24]],egypt?'#875c48':'#756b55',.042,.66);
 k.p(g,[[-12,-3.9],[-12,-.10],[12,-.10],[12,-3.9]],egypt?'#ba9a68':'#887956');
 if(d>0)for(let x=-10;x<10;x+=.8)stroke(k,g,[[x,-.1],[x*1.75,-3.25]],'#e0c097',.018,.46);
}
function doorway(k,g,x,y,h,r,lit){
 k.p(g,[[x-r*.77,y],[x-r*.83,y+h],[x+r*.83,y+h],[x+r*.77,y]],'#746952');
 k.p(g,[[x-r*.61,y],[x-r*.62,y+h*.89],[x+r*.63,y+h*.89],[x+r*.63,y]],lit?'#ead19d':'#4a483a');
 for(let i=0;i<4&&lit;i++) k.p(g,[[x-r*.52+i*.32,y+.02],[x-.80+i*.29,y-.8],[x-.56+i*.29,y-.8],[x-r*.32+i*.32,y+.02]],'#efc998',.26);
}
function cup(k,g,x,y,s){
 k.oval(g,x,y,s*.52,s*.10,'#867450',.3);
 k.p(g,[[x-.42*s,y+.63*s],[x-.29*s,y+.12*s],[x+.23*s,y+.12*s],[x+.44*s,y+.63*s]],'#a47b54');
 k.oval(g,x,y+.64*s,.45*s,.117*s,'#d8b48a');
 k.oval(g,x,y+.64*s,.36*s,.073*s,'#794b46');
 stroke(k,g,[[x+.37*s,y+.57*s],[x+.61*s,y+.53*s],[x+.50*s,y+.26*s]],'#cfab78',.05*s,.93);
}
function vine(k,g,x,y,s,d){
 g.push().translate(x,y).scale(s,s);
 for(const [i,dx]of [-1.14,0.04,1.12].entries()){
  stroke(k,g,[[0,0],[dx*.44,.62],[dx*.72,1.44],[dx,2.12]],'#7e7750',.068,1);
  for(let j=0;j<5;j++){
   const y=.56+j*.28,q=dx*(.34+j*.12),sign=j%2?1:-1;
   k.p(g,[[q,y],[q+sign*.32,y+.14],[q+sign*.54,y+.13],[q+sign*.22,y-.061]],j%2?'#97a174':'#7e8a60',.95);
  }
  for(let a=0;a<(d?10:7);a++)k.oval(g,dx*.77+(U.hash(a,i+38)-.5)*.30,1.38-(a%4)*.085,.067,.074,a%3?'#75655d':'#a07772');
 }
 g.pop();
}
function basket(k,g,x,y,s,d){
 k.p(g,[[x-.58*s,y+.46*s],[x-.38*s,y+.04*s],[x+.39*s,y+.04*s],[x+.57*s,y+.46*s]],'#ad8359');
 k.oval(g,x,y+.46*s,.59*s,.11*s,'#dbb887');
 k.oval(g,x,y+.48*s,.50*s,.08*s,'#987552');
 if(d>0)for(let j=0;j<9;j++)stroke(k,g,[[x+(j-4)*.089*s,y+.11*s],[x+(j-4)*.107*s,y+.40*s]],j%2?'#d1a779':'#896d4b',.016,.84);
}
function bird(k,g,x,y,s,f=1){
 k.p(g,[[x-.58*s*f,y+.17*s],[x-.23*s*f,y+.23*s],[x+.02*s*f,y-.05*s],[x+.35*s*f,y+.28*s],[x+.63*s*f,y+.24*s],[x+.34*s*f,y+.15*s],[x+.13*s*f,y-.15*s],[x-.12*s*f,y-.18*s],[x-.28*s*f,y+.08*s]],'#786e57');
}
function stalks(k,g,x,y,s,drying,d){
 // A single stalk carries each set of seven ears, not seven separately rooted wheat plants.
 const c=drying?'#997351':'#b39058', ear=drying?'#a9835a':'#c9a66a';
 const lean=drying?.21:-.12;
 stroke(k,g,[[x,y],[x+.02*s,y+.65*s],[x+lean*.52*s,y+1.22*s],[x+lean*s,y+1.82*s]],c,.070*s,1);
 stroke(k,g,[[x+.02*s,y+.42*s],[x-.41*s,y+.76*s],[x-.80*s,y+.69*s]],c,.046*s,.89);
 for(let i=0;i<7;i++){
  const dx=(i-3)*.34,yy=1.17+.47*(1-Math.abs(i-3)/3)+(i%2)*.12;
  const bx=x+(lean*.47+dx)*s,by=y+yy*s;
  stroke(k,g,[[x+lean*.37*s,y+(1.0+i*.052)*s],[x+(lean*.46+dx*.48)*s,y+(yy-.18)*s],[bx,by]],c,.049*s,1);
  stroke(k,g,[[bx,by],[bx+(i-3)*.043*s,by+.37*s]],c,.045*s,.97);
  for(let j=0;j<(d?6:5);j++){
   const cy=by+(.06+j*.051)*s,cx=bx+(i-3)*.035*s;
   k.oval(g,cx+(j%2?.064:-.054)*s,cy,.095*s,.047*s,ear,.93);
  }
 }
}
function cattle(k,g,x,y,s,lean=false,f=1){
 g.push().translate(x,y).scale(f*s,s);
 const col=lean?'#a49173':'#8a7960', depth=lean?.34:.60;
 k.oval(g,.03,.02,.91,.12,'#776e50',.23);
 for(const [i,xx] of [-.54,-.39,.42,.59].entries()) {
  k.p(g,[[xx-.057,.61],[xx+.055,.62],[xx+.075,.017],[xx-.029,.01]],i%2?'#665c4d':'#766853');
 }
 k.p(g,[[-.72,.90],[-.58,1.12],[-.14,1.16],[.55,1.11],[.71,.96],[.62,1.08-depth],[.16,1.04-depth],[-.53,1.10-depth]],col);
 k.p(g,[[.48,1.11],[.68,1.26],[.86,1.13],[.78,.81],[.55,.78]],col);
 k.oval(g,.84,.94,.22,.17,col);
 stroke(k,g,[[.90,1.05],[1.03,1.15],[1.06,1.23]],'#d9c8a3',.041,1);
 stroke(k,g,[[-.71,.90],[-.89,.61],[-.86,.31]],'#756853',.047,.85);
 if(lean)for(let i=0;i<3;i++)stroke(k,g,[[-.22+i*.17,.91],[-.14+i*.17,.72]],'#78654f',.044,.62);
 g.pop();
}
function river(k,g){
 k.q(g,[[-20, -.95],[-7,-.57],[-3,.27],[1.39,.44],[5.1,.06],[20,.09],[20,-3.7],[-20,-3.7]],'#7e9c92');
 k.q(g,[[-20,-1.23],[-5,-.77],[.03,-.22],[9.3,-.35],[20,-.20],[20,-.66],[5.7,-.83],[-10,-1.33]],'#afbd9e',.71);
 for(let i=0;i<13;i++){
  const x=-8+U.hash(i,130)*17,y=-1.4+U.hash(i,173)*.91;
  stroke(k,g,[[x,y],[x+.41,y+.044],[x+.91,y+.021]],'#c4ccaa',.027,.77);
 }
}
function store(k,g,x,y,open,d){
 k.p(g,[[x-1.63,y],[x-1.51,y+1.65],[x-.8,y+2.02],[x+1.29,y+1.92],[x+1.63,y+.05]],'#a9895f');
 k.p(g,[[x-1.51,y+1.65],[x-.8,y+2.02],[x+1.29,y+1.92],[x+1.15,y+2.18],[x-.69,y+2.30],[x-1.53,y+1.91]],'#c9a974');
 doorway(k,g,x+.4,y,1.52,.98,open);
 for(let i=0;i<3;i++)stroke(k,g,[[x-1.45,y+.28+i*.27],[x-.13,y+.31+i*.27]],'#d3ab77',.045,.7);
 if(open)for(let i=0;i<3;i++)basket(k,g,x+.19*i,y-.25-i*.11,.35+.1*i,d);
}
function ring(k,g,x,y,s){
 for(let i=0;i<2;i++) {
  const pts=Array.from({length:22},(_,n)=>{const a=n*Math.PI/10.5;return[x+Math.cos(a)*s*(1-i*.20),y+Math.sin(a)*s*.43*(1-i*.19)]});
  stroke(k,g,pts,i?'#f2d49a':'#b99451',s*.15,1);
 }
 k.p(g,[[x-.08*s,y+.33*s],[x-.19*s,y+.58*s],[x+.12*s,y+.71*s],[x+.34*s,y+.56*s],[x+.15*s,y+.31*s]],'#c5a362');
}
function prisonPaint(k,g,v,d,p,b){
 if(v<=8){
  room(k,g,d,'stone');doorway(k,g,2.7,0,2.54,1.02,v<5);
  body(k,g,v<5?[EL,-2.35,.10,1,'stand']:[EL,-2.14,.06,1,'sit'],d);
  body(k,g,[EL,.65,.10,-1,v<5?'stand':'sit'],d);
  body(k,g,[JO,-.69,.10,1,'stand'],d); if(v>4)cup(k,g,2.0,.06,.47);return;
 }
 if(v<=15){river(k,g);vine(k,g,-1.6,-.20,1.26,d);cup(k,g,1.5,.29,1.25);return;}
 if(v<=19){k.oval(g,0,.01,3,.29,'#807156',.32);for(let i=0;i<3;i++)basket(k,g,.07+i*.05,.17+i*.53,1.23-i*.08,d);
  bird(k,g,1.53,2.06,.9,-1);bird(k,g,-.93,2.69,.68,1);return;}
 room(k,g,d,'egypt');doorway(k,g,-2.98,0,2.68,1.10,false);column(k,g,3.3,0,2.92);
 k.p(g,[[.7,.43],[.89,.69],[3.40,.72],[3.47,.45],[3.17,.29],[1.04,.28]],'#a87c55');cup(k,g,2.53,.66,.64);
 if(v>21)body(k,g,[JO,-3.02,.13,1,'sit'],d);
}
function pharaohPaint(k,g,v,d,p,b){
 if(v<=8||v>=17&&v<=24){
  const cows=v<=4||v>=17&&v<=21;
  if(cows){river(k,g);for(let i=0;i<7;i++){const x=-6.4+i*1.06,y=.38+i*.035;cattle(k,g,x,y,.50+i%3*.047,false,1);cattle(k,g,.97+i*.94,y,.45+i%3*.047,true,-1);}return;}
  stalks(k,g,-2.34,-.1,1.45,false,d);
  stalks(k,g,2.48,-.1,1.32,true,d);
  stroke(k,g,[[-10,-.19],[10,-.19]],'#a78362',.038,.81);return;
 }
 if(v<=16){
  room(k,g,d,'egypt');doorway(k,g,-4.1,0,2.64,1.04,true);column(k,g,-2.65,0,2.92);column(k,g,3.68,0,2.92);
  k.p(g,[[1.70,.05],[1.68,.84],[2.19,.99],[3.18,.88],[3.24,.01]],'#8c6a55');
  body(k,g,[EL,2.37,.48,-1,'sit'],d);body(k,g,[v<14?EL:JO,-.90,.10,1,'stand'],d);
  if(v<14)cup(k,g,-2.08,.16,.55);return;
 }
 if(v<=32){
  for(let i=0;i<7;i++){const x=-5.83+i*.82;
   k.p(g,[[x-.31,0],[x-.22,1.32],[x+.18,1.43],[x+.28,.08]],'#c0a273');
   k.p(g,[[x+.13,0],[x+.18,1.43],[x+.28,1.34],[x+.28,.08]],'#927853');
   const z=.67+i*.83; k.p(g,[[z-.22,0],[z-.19,.96],[z+.16,.99],[z+.30,0]],'#9d896b',.8);
   stroke(k,g,[[z-.09,.20],[z+.08,.53],[z-.02,.79]],'#796e58',.033,.87);
  }
  stroke(k,g,[[.12,-.02],[.12,1.74]],'#baae86',.05,.78);return;
 }
 if(v<=36||v>=46){
  for(const [i,x]of [-3.65,-.36,2.91].entries())store(k,g,x,0,v>=53&&i!==0,d);
  if(v>=46&&v<=52){
   for(let i=0;i<4;i++)basket(k,g,-1.0+i*.93,-.18,.54,d);
   if(v>=50){body(k,g,[JO,4.6,.12,-1,'sit'],d);bundle(k,g,5.12,.10,.77,'#bfa381',d);bundle(k,g,5.82,.11,.72,'#dad1a9',d);}
  }else for(let i=0;i<(v>=53?5:2);i++)body(k,g,[i%2?EL:JO,-4.3+i*1.5,-.19,i<2?1:-1,'walk'],d);
  return;
 }
 room(k,g,d,'egypt');column(k,g,-4.2,0,2.95);column(k,g,4.3,0,2.95);
 k.p(g,[[-4,.20],[-3.61,.58],[3.6,.58],[4.04,.22],[3.77,.03],[-3.83,.01]],'#b78d67');
 ring(k,g,-2.47,.62,.74);bundle(k,g,-.7,.62,1.56,'#ded0af',d);
 k.p(g,[[1.26,.47],[2.60,.47],[2.75,1.15],[1.66,1.03]],'#997a56');
 for(const x of [1.56,2.30]){k.oval(g,x,.22,.36,.36,'#816848');k.oval(g,x,.22,.23,.23,'#c4a374');}
 stroke(k,g,[[2.56,1.07],[3.37,.53],[4.07,.51]],'#8e7455',.073,1);
}
K.register('GEN.40',{beats:prison,close:[8,11,17,23],paint:prisonPaint});
K.register('GEN.41',{beats:pharaoh,close:[7,14,20,24,32,34,42,51,56],paint:pharaohPaint});
})();
