/* Jacob/Esau continuity built on R118 same asset drawing. */
(function(){
'use strict';
const K=BS.chapterRecipe,A=BS.assets;
const J='person/jacob',E='person/esau',L='person/leah',R='person/rachel',S='person/shepherd';
const W=(a,b,title,text,profile,palette,ground,camera,phone=.84)=>({a,b,title,text,profile,palette,ground,camera,phone});
const g32=[
 W(1,2,'玛哈念 · 两军之名','经文写神的使者相遇。先留山路与画面空处，不画神使形体。','road','sunrise','ridge',[[0,2.57,18],[.1,1.55,10.8],[.09,1.08,6.72]]),
 W(3,6,'遣人去见以扫','传令人向画外去，再从同一方向回来。四百人的数字来自原文，不替经文数新画小人。','messengers','field','ridge',[[.11,2.51,17.6],[.38,1.58,10.5],[.50,1.05,6.8]]),
 W(7,12,'两队留下空隙','一队在左，一队在右。沿中间的浅路走向看清分隔。雅各在队边祷告。','two-camps','yard','ridge',[[.0,2.63,18.8],[.12,1.53,10.8],[.04,1.05,7.4]]),
 W(13,21,'礼物一群群先走','沿道路留出空档：群畜没有挤成一群。送礼动机在第20节，不画结果已经发生。','gifts','dusk','ridge',[[.0,2.77,20.0],[.0,1.63,12.4],[.31,1.11,7.9]]),
 W(22,23,'雅博夜渡','帐灯与河对岸形成路径。人物和群畜都是轮廓；不靠画面编造具体渡点、人数或路线。','crossing','dusk','river',[[.12,2.75,19.9],[.31,1.62,12.5],[.36,1.12,7.35]]),
 W(24,26,'夜深，只剩雅各','深色河岸只有雅各，交错投影表现持续较力；不替经文说明对方身份，也不画关节受力动作。','night-encounter','dream','river',[[.1,2.54,18.4],[-.3,1.53,9.9],[-.62,1.0,6.9]]),
 W(27,30,'雅各 · 以色列','不另外画第二人。取一束渐亮的天空表示将破晓；改名和称地方为毗努伊勒照经文。','naming','dream','river',[[.1,2.54,18.4],[-.25,1.45,9.8],[-.58,1.09,6.87]]),
 W(31,32,'日头出来，继续走','同一岸线，改成暖光。不把第32节传统画成事实演示；步态改用不对称站姿。','limp','sunrise','river',[[.21,2.53,18.53],[.22,1.55,10.4],[.13,1.04,7.0]])
];
const cap32={
 2:{time:'玛哈念 · 二军兵',tags:{name:'玛哈念'}},
 6:{time:'以扫带着四百人',tags:{count:'reported in dialogue'}},
 7:{time:'分作两队',tags:{groups:2}},
 10:{time:'提到早先只拿一根杖',tags:{object:'staff in speech'}},
 12:{text:'海边的沙是经文中的比喻，画面仍留在岸边营地，不另画成地理场景。'},
 14:{time:'羊群',tags:{gifts:'goats and sheep'}},
 15:{time:'骆驼、牛、驴',tags:{gifts:'different species'}},
 16:{time:'群群相离',tags:{spacing:true}},
 21:{time:'礼物已先过 · 留宿'},
 22:{time:'夜间过雅博',tags:{river:'Jabbok, schematic'}},
 24:{time:'只剩雅各',tags:{encounter:'no second likeness'}},
 25:{text:'原文写大腿窝扭了。此处不表现伤害动作；第31节看拄杖步态。'},
 28:{time:'称以色列',tags:{name:'以色列'}},
 30:{time:'毗努伊勒',tags:{name:'毗努伊勒'}},
 31:{time:'日头刚出来',tags:{landmark:'same bank, new daylight',limp:true}}
};
const g33=[
 W(1,3,'雅各走在前头','远景保留队伍顺序，前后由留白区分。七次俯伏不重复堆七个同人；只画一刻。','approach','field','ridge',[[0,2.48,19.5],[.25,1.54,11.7],[.21,1.09,7.35]]),
 W(4,7,'奔向对方，兄弟相认','两个人换到画面中心。拥抱做成同一动作，母子见面与下拜仍按本节。','meeting','sunrise','ridge',[[.25,2.48,17.9],[.25,1.52,9.8],[.31,1.02,6.4]]),
 W(8,11,'收下礼物','双方的对话与远处羊群相接。陶器只是场景演绎，不能说礼物是陶罐。','gift-accepted','noon','ridge',[[.16,2.48,18.2],[.30,1.53,10.3],[.24,1.08,6.9]]),
 W(12,14,'慢一点走','人和小羊留在原位，较远行路先后有距离。「要到西珥」不是“同去已到”。','pace','field','ridge',[[.12,2.50,19],[.31,1.51,10.9],[.23,1.09,7.2]]),
 W(15,16,'以扫向西珥','各自方向的山道从同一营地岔开。经文只在此说以扫回西珥。','part','sunrise','ridge',[[.09,2.52,18.9],[.34,1.46,10.5],[.33,1.05,7.2]]),
 W(17,17,'疏割 · 家与牲畜棚','供人住的空间和较低的牲畜棚分开。这里只看功能，不认定当时是同一种形制。','shelters','yard','ridge',[[.19,2.63,19],[.14,1.58,11.2],[.22,1.14,7.3]]),
 W(18,20,'在示剑城东支棚','地景只示意方位与地方。交易不画成后世铸币；最后才见坛，名字留在经文。','shechem','yard','shechem',[[.13,2.55,19.2],[.15,1.60,11.2],[.22,1.11,7.6]])
];
const cap33={
 2:{time:'三组留出间隔',tags:{groups:3}},
 3:{time:'七次俯伏',tags:{visual:'one posture, seven stated'}},
 4:{time:'用动作读重逢',tags:{body:'embrace together'}},
 7:{time:'拉结与约瑟最后上前',tags:{sequence:'last household group'}},
 10:{text:'雅各把看见以扫的脸作比喻，画中只留两个兄弟。'},
 11:{time:'以扫终于收下礼物',tags:{gift:'accepted'}},
 14:{time:'慢慢前行 · 计划向西珥',tags:{journey:'proposal, no arrival'}},
 16:{time:'以扫先走',tags:{journey:'Esau returns to Seir'}},
 17:{time:'人住的房屋；羊的棚',tags:{shelters:2}},
 18:{time:'到示剑 · 城东支棚',tags:{region:'Shechem, broad indication'}},
 19:{time:'原文说一百块银子',tags:{payment:'not minted coins'}},
 20:{time:'筑坛 · 伊利·伊罗伊·以色列',tags:{object:'altar'}}
};
function animals(k,g,x,y,d,v){
 k.flock(g,[[x,y,4,false]],d);
 if(v===15||v>=17&&v<=21){
  A.draw(g,'animal/cattle',x-1.19,y,{facing:1,opts:{h:.83},seed:18});
  A.draw(g,'animal/donkey',x+2.20,y+.06,{facing:1,opts:{h:.75},seed:18});
 }
}
function helper(k,g,x,y,h,d,c='#b69d7d'){
 k.p(g,[[x-.15*h,y+.03],[x-.13*h,y+h*.54],[x-.04*h,y+h*.76],[x+.08*h,y+h*.76],[x+.21*h,y+h*.52],[x+.14*h,y+.08]],c,.91);
 k.oval(g,x+.015*h,y+h*.85,h*.11,h*.13,'#a58b6c',.9);
 if(d>0)k.l(g,[[x-.09*h,y+h*.66],[x+.016*h,y+h*.71],[x+.105*h,y+h*.64]],'#cebb95',h*.031,.74);
}
function groupTraces(k,g,x,d,s){
 const who=s?R:L;
 if(s>=0)k.person(g,[who,x,.17,s?1:-1,'stand',1.56],d);else helper(k,g,x,.18,1.53,d,'#9f8973');
 helper(k,g,x-.65,.12,.91,d,'#c0a489');
}
function artist32(k,g,v,d,c,b){
 const {person,flock,clothTent,wrap,p,l,oval,crock,camel}=k;
 if(b.profile==='road'){
  person(g,[J,-.89,.12,1,'walk'],d);
  if(v===2&&d>0)l(g,[[.94,.11],[1.56,.20],[1.95,.35]],'#d1b792',.043,.7);return;
 }
 if(b.profile==='messengers'){
  person(g,[J,-1.16,.13,1,'stand'],d);
  person(g,[S,1.22,.16,v===6?-1:1,'walk'],d);
  flock(g,[[4.50,.36,5,false]],d);return;
 }
 if(b.profile==='two-camps'){
  clothTent(g,-5.2,.11,1.26,94,d,'#92735b');clothTent(g,4.93,.28,1.23,87,d,'#a39269');
  flock(g,[[-7.37,.051,5,false],[3.55,.11,5,false]],d);
  if(d>0)crock(g,-3.39,.13,.46);
  person(g,[J,v>=9?.30:-1.12,.12,1,v>=9?'kneel+pray':'stand'],d);
  if(v===10)l(g,[[.72,.10],[.65,.77],[.65,.93]],'#887358',.055,.85);return;
 }
 if(b.profile==='gifts'){
  animals(k,g,-6.85,.26,d,v);animals(k,g,-.70,.26,d,v);animals(k,g,4.32,.29,d,v);
  if(v>=15)camel(g,4.43,.52,1.91,1,17,d);
  if(v<=20)person(g,[S,2.14,.13,1,'walk',1.55],d);
  person(g,[J,-3.11,.14,1,v>=21?'sit':'stand'],d);return;
 }
 if(b.profile==='crossing'){
  helper(k,g,-1.33,.13,1.39,d,'#bb9f78');helper(k,g,1.42,.42,1.59,d,'#8b8e78');
  helper(k,g,2.83,.46,.96,d);helper(k,g,3.53,.55,1.49,d,'#9b8870');
  flock(g,[[3.10,.07,5,true]],d);
  person(g,[J,-2.16,.18,1,'walk'],d);
  if(d>0)l(g,[[-.85,.01],[-.55,.035],[-.38,.05]],'#c1b188',.043,.77);return;
 }
 if(b.profile==='night-encounter'||b.profile==='naming'){
  oval(g,-.91,.15,2.43,.83,'#c2bca5',b.profile==='naming'?.38:.26);
  p(g,[[-3.26,-.33],[-1.64,.35],[-.48,.65],[.22,.47],[.17,.24],[-1.19,-.07]],'#605f50',.29);
  p(g,[[.61,-.44],[-.17,.01],[-.66,.55],[-.14,.75],[1.01,.42],[2.11,-.32]],'#afb095',.37);
  if(d>0){l(g,[[-1.89,.04],[-1.4,.33],[-1.01,.26],[-.74,.36]],'#bcb297',.035,.61);l(g,[[-.79,.375],[-.32,.54],[.11,.45]],'#7d8d7d',.039,.76);}
  person(g,[J,-1.53,.14,1,b.profile==='naming'?'stand':'crouch'],d);return;
 }
 const f=BS.pose('walk',0,.77,7);f.legF=[.42,.39];f.legB=[-.17,.56];f.lean=.20;f.armF=[.59,.52];f.bob=0;
 const a=person(g,[J,-.73,.16,1,f],d);
 if(a)l(g,[[a.hand[0]-.08,.05],[a.hand[0],a.hand[1]+.09],[a.hand[0]+.05,a.hand[1]+.16]],'#735f48',.064,.96);
}
function smallHouse(k,g,d){
 const {p,l}=k;
 p(g,[[-2.68,.17],[-2.68,1.53],[-1.44,2.11],[-.22,1.65],[-.20,.18]],'#b29972');
 p(g,[[-2.62,1.57],[-1.46,2.20],[-.18,1.72],[-.24,1.54],[-1.33,1.92],[-2.66,1.41]],'#9c7958');
 p(g,[[-1.7,.18],[-1.70,1.19],[-.87,1.23],[-.84,.19]],'#5b4d3b');
 p(g,[[.70,.25],[.69,1.14],[2.0,1.6],[3.71,1.2],[3.69,.23]],'#b19771');
 p(g,[[.67,1.02],[.62,1.16],[1.97,1.64],[3.79,1.19],[3.72,1.0],[1.97,1.38]],'#8d7756');
 p(g,[[1.17,.21],[1.24,.94],[1.99,1.32],[3.18,1.01],[3.24,.21]],'#7a694f');
 if(d>0)for(const xx of [1.14,1.35,1.70,2.32,2.80,3.03])l(g,[[xx,.25],[xx+.025,1.03]],'#b2966e',.038,.85);
}
function embrace(k,g,d){
 const raw=(m,h)=>({...BS.pose('stand',0,.54,1),lean:m,head:h,armF:[1.42,.75],armB:[1.69,.78],legF:[.22,.13]});
 const left=k.person(g,[J,-.32,.19,1,raw(.23,-.08),1.68],d);
 const right=k.person(g,[E,.67,.17,-1,raw(.22,.08),1.75],d);
 // A cuff overlaps the opposite sleeve, not a floating extra hand or a third character.
 if(left&&right){
  const a=left.hand,b=right.handB;
  if(Math.abs(a[0]-b[0])<1.03){
   k.l(g,[[a[0]-.19,a[1]-.025],[a[0]-.06,a[1]+.025],[a[0]+.09,a[1]+.03]],'#a98968',.082,.92);
   k.oval(g,a[0]+.086,a[1]+.024,.045,.036,'#bf8a65',.91);
  }
 }
}
function artist33(k,g,v,d,c,b){
 const {person,flock,p,l,crock,masonry,clothTent}=k;
 if(b.profile==='approach'){
  for(const [x,s] of [[-5.25,1],[-3.72,0],[-2.26,-1]])groupTraces(k,g,x,d,s);
  person(g,[J,-.94,.12,1,v===3?'bow':'walk'],d);
  person(g,[E,2.92,.145,-1,'walk',1.75],d);
  return;
 }
 if(b.profile==='meeting'){
  if(v===4){
   groupTraces(k,g,-3.43,d,0);groupTraces(k,g,3.84,d,1);embrace(k,g,d);
  }else{
   person(g,[J,-1.20,.13,1,'stand'],d);person(g,[E,.72,.14,-1,'stand',1.75],d);
   groupTraces(k,g,v===7?2.40:3.45,d,v===6?-1:1);
   if(v===7)groupTraces(k,g,-2.52,d,0);
  }
  return;
 }
 if(b.profile==='gift-accepted'||b.profile==='pace'||b.profile==='part'){
  flock(g,[[-5.7,.28,5,false],[3.13,.31,6,false]],d);
  if(b.profile==='part'){
   p(g,[[.43,-.28],[1.55,.31],[2.42,.75],[6.3,1.6],[7.51,1.84],[5.34,1.37],[2.62,.54],[1.80,.13]],'#cfb58f',.74);
  }
  person(g,[J,-1.14,.12,1,v===11?'reach':'stand'],d);
  person(g,[E,v===16?2.19:1.54,.13,v===16?1:-1,v===16?'walk':v===11?'reach':'stand',1.75],d);
  if(v>=12&&v<=14) helper(k,g,-2.48,.16,.91,d,'#c5a481');
  return;
 }
 if(b.profile==='shelters'){
  smallHouse(k,g,d);flock(g,[[1.60,.13,4,false]],d);crock(g,-2.75,.13,.62);
  person(g,[J,-.38,.14,1,'stand'],d);return;
 }
 g.push().translate(5.45,.455).scale(.60,.6);A.draw(g,'place/shechem',0,0,{opts:{detail:d}});g.pop();
 clothTent(g,-2.73,.12,1.31,17,d,'#94725b');
 if(v===19){
  const xx=.43;
  k.oval(g,xx,-.015,.42,.075,'#8f7a5b',.4);
  for(const [i,off] of [[0,0],[1,.23],[2,-.21]])p(g,[[xx+off-.12,.06],[xx+off-.08,.163],[xx+off+.032,.17],[xx+off+.15,.076],[xx+off+.06,.032]],i%2?'#a39c87':'#b8ae98',.93);
 }
 if(v===20){
  const a=[[-.08,.13,.66,.31],[.58,.12,.58,.32],[1.19,.14,.61,.34],[.18,.4,.67,.29],[.81,.42,.71,.28]];
  for(let i=0;i<a.length;i++)masonry(g,...a[i],19+i,d);
 }
 person(g,[J,-1.05,.12,1,v===20?'kneel':'stand'],d);
}
K.register('GEN.32',{beats:g32,close:[7,16,22,24,31],captions:cap32,paint:artist32});
K.register('GEN.33',{beats:g33,close:[3,4,11,17,20],captions:cap33,paint:artist33});
})();
