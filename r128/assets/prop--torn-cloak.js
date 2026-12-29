// OneBible • prop/torn-cloak
BS.assets.define('prop/torn-cloak',{draw(g){
 const K=BS.chapterRecipe.recipes;
 const hem=[[.046,.186],[-.009,.256],[.061,.345],[-.013,.392],[.038,.497],[-.028,.511],[.068,.606],[.031,.685]];
 for(const d of [1,-1]){
  const x=d*.101;
  K.p(g,[[x+.34*d,.164],...hem.map(([a,b])=>[x+a,b]),[x+.312*d,.69],[x+.397*d,.203]],d>0?'#946446':'#ba845b');
  for(const j of [.221,.253,.616])g.polyline([[x+.069*d,j],[x+.34*d,j-.02]],{stroke:'#ffe0a0',lw:.015,flat:true});
  for(let j=0;j<8;j++)g.polyline([[x+.058*d+j*d*.038,.21],[x+.048*d+j*d*.041,.118+.021*Math.sin(j)]],{stroke:'#ecc990',lw:.01,flat:true});
 }
}});


