// OneBible • prop/grain-stacks
BS.assets.define('prop/grain-stacks',{draw(g){
 const K=BS.chapterRecipe.recipes;
 const p=(a,c)=>K.p(g,a,c),r=(x,y,w,h,c)=>p([[x,y],[x+w,y],[x+w,y+h],[x,y+h]],c),e=(x,y,a,b,c)=>K.oval(g,x,y,a,b,c),line=(a,c,lw=.008)=>g.polyline(a,{stroke:c,lw,flat:true});
 // Many small heaps of gathered grain, left spilling from the sacks.
 for (const [x,y,s] of [[-.2,.25,.88],[.025,.38,1.05],[.198,.22,.98],[-.29,.04,1.05],[-.04,.02,.88],[.25,.034,.84]]){
  const point=(u,v)=>[x+s*u,y+s*v];
  p([point(-.14,.01),point(-.17,.19),point(-.127,.28),point(.124,.28),point(.159,.17),point(.139,.01)],'#82513b');
  p([point(-.126,.026),point(-.153,.185),point(-.112,.28),point(.052,.275),point(.092,.144),point(.057,.02)],'#c38b55');
  p([point(-.153,.192),point(.158,.17),point(.146,.202),point(-.147,.222)],'#e7b873');
  e(x,y+.284*s,.153*s,.041*s,'#f0c26b');e(x,y+.299*s,.131*s,.057*s,'#e6a331');
  for(let i=-3;i<=3;i++)e(...point(i*.033,.34-i*i*.005),.015*s,.012*s,'#ffe5a8');
 }
}});


