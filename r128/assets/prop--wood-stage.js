// OneBible • prop/wood-stage
BS.assets.define('prop/wood-stage',{draw(g){
 const K=BS.chapterRecipe.recipes;
 const p=(a,c)=>K.p(g,a,c),r=(x,y,w,h,c)=>p([[x,y],[x+w,y],[x+w,y+h],[x,y+h]],c),e=(x,y,a,b,c)=>K.oval(g,x,y,a,b,c),line=(a,c,lw=.008)=>g.polyline(a,{stroke:c,lw,flat:true});
 // A shallow timber dais. Top y=.247 along the centre line.
r(-.484,.01,.968,.188,'#64442f');
for(let i=0;i<12;i++){let x=-.473+i*.079;
 r(x,.016,.074,.178,i%2?'#ae7043':'#995836');r(x,.019,.011,.17,'#c98c55');
 e(x+.04,.071,.006,.006,'#684532');
}
for(const x of [-.49,-.168,.147,.451]){r(x,.002,.038,.193,'#73452b');r(x,.007,.009,.18,'#9e6539')}
r(-.499,.155,.998,.039,'#865435');
p([[-.5,.197],[-.446,.29],[.446,.29],[.5,.197]],'#deab71');
for(let i=1;i<4;i++)line([[-.5+i*.015,.197+i*.023],[.5-i*.015,.197+i*.023]],'#b3824f',.005);
r(-.5,.18,1,.022,'#f0c38b');
}});


