// OneBible • prop/red-reflection
BS.assets.define('prop/red-reflection',{draw(g){
 const K=BS.chapterRecipe.recipes;
 const p=(a,c)=>K.p(g,a,c),r=(x,y,w,h,c)=>p([[x,y],[x+w,y],[x+w,y+h],[x,y+h]],c),e=(x,y,a,b,c)=>K.oval(g,x,y,a,b,c),line=(a,c,lw=.008)=>g.polyline(a,{stroke:c,lw,flat:true});
 // Perspective patch of water, red in the morning light.
p([[-.49,.029],[-.336,.131],[-.062,.152],[-.157,.169],[.341,.184],[.224,.143],[.426,.097],[.353,.061],[.5,.039],[.5,0],[-.5,0]],'#775047');
p([[-.487,.007],[-.315,.117],[-.028,.146],[-.099,.164],[.311,.177],[.218,.141],[.397,.099],[.33,.059],[.5,.031],[.5,0],[-.5,0]],'#bc674e');
for(let i=0;i<28;i++){
 let a=.21*Math.sin(i*7.51),b=.01+i*.005;line([[a-.022,b],[a+.052,b]],i%3?'#e79065':'#fad69b',.0029)
}
}});


