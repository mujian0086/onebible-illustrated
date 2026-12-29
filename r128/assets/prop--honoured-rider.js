// OneBible • prop/honoured-rider
BS.assets.define('prop/honoured-rider',{draw(g){
 const K=BS.chapterRecipe.recipes;
 const p=(a,c)=>K.p(g,a,c),r=(x,y,w,h,c)=>p([[x,y],[x+w,y],[x+w,y+h],[x,y+h]],c),e=(x,y,a,b,c)=>K.oval(g,x,y,a,b,c),line=(a,c,lw=.008)=>g.polyline(a,{stroke:c,lw,flat:true});
 const A=BS.assets;
A.draw(g,'animal/horse',0,0,{facing:1,seed:13,ph:.8,still:true,opts:{graze:false,pack:false,h:1,color:'#9b6645'}});
p([[-.394,1],[-.348,.618],[.228,.61],[.278,.981]],'#913c44');
r(-.334,.631,.54,.053,'#e8bd73');
line([[.522,1.35],[.715,1.306],[.784,1.218],[.716,1.146],[.541,1.218]],'#644024',.026);
line([[.747,1.148],[.49,1.106],[.232,1.165]],'#5e3921',.019);
p([[.493,1.335],[.452,1.529],[.562,1.456],[.631,1.55],[.716,1.432],[.802,1.462],[.724,1.309]],'#ba8836');
line([[.491,1.376],[.72,1.344]],'#ffe593',.043);e(.638,1.398,.022,.028,'#ab3d33');
const pose=BS.pose('sit',0,0,7);
pose.legF=[1.018,1.442];pose.legB=[1.112,1.312];pose.lean=.02;pose.head=.02;pose.armF=[.9,.42];pose.armB=[.88,.35];
BS.figure(g,-.114,.478,{asset:'person/mordecai-robe',costume:A.costume('person/mordecai-robe'),H:1.51,pose,facing:1,still:true,ph:0,seed:17});
}});


