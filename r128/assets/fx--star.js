// OneBible • fx/star
/* Atmospheric indication, not a portrayal of the person of God. */
(function(){BS.assets.define('fx/star',{draw:function(g,x,y,o){var p=o.opts||{},a=Number(o.alpha==null?1:o.alpha);a=Number.isFinite(a)?Math.max(0,Math.min(1,a)):0;if(!a)return;
var still=!!(o.still||p.reducedMotion),t=still?0:((Number(g.t)||0)%108),s=Math.sin(t*.65);
var w=Math.max(2,Math.min(12,Number(p.width)||8)),h=Math.max(.8,Math.min(5,Number(p.height)||3.6));
g.push().translate(x,y).scale(w/8,h/3.6);
function C(q,c,u){g.curve(q,{fill:c,flat:true,alpha:a*u},true);}
function P(q,c,u){g.poly(q,{fill:c,flat:true,alpha:a*u});}
function L(q,c,u,lw){g.curve(q,{stroke:c,lw:lw,flat:true,alpha:a*u});}
function E(x,y,r,h,c,a){var q=[];for(var i=0;i<11;i++){var f=i/11*6.2832;q.push([x+Math.cos(f)*r,y+Math.sin(f)*h]);} C(q,c,a);}
function N(j,k){var e=Math.sin(j*131.97+k*47.72)*2134.412;return e-Math.floor(e);}

var q=.028*s,xx=1.30,yy=2.89;
for(var j=0;j<3;j++){var z=j*.116;E(xx,yy,.29+z,.24+z*.80,'#efcb83',.13);}
P([[xx,yy+.53+q],[xx+.065,yy+.13],[xx+.50+q,yy+.05],[xx+.106,yy-.017],[xx+.06,yy-.39],[xx-.049,yy-.069],[xx-.43-q,yy-.04],[xx-.11,yy+.053]],'#eac781',.86);
P([[xx+.005,yy+.34+q],[xx+.046,yy+.062],[xx+.28+q,yy+.025],[xx+.064,yy-.018],[xx+.035,yy-.251],[xx-.026,yy-.04],[xx-.239,yy-.023],[xx-.067,yy+.033]],'#fff0c0',.92);
for(var j=0;j<12;j++){var x=-3.6+N(j,102)*7.4,y=2.2+N(j,27)*1.42;
 if(Math.abs(x-xx)>.48||Math.abs(y-yy)>.39)E(x,y,.018+N(j,9)*.043,.017,'#f7e9ca',.70);}
g.pop();}});})();


