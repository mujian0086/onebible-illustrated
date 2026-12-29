// OneBible • fx/sinai-storm
/* Original isolated scene layer; story assignment and literal readings are external. */
(function(){BS.assets.define('fx/sinai-storm',{draw:function(g,x,y,o){var p=o.opts||{},a=Number(o.alpha==null?1:o.alpha);a=Number.isFinite(a)?Math.max(0,Math.min(1,a)):0;if(!a)return;
var still=!!(o.still||p.reducedMotion),t=still?0:((Number(g.t)||0)%108),s=Math.sin(t*.65);
var w=Math.max(2,Math.min(12,Number(p.width)||8)),h=Math.max(.8,Math.min(5,Number(p.height)||3.6));
g.push().translate(x,y).scale(w/8,h/3.6);
function C(q,c,u){g.curve(q,{fill:c,flat:true,alpha:a*u},true);}
function P(q,c,u){g.poly(q,{fill:c,flat:true,alpha:a*u});}
function L(q,c,u,lw){g.curve(q,{stroke:c,lw:lw,flat:true,alpha:a*u});}
function E(x,y,r,h,c,a){var q=[];for(var i=0;i<11;i++){var f=i/11*6.2832;q.push([x+Math.cos(f)*r,y+Math.sin(f)*h]);} C(q,c,a);}
function N(j,k){var e=Math.sin(j*131.97+k*47.72)*2134.412;return e-Math.floor(e);}

C([[-4.03,.55],[-2.42,.52],[-1.60,1.08],[-.74,1.41],[-.25,1.89],[.42,1.69],[.81,1.42],[1.14,1.21],[2.04,.80],[3.12,.66],[4.03,.60],[4.03,-.1],[-4.03,-.1]],'#8a8583',.72);
for(var i=0;i<6;i++){var j=i*.16,U=.047*Math.sin(t*.40+i*.706);
 C([[-4,1.99+j],[-3.38,1.80+j],[-2.53,1.91+j],[-1.54,2.22+j+U],[-.59,2.22+j+U],[.22,2.09+j],[1.45,2.23+j],[2.43,2.42+j],[3.26,2.40+j],[4,2.28+j],[4,2.53+j],[3.07,2.69+j],[2.38,2.71+j],[1.41,2.50+j],[.44,2.42+j],[-.38,2.50+j],[-1.49,2.51+j],[-2.52,2.15+j],[-3.48,2.03+j],[-4,2.30+j]],i%3?'#98949a':'#6d6c78',.22);
}
L([[.83,3.05],[.72,2.86],[.95,2.68],[.81,2.42]],'#c4b3a3',.35,.039);
L([[-2.72,2.17],[-1.76,2.23],[-.84,2.52],[.12,2.46]],'#ccb7a6',.27,.043);
g.pop();}});})();


