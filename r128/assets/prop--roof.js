// OneBible • prop/roof
// Cutaway of the rooftop. Foreground parapet stops below waist level.
BS.assets.define('prop/roof',{draw(g){
 const K=BS.chapterRecipe.recipes,p=(pts,c)=>K.p(g,pts,c),r=(x,y,w,h,c)=>p([[x,y],[x+w,y],[x+w,y+h],[x,y+h]],c);
 r(-.5,.005,1,.137,'#8c6247');
 for(let row=0;row<4;row++){
  for(let j=0;j<9;j++){
   const start=j*.125-.5-(row%2)*.0625;
   const x=Math.max(-.5,start),w=Math.min(.5,start+.125)-x;
   if(w>.001)r(x,row*.032+.009,w-.004,.03,['#ae7957','#bb8c6e','#b27c5d'][(j*3+j+row)%3]);
  }
 }
 r(-.518,.129,1.036,.018,'#c39061');r(-.52,.143,1.04,.011,'#f5c589');
 r(-.287,.001,.105,.106,'#6f4739');r(-.274,0,.078,.098,'#382b29');
 r(.224,.001,.105,.106,'#724c36');r(.235,.007,.081,.092,'#463028');
}});


