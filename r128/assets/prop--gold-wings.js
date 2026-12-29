// OneBible • prop/gold-wings
BS.assets.define('prop/gold-wings',{draw(g){
 const K=BS.chapterRecipe.recipes;
 const p=(a,c)=>K.p(g,a,c),r=(x,y,w,h,c)=>p([[x,y],[x+w,y],[x+w,y+h],[x,y+h]],c),e=(x,y,a,b,c)=>K.oval(g,x,y,a,b,c),line=(a,c,lw=.008)=>g.polyline(a,{stroke:c,lw,flat:true});
 // Two matching 10-cubit spans within a 20-cubit space. Details of the figures are inferred.
 r(-.495,.011,.99,.02,'#ad6e27');
 for(const x of [-.481,.467])r(x,.022,.014,.53,'#ebba54');
 for(const x of [-.234,.234]){
  for(const d of [-1,1]){
   p([[x,.266],[x+d*.233,.354],[x+d*.233,.5],[x+d*.122,.477],[x,.41]],'#ac691e');
   for(let i=0;i<7;i++){
    const k=i*.026; p([[x,.342-i*.011],[x+d*(.229-k),.49-.017*i],[x+d*(.234-k),.451-.019*i],[x,.285]],i%2?'#e7a336':'#ffd372');
   }
  }
  p([[x-.061,.07],[x-.035,.293],[x,.355],[x+.035,.293],[x+.061,.07]],'#d59225');
  p([[x-.026,.07],[x-.021,.272],[x,.355],[x+.021,.267],[x+.029,.07]],'#ffda75');
  e(x,.376,.045,.046,'#f8bf47');e(x-.008,.389,.025,.025,'#ffe992');
  r(x-.078,.03,.156,.04,'#8a5524');r(x-.072,.061,.144,.014,'#eec669');
 }
}});


