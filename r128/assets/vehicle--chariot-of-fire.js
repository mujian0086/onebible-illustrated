// OneBible • vehicle/chariot-of-fire
/* Original isolated scene layer; story assignment and literal readings are external. */
(function(){BS.assets.define('vehicle/chariot-of-fire',{draw:function(g,x,y,o){var p=o.opts||{},a=Number(o.alpha==null?1:o.alpha);a=Number.isFinite(a)?Math.max(0,Math.min(1,a)):0;if(!a)return;
var still=!!(o.still||p.reducedMotion),t=still?0:((Number(g.t)||0)%108),s=Math.sin(t*.65);
var w=Math.max(2,Math.min(12,Number(p.width)||8)),h=Math.max(.8,Math.min(5,Number(p.height)||3.6));
g.push().translate(x,y).scale(w/8,h/3.6);
function C(q,c,u){g.curve(q,{fill:c,flat:true,alpha:a*u},true);}
function P(q,c,u){g.poly(q,{fill:c,flat:true,alpha:a*u});}
function L(q,c,u,lw){g.curve(q,{stroke:c,lw:lw,flat:true,alpha:a*u});}
function E(x,y,r,h,c,a){var q=[];for(var i=0;i<11;i++){var f=i/11*6.2832;q.push([x+Math.cos(f)*r,y+Math.sin(f)*h]);} C(q,c,a);}
function N(j,k){var e=Math.sin(j*131.97+k*47.72)*2134.412;return e-Math.floor(e);}

var drift=.064*s;
for(var j=0;j<7;j++){var v=j*.10;
 C([[-3.88,1.36+v],[-2.83,1.43+v],[-2.14,1.57+v],[-1.39,1.89+v],[-.61,1.92+v],[.16,1.69+v],[.98,1.54+v],[1.81,1.62+v],[2.70,2.08+v],[3.45,2.73+v],[2.86,2.03+v],[2.14,1.43+v],[1.24,1.28+v],[.45,1.36+v],[-.31,1.66+v],[-1.00,1.60+v],[-2.1,1.33+v],[-3.28,1.25+v]],j%2?'#da9564':'#f8d08b',.18);
}
if(!p.onlyLight){
 BS.assets.draw(g,'vehicle/chariot',-.05,1.11+drift,{facing:1,scale:.70,alpha:.55*a,still:true,seed:4});
 g.curve([[-1.33,1.63],[-.64,1.79+drift],[.03,1.68+drift],[.71,1.65],[1.47,1.76],[2.01,2.01]],{stroke:'#e9b477',alpha:a*.61,lw:.08,flat:true});
}
for(var i=0;i<15;i++){var xx=-2.4+N(i,5)*5.2,yy=1.63+N(i,2)*.5+.024*Math.sin(i+t);
 E(xx,yy,.019+N(i,3)*.043,.018,'#ffe6a5',.64);}
g.pop();}});})();


