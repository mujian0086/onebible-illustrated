// OneBible • animal/mule
/* R26; separate anatomy, motion only when requested; artwork other than indicated relative scale. */
(function(){var K=BS.assetKit;
function legs(g,bx,height,w,swing,hock,far,near,foot){
 for(var i=0;i<4;i++){
  var q=bx[i],s=(i%2?-1:1)*swing, front=i>=2, k=front?hock:-(hock+.018), col=i%2?far:near;
  g.poly([[q-w,height],[q+w,height-.023],[q+w*.72+s*.18,height*.63],[q+w*.37+k+s*.51,height*.29],[q+w*.33+s,.072],[q+w*.87+s,.040],[q+w*.78+s,0],[q-w*.57+s,0],[q-w*.49+s,.078],[q-w*.72+k+s*.45,height*.28],[q-w*.88+s*.14,height*.61]],{fill:col,flat:true});
  g.poly([[q-w*.59+s,.04],[q+w*.87+s,.040],[q+w*.78+s,0],[q-w*.57+s,0]],{fill:foot,flat:true});
 }
}
BS.assets.define('animal/mule',{draw:function(g,x,y,o){
 var p=o.opts||{},h=p.h||1.37,f=o.facing<0?-1:1,gz=!!p.graze,ph=o.ph||0,a=gz?.52:1.14,b=gz?.61:.63;
 var tail=o.moving?Math.sin(ph)*.047:0;
 g.push().translate(x,y).scale(f*h,h);
 g.curve([[-.461,.778],[-.581,.793],[-.619,.675],[-.59+tail,.514],[-.598+tail,.336],[-.557+tail,.28],[-.525+tail,.353],[-.557+tail,.473],[-.552,.6],[-.506,.746]],{fill:'#584c3d',flat:true},true);
 g.pop();
 K.quad(g,x,y,{h:h,leg:.66,fat:.211,color:'#a89273',dark:'#5f5345',headColor:'#9d8971',headL:.235,muzzle:'#c1ac8c',neck:.006,mane:'#584a3b',facing:f,ph:o.ph,moving:o.moving,seed:o.seed,graze:gz});
 g.push().translate(x,y).scale(f*h,h);
 g.poly([[-.518,.783],[-.351,.881],[-.179,.872],[.076,.862],[.296,.894],[.42,.841],[.35,.759],[.095,.756],[-.16,.731],[-.385,.742]],{fill:'#af9877',flat:true});
 if(!gz){
  g.poly([[.271,.867],[.446,1.128],[.578,1.226],[.625,1.178],[.56,1.061],[.467,.919],[.411,.81],[.305,.788]],{fill:'#a89277',flat:true});
  g.poly([[.271,.851],[.395,1.055],[.484,1.176],[.502,1.245],[.548,1.237],[.581,1.216],[.522,1.146],[.442,1.036],[.335,.859]],{fill:'#594d42',flat:true});
 }
 g.poly([[b-.04,a+.057],[b-.099,a+.252],[b-.127,a+.366],[b-.088,a+.351],[b-.007,a+.235],[b+.025,a+.097]],{fill:'#736552',flat:true});
 g.poly([[b+.035,a+.071],[b+.045,a+.276],[b+.081,a+.363],[b+.113,a+.328],[b+.12,a+.197],[b+.091,a+.091]],{fill:'#92826c',flat:true});
 g.poly([[b+.057,a+.157],[b+.065,a+.271],[b+.084,a+.336],[b+.094,a+.311],[b+.096,a+.2],[b+.083,a+.139]],{fill:'#574b3c',flat:true});
 g.poly([[b+.105,a+.002],[b+.226,a-.02],[b+.241,a-.081],[b+.182,a-.116],[b+.079,a-.087],[b+.043,a-.044]],{fill:'#cbb695',flat:true});
 g.ellipse(b+.224,a-.066,.02,.018,{fill:'#594839',flat:true});
 g.circle(b+.077,a+.018,.016,{fill:'#47382d',flat:true});
 g.pop();
}});})();


