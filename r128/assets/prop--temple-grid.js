// OneBible • prop/temple-grid
BS.assets.define('prop/temple-grid',{draw(g){
 const K=BS.chapterRecipe.recipes;
 const p=(a,c)=>K.p(g,a,c),r=(x,y,w,h,c)=>p([[x,y],[x+w,y],[x+w,y+h],[x,y+h]],c),e=(x,y,a,b,c)=>K.oval(g,x,y,a,b,c),line=(a,c,lw=.008)=>g.polyline(a,{stroke:c,lw,flat:true});
 // Plan in cubits, each square is 5 by 5. The inner room is highlighted.
 const u=.075,origin=-6*u;
 r(origin-.014,.048,12*u+.028,4*u+.028,'#5d4b32');
 r(origin,.062,12*u,4*u,'#ebdbb3');r(2*u,.062,4*u,4*u,'#eca443');
 for(let i=0;i<=12;i++){
  const x=origin+i*u;line([[x,.062],[x,.362]],'#978061',.0024);line([[x,.008],[x,.031]],'#816949',.004);
 }
 for(let i=0;i<=4;i++){
  const y=.062+i*u;line([[origin,y],[-origin,y]],'#978061',.0024);line([[-.494,y],[-.48,y]],'#816949',.004);
 }
 line([[origin,.019],[-origin,.019]],'#816949',.004);line([[-.486,.062],[-.486,.362]],'#816949',.004);
 line([[.15,.062],[.15,.362]],'#754b29',.009);
 line([[.154,.367],[.45,.367]],'#fbdf88',.005);

}});


