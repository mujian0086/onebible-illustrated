// OneBible • prop/embroidered-cloth
BS.assets.define('prop/embroidered-cloth',{draw(g){
 const K=BS.chapterRecipe.recipes;
 const p=(a,c)=>K.p(g,a,c),r=(x,y,w,h,c)=>p([[x,y],[x+w,y],[x+w,y+h],[x,y+h]],c),e=(x,y,a,b,c)=>K.oval(g,x,y,a,b,c),line=(a,c,lw=.008)=>g.polyline(a,{stroke:c,lw,flat:true});
 p([[-.44,.029],[-.359,.851],[.344,.851],[.44,.036]],'#693837');r(-.349,.129,.694,.73,'#873d38');
 for(let j=0;j<5;j++)for(let i=0;i<4;i++){const x=-.238+i*.157,y=.174+j*.134;
 p([[x-.073,y],[x,y+.066],[x+.073,y],[x,y-.066]],'#d79738');p([[x-.051,y],[x,y+.048],[x+.051,y],[x,y-.048]],(j+i)%2?'#7b3f38':'#4f6661');e(x,y,.017,.02,'#f9db7e')}
 for(let k=0;k<2;k++){r(-.344,.062+.031*k,.688,.015,'#f9d57e');r(-.344,.774+.031*k,.688,.015,'#f9d57e')}
 for(let i=0;i<20;i++){r(-.351+.035*i,.004,.015,.08,'#eab853');r(-.351+.035*i,.004,.005,.08,'#ffeab3')}
 r(-.377,.809,.75,.064,'#9b4336');r(-.366,.861,.738,.024,'#ffcc62');e(.369,.839,.038,.047,'#63352b')
}});


