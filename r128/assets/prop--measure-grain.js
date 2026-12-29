// OneBible • prop/measure-grain
BS.assets.define('prop/measure-grain',{draw(g){
 const K=BS.chapterRecipe.recipes;
 K.p(g,[[-.47,.42],[-.36,.032],[.29,.011],[.47,.42]],'#895131');
 K.p(g,[[-.42,.39],[-.31,.06],[.171,.043],[.25,.37]],'#b77846');
 K.oval(g,0,.41,.482,.11,'#714329');
 K.oval(g,0,.44,.435,.111,'#ebb754');
 K.oval(g,-.09,.52,.256,.1,'#eab656');
 for(let j=0;j<5;j++)for(let i=0;i<12-2*j;i++)K.oval(g,(i-5.52+.81*j)*.068,.397+j*.046+.017*Math.cos(i*1.85+j),.029,.014,['#fff4b4','#bf7625','#ffe984'][(i+j)%3]);
 for(let j=0;j<4;j++)g.polyline([[-.36-j*.032,.102+j*.078],[-.11,.082+j*.073],[.19,.093+j*.074],[.31+j*.039,.115+j*.083]],{stroke:'#edb568',lw:.021,flat:true});
}});


