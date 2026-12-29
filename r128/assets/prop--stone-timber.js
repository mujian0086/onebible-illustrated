// OneBible • prop/stone-timber
BS.assets.define('prop/stone-timber',{draw(g){
 const K=BS.chapterRecipe.recipes;
 const p=(a,c)=>K.p(g,a,c),r=(x,y,w,h,c)=>p([[x,y],[x+w,y],[x+w,y+h],[x,y+h]],c),e=(x,y,a,b,c)=>K.oval(g,x,y,a,b,c),line=(a,c,lw=.008)=>g.polyline(a,{stroke:c,lw,flat:true});
 // Three courses of stone beneath a single wooden beam, Ezra 6:4.
for(let row=0;row<3;row++){
 let x=-.48,y=row*.129;
 for(const [i,w]of (row%2?[.15,.32,.32,.17]:[.32,.32,.32]).entries()){
  r(x,y,w-.005,.124,['#b9976c','#cab389','#c1a478'][(row+i)%3]);
  p([[x,y],[x+.014,y+.012],[x+w-.016,y+.013],[x+w-.005,y]],'#8a745a');
  p([[x,y+.124],[x+.014,y+.11],[x+w-.013,y+.11],[x+w-.005,y+.124]],'#f2dbac');
  line([[x+.014,y+.02],[x+.014,y+.11]],'#e2c69d',.009);
  x+=w;
 }
 p([[.475,y],[.5,y+.037],[.5,y+.155],[.475,y+.124]],'#877256');
}
r(-.497,.39,.991,.114,'#814929');r(-.497,.49,.991,.022,'#cc8846');
for(let i=0;i<3;i++)line([[-.49,.41+i*.026],[-.25,.414+i*.024],[.05,.406+i*.024],[.21,.417+i*.025],[.49,.414+i*.028]],i?'#b77036':'#64361f',.011);
for(const x of [-.42,.42]){r(x-.019,.389,.038,.123,'#5f4031');e(x,.459,.009,.009,'#d9af6f')}
}});


