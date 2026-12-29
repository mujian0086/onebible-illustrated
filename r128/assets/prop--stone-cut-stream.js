// OneBible • prop/stone-cut-stream
BS.assets.define('prop/stone-cut-stream',{draw(g){
 const K=BS.chapterRecipe.recipes;
 const p=(a,c)=>K.p(g,a,c),r=(x,y,w,h,c)=>p([[x,y],[x+w,y],[x+w,y+h],[x,y+h]],c),e=(x,y,a,b,c)=>K.oval(g,x,y,a,b,c),line=(a,c,lw=.008)=>g.polyline(a,{stroke:c,lw,flat:true});
  const path=[[.011,.313],[.035,.236],[.003,.194],[.086,.13],[.038,.092],[.052,-.058]];
 const banks=(w)=>[...path.map(([x,y],i)=>[x-w*(.029+i*.018),y]),...path.slice().reverse().map(([x,y],i)=>[x+w*(.129-i*.018),y])];
 p(banks(1.29),'#695045');p(banks(1.06),'#9e907d');p(banks(.82),'#3d8894');
 line([[-.014,.297],[.015,.242],[-.024,.196],[.022,.168]],'#abcac5',.009);
 for(let j=0;j<7;j++){const y=.033*j,x=.036*Math.sin(j*8);line([[x+.007,y],[x+.05,y+.004],[x+.093,y-.004]],'#b4d8cf',.004)}
 for(const [x,y,w]of [[-.078,.266,.104],[.163,.245,.117],[-.123,.142,.127],[.203,.105,.073],[-.139,.031,.081],[.279,.024,.12]]){
 const v=[[x-w,y],[x-w*.57,y+w*.61],[x+w*.34,y+w*.68],[x+w,y+w*.23],[x+w*.51,y-.012],[x-w*.22,y-.02]];
 p(v,'#8f7d6c');p(v.slice(0,4),'#caba9b');p([v[2],v[3],v[4]],'#a29788')}
}});


