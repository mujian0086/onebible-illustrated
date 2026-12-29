// OneBible • prop/ten-lots
BS.assets.define('prop/ten-lots',{draw(g){
 const K=BS.chapterRecipe.recipes;
 const p=(a,c)=>K.p(g,a,c),r=(x,y,w,h,c)=>p([[x,y],[x+w,y],[x+w,y+h],[x,y+h]],c),e=(x,y,a,b,c)=>K.oval(g,x,y,a,b,c),line=(a,c,lw=.008)=>g.polyline(a,{stroke:c,lw,flat:true});
 // One to nine in Nehemiah 11:1. An abstract key rather than an antique reconstruction.
for(let i=0;i<10;i++){
 const x=i?-.09+(i-1)%3*.186:-.358,y=i?.077+Math.floor((i-1)/3)*.164:.241;
 e(x,y-.012,.073,.073,i?'#875233':'#183d36');
 e(x,y,.073,.073,i?'#c58049':'#2e6d57');
 e(x,y+.016,.021,.023,i?'#fae0a0':'#fff3cc');
 p([[x-.039,y-.035],[x-.034,y-.016],[x-.012,y-.005],[x+.012,y-.005],[x+.034,y-.016],[x+.039,y-.035]],i?'#ffe0a1':'#fff3cc');
}
line([[-.214,.015],[-.214,.47]],'#946a43',.008);
}});


