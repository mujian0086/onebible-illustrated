// OneBible • prop/breath-sparks
BS.assets.define('prop/breath-sparks',{draw(g){
 const K=BS.chapterRecipe.recipes;
 const p=(a,c)=>K.p(g,a,c),r=(x,y,w,h,c)=>p([[x,y],[x+w,y],[x+w,y+h],[x,y+h]],c),e=(x,y,a,b,c)=>K.oval(g,x,y,a,b,c),line=(a,c,lw=.008)=>g.polyline(a,{stroke:c,lw,flat:true});
  for(let j=0;j<5;j++){const x=-.22+j*.127,y=.272+j*.123;e(x,y,.088+j*.014,.091+j*.007,'rgba(190,178,155,.25)')}
 const flame=[[-.489,.084],[-.296,.164],[-.178,.31],[-.216,.206],[-.051,.352],[-.071,.213],[.129,.43],[.079,.272],[.174,.269],[.013,.144],[-.149,.079],[-.063,.071],[-.234,.032]];
 p(flame,'#db6538');p([[-.47,.079],[-.282,.149],[-.247,.125],[-.173,.2],[-.181,.134],[-.055,.201],[-.162,.084],[-.311,.063]],'#ffd475');
 for(let j=0;j<22;j++){const x=-.347+.704*((j*9)%22)/22,y=(x+.37)*.53+.297+.09*Math.sin(j*1.5)+.118*Math.cos(j*7.6);p([[x,y],[x+.013,y+.046],[x+.036,y+.068],[x+.024,y+.01]],j%2?'#ffb94b':'#ffdd93')}
}});


