// OneBible • prop/arm-band
BS.assets.define('prop/arm-band',{draw(g){
 const K=BS.chapterRecipe.recipes;
 for(const [r,c] of [[.41,'#814d25'],[.372,'#d69632'],[.33,'#ffe88d'],[.286,'#91561e']]){
 const pts=Array.from({length:25},(_,i)=>[Math.cos(i*Math.PI/12)*r,.311+Math.sin(i*Math.PI/12)*r*.65]);
 g.polyline(pts,{stroke:c,lw:.061,flat:true});}
 for(let i=0;i<7;i++){const a=i*.34+.52;K.oval(g,.35*Math.cos(a),.31-.223*Math.sin(a),.033,.032,i%2?'#f8f4ae':'#8b412f');}
}});


