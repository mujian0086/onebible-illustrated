// OneBible • prop/weeping-willow
BS.assets.define('prop/weeping-willow',{draw(g){
 const K=BS.chapterRecipe.recipes;
 K.p(g,[[-.116,0],[-.059,.156],[-.031,.498],[-.199,.705],[-.054,.621],[.013,.593],[.166,.739],[.097,.55],[.038,.443],[.071,.069],[.138,.02]],'#705340');
 K.p(g,[[-.049,.03],[-.015,.452],[.011,.39],[.007,.037]],'#a88158');
 for(let i=-4;i<=4;i++){
  const x=i*.084,y=.841-Math.abs(i)*.038;K.oval(g,x*.81,y,.141,.105,i%3?'#748052':'#516744');
  for(let j=-1;j<=1;j++){
   const d=i<0?-1:1,m=x+j*.032,h=.11+.108*Math.abs(i)+Math.sin(j+i)*.059;
   g.polyline([[m*.72,y+.03],[m,y-.066],[m+d*.028,y-h*.5],[m+d*.01,y-h]],{stroke:['#879555','#63794c','#b3b566'][1+j],lw:.026,flat:true});
  }
 }
}});


