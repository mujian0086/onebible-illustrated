// OneBible • prop/night-rider
BS.assets.define('prop/night-rider',{draw(g){
 const K=BS.chapterRecipe.recipes;
 const p=(a,c)=>K.p(g,a,c),r=(x,y,w,h,c)=>p([[x,y],[x+w,y],[x+w,y+h],[x,y+h]],c),e=(x,y,a,b,c)=>K.oval(g,x,y,a,b,c),line=(a,c,lw=.008)=>g.polyline(a,{stroke:c,lw,flat:true});
 // Nehemiah 2 mentions a mount but does not specify the species.
 BS.assets.draw(g,'animal/donkey',0,0,{facing:1,seed:13,ph:.8,still:true,opts:{graze:false,pack:false}});
 p([[-.37,.89],[-.33,.46],[.18,.49],[.22,.88]],'#774736');
 r(-.32,.48,.493,.039,'#d4ab62');
 const pose=BS.pose('sit',0,0,13);
 pose.legF=[1.02,1.35];pose.legB=[1.08,1.31];pose.lean=.04;pose.head=.13;pose.armF=[1.05,.3];pose.armB=[.86,.37];
 const costume=BS.assets.costume('person/nehemiah');
 BS.figure(g,-.117,.341,{asset:'person/nehemiah',costume,H:1.69,pose,facing:1,still:true,ph:0,seed:14});
}});


