// OneBible • prop/censer
// Copper pan and rising incense, shown as a schematic object.
BS.assets.define('prop/censer',{draw(g){
 const K=BS.chapterRecipe.recipes;
 for(let i=0;i<2;i++)for(let j=0;j<12;j++)K.oval(g,i*.163-.093+.032*Math.sin(i+j*.61),.39+.042*j,.052+j*.004,.064,'#f9f5de',.37-.027*j);
 K.p(g,[[-.32,.31],[-.27,.14],[-.13,.041],[.12,.041],[.26,.15],[.32,.31]],'#844928');
 K.p(g,[[-.26,.315],[-.213,.16],[-.089,.078],[.065,.078],[.013,.187],[-.01,.308]],'#c47e4a');
 K.oval(g,0,.317,.34,.071,'#db9c63');K.oval(g,0,.319,.274,.045,'#533626');
 for(let i=-1;i<=1;i++)K.oval(g,i*.11,.315+i*.009,.048,.026,'#f4a243');
 K.oval(g,0,.043,.173,.025,'#854523');
}});


