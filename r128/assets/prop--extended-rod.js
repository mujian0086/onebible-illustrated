// OneBible • prop/extended-rod
BS.assets.define('prop/extended-rod',{draw(g){
 const K=BS.chapterRecipe.recipes;
 const p=(a,c)=>K.p(g,a,c),r=(x,y,w,h,c)=>p([[x,y],[x+w,y],[x+w,y+h],[x,y+h]],c),e=(x,y,a,b,c)=>K.oval(g,x,y,a,b,c),line=(a,c,lw=.008)=>g.polyline(a,{stroke:c,lw,flat:true});
 // Handheld sceptre, turned towards the person on the left.
p([[-.447,.13],[.469,.029],[.467,.003],[-.451,.08]],'#966329');
line([[-.459,.119],[.459,.021]],'#f4cd59',.023);
for(const x of [-.385,-.34,.361,.406]){let y=.069-x*.103;line([[x,y-.035],[x+.012,y+.035]],'#edb140',.019)}
e(-.443,.111,.062,.063,'#956327');e(-.448,.121,.051,.051,'#edb842');e(-.46,.135,.027,.027,'#fff5ae');e(.46,.021,.034,.032,'#c99035');
}});


