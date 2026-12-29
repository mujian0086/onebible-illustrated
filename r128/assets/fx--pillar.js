// OneBible • fx/pillar
/* Original isolated scene layer; story assignment and literal readings are external. */
(function(){BS.assets.define('fx/pillar',{draw:function(g,x,y,o){var p=o.opts||{},a=Number(o.alpha==null?1:o.alpha);a=Number.isFinite(a)?Math.max(0,Math.min(1,a)):0;if(!a)return;
var still=!!(o.still||p.reducedMotion),t=still?0:((Number(g.t)||0)%108),s=Math.sin(t*.65);
var w=Math.max(2,Math.min(12,Number(p.width)||8)),h=Math.max(.8,Math.min(5,Number(p.height)||3.6));
g.push().translate(x,y).scale(w/8,h/3.6);
function C(q,c,u){g.curve(q,{fill:c,flat:true,alpha:a*u},true);}
function P(q,c,u){g.poly(q,{fill:c,flat:true,alpha:a*u});}
function L(q,c,u,lw){g.curve(q,{stroke:c,lw:lw,flat:true,alpha:a*u});}
function E(x,y,r,h,c,a){var q=[];for(var i=0;i<11;i++){var f=i/11*6.2832;q.push([x+Math.cos(f)*r,y+Math.sin(f)*h]);} C(q,c,a);}
function N(j,k){var e=Math.sin(j*131.97+k*47.72)*2134.412;return e-Math.floor(e);}

var night=p.variant==='night';
var base=(night?'#cb875f':'#b7bbc0'),edge=(night?'#ffd18a':'#e4e4d6'),dark=(night?'#976354':'#929e9f');
for(var j=0;j<6;j++){var q=j*.096,ds=.028*Math.sin(t*.62+j);
 C([[-.46-q,.25],[-.35-q,1.12],[-.54-q,1.58],[-.47-q,2.05],[-.58-q,2.42],[-.24-q,2.72],[-.30-q,3.05],[.07,3.51],[.52+q,3.4],[.57+q,3.09],[.74+q,2.79],[.62+q,2.27],[.45+q,1.87],[.59+q,1.51],[.35+q,1.02],[.45+q,.35+ds]],base,.24-j*.023);
}
L([[-.18,.47],[-.06,1.09],[-.18,1.53],[-.12,1.92],[-.24,2.41],[-.08,2.72],[.01,2.91],[.10+s*.033,3.21]],edge,.73,.19);
L([[.27,.68],[.23,1.07],[.35,1.51],[.16,1.99],[.37,2.33],[.31,2.72],[.48,3.00]],dark,.41,.17);
E(.02,.24,1.03,.092,base,.28); L([[-.12,1.05],[-.17+s*.09,1.49],[-.15+s*.11,1.93],[-.31+s*.09,2.22]],edge,.45,.15);
g.pop();}});})();


