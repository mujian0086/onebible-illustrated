// OneBible • fx/whirlwind
/* Original isolated scene layer; story assignment and literal readings are external. */
(function(){BS.assets.define('fx/whirlwind',{draw:function(g,x,y,o){var p=o.opts||{},a=Number(o.alpha==null?1:o.alpha);a=Number.isFinite(a)?Math.max(0,Math.min(1,a)):0;if(!a)return;
var still=!!(o.still||p.reducedMotion),t=still?0:((Number(g.t)||0)%108),s=Math.sin(t*.65);
var w=Math.max(2,Math.min(12,Number(p.width)||8)),h=Math.max(.8,Math.min(5,Number(p.height)||3.6));
g.push().translate(x,y).scale(w/8,h/3.6);
function C(q,c,u){g.curve(q,{fill:c,flat:true,alpha:a*u},true);}
function P(q,c,u){g.poly(q,{fill:c,flat:true,alpha:a*u});}
function L(q,c,u,lw){g.curve(q,{stroke:c,lw:lw,flat:true,alpha:a*u});}
function E(x,y,r,h,c,a){var q=[];for(var i=0;i<11;i++){var f=i/11*6.2832;q.push([x+Math.cos(f)*r,y+Math.sin(f)*h]);} C(q,c,a);}
function N(j,k){var e=Math.sin(j*131.97+k*47.72)*2134.412;return e-Math.floor(e);}

for(var i=0;i<11;i++){var yy=.37+i*.252, xx=.38+Math.sin(i*.35)*.46,ww=(.22+i*.13)*(i%2?.93:1.10),ds=.032*Math.sin(t+i);
 L([[xx-ww,yy], [xx-ww*.55,yy+.094+ds], [xx+.02,yy+.106], [xx+ww*.55,yy+.045], [xx+ww,yy-.031-ds]],i%3?'#a9997d':'#e8cfa7',.56,.023+i*.009);
 if(i>2)L([[xx+ww*.18,yy-.09],[xx+ww*.68,yy-.05],[xx+ww*.78,yy+.03]],'#b1ac99',.51,.040);
}
for(var i=0;i<38;i++){var yy=.26+N(i,4)*2.49,ww=.31+yy*.38,xx=.52+Math.sin(i*13+t*.52)*ww;E(xx,yy,.013+N(i,8)*.031,.017,i%3?'#ad9b80':'#e2c3a1',.47);}
L([[-1.86,.28],[-1.06,.23],[.06,.26],[1.06,.25],[2.05,.36]],'#b09a7a',.42,.06);
g.pop();}});})();


