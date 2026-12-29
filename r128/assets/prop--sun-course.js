// OneBible • prop/sun-course
BS.assets.define('prop/sun-course',{draw(g){
 const K=BS.chapterRecipe.recipes;
 const p=(a,c)=>K.p(g,a,c),r=(x,y,w,h,c)=>p([[x,y],[x+w,y],[x+w,y+h],[x,y+h]],c),e=(x,y,a,b,c)=>K.oval(g,x,y,a,b,c),line=(a,c,lw=.008)=>g.polyline(a,{stroke:c,lw,flat:true});
 for(let j=0;j<27;j++){
 const pt=t=>[-.451*Math.cos(t),.06+.296*Math.sin(t)];
 line([pt(j*Math.PI/27),pt((j+.69)*Math.PI/27)],'#edb756',.007)
 }
 p([[.465,.048],[.412,.102],[.454,.094],[.463,.134]],'#ffce6e');
 const x=-.083,y=.348;
 for(let j=0;j<13;j++){let t=j*Math.PI*2/13;line([[x+.072*Math.cos(t),y+.072*Math.sin(t)],[x+.098*Math.cos(t),y+.098*Math.sin(t)]],'#e7a039',.007)}
 e(x,y,.063,.063,'#d88824');e(x,y,.056,.056,'#ffe393');e(x,y,.042,.042,'#fff5c8');
 p([[-.49,.01],[-.39,.13],[-.309,.082],[-.138,.022],[.19,.018],[.32,.085],[.39,.035],[.459,.064],[.49,.007]],'#ba7540');
 p([[-.466,.01],[-.247,.08],[.07,.03],[.194,.052],[.292,.071],[.416,.007]],'#6e7658')
}});


