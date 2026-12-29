// OneBible • prop/stale-bread
// Old loaves and the patchy surface mentioned in Joshua 9.
BS.assets.define('prop/stale-bread',{draw(g){
 const K=BS.chapterRecipe.recipes;
 for(const [x,y]of [[-.17,.22],[.115,.18],[-.074,.105]]){
  K.oval(g,x,y,.319,.096,'#7a5234');K.oval(g,x,y+.032,.308,.079,'#c49760');
  for(let i=0;i<13;i++){const a=i*7.42;K.oval(g,x+.214*Math.cos(a),y+.051+.032*Math.sin(a),.021+(i%3)*.016,.017,i%3?'#836c42':'#637052');}
 }
}});


