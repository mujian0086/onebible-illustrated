// OneBible • prop/reed-pipe
BS.assets.define('prop/reed-pipe',{draw(g){
 const K=BS.chapterRecipe.recipes;
 const p=(a,c)=>K.p(g,a,c),r=(x,y,w,h,c)=>p([[x,y],[x+w,y],[x+w,y+h],[x,y+h]],c),e=(x,y,a,b,c)=>K.oval(g,x,y,a,b,c),line=(a,c,lw=.008)=>g.polyline(a,{stroke:c,lw,flat:true});
  e(-.035,.02,.429,.027,'rgba(43,25,34,.33)');const axis=(a,b)=>[-.413+.819*a-.293*b,.079+.254*a+.954*b],rect=(x,y,w,h,c)=>p([[x,y],[x+w,y],[x+w,y+h],[x,y+h]].map(v=>axis(...v)),c);
 rect(0,-.046,1,.091,'#9f6130');rect(0,.007,1,.031,'#d49a53');rect(0,.027,1,.012,'#e0b675');
 for (let t of [.031,.084,.51,.836,.923])rect(t,-.046,.019,.091,'#644433');
 for(let t of [.227,.3,.373,.595,.668,.741])e(...axis(t,.015),.017,.014,'#45342e');
 e(...axis(0,0),.026,.043,'#73482d');e(...axis(0,0),.019,.033,'#472c29');e(...axis(1,0),.017,.042,'#b5794a')
}});


