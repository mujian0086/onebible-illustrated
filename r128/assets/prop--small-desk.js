// OneBible • prop/small-desk
BS.assets.define('prop/small-desk',{draw(g){
 const K=BS.chapterRecipe.recipes;
 const p=(a,c)=>K.p(g,a,c),r=(x,y,w,h,c)=>p([[x,y],[x+w,y],[x+w,y+h],[x,y+h]],c),e=(x,y,a,b,c)=>K.oval(g,x,y,a,b,c),line=(a,c,lw=.008)=>g.polyline(a,{stroke:c,lw,flat:true});
 for(let a of [-.414,.313]){
 r(a,.003,.096,.557,'#633b2d');r(a+.008,.038,.027,.446,'#af754b');
}
r(-.456,.444,.912,.08,'#8c5133');
r(-.497,.52,.994,.073,'#75452a');
p([[-.495,.59],[-.429,.664],[.422,.664],[.495,.59]],'#d6a267');
r(-.498,.564,.995,.021,'#d9934f');r(-.375,.371,.731,.031,'#976644')
}});


