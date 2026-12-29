// OneBible • prop/shallows
BS.assets.define('prop/shallows',{draw(g){
 const K=BS.chapterRecipe.recipes;
 const p=(a,c)=>K.p(g,a,c),r=(x,y,w,h,c)=>p([[x,y],[x+w,y],[x+w,y+h],[x,y+h]],c),e=(x,y,a,b,c)=>K.oval(g,x,y,a,b,c),line=(a,c,lw=.008)=>g.polyline(a,{stroke:c,lw,flat:true});
  const lineCoast=[[-.59,.252],[-.333,.216],[-.212,.209],[.089,.226],[.194,.249],[.329,.254],[.46,.179],[.377,.125],[.488,.068],[.43,-.036]];
 p(lineCoast.concat([[-.59,-.036]]),'rgba(55,128,136,.85)');p(lineCoast.slice(5).map(([x,y])=>[x-.016,y]).concat([[.25,-.032],[.22,.084],[.286,.12],[.191,.199]]),'rgba(89,164,166,.58)');
 line(lineCoast.slice(5),'#9fcbc0',.007);
 for(let j=0;j<26;j++){let x=-.55+.866*((j*13.24)%9)/9,y=(j%7)*.027;line([[x,y],[x+.052,y+.002],[x+.086,y-.004]],j%3?'rgba(193,225,208,.7)':'#4f929c',.004)}
 for(const [x,y,w]of [[-.23,.155,.116],[.153,.231,.103],[-.389,.209,.086]])line([[x-w,y+.007],[x-w*.54,y-.006],[x+w*.45,y-.008],[x+w,y+.002]],'#ecedcc',.005)
}});


