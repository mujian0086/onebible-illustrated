// OneBible • prop/mist-cycle
BS.assets.define('prop/mist-cycle',{draw(g){
 const K=BS.chapterRecipe.recipes;
 const p=(a,c)=>K.p(g,a,c),r=(x,y,w,h,c)=>p([[x,y],[x+w,y],[x+w,y+h],[x,y+h]],c),e=(x,y,a,b,c)=>K.oval(g,x,y,a,b,c),line=(a,c,lw=.008)=>g.polyline(a,{stroke:c,lw,flat:true});
  e(-.243,.087,.243,.045,'#5c9ca9');e(-.269,.096,.169,.017,'#afd0ca');
 for(let i=0;i<4;i++){
 const x=-.402+i*.087,h=i%2?.286:.306;line([[x,.117],[x+.02,.153],[x-.009,.189],[x+.031,h]],'rgba(235,241,220,.7)',.009);
 p([[x+.015,h-.009],[x+.04,h+.017],[x+.047,h-.019]],'#ebefd8')}
 for(let i=0;i<13;i++){let x=-.372+i*.059, y=.369+.015*Math.cos(i*7), s=.054+.014*Math.sin(i*8); e(x,y,s,s,'#d8e5e1'); e(x,y-.019,s,s*.72,i<6?'#bdd4ce':'#98b5bc')}
 for(let j=0;j<5;j++){let x=.067+j*.075;for(let m=0;m<3;m++){const y=.069+.081*m+.027*(j%2);line([[x,y],[x+.016,y+.04]],'#bedbdb',.009);e(x,y,.008,.011,'#cbe8e6')}}
 for(let j=0;j<4;j++){let x=.075+j*.103;e(x,.038,.074,.011,'#548594');e(x,.04,.044,.006,'#c3e0d6')}
}});


