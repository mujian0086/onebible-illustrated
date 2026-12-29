// OneBible • fx/still-voice
/* Original non-photographic, accessible stage layer; no story event. */
(function(){BS.assets.define('fx/still-voice',{draw:function(g,x,y,o){
 var p=o.opts||{},a=Math.max(0,Math.min(1,o.alpha==null?1:Number(o.alpha))),t=p.reducedMotion||o.still?0:(Number(g.t)||0);
 if(a===0)return;
 var w=Math.max(2,Math.min(12,Number(p.width)||8)),h=Math.max(.8,Math.min(5,Number(p.height)||3.6));
 g.push().translate(x,y).scale(w/8,h/3.6);
 function c(seg,col,b){g.curve(seg,{fill:col,alpha:a*b,flat:true},true);}
 function l(seg,col,b,j){g.curve(seg,{stroke:col,alpha:a*b,flat:true,lw:j});}
 function r(x,y,w,h,col,b){g.rect(x,y,w,h,{fill:col,alpha:a*b,flat:true});}

 var m=.08*Math.sin(t*.57);
 for(var i=0;i<4;i++){
  var b=.12+i*.19,u=.48+i*.18;
  l([[-u,1.48-b],[-u*.56,1.68-b],[-u*.15,1.76-b+m],[u*.23,1.70-b],[u*.91,1.53-b]],'#a49164',.31-i*.045,.029);
  l([[-u*.49,1.55+b],[-u*.12,1.69+b],[u*.28,1.66+b],[u*.53,1.57+b]],'#c0aa76',.32-i*.048,.021);
 }
 g.pop();
}});})();


