// OneBible • prop/precious-stones
BS.assets.define('prop/precious-stones',{draw(g){
 const K=BS.chapterRecipe.recipes;
 const p=(a,c)=>K.p(g,a,c),r=(x,y,w,h,c)=>p([[x,y],[x+w,y],[x+w,y+h],[x,y+h]],c),e=(x,y,a,b,c)=>K.oval(g,x,y,a,b,c),line=(a,c,lw=.008)=>g.polyline(a,{stroke:c,lw,flat:true});
 // Bright stones lying in a shallow wooden tray, for donations, not a priest's breastpiece.
p([[-.49,.19],[-.42,.01],[.4,.01],[.49,.19],[.36,.34],[-.35,.34]],'#865535');
p([[-.48,.19],[.48,.19],[.35,.33],[-.35,.33]],'#53332c');
const series=[['#7c302d','#b6503e','#e28766'],['#206458','#428579','#a0c8ab'],['#254770','#476fa2','#88b2c4'],['#835124','#c28638','#f8c767'],['#62354e','#9f596a','#d28c85']];
for(const [x,y,i,a]of [[-.25,.28,2,.94],[-.03,.37,0,1.25],[.23,.33,4,.72],[.14,.256,3,.83],[.323,.244,1,.75],[-.316,.215,3,.76],[-.116,.233,1,.89],[.045,.218,0,.7]]){
 const [dark,mid,bright]=series[i]; const facet=(points,c)=>p(points.map(([u,v])=>[x+a*u,y+a*v]),c);
 facet([[-.116,.018],[-.074,.11],[.065,.111],[.135,.012],[.056,-.061],[-.078,-.052]],dark);
 facet([[-.116,.018],[-.074,.11],[.065,.111],[.135,.012]],mid);
 facet([[-.076,.11],[.065,.111],[.036,.073],[-.056,.068]],bright);
 facet([[-.116,.018],[-.074,.11],[-.025,.02]],bright);
 facet([[.037,.072],[.065,.111],[.135,.012]],dark);
}
r(-.49,.142,.975,.069,'#ae6535');r(-.49,.192,.975,.023,'#e8ad57');r(-.4,.02,.803,.023,'#d4924b');
}});


