// OneBible • prop/silver-trumpet
BS.assets.define('prop/silver-trumpet',{draw(g){
 const K=BS.chapterRecipe.recipes;
 const p=(a,c)=>K.p(g,a,c),r=(x,y,w,h,c)=>p([[x,y],[x+w,y],[x+w,y+h],[x,y+h]],c),e=(x,y,a,b,c)=>K.oval(g,x,y,a,b,c),line=(a,c,lw=.008)=>g.polyline(a,{stroke:c,lw,flat:true});
 // The straight trumpet widens to a silver bell.
p([[-.489,.08],[.18,.115],[.303,.15],[.445,.233],[.46,.007],[.328,.061],[.14,.077],[-.49,.052]],'#646670');
p([[-.46,.088],[.204,.124],[.326,.168],[.443,.235],[.435,.139],[.314,.121],[.193,.099],[-.462,.067]],'#f3edda');
p([[-.489,.061],[.241,.083],[.434,.044],[.437,.117],[.216,.107],[-.486,.078]],'#bfc5c8');
for(const x of [-.48,-.22,.237])r(x,.077+x*.043,.026,.051,'#d6ad6b');
e(.445,.12,.043,.119,'#f7edd5');e(.45,.119,.031,.103,'#626474');e(.462,.112,.012,.068,'#383c4b')
}});


