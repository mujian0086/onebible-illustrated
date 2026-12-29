// OneBible • prop/branch-stream
BS.assets.define('prop/branch-stream',{draw(g){
 const K=BS.chapterRecipe.recipes;
 const p=(a,c)=>K.p(g,a,c),r=(x,y,w,h,c)=>p([[x,y],[x+w,y],[x+w,y+h],[x,y+h]],c),e=(x,y,a,b,c)=>K.oval(g,x,y,a,b,c),line=(a,c,lw=.008)=>g.polyline(a,{stroke:c,lw,flat:true});
 const paths=[[[-.49,.094],[-.39,.058],[-.24,.101],[-.04,.083],[.143,.142],[.345,.133],[.496,.151]],[[-.247,.104],[-.198,.17],[-.12,.193],[.079,.207],[.251,.183],[.377,.135]],[[-.045,.083],[.023,.048],[.191,.017],[.29,.079],[.357,.132]]];
 for(const [k,c]of [[1.44,'#c9a061'],[1.2,'#43818b'],[.98,'#5996a3']])for(const path of paths){
 const up=path.map(([x,y],i)=>[x,y+k*(.012+.006*Math.cos(x*19)+.008*i/path.length)]),low=path.map(([x,y],i)=>[x,y-k*(.016+.005*Math.cos(x*11))]);
 p(up.concat(low.reverse()),c)
 }
 for(const path of paths)for(let i=1;i<path.length-1;i++){let [x,y]=path[i],[a,b]=path[i+1];line([[x,y],[x+.38*(a-x),y+.38*(b-y)]],'#b9dacc',.004)}
 for(const [x,y]of [[-.34,.104],[-.248,.056],[.176,.157],[.067,.094],[.33,.029],[-.076,.244]]){line([[x-.018,y+.046],[x,y],[x+.004,y+.059],[x,y],[x+.036,y+.044]],'#697c54',.007)}
}});


