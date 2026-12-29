(function(){'use strict';const A=BS.assets,HASH=BS.util.hash;
 const B=[
  {a:1,b:5,title:'别是巴 · 父子告别',text:'以撒给雅各祝福，巴旦·亚兰是目的地，不是这一幕身后的城。',spot:'place/beersheba',cam:[[-.15,2.17,21.0],[-.25,1.58,11.0],[.04,1.17,7.5]],pal:['#d5c5a7','#c6ae88','#ad9374','#b49976','#e1caa5']},
  {a:6,b:9,title:'家族另一侧 · 以扫',text:'以扫按自己的判断另娶；玛哈拉的长相、场地和衣服均未记。',spot:'place/beersheba',cam:[[.64,2.09,20.0],[.71,1.67,11.4],[.91,1.02,7.82]],pal:['#d2c1a4','#bbaa86','#a18c73','#ae9576','#d9bf99']},
  {a:10,b:11,title:'日落 · 雅各停在路上',text:'路上的石从枕处保留到清晨。这一幕不标实际地点，日落与枕石来自经文。',spot:'place/bethel',cam:[[.0,2.59,21.5],[-.62,1.72,10.75],[-1.06,.90,6.8]],pal:['#929e95','#89998b','#8d907b','#857e67','#ada480']},
  {a:12,b:15,title:'梦中 · 梯、阶与应许',text:'和合本作「梯子」；也可读作阶。画用两条纸带，神不画形体，使者不补翅膀或固定人数。',spot:'place/bethel',cam:[[.15,3.52,22.35],[1.42,3.0,14.9],[.25,2.48,10.6]],pal:['#7f8f88','#929c8a','#879681','#777a67','#bdbaa0']},
  {a:16,b:19,title:'破晓 · 从枕石到立石',text:'醒来、立石、浇油、给路斯起名。近处是油留下的浅痕；地貌只是地区类比。',spot:'place/bethel',cam:[[.15,2.28,20.5],[-.33,1.40,11.3],[-.72,.88,6.7]],pal:['#c2baa4','#a7a88e','#9b9a7f','#aea086','#d5c2a5']},
  {a:20,b:22,title:'在立石旁 · 所作的许愿',text:'保佑、食物、衣服、回家与十分之一，保留经文的条件句，不画成已经应验。',spot:'place/bethel',cam:[[.03,2.18,21.4],[-.09,1.47,11.5],[-.32,1.02,6.9]],pal:['#cbc2a5','#aca98b','#a39e80','#b7a280','#d7c5a4']},
 ];
 const beat=v=>B.findIndex(o=>v>=o.a&&v<=o.b),pg=(g,ps,color,alpha=1)=>g.poly(ps,{fill:color,alpha,flat:true}),ln=(g,ps,color,w=.035,alpha=1)=>g.polyline(ps,{stroke:color,lw:w,alpha,flat:true});
 const clamp=(x,a,b)=>Math.min(b,Math.max(a,x)),mix=(a,b,t)=>a+(b-a)*t,seed=(j,k)=>HASH(j,k);
 const fig=(g,id,x,y,o)=>BS.figure(g,x,y,{asset:id,H:o.H||1.73,costume:o.costume||A.costume(id),pose:o.pose||'stand',facing:o.facing||1,ph:o.ph||0,seed:o.seed||17,still:true,face:o.face||'calm'});
 const sx=(side,y,k)=>[side*(.39+y*.14+k*.02),y];

 function co(v,z,width){const b=B[beat(v)],p=b.cam[z].slice();if(width<=470)p[2]*=.82;
  if(beat(v)===2&&v===10&&z>0)p[0]=-.23;
  if(beat(v)===4&&v<18&&z>0)p[0]-=.25;
  if(beat(v)===0&&v===5&&z>0)p[0]+=1.18;
  return p;
 }
 function terrain(g,b,j,d){
  const a=b.pal,f=x=>.045*Math.sin(x*.3)+.015*Math.cos(x*.71);
  pg(g,[[-35,-16],[35,-16],[35,17],[-35,17]],a[0]);
  // Existing regional cut-paper candidate is intentionally only scenery, not its named archaeological mound.
  g.push().translate(0,-.14).scale(1.54,1.54);
  A.draw(g,b.spot,0,0,{opts:{detail:d,variant:false}});g.pop();
  pg(g,[[-24,1.38],[-17,1.40],[-10,1.31],[-5,1.10],[-1,.89],[3,.98],[7,1.27],[12,1.34],[18,1.51],[24,1.49],[24,.2],[-24,.21]],a[1],.49);
  pg(g,[[-23,.73],[-18,.70],[-13,.61],[-9,.55],[-5,.34],[.2,.28],[4.2,.34],[7.75,.54],[12.7,.57],[18.2,.72],[23,.69],[23,-3],[-23,-3]],a[2]);
  pg(g,[[-19,.03],[-12,.02],[-7,.05],[-2,.11],[2.9,.14],[6.4,.13],[11.1,.27],[16,.33],[19,.38],[19,-3],[-19,-3]],a[3]);
  if(j>=2&&j<=3){
   for(let i=0;i<19;i++){const x=-13+seed(i,100)*26,y=3.8+seed(i,56)*5.2,s=.013+seed(i,81)*.043;
    pg(g,[[x-s,y],[x,y+s*.73],[x+s,y],[x,y-s*.73]],i%4===1?'#d0c2a3':'#a4ac95',.72);
   }
  }
  if(j===2||j===3)pg(g,[[-23,2.75],[-11,2.9],[-4,3.2],[4,3.3],[11,3.35],[23,3.4],[23,-4],[-23,-4]],j===2?'#4e5d5c':'#485e5c',j===2?.31:.21);
  if(d>0){
   for(let i=0;i<86;i++){const x=-14+seed(i,28)*28,y=-.65+seed(i,5)*1.65,z=.025+seed(i,44)*.12;
    pg(g,[[x-z,y],[x-z*.35,y+z*.61],[x+z*.58,y+z*.38],[x+z*.94,y-z*.065],[x+z*.22,y-z*.16]],i%3===2?a[4]:a[2],.69);
   }
   for(let i=0;i<7;i++){const y=.06*i;ln(g,[[-7.48,-.32-y],[-6.32,-.26-y],[-5.18,-.22-y],[-4.21,-.25-y],[-3.18,-.28-y]],a[i%2===0?4:2],.022,.56);}
  }
  if(d>1){
   for(let i=0;i<122;i++){const x=-5.5+seed(i,84)*11,y=-.37+seed(i,88)*.95,s=.012+seed(i,90)*.041;
     ln(g,[[x-s,y],[x,y+.5*s],[x+s,y+.36*s]],a[i%2===0?4:2],.01+s*.12,.79);
   }
   for(let i=0;i<22;i++){const x=-5.12+seed(i,52)*9.6,y=.06+seed(i,91)*.52,s=.038+seed(i,99)*.13;
     ln(g,[[x-.013,y],[x-.02,y+s*.51],[x+.028,y+s]],i%3?'#7f8468':'#a5a282',.013+s*.08,.71);
   }
  }
  if(j<=1){
   const x=-5.38+(j===1?-.2:0);pg(g,[[x-2.92,.57],[x-2.10,1.28],[x-1.19,2.27],[x-.63,2.21],[x+.41,1.47],[x+1.53,.77],[x+1.59,.54]],'#967d62',.84);
   pg(g,[[x-2.73,.62],[x-2.08,1.32],[x-1.17,2.25],[x-.84,1.89],[x-1.07,.60]],'#bdab86');pg(g,[[x-1.13,2.25],[x-.65,2.21],[x+.49,1.50],[x+1.52,.79],[x+.88,.59],[x+.26,.65],[x-.01,1.24]],'#aa9273');
   if(d>0)for(let k=0;k<6;k++){const z=k*.128;ln(g,[[x-2.05+z,.87],[x-1.43+z,1.63],[x-1.08+z,2.16]],'#d3bba0',.028,.38);}
  }
  for(const [x,y,h,k] of [[-8.4,.40,2.03,21],[6.2,.49,2.22,19],[11.26,.72,1.8,14]]){
   if(j>1&&x===-8.4)continue;
   A.draw(g,'plant/shrub',x,y,{h:h*.75,w:h,color:j<2?'#778465':'#889180',seed:k});
  }
  return f;
 }
 function boulder(g,v,d){
  const raised=v>=18,origin=[-.36,.23];
  g.push().translate(...origin).rotate(raised?1.27:0);
  A.draw(g,'rock/fieldstone',0,0,{w:.75,h:raised?.32:.23,seed:192});
  if(d===2){
   ln(g,[[.14,.12],[.24,.20],[.33,.18],[.48,.21],[.64,.17]],'#695d4c',.017,.67);
   ln(g,[[.25,.25],[.35,.29],[.44,.27],[.52,.29]],'#cbb28a',.022,.84);
  }g.pop();
  if(v===18&&d>=1){
   ln(g,[[-.48,.91],[-.48,.81],[-.52,.74],[-.53,.65],[-.58,.56]],'#ac9062',.053,.71);
   ln(g,[[-.52,.75],[-.55,.68],[-.55,.60]],'#c1a474',.021,.84);
  }
 }
 function stair(g,d){
  const ps=[[-1.11,1.13],[-.64,1.62],[-.16,2.11],[.33,2.63],[.93,3.13],[1.39,3.69],[1.95,4.19],[2.52,4.70],[3.10,5.25],[3.70,5.68],[4.05,5.90]];
  pg(g,[[-1.12,1.15],[-.57,1.64],[.34,2.56],[1.34,3.62],[2.39,4.51],[3.40,5.51],[4.04,5.9],[4.33,5.79],[3.69,5.25],[2.65,4.21],[1.57,3.32],[.55,2.17],[-.36,1.35],[-.95,.95]],'#aeb5a0',.72);
  ln(g,ps,'#ded0a1',.139,.83);
  for(let i=0;i<ps.length-1;i++){const [x,y]=ps[i];ln(g,[[x-.18,y-.055],[x+.34,y-.11],[x+.67,y+.01]],i%2?'#cec19b':'#c4c7a7',.072,.9);}
  if(d>0){
   for(const [x,y,face] of [[.32,2.92,1],[2.19,4.61,-1]]){
    g.push().translate(x,y).scale(face,1);
    pg(g,[[-.07,-.10],[.08,-.10],[.12,.23],[.055,.39],[-.067,.37],[-.14,.20]],'#d1c9a5',.82);
    pg(g,[[-.1,.44],[.01,.51],[.104,.45],[.107,.33],[.022,.29],[-.079,.32]],'#d8cfb2',.82);
    g.pop();
   }
  }
  if(d>1)for(let k=0;k<19;k++){const j=seed(k,5)*ps.length-1.001,[x,y]=ps[Math.max(0,Math.floor(j))],v=k*.013;
    ln(g,[[x+.03+v,y-.11],[x+.22+v,y-.07]],k%3?'#d6c59b':'#ede0b5',.023,.70);
  }
 }
 function actors(g,j,v,d,t){
  const floor=.24;
  if(j===0){
    const old={...A.costume('person/elder'),hair:'#928579',garment:'#b6a27f',cape:'#8c8672',belt:'#826344',beardColor:'#9c8d7d'};
    fig(g,'person/elder',-1.33,floor,{H:1.69,costume:old,pose:'sit',seed:40});
    pg(g,[[-1.80,.25],[-1.25,.24],[-1.11,.47],[-1.52,.63],[-1.82,.53]],'#8b795e');
    fig(g,'person/jacob',v===5?1.75:.99,floor,{H:1.72,facing:v===5?1:-1,pose:v===5?'walk':'stand',ph:.18+v*.1+t*.2});
  }else if(j===1){
    fig(g,'person/esau',-.50,floor,{H:1.75,facing:1,pose:v<9?'stand':'kneel',seed:27});
    if(v===9){
      fig(g,'person/ishmael',1.04,floor,{H:1.70,facing:-1,pose:'stand',seed:81});
      fig(g,'person/woman',2.37,floor,{H:1.60,facing:-1,pose:'stand',seed:14});
    }
  }else{
    const lying=(v===11||j===3);
    boulder(g,v,d);
    fig(g,'person/jacob',v===10?-3.23:lying?.82:-1.65,lying?floor+.10:floor,{H:1.72,facing:(v>=18&&d<2)?1:-1,pose:v===10?'walk':lying?'sleep':v===18?'kneel':'stand',ph:.77+t*.64});
    if(j===3){A.draw(g,'fx/dream',.17,.30,{alpha:.15,opts:{width:12,height:5,reducedMotion:true}});stair(g,d);}
    if(v===18&&d>=1){g.push().translate(-1.00,.25).scale(.54,.54);A.draw(g,'prop/jar',0,0,{seed:7});g.pop();}
  }
 }
 function art(g,v,d,t,less){
  const j=beat(v),b=B[j];terrain(g,b,j,d);actors(g,j,v,d,t);
  if(j===2||j===3){ln(g,[[-9.8,-.86],[-6.23,-.80],[-3.51,-.46],[-1.78,-.23],[.14,-.17],[2.51,-.10],[4.37,.04],[7.79,.31]],'#b9af8c',.076,.26);}
  // Non-applicable references do not create a visual artifact or imply a presence.
  if(BS.studyVerseCues)BS.studyVerseCues.draw(g,{book:'GEN',ch:28,verse:v},{enabled:false,reducedMotion:less});
 }
 (globalThis.OneBibleChapterArt||={})['GEN.28']={beats:B,camera:co,paint:art,chooseZoom:v=>v===12||v===18?1:0};})();