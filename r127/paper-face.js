/* Original chapter-local paper face extension. No transferred artwork. */
(function(){
'use strict';
const U=BS.util, S=U.smooth;
const map={
 'person/jacob':{cheek:[.36,-.24],mouth:[.78,-.44],arch:[.49,.31],lid:.20,ink:'#4b362b',drape:'#cbb996'},
 'person/rachel':{cheek:[.39,-.26],mouth:[.78,-.43],arch:[.52,.34],lid:.19,ink:'#51392d',drape:'#c7af8c'}
};
const p=(g,r,a,s,c,h=1)=>g.poly(a.map(p=>[p[0]*r,p[1]*r]),{fill:c,alpha:s*h,flat:true});
const q=(g,r,a,s,c,w)=>g.curve(a.map(p=>[p[0]*r,p[1]*r]),{stroke:c,lw:w*r,alpha:s,flat:true});
BS.chapterPaperFace=function(g,opt,head,hr,skin,pose,costume){
 const id=opt.asset, ep=head?.anchors?.eye, mood=opt.chapterFace, m=map[id];
 if(!mood||!m||!ep||costume.face==='none')return false;
 const css=hr*2*g.px/(g.cssPixelRatio||g.dpr);
 const outline=S((css-11)/7),detail=S((css-18)/10),paper=S((css-24)/10);
 const [ex,ey]=ep, closed=!!pose.closed, offset=U.map(mood.gaze,-1,1,-.14,.075), drop=(mood.drop||0)*.13;
 if(outline<=.002)return true;
 let express=mood.mood;const sad=express==='tear', greet=express==='soft', intent=express==='work';
 if(detail>.005){
  const [cx,cy]=m.cheek;
  p(g,hr,[[cx-.19,cy+.08],[cx+.11,cy+.14],[cx+.24,cy+.03],[cx+.17,cy-.11],[cx-.13,cy-.12]],detail,U.shade(skin,-.12),.27);
  const [bx,by]=m.arch, brow=(sad?.095:greet?.018:intent?-.04:0);
  q(g,hr,[[bx-.14,by],[bx+.02,by+.051],[bx+.17,by+brow]],detail*.66,m.ink,.045);
  const [mx,my]=m.mouth;
  if (id==='person/rachel'||sad)q(g,hr,[[mx-.19,my-.015],[mx-.085,my-(sad?.055:0)],[mx+.015,my+(greet?.04:-.012)]],detail*.72,m.ink,.052);
 }
 if(closed)q(g,hr,[[ex-.16,ey],[ex+.005,ey-.04],[ex+.11,ey+.008]],outline,m.ink,.063);
 else{
  const x=ex-.036, y=ey+drop, h=intent?.075:greet?.096:.107, w=m.lid;
  // No eye white: paper eyes use only a short lid and shaded iris.
  q(g,hr,[[x-w,y-.012],[x-.079,y+h],[x+.032,y+h*.69],[x+w*.59,y]],outline,m.ink,.056);
  g.ellipse((x+offset)*hr,(y-.012)*hr,(.047+greet*.007)*hr,.055*hr,{fill:m.ink,alpha:outline,flat:true});
  if(sad&&paper>.012)q(g,hr,[[x+.008,y-.088],[x-.009,y-.237]],paper*.41,'#b18d70',.022);
 }
 if(paper>.008){
  // Material folds stop at headwear; they are not outlines over the person's face.
  q(g,hr,[[-.64,.76],[-.32,.815],[.04,.83],[.29,.75]],paper*.59,m.drape,.027);
  q(g,hr,[[-.58,.63],[-.26,.69],[-.11,.672]],paper*.49,'#7b614e',.028);
 }
 if(g.faceStudy)g.faceStudy[id]={css:+css.toFixed(2),outline:+outline.toFixed(3),detail:+detail.toFixed(3),paper:+paper.toFixed(3),gaze:mood.gaze,drop:mood.drop||0,expression:mood.mood,projected:g.pt(ex*hr,(ey+drop)*hr)};
 return true;
};
})();
