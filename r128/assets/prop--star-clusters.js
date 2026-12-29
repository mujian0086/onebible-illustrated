// OneBible • prop/star-clusters
BS.assets.define('prop/star-clusters',{draw(g){
 const K=BS.chapterRecipe.recipes;
 const p=(a,c)=>K.p(g,a,c),r=(x,y,w,h,c)=>p([[x,y],[x+w,y],[x+w,y+h],[x,y+h]],c),e=(x,y,a,b,c)=>K.oval(g,x,y,a,b,c),line=(a,c,lw=.008)=>g.polyline(a,{stroke:c,lw,flat:true});
  const constellations=[
 [[-.46,.29],[-.409,.305],[-.37,.26],[-.336,.222],[-.31,.125],[-.224,.135],[-.202,.208],[-.336,.222]],
 [[-.09,.32],[.028,.307],[.009,.23],[-.019,.219],[-.051,.211],[-.09,.32]],
 [[-.051,.211],[-.104,.108],[.054,.092],[.009,.23]],
 [[.215,.247],[.253,.207],[.283,.241],[.274,.278],[.309,.265],[.32,.237],[.346,.272]]
 ];
 for(const a of constellations){line(a,'rgba(179,222,237,.52)',.0019);for(const [x,y] of a){e(x,y,.013,.013,'rgba(206,229,243,.13)');e(x,y,.005,.005,'#fff8de');p([[x-.014,y],[x-.002,y+.002],[x,y+.018],[x+.002,y+.002],[x+.014,y],[x+.002,y-.002],[x,y-.018],[x-.002,y-.002]],'#fffbe1')}}
}});


