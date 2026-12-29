// OneBible • prop/pit-edge
BS.assets.define('prop/pit-edge',{draw(g){
 const K=BS.chapterRecipe.recipes;
 const p=(a,c)=>K.p(g,a,c),r=(x,y,w,h,c)=>p([[x,y],[x+w,y],[x+w,y+h],[x,y+h]],c),e=(x,y,a,b,c)=>K.oval(g,x,y,a,b,c),line=(a,c,lw=.008)=>g.polyline(a,{stroke:c,lw,flat:true});
 p([[-.39,.45],[-.23,.39],[.04,.38],[.31,.419],[.47,.464],[.38,.365],[.22,.29],[.14,.18],[.02,.124],[-.16,.16],[-.23,.271],[-.32,.33]],'#c7985d');
 p([[-.39,.45],[-.213,.414],[.09,.405],[.32,.44],[.47,.464],[.19,.34],[-.12,.31]],'#e2b775');
 for(let j=0;j<18;j++){const x=-.39+j*.045,y=.305+.034*(j%3)+.58*x*x;e(x,y,.021+.008*Math.cos(j*8),.012,['#925835','#b6804a','#e7bd75'][j%3])}
}});


