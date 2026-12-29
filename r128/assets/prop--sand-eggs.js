// OneBible • prop/sand-eggs
BS.assets.define('prop/sand-eggs',{draw(g){
 const K=BS.chapterRecipe.recipes;
 const p=(a,c)=>K.p(g,a,c),r=(x,y,w,h,c)=>p([[x,y],[x+w,y],[x+w,y+h],[x,y+h]],c),e=(x,y,a,b,c)=>K.oval(g,x,y,a,b,c),line=(a,c,lw=.008)=>g.polyline(a,{stroke:c,lw,flat:true});
  e(.01,.051,.479,.049,'#ba8c50');for(const [x,y,r0]of [[-.16,.183,.134],[.134,.17,.122],[.316,.124,.088],[-.346,.119,.097],[.014,.143,.117]]){
 e(x,y,r0,r0*1.22,'#bba17b');e(x-.01,y+.012,r0*.89,r0*1.12,'#ead8b0');e(x-.032,y+.047,r0*.51,r0*.57,'#fff0c4');e(x+.032,y+.005,.011,.007,'#bb996b')}
 for(let i=0;i<27;i++)e(-.435+i*.034,.034+.017*Math.sin(i*12),.024,.009,i%2?'#b89158':'#e3b367')
}});


