// OneBible • prop/quarter-day
BS.assets.define('prop/quarter-day',{draw(g){
 const K=BS.chapterRecipe.recipes;
 const p=(a,c)=>K.p(g,a,c),r=(x,y,w,h,c)=>p([[x,y],[x+w,y],[x+w,y+h],[x,y+h]],c),e=(x,y,a,b,c)=>K.oval(g,x,y,a,b,c),line=(a,c,lw=.008)=>g.polyline(a,{stroke:c,lw,flat:true});
 // Two separate quarters. The text does not specify the remaining half of the day.
const ring=(x,y,R,a,b,c)=>{let v=[[x,y]];for(let i=0;i<=30;i++){let t=a+i*(b-a)/30;v.push([x+R*Math.cos(t),y+R*Math.sin(t)])}p(v,c)};
e(0,.481,.456,.456,'#85654b');e(0,.481,.443,.443,'#f6dfb3');
for(let i=0;i<4;i++)ring(0,.481,.414,(1-i)*Math.PI/2-.022,-i*Math.PI/2+.022,['#316455','#995438','#d7c398','#d7c398'][i]);
e(0,.481,.033,.033,'#ffecb8');
for(let j=0;j<4;j++)line([[.096,.614+j*.041],[.26,.614+j*.041]],'#f4dda1',.011);
for(const d of [-1,1]){p([[.173+d*.012,.161],[.173+d*.065,.155],[.173+d*.086,.212],[.173+d*.019,.318],[.173+d*.008,.299]],'#f9db9b')}
}});


