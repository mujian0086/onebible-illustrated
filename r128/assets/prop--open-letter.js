// OneBible • prop/open-letter
BS.assets.define('prop/open-letter',{draw(g){
 const K=BS.chapterRecipe.recipes;
 const p=(a,c)=>K.p(g,a,c),r=(x,y,w,h,c)=>p([[x,y],[x+w,y],[x+w,y+h],[x,y+h]],c),e=(x,y,a,b,c)=>K.oval(g,x,y,a,b,c),line=(a,c,lw=.008)=>g.polyline(a,{stroke:c,lw,flat:true});
 // Fold lines and broken rows of ink. No wax seal.
p([[-.46,.05],[.477,.005],[.459,.637],[-.44,.677]],'#997654');
p([[-.466,.067],[.461,.024],[.442,.655],[-.462,.694]],'#f4dfae');
p([[-.162,.056],[-.176,.682],[.112,.669],[.137,.04]],'#fbe9bb');
p([[.137,.04],[.112,.669],[.144,.669],[.161,.04]],'#e0bc86');
line([[-.46,.34],[.454,.298]],'#d8b783',.012);
for(let j=0;j<6;j++){
 let y=.562-j*.078,x=j===0?.08:-.38;
 for(let k=0;k<10 && x<.35;k++){
  const w=Math.min(.375-x,.035+.139*Math.abs(Math.sin(j*31+k*28)));
  line([[x,y-x*.044],[x+w,y-(x+w)*.044]],j===0?'#875934':'#ac8253',.015);x+=w+.033;
 }
}
}});


