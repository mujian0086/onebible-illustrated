// OneBible • prop/shadow-return
BS.assets.define('prop/shadow-return',{draw(g){
 const K=BS.chapterRecipe.recipes;
 const p=(a,c)=>K.p(g,a,c),r=(x,y,w,h,c)=>p([[x,y],[x+w,y],[x+w,y+h],[x,y+h]],c),e=(x,y,a,b,c)=>K.oval(g,x,y,a,b,c),line=(a,c,lw=.008)=>g.polyline(a,{stroke:c,lw,flat:true});
 // Diagram of ten intervals, not a reconstruction of the physical dial.
 p([[-.494,.013],[.494,.013],[.465,.434],[-.465,.434]],'#8a572e');
 r(-.456,.043,.912,.364,'#d8a760');
 for(let i=0;i<10;i++){let x=-.411+i*.082;
  r(x+.001,.088,.08,.218,i%2?'#edca7a':'#f8d897');
  line([[x,.072],[x,.321]],'#875429',.004);
  e(x+.041,.107,.006,.006,'#bc8b4f');
 }
 line([[.409,.072],[.409,.321]],'#875429',.004);
 for(let s of [-1,1])p([[0,.088],[.410*s,.31],[.410*s,.266],[.022*s,.086]],s===1?'#b99d71':'#344b56');
 line([[.403,.357],[-.365,.357]],'#744530',.01);
 p([[-.429,.357],[-.343,.394],[-.343,.323]],'#744530');e(0,.082,.025,.025,'#644027');
}});


