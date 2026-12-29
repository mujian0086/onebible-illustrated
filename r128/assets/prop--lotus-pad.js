// OneBible • prop/lotus-pad
BS.assets.define('prop/lotus-pad',{draw(g){
 const K=BS.chapterRecipe.recipes;
 const p=(a,c)=>K.p(g,a,c),r=(x,y,w,h,c)=>p([[x,y],[x+w,y],[x+w,y+h],[x,y+h]],c),e=(x,y,a,b,c)=>K.oval(g,x,y,a,b,c),line=(a,c,lw=.008)=>g.polyline(a,{stroke:c,lw,flat:true});
  for(const [x,y,w]of [[-.33,.142,.166],[.243,.16,.203],[.05,.076,.179],[-.181,.034,.163],[.371,.031,.111]]){
 e(x,y-.013,w,.043,'#1f705f');e(x,y,w,.04,'#699e67');p([[x,y],[x-.043,y-.034],[x+.022,y-.04]],'#347e77');
 for(const s of[-1,1])line([[x,y],[x+w*.92*s,y+.004]],'#8fc470',.005)}
 line([[-.146,.057],[-.117,.207],[-.084,.302]],'#4b7f55',.012);
 for(let j=-3;j<=3;j++){const d=j/3;p([[-.097,.271],[-.091+d*.09-.032,.342],[-.09+.157*d,.46-.081*Math.abs(d)],[-.082+d*.088+.039,.338],[-.065,.274]],j%2?'#efc4bb':'#fff7da')}
 e(-.085,.309,.049,.023,'#e8ad4b')
}});


