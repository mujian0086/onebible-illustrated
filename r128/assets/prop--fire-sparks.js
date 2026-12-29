// OneBible • prop/fire-sparks
BS.assets.define('prop/fire-sparks',{draw(g){
 const K=BS.chapterRecipe.recipes;
 const p=(a,c)=>K.p(g,a,c),r=(x,y,w,h,c)=>p([[x,y],[x+w,y],[x+w,y+h],[x,y+h]],c),e=(x,y,a,b,c)=>K.oval(g,x,y,a,b,c),line=(a,c,lw=.008)=>g.polyline(a,{stroke:c,lw,flat:true});
 // Scattered sparks over two crossing sticks. Upward movement is read through successive marks.
for(const f of [-1,1]){
 p([[-.35*f,.05],[-.33*f,.144],[.282*f,.056],[.331*f,0]],'#5e3828');
 line([[-.304*f,.117],[.286*f,.017]],'#a66436',.018);
}
p([[-.12,.074],[-.183,.235],[-.105,.21],[-.116,.356],[-.022,.272],[.068,.442],[.094,.236],[.185,.291],[.122,.074]],'#dc6535');
p([[-.093,.073],[-.102,.19],[-.033,.155],[.027,.283],[.083,.094]],'#ffd064');
for(let i=0;i<21;i++){
 let y=.187+i*.038,x=(.068+.181*y)*Math.sin(i*2.8)+.14*y,w=.011+i%4*.003;
 p([[x,y-.032],[x+w,y-.014],[x+.027,y+.064],[x-w,y+.008]],['#d56835','#ffc155','#ffe2a1'][i%3]);
}
}});


