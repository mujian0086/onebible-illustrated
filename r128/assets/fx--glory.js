// OneBible • fx/glory
/* Original isolated scene layer; story assignment and literal readings are external. */
(function(){BS.assets.define('fx/glory',{draw:function(g,x,y,o){var p=o.opts||{},a=Number(o.alpha==null?1:o.alpha);a=Number.isFinite(a)?Math.max(0,Math.min(1,a)):0;if(!a)return;
var still=!!(o.still||p.reducedMotion),t=still?0:((Number(g.t)||0)%108),s=Math.sin(t*.65);
var w=Math.max(2,Math.min(12,Number(p.width)||8)),h=Math.max(.8,Math.min(5,Number(p.height)||3.6));
g.push().translate(x,y).scale(w/8,h/3.6);
function C(q,c,u){g.curve(q,{fill:c,flat:true,alpha:a*u},true);}
function P(q,c,u){g.poly(q,{fill:c,flat:true,alpha:a*u});}
function L(q,c,u,lw){g.curve(q,{stroke:c,lw:lw,flat:true,alpha:a*u});}
function E(x,y,r,h,c,a){var q=[];for(var i=0;i<11;i++){var f=i/11*6.2832;q.push([x+Math.cos(f)*r,y+Math.sin(f)*h]);} C(q,c,a);}
function N(j,k){var e=Math.sin(j*131.97+k*47.72)*2134.412;return e-Math.floor(e);}

for(var i=0;i<7;i++){var e=i*.10;
 C([[-3.28+e,3.58],[-2.40,3.11+e],[-1.30,2.86+e],[-.22,2.77+e],[1.17,2.87+e],[2.38,3.09+e],[3.16-e,3.63],[2.77,3.71],[1.37,3.38+e],[-.08,3.31+e],[-1.40,3.41+e],[-2.61,3.72]],i%2?'#ffe8b8':'#f5cf86',.14);
}
P([[-3.21,3.59],[-2.62,3.37],[-2.1,3.18],[-1.44,2.53+s*.022],[-2.39,2.81],[-2.91,3.03]],'#f2d48e',.21);
P([[1.62,3.35],[2.05,3.31],[2.62,2.91],[3,2.54-s*.03],[2.41,2.67],[1.88,3.11]],'#ffe3a6',.23);
for(var i=0;i<11;i++){var xx=-3+N(i,1)*6,yy=2.72+N(i,2)*.68+.025*s;E(xx,yy,.025+N(i,3)*.031,.018,'#fff2ca',.32);}
g.pop();}});})();


