// OneBible • prop/shut-gate
// Timber leaves, viewed from outside a walled city.
BS.assets.define('prop/shut-gate',{draw(g){
 const p=(a,c)=>BS.chapterRecipe.recipes.p(g,a,c),r=(x,y,w,h,c)=>p([[x,y],[x+w,y],[x+w,y+h],[x,y+h]],c);
 r(-.445,.01,.89,.95,'#452e22');
 for(let i=0;i<8;i++)r(-.412+.104*i,.02,.097,.92,['#864e2a','#965e34','#815536'][i%3]);
 r(-.015,.01,.03,.94,'#412b20');
 for(const x of [-.445,.023])for(const y of [.17,.69]){
   r(x,y,.417,.06,'#493932');
   for(let i=0;i<3;i++)BS.chapterRecipe.recipes.oval(g,x+.074+i*.127,y+.028,.015,.014,'#dba852');
 }
 for(const x of [-.105,.105]){
  BS.chapterRecipe.recipes.oval(g,x,.49,.044,.054,'#dca558');BS.chapterRecipe.recipes.oval(g,x,.49,.028,.036,'#613c22');
 }
}});


