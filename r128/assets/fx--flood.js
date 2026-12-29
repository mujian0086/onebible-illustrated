// OneBible • fx/flood
/* Original papercut symbolic effect, not a scene and not scientific evidence. */
(function(){BS.assets.define('fx/flood',{draw:function(g,x,y,o){var p=o.opts||{},a=Number(o.alpha==null?1:o.alpha);a=Number.isFinite(a)?Math.max(0,Math.min(1,a)):0;if(!a)return;
var still=!!(o.still||p.reducedMotion),t=still?0:((Number(g.t)||0)%108),s=Math.sin(t*.65);
var w=Math.max(2,Math.min(12,Number(p.width)||8)),h=Math.max(.8,Math.min(5,Number(p.height)||3.6));
g.push().translate(x,y).scale(w/8,h/3.6);
function C(q,c,u){g.curve(q,{fill:c,flat:true,alpha:a*u},true);}
function P(q,c,u){g.poly(q,{fill:c,flat:true,alpha:a*u});}
function L(q,c,u,lw){g.curve(q,{stroke:c,lw:lw,flat:true,alpha:a*u});}
function E(x,y,r,h,c,a){var q=[];for(var i=0;i<11;i++){var f=i/11*6.2832;q.push([x+Math.cos(f)*r,y+Math.sin(f)*h]);} C(q,c,a);}
function N(j,k){var e=Math.sin(j*131.97+k*47.72)*2134.412;return e-Math.floor(e);}

var h=p.variant==='high'?1.52:.90;
for(var j=0;j<4;j++){var u=j*.11,d=.022*Math.sin(t*.75+j);
 C([[-4.2,h-u],[-3.06,h+.07-u+d],[-2.01,h-.06-u],[-.88,h+.04-u+d],[.23,h+.11-u],[1.75,h-.04-u],[3.10,h+.03-u+d],[4.2,h-u],[4.2,-.12-j*.04],[-4.2,-.12-j*.04]],j%2?'#748f92':'#9baa9e',.78-j*.13);
}
for(var i=0;i<43;i++){var y=((N(i,1)+6-t*.145)%1)*2.77+.73,x=-3.78+N(i,2)*7.55-(y-1.6)*.15;
 if(y>h+.05)L([[x,y],[x+.041,y+.11],[x+.080,y+.24]],i%3?'#a9b6ad':'#d5dacc',.46,.024);}
for(var i=0;i<11;i++){var x=-3.75+i*.71,y=h-.085+N(i,4)*.20,dd=.044*Math.sin(t*.55+i);
 L([[x,y],[x+.21,y+.019+dd],[x+.42,y+.007]],'#ced4bd',.57,.029);}
g.pop();}});})();


