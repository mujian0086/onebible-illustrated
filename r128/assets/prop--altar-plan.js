// OneBible • prop/altar-plan
BS.assets.define('prop/altar-plan',{draw(g){
 const K=BS.chapterRecipe.recipes;
 const p=(a,c)=>K.p(g,a,c),r=(x,y,w,h,c)=>p([[x,y],[x+w,y],[x+w,y+h],[x,y+h]],c),e=(x,y,a,b,c)=>K.oval(g,x,y,a,b,c),line=(a,c,lw=.008)=>g.polyline(a,{stroke:c,lw,flat:true});
 // Overhead schematic of twelve stones and the channel. Count is explicit; placement is interpretive.
e(0,.49,.494,.458,'#805637');e(0,.49,.474,.439,'#86b9c6');e(0,.49,.402,.368,'#4c766f');e(0,.49,.386,.352,'#c39463');
for(let k=0;k<12;k++){
 let t=k*Math.PI/6,x=.292*Math.sin(t),y=.49+.275*Math.cos(t);
 let v=[[-.045,-.056],[.039,-.062],[.067,-.013],[.049,.049],[-.019,.069],[-.066,.039],[-.07,-.014]];
 let poly=(m,h)=>v.map(([a,b])=>[x+m*(Math.cos(t)*a+Math.sin(t)*b),y+h+m*(-Math.sin(t)*a+Math.cos(t)*b)]);
 p(poly(1.04,-.008),'#6d5647');p(poly(.99,.006),k%2?'#ccb99e':'#b69f85');p(poly(.72,.018),k%2?'#f4dfbd':'#e4d0ae');
}
for(let k of [-1,1])for(let j of [-1,1])line([[-.14,.49+.04*j+.074*k],[.14,.49+.04*j-.074*k]],k>0?'#7d482e':'#ac713b',.026)
}});


