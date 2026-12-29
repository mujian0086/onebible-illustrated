// OneBible • prop/dew
// Three beads of dew. Place over wool or either side of it.
BS.assets.define('prop/dew',{draw(g){
 const K=BS.chapterRecipe.recipes;
 for(let i=0;i<3;i++){
  const x=(i-1)*.341,y=(i%2)*.094;
  K.p(g,[[x-.129,y+.105],[x,y+.371],[x+.129,y+.105]],'#378599');
  K.oval(g,x,y+.109,.131,.124,'#378599');K.oval(g,x+.01,y+.125,.092,.092,'#7bbdc2');
  K.oval(g,x-.021,y+.158,.044,.039,'#e3f2e8');
 }
}});


