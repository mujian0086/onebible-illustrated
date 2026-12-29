// OneBible • prop/crescent
// A second light above the valley.
BS.assets.define('prop/crescent',{draw(g){
 const K=BS.chapterRecipe.recipes,q=[];
 for(let i=0;i<=24;i++){const a=Math.PI*(.31+1.38*i/24);q.push([.44*Math.cos(a),.45+.44*Math.sin(a)]);}
 for(let i=0;i<=16;i++){const a=Math.PI*(-.5-i/16);q.push([.244+.39*Math.cos(a),.45+.364*Math.sin(a)]);}
 K.oval(g,0,.45,.54,.54,'#fff2c2',.12);K.p(g,q,'#f4f0cd');
}});


