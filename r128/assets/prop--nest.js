// OneBible • prop/nest
// Eggs sheltered among crossed strands of straw.
BS.assets.define('prop/nest',{draw(g){
 const K=BS.chapterRecipe.recipes,fill=(pts,c)=>K.p(g,pts,c);
 K.oval(g,0,.314,.481,.111,'#8b532d');K.oval(g,0,.31,.418,.087,'#46322a');
 for(let i=0;i<3;i++){
  const x=(i-1)*.209,y=.332+(i%2)*.057;
  K.oval(g,x,y,.103,.147,'#dccdac');K.oval(g,x+.012,y+.027,.086,.114,'#fcf1d3');
  K.oval(g,x+.038,y+.087,.021,.029,'#fff9d9');
  K.oval(g,x-.032,y+.013,.014,.009,'#b78c66');
 }
 fill([[-.49,.326],[-.19,.267],[.131,.258],[.49,.32],[.326,.063],[.058,.011],[-.231,.033],[-.406,.158]],'#744526');
 for(let i=0;i<26;i++){
  const s=i%2?1:-1,x=((i*7)%25-12)*.028,y=.086+(i%5)*.032+.39*x*x;
  g.polyline([[x-.14*s,y+.079],[x+.03*s,y-.011],[x+.106*s,y+.017]],{stroke:['#c18b46','#e5b968','#8f5d39'][i%3],lw:.018,flat:true});
 }
}});


