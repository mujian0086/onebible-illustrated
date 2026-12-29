// OneBible • prop/blossoming-rod
// One continuous staff. Small buds, open blossoms and ripe almonds on the same wood.
BS.assets.define('prop/blossoming-rod',{draw(g){
 const K=BS.chapterRecipe.recipes,branch=(pts,w)=>g.polyline(pts,{stroke:'#603a22',lw:w,flat:true});
 branch([[-.027,0],[-.012,.46],[.003,.68],[-.031,.83],[-.018,.93]],.026);
 branch([[-.017,.44],[.116,.59],[.163,.77]],.016);
 branch([[0,.59],[-.156,.67],[-.205,.79]],.015);
 branch([[-.02,.81],[.096,.87],[.14,.978]],.011);
 for(const [x,y,f]of [[.08,.55,1],[-.146,.675,-1],[-.038,.794,-1],[.113,.615,1],[.08,.867,-1]]){
  K.p(g,[[x,y],[x+f*.031,y+.069],[x+f*.108,y+.091],[x+f*.07,y+.017]],'#6d8d54');
 }
 for(const [x,y]of [[-.03,.95],[-.203,.803],[.17,.794],[.085,.59]]){
  for(let i=0;i<5;i++){
   const a=i*2*Math.PI/5;
   K.oval(g,x+.036*Math.cos(a),y+.035*Math.sin(a),.025,.028,i%2?'#ffebdc':'#fffcf0');
  }
  K.oval(g,x,y,.016,.016,'#c07c32');
 }
 for(const [x,y]of [[.15,.981],[.087,.884],[-.157,.709]])K.oval(g,x,y,.023,.035,'#f7b3a5');
 for(const [x,y]of [[-.14,.633],[-.068,.589],[.123,.536]]){
  K.oval(g,x,y,.036,.061,'#704022');
  K.oval(g,x+.003,y+.006,.029,.055,'#dda05a');
  K.oval(g,x-.008,y+.012,.009,.039,'#f5c983');
 }
}});


