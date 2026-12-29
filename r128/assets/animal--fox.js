// OneBible • animal/fox
/* R26; separate anatomy, motion only when requested; artwork other than indicated relative scale. */
(function(){var K=BS.assetKit;
function legs(g,bx,height,w,swing,hock,far,near,foot){
 for(var i=0;i<4;i++){
  var q=bx[i],s=(i%2?-1:1)*swing, front=i>=2, k=front?hock:-(hock+.018), col=i%2?far:near;
  g.poly([[q-w,height],[q+w,height-.023],[q+w*.72+s*.18,height*.63],[q+w*.37+k+s*.51,height*.29],[q+w*.33+s,.072],[q+w*.87+s,.040],[q+w*.78+s,0],[q-w*.57+s,0],[q-w*.49+s,.078],[q-w*.72+k+s*.45,height*.28],[q-w*.88+s*.14,height*.61]],{fill:col,flat:true});
  g.poly([[q-w*.59+s,.04],[q+w*.87+s,.040],[q+w*.78+s,0],[q-w*.57+s,0]],{fill:foot,flat:true});
 }
}
BS.assets.define('animal/fox',{draw:function(g,x,y,o){
 var p=o.opts||{},h=p.h||.62,f=o.facing<0?-1:1,ph=o.ph||0,gz=p.graze?.27:0,sw=o.moving?Math.sin(ph*1.55)*.14:0,t=o.moving?Math.sin(ph*.8)*.063:0;
 g.push().translate(x,y).scale(f*h,h);
 g.curve([[-.49,.682],[-.64,.646],[-.82,.583+t],[-1.02,.556+t],[-1.18,.422+t],[-1.29,.365+t],[-1.16,.302+t],[-.99,.301+t],[-.785,.392+t],[-.609,.505],[-.444,.578]],{fill:'#a96a43',flat:true},true);
 g.poly([[-1.29,.365+t],[-1.215,.39+t],[-1.133,.449+t],[-1.055,.492+t],[-1.079,.405+t],[-1.004,.374+t],[-1.089,.327+t],[-1.173,.309+t],[-1.235,.328+t]],{fill:'#e1cdb0',flat:true});
 legs(g,[-.35,-.23,.22,.354],.56,.061,sw,.034,'#77513d','#9d653f','#46362b');
 g.curve([[-.583,.552],[-.528,.713],[-.352,.764],[-.125,.695],[.058,.713],[.276,.805],[.457,.756],[.456,.606],[.370,.463],[.22,.418],[.015,.464],[-.229,.449],[-.436,.454]],{fill:'#b9794c',flat:true},true);
 g.curve([[-.49,.668],[-.347,.724],[-.158,.669],[.061,.683],[.25,.751],[.364,.727],[.312,.654],[.133,.617],[-.035,.626],[-.224,.591],[-.377,.633]],{fill:'#d19867',flat:true},true);
 g.poly([[.225,.685],[.346,.759],[.488,.738-gz],[.514,.592-gz],[.395,.479],[.263,.421],[.165,.468],[.27,.553]],{fill:'#dbc5a5',flat:true});
 g.poly([[.408,.737-gz],[.391,.983-gz],[.452,.927-gz],[.518,.823-gz],[.548,.829-gz],[.585,1.031-gz],[.641,.967-gz],[.658,.827-gz],[.677,.764-gz],[.755,.702-gz],[.849,.664-gz],[.842,.623-gz],[.737,.606-gz],[.637,.67-gz],[.573,.626-gz],[.494,.652-gz]],{fill:'#b67448',flat:true});
 g.poly([[.405,.957-gz],[.457,.897-gz],[.489,.822-gz],[.428,.834-gz]],{fill:'#79523d',flat:true});
 g.poly([[.594,.993-gz],[.627,.954-gz],[.641,.845-gz],[.58,.856-gz]],{fill:'#8b5a41',flat:true});
 g.poly([[.58,.675-gz],[.634,.697-gz],[.717,.669-gz],[.839,.663-gz],[.842,.627-gz],[.757,.607-gz],[.664,.653-gz],[.609,.634-gz]],{fill:'#d9c7ad',flat:true});
 g.circle(.666,.737-gz,.014,{fill:'#3a2b23',flat:true});
 g.ellipse(.835,.649-gz,.033,.025,{fill:'#41332b',flat:true});
 g.pop();
}});})();


