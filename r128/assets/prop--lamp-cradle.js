// OneBible • prop/lamp-cradle
BS.assets.define('prop/lamp-cradle',{draw(g){
 const K=BS.chapterRecipe.recipes;
 const p=(a,c)=>K.p(g,a,c),r=(x,y,w,h,c)=>p([[x,y],[x+w,y],[x+w,y+h],[x,y+h]],c),e=(x,y,a,b,c)=>K.oval(g,x,y,a,b,c),line=(a,c,lw=.008)=>g.polyline(a,{stroke:c,lw,flat:true});
  for(const s of [-1,1]){line([[s*.345,.055],[s*.145,.497],[0,.69],[0,1.02]],'#70472f',.03);line([[s*.351,.055],[s*.153,.497],[.009,.69],[.009,1.02]],'#d9aa5d',.011)}
 e(0,.034,.394,.039,'#875433');e(0,.057,.407,.025,'#ce9646');e(0,.06,.347,.015,'#ffcf77');
 e(0,.297,.473,.416,'rgba(255,210,127,.1)');e(0,.295,.365,.305,'rgba(255,201,111,.15)')
}});


