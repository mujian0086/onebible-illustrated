// OneBible • prop/bronze-frame
BS.assets.define('prop/bronze-frame',{draw(g){
 const K=BS.chapterRecipe.recipes;
 const p=(a,c)=>K.p(g,a,c),r=(x,y,w,h,c)=>p([[x,y],[x+w,y],[x+w,y+h],[x,y+h]],c),e=(x,y,a,b,c)=>K.oval(g,x,y,a,b,c),line=(a,c,lw=.008)=>g.polyline(a,{stroke:c,lw,flat:true});
 for(const x of [-.285,.285]){
  e(x,.19,.185,.185,'#5a3a2b');e(x,.19,.146,.146,'#cb894c');e(x,.19,.122,.122,'#7d563d');
  for(let i=0;i<4;i++){const ax=.138*Math.cos(i*.786),ay=.138*Math.sin(i*.786);line([[x-ax,.19-ay],[x+ax,.19+ay]],'#f4bd75',.015);}
  e(x,.19,.039,.039,'#e7a251');
 }
 // Wheeled base shown without the basin or side panels, cf. 2 Kings 16:17.
 r(-.477,.33,.954,.078,'#935936');r(-.47,.351,.93,.029,'#d9975b');
 for(let x of [-.444,-.161,.123,.394])r(x,.397,.059,.288,'#8c4f2b');
 r(-.482,.647,.964,.082,'#ae653a');r(-.478,.692,.956,.027,'#e7ac63');
}});


