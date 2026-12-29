// OneBible • prop/wind-chaff
BS.assets.define('prop/wind-chaff',{draw(g){
 const K=BS.chapterRecipe.recipes;
 const p=(a,c)=>K.p(g,a,c),r=(x,y,w,h,c)=>p([[x,y],[x+w,y],[x+w,y+h],[x,y+h]],c),e=(x,y,a,b,c)=>K.oval(g,x,y,a,b,c),line=(a,c,lw=.008)=>g.polyline(a,{stroke:c,lw,flat:true});
  for(let j=0;j<3;j++){
 const route=[];for(let k=0;k<12;k++)route.push([-.491+.087*k,.106+.052*j+.034*Math.sin(k*.68+j*7)+.009*k]);
 line(route,'rgba(255,248,209,.51)',.003)}
 for(let i=0;i<64;i++){const x=-.457+(i*79%90)*.01,y=.158+.079*Math.sin(i*7.87)+x*.208+.053*Math.cos(16*i),a=Math.sin(37*i)*1.46;
 const v=[[-.017,0],[-.003,.006],[.014,.005],[.023,-.004],[.004,-.004]].map(([q,z])=>[x+q*Math.cos(a)-z*Math.sin(a),y+q*Math.sin(a)+z*Math.cos(a)]);p(v,['#89532d','#bd7338','#dba448','#a6763c'][i%4]);}
 for(let i=0;i<30;i++){let x=-.449+(i%10)*.036+i*.0018,y=.012+.027*Math.sin(i*16);line([[x,y],[x+.021,y+.009]],'#a36932',.005)}
}});


