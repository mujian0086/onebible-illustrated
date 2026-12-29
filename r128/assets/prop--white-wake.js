// OneBible • prop/white-wake
BS.assets.define('prop/white-wake',{draw(g){
 const K=BS.chapterRecipe.recipes;
 const p=(a,c)=>K.p(g,a,c),r=(x,y,w,h,c)=>p([[x,y],[x+w,y],[x+w,y+h],[x,y+h]],c),e=(x,y,a,b,c)=>K.oval(g,x,y,a,b,c),line=(a,c,lw=.008)=>g.polyline(a,{stroke:c,lw,flat:true});
  for(let j=0;j<5;j++){
 const w=.019+j*.022;for(const s of [-1,1]){
 const pts=[];for(let i=0;i<19;i++){let x=.467-.05*i;pts.push([x,.16+s*(.016+w*(.5-x))+.009*Math.sin(29*i+j)])}
 line(pts,j%2?'rgba(159,211,209,.73)':'rgba(245,245,210,.89)',.009);
 for(let i=1;i<19;i+=3)e(pts[i][0],pts[i][1]+.013*s,.013,.005,'rgba(241,253,233,.8)')}}
 for(let j=0;j<10;j++)e(-.46+.07*j,.151+.025*Math.sin(11*j),.019,.007,'#afd2d4')
}});


