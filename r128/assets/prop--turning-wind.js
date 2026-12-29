// OneBible • prop/turning-wind
BS.assets.define('prop/turning-wind',{draw(g){
 const K=BS.chapterRecipe.recipes;
 const p=(a,c)=>K.p(g,a,c),r=(x,y,w,h,c)=>p([[x,y],[x+w,y],[x+w,y+h],[x,y+h]],c),e=(x,y,a,b,c)=>K.oval(g,x,y,a,b,c),line=(a,c,lw=.008)=>g.polyline(a,{stroke:c,lw,flat:true});
  e(0,.044,.29,.035,'rgba(86,59,44,.42)');
 const at=(v,s)=>[.089*Math.sin(v*7.31)+s*(.036+.394*v*v),.032+v*.874];
 let contour=[];
 for(let i=0;i<25;i++)contour.push(at(i/24,-1));for(let i=24;i>=0;i--)contour.push(at(i/24,1));p(contour,'rgba(206,183,158,.62)');
 for(let i=0;i<12;i++){const y=.018+i*.076;
 let a=[],b=[];for(let j=0;j<19;j++){let s=(j-9)/9;a.push(at(y+s*.043+.022*s*s,s*1.12));b.unshift(at(y+.049+s*.029+.019*s*s,s*1.05))}
 p(a.concat(b),['#b5a08e','#92877b','#968778'][i%3]);line(b,i%2?'#f3dfa8':'#e4ccb1',.011)}
 for(let j=0;j<23;j++){let a=j*1.97,x=.309*Math.sin(a),y=.065+.317*(j%7)/7;e(x,y,.007*(j%3+1),.006,j%2?'#b39a7c':'#695547')}
 e(.056,.883,.432,.069,'#b0a191');e(.063,.898,.37,.05,'#ddcab0');e(.06,.896,.268,.035,'#e8d5af');e(.059,.896,.174,.02,'#ffefb7')
}});


