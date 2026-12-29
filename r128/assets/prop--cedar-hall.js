// OneBible • prop/cedar-hall
BS.assets.define('prop/cedar-hall',{draw(g){
 const K=BS.chapterRecipe.recipes;
 const p=(a,c)=>K.p(g,a,c),r=(x,y,w,h,c)=>p([[x,y],[x+w,y],[x+w,y+h],[x,y+h]],c),e=(x,y,a,b,c)=>K.oval(g,x,y,a,b,c),line=(a,c,lw=.008)=>g.polyline(a,{stroke:c,lw,flat:true});
 // Top view of three parallel ranks, fifteen cedar posts in each.
 r(-.476,.012,.952,.476,'#71462c');r(-.466,.022,.932,.456,'#edce93');r(-.451,.035,.902,.428,'#af7242');
 for(let j=0;j<3;j++){const y=.114+j*.135;
 r(-.441,y-.017,.882,.034,'#73432c');
 for(let i=0;i<15;i++){const x=(i-7)*.0596;
 e(x,y,.022,.022,'#432b25');e(x,y+.003,.016,.016,'#f2c178');e(x,y+.003,.009,.009,'#bb7637');
 }}
 for(let i=0;i<10;i++)r(-.435+i*.095,.015,.052,.012,'#eee0b9');
}});


