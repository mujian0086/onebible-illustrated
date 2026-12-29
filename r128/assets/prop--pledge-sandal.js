// OneBible • prop/pledge-sandal
BS.assets.define('prop/pledge-sandal',{draw(g){
 const K=BS.chapterRecipe.recipes;
 const rim=[[-.44,.14],[-.416,.292],[-.301,.404],[-.013,.382],[.21,.414],[.385,.376],[.464,.248],[.423,.136],[.273,.08],[.041,.101],[-.245,.049],[-.39,.063]];
 K.p(g,rim,'#482923');K.p(g,rim.map(([x,y])=>[x*.948,y*.855+.065]),'#be8858');
 g.polyline([[-.168,.088],[-.078,.202],[.16,.25],[.25,.385]],{stroke:'#744126',lw:.067,flat:true});
 g.polyline([[-.14,.394],[-.081,.281],[.16,.25],[.26,.107]],{stroke:'#60321e',lw:.057,flat:true});
 g.polyline([[.16,.25],[.311,.234]],{stroke:'#774025',lw:.024,flat:true});K.oval(g,.16,.251,.039,.037,'#dba65b');
}});


