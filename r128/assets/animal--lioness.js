// OneBible • animal/lioness
// OneBible • animal/lioness
/* R8; distinct species-on-rig candidate. */
(function(){var K=BS.assetKit;BS.assets.define('animal/lioness',{draw:function(g,x,y,o){
 var p=o.opts||{},h=p.h||1.0,f=o.facing<0?-1:1,body=p.color||'#bb8c56',dark='#76583e',sw=o.moving?Math.sin((o.ph||0)*1.5)*.17:0;
 g.push().translate(x,y).scale(f*h,h);
 g.ellipse(0,0,.58,.042,{fill:'#55472f',flat:true,alpha:.16});
 for(var i=0;i<4;i++){
  var bx=[-.324,-.209,.274,.372][i], d=(i%2?-1:1)*sw, near=i%2===0;
  g.poly([[bx-.071,.520],[bx+.061,.502],[bx+.045+d*.52,.272],[bx+.018+d,.042],[bx+.071+d,.035],[bx+.069+d,0],[bx-.043+d,0],[bx-.061+d,.193],[bx-.088,.367]],{fill:near?body:dark,flat:true});
 }
 g.curve([[-.51,.54],[-.655,.38],[-.75,.27],[-.79,.305],[-.76,.369],[-.74,.418]],{stroke:dark,lw:.034,flat:true});
 g.ellipse(-.738,.429,.059,.026,{fill:'#634731',flat:true},.53);
 g.curve([[-.56,.552],[-.537,.729],[-.346,.826],[-.143,.81],[.044,.83],[.233,.872],[.408,.81],[.511,.623],[.472,.464],[.33,.407],[.143,.43],[-.073,.44],[-.278,.476],[-.449,.477]],{fill:body,flat:true},true);
 g.curve([[-.512,.617],[-.403,.742],[-.288,.781],[-.070,.785],[.120,.823],[.263,.829],[.337,.746],[.215,.705],[.011,.715],[-.128,.664],[-.315,.672]],{fill:'#b99a62',flat:true},true);
 g.ellipse(.523,.866,.157,.103,{fill:body,flat:true},-.24);
 g.ellipse(.607,.818,.12,.066,{fill:'#c8a573',flat:true},.13);
 g.ellipse(.457,.96,.038,.048,{fill:dark,flat:true},.6);
 g.ellipse(.691,.846,.024,.027,{fill:'#493a2b',flat:true});
 g.circle(.594,.891,.014,{fill:'#3e3327',flat:true});
 g.pop();
}});})();




