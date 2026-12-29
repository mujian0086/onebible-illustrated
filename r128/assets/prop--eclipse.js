// OneBible • prop/eclipse
BS.assets.define('prop/eclipse',{draw(g){
 const K=BS.chapterRecipe.recipes;
 const p=(a,c)=>K.p(g,a,c),r=(x,y,w,h,c)=>p([[x,y],[x+w,y],[x+w,y+h],[x,y+h]],c),e=(x,y,a,b,c)=>K.oval(g,x,y,a,b,c),line=(a,c,lw=.008)=>g.polyline(a,{stroke:c,lw,flat:true});
 for(let i=0;i<29;i++){
 let theta=i*2*Math.PI/29,t=[Math.cos(theta),Math.sin(theta)],length=.386+.092*(i%2);
 const pt=(d,a)=>[d*t[0]-a*t[1],.5+d*t[1]+a*t[0]];
 p([pt(.24,-.036),pt(length,0),pt(.24,.027)],i%2?'#ad8155':'#ecc787')
}
e(0,.5,.353,.353,'#db9455');e(0,.5,.323,.323,'#ffe197');e(.017,.508,.299,.299,'#1a3240');e(.065,.591,.163,.163,'#1c3441');
}});


