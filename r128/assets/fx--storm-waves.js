// OneBible • fx/storm-waves
/* Original non-photographic, accessible stage layer; no story event. */
(function(){BS.assets.define('fx/storm-waves',{draw:function(g,x,y,o){
 var p=o.opts||{},a=Math.max(0,Math.min(1,o.alpha==null?1:Number(o.alpha))),t=p.reducedMotion||o.still?0:(Number(g.t)||0);
 if(a===0)return;
 var w=Math.max(2,Math.min(12,Number(p.width)||8)),h=Math.max(.8,Math.min(5,Number(p.height)||3.6));
 g.push().translate(x,y).scale(w/8,h/3.6);
 function c(seg,col,b){g.curve(seg,{fill:col,alpha:a*b,flat:true},true);}
 function l(seg,col,b,j){g.curve(seg,{stroke:col,alpha:a*b,flat:true,lw:j});}
 function r(x,y,w,h,col,b){g.rect(x,y,w,h,{fill:col,alpha:a*b,flat:true});}

 function q(x,k){return Math.sin(x*.95+k*.7+t*.62)*(.13+k*.016)+Math.cos(x*1.7+t*.21+k)*.045;}
 for(var k=3;k>=0;k--){
  var p=[], crest=.37+k*.38,i;
  for(i=0;i<=26;i++){var u=-4.4+8.8*i/26;p.push([u,crest+q(u,k)]);}
  p.push([4.4,-.18],[-4.4,-.18]);
  g.poly(p,{fill:k===3?'#659295':k===2?'#597e86':k===1?'#4d6a78':'#3d576a',alpha:a*(k===3?.62:.58),flat:true});
  for(var j=0;j<4;j++){
   var u=-3.74+j*2.4,k2=k+.2;
   l([[u,crest+q(u,k2)+.05],[u+.26,crest+q(u+.26,k2)+.05],[u+.62,crest+q(u+.62,k2)+.08],[u+.78,crest+q(u+.78,k2)+.065]],'#c7d4c2',.61-k*.055,.047+k*.008);
  }
 }
 g.pop();
}});})();


