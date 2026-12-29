// OneBible • prop/bronze-pillar
BS.assets.define('prop/bronze-pillar',{draw(g){
 const K=BS.chapterRecipe.recipes;
 const p=(a,c)=>K.p(g,a,c),r=(x,y,w,h,c)=>p([[x,y],[x+w,y],[x+w,y+h],[x,y+h]],c),e=(x,y,a,b,c)=>K.oval(g,x,y,a,b,c),line=(a,c,lw=.008)=>g.polyline(a,{stroke:c,lw,flat:true});
 const bronze='#975532',shadow='#643f28',lit='#e6a763';
 r(-.077,0,.154,.784,shadow);r(-.061,0,.112,.784,bronze);r(-.038,0,.027,.784,lit);
 for(let y of [.016,.047,.765,.791]){r(-.098,y,.196,.017,shadow);r(-.093,y+.008,.186,.009,lit);}
 p([[-.097,.794],[-.154,.917],[-.101,.965],[.101,.965],[.154,.917],[.097,.794]],bronze);
 for(let d of [-1,1])for(let j=0;j<6;j++)line([[-.1+j*.037,.81],[-.1+j*.037+d*.034,.924]],'#e3aa6e',.009);
 for(let j=0;j<2;j++)for(let i=-4;i<5;i++)e(i*.03,.864+j*.036,.014,.016,i%2?'#942d22':'#c3512b');
 for(let i=-2;i<3;i++)p([[i*.038,.915],[i*.068-.042,.991],[i*.066,.951],[i*.068+.042,.99],[i*.035,.918]],i%2?'#eca74e':'#ffd875');
 r(-.166,.985,.332,.015,shadow);
}});


