// OneBible • prop/half-wall
BS.assets.define('prop/half-wall',{draw(g){
 const K=BS.chapterRecipe.recipes;
 const p=(a,c)=>K.p(g,a,c),r=(x,y,w,h,c)=>p([[x,y],[x+w,y],[x+w,y+h],[x,y+h]],c),e=(x,y,a,b,c)=>K.oval(g,x,y,a,b,c),line=(a,c,lw=.008)=>g.polyline(a,{stroke:c,lw,flat:true});
 // Dressed stone keeps its broken upper edge until the gaps are closed.
for(let j=0;j<3;j++)for(let i=0;i<(j%2?7:6);i++){
 let x=-.492+Math.max(0,i-(j%2)*.5)*.164,y=j*.082,w=(j===1&&(i===0||i===6))?.082:.164;
 if(j===2 && i===4)continue;
 let h=.079,d=(i+j)%3;
 r(x,y,w-.003,h,['#b59979','#9c8366','#c7ad8a'][d]);r(x,y,w-.003,.007,'#83684f');
 p([[x,y+h],[x+w-.003,y+h],[x+w-.018,y+h-.014],[x+.01,y+h-.014]],'#ebd8ae');
 line([[x+.008,y+.011],[x+.008,y+h-.015]],'#e4caa3',.005);
 if(j===2||j===1&&i===5)p([[x,y+h],[x+w-.003,y+h],[x+w-.01,y+h+.024],[x+.011,y+h+.024]],'#efdeba');
}
}});


