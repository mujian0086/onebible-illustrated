// OneBible • prop/seven-ripples
BS.assets.define('prop/seven-ripples',{draw(g){
 const K=BS.chapterRecipe.recipes;
 const p=(a,c)=>K.p(g,a,c),r=(x,y,w,h,c)=>p([[x,y],[x+w,y],[x+w,y+h],[x,y+h]],c),e=(x,y,a,b,c)=>K.oval(g,x,y,a,b,c),line=(a,c,lw=.008)=>g.polyline(a,{stroke:c,lw,flat:true});
 for(let i=0;i<7;i++){
 let x=-.415+i*.138,y=.038+.014*Math.sin(i*1.6);
 e(x,y,.067,.025,'#386d77');e(x,y+.005,.059,.02,'#fae8bc');e(x,y+.005,.044,.013,'#538fa0');
 p([[x-.017,y+.058],[x,y+.102],[x+.017,y+.058],[x+.014,y+.044],[x,y+.036],[x-.016,y+.044]],'#d9f3e7');
}
}});


