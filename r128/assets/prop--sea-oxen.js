// OneBible • prop/sea-oxen
BS.assets.define('prop/sea-oxen',{draw(g){
 const K=BS.chapterRecipe.recipes;
 const p=(a,c)=>K.p(g,a,c),r=(x,y,w,h,c)=>p([[x,y],[x+w,y],[x+w,y+h],[x,y+h]],c),e=(x,y,a,b,c)=>K.oval(g,x,y,a,b,c),line=(a,c,lw=.008)=>g.polyline(a,{stroke:c,lw,flat:true});
 // Top-down schematic. Three outward-facing bronze ox heads on each of four sides.
 for(let k=0;k<4;k++)for(let j=-1;j<=1;j++){
  const a=k*Math.PI/2,dx=j*.179,gy=.494;
  const t=(x,y)=>[(x+dx)*Math.cos(a)-y*Math.sin(a),gy+(x+dx)*Math.sin(a)+y*Math.cos(a)];
  p([t(-.063,.246),t(-.071,.391),t(-.043,.43),t(.043,.43),t(.071,.391),t(.063,.246)],'#704633');
  p([t(-.045,.285),t(-.038,.417),t(.042,.417),t(.045,.285)],'#b26939');
  for(let d of [1,-1]){
   p([t(.034*d,.409),t(.079*d,.421),t(.084*d,.473),t(.064*d,.438),t(.036*d,.436)],'#f1be6a');
   p([t(.025*d,.398),t(.076*d,.376),t(.057*d,.414)],'#bd835d');
  }
  p([t(-.05,.403),t(-.033,.468),t(.033,.468),t(.05,.403)],'#d68c50');
  for(let d of [1,-1]){const [x,y]=t(.028*d,.429);e(x,y,.007,.008,'#483325');}
 }
 for(const [d,c]of[[.333,'#774827'],[.324,'#f5bf74'],[.296,'#ac633e'],[.28,'#5e5044'],[.259,'#4a8895'],[.228,'#78aca9']])e(0,.494,d,d,c);
 for(let i=0;i<40;i++)e(.31*Math.sin(i*.157),.494+.31*Math.cos(i*.157),.009,.009,'#894524');
 for(let i=0;i<4;i++)e((i%2?1:-1)*.082,.395+.062*i,.081,.009,'#abcfbd');
}});


