// OneBible • prop/pour-oil
BS.assets.define('prop/pour-oil',{draw(g){
 const K=BS.chapterRecipe.recipes;
 K.oval(g,-.18,.638,.274,.227,'#85472d');K.oval(g,-.2,.673,.237,.19,'#bf6d38');
 K.p(g,[[-.137,.551],[.242,.451],[.327,.594],[.031,.791]],'#b06939');
 K.p(g,[[.207,.471],[.285,.434],[.364,.578],[.286,.634]],'#67301d');
 g.polyline([[.293,.466],[.334,.394],[.362,.182],[.355,.018]],{stroke:'#ffc94a',lw:.034,flat:true});
 K.oval(g,-.22,.749,.135,.041,'#f0b56c');
}});


