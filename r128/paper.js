/* Composition and verse links for the continuous OneBible reader. No animation loop. */
(()=>{
'use strict';
const A=BS.assets, K=BS.chapterRecipe.recipes;
const palettes={
 morning:['#a5bab1','#f4dfaf','#b9baa1','#939f81','#b8ad7f','#d9bc85','#b69667','#698073','#496757'],
 golden:['#dfb78a','#ffdfa0','#c69e72','#ad825c','#c69d6c','#e0bc7d','#c38955','#577468','#476755'],
 green:['#9eb9b8','#ecdfb1','#a5b29b','#7d9b83','#9ba875','#d7c28c','#9c9c69','#638d84','#355949'],
 dusk:['#9b9ca0','#f1bd91','#b99582','#976e63','#a38665','#d9ab76','#a07254','#57766f','#4b5b56'],
 night:['#203947','#68818b','#64807e','#3e6061','#667366','#a59577','#646854','#517481','#253f42'],
 sand:['#d3c3a8','#ffe8bd','#d2ae88','#b69471','#c49c6c','#ebcb8e','#c29766','#8b856b','#68644b'],
 water:['#96b8b6','#fae7b9','#8aa8a0','#658883','#90aa90','#e4d295','#c4ab77','#558e90','#335f67'],
 storm:['#485765','#b4b9aa','#708482','#425e5f','#688681','#a5997f','#816858','#4a7577','#284650']
};
const random=(seed)=>()=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296;};
function setting(g,p,d,seed){
 const base=p.bg.replace(/^~/,''),name=base.replace('place/','');
 const sky=p.bg[0]==='~'||/^(night|nightsea|moon|dark|deep|cell)$/.test(name)?'night':
 /^(rain|storm|winter)$/.test(name)?'storm':/^(field|garden|valley|olive|grove|spring|meadow|vineyard|goshen|eden)$/.test(name)?'green':
 /^(desert|drought|waste|sand|wilderness|sinai|camp)$/.test(name)?'sand':
 /^(dusk|evening|sunset|cave|flame)$/.test(name)?'dusk':
 /^(shore|water|river|banks|ocean|blue|reef|sea-of-galilee|jordan|egypt-nile)$/.test(name)?'water':
 /^(light|sunrise|dawn|joy|lightwell|altar)$/.test(name)?'golden':'morning';
 const c=name==='redriver'?[...palettes.water.slice(0,7),'#9c4a39','#662f2a']:palettes[sky],r=random(seed),poly=(pts,col,a)=>K.p(g,pts,col,a),line=(pts,col,w,a)=>K.l(g,pts,col,w,a),el=(...args)=>K.oval(g,...args);
 const rect=(x,y,w,h,col,a)=>poly([[x,y],[x+w,y],[x+w,y+h],[x,y+h]],col,a);
 const skyFill=g.ctx.createLinearGradient(0,0,0,g.H*.76);
 skyFill.addColorStop(0,c[0]);skyFill.addColorStop(1,c[1]);g.ctx.fillStyle=skyFill;g.ctx.fillRect(0,0,g.W,g.H);
 const close=/^(table|parchment|lightwell|stone|script)$/.test(name),inside=/^(lintel|tentroom|interior|hall|threshold|storehouse|cell|court|shelter|gatehouse)$/.test(name);
 if(['unformed','division','vault','lights','firstland'].includes(name)){
  const deep=name==='unformed'||name==='division'||name==='lights',bright=name==='division'||name==='lights';
  rect(-8,-4,16,11,deep?'#18384a':name==='vault'?'#87adae':'#b7c3a9');
  if(bright){
   for(let i=0;i<10;i++){
    const z=i*.44;poly([[-8,5],[2.65-z,5],[-.38-z*.61,-1.1],[-8,-1.71]],i<2?'#de9f69':'#f4e5a8',i===0?.75:.22);
   }
   if(name==='lights'){
    el(-2.32,1.46,1.11,1.11,'#fff0b2',.34);el(-2.32,1.46,.93,.93,'#fff3bf');
    el(2.58,1.47,.57,.57,'#f9e5b3');el(2.8,1.65,.57,.57,'#18384a');
    for(let i=0;i<65;i++){let x=r()*5.35+.3,y=r()*3.13+.52,w=.012+.046*r();if((x-2.6)**2+(y-1.47)**2<.65)continue;poly([[x-w,y],[x,y+w*1.4],[x+w,y],[x,y-w*1.4]],'#fff3c4',.8);}
   }
  }
  for(let j=0;j<6;j++){
   const q=[];for(let i=0;i<=24;i++)q.push([i*.59-7,.45-j*.32+Math.sin(i*.68+j*.76)*.23+r()*.12]);
   K.q(g,q.concat([[8,-4],[-8,-4]]),['#618c93','#457b85','#396e7e','#326270','#275164','#163f52'][j]);
   for(let t=0;t<4;t++){const x=r()*12-6;line([[x,.37-j*.32],[x+.29,.4-j*.32],[x+.48,.39-j*.32]],'#dbe2bf',.028,.58);}
   if(name==='vault')K.q(g,q.map(([x,y])=>[x,2.57-y*.61]).concat([[8,5],[-8,5]]),j%2?'#56858f':'#729e9e');
  }
  if(name==='unformed')for(let i=0;i<4;i++){let yy=1.14+i*.47;K.q(g,[[-9,yy+.35],[-3,yy+.26],[-.5,yy-.08],[2.5,yy+.35],[9,yy-.32],[6,yy+.35],[-5,yy+.54]],'#527385',.3);}
  if(name==='firstland'){
   poly([[-7,-2.5],[-5,-.76],[-2.9,-.46],[-1.61,.06],[1.4,.24],[6.6,.32],[7,-3]],'#c6a777');
   poly([[-3.3,-.43],[-1.43,-.02],[1.24,.29],[6,.41],[6,-1.68],[.32,-.5]],'#8b9b66');
  }
  return;
 }
 if(close){
  const dark=name==='lightwell'||name==='stone';
  const wall=dark?'#405e5d':name==='table'?'#915d44':'#bc995d';
  rect(-9,-4,18,10,wall);poly([[-6,4.7],[-3.6,-.38],[2.82,-.3],[4.7,4.8]],'#f5cf88',.15);
  for(let i=0;i<5;i++)rect(-6.5+i*2.71,-.4,.04,5,'#452c25',.13);
  rect(-9,-3,18,2.83,dark?'#b48a5d':'#dbb879');
  poly([[-7,-.17],[7,-.17],[7,-.6],[-7,-.49]],'#f8d493',.57);
  line([[-6,-.84],[6,-.96]],'#80513f',.046,.55);
  line([[-6,-.93],[6,-1.06]],'#f0cf90',.028,.88);
  for(let j=0;j<55;j++){const x=-6+r()*12,y=-1.97+r()*.73;line([[x,y],[x+.45*r(),y+.02]],'#6f5344',.015,.22);}
  return;
 }
 const sx=r()>.5?-3.53:3.53,sy=2.15+.46*r();
 if(sky==='night'){
  for(let i=0;i<72;i++){let x=-6+12*r(),y=.91+3.3*r(),w=.009+.027*r();poly([[x-w,y],[x,y+w*1.45],[x+w,y],[x,y-w*1.45]],'#fff3bc',.84);}
  if(name!=='dark'&&name!=='deep'){el(sx,sy,.33,.33,'#e7dcac');el(sx+.136,sy+.076,.306,.307,'#385360');}
 }else if(sky!=='storm'&&name!=='clouds'){
  el(sx,sy,.86,.86,'#ffe6b1',.23);el(sx,sy,.61,.61,'#fdf0bd',.39);el(sx,sy,.43,.43,'#fff2c3',.96);
  for(let i=0;i<6;i++){let x=r()*13-6.5,y=1.68+1.5*r(),w=r()*1.4+.75;
   poly([[x-w,y],[x-w*.45,y+.087],[x-.08,y+.064],[x+.2,y+.17],[x+.62*w,y+.052],[x+w,y-.012],[x-.32,y-.057]],'#ffefcb',.49);}
 }
 if(base.startsWith('place/')){
  g.push().translate(0,.04).scale(.87,.76);
  A.draw(g,base,0,0,{opts:{detail:1+d*.5},seed:seed%97});g.pop();
  if(sky==='night')rect(-8,-1,16,7,'#182f49',.41);
 }else{
  for(let i=0;i<3;i++){
   const yy=1.08-i*.4,amp=name==='mountain'?2.22:name==='hills'?1.31:.88;
   let last=[-7,-1];const edge=[last];
   for(let j=0;j<=14;j++){let x=j-7,y=yy+r()*(amp/(1+.47*i));edge.push([x,y]);}
   edge.push([7,-1]);
   poly(edge,c[2+i]);
   if(i<2)for(let j=2;j<14;j+=3){const pt=edge[j];poly([pt,edge[j+1],[pt[0]-.66,pt[1]-.82]],'#f2d59f',.24);}
  }
 }
 const sea=/^(redriver|ocean|nightsea|shore|banks|water|blue|river|reef|spring|deep|storm)$/.test(name);
 if(sea){
  rect(-8,-2.9,16,3.65,c[7]);
  for(let i=0;i<32;i++){
   const x=-6+12*r(),y=-1.52+r()*2.21,w=.24+r()*1.16;
   poly([[x,y],[x+w*.36,y+.032],[x+w,y+.008],[x+w*.45,y-.019]],'#f4e8bd',.56);
  }
  if(!/^(ocean|nightsea|water|blue|deep|storm)$/.test(name)){
   poly([[-7,-1.36],[-2.64,-.83],[.17,-.208],[2.83,.189],[7,.34],[7,-3],[-7,-3]],c[5]);
   poly([[-7,-1.86],[-2.5,-.91],[.4,-.44],[3.28,.01],[7,.24],[7,-3],[-7,-3]],c[6]);
  }
 }else{
  poly([[-8,.25],[-4,.33],[-2,.24],[1,.26],[3,.37],[7,.28],[7,-4],[-8,-4]],c[5]);
  poly([[-7,-1.09],[-2,-.81],[.4,-.99],[3,-.69],[7,-.81],[7,-3],[-7,-3]],c[6]);
  if(/^(roads|valley|drought|camp|desert|wilderness|meadow|hills|field|village)$/.test(name)){
   poly([[-5.39,-2],[-2,-.82],[2.44,.18],[2.76,.2],[.51,-.65],[.16,-1.91]],'#ffdf9f',.64);
   for(let i=0;i<34;i++){const x=r()*12-6,y=r()*1.31-1.28;
    if(name==='field'||name==='meadow')line([[x-.04,y+.17],[x,y],[x+.06,y+.24]],c[8],.024,.65);
    else el(x,y,.04+r()*.1,.021,c[3],.36);}
  }
 }
 if(inside){
  const tent=name==='tentroom'||name==='shelter',dim=name==='cell',hall=name==='hall'||name==='court';
  const back=dim?'#60696a':tent?'#805744':'#bb8862',shade=dim?'#394746':tent?'#503b33':'#78523c';
  const door=name==='threshold'?1.81:name==='interior'?-2.86:dim?1.46:0;
  const width=hall?2.58:tent?1.12:dim?.78:1.39;
  rect(-9,-.05,9+door-width,6,back);rect(door+width,-.05,9,6,back);
  rect(-8,2.77,16,3,shade);
  if(tent){
   for(const side of [-1,1]){
    for(let j=0;j<7;j++){
     const x=side*(width+.59*j),end=x+side*.31;
     poly([[x,-.05],[end,-.05],[end*.72,3.4],[x*.72,3.44]],'#cd925d',.25);
    }
    poly([[side*width,-.05],[side*(width+.53),.09],[side*.7,3.4],[side*.18,3.44]],shade);
   }
   for(let j=0;j<4;j++){const y=1.92+j*.11;line([[-7,y],[7,y]],'#ddad77',.035,.57);}
  }else{
   rect(-8,2.45,16,.14,dim?'#364543':'#e1b479');
   rect(-8,2.31,16,.072,dim?'#3d5359':'#577770');
   for(let i=0;i<6;i++){const y=.26+i*.34;for(let j=-5;j<=4;j++){const x=j*1.58+i%2*.78;if(x<door-width-1.39||x>door+width)rect(x,y,1.46,.026,'#533f32',.17);}}
   if(hall)for(const x of [-4.6,-2.82,2.82,4.6]){
    poly([[x-.197,.08],[x+.197,.08],[x+.154,2.29],[x-.154,2.29]],'#d4ad78');
    rect(x+.032,.08,.12,2.25,'#876046',.75);
    rect(x-.277,.07,.554,.14,'#896047');
    poly([[x-.172,2.08],[x-.41,2.42],[x+.41,2.42],[x+.184,2.08]],'#47706c');
    rect(x-.277,2.13,.55,.043,'#efc477');
   }
   if(dim)for(let x=door-width;x<door+width;x+=.23)rect(x,-.09,.09,3.1,shade);
  }
  if(name==='lintel'){
   rect(-1.67,-.03,3.34,2.85,'#654137');rect(-1.33,0,2.66,2.47,'#2b3a43');
   rect(-1.88,2.42,3.76,.32,'#aa744a');
   for(const x of [-1.5,1.5]){rect(x-.19,.08,.38,2.36,'#bc8c5d');line([[x-.018,1.16],[x+.08,1.45],[x-.052,1.96],[x+.05,2.39]],'#8b3528',.19);}
   line([[-1.45,2.54],[-.85,2.62],[.51,2.54],[1.53,2.59]],'#8c3327',.16);
  }
  if(name==='storehouse'){
   for(const x of [-4.03,-2.22,2.22,4.03]){rect(x-.72,.01,1.48,1.65,'#92563d');rect(x-.24,0,.54,1.07,'#493a32');poly([[x-.8,1.63],[x-.39,1.99],[x+.38,1.99],[x+.8,1.63]],'#e2b879');}
  }
  poly([[door-width,0],[door+width,0],[door+width*.5,-1.89],[door-width*2.5,-1.89]],'#f7d683',.38);
 }
 if(name==='cave'){
  poly([[-7,-.18],[-6,2.46],[-2.2,3.38],[.58,2.77],[1.52,1.4],[1.36,-.08]],'#8e7360');
  poly([[-2.5,-.09],[-2.22,1.68],[-1.09,2.12],[-.13,1.67],[.38,.08]],'#423e38');
  poly([[-6,2.46],[-2.2,3.38],[-1.32,2.67],[-2,2.47],[-3.15,.72]],'#b59a78');
 }
 if(name==='field'||name==='vineyard')for(let i=0;i<20;i++){
  const x=-5.7+i*.6;line([[x*.69,.31],[x+.29,-.39],[x*1.48,-1.89]],c[3],.074,.65);
 }
 if(name==='rockspring'){
  poly([[-6.3,-.3],[-6.3,1.66],[-4.48,2.44],[-2.62,2.72],[-1.58,2.31],[-.91,1.21],[-.5,-.16]],'#846650');
  poly([[-5.8,1.71],[-4.5,2.48],[-2.62,2.72],[-3.41,1.92],[-4.91,1.68]],'#c8a179');
  poly([[-3.5,1.89],[-2.62,2.67],[-1.58,2.31],[-1.92,1.15],[-3.1,1.07]],'#a4845d');
  line([[-2.97,1.43],[-2.74,1.19],[-2.96,.76],[-2.71,.65],[-2.83,.23]],'#453a35',.1);
  K.q(g,[[-2.79,1.18],[-2.27,1.19],[-2.26,.03],[-.69,-.09],[.74,-.67],[2.91,-1.98],[-2.87,-1.99],[-2,-.98],[-1.56,-.81],[-3.6,-.16],[-2.84,.28]],'#69a6a6');
  for(let i=0;i<9;i++){const y=-.14-.136*i,x=-2.58+r()*1.26+i*.24;line([[x,y],[x+.45+r()*.44,y+.05]],'#b9ded0',.039);}
  line([[-2.81,1.15],[-2.58,1.04],[-2.54,.37],[-2.45,.06]],'#e4e4cf',.073);
 }
 if(name==='twelve'){
  for(const f of [-1,1])for(let i=0;i<6;i++){
   const x=f*(1.27+i*.65),y=.42-.065*i,h=1.23+i*.14;
   poly([[x-.16,y],[x-.12,y+h-.044],[x+.035,y+h],[x+.143,y+h-.11],[x+.161,y]],'#ac8d66');
   poly([[x-.165,y],[x-.127,y+h-.046],[x-.026,y+h-.024],[x-.042,y]],'#e2bc84');
   line([[x+.068,y+.02],[x+.1,y+h-.12]],'#89694b',.04);
  }
 }
 if(name==='tentveil'){
  const shades=['#4a526c','#794f66','#954c45','#d9c79f'];
  for(let i=0;i<23;i++){
   const x=i*.51-5.87;
   rect(x,-.14,.52,4.12,shades[i%4]);rect(x,.02,.12,3.77,'#000',.12);
   for(let j=0;j<4;j++){const y=.51+j*.74;poly([[x+.07,y],[x+.25,y+.21],[x+.42,y],[x+.25,y-.21]],'#dfbd73',.56);}
  }
  for(const y of [0,.12,2.87,3.01])rect(-7,y,14,.063,'#edd7af');
 }
 if(name==='gnats'||name==='flies'||name==='silt'){
  const flies=name==='flies',dust=name==='silt';
  for(let i=0;i<(flies?59:126);i++){
   let x=r()*11-5.5,y=flies?(.51+.85*(1+Math.sin(x*1.2))+.66*r()):-.29+r()*(.58+1.38*r());
   const d=(flies?.056:.022)*(.58+.8*r());
   if(flies){el(x-d,y+d,d,d*.63,'#e3eee7',.87);el(x+d,y+d,d,d*.63,'#e3eee7',.87);}
   el(x,y,.8*d,d,dust?'#9c7655':'#382f28',.91);
  }
 }
 if(sky==='storm')for(let i=0;i<68;i++){
  let x=r()*12-6,y=r()*5.7-1.5;line([[x,y],[x-.13,y-.35]],'#ecf2d9',.02,.31);
 }
}

function items(p){
 const preferred={person:2.05,building:4.25,animal:1.28,vehicle:3.85,prop:1.45,plant:2.75,being:2.18,fx:2.98,rock:1.6};
 const count=p.cast.length,arr=[];
 for(const [i,item]of p.cast.entries()){
  let [family,name]=item.id.split('/'),n=item.n||1;
  const defaultX=count===1?0:(i-(count-1)*.5)*Math.min(3.16,7.32/(count-1));
  const center=item.x??defaultX;
  const small=['infant','child','youth'].includes(name),human=family==='person'&&name!=='infant';
  const height=item.size||(family==='fx'?(name==='fire'?1.21:name==='cloud'?3.64:8.21):human&&small?1.38:count===1?({person:2.66,prop:2.5,plant:3.13,building:5.43,vehicle:5.65,animal:1.94}[family]||preferred[family]):preferred[family]||1.71);
  const y=item.y??(family==='fx'?(name==='heaven-light'?3.45:name==='cloud'?2.08:-.14):family==='building'?.18:family==='prop'?-.18:-.12);
  const spacing=Math.min(7.84/Math.max(1,n-1),human?height*.463:height*1.04);
  for(let j=0;j<n;j++){
   const x=center+(j-(n-1)*.5)*spacing;
   arr.push({...item,night:/^(~|night|dark|deep|moon)/.test(p.bg),x,y:y+(j%2)*.079,height:human&&n>1?height*[1,.95,1.039,.97,1.023][j%5]:height,dir:item.dir||(center>0?-1:1),family,name,human,j});
  }
 }
 return arr;
}
function paintSubject(g,o,packet,seed){
 const {id,name,x,y,height:h,dir:f,pose,j,human,family}=o;
 const def=A.get(id);
 if(!def||def.todo)throw Error('Incomplete subject '+id);
 const bound=packet.geometry[id];
 const rnd=(seed+38*j)%1201,ph=j*.55+1.29;
 if(human&&!def.draw&&!A.part(id,'body')||def.lightFigure){
  K.oval(g,x,y,.29*h,.037*h,'#362e28',.18);
  let costume=A.costume(id);
  if(id==='person/man'||id==='person/woman'||id==='person/elder')costume={...costume,garment:['#ac735b','#bf995e','#ddd0ad','#809489','#af8c70','#c4a58c'][(j+seed)%6]};
  let posture=pose||'stand';
  if(posture.split('+')[0]==='sit'){
   // Use the same leg position for all seated gestures. Ground the feet
   // and support the hip, including when the upper body is talking or praying.
   posture=BS.pose(posture,0,ph,rnd);
   posture.legF=[1.44,1.13];posture.legB=[1.37,1.49];
   if(!(packet.ref==='EXO.17'&&id==='person/moses')){
    const royal=/king|david$|david-old|solomon$|pharaoh|hezekiah|josiah|ahab|jehu|sennacherib|cyrus|ahasuerus/.test(id);
    const rect=(a,b,w,t,col)=>K.p(g,[[x+f*a*h,y+b*h],[x+f*(a+w)*h,y+b*h],[x+f*(a+w)*h,y+(b+t)*h],[x+f*a*h,y+(b+t)*h]],col);
    const z=royal?'#744133':'#8b6249';
    if(royal){rect(-.166,.193,.056,.404,z);rect(-.17,.562,.068,.045,'#e1b661');rect(-.143,.251,.027,.266,'#c58d49');}
    for(const a of [-.147,.089])rect(a,.002,.052,.216,z);
    rect(-.176,.186,.35,.056,z);rect(-.178,.224,.353,.035,royal?'#e1b661':'#cca371');
   }
  }
  BS.figure(g,x,y,{H:h,facing:f,pose:posture,asset:id,costume,ph,still:true,seed:rnd});
  return;
 }
 const max=bound?Math.max(.001,bound[2]-bound[0],bound[3]-bound[1]):1;
 const scale=h/max,offX=bound?-(bound[0]+bound[2])/2:0,offY=bound?-bound[1]:0;
 // Water, terrain, sky and symbols belong to the scene, without a prop's detached contact shadow.
 const integrated=def.noGroundShadow||/^(dove|bird|eagle|raven|locust|bee|flying-raven|flying-dove|star-clusters|suspended-land|lightning-ridge|leaf-drift|breath-sparks|early-fall|white-wake|lamp-cradle|falling-water|branch-stream|wing-shade|foam-crests|pit-edge|earthen-pit|wind-chaff|riverbed|rain-pools|red-reflection|dry-channel|seven-ripples|stream-tree|snowbank|shallows|roof|sun-course|mist-cycle|boundary-line|high-ridge|stone-cut-stream|turning-wind|eclipse|dew)$/.test(name);
 if(!/^(fx|being)$/.test(family)&&!integrated){
  const w=bound?Math.min(2.61,(bound[2]-bound[0])*scale*.55):h*.52;
  K.oval(g,x,y,w,.027+h*.021,'#372f28',.2);
 }
 if(id==='animal/bird'){
  // Small flight silhouettes need filled wings to remain legible on a narrow display.
  const f1=((rnd+17)%5)*.056+.22;
  g.push().translate(x,y).scale(f*h,h);
  K.p(g,[[-.48,f1],[-.27,f1*.74],[.01,.04],[.18,f1*.55],[.49,f1+.05],[.19,f1*.27],[.08,-.015],[-.07,-.061],[-.31,f1*.44]],'#394747');
  K.p(g,[[-.32,f1*.83],[-.16,f1*.52],[.03,.012],[-.072,.01]],'#916742');
  K.p(g,[[.06,-.015],[.22,f1*.44],[.39,f1*.9],[.27,.031]],'#294245');
  K.p(g,[[-.21,-.043],[-.04,.058],[.139,.084],[.222,.026],[.1,.027],[-.076,-.077]],'#3b4543');
  K.l(g,[[-.48,f1+.025],[-.28,f1*.817],[-.09,.144]],'#f7dead',.029,.7);
  g.pop();return;
 }
 if(id==='prop/staff'){
  K.l(g,[[x,y],[x-.048*f,y+h*.42],[x+.075*f,y+h*.93],[x+.05*f,y+h]],'#654532',.083);
  K.l(g,[[x-.028,y+.02],[x-.052*f,y+h*.49],[x+.06*f,y+h*.94]],'#e3b878',.023,.76);
  K.oval(g,x+.05*f,y+h,.068,.075,'#805332');
  return;
 }
 if(family==='fx'){
  if(name==='cloud')A.draw(g,id,x,y,{w:h,seed:rnd,alpha:.67});
  else if(name==='heaven-light'){
   for(let j=0;j<6;j++){
    const a=x+(j-2.5)*.31,b=y+.23,c=a-1.1-j*.15;
    K.p(g,[[a,b+1.1],[a+.24,b+1.09],[c+.47,.03],[c-.21,-.15]],'#ffefb8',.11+j*.023);
   }
   K.oval(g,x-1.5,.012,1.82,.18,'#ffe7a1',.23);
  }
  else if(name==='fire')A.draw(g,id,x,y,{h,seed:rnd,still:true,opts:{h}});
  else A.draw(g,id,x,y,{seed:rnd,still:true,ph,opts:{detail:2,reducedMotion:true,width:h,height:Math.min(h*.45,3.53),variant:o.night?'night':'day'}});
  return;
 }
 if(id==='plant/olive'||id==='plant/shrub'||id==='plant/cypress'||id==='prop/jar'){
  A.draw(g,id,x,y,{seed:rnd,h,opts:{detail:2,h},facing:f});return;
 }
 if(id==='prop/sack'){
  g.push().translate(x,y).scale(h,h);
  K.p(g,[[-.45,.04],[-.47,.34],[-.33,.65],[-.37,.77],[.38,.77],[.32,.64],[.46,.35],[.42,.032],[.14,-.012],[-.32,-.013]],'#bb925e');
  K.p(g,[[-.42,.028],[-.47,.36],[-.33,.65],[-.19,.64],[-.24,.43],[-.16,.17],[.31,.039]],'#d5b676');
  K.p(g,[[.25,.59],[.29,.72],[.36,.65],[.46,.35],[.42,.032],[.2,.05],[.31,.26]],'#916244');
  K.oval(g,0,.77,.392,.096,'#dfbf80');K.oval(g,0,.771,.325,.061,'#6f5538');
  K.p(g,[[-.408,.63],[-.41,.72],[-.1,.68],[.4,.71],[.39,.62],[.25,.59],[-.3,.59]],'#e3bf80');
  K.l(g,[[-.37,.583],[0,.558],[.36,.59]],'#875237',.028);
  for(let j=0;j<10;j++){const yy=.09+j*.044;K.l(g,[[-.32,yy],[-.12,yy-.014],[.15,yy+.007]],'#f0cd8c',.009,.47);}
  K.l(g,[[-.08,.566],[-.18,.504],[-.08,.457],[.02,.56],[.143,.48],[.187,.528],[0,.56],[-.077,.277]],'#845539',.019);
  g.pop();return;
 }
 if(bound&&!def.draw){
  g.push().translate(x,y).scale(f*scale,scale).translate(offX,offY);
  A.draw(g,id,0,0,{seed:rnd,opts:{detail:2}});g.pop();
 }else if(def.draw){
  let unit=family==='animal'?1:family==='fx'||family==='being'?3.08:family==='plant'?1.2:family==='building'?4.3:family==='vehicle'?3.4:1;
  if(id==='prop/sack')unit=.7;
  if(id==='animal/camel')unit=1.65;
  if(id==='animal/donkey')unit=1.1;
  if(id==='prop/jar')unit=.83;
  g.push().translate(x,y).scale(f*h/unit,h/unit);
  A.draw(g,id,0,0,{seed:rnd,ph,still:true,scale:1,facing:1,opts:{detail:2,h:unit===1.65?1:unit,graze:false,pack:name==='donkey',count:4},H:1.7});g.pop();
 }else throw Error('No drawing or geometry for '+id);
}
function grain(g,seed){
 const c=g.ctx,r=random(seed);
 c.save();
 c.fillStyle='#fff7d4';c.globalAlpha=.09;
 const n=Math.min(1850,g.W*2.1)|0;
 for(let i=0;i<n;i++)c.fillRect(r()*g.W,r()*g.H,1+r()*2,.74+r());
 c.fillStyle='#674123';c.globalAlpha=.065;
 for(let i=0;i<n;i++)c.fillRect(r()*g.W,r()*g.H,1+r()*1.4,.72+r());
 c.restore();
}
function create(packet){
 const panels=packet.panels,stage=new Map(panels.filter(p=>p.cast).map(p=>[p.a,{p,ops:items(p)}]));
 const code=[...packet.ref].reduce((s,c)=>(s*37+c.charCodeAt(0))>>>0,11);
 const art={
  camera(v,z,w){
   if(!z)return [0,.91,10.8];
   const {p,ops:actors}=stage.get(v);
   if(p.focus)return p.focus.slice();
   const target=actors.filter(x=>x.human||x.family==='prop'||x.family==='animal');
   const featured=target.length?target:actors;
   const t=featured.reduce((a,b)=>Math.abs(b.x)<Math.abs(a.x)?b:a);
   const frame=featured.filter(x=>x.height<=5.5);
   let width=w<480?6.24:6.86,cx=t.x;
   if(frame.length>=2&&frame.length<=6){
    const edge=o=>Math.min(1.68,o.height*(o.human?.29:o.family==='animal'?.65:.47));
    const left=Math.min(...frame.map(o=>o.x-edge(o))),right=Math.max(...frame.map(o=>o.x+edge(o)));
    if(right-left<=8.63){
     width=Math.max(width,right-left+.19);
     cx=Math.max(right-width*.5+.05,Math.min(left+width*.5-.05,(left+right)/2));
    }
   }
   cx=Math.max(-5.4+width/2,Math.min(5.4-width/2,cx));
   const high=actors.filter(a=>a.human&&Math.abs(a.x-cx)<width*.47)
     .reduce((top,a)=>Math.max(top,a.y+a.height*1.09),0);
   const cy=Math.max(.6,Math.min(1.43,t.y+t.height*.49),high-width*.21);
   return [cx,Math.min(cy,1.9),width];
  },
  paint(g,v,d){
   const {p,ops}=stage.get(v),seed=(code+v*7919)>>>0;
   setting(g,p,d,seed);
   for(const [i,o] of ops.entries())paintSubject(g,o,packet,seed+i*71);
   grain(g,seed);
  }
 };
 return {art,beats:panels,kind:packet.kind};
}
const node=(t,c,s)=>{const el=document.createElement(t);if(c)el.className=c;if(s!==undefined)el.textContent=s;return el;};
function diagrams(p,go){
 const wrap=node('div','r128-maps');
 for(const [mode,title,items] of p.diagrams){
  const box=node('figure','r128-map r128-'+mode);
  box.dataset.form=mode;
  if(title)box.append(node('figcaption','r128-map-title',title));
  const line=node('div','r128-nodes');
  const link=([v,t],i)=>{
   const n=node('button','r128-link');
   n.type='button';n.dataset.verse=v;n.onclick=()=>go(v);
   n.setAttribute('aria-label',t+', verse '+v+'');
   n.append(node('span','',t),node('small','','v. '+v+''));return n;
  };
  if(mode==='cross'){
   const upper=node('div','r128-pairing'),lower=node('div','r128-pairing');
   upper.append(...items.slice(0,2).map(link));lower.append(...items.slice(2).map(link));
   const ns='http://www.w3.org/2000/svg',s=document.createElementNS(ns,'svg');
   s.setAttribute('viewBox','0 0 400 68');s.setAttribute('preserveAspectRatio','none');s.setAttribute('aria-hidden','true');
   for(const [d,c,w]of [['M100 0 C100 34 300 34 300 68','#9b6139',5],['M300 0 C300 34 100 34 100 68','#ebe3c7',11],['M300 0 C300 34 100 34 100 68','#376959',5]]){
    const path=document.createElementNS(ns,'path');path.setAttribute('d',d);path.setAttribute('fill','none');path.setAttribute('stroke',c);path.setAttribute('stroke-width',w);s.append(path);
   }
   line.append(upper,s,lower);
  }else{
   if(mode==='fifths'){
    const bars=node('div','r128-shares');
    bars.setAttribute('role','img');bars.setAttribute('aria-label','One share for Pharaoh and four for seed and food');
    for(let i=0;i<5;i++)bars.append(node('i'));box.append(bars);
   }
   for(const [i,it]of items.entries()){
    const n=link(it,i);
    if(mode==='circuit'){
     const left=i<5,right=i>=5&&i<10;
     n.style.gridArea=left?(i+1)+' / 1':right?(10-i)+' / 3':'1 / 2';
     const number=i===10?'↶':String(i+1).padStart(2,'0');
     n.prepend(node('em','',number));
     if(i!==10)n.setAttribute('aria-label','No. '+(i+1)+', '+n.getAttribute('aria-label'));
    }
    if(mode==='meet'){
     if(i===0||i===11)n.style.gridArea=(i===0?1:7)+' / 1 / auto / -1';
     else{
      const side=i<6?1:2;
      n.style.gridArea=(i<6?i+1:i-4)+' / '+side;
      n.classList.add(side===1?'r128-left-stream':'r128-right-stream');
      n.setAttribute('aria-label','No. '+side+', '+n.getAttribute('aria-label'));
     }
    }
    if(mode==='gems'){
     const tint=['#ac3b3a','#c06968','#974735','#427659','#35639c','#dcdabb','#90698f','#c0bca7','#734c85','#549395','#984632','#446246'][i];
     const gem=node('i','r128-gem');gem.setAttribute('aria-hidden','true');gem.style.setProperty('--hue',tint);n.prepend(gem);
     n.setAttribute('aria-label','No. '+(1+Math.floor(i/3))+', stone '+(1+i%3)+', '+n.getAttribute('aria-label'));
    }
    if(mode==='week'||mode==='levels')n.prepend(node('em','',String(i+1)));
    if(mode==='levels')n.style.width=(100-42*i/(items.length-1))+'%';
    if(mode==='around')n.prepend(node('em','',['Ahead','Left','Me','Right','Behind'][i]));
    if(mode==='compass')n.prepend(node('em','',['North','West','Center','East','South'][i]));
    if(mode==='gate')n.style.flex=String(Number(it[1].match(/[0-9.]+/)[0]))+' 1 0';
    if(mode==='ribbon'||mode==='echo'||mode==='speech'||mode==='parallel'||mode==='turn'){
     const mark=node('i','r128-thread');mark.setAttribute('aria-hidden','true');n.prepend(mark);
    }
    if(['path','steps','order','sequence','time','flow','chain'].includes(mode))n.prepend(node('em','',String(i+1).padStart(2,'0')));
    if(mode==='count'||mode==='measure'){
     const values=items.map(e=>Number((e[1].match(/[0-9.]+/)||[])[0]));
     const width=values[i]/Math.max(...values);
     if(width>0){
      const track=node('span','r128-band');const fill=node('i');
      fill.style.width=(100*width)+'%';track.append(fill);n.append(track);
     }
    }
    line.append(n);
   }
  }
  box.append(line);
  const note={circuit:'Start at the Sheep Gate. Read down the left and up the right. The diagram follows the narrative, not geographic distances.',meet:'Read each column downward. Stops may group several places. The columns do not imply simultaneous arrival.',gems:'Rows follow the text. Colors distinguish the stones.',sanctuary:'North is up. The courtyard gate is on the right. Not to scale.',room:'North is up. The inner side of the veil is on the left. Not to scale.'}[mode];
  if(note)box.append(node('small','r128-map-note',note));
  wrap.append(box);
 }
 return wrap;
}
async function load(k,url,add){
 // Offline edition: same chapter packets, bundled for direct file access.
 const packet=window.R128Plates[k];
 if(packet.ref!==k||!packet.panels.length)throw Error('Mismatched panel file '+k);
 for(let i=0;i<packet.files.length;i+=6)await Promise.all(packet.files.slice(i,i+6).map(f=>add('r128/assets/'+f)));
 for(const id of packet.assets)if(!A.all[id]||A.all[id].todo)throw Error('Unregistered '+id);
 return create(packet);
}
window.OneBiblePaper=Object.freeze({load,diagrams});
})();
