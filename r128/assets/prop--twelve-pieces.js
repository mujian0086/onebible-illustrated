// OneBible • prop/twelve-pieces
BS.assets.define('prop/twelve-pieces',{draw(g){
 const K=BS.chapterRecipe.recipes;
 const p=(a,c)=>K.p(g,a,c),r=(x,y,w,h,c)=>p([[x,y],[x+w,y],[x+w,y+h],[x,y+h]],c),e=(x,y,a,b,c)=>K.oval(g,x,y,a,b,c),line=(a,c,lw=.008)=>g.polyline(a,{stroke:c,lw,flat:true});
 // Twelve remnants. Ten are singled out in the oracle, no graphic equation for the remainder.
 for(let j=0;j<12;j++){
  let x=-.481+.162*(j%6),y=.09+(j<6?.245:0),sel=j<10;
  let shape=[[x+.005,y],[x+.049,y+.009],[x+.07,y],[x+.121,y+.01],[x+.137,y+.005],[x+.131,y+.08],[x+.144,y+.141],[x+.131,y+.202],[x+.082,y+.21],[x+.059,y+.193],[x+.009,y+.211],[x+.014,y+.131],[x,y+.087]];
  p(shape.map(([a,b])=>[a+.005,b-.01]),'#683f32');p(shape,sel?'#366873':'#a68b74');
  for(let k of [.022,.032,.171])line([[x+.016,y+k],[x+.063,y+k-.004],[x+.127,y+k]],sel?'#ffdf88':'#ebd7b7',.004);
  p([[x+.067,y+.141],[x+.094,y+.11],[x+.067,y+.077],[x+.038,y+.11]],sel?'#f6c868':'#dec29b');
  e(x+.067,y+.109,.012,.012,sel?'#7a432a':'#896c58');
 }
}});


