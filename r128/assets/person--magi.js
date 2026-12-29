// OneBible • person/magi
/* Paper stage group composition. No inferred identity or narrative pose. */
(function(){var cfg={"title":"东方来的博士","refs":["https://bible.usccb.org/bible/matthew/2"],"textBoundary":"原文有几种礼物不等于确定人数、姓名或原籍；默认三位是可切换的美术构图，不作王冠或人种符号。","anchors":[[-2.4,0.06],[-1.16,0.2],[0.12,0.07],[1.45,0.25],[2.76,0.07]],"bases":["person/merchant","person/scribe","person/elder","person/man","person/man-greek"],"heights":[1.7,1.73,1.67,1.77,1.74],"look":[1,1,1,-1,1],"defaultCount":3,"allowed":[2,3,4,5]};BS.assets.define('person/magi',{draw:function(g,x,y,o){
 var p=o.opts||{},a=Number(o.alpha==null?1:o.alpha);
 if(!Number.isFinite(a)||a<=0)return;
 a=Math.min(1,a);
 var n=p.count==null?cfg.defaultCount:Number(p.count);
 if(!cfg.allowed||cfg.allowed.indexOf(n)<0)n=cfg.defaultCount;
 var still=!!(o.still||p.reducedMotion),t=still?0:(Number(g.t)||0),z=.037*Math.sin(t*.60);
 var mirror=o.facing<0?-1:1, spread=Number(p.gap)||1,scale=Number(o.scale)||1, steps=cfg.anchors.slice(0,n);
 g.push().translate(x,y).scale(scale*mirror,scale);
 function L(q,c,w,a1){g.curve(q,{stroke:c,lw:w,alpha:a*a1,flat:true});}
 function P(q,c,a1){g.poly(q,{fill:c,alpha:a*a1,flat:true});}
 function E(u,v,w,h,c,a1){g.ellipse(u,v,w,h,{fill:c,alpha:a*a1,flat:true});}
 var priorT=g.t;g.t=0;var min=steps[0][0], max=steps.at(-1)[0],off=(min+max)/2,points=[];
 for(var k=0;k<n;k++){
   var pt=steps[k],cx=(pt[0]-off)*spread,cy=pt[1],s=cfg.heights[k];
   E(cx,cy-.043,.27,.04,'#9c8b74',.55);
   points.push([cx,cy,s]);
   BS.figure(g,cx,cy,{asset:cfg.bases[k],costume:BS.assets.costume(cfg.bases[k]),H:s,pose:'stand',facing:cfg.look[k],face:'none',still:true,seed:13+k});
 }
 g.t=priorT;
 if('magi'==='priscilla-aquila'){
   P([[-.63,.57],[-.56,.70],[.42,.69],[.56,.80],[.73,.72],[.61,.56],[.35,.52],[-.42,.53]],'#aca088',.88);
   P([[-.61,.17],[-.59,.60],[-.50,.60],[-.48,.16]],'#95806d',.89);
   P([[.46,.13],[.46,.58],[.60,.57],[.59,.14]],'#97816b',.92);
   L([[-.49,.73],[-.14,.70],[.19,.75],[.40,.76],[.57,.72]],'#c6b995',.048,.89);
 }
 if('magi'==='three-friends')L([[points[0][0]-.32,-.22],[-.41,-.21],[.51,-.21],[points.at(-1)[0]+.32,-.23]],'#b9a383',.050,.60);
 if('magi'==='magi'){for(var u=0;u<Math.min(3,n);u++)P([[points[u][0]+.30,points[u][1]-.053],[points[u][0]+.37,points[u][1]+.12],[points[u][0]+.53,points[u][1]+.13],[points[u][0]+.57,points[u][1]-.03]],u%2?'#a68a72':'#bfb088',.83);}
 L([[points[0][0]-.52,-.31],[points[0][0],-.33],[0,-.36+z],[points.at(-1)[0],-.33],[points.at(-1)[0]+.52,-.29]],'#bca98c',.055,.60);
 if(p.guides)points.forEach((pt,k)=>{E(pt[0],pt[1]-.15,.13,.027,'#ad8c6b',.92);L([[pt[0]-.09,pt[1]+pt[2]+.15],[pt[0]+.10,pt[1]+pt[2]+.15]],'#bdab8c',.044,.87);});
 if(typeof p.studyReceipt==='function')p.studyReceipt({id:'person/magi',count:n,points:points,scale});
 g.pop();
}});})();


