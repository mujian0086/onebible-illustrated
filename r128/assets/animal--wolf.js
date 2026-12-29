// OneBible • animal/wolf
/* R14; separate poses and ground contact. */
(function(){var K=BS.assetKit;BS.assets.define('animal/wolf',{draw:function(g,x,y,o){
 var p=o.opts||{},h=p.h||.79,f=o.facing<0?-1:1,hy=p.graze?.505:.99,head=p.graze?.595:.61,body=p.color||'#8e8772',dark='#574f45',accent='#aaa18a';
 g.push().translate(x,y).scale(f*h,h);
 g.ellipse(0,0,.69,.054,{fill:'#52463b',alpha:.13,flat:true});
 var sw=o.moving?Math.sin((o.ph||0)*1.5)*.16:0;
 for(var i=0;i<4;i++){
  var bx=[-.35,-.24,.28,.389][i],d=(i%2?-1:1)*sw, front=i>=2,bend=front?.045:-.093;
  g.poly([[bx-.081,.613],[bx+.083,.605],[bx+.057+d*.22,.43],[bx+bend+d*.56,.236],[bx+.022+d,.071],[bx+.073+d,.035],[bx+.064+d,0],[bx-.049+d,0],[bx-.034+d,.091],[bx+bend-.056+d*.57,.219],[bx-.054+d*.18,.425]],{fill:i%2?dark:body,flat:true});
  g.poly([[bx-.05+d,.04],[bx+.072+d,.031],[bx+.065+d,0],[bx-.048+d,0]],{fill:dark,flat:true});
 }
 g.curve([[-.51,.604],[-.454,.737],[-.284,.8],[-.1,.77],[.085,.765],[.31,.81],[.45,.777],[.487,.639],[.41,.519],[.298,.476],[.069,.512],[-.131,.474],[-.392,.49]],{fill:body,flat:true},true);
 g.curve([[-.48,.58],[-.313,.556],[-.14,.556],[.077,.58],[.291,.54],[.286,.498],[.12,.511],[-.134,.474],[-.385,.489]],{fill:accent,flat:true},true);
 g.poly([[-.354,.708],[-.483,.678],[-.608,.553],[-.654,.459],[-.688,.301],[-.742,.247],[-.829,.211],[-.827,.267],[-.77,.354],[-.704,.503],[-.641,.615],[-.447,.729]],{fill:dark,flat:true});
 g.poly([[-.405,.697],[-.511,.677],[-.639,.548],[-.695,.402],[-.768,.298],[-.826,.254],[-.763,.333],[-.702,.498],[-.635,.614],[-.461,.725]],{fill:accent,flat:true});
 g.curve([[-.475,.722],[-.277,.783],[-.016,.778],[.235,.812],[.422,.821],[.428,.767],[.299,.692],[.071,.66],[-.2,.671],[-.395,.65]],{fill:'#6e6656',flat:true},true);
 g.poly([[.295,.753],[head-.086,hy+.082],[head+.014,hy+.064],[head+.023,hy-.126],[.399,.513],[.288,.532],[.363,.638]],{fill:accent,flat:true});
 g.poly([[head-.103,hy+.052],[head-.125,hy+.221],[head-.063,hy+.202],[head-.022,hy+.116],[head+.011,hy+.102],[head+.05,hy+.213],[head+.088,hy+.137],[head+.09,hy+.036],[head+.194,hy-.008],[head+.196,hy-.048],[head+.126,hy-.061],[head+.058,hy-.103],[head-.04,hy-.073]],{fill:body,flat:true});
 g.poly([[head-.115,hy+.181],[head-.065,hy+.164],[head-.031,hy+.109],[head-.085,hy+.104]],{fill:dark,flat:true});
 g.poly([[head+.065,hy+.009],[head+.197,hy-.012],[head+.191,hy-.049],[head+.122,hy-.066],[head+.057,hy-.096]],{fill:'#b6ad96',flat:true});
 g.ellipse(head+.185,hy-.024,.024,.023,{fill:'#494137',flat:true});
 g.circle(head+.086,hy+.028,.016,{fill:'#40372c',flat:true});
 g.pop();
}});})();


