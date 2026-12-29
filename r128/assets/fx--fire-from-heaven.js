// OneBible • fx/fire-from-heaven
/* Original papercut symbolic effect, not a scene and not scientific evidence. */
(function(){BS.assets.define('fx/fire-from-heaven',{draw:function(g,x,y,o){var p=o.opts||{},a=Number(o.alpha==null?1:o.alpha);a=Number.isFinite(a)?Math.max(0,Math.min(1,a)):0;if(!a)return;
var still=!!(o.still||p.reducedMotion),t=still?0:((Number(g.t)||0)%108),s=Math.sin(t*.65);
var w=Math.max(2,Math.min(12,Number(p.width)||8)),h=Math.max(.8,Math.min(5,Number(p.height)||3.6));
g.push().translate(x,y).scale(w/8,h/3.6);
function C(q,c,u){g.curve(q,{fill:c,flat:true,alpha:a*u},true);}
function P(q,c,u){g.poly(q,{fill:c,flat:true,alpha:a*u});}
function L(q,c,u,lw){g.curve(q,{stroke:c,lw:lw,flat:true,alpha:a*u});}
function E(x,y,r,h,c,a){var q=[];for(var i=0;i<11;i++){var f=i/11*6.2832;q.push([x+Math.cos(f)*r,y+Math.sin(f)*h]);} C(q,c,a);}
function N(j,k){var e=Math.sin(j*131.97+k*47.72)*2134.412;return e-Math.floor(e);}

for(var j=0;j<5;j++){var d=j*.045,s=.077*Math.sin(j+t*.52),dx=(j-2)*.26;
 C([[.66+dx,3.44+d],[.67+dx,3.25],[.83+dx+s,3.08],[.63+dx,2.91],[.57+dx,2.71],[.66+dx,2.50],[.37+dx+s,2.20],[.34+dx,1.93],[.15+dx,1.77],[-.01+dx,1.40],[-.15+dx,1.21],[-.13+dx,1.53],[-.07+dx,1.81],[.07+dx+s,2.14],[.09+dx,2.36],[.18+dx,2.63],[.29+dx,2.83],[.26+dx,3.11],[.45+dx,3.37]],j%2?'#f0ac73':'#d99a68',.37);
}
L([[.25,2.93],[.29,2.68],[.25,2.43],[.22+s*.097,2.26],[-.04,2.00]],'#ffe6a8',.54,.09);
E(-.32,.95,.89,.14,'#e9bd87',.26);
for(var i=0;i<16;i++){var x=-1.45+N(i,7)*3.1,y=.8+N(i,1)*1.12+.036*Math.sin(t*.42+i);E(x,y,.016+N(i,3)*.021,.016,'#f1d19b',.47);}
g.pop();}});})();


