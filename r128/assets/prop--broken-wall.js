// OneBible • prop/broken-wall
// Tumbled masonry, shown without people.
BS.assets.define('prop/broken-wall',{draw(g){
 const K=BS.chapterRecipe.recipes,p=(pts,c)=>K.p(g,pts,c);
 const block=(x,y,tilt,idx)=>{g.push().translate(x,y).rotate(tilt);
 p([[-.054,0],[-.054,.061],[.047,.063],[.056,.008],[.016,-.004]],'#745844');
 p([[-.053,.014],[-.052,.063],[.049,.06],[.05,.01]],['#aa8f74','#bc9f7d','#b5957e'][idx%3]);
 p([[-.053,.06],[-.039,.074],[.063,.074],[.049,.06]],'#e1bf98');g.pop();};
 for(let j=0;j<9;j++)block(-.44+j*.11,.011,.06*Math.sin(j*2.1),j);
 for(let j=0;j<5;j++){block(-.43+j*.081,.079,.04-j*.143,j+1);block(.43-j*.076,.072,.52*Math.sin(j),j);}
 for(const side of [-1,1])for(let i=0;i<3;i++)block((.433-i*.037)*side,.136+.06*i,side*i*.097,i+1);
 for(let i=0;i<4;i++)block(-.137+.106*i,-.026+.024*Math.sin(i),i%2?.28:-.35,i);
}});


