// OneBible • prop/earrings
// Loose hoops on a spread cloth.
BS.assets.define('prop/earrings',{draw(g){
 const K=BS.chapterRecipe.recipes;
 K.p(g,[[-.495,.353],[.412,.312],[.5,.029],[-.451,.004]],'#8c4742');
 K.p(g,[[-.495,.353],[.412,.345],[.46,.071],[-.412,.032]],'#b16b50');
 for(let i=0;i<7;i++){
  const x=(i-3)*.109,y=.138+(i%2)*.103,s=.07+(i%3)*.006;
  const q=Array.from({length:16},(_,j)=>[x+s*Math.cos(j*.38),y+s*.77*Math.sin(j*.38)]);
  g.polyline(q,{stroke:'#714324',lw:.033,flat:true});g.polyline(q,{stroke:'#f8cb70',lw:.021,flat:true});
  K.oval(g,x-.037,y+.048,.018,.012,'#fff1a4');
 }
}});


