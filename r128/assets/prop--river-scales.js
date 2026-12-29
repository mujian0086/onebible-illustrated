// OneBible • prop/river-scales
BS.assets.define('prop/river-scales',{draw(g){
 const K=BS.chapterRecipe.recipes;
 const p=(a,c)=>K.p(g,a,c),r=(x,y,w,h,c)=>p([[x,y],[x+w,y],[x+w,y+h],[x,y+h]],c),e=(x,y,a,b,c)=>K.oval(g,x,y,a,b,c),line=(a,c,lw=.008)=>g.polyline(a,{stroke:c,lw,flat:true});
  e(0,.064,.476,.057,'rgba(34,34,34,.36)');p([[-.444,.046],[-.459,.267],[-.232,.456],[.234,.451],[.452,.297],[.451,.054]],'#273c37');
 for(let row=0;row<5;row++){
 const ids=row<2?7:9;
 for(let j=0;j<ids;j++){const x=(j-(ids-1)*.5)*.102,y=.419-row*.071-.002*(j-(ids-1)*.5)**2,dy=row<2?.032:.009;
 const a=[[x-.051,y],[x-.051,y-.057],[x,y-.069],[x+.05,y-.057],[x+.05,y]],ridge=[x-.011,y+dy];
 p(a.concat([ridge]),['#506353','#455d49','#617966','#708363','#839168'][row]);p([[x-.023,y-.038],ridge,[x-.007,y-.05]],'#99ab79');p([[x-.007,y-.05],ridge,[x+.024,y-.033]],'#3b594a');
 line([a[1],a[2],a[3]],'#203a36',.006)}
 }
}});


