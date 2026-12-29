(function(){
'use strict';
const mk=(a,b,title,text,profile,palette,ground,camera,people,phone=.84)=>({a,b,title,text,profile,palette,ground,camera,people,phone});
const J='person/jacob',L='person/laban',R='person/rachel',H='person/leah';
const beats=[
 mk(1,4,'Jacob calls Rachel and Leah','','field','noon','padan',[[0,2.42,17.4],[.17,1.46,10.5],[.10,1.05,6.6]],[[J,-1.9,.13,1]]),
 mk(5,9,'Changing wages','','field','noon','padan',[[0,2.42,17.3],[.10,1.44,10],[.13,.99,6.55]],[[J,-1.50,.15,1],[H,1.23,.14,-1],[R,2.16,.10,-1]]),
 mk(10,13,'A dream and a memory of Bethel','','dream','dream','padan',[[.0,2.43,17.8],[.12,1.52,10.2],[.17,1.21,7.0]],[[J,-2.36,.17,1,'sit']]),
 mk(14,16,'Rachel and Leah answer','','field','field','padan',[[.0,2.40,17.3],[.20,1.44,10],[.42,1.02,6.6]],[[J,-1.64,.13,1],[H,.78,.13,-1],[R,2.0,.10,-1]]),
 mk(17,21,'The family crosses the river','','caravan','river','river',[[.3,2.9,20.9],[.58,1.67,12.87],[.67,1.09,8.12]],[[J,-.3,.14,1,'walk']]),
 mk(22,24,'Laban pursues Jacob','','pursuit','dusk','ridge',[[-.2,2.81,19.1],[-.50,1.60,11.25],[-.4,1.13,7.6]],[[L,-.8,.13,1,'walk']]),
 mk(25,32,'Two camps in Gilead','','camp','ridge','ridge',[[.15,2.85,19.0],[.19,1.54,11.7],[.12,1.02,7.35]],[[J,-1.48,.12,1],[L,1.40,.12,-1]]),
 mk(33,35,'Searching the tents','','search','dusk','ridge',[[.0,2.64,17.8],[.19,1.49,10.1],[.21,1.03,6.48]],[[L,-1.48,.14,1],[R,1.05,.15,-1,'sit']]),
 mk(36,42,'Twenty years of work','','camp','ridge','ridge',[[.15,2.85,18.6],[.06,1.54,10.9],[.02,1.08,7.3]],[[J,-1.44,.11,1],[L,1.46,.13,-1]]),
 mk(43,54,'A pillar and a heap of stones','','covenant','ridge','ridge',[[.20,2.53,18.13],[.24,1.38,10.35],[.28,.96,6.92]],[[J,-1.86,.13,1],[L,1.99,.14,-1]]),
 mk(55,55,'Parting at dawn','','farewell','sunrise','ridge',[[.22,2.52,18.2],[.31,1.49,11.1],[.41,1.11,8.0]],[[J,-1.86,.13,1],[L,2.53,.16,1,'walk']])
];
const captions={
 3:{text:''},
 8:{time:'',tags:{flock:'wages variation'}},
 10:{time:'',tags:{dream:'animal signs only'}},11:{tags:{dream:'no figure'}},
 13:{time:'',text:'',tags:{callback:'GEN.28.18'}},
 17:{time:'',text:'',tags:{leaving:'riders'}},
 19:{time:'',text:''},
 21:{time:'',tags:{river:'no claimed ford'}},
 22:{time:'',tags:{pursuit:'third day'}},
 23:{time:'',tags:{pursuit:'seven days'}},
 24:{time:'',text:''},
 25:{time:'',tags:{camps:2}},
 31:{text:''},
 34:{time:'',text:'',tags:{hidden:'saddle basket, not disclosed'}},
 38:{time:'',tags:{span:'20 years'}},
 40:{time:'',tags:{climate:'stated in verse, not specific dates'}},
 41:{time:'',tags:{span:'14 years + 6 years'}},
 44:{time:'',tags:{stone:'not yet raised'}},
 45:{time:'',tags:{stone:'pillar only'}},
 46:{time:'',tags:{stone:'pillar and heap'}},
 47:{time:'',text:'',tags:{stone:'one heap two names'}},
 49:{time:''},52:{time:'',tags:{stone:'boundary witness'}},
 55:{time:'',tags:{stone:'same pillar and heap after farewell'}}
};
function cairn(K,g,v,d){
 const {masonry,oval,bowl,crock}=K;
 if(v<45)return;
 oval(g,.05,.055,2,.145,'#7d6d58',.28);
 masonry(g,-.68,.115,.68,1.43,77,d);
 if(v>=46){
  const rocks=[[.24,.16,.66,.32],[.78,.16,.69,.34],[1.33,.17,.60,.31],[.51,.40,.56,.31],[.99,.44,.59,.33],[.75,.68,.48,.27]];
  for(let i=0;i<rocks.length;i++)masonry(g,...rocks[i],54+i,d);
 }
 if(v===46||v===54){bowl(g,2.78,.075,.36);crock(g,3.40,.079,.49);}
}
function camp(K,g,d,coat){
 K.clothTent(g,-5.16,.25,1.29,31,d,coat||'#a27d66');
 K.clothTent(g,5.29,.30,1.42,88,d,'#a29478');
 K.crock(g,-3.49,.14,.65);K.crock(g,4.07,.17,.54);
 if(d>=1)K.bowl(g,4.72,.14,.33);
}
function riders(K,g,d,x,y,h,i){
 K.camel(g,x,y,h,1,i,d);
 const xx=x-.10*h,ay=y+.73*h;
 // Anonymous seated silhouettes: body, hem and covered head, no inferred names/count.
 K.p(g,[[xx-.24,ay],[xx-.17,ay+.58],[xx+.03,ay+.64],[xx+.25,ay+.48],[xx+.21,ay-.13],[xx+.10,ay-.35],[xx-.15,ay-.19]],i%2?'#937b5c':'#819079');
 K.oval(g,xx+.024,ay+.69,.106,.141,i%2?'#b19977':'#c0a68a');
 K.q(g,[[xx-.081,ay+.69],[xx-.115,ay+.775],[xx+.01,ay+.854],[xx+.104,ay+.806],[xx+.114,ay+.742],[xx+.052,ay+.782],[xx-.063,ay+.710],[xx-.106,ay+.63]],i%2?'#92785e':'#a18a69',.98);
 K.p(g,[[xx-.14,ay+.51],[xx+.03,ay+.37],[xx+.286,ay+.29],[xx+.28,ay+.207],[xx+.052,ay+.25],[xx-.099,ay+.36]],i%2?'#a68a69':'#a3a181');
 if(d)K.l(g,[[xx-.15,ay+.41],[xx+.08,ay+.27],[xx+.22,ay+.22]],i%2?'#775c49':'#676f5e',.018,.78);

 if(d>0)K.l(g,[[xx-.24,ay],[xx,ay-.125],[xx+.13,ay-.39]],'#a88b69',.034,.8);
}
function basket(K,g,x,y,d){
 // A covered transport pannier so no recovered artefact is implied.
 K.p(g,[[x-.49,y+.03],[x-.53,y+.40],[x-.37,y+.48],[x+.42,y+.51],[x+.53,y+.40],[x+.50,y+.06]],'#85684f');
 K.p(g,[[x-.42,y+.41],[x-.29,y+.52],[x+.37,y+.55],[x+.49,y+.43],[x+.28,y+.36],[x-.31,y+.36]],'#b19468');
 if(d>0)for(let j=0;j<11;j++){const z=x-.43+j*.086;K.l(g,[[z,y+.067],[z+.026,y+.25],[z+.014,y+.39]],j%3?'#b69766':'#6e5946',.016,.88);}
}
function paint(K,g,v,d,c,b){
 const {person,flock,wrap,crock,clothTent,bowl,p,l}=K;
 if(b.profile==='field'){
  flock(g,[[-7.36,.29,6,v>=8],[3.69,.26,7,v>=8]],d);
  if(v>=4&&v<5){person(g,[R,1.55,.14,-1,'walk'],d);person(g,[H,2.59,.14,-1,'walk'],d);}
 }
 if(b.profile==='dream'){
  K.oval(g,0,.85,5.7,1.61,'#b3b39b',.23);
  flock(g,[[.02,.18,6,true],[3.2,.41,6,true]],d);
  if(v===13){K.masonry(g,.05,.10,.75,1.46,70,d);crock(g,-.60,.09,.45);}
 }
 if(b.profile==='caravan'){
  riders(K,g,d,v===21?-2.82:-4.52,.16,2.47,61);riders(K,g,d,v===21?3.41:2.74,.17,2.56,85);
  A.draw(g,'animal/donkey',5.39,.21,{opts:{h:1},facing:1,seed:77});
  flock(g,[[-8.13,.35,8,true],[5.26,.40,5,true]],d);
  if(v===21&&d>0){l(g,[[-.45,.16],[-.03,.23],[.28,.22]],'#c6c0a3',.074,.73);l(g,[[.36,.33],[.78,.35],[1.09,.37]],'#abbaa0',.027,.79);}
 }
 if(b.profile==='pursuit'){
  K.camel(g,-3.22,.15,2.31,1,77,d);
  if(v!==24)person(g,['person/shepherd',1.28,.16,1,'walk'],d);
  else K.oval(g,3.03,3.15,.40,.40,'#d1c192',.52);
 }
 if(b.profile==='camp')camp(K,g,d);
 if(b.profile==='search'){
  clothTent(g,.91,.18,2.01,12,d,'#9a7b67');
  crock(g,-2.60,.06,.55);basket(K,g,1.10,.095,d);if(d>0)bowl(g,2.44,.12,.27);
 }
 if(b.profile==='covenant'||b.profile==='farewell'){
  clothTent(g,-5.54,.43,1.2,17,d,'#97866a');cairn(K,g,v,d);
  if(v<45)flock(g,[[4.16,.24,6,true]],d);
  if(v===46||v===54)person(g,['person/elder',4.75,.12,-1,'sit'],d);
 }
 for(const who of b.people)person(g,who,d);
}
const A=BS.assets;
BS.chapterRecipe.register('GEN.31',{beats,close:[13,21,34,45,46,52],captions,paint});
})();
