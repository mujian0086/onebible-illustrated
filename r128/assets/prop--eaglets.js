// OneBible • prop/eaglets
// Eaglets sheltered among crossed strands of straw.
BS.assets.define('prop/eaglets',{draw(g){
 const K=BS.chapterRecipe.recipes,fill=(pts,c)=>K.p(g,pts,c);
 K.oval(g,0,.314,.481,.111,'#8b532d');K.oval(g,0,.31,.418,.087,'#46322a');
 for(const sign of [-1,1]){
  const x=.165*sign,y=sign>0?.493:.455;
  K.oval(g,x,y-.151,.155,.142,'#988578');
  K.oval(g,x,y,.122,.115,'#ede3bd');
  fill([[x+.076*sign,y],[x+.23*sign,y+.08],[x+.131*sign,y-.036]],'#cf7d32');
  K.oval(g,x+.024*sign,y+.027,.023,.023,'#31231e');
 }
 fill([[-.49,.326],[-.19,.267],[.131,.258],[.49,.32],[.326,.063],[.058,.011],[-.231,.033],[-.406,.158]],'#744526');
 for(let i=0;i<26;i++){
  const s=i%2?1:-1,x=((i*7)%25-12)*.028,y=.086+(i%5)*.032+.39*x*x;
  g.polyline([[x-.14*s,y+.079],[x+.03*s,y-.011],[x+.106*s,y+.017]],{stroke:['#c18b46','#e5b968','#8f5d39'][i%3],lw:.018,flat:true});
 }
}});


