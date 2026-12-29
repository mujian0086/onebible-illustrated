// OneBible • prop/rain-pools
BS.assets.define('prop/rain-pools',{draw(g){
 const K=BS.chapterRecipe.recipes;
 const p=(a,c)=>K.p(g,a,c),r=(x,y,w,h,c)=>p([[x,y],[x+w,y],[x+w,y+h],[x,y+h]],c),e=(x,y,a,b,c)=>K.oval(g,x,y,a,b,c),line=(a,c,lw=.008)=>g.polyline(a,{stroke:c,lw,flat:true});
 // Low pools and tiny concentric ripples in the furrows.
for(let [x,y,w,h] of [[-.21,.159,.235,.055],[.21,.07,.218,.042],[-.19,.023,.078,.016],[.163,.195,.121,.025]]){
 e(x,y,w+.012,h+.007,'#877253');e(x,y+.002,w,h,'#608688');
 line([[x-w*.75,y],[x-w*.35,y+.003],[x+.45*w,y]],'#aec8bc',.006);
}
for(const [x,y,s] of [[-.31,.17,.095],[-.16,.145,.056],[.106,.066,.082],[.268,.082,.045],[.192,.196,.054]]){
 e(x,y,s,s*.22,'#cee2cf');e(x,y,s*.91,s*.17,'#5a838a');e(x,y,s*.53,s*.115,'#c7e3d8');e(x,y,s*.41,s*.074,'#749693');
 line([[x-.01,y+.011],[x-.018,y+.023],[x+.001,y+.013],[x+.012,y+.031]],'#c1e4dc',.005);
}
}});


