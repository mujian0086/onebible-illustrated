// OneBible • prop/leaf-drift
BS.assets.define('prop/leaf-drift',{draw(g){
 const K=BS.chapterRecipe.recipes;
 const p=(a,c)=>K.p(g,a,c),r=(x,y,w,h,c)=>p([[x,y],[x+w,y],[x+w,y+h],[x,y+h]],c),e=(x,y,a,b,c)=>K.oval(g,x,y,a,b,c),line=(a,c,lw=.008)=>g.polyline(a,{stroke:c,lw,flat:true});
  for(const [x,y,t] of [[-.39,.207,-.3],[-.233,.287,.32],[-.087,.097,.14],[.115,.17,-.21],[.24,.273,-.44],[.39,.236,.21]]){
 const path=(v)=>v.map(([a,b])=>[x+a*Math.cos(t)-b*Math.sin(t),y+b*Math.cos(t)+a*Math.sin(t)]);
 line(path([[-.135,-.024],[-.096,-.007],[-.074,-.006]]),'rgba(255,239,201,.5)',.002);
 p(path([[-.038,0],[-.02,.024],[.012,.019],[.044,.008],[.062,-.004],[.012,-.017],[-.006,-.023]]),x>0?'#955035':'#ad673c');
 p(path([[-.038,0],[-.02,.024],[.012,.019],[.044,.008],[.062,-.004],[0,.002]]),'#dfab53');line(path([[-.058,-.008],[-.026,.002],[.033,-.001]]),'#774937',.003)}
 for(let i=0;i<8;i++){const x=(i*.27)%1-.51,y=i%3*.034+.013;line([[x,y],[x+.063,y+.017*(i%2?1:-1)]],'#b58434',.005)}
}});


