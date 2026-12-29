// OneBible • fx/burning-bush
/* Atmospheric indication, not a portrayal of the person of God. */
(function(){BS.assets.define('fx/burning-bush',{draw:function(g,x,y,o){var p=o.opts||{},a=Number(o.alpha==null?1:o.alpha);a=Number.isFinite(a)?Math.max(0,Math.min(1,a)):0;if(!a)return;
var still=!!(o.still||p.reducedMotion),t=still?0:((Number(g.t)||0)%108),s=Math.sin(t*.65);
var w=Math.max(2,Math.min(12,Number(p.width)||8)),h=Math.max(.8,Math.min(5,Number(p.height)||3.6));
g.push().translate(x,y).scale(w/8,h/3.6);
function C(q,c,u){g.curve(q,{fill:c,flat:true,alpha:a*u},true);}
function P(q,c,u){g.poly(q,{fill:c,flat:true,alpha:a*u});}
function L(q,c,u,lw){g.curve(q,{stroke:c,lw:lw,flat:true,alpha:a*u});}
function E(x,y,r,h,c,a){var q=[];for(var i=0;i<11;i++){var f=i/11*6.2832;q.push([x+Math.cos(f)*r,y+Math.sin(f)*h]);} C(q,c,a);}
function N(j,k){var e=Math.sin(j*131.97+k*47.72)*2134.412;return e-Math.floor(e);}

if(!p.onlyLight)BS.assets.draw(g,'plant/thornbush',.05,.27,{facing:1,scale:1.18,alpha:a,still:true,seed:2});
for(var i=0;i<5;i++){
 var xx=-1.01+i*.45,yy=.82+.22*Math.sin(i*.63),f=.10*Math.sin(t*.72+i*.97);
 C([[xx-.20,yy-.20],[xx-.31,yy+.05],[xx-.24,yy+.46],[xx-.11,yy+.62],[xx+.012+f,yy+.98],[xx+.12,yy+.74],[xx+.08,yy+.56],[xx+.28,yy+.37],[xx+.33,yy+.06],[xx+.16,yy-.08]],i%2?'#c98e63':'#dd9c69',.76);
 C([[xx-.111,yy-.07],[xx-.113,yy+.22],[xx-.026,yy+.36],[xx+.094+f,yy+.64],[xx+.119,yy+.45],[xx+.24,yy+.24],[xx+.15,yy+.04]],'#ffe1a1',.70);
}
L([[-1.70,.20],[-.78,.18],[-.16,.18],[.94,.20],[1.63,.186]],'#d6b480',.38,.051);
g.pop();}});})();


