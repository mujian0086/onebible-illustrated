// OneBible • prop/leaning-wall
BS.assets.define('prop/leaning-wall',{draw(g){
 const K=BS.chapterRecipe.recipes;
 const p=(a,c)=>K.p(g,a,c),r=(x,y,w,h,c)=>p([[x,y],[x+w,y],[x+w,y+h],[x,y+h]],c),e=(x,y,a,b,c)=>K.oval(g,x,y,a,b,c),line=(a,c,lw=.008)=>g.polyline(a,{stroke:c,lw,flat:true});
 for(let j=0;j<7;j++)for(let i=0;i<4;i++){
 const x=-.467+i*.157+j*.009+j*j*.004,y=.015+j*.096-i*j*.004;
 p([[x,y],[x+.151,y-.009],[x+.153+j*.008,y+.072],[x+j*.009,y+.09]],['#a7734d','#c28d67','#c09164','#b37959'][(i+3*j)%4]);
 line([[x+.007+j*.009,y+.082],[x+.153+j*.008,y+.066]],'#f0c188',.012);
 }
 for(const [x,y]of [[.193,.034],[.331,.046],[.263,.124],[.437,.071]])e(x,y,.062,.041,'#ac7952');
 line([[-.16,.071],[-.18,.136],[-.117,.205],[-.144,.274],[-.063,.358],[-.091,.449],[.03,.527],[.031,.599]],'#684438',.016)
}});


