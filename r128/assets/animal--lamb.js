// OneBible • animal/lamb
/* R4; shared articulated feet and species overlay. */
(function(){ var K=BS.assetKit; BS.assets.define('animal/lamb',{terms:{zh:['羊羔']},draw:function(g,x,y,o){
  var p=o.opts||{};
  K.quad(g,x,y,{h:p.h||.46,leg:.48,fat:.30,wool:true,color:p.color||'#ebddc2',dark:'#9b876a',
    headColor:'#cfb99b',headL:.125,muzzle:'#e7d6b8',facing:o.facing,ph:o.ph,moving:o.moving,seed:o.seed,graze:!!p.graze});
}}); })();


