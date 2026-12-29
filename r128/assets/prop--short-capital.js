// OneBible • prop/short-capital
BS.assets.define('prop/short-capital',{draw(g){
 const K=BS.chapterRecipe.recipes;
 const p=(a,c)=>K.p(g,a,c),r=(x,y,w,h,c)=>p([[x,y],[x+w,y],[x+w,y+h],[x,y+h]],c),e=(x,y,a,b,c)=>K.oval(g,x,y,a,b,c),line=(a,c,lw=.008)=>g.polyline(a,{stroke:c,lw,flat:true});
 // Height ratio from 2 Kings 25:17. Shaft 18, capital 3 cubits.
 const h=18/21;
 r(-.08,0,.16,h,'#673e2e');r(-.068,0,.123,h,'#aa6338');r(-.037,0,.021,h,'#efb567');
 for(let v of [.01,.035,h-.024]){r(-.098,v,.196,.018,'#613827');r(-.093,v+.007,.186,.008,'#dea257')}
 p([[-.091,h],[-.161,.941],[-.124,.986],[.124,.986],[.161,.941],[.091,h]],'#a15a33');
 for(let s of [-1,1])for(let j=-3;j<4;j++)line([[j*.029,h+.003],[j*.032+s*.033,.983]],'#e9ad69',.007);
 for(let j=-4;j<5;j++)e(j*.031,.948,.013,.015,j%2?'#892e24':'#d0522a');
 r(-.158,.982,.316,.018,'#633725');r(-.147,.989,.294,.007,'#e5a964');
}});


