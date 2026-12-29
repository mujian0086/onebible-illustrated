// OneBible • prop/boundary-line
BS.assets.define('prop/boundary-line',{draw(g){
 const K=BS.chapterRecipe.recipes;
 const p=(a,c)=>K.p(g,a,c),r=(x,y,w,h,c)=>p([[x,y],[x+w,y],[x+w,y+h],[x,y+h]],c),e=(x,y,a,b,c)=>K.oval(g,x,y,a,b,c),line=(a,c,lw=.008)=>g.polyline(a,{stroke:c,lw,flat:true});
 const a=[[-.45,.134],[.219,.034],[.454,.248],[-.093,.312],[-.45,.134]];line(a,'#523926',.014);line(a,'#ffdc82',.007);
 for(let j=0;j<4;j++){const [x,y]=a[j];r(x-.013,y-.041,.02,.146,'#604732');r(x-.007,y-.018,.008,.109,'#996937');e(x-.005,y+.105,.015,.006,'#d7995c');e(x-.005,y+.002,.02,.012,'#ecc27a')}
 for(let j=0;j<26;j++){let x=-.279+(j%9)*.061,y=.132-.009*(j%9)+Math.floor(j/9)*.039;line([[x,y],[x+.008,y+.041],[x-.009,y+.02],[x,y],[x+.02,y+.02]],j%3?'#78833a':'#b3a251',.006)}
}});


