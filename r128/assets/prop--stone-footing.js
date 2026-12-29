// OneBible • prop/stone-footing
BS.assets.define('prop/stone-footing',{draw(g){
 const K=BS.chapterRecipe.recipes;
 const p=(a,c)=>K.p(g,a,c),r=(x,y,w,h,c)=>p([[x,y],[x+w,y],[x+w,y+h],[x,y+h]],c),e=(x,y,a,b,c)=>K.oval(g,x,y,a,b,c),line=(a,c,lw=.008)=>g.polyline(a,{stroke:c,lw,flat:true});
 // Parallel courses recede towards the far edge. Leave the heart of the site open.
const edge=(x,y)=>[x*(1-.48*y),y*.24];
function stone(x1,x2,y1,y2,alt) {
 const [a,b]=edge(x1,y1),[c,d]=edge(x2,y1),[i,j]=edge(x1,y2),[k,l]=edge(x2,y2);
 p([[a,b],[c,d],[k,l],[i,j]],'#726353');
 p([[a,b],[c,d],[c,d+.063],[a,b+.063]],alt?'#ad9373':'#c0aa83');
 p([[i,j],[a,b],[a,b+.063],[i,j+.063]],'#8e765e');
 p([[k,l],[c,d],[c,d+.063],[k,l+.063]],'#806b55');
 p([[a,b+.063],[c,d+.063],[k,l+.063],[i,j+.063]],alt?'#e8d6ac':'#f1e1c3');
 line([[a,b+.061],[c,d+.061]],'#ffeacb',.006);
}
for(let j=5;j>=0;j--)for(let i=0;i<6;i++){
 if(j>0&&j<5&&i>0&&i<5)continue;
 stone(-.49+i*.164,-.331+i*.164,j/6,j/6+.156,(i+j)%2);
}
}});


