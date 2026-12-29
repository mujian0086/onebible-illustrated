// OneBible • prop/red-window
// A casement built into the wall at Jericho. Brick courses and a hanging scarlet cord.
BS.assets.define('prop/red-window',{draw(g){
 const K=BS.chapterRecipe.recipes,p=(pts,c)=>K.p(g,pts,c),r=(x,y,w,h,c)=>p([[x,y],[x+w,y],[x+w,y+h],[x,y+h]],c);
 r(-.51,0,1.02,.894,'#79574b');
 for(let row=0;row<8;row++){
  for(let j=0;j<5;j++){
   const start=j*.25-.5-(row%2)*.125;
   const x=Math.max(-.5,start),w=Math.min(.5,start+.25)-x;
   if(w>.01){r(x,row*.11+.01,w-.008,.098,['#cda178','#b88764','#c18f65','#c59873'][(j*3+row)%4]);r(x,row*.11+.098,w-.008,.011,'#debb8e');}
  }
 }
 r(-.531,.883,1.062,.062,'#774531');r(-.54,.913,1.08,.028,'#ca9664');
 r(-.198,.41,.396,.365,'#64422d');r(-.166,.448,.321,.285,'#362d2a');
 r(-.235,.402,.467,.05,'#ebc493');r(-.235,.396,.467,.018,'#916143');
 const rope=[[-.05,.548],[-.028,.406],[-.029,.33],[.032,.195],[.019,.026],[-.013,-.047]];
 g.polyline(rope,{stroke:'#791f22',lw:.038,flat:true});
 g.polyline(rope.map(([x,y])=>[x-.009,y]),{stroke:'#ea4c34',lw:.017,flat:true});
 K.oval(g,-.029,.429,.041,.029,'#b22024');
}});


