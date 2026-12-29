/* Non-story pages use actual relationships or sequence instead of an invented scene. */
(()=>{
'use strict';
const E=(t,text)=>{const e=document.createElement(t);if(text!=null)e.textContent=text;return e;};
const places=[
 [[3,'兰塞'],[5,'疏割'],[6,'以倘'],[7,'密夺'],[8,'玛拉'],[9,'以琳'],[10,'红海边'],[11,'汛的旷野']],
 [[12,'脱加'],[13,'亚录'],[14,'利非订'],[15,'西奈的旷野'],[16,'基博罗·哈他瓦'],[17,'哈洗录']],
 [[18,'利提玛'],[19,'临门·帕烈'],[20,'立拿'],[21,'勒撒'],[22,'基希拉他'],[23,'沙斐山'],[24,'哈拉大'],[25,'玛吉希录'],[26,'他哈'],[27,'他拉']],
 [[28,'密加'],[29,'哈摩拿'],[30,'摩西录'],[31,'比尼·亚干'],[32,'曷·哈及甲'],[33,'约巴他'],[34,'阿博拿'],[35,'以旬·迦别'],[36,'加低斯']],
 [[37,'何珥山'],[41,'撒摩拿'],[42,'普嫩'],[43,'阿伯'],[44,'以耶·亚巴琳'],[45,'底本·迦得'],[46,'亚门·低比拉太音'],[47,'亚巴琳山'],[48,'摩押平原'],[49,'亚伯·什亭']]
];
const family=[
 {icon:1,wife:'亚大',child:'以利法',desc:'提幔、阿抹、洗玻、迦坦、基纳斯 · 亭纳所生亚玛力',v:'11'},
 {icon:2,wife:'巴实抹',child:'流珥',desc:'拿哈、谢拉、沙玛、米撒',v:'13'},
 {icon:3,wife:'阿何利巴玛',child:'耶乌施、雅兰、可拉',desc:'本段直接列三个儿子',v:'14'}
];
const seir=[
 ['罗坍','何利、希幔；妹妹亭纳','22'],['朔巴','亚勒文、玛拿辖、以巴录、示玻、阿南','23'],
 ['祭便','亚雅、亚拿','24'],['亚拿','底顺；女儿阿何利巴玛','25'],
 ['底顺','欣但、伊是班、益兰、基兰','26'],['以察','辟罕、撒番、亚干','27'],['底珊','乌斯、亚兰','28']
];
const kings=['比拉','约巴','户珊','哈达','桑拉','扫罗','巴勒·哈南','哈达'];
const clans=['亭纳','亚勒瓦','耶帖','阿何利巴玛','以拉','比嫩','基纳斯','提幔','米比萨','玛基叠','以兰'];
const S=(tag,attrs,text)=>{const e=document.createElementNS('http://www.w3.org/2000/svg',tag);for(const [k,v]of Object.entries(attrs))e.setAttribute(k,v);if(text)e.textContent=text;return e;};
function jump(name,v,jumpFn){const x=E('button',name);x.type='button';x.dataset.formVerse=v;x.onclick=()=>jumpFn(String(v));return x;}
function legend(el,t){const p=E('small',t);p.className='r127-form-label';el.append(p);}
function familyCard(idx,go){
 const el=E('div');el.className='r127-edited';
 if(idx===0){
  const root=jump('以扫',1,go);root.prepend(svgPortrait(0));root.className='r127-ancestor';el.append(root);
  const lines=E('div');lines.className='r127-family-branches';
  for(const it of family){
   const box=E('div');box.className='r127-kin-card';
   const parent=jump(it.wife,it.v,go);parent.prepend(svgPortrait(it.icon));
   box.append(parent,E('b',it.child),E('small',it.desc));lines.append(box);
  }el.append(lines);legend(el,'第一组是以扫家庭。头像用于辨认，不是历史肖像。');
 }else if(idx===1){
  const a=jump('西珥',20,go);a.className='r127-ancestor';el.append(a);
  const l=E('ul');l.className='r127-pairs';
  for(const [n,k,v]of seir){const x=E('li');x.append(jump(n,v,go),E('small',k));l.append(x);}
  el.append(l);legend(el,'第20节开始转到当地何利人家系，不等于以扫全族。');
 }else if(idx===2){
  const l=E('ol');l.className='r127-sequence';
  kings.forEach((k,i)=>{const li=E('li');li.append(jump(k,32+i,go));l.append(li);});
  el.append(l);legend(el,'横向是作王先后，不是父子血缘。哈达在经文中分两处出现。');
 }else{
  const l=E('ul');l.className='r127-pairs r127-clans';
  clans.forEach((k,i)=>{const li=E('li');li.append(jump(k,[40,40,40,41,41,41,42,42,42,43,43][i],go));l.append(li);});
  el.append(l);legend(el,'这是按宗族、住处和名字记录的族长，不画成亲缘顺次。');
 }
 return el;
}
function svgPortrait(i){const t=E('span');t.className='r127-thumbnail';t.innerHTML=window.OneBibleR126Assets.portraits[i];return t;}
function routeCard(idx,go){
 const el=E('div');el.className='r127-edited r127-route';
 if(idx===5){
  const x=E('div','摩押平原');x.className='r127-route-end';
  const y=E('span','约旦河');const z=jump('对岸 · 迦南地',51,go);x.append(y,z);el.append(x);legend(el,'第50–56节转为过河前的指示，不是新增营地。');return el;
 }
 const top=S('svg',{viewBox:'0 0 650 150',role:'img','aria-label':'剪纸地形和安营顺序，非定位地图'});
 const sky=['#e1dfc3','#e9ddbc','#e1cc9b','#e2d1a7','#d2d7b9'][idx];
 const crest=['#9db1a0','#a6a18a','#b4a37b','#ada88a','#89a899'][idx];
 top.append(S('rect',{width:'650',height:'150',fill:sky}));
 for(let j=0;j<3;j++){
  const p=[0,50+11*j,106,36+8*j,160,74+10*j,232,28+25*j,311,61+17*j,372,44+16*j,432,27+23*j,499,73+12*j,551,58+12*j,650,77+14*j,650,150,0,150];
  top.append(S('polygon',{points:p.join(' '),fill:crest,opacity:[.3,.6,.92][j]}));
 }
 if(idx===0||idx===4)top.append(S('path',{d:idx===0?'M0 130 Q120 77 220 114 T650 110 V150 H0':'M0 135 Q190 105 257 121T503 98 Q605 84 650 105 V150 H0',fill:'#81a199',opacity:'.86'}));
 const line='M36 127 Q141 97 236 115 T443 104 T615 100';
 top.append(S('path',{d:line,fill:'none',stroke:'#574931','stroke-width':'4','stroke-dasharray':'2 7','stroke-linecap':'round'}));
 for(let i=0;i<places[idx].length;i++){
  const t=i/(places[idx].length-1),x=36+579*t;
  const y=125-23*t-Math.sin(t*Math.PI*2.4)*9;
  top.append(S('circle',{cx:x,cy:y,r:i===0||i===places[idx].length-1?'5.5':'3.8',fill:'#f3e4b6',stroke:'#736344','stroke-width':'1.6'}));
 }
 el.append(top);
 const l=E('ol');l.className='r127-sequence';
 for(const [v,n]of places[idx]){const li=E('li');li.append(jump(n,v,go));l.append(li);}
 el.append(l);legend(el,'只表达经文中的安营次序和已明说的地标，不提供有争议的实地坐标。');
 return el;
}
const familyGroups=[[1,19,'以扫的家'],[20,30,'西珥的子孙'],[31,39,'以东诸王'],[40,43,'按宗族和住处记族长']];
const pathGroups=[[1,11,'由兰塞到汛的旷野'],[12,17,'利非订、西奈与哈洗录'],[18,27,'由利提玛到他拉'],[28,36,'由密加到加低斯'],[37,49,'由何珥山到摩押平原'],[50,56,'过约旦河前']];
window.OneBibleR127Forms=Object.freeze({
 map: {'GEN.36':familyGroups.map(([a,b,title],i)=>({a,b,title,draw:go=>familyCard(i,go)})),'NUM.33':pathGroups.map(([a,b,title],i)=>({a,b,title,draw:go=>routeCard(i,go)}))},
 checkItinerary(rows){return places.every(g=>g.every(([v,n])=>rows.find(x=>String(x.v)===String(v))?.text?.includes(n)));},
 placeCount:places.flat().length
});
})();
