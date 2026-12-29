/* One continuous, user-scrolled visual reading surface hosted inside the unified reader. */
(()=>{
'use strict';
const app=window.OneBible,T=window.OneBibleR127Timeline,art=window.OneBibleR127Art, forms=window.OneBibleR127Forms;
if(!app||!T||!art||!forms)return;
const $=(s,r=document)=>r.querySelector(s), Q=(s,r=document)=>[...r.querySelectorAll(s)];
const M=matchMedia('(prefers-reduced-motion: reduce)');const MAX=5, CHUNK=1, dKey='onebible:web128:bookmark-v1', sKey='onebible:web128:open-v1';
const E=(tag,c,t)=>{const n=document.createElement(tag);if(c)n.className=c;if(t!=null)n.textContent=t;return n;};
const B=(t,fn,c)=>{const x=E('button',c,t);x.type='button';x.onclick=fn;return x;};
const key=p=>p.book+'.'+p.ch;
const get=(store,k)=>{try{return JSON.parse(store.getItem(k)||'null');}catch{return null;}};
const put=(store,k,v)=>{try{if(v===null)store.removeItem(k);else store.setItem(k,JSON.stringify(v));}catch{}};
function valid(p){return !!p&&T.books[p.book]&&p.ch>=1&&p.ch<=T.books[p.book][0]&&Number.isInteger(p.ch);}
const reduce=M.matches;
let state=null, dlg=null,flow=null,list=null, hTop=null,hTail=null, label=null,pREF=null,hide=null,jumpPanel=null,
 endObs=null,visualObs=null,resizeObs=null,token=0,writeAt=0,loadSerial=0;
let paintTotal=0,peakBuffers=0,drawCalls=new Map(),lastNative=null,restore= get(sessionStorage,sKey);
const mainIsWeb=()=>app.getState().main==='web';
let nativeResume=get(localStorage,dKey), intentionalVerse=null;
window.addEventListener('onebible:web128:native-choice',({detail})=>{
 nativeResume=null;
 intentionalVerse={book:detail.book,ch:+detail.ch,v:detail.verse||'1'};
});
function nativeReadingGesture(e){
 if(dlg?.open||app.getState().view!=='read'||!e.isTrusted)return;
 if(e.type==='keydown'&&!['ArrowDown','ArrowUp','PageUp','PageDown','Home','End',' '].includes(e.key))return;
 if(e.target?.closest?.('input,textarea,select,[contenteditable]'))return;
 nativeResume=intentionalVerse=null;
}
for(const event of ['wheel','touchmove','keydown'])window.addEventListener(event,nativeReadingGesture,{passive:true});
function step(p,d){
 const count=T.books[p.book][0];
 if(p.ch+d>=1&&p.ch+d<=count)return {book:p.book,ch:p.ch+d,v:''};
 const other=T.order[T.order.indexOf(p.book)+d];
 return other?{book:other,ch:d===1?1:T.books[other][0],v:''}:null;
}
function cRef(p){return T.books[p.book][1]+' '+p.ch+(p.v?':'+p.v:'');}
function row(v,key){
 const p=E('p','r127-v');p.dataset.v=String(v.v);if(!v.text)p.dataset.empty="true";p.id='r127-'+key.replace('.','-')+'-v'+v.v;
 const n=E('sup',null,v.v);p.append(n,document.createTextNode(v.text));return p;
}
function rawRows(c){return c.verses.filter(x=>String(x.v)!=='0'&&typeof x.text==='string');}
function vNumber(s){return parseInt(s,10)||0;}
function rollPosition(){
 if(!flow||!state?.chapters.length)return null;
 const box=flow.getBoundingClientRect(),y=box.top+Math.min(143,box.height*.22);
 const inView=state.chapters.find(q=>q.node.getBoundingClientRect().bottom>y)||state.chapters.at(-1);
 const rows=Q('.r127-v',inView.node);
 const at=rows.find(n=>n.getBoundingClientRect().bottom>y)||rows.at(-1);
 return {...inView.p,v:at?.dataset.v||'1'};
}
function setBookmark(force=false,exact=null){
 if(!state||state.loading||state.adjust)return;
 const p=exact||rollPosition();if(!p)return;
 label.textContent=cRef(p).replace(/:\d+.*$/,'');
 pREF.textContent=p.v?'v. '+p.v+'':'';
 state.current=p;
 const now=Date.now();
 if(force||now-writeAt>270){
  put(localStorage,dKey,p);put(sessionStorage,sKey,p);
  writeAt=now;
 }
}
function jumpWithin(zone,v,focus=false){
 const x=Q('.r127-v',zone).find(n=>n.dataset.v===String(v)||n.dataset.v.split(/[–-]/)[0]===String(v));
 if(!x)return;
 x.scrollIntoView({block:'start',behavior:'instant'});if(focus){x.tabIndex=-1;x.focus({preventScroll:true});}
}
function noteBlock(o,n){
 const det=E('details','r127-study');const sm=E('summary',null,'About this scene');det.append(sm,E('p',null,o.text||'The scene is an interpretation for reading, not a historical reconstruction.'));
 n.append(det);return det;
}
function styleCount(){return dlg?Q('canvas[data-painted="1"]',dlg).length:0;}
function release(o){
 if(o?.cv&&o.cv.isConnected){o.cv.width=1;o.cv.height=1;o.cv.dataset.painted='0';o.sig='';}
 o?.el?.setAttribute('data-visible','false');
}
function draw(o){
 if(!dlg?.open||!state||state.hidden||!o.el.isConnected||o.el.dataset.visible!=='true'||!o.cv)return;
 const W=o.cv.getBoundingClientRect();if(W.width<20||W.height<20)return;
 const d=Math.min(devicePixelRatio||1,1.5),w=Math.max(16,Math.round(W.width*d)),h=Math.max(16,Math.round(W.height*d));
 const sig=[w,h,o.close].join(':');if(o.sig===sig)return;
 o.cv.width=w;o.cv.height=h;
 const g=new window.BS.G(o.cv.getContext('2d',{alpha:false}),window.BS.styles.papercut,1);
 const zoom=o.close?2:0;
 const p=o.kind==='poem'?o.a.art.camera[o.v-1]:o.a.art.camera(o.v,zoom,W.width);
 g.setView({x:p[0],y:p[1],w:p[2]},w,h);g.cssPixelRatio=w/W.width;g.t=0;g.faceStudy={};
 try{o.a.art.paint(g,o.v,zoom,true);o.sig=sig;o.cv.dataset.painted='1';paintTotal++;drawCalls.set(o.ref,(drawCalls.get(o.ref)||0)+1);peakBuffers=Math.max(peakBuffers,styleCount());}
 catch(e){o.cv.width=o.cv.height=1;o.cv.dataset.painted='0';o.el.dataset.artError='1';console.warn('[R127:draw]',o.ref,e);}
}
function observeStage(entry){
 const o=entry.target.state127;if(!o)return;
 if(!entry.isIntersecting){release(o);return;}
 o.el.dataset.visible='true';draw(o);
}
function stage(parent,piece,k,artObj,isPoem,ordinal){
 const fig=E('figure','r127-plate'), frame=E('div','r127-frame');
 frame.dataset.kind=isPoem?'poem':'scene';frame.dataset.visible='false';
 const v=isPoem?piece.a:piece.v||piece.a;
 const caption=E('figcaption');caption.append(E('span',null,'v. '+piece.a+(piece.a===piece.b?'':'–'+piece.b)+''),E('strong',null,piece.title));
 if(isPoem&&ordinal===0){
  frame.innerHTML=window.OneBibleR126Assets.psalm;
  frame.classList.add('r127-motionplate','r126-scene');
  frame.dataset.motion='pause';
  const p=B('Ⅱ',()=>{state.still=!state.still;syncMotion();},'r126-pause r127-pause');
  p.setAttribute('aria-label','Pause');frame.append(p);fig.append(frame);
  frame.state127={el:frame,kind:'living'};
 }else{
  const cv=E('canvas');
  cv.width=1;cv.height=1;cv.dataset.painted='0';cv.dataset.ref=k;if(piece.cast){frame.classList.add('r128-paint');cv.dataset.subjects=piece.cast.map(x=>x.id).join(' ');}
  cv.setAttribute('role','img');cv.setAttribute('aria-label',piece.title);
  frame.append(cv);fig.append(frame);
  const o=frame.state127={el:frame,cv,ref:k,a:artObj,v,kind:isPoem?'poem':'scene',close:false,sig:''};
  if(!isPoem){
   const z=B('Detail',()=>{o.close=!o.close;z.textContent=o.close?'Wide':'Detail';z.setAttribute('aria-pressed',String(o.close));draw(o);},'r127-near');
   z.setAttribute('aria-pressed','false');caption.append(z);
  }
  if(piece.cast&&ordinal===0&&/^(unformed|ocean|nightsea|lights|storm|rain|night|~.*|shore|dawn|evening|meadow|field|valley|spring|banks|roads|dusk|sunset|place\/(goshen|sea-of-galilee|egypt-nile|ararat|eden|jordan))$/.test(piece.bg)){
   frame.dataset.air=piece.bg==='storm'||piece.bg==='rain'?'rain':
    /^(unformed|ocean|nightsea)$/.test(piece.bg)?'water':
    /^(night|~.*)$/.test(piece.bg)?'stars':'wind';
   frame.dataset.motion='pause';
   const scene=E('div','r128-air');scene.setAttribute('aria-hidden','true');
   for(let t=0;t<8;t++){const stroke=E('i');stroke.style.setProperty('--j',t);scene.append(stroke);}
   const pause=B('Ⅱ',()=>{state.still=!state.still;syncMotion();},'r127-pause r128-air-pause');
   pause.setAttribute('aria-label','Pause');frame.append(scene,pause);
  }
  resizeObs?.observe(cv);
 }
 fig.append(caption);parent.append(fig);if(piece.text||!piece.cast)noteBlock(piece,fig);
 visualObs?.observe(frame);
}
function syncMotion(){
 if(!dlg)return;
 for(const e of Q('.r127-motionplate,.r127-frame[data-air]',dlg)){
  const a=e.getBoundingClientRect(),rect=flow.getBoundingClientRect();
  const play=!M.matches&&!document.hidden&&!state?.still&&!state?.hidden&&e.dataset.visible==='true'&&a.bottom>rect.top&&a.top<rect.bottom;
  e.dataset.motion=play?'play':'pause';
  const b=$('.r127-pause',e);b.textContent=play?'Ⅱ':'▷';b.disabled=M.matches;b.setAttribute('aria-label',M.matches?'Reduced motion':play?'Pause':'Play');
 }
}
let sweepFrame=0;
function scheduleSweep(){
 if(sweepFrame)return;
 sweepFrame=requestAnimationFrame(()=>{
  sweepFrame=0;
  if(!dlg?.open||!state||!flow)return;
  const f=flow.getBoundingClientRect(),middle=f.top+f.height*.43;
  const slots=Q('.r127-frame',list).filter(x=>x.state127?.cv);
  const pick=state.hidden?[]:slots.map(e=>({e,r:e.getBoundingClientRect()}))
   .filter(x=>x.r.bottom>f.top-145&&x.r.top<f.bottom+145)
   .sort((a,b)=>weight(b.r)-weight(a.r)).slice(0,CHUNK+2).map(x=>x.e);
  function weight(r){
   const visible=Math.max(0,Math.min(r.bottom,f.bottom)-Math.max(r.top,f.top));
   return visible*5-Math.abs((r.top+r.bottom)*.5-middle);
  }
  const chosen=new Set(pick);
  for(const e of slots)if(!chosen.has(e)&&e.state127&&(e.dataset.visible!=='false'||e.state127.cv.dataset.painted==='1'))release(e.state127);
  for(const e of pick){e.dataset.visible='true';draw(e.state127);}
  for(const e of Q('.r127-motionplate',list)){const r=e.getBoundingClientRect();e.dataset.visible=r.bottom>f.top&&r.top<f.bottom?'true':'false';}
  syncMotion();
 });
}
function chEnd(ch){return Math.max(0,...rawRows(ch).map(x=>vNumber(String(x.v).split(/[–-]/).at(-1))));}
const scenePick={'GEN.28':[3,8,11,13,19], 'GEN.29':[1,7,10,17,23,32], 'GEN.39':[1,3,6,12,17,22], 'GEN.40':[3,6,11,17,21], 'GEN.41':[2,10,14,18,30,34,42,48,56]};
const beatSplit={'GEN.41':[[1,4,'The cows come up from the river'],[5,8,'Full heads of grain and withered ones'],[17,21,'Pharaoh recalls the two herds'],[22,24,'Pharaoh recalls the heads of grain']]};
function artifacts(c,descriptor,ao){
 if(descriptor?.board)return ao.beats;
 if(descriptor?.kind==='itinerary'||descriptor?.kind==='genealogy')return forms.map[key(c)];
 if(descriptor?.kind==='poem')return ao.art.tiles.map((f,i)=>({a:i+1,b:i+1,title:f[0],text:f[1]}));
 if(descriptor?.kind==='scene'){
  const extra=beatSplit[key(c)]||[], picks=scenePick[key(c)]||[];
  return ao.beats.flatMap(y=>{
   const subs=extra.filter(([a,b])=>a>=y.a&&b<=y.b);
   return subs.length?subs.map(([a,b,title])=>({...y,a,b,title,v:a})):
    [{...y,v:picks.find(t=>t>=y.a&&t<=y.b)||y.a}];
  });
 }
 return [];
}
function showRows(c,descriptor,ao,zone){
 const k=key(c), rows=rawRows(c);
 const visual=artifacts(c,descriptor,ao);
 if(!visual.length){
  const label=E('p','r127-pending','Illustration unavailable. Read the text below.');zone.append(label);
  const box=E('article','r127-text');for(const v of rows)box.append(row(v,k));zone.append(box);return;
 }
 if(!descriptor.board&&descriptor.kind==='itinerary'&&!forms.checkItinerary(rows))throw Error('Itinerary does not match native '+k);
 if(visual[0].a!==1||visual.at(-1).b!==chEnd(c)||visual.some((s,i)=>i&&visual[i-1].b+1!==s.a))throw Error('Incomplete visual anchors '+k);
 let added=0;
 const go=v=>jumpWithin(zone,v,true);
 for(const [i,p]of visual.entries()){
  const segment=E('section','r127-segment');
  segment.dataset.beat=p.a+'-'+p.b;
  if(p.draw){const h=E('h3','r127-form-title',p.title);segment.append(h,p.draw(go));}
  else if(descriptor.board&&!p.cast)segment.append(E('h3','r127-form-title',p.title));
  else stage(segment,p,k,ao,!descriptor.board&&descriptor.kind==='poem',i);
  if(p.diagrams)segment.append(window.OneBiblePaper.diagrams(p,go));
  const text=E('article','r127-text');
  for(const v of rows.filter(x=>vNumber(x.v)>=p.a&&vNumber(x.v)<=p.b)){text.append(row(v,k));added++;}
  segment.append(text);zone.append(segment);
 }
 if(added!==rows.length)throw Error('Not all native scripture rendered '+k);
}
async function section(p){
 const k=key(p), desc=T.scenes[k]||T.formats[k];
 const c=await app.getChapter(p.book,p.ch,'web');
 if(c?.tid!=='web'||!rawRows(c).length)throw Error('Missing native verse rows '+k);
 const n=E('section','r127-chapter');n.dataset.ref=k;n.dataset.kind='text';
 n.append(E('h2','r127-chapter-heading',c.bookName+' '+p.ch));
 let ao=null;
 if(desc?.module)try{ao=await art.ensure(k);}catch(e){console.warn('[R127:module]',k,e);}
 try {
  showRows(c,desc?.module&&!ao?null:desc,ao,n);
  if(desc&&(!desc.module||ao))n.dataset.kind=desc.kind;
 }catch(e){console.warn('[R127:form]',k,e);for(const f of Q('.r127-frame',n)){visualObs?.unobserve(f);if(f.state127?.cv)resizeObs?.unobserve(f.state127.cv);}
  while(n.children.length>1)n.lastChild.remove();
  showRows(c,null,null,n);n.dataset.error='1';}
 return {p,node:n};
}
function remove(lead){
 for(const x of Q('.r127-frame',lead.node)){
  release(x.state127);visualObs?.unobserve(x);
  if(x.state127?.cv)resizeObs?.unobserve(x.state127.cv);
 }
 lead.node.remove();
}
async function extend(d){
 if(!state||state.loading||state.edgeBusy||!state.chapters.length)return;
 const s=state, src=d>0?s.chapters.at(-1):s.chapters[0],p=step(src.p,d);
 if(!p||s.chapters.some(x=>key(x.p)===key(p)))return;
 s.edgeBusy=true;
 try{
  const next=await section(p);
  if(s!==state)return;
  const pos=rollPosition();
  const pinned=pos&&document.getElementById('r127-'+key(pos).replace('.','-')+'-v'+pos.v);
  const pinY=pinned?.getBoundingClientRect().top;
  if(d>0){s.chapters.push(next);list.append(next.node);}
  else{s.chapters.unshift(next);list.prepend(next.node);}
  if(s.chapters.length>MAX)remove(d>0?s.chapters.shift():s.chapters.pop());
  if(pinned?.isConnected&&Number.isFinite(pinY)){flow.scrollTop+=pinned.getBoundingClientRect().top-pinY;}
  s.extended=(s.extended||0)+1;scheduleSweep();
 }catch(e){if(s===state)pREF.textContent='Scroll to try again.';console.warn('[R127:extend]',e);}
 finally{if(s===state){s.edgeBusy=false;renderEdges();}}
}
function renderEdges(){
 if(!state?.chapters.length)return;
 const first=state.chapters[0].p,last=state.chapters.at(-1).p;
 const back=step(first,-1), next=step(last,1);
 hTop.hidden=!back;hTail.hidden=!next;
 hTop.textContent=back?'Previous · '+cRef(back):'';
 hTail.textContent=next?'Next · '+cRef(next):'End of the book';
 hTop.onclick=()=>extend(-1);hTail.onclick=()=>extend(1);
}
let tick=0,saveIdle=0;
function onScroll(){
 if(!state||state.loading||state.adjust)return;
 state.scrolled=true;
 clearTimeout(saveIdle);saveIdle=setTimeout(()=>setBookmark(true),285);
 if(!tick)tick=requestAnimationFrame(()=>{
  tick=0;if(!state||state.loading||!dlg?.open)return;
  setBookmark(false);scheduleSweep();
  const below=flow.scrollHeight-flow.scrollTop-flow.clientHeight;
  if(below<520)extend(1);
  else if(flow.scrollTop<260&&state.extended)extend(-1);
 });
}
function dismiss(){
 const p=state?.current||rollPosition();
 if(!dlg?.open)return;
 put(sessionStorage,sKey,null);
 if(p)put(localStorage,dKey,p);
 const keep=lastNative&&p&&p.book===lastNative.book&&p.ch===lastNative.ch&&String(p.v)===String(lastNative.v);
 tear();
 if(!keep&&p&&mainIsWeb())app.navigate(p.book,p.ch,p.v);
 else $('#barw [data-r127-open]')?.focus({preventScroll:true});
 if(p){nativeResume=p;intentionalVerse=null;}
}
function tear(){
 token++;clearTimeout(saveIdle);cancelAnimationFrame(tick);saveIdle=tick=0;if(endObs)endObs.disconnect();if(visualObs)visualObs.disconnect();if(resizeObs)resizeObs.disconnect();
 if(state)for(const q of state.chapters)remove(q);
 if(dlg?.open)dlg.close();dlg?.remove();
 dlg=flow=list=hTop=hTail=label=pREF=hide=jumpPanel=null;state=null;
}
function dialog(){
 dlg=E('dialog','r127-book');dlg.setAttribute('aria-label','Illustrated Bible');
 const bar=E('header','r127-bar');
 const back=B('Text',dismiss,'r127-back'), h=E('div','r127-current');
 label=B('',()=>{jumpPanel.hidden=!jumpPanel.hidden;},'r127-title');label.title='Select book and chapter';
 pREF=E('small');h.append(label,pREF);
 hide=B('Hide art',()=>{
  const at=rollPosition();
  const old=at&&document.getElementById('r127-'+key(at).replace('.','-')+'-v'+at.v);
  const before=old?.getBoundingClientRect().top,offset=flow.getBoundingClientRect().top;
  state.hidden=!state.hidden;
  dlg.classList.toggle('r127-no-art',state.hidden);hide.textContent=state.hidden?'Show art':'Hide art';
  if(state.hidden)for(const e of Q('.r127-frame',dlg))release(e.state127);
  if(old&&before!=null)flow.scrollTop+=old.getBoundingClientRect().top-Math.min(before,offset+145);
  setBookmark(true);scheduleSweep();
 },'r127-hide');
 bar.append(back,h,hide);
 jumpPanel=E('form','r127-jump');jumpPanel.hidden=true;
 const books=E('select'),chap=E('input');
 books.setAttribute('aria-label','Book');chap.type='number';chap.min=1;chap.setAttribute('aria-label','Chapter');
 for(const x of T.order){const o=E('option',null,T.books[x][1]);o.value=x;books.append(o);}
 const chUi=()=>{chap.max=T.books[books.value][0];if(+chap.value>+chap.max)chap.value=chap.max;};
 books.onchange=chUi;
 label.addEventListener('click',()=>{if(!jumpPanel.hidden&&state.current){books.value=state.current.book;chap.value=state.current.ch;chUi();}});
 const go=E('button',null,'Open');
 jumpPanel.onsubmit=e=>{e.preventDefault();const p={book:books.value,ch:+chap.value,v:'1'};if(valid(p)){jumpPanel.hidden=true;load(p);}};
 jumpPanel.append(books,chap,go);
 const resume=B('Resume',()=>{const p=get(localStorage,dKey);if(valid(p)){jumpPanel.hidden=true;load(p);}},'r127-resume');
 jumpPanel.append(resume);
 flow=E('div','r127-flow');flow.tabIndex=0;
 hTop=B('',()=>extend(-1),'r127-edge');list=E('main','r127-seam');hTail=B('',()=>extend(1),'r127-edge');
 flow.append(hTop,list,hTail);dlg.append(bar,jumpPanel,flow);
 dlg.addEventListener('cancel',e=>{e.preventDefault();dismiss();});flow.addEventListener('scroll',onScroll,{passive:true});
 // A short chapter may fit in one viewport. A gesture still has to reach the next or previous page.
 const intent=amount=>{
  if(!state||state.loading||state.adjust||!amount)return;
  if((amount>0&&flow.scrollHeight-flow.scrollTop-flow.clientHeight<2)||(amount<0&&flow.scrollTop<2)){
   state.scrolled=true;
   extend(amount>0?1:-1);
  }
 };
 let touch=null;
 flow.addEventListener('wheel',e=>{if(!e.ctrlKey&&!e.shiftKey)intent(e.deltaY);},{passive:true});
 flow.addEventListener('keydown',e=>{if(e.target!==flow)return;if(['ArrowDown','PageDown',' '].includes(e.key))intent(1);else if(['ArrowUp','PageUp'].includes(e.key))intent(-1);});
 flow.addEventListener('touchstart',e=>{touch=e.touches.length===1?e.touches[0].clientY:null;},{passive:true});
 flow.addEventListener('touchmove',e=>{if(touch===null||e.touches.length!==1)return;const dy=touch-e.touches[0].clientY;if(Math.abs(dy)>14){touch=null;intent(dy);}},{passive:true});
 document.body.append(dlg);dlg.showModal();
 visualObs=new IntersectionObserver(scheduleSweep,{root:flow,rootMargin:'145px 0px'});
 resizeObs=new ResizeObserver(scheduleSweep);
 endObs=new IntersectionObserver(items=>{if(items.some(x=>x.isIntersecting)&&state?.scrolled)extend(1);},{root:flow,rootMargin:'260px 0px'});
 endObs.observe(hTail);
}
async function load(p){
 if(!valid(p)||!mainIsWeb())return;
 const cur=++token;
 if(!dlg)dialog();
 if(state)for(const old of state.chapters)remove(old);
 state={chapters:[],current:p,scrolled:false,hidden:false,loading:true,still:false,adjust:true,extended:0};
 dlg.classList.remove('r127-no-art');hide.textContent='Hide art';
 hTop.hidden=hTail.hidden=true;list.replaceChildren();flow.scrollTop=0;
 label.textContent=cRef({...p,v:''});pREF.textContent='Loading…';
 try{
  const n=await section(p);if(cur!==token)return;
  state.chapters=[n];list.append(n.node);
  state.loading=false;renderEdges();
  if(p.v&&String(p.v)!=='1')jumpWithin(n.node,p.v);else n.node.scrollIntoView({block:'start',behavior:'instant'});
  await new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r)));
  if(cur!==token)return;
  state.adjust=false;setBookmark(true,p);scheduleSweep();flow.focus({preventScroll:true});
 }catch(e){if(cur===token){state.loading=false;state.adjust=false;pREF.textContent='Chapter unavailable';}console.warn('[R127:load]',e);}
}
function open(p){
 if(!valid(p)||!mainIsWeb())return;
 lastNative={...app.getState().pos,v:p.v||'1'};
 put(sessionStorage,sKey,p);load(p);
}
function anchored(body){
 const frame=body.querySelector('#barw');if(!frame||frame.querySelector('[data-r127-open]'))return;
 const p=app.getState().pos;
 if(!valid(p)||!mainIsWeb())return;
 const quick=B('Illustrate',()=>{
  const pos=app.getState().pos;
  const y=Math.min(155,innerHeight*.23);
  const s=Q('#reader .scripture [data-n]').find(x=>x.getBoundingClientRect().bottom>y);
  const choice=[intentionalVerse,nativeResume].find(q=>valid(q)&&key(q)===key(pos));
  nativeResume=intentionalVerse=null;
  open({...pos,v:choice?.v||s?.dataset.n||'1'});
 },'r127-native');
 quick.dataset.r127Open='1';quick.title='Show illustrations';
 const near=$('#moreBtn',frame);near?near.before(quick):frame.append(quick);
}
function restoreIfReady(){
 if(!restore||!$('#barw')||!$('#reader .scripture [data-n]')||app.getState().view!=='read')return;
 const next=restore;restore=null;
 if(valid(next)&&mainIsWeb())requestAnimationFrame(()=>{if(!state)open(next);});
 else put(sessionStorage,sKey,null);
}
app.on('chapter:render',()=>{anchored(document);restoreIfReady();});
function connect(){anchored(document);restoreIfReady();}
new MutationObserver(connect).observe($('#app'),{childList:true,subtree:true});
connect();
addEventListener('load',connect,{once:true});

M.addEventListener('change',syncMotion);document.addEventListener('visibilitychange',syncMotion);
window.addEventListener('pagehide',()=>{if(state?.current&&!state.loading){put(localStorage,dKey,state.current);put(sessionStorage,sKey,state.current);}});
window.OneBibleR128=window.OneBibleR127=Object.freeze({
 status:()=>({version:T.version,open:Boolean(dlg?.open),ready:Boolean(state&&!state.loading&&!state.adjust),start:state?.chapters[0]?.p||null,current:state?.current||null,shown:state?.chapters.map(x=>({ref:key(x.p),kind:x.node.dataset.kind}))||[],peakBuffers,liveBuffers:styleCount(),paintTotal,visualErrors:dlg?Q('[data-art-error],[data-error]',dlg).length:0,paintedChapters:[...drawCalls.keys()],...art.status()}),
});
})();
