/* Asset loader shared by native details and continuous scroll. Chapter metadata is loaded per module. */
(()=>{
'use strict';
const sdk=window.OneBible,T=window.OneBibleR127Timeline;
const scripts=new Map(),chapModules=new Map(),packets=new Map();let ready;
const add=url=>{
 if(scripts.has(url))return scripts.get(url);
 const a=new Promise((ok,no)=>{
  const s=document.createElement('script');s.src=url;s.onload=()=>ok(url);s.onerror=()=>{s.remove();no(Error('Missing '+url));};document.head.append(s);
 });
 scripts.set(url,a);a.catch(()=>scripts.delete(url));return a;
};
for(const [key,x]of Object.entries(T.scenes)){
 const r=packets.get(x.module)||[];r.push([key,x]);packets.set(x.module,r);
}
function ensureCore(){
 if(!ready){
  ready=(async()=>{
   window.OneBibleChapters=Object.create(null);
   for(const file of T.core)await add(file);
  })();
  ready.catch(()=>{ready=null;});
 }
 return ready;
}
const deps={
 'r127/gen29.js':['r127/paper-face.js'],
 'r126/joseph/gen3739.js':['r126/joseph/gen3435.js'],
 'r127/gen4041.js':['r126/joseph/gen3435.js']
};
function moduleFor(url,extra=[]){
 if(chapModules.has(url))return chapModules.get(url);
 const init=(async()=>{
  await ensureCore();
  const group=packets.get(url)||[];
  const wants=new Set([...extra,...(deps[url]||[]),...group.flatMap(([,e])=>e.dependencies||[])]);
  for(const needed of wants){if(needed===url)throw Error('Self-dependency '+url);await moduleFor(needed);}
  await Promise.all(group.map(async([key])=>{
   const [b,n]=key.split('.');
   const c=await sdk.getChapter(b,+n,'cuv');
   if(c?.tid!=='cuv')throw Error('CUV label unavailable for '+key);
   window.OneBibleChapters[key]={verses:c.verses.filter(x=>String(x.v)!=='0').map(x=>({v:x.v}))};
  }));
  await add(url);
 })();
 chapModules.set(url,init);init.catch(()=>chapModules.delete(url));return init;
}
async function ensure(k){
 const e=T.scenes[k]||T.formats[k];if(!e?.module)return null;
 if(e.board){await ensureCore();await add('r128/paper.js');return window.OneBiblePaper.load(k,e.module,add);}
 await moduleFor(e.module,e.dependencies||[]);
 const a=k==='PSA.23'?window.OneBiblePoem:window.OneBibleChapterArt?.[k];
 if(!a)throw Error('Art registry missing '+k);
 return {art:a,beats:a.beats?.map(({a,b,title,text})=>({a,b,title,text}))||null};
}
window.OneBibleR127Art=Object.freeze({ensure,status:()=>({scriptCount:scripts.size,scripts:[...scripts.keys()],registeredTextLabelSets:Object.keys(window.OneBibleChapters||{})})});
})();
