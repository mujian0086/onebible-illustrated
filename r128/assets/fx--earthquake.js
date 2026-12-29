// OneBible • fx/earthquake
/* Original isolated scene layer; story assignment and literal readings are external. */
(function(){BS.assets.define('fx/earthquake',{draw:function(g,x,y,o){var p=o.opts||{},a=Number(o.alpha==null?1:o.alpha);a=Number.isFinite(a)?Math.max(0,Math.min(1,a)):0;if(!a)return;
var still=!!(o.still||p.reducedMotion),t=still?0:((Number(g.t)||0)%108),s=Math.sin(t*.65);
var w=Math.max(2,Math.min(12,Number(p.width)||8)),h=Math.max(.8,Math.min(5,Number(p.height)||3.6));
g.push().translate(x,y).scale(w/8,h/3.6);
function C(q,c,u){g.curve(q,{fill:c,flat:true,alpha:a*u},true);}
function P(q,c,u){g.poly(q,{fill:c,flat:true,alpha:a*u});}
function L(q,c,u,lw){g.curve(q,{stroke:c,lw:lw,flat:true,alpha:a*u});}
function E(x,y,r,h,c,a){var q=[];for(var i=0;i<11;i++){var f=i/11*6.2832;q.push([x+Math.cos(f)*r,y+Math.sin(f)*h]);} C(q,c,a);}
function N(j,k){var e=Math.sin(j*131.97+k*47.72)*2134.412;return e-Math.floor(e);}

P([[-3.98,.64],[-2.64,.61],[-1.42,.59],[-.81,.67],[-.33,.54],[-.14,.31],[.12,.26],[.30,.41],[.55,.44],[.71,.62],[1.16,.59],[1.58,.62],[2.68,.63],[3.98,.60],[3.98,-.05],[-3.98,-.05]],'#a79479',.56);
P([[-.81,.67],[-.33,.54],[-.14,.31],[.12,.26],[.30,.41],[.55,.44],[.71,.62],[.63,.31],[.51,.29],[.33,.11],[.20,.08],[.07,-.05],[-.06,-.05],[-.15,.11],[-.31,.12],[-.50,.42]],'#71665a',.70);
L([[-1.55,.59],[-1.61,.42],[-1.84,.35],[-1.95,.18]],'#7c7162',.58,.038);
L([[1.14,.59],[.99,.47],[1.06,.34],[.93,.15]],'#847967',.49,.035);
for(var j=0;j<3;j++){var q=j*.18,U=.025*Math.sin(t*.58+j);
 C([[-2.3,.77+q],[-1.26,.86+q+U],[-.30,.90+q],[.4,.80+q],[1.8,.87+q],[2.61,.69+q],[1.61,.66+q],[.56,.67+q],[-.21,.73+q],[-1.39,.74+q]],'#d4c3a4',.29-j*.051);
}
g.pop();}});})();


