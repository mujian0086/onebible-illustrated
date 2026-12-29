// OneBible • fx/sun-standing
/* Original papercut symbolic effect, not a scene and not scientific evidence. */
(function(){BS.assets.define('fx/sun-standing',{draw:function(g,x,y,o){var p=o.opts||{},a=Number(o.alpha==null?1:o.alpha);a=Number.isFinite(a)?Math.max(0,Math.min(1,a)):0;if(!a)return;
var still=!!(o.still||p.reducedMotion),t=still?0:((Number(g.t)||0)%108),s=Math.sin(t*.65);
var w=Math.max(2,Math.min(12,Number(p.width)||8)),h=Math.max(.8,Math.min(5,Number(p.height)||3.6));
g.push().translate(x,y).scale(w/8,h/3.6);
function C(q,c,u){g.curve(q,{fill:c,flat:true,alpha:a*u},true);}
function P(q,c,u){g.poly(q,{fill:c,flat:true,alpha:a*u});}
function L(q,c,u,lw){g.curve(q,{stroke:c,lw:lw,flat:true,alpha:a*u});}
function E(x,y,r,h,c,a){var q=[];for(var i=0;i<11;i++){var f=i/11*6.2832;q.push([x+Math.cos(f)*r,y+Math.sin(f)*h]);} C(q,c,a);}
function N(j,k){var e=Math.sin(j*131.97+k*47.72)*2134.412;return e-Math.floor(e);}

var xx=.92,yy=2.91;
for(var i=0;i<3;i++){var d=i*.14;E(xx,yy,.49+d,.47+d,'#e6bd7a',.19);}
E(xx,yy,.40,.40,'#efcc85',.89);
E(xx-.06,yy+.05,.31,.32,'#f6dca6',.94);
for(var j=0;j<3;j++){var f=.17*Math.sin(t*.42+j),v=j*.19;
 L([[-4.10,2.64-v],[-3.56+f,2.67-v],[-3.03+f,2.74-v],[-2.41+f,2.68-v],[-1.85,2.66-v],[-1.04,2.74-v]],j%2?'#c6bda9':'#d4c8b1',.48,.038);}
 L([[-2.90,1.34],[-2.01,1.29],[-1.13,1.32],[-.48,1.29],[.23,1.34],[1.13,1.31],[2.38,1.33],[3.82,1.38]],'#b4ac97',.43,.033);
g.pop();}});})();


