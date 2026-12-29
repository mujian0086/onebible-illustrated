// OneBible • prop/dry-channel
BS.assets.define('prop/dry-channel',{draw(g){
 const K=BS.chapterRecipe.recipes;
 const p=(a,c)=>K.p(g,a,c),r=(x,y,w,h,c)=>p([[x,y],[x+w,y],[x+w,y+h],[x,y+h]],c),e=(x,y,a,b,c)=>K.oval(g,x,y,a,b,c),line=(a,c,lw=.008)=>g.polyline(a,{stroke:c,lw,flat:true});
 // Dry stones below a winding wadi.
const sides=[[-.164,.232,-.132],[-.057,.196,.019],[-.03,.167,.116],[-.124,.128,.035],[-.168,.095,.013],[-.178,.062,.102],[-.035,.017,.322],[-.085,-.05,.424]];
p([...sides.map(([x,y])=>[x,y]),...sides.slice().reverse().map(([x,y,d])=>[d,y])],'#936a4b');
p([...sides.map(([x,y,d])=>[x+(d-x)*.12,y]),...sides.slice().reverse().map(([x,y,d])=>[d-(d-x)*.09,y])],'#e2b872');
for(let j=0;j<6;j++){
 let [x,y,z]=sides[j+1];
 for(let i=0;i<5;i++)e(x+(z-x)*(.18+i*.149),y-.004+.004*Math.sin(i*17),.004+(j+i%4)*.0017,.002+j*.0007,['#a27855','#f7d796','#ba9967','#a68064'][i%4]);
}
for(let [x,y]of [[-.22,.09],[.16,.16],[-.139,.012],[.317,.058],[-.149,.15],[.11,.091]]){
 line([[x-.017,y+.013],[x,y-.01],[x+.028,y-.005],[x+.038,y-.019]],'#896044',.003);line([[x,y-.01],[x-.009,y-.021]],'#916243',.003);
}
}});


