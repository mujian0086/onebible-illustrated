// OneBible • prop/honey
// Hexagonal wax cells and amber drops, for passages about honey.
BS.assets.define('prop/honey',{draw(g){
 const K=BS.chapterRecipe.recipes;
 for(let j=0;j<3;j++)for(let i=0;i<5-j;i++){
  const x=(i-2+.5*j)*.187,y=.452-j*.159;
  for(const a of [.119,.085]){
   K.p(g,Array.from({length:6},(_,n)=>[x+a*Math.sin(n*Math.PI/3),y+a*Math.cos(n*Math.PI/3)]),a>.1?'#f5c24f':(i+j)%3?'#b86a1e':'#de8a1d');
  }
  K.oval(g,x-.024,y+.042,.035,.012,'#ffe2a0');
 }
 for(const x of [-.19,.029]){K.p(g,[[x-.045,.046],[x,.17],[x+.045,.046]],'#ec9c24');K.oval(g,x,.04,.045,.04,'#ec9c24');}
}});


