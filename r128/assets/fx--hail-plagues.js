// OneBible • fx/hail-plagues
/* Original isolated scene layer; story assignment and literal readings are external. */
(function(){BS.assets.define('fx/hail-plagues',{draw:function(g,x,y,o){var p=o.opts||{},a=Number(o.alpha==null?1:o.alpha);a=Number.isFinite(a)?Math.max(0,Math.min(1,a)):0;if(!a)return;
var still=!!(o.still||p.reducedMotion),t=still?0:((Number(g.t)||0)%108),s=Math.sin(t*.65);
var w=Math.max(2,Math.min(12,Number(p.width)||8)),h=Math.max(.8,Math.min(5,Number(p.height)||3.6));
g.push().translate(x,y).scale(w/8,h/3.6);
function C(q,c,u){g.curve(q,{fill:c,flat:true,alpha:a*u},true);}
function P(q,c,u){g.poly(q,{fill:c,flat:true,alpha:a*u});}
function L(q,c,u,lw){g.curve(q,{stroke:c,lw:lw,flat:true,alpha:a*u});}
function E(x,y,r,h,c,a){var q=[];for(var i=0;i<11;i++){var f=i/11*6.2832;q.push([x+Math.cos(f)*r,y+Math.sin(f)*h]);} C(q,c,a);}
function N(j,k){var e=Math.sin(j*131.97+k*47.72)*2134.412;return e-Math.floor(e);}

C([[-4,3.21],[-3.39,3.55],[-2.63,3.52],[-1.41,3.64],[-.34,3.57],[1.53,3.67],[2.62,3.6],[3.5,3.44],[4.05,3.28],[4.05,3.76],[-4,3.76]],'#7c8791',.57);
for(var i=0;i<35;i++){var yy=((N(i,7)+6-t*.183)%1)*3.4+.06,xx=-3.8+7.6*N(i,1)+(yy-2.2)*.144,r=.028+.047*N(i,2);
 P([[xx-r,yy+.02],[xx-r*.47,yy+r],[xx+r*.32,yy+r],[xx+r,yy+.003],[xx+.025,yy-r],[xx-r*.64,yy-r*.50]],i%3?'#c6d3d3':'#eff1e1',.7);
 L([[xx+.015,yy+.06],[xx+.1,yy+.26],[xx+.164,yy+.40]],'#cbd9d6',.37,.018);
}
for(var i=0;i<24;i++){var xx=-3.88+i*.323,yy=.18+N(i,4)*.14;E(xx,yy,.037+N(i,7)*.058,.022,i%3?'#aebdb5':'#d2d7ca',.78);}
g.pop();}});})();


