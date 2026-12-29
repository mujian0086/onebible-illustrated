// OneBible • animal/pig
/* R14; separate poses and ground contact. */
(function(){var K=BS.assetKit;BS.assets.define('animal/pig',{draw:function(g,x,y,o){
 var p=o.opts||{},h=p.h||.83,f=o.facing<0?-1:1,d=p.graze?.20:0,sw=o.moving?Math.sin((o.ph||0)*1.5)*.125:0;
 var body=p.color||'#ad8c78', shadow='#745b51',light='#c5a68b';
 g.push().translate(x,y).scale(f*h,h);
 g.ellipse(0,0,.74,.055,{fill:'#5b4736',flat:true,alpha:.14});
 for(var i=0;i<4;i++){
  var bx=[-.48,-.36,.26,.38][i],s=(i%2?-1:1)*sw;
  g.poly([[bx-.087,.5],[bx+.079,.46],[bx+.052+s*.6,.26],[bx+.025+s,.079],[bx+.076+s,.047],[bx+.072+s,0],[bx-.055+s,0],[bx-.061+s,.13],[bx-.088,.32]],{fill:i%2?shadow:body,flat:true});
  g.poly([[bx-.05+s,.052],[bx+.073+s,.048],[bx+.071+s,0],[bx-.06+s,0]],{fill:'#544238',flat:true});
 }
 g.curve([[-.604,.675],[-.725,.713],[-.767,.808],[-.721,.854],[-.675,.824],[-.69,.771]],{stroke:shadow,lw:.035,flat:true});
 g.curve([[-.633,.579],[-.589,.791],[-.442,.903],[-.233,.969],[.021,.944],[.246,.865],[.423,.722],[.452,.49],[.364,.365],[.139,.337],[-.138,.356],[-.391,.395],[-.562,.448]],{fill:body,flat:true},true);
 g.curve([[-.598,.677],[-.454,.828],[-.255,.902],[.014,.9],[.214,.832],[.336,.719],[.175,.645],[-.022,.662],[-.294,.668],[-.471,.573]],{fill:light,flat:true},true);
 g.curve([[.296,.701-d],[.44,.769-d],[.55,.732-d],[.646,.593-d],[.789,.563-d],[.786,.421-d],[.667,.402-d],[.526,.476-d],[.425,.416-d],[.318,.474-d],[.293,.599-d]],{fill:body,flat:true},true);
 g.poly([[.38,.683-d],[.367,.833-d],[.413,.869-d],[.512,.823-d],[.57,.732-d],[.499,.667-d]],{fill:shadow,flat:true});
 g.poly([[.398,.754-d],[.411,.823-d],[.447,.823-d],[.51,.761-d],[.487,.699-d]],{fill:light,flat:true});
 g.ellipse(.774,.497-d,.052,.075,{fill:shadow,flat:true},.09);
 g.circle(.785,.507-d,.012,{fill:'#3e322a',flat:true});
 g.circle(.544,.639-d,.015,{fill:'#382e26',flat:true});
 g.pop();
}});})();


