// OneBible • prop/hem
BS.assets.define('prop/hem',{draw(g){
 const K=BS.chapterRecipe.recipes;
 K.p(g,[[-.393,.059],[-.333,.447],[-.261,.402],[-.162,.513],[-.106,.427],[.102,.501],[.173,.366],[.345,.42],[.462,.095]],'#8b4139');
 for(const j of [.145,.19,.221])g.polyline([[-.368,j],[.01,j+.014],[.396,j+.033]],{stroke:'#cd9e59',lw:.019,flat:true});
 for(let j=0;j<14;j++)g.polyline([[-.332+j*.056,.118],[-.339+j*.056,.016+.017*Math.sin(j)]],{stroke:'#efba65',lw:.017,flat:true});
}});


