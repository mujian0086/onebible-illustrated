// OneBible • prop/lion-stairs
BS.assets.define('prop/lion-stairs',{draw(g){
 const K=BS.chapterRecipe.recipes;
 const p=(a,c)=>K.p(g,a,c),r=(x,y,w,h,c)=>p([[x,y],[x+w,y],[x+w,y+h],[x,y+h]],c),e=(x,y,a,b,c)=>K.oval(g,x,y,a,b,c),line=(a,c,lw=.008)=>g.polyline(a,{stroke:c,lw,flat:true});
 // Six risers with two lions apiece, and a separate pair by the two arms.
 const lion=(x,y,s)=>{
  for(let t of [-1,1])e(x+t*.028*s,y+.019*s,.010*s,.012*s,'#89451e');
  e(x,y,.036*s,.034*s,'#844422');e(x,y+.002*s,.03*s,.029*s,'#c57b2f');
  e(x,y,.022*s,.023*s,'#ffdd87');
  for(let t of [-1,1]){e(x+t*.011*s,y+.006*s,.0037*s,.0034*s,'#613221');e(x+t*.006*s,y-.009*s,.009*s,.008*s,'#fff2c2')}
  p([[x-.006*s,y-.002*s],[x+.006*s,y-.002*s],[x,y-.01*s]],'#492816');
 };
 e(0,.809,.172,.157,'#8e552a');e(0,.81,.16,.146,'#edb63d');e(0,.81,.128,.121,'#fff2cd');
 r(-.172,.62,.344,.20,'#c58432');r(-.137,.672,.274,.151,'#fff2cd');
 r(-.199,.614,.398,.073,'#995225');r(-.203,.659,.406,.033,'#efbd45');
 for(let t of [-1,1]){r(.177*t-.019,.687,.038,.093,'#d99831');r(.177*t-.03,.763,.06,.022,'#fada72');lion(.261*t,.704,1.47)}
 for(let i=0;i<6;i++){
  let y=.013+i*.101,w=.49-i*.032;
  r(-w,y,2*w,.1,'#9b572d');r(-w,y+.01,2*w,.075,'#ead098');r(-w,y+.079,2*w,.017,'#fff0c7');
  r(-w*.49,y+.009,.98*w,.076,'#a95030');r(-w*.49,y+.079,.98*w,.012,'#f7c665');
  for(let t of [-1,1])lion(t*(w-.069),y+.061,1.16);
 }
}});


