// OneBible • prop/opened-gate
BS.assets.define('prop/opened-gate',{draw(g){
 const K=BS.chapterRecipe.recipes;
 const p=(a,c)=>K.p(g,a,c),r=(x,y,w,h,c)=>p([[x,y],[x+w,y],[x+w,y+h],[x,y+h]],c),e=(x,y,a,b,c)=>K.oval(g,x,y,a,b,c),line=(a,c,lw=.008)=>g.polyline(a,{stroke:c,lw,flat:true});
 // The paired doors of the previous scene, drawn open in perspective.
 r(-.49,.942,.98,.046,'#512f25');r(-.47,.945,.94,.013,'#e9b364');
 for(const side of [-1,1]){
   const t=(u,v)=>[side*(.426-.217*u),.012+.111*u+v*(.917-.18*u)];
   const panel=(u,v,w,h,c)=>p([t(u,v),t(u+w,v),t(u+w,v+h),t(u,v+h)],c);
   r(side<0?-.463:.42,.006,.041,.938,'#543728');
   panel(0,0,1,1,'#4a3024');
   for(let i=0;i<4;i++)panel(.02+.25*i,.014,.218,.965,['#864e2a','#965e34','#815536'][i%3]);
   for(const y of [.17,.69]){
     panel(0,y,1,.069,'#493932');
     for(let j=0;j<3;j++)e(...t(.18+.31*j,y+.036),.011,.014,'#dba852');
   }
   e(...t(.82,.498),.028,.046,'#dfae62');e(...t(.82,.498),.014,.029,'#5f3921');
 }
}});


