// OneBible • prop/twenty-loaves
BS.assets.define('prop/twenty-loaves',{draw(g){
 const K=BS.chapterRecipe.recipes;
 const p=(a,c)=>K.p(g,a,c),r=(x,y,w,h,c)=>p([[x,y],[x+w,y],[x+w,y+h],[x,y+h]],c),e=(x,y,a,b,c)=>K.oval(g,x,y,a,b,c),line=(a,c,lw=.008)=>g.polyline(a,{stroke:c,lw,flat:true});
 for(let i=0;i<20;i++){
 let x=-.39+i%5*.195,y=.071+Math.floor(i/5)*.123;
 e(x,y,.089,.051,'#87431e');e(x-.002,y+.008,.088,.049,'#ba682b');e(x,y+.017,.079,.043,'#e4ad5b');
 for(let j=-1;j<2;j++)line([[x+j*.029-.012,y+.001],[x+j*.029+.009,y+.039]],'#fff1c1',.009)
}
}});


