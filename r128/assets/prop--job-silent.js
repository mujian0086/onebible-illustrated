// OneBible • prop/job-silent
// A seated silhouette resting on the ground, with the same head and robe as the standing speaker.
BS.assets.define('prop/job-silent',{draw(g){
 const id='person/job-ash',gesture='listen',co=BS.assets.costume(id),pose=BS.pose('sit+'+gesture,0,0,13);
 pose.legF=[2.09,1.16];pose.legB=[1.86,.59];
 if(gesture==='listen'){pose.lean=.13;pose.head=.17;pose.armF=[.54,.55];pose.armB=[.48,.42]}
 if(gesture==='bow'){pose.lean=.52;pose.head=.32;pose.armF=[.39,.41];pose.armB=[.37,.32]}
 if(gesture==='lookup'){pose.head=-.42;pose.lean=-.045;}
 pose.lean=.052;pose.head=.13;pose.armF=[1.129,2.38];
 const robe=co.garment;
 BS.chapterRecipe.recipes.oval(g,.02,.024,.23,.031,'#4b3628',.26);
 BS.chapterRecipe.recipes.p(g,[[-.186,.015],[-.152,.194],[-.018,.219],[.178,.156],[.21,.018]],robe);
 BS.figure(g,-.088,.003,{H:1,pose,facing:1,asset:id,costume:co,still:true,ph:0,seed:15});
}});


