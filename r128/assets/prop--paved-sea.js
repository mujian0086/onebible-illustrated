// OneBible • prop/paved-sea
BS.assets.define('prop/paved-sea',{draw(g){
 const K=BS.chapterRecipe.recipes;
 const p=(a,c)=>K.p(g,a,c),r=(x,y,w,h,c)=>p([[x,y],[x+w,y],[x+w,y+h],[x,y+h]],c),e=(x,y,a,b,c)=>K.oval(g,x,y,a,b,c),line=(a,c,lw=.008)=>g.polyline(a,{stroke:c,lw,flat:true});
 // The same bronze sea, after moving it onto stone pavement in 2 Kings 16:17.
 r(-.498,.003,.996,.986,'#645446');
 for(let j=0;j<6;j++)for(let i=0;i<5;i++)r(-.49+.197*i,.014+.162*j,.19,.154,['#ac9980','#9b896e','#b9a48b'][(i+2*j)%3]);
 for(const [d,c]of[[.333,'#774827'],[.324,'#f5bf74'],[.296,'#ac633e'],[.28,'#5e5044'],[.259,'#4a8895'],[.228,'#78aca9']])e(0,.494,d,d,c);
 for(let i=0;i<40;i++)e(.31*Math.sin(i*.157),.494+.31*Math.cos(i*.157),.009,.009,'#894524');
 for(let i=0;i<4;i++)e((i%2?1:-1)*.082,.395+.062*i,.081,.009,'#abcfbd');
}});


