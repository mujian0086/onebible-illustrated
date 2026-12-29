// OneBible • fx/rainbow
/* Original non-photographic, accessible stage layer; no story event. */
(function(){BS.assets.define('fx/rainbow',{draw:function(g,x,y,o){
 var p=o.opts||{},a=Math.max(0,Math.min(1,o.alpha==null?1:Number(o.alpha))),t=p.reducedMotion||o.still?0:(Number(g.t)||0);
 if(a===0)return;
 var w=Math.max(2,Math.min(12,Number(p.width)||8)),h=Math.max(.8,Math.min(5,Number(p.height)||3.6));
 g.push().translate(x,y).scale(w/8,h/3.6);
 function c(seg,col,b){g.curve(seg,{fill:col,alpha:a*b,flat:true},true);}
 function l(seg,col,b,j){g.curve(seg,{stroke:col,alpha:a*b,flat:true,lw:j});}
 function r(x,y,w,h,col,b){g.rect(x,y,w,h,{fill:col,alpha:a*b,flat:true});}

 var colors=['#af5f58','#c68d5e','#c3a866','#859267','#709296','#6b7f9b','#88799d'];
 for(var j=0;j<colors.length;j++){
  var pts=[],outer=3.27-j*.12,inner=outer-.102,i,lo=.156,hi=Math.PI-.156;
  for(i=0;i<=32;i++){var u=lo+(hi-lo)*i/32;pts.push([Math.cos(u)*outer,.36+Math.sin(u)*outer*.87]);}
  for(i=32;i>=0;i--){var u=lo+(hi-lo)*i/32;pts.push([Math.cos(u)*inner,.36+Math.sin(u)*inner*.87]);}
  g.poly(pts,{fill:colors[j],alpha:a*.66,flat:true});
 }
 c([[-3.61,.62],[-3.24,.91],[-2.96,.85],[-2.72,.73],[-2.40,.70],[-2.32,.49],[-3.28,.45]],'#ece0c7',.61);
 c([[2.46,.64],[2.71,.77],[3,.90],[3.28,.86],[3.69,.67],[3.51,.50],[2.62,.48]],'#efe6cc',.50);
 g.pop();
}});})();


