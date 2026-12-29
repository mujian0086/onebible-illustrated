// OneBible • fx/sea-parting
/* Original papercut symbolic effect, not a scene and not scientific evidence. */
(function(){BS.assets.define('fx/sea-parting',{draw:function(g,x,y,o){var p=o.opts||{},a=Number(o.alpha==null?1:o.alpha);a=Number.isFinite(a)?Math.max(0,Math.min(1,a)):0;if(!a)return;
var still=!!(o.still||p.reducedMotion),t=still?0:((Number(g.t)||0)%108),s=Math.sin(t*.65);
var w=Math.max(2,Math.min(12,Number(p.width)||8)),h=Math.max(.8,Math.min(5,Number(p.height)||3.6));
g.push().translate(x,y).scale(w/8,h/3.6);
function C(q,c,u){g.curve(q,{fill:c,flat:true,alpha:a*u},true);}
function P(q,c,u){g.poly(q,{fill:c,flat:true,alpha:a*u});}
function L(q,c,u,lw){g.curve(q,{stroke:c,lw:lw,flat:true,alpha:a*u});}
function E(x,y,r,h,c,a){var q=[];for(var i=0;i<11;i++){var f=i/11*6.2832;q.push([x+Math.cos(f)*r,y+Math.sin(f)*h]);} C(q,c,a);}
function N(j,k){var e=Math.sin(j*131.97+k*47.72)*2134.412;return e-Math.floor(e);}

if(p.variant==='close'){
 C([[-4.07,1.28],[-3.43,1.44],[-2.56,1.37],[-1.48,1.58],[-.57,1.49],[.45,1.53],[1.55,1.44],[2.38,1.48],[3.26,1.38],[4.07,1.55],[4.07,-.14],[-4.07,-.14]],'#7f999a',.92);
 for(var i=0;i<9;i++){var d=i*.119;L([[-4.1,1.08-d],[-3.11,1.22-d],[-1.95,1.14-d],[-.76,1.31-d],[.53,1.26-d],[1.63,1.35-d],[3.03,1.24-d],[4.0,1.29-d]],'#b5c6b5',.45,.027);}
}else{
 P([[-1.53,-.14],[-.88,.16],[-.94,.43],[-.63,.78],[-.41,1.07],[-.32,1.46],[-.12,1.53],[.13,1.41],[.37,1.17],[.69,.84],[1.04,.56],[1.56,.24],[2.08,-.14]],'#c1aa82',.65);
 C([[-4.13,2.57],[-3.42,2.70],[-2.81,2.66],[-2.33,2.56],[-1.80,2.44],[-1.67,2.20],[-1.48,1.84],[-1.36,1.41],[-1.03,.98],[-1.04,.62],[-1.36,.20],[-1.58,-.13],[-4.15,-.13]],'#75999a',.91);
 C([[4.1,2.61],[3.48,2.70],[3.07,2.64],[2.64,2.50],[2.20,2.42],[1.95,2.20],[1.83,1.88],[1.75,1.58],[1.64,1.31],[1.67,1.03],[1.53,.69],[1.92,.29],[2.14,-.13],[4.10,-.13]],'#7b9d9e',.92);
 for(var j=0;j<6;j++){var u=j*.112, f=.037*Math.sin(t*.57+j);
  L([[-4.02,2.43-u],[-3.29,2.53-u],[-2.69,2.44-u],[-2.21,2.35-u],[-1.91,2.14-u+f],[-1.66,1.86-u+f]],'#aabdb1',.60,.045);
  L([[4.01,2.43-u],[3.39,2.47-u],[3.04,2.42-u],[2.54,2.27-u],[2.24,2.21-u+f],[1.93,1.87-u+f]],'#b9c8b8',.57,.038);}
}
g.pop();}});})();


