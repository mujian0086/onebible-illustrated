(function(){
'use strict';
const mk=(a,b,title,text,profile,palette,ground,camera,people,phone=.83)=>({a,b,title,text,profile,palette,ground,camera,people,phone});
const J='person/jacob',L='person/laban',R='person/rachel',H='person/leah';
const beats=[
 mk(1,8,'Rachel and the sons of Bilhah','','household','yard','haran',[[.2,2.45,16.9],[.15,1.48,10],[.0,1.0,6.7]],[[J,-1.24,.13,1],[R,1.33,.15,-1]]),
 mk(9,13,'The family of Zilpah','','household','yard','haran',[[.1,2.32,16.4],[.22,1.57,9.8],[.07,1.05,6.4]],[[H,-.79,.15,1]]),
 mk(14,16,'Mandrakes at harvest','','harvest','field','haran',[[.1,2.39,16.3],[.29,1.46,9.5],[.13,.99,6.2]],[[H,-1.10,.12,1],[R,1.21,.13,-1]]),
 mk(17,24,'The naming of Joseph','','household','yard','haran',[[.1,2.35,17.0],[.19,1.48,9.5],[.15,1.04,6.35]],[]),
 mk(25,31,'A new agreement over wages','','negotiation','noon','padan',[[.2,2.4,17.9],[.12,1.45,10.2],[.07,1.02,6.5]],[[J,-1.50,.12,1],[L,1.61,.12,-1]]),
 mk(32,36,'Selecting the flock','','sorting','field','padan',[[0,2.40,18.3],[.23,1.38,11.50],[.65,.93,6.70]],[[J,-1.18,.13,1]]),
 mk(37,42,'Branches at the troughs','','watering','field','padan',[[.26,2.38,18.4],[.07,1.4,10.8],[.13,.94,6.6]],[[J,-2.14,.08,1,'crouch']]),
 mk(43,43,'Growing flocks','','growth','sunrise','padan',[[0,2.7,18.5],[.04,1.61,12.2],[.2,1.12,7.55]],[[J,-.52,.11,1,'walk']])
];
const captions={
 6:{text:'',time:'',tags:{name:''}},
 8:{text:'',time:'',tags:{name:''}},
 11:{time:'',tags:{name:''}},13:{time:'',tags:{name:''}},
 14:{time:'',text:'',tags:{plant:'mandrake depiction'}},
 16:{time:'',palette:'dusk',text:'',tags:{night:true}},
 18:{time:'',tags:{name:''}},20:{time:'',tags:{name:''}},21:{time:'',tags:{name:''}},
 24:{time:'',text:'',tags:{name:''}},
 25:{time:''},32:{time:'',text:'',tags:{flock:'terms visible'}},
 35:{time:'',text:'',tags:{flock:'separated by Laban'}},
 36:{time:'',text:'',tags:{separation:'three days distance'}},
 37:{time:'',text:'',tags:{rods:'peeled'}},
 38:{time:'',tags:{rods:'shown'}},40:{time:'',tags:{flock:'separated'}},
 42:{time:'',text:'',tags:{rods:'absent'}}
};
function courtyard(K,g,d,seed,dim){
 const {clothTent,crock,p,l}=K, c=dim?'#8d7865':'#9a795e';
 p(g,[[-6.8,.18],[-6.7,1.25],[-4.95,1.30],[-3.85,1.53],[-2.42,1.53],[-2.12,.16]],'#b29973',.89);
 if(d>0)for(let i=0;i<11;i++){const x=-6.65+i*.34,y=.33+(i%4)*.23;l(g,[[x,y],[x+.22,y],[x+.33,y-.017]],'#a18162',.018,.81);}
 clothTent(g,3.18,.20,1.85,seed,d,c);
 crock(g,-2.61,.11,.58);crock(g,4.99,.12,.52);
}
function paint(K,g,v,d,c,b){
 const {person,clothTent,p,l,flock,trough,crock,wheat,mandrake,wrap,bowl,camel}=K;
 if(b.profile==='household'||b.profile==='harvest'&&v>=15) courtyard(K,g,d,38,v===16);
 if(b.profile==='harvest'){
  wheat(g,v===14?-5.65:-8.0,v>=15?.61:.99,d);
  if(v===14){bowl(g,.0,.11,.41);mandrake(g,-.03,.26,d);if(d>0)mandrake(g,.24,.24,d);}
  if(v===16){person(g,[J,-1.88,.11,1,'walk'],d);person(g,[H,.76,.13,-1],d);return;}
 }
 if(b.profile==='household'){
  for(const who of b.people)person(g,who,d);
  if(v>=5&&v<=8||v>=10&&v<=13||v>=17&&v<=24){
   const isR=(v<9||v>=22),ids=v>=17?[[isR?R:H,-.98,.12,1]]:[];
   for(const who of ids)person(g,who,d);
   const x=v%3*.16,bx=.65+x;
   p(g,[[bx-.62,-.055],[bx-.50,.27],[bx+.48,.29],[bx+.66,-.02]],'#9d8265');
   l(g,[[bx-.57,.21],[bx+.46,.25]],'#c9ac83',.036,.90);
   wrap(g,bx,.23,isR?'#a58d75':'#b8987a',d);
   if(d>0)bowl(g,-1.92,.12,.29);
  }return;
 }
 if(b.profile==='negotiation'){
  flock(g,[[-7.23,.22,5,false],[3.82,.16,6,false]],d);
  crock(g,-.16,.10,.58);bowl(g,.38,.103,.37);
 }
 if(b.profile==='sorting'){
  const gap=v>=35?2.63:1.64;
  flock(g,[[-6.22,.30,7,v<35],[gap,.10,7,true]],d);
  p(g,[[-2.4,-.40],[-1.4,-.23],[-.3,-.19],[.89,-.08]],'#b9a482',.64);
  if(v>=35){clothTent(g,6.7,.35,1.25,94,d,'#9e8667');person(g,[L,1.58,.10,1],d);}
 }
 if(b.profile==='watering'){
  flock(g,[[-7.0,.40,7,false],[2.34,.14,8,v>=39],[3.83,.56,6,v>=39]],d);
  trough(g,.11,.08,d,v===38||v===39||v===41);

  if(d>0)crock(g,1.67,.08,.41);
 }
 if(b.profile==='growth'){
  camel(g,-4.15,.12,2.4,1,111,d);A.draw(g,'animal/donkey',3.45,.135,{opts:{h:1.15},facing:1,seed:36});
  flock(g,[[-8.1,.37,6,false],[4.62,.17,8,true]],d);
 }
 for(const who of b.people){
  const start=person(g,who,d);
  if(v===37&&start?.hand){
   const [hx,hy]=start.hand;
   l(g,[[hx-.04,hy+.02],[hx+.24,hy+.116],[hx+.45,hy+.219]],'#795f43',.056,.98);
   l(g,[[hx+.19,hy+.106],[hx+.28,hy+.137]],'#e6cba0',.045,.97);
  }
 }
}
const A=BS.assets;
BS.chapterRecipe.register('GEN.30',{beats,close:[14,32,38,42],captions,paint});
})();
