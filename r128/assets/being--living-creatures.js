// OneBible • being/living-creatures
/* Original modular composition using stage-declared base art. No new identifiable sacred face. */
(function(){BS.assets.define('being/living-creatures',{draw:function(g,x,y,o){var p=o.opts||{},a=Number(o.alpha==null?1:o.alpha);a=Number.isFinite(a)?Math.max(0,Math.min(1,a)):0;if(!a)return;
var still=!!(o.still||p.reducedMotion),t=still?0:((Number(g.t)||0)%108),s=Math.sin(t*.65);
var w=Math.max(2,Math.min(12,Number(p.width)||8)),h=Math.max(.8,Math.min(5,Number(p.height)||3.6));
g.push().translate(x,y).scale(w/8,h/3.6);
function C(q,c,u){g.curve(q,{fill:c,flat:true,alpha:a*u},true);}
function P(q,c,u){g.poly(q,{fill:c,flat:true,alpha:a*u});}
function L(q,c,u,lw){g.curve(q,{stroke:c,lw:lw,flat:true,alpha:a*u});}
function E(x,y,r,h,c,a){var q=[];for(var i=0;i<11;i++){var f=i/11*6.2832;q.push([x+Math.cos(f)*r,y+Math.sin(f)*h]);} C(q,c,a);}
function N(j,k){var e=Math.sin(j*131.97+k*47.72)*2134.412;return e-Math.floor(e);}
var priorT=g.t;if(still)g.t=0;
var f=.033*s,v=p.variant==='ezekiel';
function wing(x,y,facing,q){
 C([[x,y],[x+facing*.25,y+.25],[x+facing*.62,y+.48+q],[x+facing*.83,y+.66+q],[x+facing*.67,y+.34],[x+facing*.54,y+.21],[x+facing*.25,y+.04]],'#c7ab83',.73);
 L([[x+facing*.08,y+.11],[x+facing*.30,y+.24],[x+facing*.52,y+.43+q],[x+facing*.71,y+.52+q]],'#efdfb6',.65,.040);
}
if(v){
 for(var i=0;i<4;i++){var xx=-2.66+i*1.75,y=1.31+.08*Math.cos(i);
  wing(xx-.08,y+.63,-1,f);wing(xx+.08,y+.63,1,-f);
  wing(xx-.03,y+.92,-1,-f/2);wing(xx+.03,y+.92,1,f/2);
  P([[xx-.12,y+.02],[xx-.16,y+.62],[xx-.12,y+.89],[xx+.14,y+.89],[xx+.17,y+.61],[xx+.12,y+.02]],'#b8a98e',.80);
  for(var k=0;k<4;k++){var u=k*1.5708,x=xx+Math.cos(u)*.21,h=y+1.22+Math.sin(u)*.16;
   E(x,h,.101,.075,['#b99671','#8f9081','#b8ab94','#a29787'][k],.74); }
 }
}else{
 BS.assets.draw(g,'animal/lion',-2.61,1.29,{still:true,seed:6,facing:1,scale:.82,opts:{h:.80}});
 BS.assets.draw(g,'animal/cattle',-.91,1.17,{still:true,seed:3,facing:1,scale:.63,opts:{h:1.0}});
 BS.figure(g,.86,1.09,{asset:'person/elder',face:'none',H:.95,still:true,pose:'stand',seed:2});
 BS.assets.draw(g,'animal/eagle',2.54,1.40+f,{facing:1,scale:.58,still:true});
 for(var u=0;u<4;u++){var xx=-2.61+u*1.72; wing(xx-.18,2.34,-1,f);wing(xx+.18,2.34,1,-f);}
}
g.t=priorT;g.pop();}});})();


