// OneBible • prop/temple-plan
BS.assets.define('prop/temple-plan',{draw(g){
 const K=BS.chapterRecipe.recipes;
 const p=(a,c)=>K.p(g,a,c),r=(x,y,w,h,c)=>p([[x,y],[x+w,y],[x+w,y+h],[x,y+h]],c),e=(x,y,a,b,c)=>K.oval(g,x,y,a,b,c),line=(a,c,lw=.008)=>g.polyline(a,{stroke:c,lw,flat:true});
 // Front at left. Unit = 1/80, inner chamber at right. Profile marks are schematic.
 const u=.0125,x=-35*u,y=.055,H=20*u;
 r(x-.026,y-.026,70*u+.052,H+.052,'#624630');r(x-.016,y-.014,70*u+.032,H+.028,'#f3d9a1');
 r(x,y,10*u,H,'#b9865b');r(x+10*u,y,40*u,H,'#bf974e');r(x+50*u,y,20*u,H,'#f7cf61');
 for(let i=0;i<=14;i++){const m=x+i*5*u;line([[m,y-.04],[m,y-(i%2?.052:.071)]],'#f2da93',.0046);}
 for(let i=0;i<=4;i++)line([[x+70*u+.037,y+i*5*u],[x+70*u+.061,y+i*5*u]],'#f2da93',.0048);
 for(let i=1;i<20;i++){const z=y+i*u;line([[x+10*u,z],[x+70*u,z]],'#edc683',.002);}
 for(let i=0;i<2;i++)for(let m of [10,50]){const w=(m===50?8:7.5)*u;r(x+m*u-.006,y+(i?H-w:0),.012,w,'#553a26');}
 for(let i of [3,17]){e(x+2*u,y+i*u,.019,.019,'#55372a');e(x+2*u,y+i*u,.012,.012,'#edba6e');}
 const ox=x+60*u,oy=y+H/2;
 r(ox-.041,oy-.021,.082,.042,'#84512e');r(ox-.033,oy-.016,.066,.032,'#ffe88d');r(x+46*u,y+H/2-.02,.034,.04,'#86633b');
 for(const z of [x+16*u,x+22*u,x+28*u,x+34*u,x+40*u])for(const dy of [.039,H-.039]){e(z,y+dy,.012,.012,'#724d32');e(z,y+dy,.007,.007,'#fde38c');}
}});


