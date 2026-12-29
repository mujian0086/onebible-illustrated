// OneBible • prop/carrying-staves
BS.assets.define('prop/carrying-staves',{draw(g){
 const K=BS.chapterRecipe.recipes;
 const p=(a,c)=>K.p(g,a,c),r=(x,y,w,h,c)=>p([[x,y],[x+w,y],[x+w,y+h],[x,y+h]],c),e=(x,y,a,b,c)=>K.oval(g,x,y,a,b,c),line=(a,c,lw=.008)=>g.polyline(a,{stroke:c,lw,flat:true});
 // Near and far ends, seen almost edge-on. Placed across the shoulders.
for (const y of [.039,.01]) {
 r(-.489,y,.978,.024,'#744221');r(-.485,y+.007,.971,.014,'#d49943');r(-.481,y+.016,.964,.005,'#f9db8c');
 for (let x of [-.476,-.266,.248,.458]) r(x,y-.003,.015,.029,'#f3c558');
}
}});


