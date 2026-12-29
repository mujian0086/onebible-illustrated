// OneBible • fx/darkness
/* Original non-photographic, accessible stage layer; no story event. */
(function(){BS.assets.define('fx/darkness',{draw:function(g,x,y,o){
 var p=o.opts||{},a=Math.max(0,Math.min(1,o.alpha==null?1:Number(o.alpha))),t=p.reducedMotion||o.still?0:(Number(g.t)||0);
 if(a===0)return;
 var w=Math.max(2,Math.min(12,Number(p.width)||8)),h=Math.max(.8,Math.min(5,Number(p.height)||3.6));
 g.push().translate(x,y).scale(w/8,h/3.6);
 function c(seg,col,b){g.curve(seg,{fill:col,alpha:a*b,flat:true},true);}
 function l(seg,col,b,j){g.curve(seg,{stroke:col,alpha:a*b,flat:true,lw:j});}
 function r(x,y,w,h,col,b){g.rect(x,y,w,h,{fill:col,alpha:a*b,flat:true});}

 for(var k=0;k<7;k++){
  var u=.13*k,shade='#362e46',pwr=.106-k*.009;
  r(-4.25,-.32,8.50,.32+u,shade,pwr);
  r(-4.25,3.55-u,8.50,.38+u,shade,pwr);
  r(-4.25,-.32,.44+u,4.24,shade,pwr);
  r(3.81-u,-.32,.44+u,4.24,shade,pwr);
 }
 c([[-4.12,.2],[-3.6,.91],[-3.67,2.13],[-3.11,2.8],[-2.4,3.52],[-4.19,3.74]],'#3b3653',.27);
 c([[4.09,.04],[3.63,.53],[3.72,1.33],[3.30,2.22],[3.29,3.43],[4.14,3.77]],'#32334a',.19);
 g.pop();
}});})();


