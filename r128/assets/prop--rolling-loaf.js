// OneBible • prop/rolling-loaf
// A round barley cake seen on edge, with a short trail of flour.
BS.assets.define('prop/rolling-loaf',{draw(g){
 const K=BS.chapterRecipe.recipes;
 K.oval(g,0,.042,.44,.048,'#291f1d',.22);
 K.oval(g,0,.466,.467,.458,'#825027');K.oval(g,.039,.496,.431,.422,'#d5a055');
 K.oval(g,.049,.505,.362,.356,'#e7be73');
 for(let i=0;i<28;i++){const a=i*2.42,r=.055+.011*i;K.oval(g,.03+r*Math.sin(a),.5+r*Math.cos(a),.018,.011,'#814e25');}
 for(let j=0;j<3;j++)K.l(g,[[-.74,.28+.16*j],[-.49,.26+.16*j]],'#ffe49e',.016,.88);
}});


