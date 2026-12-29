// OneBible • prop/lattice
// Close view of a high wooden window. Place an onlooker behind it.
BS.assets.define('prop/lattice',{draw(g){
 const K=BS.chapterRecipe.recipes,p=(a,c)=>K.p(g,a,c),r=(x,y,w,h,c)=>p([[x,y],[x+w,y],[x+w,y+h],[x,y+h]],c);
 r(-.49,0,.98,.312,'#a87549');
 for(let j=0;j<3;j++){
  r(-.49,.104*j,.98,.006,'#d09d6c');
  for(let i=0;i<4;i++)r(-.368+.245*i-.084*(j%2),.104*j,.006,.104,'#80533c');
 }
 for(let x of [-.482,.407]){
  r(x,.301,.078,.618,'#72432d');r(x+.014,.301,.019,.606,'#b87f43');
 }
 for(let i=-2;i<=2;i++){
  const x=i*.135;r(x-.012,.32,.024,.525,'#754329');r(x-.012,.32,.009,.525,'#d39c60');
 }
 r(-.49,.278,.98,.063,'#61381f');r(-.497,.321,.994,.035,'#d7a569');
 r(-.478,.835,.956,.091,'#74422c');r(-.495,.91,.99,.026,'#d59d5f');
 for(let i=-3;i<=3;i++){const x=i*.118;p([[x,.899],[x+.034,.873],[x,.849],[x-.034,.873]],'#dab478');}
}});


