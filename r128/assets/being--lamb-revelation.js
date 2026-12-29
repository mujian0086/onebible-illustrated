// OneBible • being/lamb-revelation
/* Papercut symbolic stage layer: not an actor portrait and not a replacement narrative. */
(function(){BS.assets.define('being/lamb-revelation',{draw:function(g,x,y,o){var p=o.opts||{},a=Number(o.alpha==null?1:o.alpha);a=Number.isFinite(a)?Math.max(0,Math.min(1,a)):0;if(!a)return;
var still=!!(o.still||p.reducedMotion),t=still?0:((Number(g.t)||0)%108),s=Math.sin(t*.65);
var w=Math.max(2,Math.min(12,Number(p.width)||8)),h=Math.max(.8,Math.min(5,Number(p.height)||3.6));
g.push().translate(x,y).scale(w/8,h/3.6);
function C(q,c,u){g.curve(q,{fill:c,flat:true,alpha:a*u},true);}
function P(q,c,u){g.poly(q,{fill:c,flat:true,alpha:a*u});}
function L(q,c,u,lw){g.curve(q,{stroke:c,lw:lw,flat:true,alpha:a*u});}
function E(x,y,r,h,c,a){var q=[];for(var i=0;i<11;i++){var f=i/11*6.2832;q.push([x+Math.cos(f)*r,y+Math.sin(f)*h]);} C(q,c,a);}
function N(j,k){var e=Math.sin(j*131.97+k*47.72)*2134.412;return e-Math.floor(e);}

var t0=still?0:Math.sin(t*.46);
C([[-2.30,1.36],[-2.11,1.54],[-1.62,1.53],[-1.21,1.44],[-.67,1.47],[-.16,1.48],[.39,1.43],[.75,1.51],[1.22,1.56],[1.49,1.42],[1.41,.86],[.99,.76],[.52,.83],[.12,.80],[-.32,.82],[-.85,.82],[-1.36,.73],[-1.92,.83],[-2.23,.85]],'#9d8575',.87);
C([[-2.25,1.36],[-2.12,1.49],[-1.62,1.49],[-1.14,1.38],[-.62,1.41],[-.14,1.45],[.37,1.38],[.80,1.44],[1.27,1.51],[1.43,1.39],[1.30,.97],[.98,.90],[.56,.95],[.07,.92],[-.38,.92],[-.83,.94],[-1.36,.86],[-1.92,.96],[-2.17,.97]],'#ddc9a5',.90);
L([[-2.13,1.23],[-1.64,1.29],[-1.24,1.19],[-.84,1.27],[-.12,1.25],[.39,1.22],[.91,1.33],[1.32,1.35]],'#b19d80',.78,.031);
for(var i=0;i<7;i++){
 var x=-1.92+i*.51, y=.99+.035*Math.cos(i*.8);
 L([[x-.047,y+.047],[x+.012,y-.06],[x+.025,y-.135]],'#8a7262',.68,.041);
 P([[x-.12,y-.10],[x-.073,y-.15],[x+.027,y-.166],[x+.086,y-.137],[x+.073,y-.057],[x+.025,y-.011],[x-.057,y-.017]],i%2?'#a57e68':'#b98f71',.86);
 E(x-.018,y-.087,.022,.018,'#d8ad87',.62);
}
if(!p.onlyScenery){
 BS.assets.draw(g,'animal/lamb',.31,1.66,{still:true,facing:-1,seed:22,opts:{h:.91},scale:1.16});
}
L([[-1.48,2.73],[-1.22,2.92],[-.50,3.08+t0*.066],[.22,3.30+t0*.037],[.85,3.26],[1.44,3.17]],'#ecd5a7',.61,.050);
g.pop();}});})();


