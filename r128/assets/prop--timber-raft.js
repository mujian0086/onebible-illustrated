// OneBible • prop/timber-raft
BS.assets.define('prop/timber-raft',{draw(g){
 const K=BS.chapterRecipe.recipes;
 const p=(a,c)=>K.p(g,a,c),r=(x,y,w,h,c)=>p([[x,y],[x+w,y],[x+w,y+h],[x,y+h]],c),e=(x,y,a,b,c)=>K.oval(g,x,y,a,b,c),line=(a,c,lw=.008)=>g.polyline(a,{stroke:c,lw,flat:true});
 for(let i=0;i<8;i++){
  const x=-.47+i*.026,y=.271-.03*i;
  p([[x,y],[x+.746,y+.063],[x+.759,y+.097],[x+.004,y+.038]],['#724c32','#975f35','#a66a42'][i%3]);
  line([[x+.019,y+.031],[x+.745,y+.09]],'#cf9656',.009);
  e(x+.005,y+.019,.026,.023,'#6d452b');e(x+.005,y+.019,.022,.018,'#e5b472');e(x+.008,y+.02,.009,.008,'#b17a46');
 }
 for(let j=0;j<3;j++){
  const x=-.342+.237*j,y=.318+j*.02;
  for(let k=0;k<2;k++){const q=x+k*.022;line([[q,y],[q+.186,y-.216],[q+.19,y-.266]],'#4d392b',.018);line([[q+.004,y+.004],[q+.192,y-.212]],'#dfbb72',.006);}
 }
}});


