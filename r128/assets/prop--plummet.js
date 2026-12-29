// OneBible • prop/plummet
BS.assets.define('prop/plummet',{draw(g){
 const K=BS.chapterRecipe.recipes;
 const p=(a,c)=>K.p(g,a,c),r=(x,y,w,h,c)=>p([[x,y],[x+w,y],[x+w,y+h],[x,y+h]],c),e=(x,y,a,b,c)=>K.oval(g,x,y,a,b,c),line=(a,c,lw=.008)=>g.polyline(a,{stroke:c,lw,flat:true});
 line([[-.47,.861],[.33,.861],[.33,.302]],'#6b4226',.019);
for(let j=0;j<4;j++){r(-.477,.804+j*.025,.209,.019,'#cd9454');e(-.376,.832,.061,.094,'#8a5c33')}
for(let j=0;j<5;j++)r(-.434,.777+j*.029,.116,.018,'#d29d5b');
p([[.248,.311],[.305,.375],[.354,.375],[.413,.311],[.33,.053]],'#47444a');
p([[.273,.3],[.329,.368],[.332,.089]],'#aca799');
e(.33,.386,.028,.022,'#695032');
}});


