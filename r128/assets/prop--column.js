// OneBible • prop/column
// Column with stone foot, fluted shaft and capital. One unit high.
BS.assets.define('prop/column',{draw(g){
 const p=(a,c)=>BS.chapterRecipe.recipes.p(g,a,c),r=(x,y,w,h,c)=>p([[x,y],[x+w,y],[x+w,y+h],[x,y+h]],c);
 r(-.151,0,.302,.073,'#765444');r(-.145,.029,.29,.056,'#dfb57e');
 p([[-.12,.085],[-.09,.859],[.09,.859],[.119,.085]],'#c69765');
 for(let i=0;i<5;i++){const x=(i-2)*.041;r(x-.009,.093,.018,.755,i>2?'#ac7646':'#e3bc85');}
 r(-.13,.081,.26,.039,'#885d40');r(-.128,.843,.256,.036,'#906346');
 p([[-.11,.875],[-.182,.958],[.182,.958],[.11,.875]],'#dbad70');
 r(-.19,.945,.38,.049,'#835635');r(-.191,.967,.382,.034,'#efd39d');
}});


