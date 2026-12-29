// OneBible • animal/flame-horse
// OneBible • animal/flame-horse
/* R6; shared walking legs with species-specific cutout silhouettes. */
(function(){ var K=BS.assetKit; BS.assets.define('animal/flame-horse',{terms:{zh:['马']},draw:function(g,x,y,o){
 var p=o.opts||{},h=p.h||1.40,f=o.facing<0?-1:1,hy=p.graze?.55:1.26,hx=p.graze?.60:.62,body=p.color||'#e58432', dark='#a94320',tw=o.moving?Math.sin(o.ph||0)*.08:0;
 g.push().translate(x,y).scale(f*h,h);
 g.poly([[-.41,.92],[-.54,.99],[-.67,.88],[-.62,.72],[-.72+tw,.46],[-.83+tw,.34],[-.78+tw,.53],[-.77+tw,.72],[-.72,.93],[-.58,1.02]],{fill:dark,flat:true});
 g.pop();
 K.quad(g,x,y,{h:h,leg:.67,fat:.24,color:body,dark:dark,headColor:'#eb9142',headL:.17,muzzle:'#f7ca79',neck:.09,mane:'#ffcc6c',facing:f,ph:o.ph,moving:o.moving,seed:o.seed,graze:!!p.graze});
 g.push().translate(x,y).scale(f*h,h);
 if(!p.graze)g.poly([[.34,1.03],[.48,1.25],[.569,1.36],[.65,1.345],[.60,1.22],[.49,1.105],[.41,.91]],{fill:body,flat:true});
 g.poly([[hx-.04,hy+.041],[hx-.08,hy+.175],[hx-.029,hy+.157],[hx+.013,hy+.083]],{fill:dark,flat:true});
 g.poly([[hx+.028,hy+.059],[hx+.044,hy+.174],[hx+.078,hy+.125],[hx+.069,hy+.053]],{fill:body,flat:true});
 g.pop();
}}); })();




