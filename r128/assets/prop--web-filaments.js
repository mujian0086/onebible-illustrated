// OneBible • prop/web-filaments
BS.assets.define('prop/web-filaments',{draw(g){
 const K=BS.chapterRecipe.recipes;
 const p=(a,c)=>K.p(g,a,c),r=(x,y,w,h,c)=>p([[x,y],[x+w,y],[x+w,y+h],[x,y+h]],c),e=(x,y,a,b,c)=>K.oval(g,x,y,a,b,c),line=(a,c,lw=.008)=>g.polyline(a,{stroke:c,lw,flat:true});
 const points=Array.from({length:11},(_,j)=>{const a=2*Math.PI*j/11,len=.385+.049*Math.sin(j*3.9);return [Math.sin(a)*len,.49+Math.cos(a)*len]});
const pt=([x,y],s)=>[x*s,.49+(y-.49)*s];
for(let i=0;i<points.length;i++){
 const a=points[i],b=points[(i+1)%points.length];
 line([[0,.49],pt(a,1.13)],'#feefcd',.006);
 for(let j=1;j<=6;j++){if(i===2&&j>=4||i===3&&j>=5)continue;
  line([pt(a,j/6),pt([(a[0]+b[0])/2,(a[1]+b[1])/2],j*.146),pt(b,j/6)],'#e6d7b4',.004);
 }
}
line([pt(points[2],.83),[.257,.467],[.287,.401]],'#f5e1c3',.006);
e(.012,.492,.029,.036,'#332c27');e(.022,.542,.022,.024,'#3c3026');
for(const f of [-1,1])for(let j=0;j<4;j++)line([[.013,.506],[.013+f*.043,.451+j*.039],[.013+f*.074,.423+.058*j]],'#362923',.006);

}});


