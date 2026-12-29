// OneBible • prop/tear-marks
BS.assets.define('prop/tear-marks',{draw(g){
 const K=BS.chapterRecipe.recipes;
 const p=(a,c)=>K.p(g,a,c),r=(x,y,w,h,c)=>p([[x,y],[x+w,y],[x+w,y+h],[x,y+h]],c),e=(x,y,a,b,c)=>K.oval(g,x,y,a,b,c),line=(a,c,lw=.008)=>g.polyline(a,{stroke:c,lw,flat:true});
 e(.04,.064,.42,.055,'#415762');e(-.09,.073,.22,.045,'#738e91');e(.13,.053,.14,.027,'#a0aaa1');
 for(const [x,y,s] of [[-.23,.76,.84],[.09,.54,.67],[.27,.86,.5],[-.09,.23,.75]]){
 p([[x,y+.18*s],[x+.073*s,y+.031*s],[x+.056*s,y-.023*s],[x-.024*s,y-.054*s],[x-.082*s,y+.018*s]],'#4a839e');e(x-.017*s,y+.02*s,.031*s,.041*s,'#cce4de')
 }
}});


