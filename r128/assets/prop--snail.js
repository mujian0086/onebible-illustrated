// OneBible • prop/snail
BS.assets.define('prop/snail',{draw(g){
 const K=BS.chapterRecipe.recipes;
 const p=(a,c)=>K.p(g,a,c),r=(x,y,w,h,c)=>p([[x,y],[x+w,y],[x+w,y+h],[x,y+h]],c),e=(x,y,a,b,c)=>K.oval(g,x,y,a,b,c),line=(a,c,lw=.008)=>g.polyline(a,{stroke:c,lw,flat:true});
 p([[-.485,.031],[-.298,.089],[.208,.123],[.292,.203],[.414,.194],[.447,.093],[.312,.024]],'#766443');e(.327,.176,.113,.096,'#c29b60');
for(let j of [0,1]){let x=.358+.115*j;line([[.324+.052*j,.228],[x,.363-.014*j]],'#694833',.023);e(x,.363-.014*j,.027,.027,'#432a20')}
e(-.075,.289,.293,.279,'#7b4934');e(-.09,.3,.251,.245,'#c78343');let a=[];
for(let j=0;j<63;j++){let t=j*.196,w=.016+j*.00362;a.push([-.083+Math.cos(t)*w,.287+Math.sin(t)*w])}line(a,'#f2bf73',.024);
for(let j=0;j<5;j++)line([[-.4+j*.113,.039],[-.343+.11*j,.039]],'#d5a757',.012)
}});


