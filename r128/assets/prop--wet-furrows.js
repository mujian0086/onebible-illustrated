// OneBible • prop/wet-furrows
BS.assets.define('prop/wet-furrows',{draw(g){
 const K=BS.chapterRecipe.recipes;
 const p=(a,c)=>K.p(g,a,c),r=(x,y,w,h,c)=>p([[x,y],[x+w,y],[x+w,y+h],[x,y+h]],c),e=(x,y,a,b,c)=>K.oval(g,x,y,a,b,c),line=(a,c,lw=.008)=>g.polyline(a,{stroke:c,lw,flat:true});
 p([[-.479,.001],[-.337,.207],[.321,.209],[.471,.01]],'#876046');
for(let i=0;i<9;i++){
const a=-.426+i*.106,b=a*.673;
p([[a-.035,.006],[b-.021,.199],[b+.017,.204],[a+.031,.01]],i%3?'#58909a':'#819f9b');
line([[a-.023,.008],[b-.018,.195]],'#c1d0af',.003);line([[a+.022,.003],[b+.011,.127]],'#b5d0bd',.003);
if(i>0){
const x=(a+b)*.5-.047,y=.09+.042*Math.sin(2*i);
line([[x-.019,y+.036],[x,y],[x+.006,y+.052],[x,y],[x+.027,y+.041]],'#7d893a',.009);
line([[x,y],[x+.01,y+.037]],'#c4cc6b',.004)
}}
for(let j=0;j<24;j++){const x=-.417+(j%8)*.119,y=.231+.143*(j%3)+.045*Math.sin(j*1.78);line([[x,y],[x+.015,y+.054]],'#a0c0c3',.004)}
}});


