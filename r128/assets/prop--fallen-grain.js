// OneBible • prop/fallen-grain
BS.assets.define('prop/fallen-grain',{draw(g){
 const K=BS.chapterRecipe.recipes;
 for(let i=0;i<3;i++){
  const fx=-.48+i*.09,fy=.04+i*.052,s=i===1?-.073:.128;
  g.polyline([[fx,fy],[fx+.68,fy+s*.81]],{stroke:'#906226',lw:.019,flat:true});
  for(let j=0;j<6;j++){
   const x=fx+.48+j*.043,y=fy+(j*.055+.58)*s;
   for(const a of [-1,1]){
    K.p(g,[[x-.048,y],[x+.006,y+a*.045],[x+.097,y+a*.056+s*.1],[x+.045,y]],a>0?'#f9ca54':'#c48632');
    g.polyline([[x+.03,y],[x+.128,y+a*.081+s*.12]],{stroke:'#aa732c',lw:.008,flat:true});
   }
  }
 }
}});


