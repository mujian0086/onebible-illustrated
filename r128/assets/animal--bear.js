// OneBible • animal/bear
/* R26; separate anatomy, motion only when requested; artwork other than indicated relative scale. */
(function(){var K=BS.assetKit;
function legs(g,bx,height,w,swing,hock,far,near,foot){
 for(var i=0;i<4;i++){
  var q=bx[i],s=(i%2?-1:1)*swing, front=i>=2, k=front?hock:-(hock+.018), col=i%2?far:near;
  g.poly([[q-w,height],[q+w,height-.023],[q+w*.72+s*.18,height*.63],[q+w*.37+k+s*.51,height*.29],[q+w*.33+s,.072],[q+w*.87+s,.040],[q+w*.78+s,0],[q-w*.57+s,0],[q-w*.49+s,.078],[q-w*.72+k+s*.45,height*.28],[q-w*.88+s*.14,height*.61]],{fill:col,flat:true});
  g.poly([[q-w*.59+s,.04],[q+w*.87+s,.040],[q+w*.78+s,0],[q-w*.57+s,0]],{fill:foot,flat:true});
 }
}
BS.assets.define('animal/bear',{draw:function(g,x,y,o){
 var p=o.opts||{},h=p.h||1.05,f=o.facing<0?-1:1,ph=o.ph||0,gz=p.graze?.24:0,sw=o.moving?Math.sin(ph*1.04)*.117:0;
 g.push().translate(x,y).scale(f*h,h);
 legs(g,[-.50,-.385,.295,.44],.654,.152,sw,.025,'#63493a','#8b6b50','#503e31');
 g.curve([[-.718,.527],[-.741,.735],[-.634,.93],[-.422,1.039],[-.189,1.079],[.025,1.131],[.224,1.239],[.441,1.19],[.573,1.005],[.579,.798],[.553,.584],[.361,.43],[.093,.422],[-.135,.463],[-.359,.441],[-.583,.442]],{fill:'#946e51',flat:true},true);
 g.curve([[-.683,.743],[-.546,.943],[-.355,.997],[-.156,1.057],[.058,1.118],[.248,1.217],[.397,1.165],[.454,1.066],[.316,1.004],[.112,.921],[-.105,.919],[-.306,.843],[-.515,.826]],{fill:'#b39067',flat:true},true);
 g.poly([[-.59,.567],[-.508,.643],[-.434,.566],[-.362,.618],[-.283,.54],[-.204,.556],[-.145,.496],[-.058,.523],[.095,.443],[-.023,.447],[-.177,.46],[-.359,.444],[-.529,.456]],{fill:'#805d47',flat:true});
 g.curve([[.42,.995],[.595,1.007-gz],[.758,.987-gz],[.871,.874-gz],[.874,.745-gz],[.774,.665-gz],[.589,.62-gz],[.472,.699],[.428,.808]],{fill:'#8e6d52',flat:true},true);
 g.ellipse(.586,1.014-gz,.082,.096,{fill:'#654735',flat:true},.08);
 g.ellipse(.759,1.014-gz,.072,.086,{fill:'#84624a',flat:true},-.1);
 g.ellipse(.593,1.018-gz,.044,.061,{fill:'#a98461',flat:true},.08);
 g.curve([[.738,.859-gz],[.827,.853-gz],[.982,.765-gz],[1.015,.699-gz],[.964,.633-gz],[.843,.629-gz],[.764,.681-gz],[.728,.772-gz]],{fill:'#b29777',flat:true},true);
 g.ellipse(.991,.746-gz,.051,.047,{fill:'#483931',flat:true},-.3);
 g.circle(.785,.861-gz,.018,{fill:'#342e25',flat:true});
 g.pop();
}});})();


