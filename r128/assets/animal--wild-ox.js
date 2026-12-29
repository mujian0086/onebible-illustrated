// OneBible • animal/wild-ox
(function(){ var K=BS.assetKit; BS.assets.define('animal/wild-ox',{terms:{zh:['野牛']},draw:function(g,x,y,o){
  var p=o.opts||{},h=p.h||1.28,f=o.facing<0?-1:1,lg=.48,hy=p.graze?.36:.93,hx=p.graze?.6:.62;
  K.quad(g,x,y,{h:h,leg:lg,fat:.341,color:p.color||'#63453b',dark:'#372e30',
    headColor:'#553932',headL:.176,muzzle:'#d2ae86',tail:'tuft',neck:-.05,facing:f,ph:o.ph,moving:o.moving,seed:o.seed,graze:!!p.graze});
  g.push().translate(x,y).scale(f*h,h);
  g.poly([[hx+.018,hy+.078],[hx-.085,hy+.183],[hx-.161,hy+.394],[hx-.012,hy+.242],[hx-.017,hy+.162],[hx+.089,hy+.095]],{fill:'#dfc8aa',flat:true});
  g.poly([[hx+.078,hy+.113],[hx+.151,hy+.167],[hx+.212,hy+.368],[hx+.184,hy+.159],[hx+.143,hy+.093]],{fill:'#b8a58d',flat:true});
  g.poly([[.33,.67],[.52,.73],[.59,.65],[.57,.52],[.49,.46],[.42,.55]],{fill:'#483438',flat:true});
  g.pop();
}}); })();

