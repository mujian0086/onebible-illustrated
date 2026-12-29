// OneBible • prop/ornate-column
BS.assets.define('prop/ornate-column',{draw(g){
 const K=BS.chapterRecipe.recipes;
 const p=(a,c)=>K.p(g,a,c),r=(x,y,w,h,c)=>p([[x,y],[x+w,y],[x+w,y+h],[x,y+h]],c),e=(x,y,a,b,c)=>K.oval(g,x,y,a,b,c),line=(a,c,lw=.008)=>g.polyline(a,{stroke:c,lw,flat:true});
 // A symbolic view of the capitals. Dimensions are given separately in the text chart.
 r(-.06,0,.12,.862,'#743b25');r(-.052,.006,.09,.85,'#b3603a');r(-.029,.008,.019,.847,'#efb662');
 for (let y of [.01,.043,.815,.844,.97]){
  const w=y>.95?.14:.085;
  r(-w,y,w*2,.024,'#76492e');r(-w,y+.012,w*2,.009,'#f4b258');
 }
 p([[-.084,.862],[-.137,.939],[-.097,.971],[.097,.971],[.137,.939],[.084,.862]],'#ab5831');
 for(let a=-3;a<=3;a++){
  e(a*.033,.934,.022,.014,'#ebad56');
  e(a*.033,.934,.014,.008,'#844621');
  e(a*.03,.897,.012,.018,a%2?'#eb7043':'#a02a19');
 }
}});


