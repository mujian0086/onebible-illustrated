// OneBible • prop/bronze-dais
BS.assets.define('prop/bronze-dais',{draw(g){
 const K=BS.chapterRecipe.recipes;
 const p=(a,c)=>K.p(g,a,c),r=(x,y,w,h,c)=>p([[x,y],[x+w,y],[x+w,y+h],[x,y+h]],c),e=(x,y,a,b,c)=>K.oval(g,x,y,a,b,c),line=(a,c,lw=.008)=>g.polyline(a,{stroke:c,lw,flat:true});
 // Five by five, three high. Use an oblique view with the top receding.
 p([[-.45,.02],[.305,.02],[.305,.473],[-.45,.473]],'#a55b34');
 p([[.305,.02],[.452,.14],[.452,.593],[.305,.473]],'#633929');
 p([[-.45,.473],[.305,.473],[.452,.593],[-.303,.593]],'#ecb678');
 for(let y of [.035,.079,.417,.455]){
  r(-.45,y,.754,.02,'#d89150');
  line([[.305,y+.01],[.45,y+.13]],'#bf733c',.014);
 }
 for(let x of [-.42,.25])r(x,.101,.024,.298,'#7c452f');
 r(-.375,.118,.608,.257,'#b56939');
 r(-.365,.136,.586,.224,'#99502d');
 r(-.355,.145,.567,.209,'#c48148');
}});


