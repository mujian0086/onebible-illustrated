// OneBible • prop/balance
// Paired market pans. Horizontal beam with suspension cords.
BS.assets.define('prop/balance',{draw(g){
 const K=BS.chapterRecipe.recipes,p=(pts,c)=>K.p(g,pts,c),l=(pts,w,c)=>g.polyline(pts,{stroke:c,lw:w,flat:true});
 const dark='#483127',gold='#cc9751';
 K.oval(g,0,.032,.227,.035,dark);
 p([[-.174,.041],[-.081,.106],[-.044,.121],[-.03,.766],[.03,.766],[.044,.121],[.081,.106],[.174,.041]],gold);
 p([[-.016,.12],[-.017,.75],[.004,.75],[.004,.12]],'#fae0a2');
 p([[-.384,.653],[-.383,.692],[0,.734],[.386,.69],[.38,.653],[0,.668]],dark);
 l([[-.37,.669],[0,.705],[.37,.669]],.013,gold);
 for(const f of [-1,1]){
  const x=f*.333;
  l([[x-.152,.284],[x,.662],[x+.152,.284]],.011,dark);l([[x,.656],[x,.257]],.008,dark);
  p([[x-.164,.3],[x-.118,.22],[x-.044,.192],[x+.044,.192],[x+.12,.22],[x+.164,.3]],'#96522d');
  p([[x-.141,.284],[x-.092,.227],[x+.012,.208],[x+.095,.225],[x+.13,.29]],gold);
  K.oval(g,x,.299,.171,.027,'#f0b761');K.oval(g,x,.303,.148,.019,'#5b3d2b');
 }
 K.oval(g,0,.701,.046,.047,dark);K.oval(g,0,.701,.028,.028,'#ffce74');
}});


