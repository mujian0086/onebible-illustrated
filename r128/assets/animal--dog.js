// OneBible • animal/dog
/* R6; shared walking legs with species-specific cutout silhouettes. */
(function(){ var K=BS.assetKit; BS.assets.define('animal/dog',{terms:{zh:['狗']},draw:function(g,x,y,o){
 var p=o.opts||{},h=p.h||.48,f=o.facing<0?-1:1,hy=p.graze?.48:.76,hx=p.graze?.6:.62,body=p.color||'#9a724d', dark='#654936';
 g.push().translate(x,y).scale(f*h,h);
 g.poly([[-.45,.63],[-.66,.69],[-.82,.80],[-.84,.97],[-.71,.99],[-.685,.93],[-.754,.942],[-.767,.839],[-.621,.757],[-.47,.705]],{fill:body,flat:true});
 g.pop();
 K.quad(g,x,y,{h:h,leg:.60,fat:.15,color:body,dark:dark,headColor:'#9b7455',headL:.128,muzzle:'#7d604a',neck:-.34,facing:f,ph:o.ph,moving:o.moving,seed:o.seed,graze:!!p.graze});
 g.push().translate(x,y).scale(f*h,h);
 g.poly([[hx-.052,hy+.045],[hx-.022,hy+.25],[hx+.061,hy+.10]],{fill:dark,flat:true});
 g.poly([[hx+.061,hy+.058],[hx+.108,hy+.201],[hx+.144,hy+.124],[hx+.132,hy+.034]],{fill:body,flat:true});
 g.poly([[hx+.135,hy-.036],[hx+.237,hy-.038],[hx+.235,hy-.093],[hx+.171,hy-.10],[hx+.093,hy-.073]],{fill:'#89664a',flat:true});
 g.circle(hx+.223,hy-.051,.024,{fill:'#423529',flat:true});g.pop();
}}); })();


