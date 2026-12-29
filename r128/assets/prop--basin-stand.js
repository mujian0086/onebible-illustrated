// OneBible • prop/basin-stand
BS.assets.define('prop/basin-stand',{draw(g){
 const K=BS.chapterRecipe.recipes;
 const p=(a,c)=>K.p(g,a,c),r=(x,y,w,h,c)=>p([[x,y],[x+w,y],[x+w,y+h],[x,y+h]],c),e=(x,y,a,b,c)=>K.oval(g,x,y,a,b,c),line=(a,c,lw=.008)=>g.polyline(a,{stroke:c,lw,flat:true});
 for(const x of [-.285,.285]){
  e(x,.19,.185,.185,'#5a3a2b');e(x,.19,.146,.146,'#cb894c');e(x,.19,.122,.122,'#7d563d');
  for(let i=0;i<4;i++){const ax=.138*Math.cos(i*.786),ay=.138*Math.sin(i*.786);line([[x-ax,.19-ay],[x+ax,.19+ay]],'#f4bd75',.015);}
  e(x,.19,.039,.039,'#e7a251');
 }
 r(-.474,.339,.948,.379,'#84502c');r(-.441,.381,.882,.283,'#df9553');
 for(let j=-1;j<=1;j++){const x=j*.287;r(x-.124,.401,.248,.24,'#704633');
 p([[x-.095,.53],[x,.617],[x+.095,.53],[x,.431]],'#df9553');e(x,.53,.045,.045,'#f1c578');}
 r(-.482,.677,.964,.036,'#e7a251');
 p([[-.385,.705],[-.493,.915],[.493,.915],[.385,.705]],'#ba7241');
 e(0,.914,.493,.084,'#f2b96a');e(0,.914,.447,.059,'#6e4d36');e(0,.905,.39,.04,'#6f999b');
}});


