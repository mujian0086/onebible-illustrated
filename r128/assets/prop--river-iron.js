// OneBible • prop/river-iron
BS.assets.define('prop/river-iron',{draw(g){
 const K=BS.chapterRecipe.recipes;
 const p=(a,c)=>K.p(g,a,c),r=(x,y,w,h,c)=>p([[x,y],[x+w,y],[x+w,y+h],[x,y+h]],c),e=(x,y,a,b,c)=>K.oval(g,x,y,a,b,c),line=(a,c,lw=.008)=>g.polyline(a,{stroke:c,lw,flat:true});
 // A loose piece of iron and the stick in the river. Shown from above.
for(let j=0;j<3;j++){
 let a=.467-.072*j,b=.093-.018*j;
 e(0,.13,a,b,'#d1ece0');e(0,.133,a-.013,b-.009,'#4f8c97');
}
p([[-.21,.16],[-.052,.179],[.066,.157],[.169,.193],[.169,.052],[.068,.101],[-.018,.074],[-.162,.091]],'#3f474e');
p([[-.209,.162],[-.028,.207],[.079,.18],[.149,.209],[.166,.189],[.055,.145],[-.147,.128]],'#9aa9ad');
e(-.046,.166,.049,.013,'#49545a');
p([[-.184,.242],[.015,.315],[.28,.332],[.288,.298],[.025,.283],[-.169,.209]],'#835534');
line([[-.173,.233],[.062,.306],[.277,.313]],'#d5a76d',.01);
}});


