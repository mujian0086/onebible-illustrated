/* First-party, reusable illustration toolkit. Story decisions live in per-chapter data. */
(function(){
'use strict';
const U=BS.util,A=BS.assets,p=(g,x,c,a=1)=>g.poly(x,{fill:c,alpha:a,flat:true}),q=(g,x,c,a=1)=>g.curve(x,{fill:c,alpha:a,flat:true},true),l=(g,x,c,w=.033,a=1)=>g.polyline(x,{stroke:c,lw:w,alpha:a,flat:true});
const palettes={
 field:['#d4d2a7','#e7d7aa','#adb38a','#bfb27e','#aa9870','#d7bf91','#d5bf88','#858b58','#718062'],
 yard:['#ded0aa','#e7d3a8','#b5b68b','#bdb082','#a99372','#d3b68d','#dcb98a','#8b8a62','#746c54'],
 noon:['#ded9ae','#ecddbd','#aeb38b','#b1a67c','#9d906c','#d6bd98','#e1c69b','#8d8f6b','#6d775d'],
 dusk:['#8e9b92','#b6a890','#9b9b82','#9f9777','#86795f','#af9a7c','#c4ad87','#7c8468','#69735c'],
 dream:['#718585','#aaa998','#a4a698','#858e7d','#7f806c','#bdb799','#c7bc98','#819583','#606f65'],
 river:['#c9cdac','#eadbb3','#9ea884','#a7a778','#988e68','#ccb68d','#d7c39d','#7d8b65','#64898a'],
 ridge:['#ded3ae','#ead9b0','#a8ae8f','#b1ad85','#a19272','#d6b98b','#d9c094','#868960','#737e62'],
 sunrise:['#d0baa0','#ead3aa','#b8b797','#b8ac85','#a48f70','#d5b789','#e4c79d','#8c906b','#6e7d60'],
 primary:['#d2c39e','#e4d0a8','#b1b38c','#b3a77f','#9f8f70','#d3b387','#dfc197','#868a68','#747f66']
};
const oval=(g,x,y,rx,ry,c,alpha=1)=>p(g,Array.from({length:26},(_,i)=>{const a=i*Math.PI/13;return[x+rx*Math.cos(a),y+ry*Math.sin(a)];}),c,alpha);
function landscape(g,key,region,d){
 const c=palettes[key], r=(i,s)=>U.hash(i,s);
 p(g,[[-50,-25],[50,-25],[50,25],[-50,25]],c[0]);
 for(let i=0;i<6;i++){const y=2.6+i*.43, a=.55-.076*i;p(g,[[-50,y],[50,y],[50,y+.42],[-50,y+.42]],c[1],a);}
 if(key==='dream')for(let i=0;i<19;i++){const x=-13+r(i,64)*26,y=3.0+r(i,65)*11,z=.014+r(i,66)*.047;p(g,[[x-z,y],[x,y+z],[x+z,y],[x,y-z]],'#e9dcc2',.5);}
 else for(const [x,y,w] of [[-7,3.25,2.4],[.5,3.98,3.7],[6.5,3.26,2.4]]){
  q(g,[[x-w,y],[x-w*.63,y+.074],[x-w*.19,y+.13],[x+w*.13,y+.06],[x+w*.49,y+.08],[x+w,y-.017],[x+w*.06,y-.054],[x-w*.7,y-.091]],c[1],.53);
 }
 if(region==='haran'){
  g.push().translate(0,-1.00).scale(1.80,1.25);A.draw(g,'place/haran',0,0,{opts:{detail:d}});g.pop();
 }else if(region==='padan'){
  g.push().translate(0,-1.00).scale(2.0,1.26);A.draw(g,'place/padan-aram',0,0,{opts:{detail:d}});g.pop();
 }else{
  for(let j=0;j<3;j++){
   const a=j*.50,qz=-.075*j;
   q(g,[[-24,1.28+qz],[-16,1.32+a],[-11,2.04+a],[ -8,1.9+.1*j],[-3,1.32+a*.4],[0,1.18+a*.25],[2.8,1.57+a],[5.8,2.21+a*.85],[7.91,2.13+a*.8],[11,1.88+a],[14,1.37+a*.35],[23,1.08],[23,-3],[-24,-3]],j===0?c[2]:c[3],j===0?.78:.56);
  }
 }
 q(g,[[-45,.54],[-14,.61],[-8,.48],[-2,.55],[3,.51],[8,.72],[14,.75],[45,.67],[45,-10],[-45,-10]],c[3]);
 if(region==='river'){
  // A curved ribbon intersects the foreground road on screen; it is not a measured river nor ford.
  const west=[[-12,-5],[-6,-2.40],[-3.29,-1.60],[-1.78,-.64],[-1.02,-.12],[-.46,.47],[.08,.81],[.79,1.06],[1.65,1.24],[2.3,1.31],[5.6,1.39]];
  const east=[[ -6,-5],[-1.8,-2.65],[.05,-1.60],[1.08,-.64],[1.46,-.12],[1.89,.48],[2.33,.82],[2.93,1.05],[3.39,1.24],[3.76,1.31],[5.6,1.39]];
  q(g,west.concat([...east].reverse()),'#69827a',.91);
  q(g,west.slice(1,-1).map(([x,y],j)=>[x*.78+east[j+1][0]*.22,y]).concat([...east.slice(1,-1)].reverse().map(([x,y],j)=>[x*.86+west[west.length-j-2][0]*.14,y])),'#839b8d',.78);
  for(let i=0;i<7;i++){
   const yy=-2.37+i*.46, xx=yy<-.6?yy*1.6:.78+yy*.94, ww=.43+i*.11;
   l(g,[[xx-ww,yy],[xx-.20,yy+.018],[xx+.17,yy+.011],[xx+ww,yy+.014]],i%2?'#b3c3a7':'#8da388',.029,.64);
   if(d&&i<5)l(g,[[xx-.69*ww,yy+.085],[xx+.21*ww,yy+.077]],'#a7b7a0',.019,.63);
  }
 }else q(g,[[-29,-1.65],[-17,-1.33],[-9,-.44],[-4,-.35],[2,-.29],[7.8,.09],[19,.23],[27,.24],[27,-6],[-29,-6]],c[4]);
 if(region!=='river')q(g,[[-21,-.14],[-10,.12],[-4,.169],[2,.18],[8.3,.27],[18,.42],[29,.47],[29,.31],[17,.27],[8,.11],[1.9,-.18],[-3,-.19],[-12,-.30],[-21,-.36]],c[5],.81);
 if(d>0)for(let i=0;i<92;i++){
  const x=-12+r(i,23)*24,y=-.96+r(i,13)*1.94,a=.018+r(i,56)*.102;
  p(g,[[x-a,y],[x-a*.54,y+a*.28],[x+a*.17,y+a*.47],[x+a,y-.012],[x+.008,y-a*.20]],i%4===0?c[6]:i%3===0?c[7]:c[4],.59);
 }
 if(d>1)for(let i=0;i<112;i++){
  const x=-9+r(i,93)*18,y=-.52+r(i,117)*1.18,a=.012+r(i,88)*.058;
  l(g,[[x-a,y],[x,y+a*.61],[x+a,y+.01]],i%2?c[5]:c[6],.012,.73);
 }
 return c;
}
function clothTent(g,x,y,w,s,d,tone){
 const a=tone||'#9c7861',b=U.shade(a,-.22),c=U.shade(a,.18);
 g.push().translate(x,y).scale(w,1);
 oval(g,0,.04,1.72,.18,'#6e644f',.22);
 p(g,[[-1.75,.12],[-1.38,1.36],[-.55,2.02],[.24,2.22],[1.25,1.69],[1.70,.15]],a);
 p(g,[[-.45,.12],[-.40,1.36],[.22,2.16],[.72,1.60],[.99,.08]],b);
 p(g,[[-.24,.08],[-.22,1.31],[.19,1.88],[.49,1.51],[.61,.08]],'#5e5146');
 p(g,[[-1.37,1.30],[-.59,1.99],[.20,2.17],[-.24,1.52],[-.76,1.10],[-1.42,.68]],c,.68);
 l(g,[[-1.62,.11],[-1.21,1.40],[-2.06,.18]],'#78654d',.046,.92);
 l(g,[[1.24,1.68],[1.68,.12],[2.0,.11]],'#6c5947',.049,.96);
 if(d>=1)for(let i=0;i<13;i++){
  const u=i*.061,x=-1.38+u*.59,y=1.41+u*.76;
  l(g,[[x,.24+u*.022],[x+.052,y*.43],[x+.12,y]],i%3===1?c:b,.014,.73);
 }
 if(d===2)for(let i=0;i<26;i++){const x=-1.61+i*.124;l(g,[[x,.14],[x+.025,.178],[x+.071,.143]],c,.014,.67);}
 g.pop();
}
function person(g,op,d){
 const who=op[0],x=op[1],y=op[2],dir=op[3]||1,pose=op[4]||'stand',h=op[5]||1.67;
 const o={asset:who,pose,facing:dir,H:h,still:true,seed:Math.round((x+12)*39),ph:op[6]||.72,costume:A.costume(who)};
 if(d>0&&['person/jacob','person/rachel'].includes(who))o.chapterFace={gaze:.31,drop:-.16,mood:'work'};
 return BS.figure(g,x,y,o);
}
function flock(g,groups,d){
 for(const spec of groups){
  let [x,y,k,mine]=spec;
  for(let i=0;i<k;i++){
   const j=(i+1)%4,gx=x+(i*.53)+.22*U.hash(i,18+Math.abs(x*7)),gy=y+.205*(i%3)*.36,h=.52+.047*(i%4),goat=j===0||j===3;
   const coat=mine?(j===2?'#665d4f':j===1?'#c2ae8e':'#a7866a'):(j===0?'#9e8c70':'#d7c5a0');
   A.draw(g,goat?'animal/goat':'animal/sheep',gx,gy,{seed:Math.floor(x*3)+i+119,ph:i*.4,facing:x>=0?-1:1,opts:{h,graze:j===0||j===2,color:coat}});
   // Only a localized mark indicating the text contrast: small wool shape along the upper body.
   if(mine&&j!==2){
    const signed=x>=0?-1:1,cx=gx-signed*.144,cy=gy+h*.61;
    if(j===0||j===1)for(let s=0;s<2+(j===1);s++){
     const xx=cx+(s-.7)*h*.097, yy=cy-(s%2)*h*.10;
     oval(g,xx,yy,h*(s===1?.049:.041),h*.041,j===1?'#7d604d':'#dbc6a0',.92);
    }
    if(j===3)l(g,[[cx-h*.075,cy-h*.11],[cx-h*.052,cy],[cx-h*.072,cy+h*.089]],'#d0bb96',h*.063,.9);
   }
  }
 }
}
function bowl(g,x,y,s,c='#a28366'){oval(g,x,y-.021,s*.82,s*.13,'#746756',.28);oval(g,x,y,s*.78,s*.20,c);oval(g,x,y+s*.096,s*.72,s*.163,'#c6aa7e');oval(g,x,y+s*.126,s*.57,s*.086,'#917560');}
function crock(g,x,y,h,turn=0){g.push().translate(x,y).rotate(turn);A.draw(g,'prop/jar',0,0,{h});g.pop();}
function masonry(g,x,y,w,h,s,d){
 g.push().translate(x,y);
 p(g,[[-w*.53,-.045],[-w*.52,h*.40],[-w*.31,h*.90],[w*.025,h],[w*.34,h*.75],[w*.51,h*.33],[w*.50,-.066],[.03,-.115]],'#92826b');
 p(g,[[-w*.43,h*.06],[-w*.42,h*.37],[-w*.287,h*.83],[w*.02,h*.94],[w*.12,h*.65],[-w*.08,h*.36],[-w*.25,h*.12]],'#c5b493',.87);
 p(g,[[w*.03,h*.97],[w*.33,h*.75],[w*.51,h*.34],[w*.50,-.05],[w*.17,h*.12],[w*.12,h*.60]],'#746b58',.53);
 if(d>0){
  l(g,[[-w*.33,h*.338],[-w*.16,h*.41],[-w*.012,h*.34],[w*.27,h*.4]],'#786b55',.025,.79);
  if(d===2)for(let i=0;i<9;i++){const xx=w*(U.hash(i,s)-.5)*.63,yy=h*(.19+U.hash(i,s+2)*.57);l(g,[[xx,yy],[xx+w*.045,yy+h*.015],[xx+w*.076,yy]],'#dfceb0',.013,.68);}
 }
 g.pop();
}
function trough(g,x,y,d,rods){
 g.push().translate(x,y);
 oval(g,.1,-.06,1.58,.155,'#73634f',.32);
 p(g,[[-1.50,0],[-1.48,.27],[-1.25,.44],[1.23,.47],[1.48,.32],[1.43,.04]],'#9b886e');
 p(g,[[-1.48,.27],[-1.24,.43],[1.23,.47],[1.48,.32],[1.28,.199],[-1.31,.19]],'#c5b193');
 q(g,[[-1.26,.28],[-.73,.33],[.67,.37],[1.21,.36],[1.28,.30],[.80,.24],[-.94,.21]],'#719891');
 if(d>0){l(g,[[-1.00,.256],[-.01,.273],[.71,.315]],'#bad0bb',.022,.8);l(g,[[-1.29,.034],[-.55,.063],[.45,.047],[1.2,.081]],'#716853',.039,.58);}
 if(rods)for(let i=0;i<4;i++){
  const x=-.93+i*.49,f=(i%2===0?-1:1),pts=[[x,.27],[x+.07*f,.58],[x+.11*f,.92],[x+.19*f,1.23-i*.08]];
  l(g,pts,'#74583c',.065,.98);
  if(d>0)for(let j=0;j<3;j++){
   const yy=.36+j*.253,xx=x+f*(yy-.24)*.147;
   l(g,[[xx,yy],[xx+.02*f,yy+.09]],'#e1c59a',.045,.97);
  }
 }
 g.pop();
}
function wheat(g,x0,level,d){
 for(let i=0;i<(d>0?52:20);i++){
  const x=x0+U.hash(i,83)*9,y=.23+U.hash(i,92)*.71,z=(.26+U.hash(i,87)*.70)*level;
  l(g,[[x,y],[x-.028,y+z*.41],[x+.031,y+z]],'#918153',.022,.82);
  oval(g,x+.032,y+z,.037,.086,i%3===0?'#dfc083':'#c0a96f',.92);
  if(d===2)l(g,[[x-.003,y+z-.068],[x+.035,y+z+.06]],'#e9c989',.013,.66);
 }
}
function mandrake(g,x,y,d){
 if(d===0)return;
 for(let k=0;k<6;k++){
  const a=k*.88,b=.095+U.hash(k,59)*.19;
  q(g,[[x,y],[x+b*.69*Math.cos(a-.49),y+b*.72*Math.sin(a-.35)],[x+b*Math.cos(a),y+b*Math.sin(a)],[x+b*.56*Math.cos(a+.48),y+b*.79*Math.sin(a+.4)]],k%3===0?'#72805a':'#869469',.96);
 }
 oval(g,x-.042,y+.023,.043,.044,'#c5a266',.98);
 if(d===2)oval(g,x+.062,y-.039,.037,.046,'#d4b77d',.98);
}
function wrap(g,x,y,col,d){
 oval(g,x,y,.61,.129,'#77664f',.26);
 q(g,[[x-.47,y+.10],[x-.37,y+.31],[x+.13,y+.34],[x+.50,y+.25],[x+.52,y+.11],[x+.33,y+.03],[x-.33,y+.05]],col,.97);
 if(d>0)for(let i=0;i<6;i++){const a=x-.32+i*.12;l(g,[[a,y+.07],[a-.078,y+.259]],'#dfc8a4',.023,.70);}
}
function camel(g,x,y,h,dir,i,d){
 A.draw(g,'animal/camel',x,y,{seed:i,facing:dir,opts:{h:h/1.65,graze:false}});
 // The pack hangs in the middle of the visible camel's side; only size cue, not a historical assemblage.
 const z=h*.36;
 p(g,[[x-z,y+h*.63],[x+z*.36,y+h*.70],[x+z*.48,y+h*.48],[x-z*.84,y+h*.47]],i%2?'#9e775e':'#a48d64',.90);
 if(d>0)l(g,[[x-z*.93,y+h*.55],[x+z*.38,y+h*.601]],'#d8bd89',.035,.78);
}

const recipes={landscape,clothTent,person,flock,bowl,crock,masonry,trough,wheat,mandrake,wrap,camel,oval,p,q,l};
function register(ch, cfg){
 const art=(globalThis.OneBibleChapterArt||={});
 if(art[ch])throw Error('duplicate illustration chapter '+ch);
 const data=globalThis.OneBibleChapters[ch];if(!data)throw Error('missing text for '+ch);
 let prev=0;
 for(const row of cfg.beats){
  if(row.a!==prev+1||!(row.b>=row.a)||row.camera.length!==3||row.people&&!Array.isArray(row.people))throw Error('gap or invalid storyboard '+ch);
  prev=row.b;
 }
 if(prev!==data.verses.length)throw Error('storyboard does not cover '+ch);
 const beat=v=>cfg.beats.find(row=>v>=row.a&&v<=row.b);
 art[ch]={
  beats:cfg.beats,
  camera(v,z,width){const b=beat(v),c=b.camera[z].slice();const cue=cfg.captions?.[v];if(cue?.x&&z>0)c[0]+=cue.x;if(width<=470)c[2]*=b.phone||.86;return c;},
  paint(g,v,d){const b=beat(v),c=landscape(g,cfg.captions?.[v]?.palette||b.palette,b.ground,d);cfg.paint(recipes,g,v,d,c,b);},
  caption:v=>cfg.captions?.[v]||{},chooseZoom:v=>cfg.close?.includes(v)?1:0,
  markers(v){const b=beat(v);return{groove:b.profile,precision:b.precision||'editorial',place:b.ground,...(cfg.captions?.[v]?.tags||{})};}
 };
}
BS.chapterRecipe=Object.freeze({register,recipes});
})();
