// OneBible • prop/temple-vessels
BS.assets.define('prop/temple-vessels',{draw(g){
 const K=BS.chapterRecipe.recipes;
 const p=(a,c)=>K.p(g,a,c),r=(x,y,w,h,c)=>p([[x,y],[x+w,y],[x+w,y+h],[x,y+h]],c),e=(x,y,a,b,c)=>K.oval(g,x,y,a,b,c),line=(a,c,lw=.008)=>g.polyline(a,{stroke:c,lw,flat:true});
 const gold=['#835325','#c28b35','#f2c961','#fff1a1'],silver=['#566477','#95a3aa','#d5d8d1','#fff6df'];
// Broad platters behind the nested bowls, shown in pairs to distinguish the metals.
for (const [x,y,s,c]of [[-.19,.29,.264,gold],[.228,.288,.236,silver]]) {
 e(x,y,s,s*.98,c[0]);e(x,y+.024,s*.978,s*.94,c[2]);
 e(x,y+.023,s*.84,s*.79,c[1]);e(x,y+.023,s*.742,s*.687,c[3]);e(x,y+.02,s*.671,s*.63,c[1]);
 for(let i=0;i<22;i++){let a=i*2*Math.PI/22;e(x+s*.904*Math.sin(a),y+.024+s*.856*Math.cos(a),.009,.009,c[3])}
}
for(const [x,y,w,c]of [[-.286,.062,.19,silver],[.264,.026,.191,gold],[.003,.011,.175,silver]]) {
 r(x-w*.44,y,w*.88,.032,c[0]);r(x-w*.44,y+.018,w*.88,.018,c[2]);
 for(let i=0;i<(x>0?3:2);i++){
  let b=y+.032+i*.045;
  p([[x-w*.36,b],[x-w*.78,b+.046],[x-w,b+.13],[x+w,b+.13],[x+w*.78,b+.046],[x+w*.34,b]],c[0]);
  p([[x-w*.25,b+.014],[x-w*.71,b+.052],[x-w*.86,b+.11],[x+w*.7,b+.11],[x+w*.53,b+.06],[x+w*.15,b+.014]],c[1]);
  p([[x-w*.2,b+.023],[x-w*.61,b+.061],[x-w*.7,b+.115],[x-w*.41,b+.115]],c[2]);
  e(x,b+.134,w,.038,c[3]);e(x,b+.134,w*.91,.024,c[0]);
 }
}
}});


