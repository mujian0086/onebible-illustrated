/* Non-story pages use actual relationships or sequence instead of an invented scene. */
(()=>{
'use strict';
const E=(t,text)=>{const e=document.createElement(t);if(text!=null)e.textContent=text;return e;};
const places=[
 [[3,'Rameses'],[5,'Succoth'],[6,'Etham'],[7,'Migdol'],[8,'Marah'],[9,'Elim'],[10,'Red Sea'],[11,'wilderness of Sin']],
 [[12,'Dophkah'],[13,'Alush'],[14,'Rephidim'],[15,'wilderness of Sinai'],[16,'Kibroth Hattaavah'],[17,'Hazeroth']],
 [[18,'Rithmah'],[19,'Rimmon Perez'],[20,'Libnah'],[21,'Rissah'],[22,'Kehelathah'],[23,'Mount Shepher'],[24,'Haradah'],[25,'Makheloth'],[26,'Tahath'],[27,'Terah']],
 [[28,'Mithkah'],[29,'Hashmonah'],[30,'Moseroth'],[31,'Bene Jaakan'],[32,'Hor Haggidgad'],[33,'Jotbathah'],[34,'Abronah'],[35,'Ezion Geber'],[36,'Kadesh']],
 [[37,'Mount Hor'],[41,'Zalmonah'],[42,'Punon'],[43,'Oboth'],[44,'Iye Abarim'],[45,'Dibon Gad'],[46,'Almon Diblathaim'],[47,'mountains of Abarim'],[48,'plains of Moab'],[49,'Abel Shittim']]
];
const family=[
 {icon:1,wife:'Adah',child:'Eliphaz',desc:'Teman, Omar, Zepho, Gatam, Kenaz and Amalek by Timna',v:'11'},
 {icon:2,wife:'Basemath',child:'Reuel',desc:'Nahath, Zerah, Shammah and Mizzah',v:'13'},
 {icon:3,wife:'Oholibamah',child:'Jeush, Jalam and Korah',desc:'Three sons',v:'14'}
];
const seir=[['Lotan','Hori and Heman, and their aunt Timna','22'],['Shobal','Alvan, Manahath, Ebal, Shepho, Onam','23'],['Zibeon','Aiah and Anah','24'],['Anah','Dishon and Oholibamah','25'],['Dishon','Hemdan, Eshban, Ithran, Cheran','26'],['Ezer','Bilhan, Zaavan, Akan','27'],['Dishan','Uz and Aran','28']];
const kings=['Bela','Jobab','Husham','Hadad','Samlah','Shaul','Baal Hanan','Hadar'];
const clans=['Timna','Alvah','Jetheth','Oholibamah','Elah','Pinon','Kenaz','Teman','Mibzar','Magdiel','Iram'];
const S=(tag,attrs,text)=>{const e=document.createElementNS('http://www.w3.org/2000/svg',tag);for(const [k,v]of Object.entries(attrs))e.setAttribute(k,v);if(text)e.textContent=text;return e;};
function jump(name,v,jumpFn){const x=E('button',name);x.type='button';x.dataset.formVerse=v;x.onclick=()=>jumpFn(String(v));return x;}
function legend(el,t){const p=E('small',t);p.className='r127-form-label';el.append(p);}
function familyCard(idx,go){
 const el=E('div');el.className='r127-edited';
 if(idx===0){
  const root=jump('Esau',1,go);root.prepend(svgPortrait(0));root.className='r127-ancestor';el.append(root);
  const lines=E('div');lines.className='r127-family-branches';
  for(const it of family){
   const box=E('div');box.className='r127-kin-card';
   const parent=jump(it.wife,it.v,go);parent.prepend(svgPortrait(it.icon));
   box.append(parent,E('b',it.child),E('small',it.desc));lines.append(box);
  }el.append(lines);legend(el,'The portraits distinguish members of Esau’s family.');
 }else if(idx===1){
  const a=jump('Seir',20,go);a.className='r127-ancestor';el.append(a);
  const l=E('ul');l.className='r127-pairs';
  for(const [n,k,v]of seir){const x=E('li');x.append(jump(n,v,go),E('small',k));l.append(x);}
  el.append(l);legend(el,'Verse 20 turns to the Horites of Seir.');
 }else if(idx===2){
  const l=E('ol');l.className='r127-sequence';
  kings.forEach((k,i)=>{const li=E('li');li.append(jump(k,32+i,go));l.append(li);});
  el.append(l);legend(el,'Order of succession, not descent.');
 }else{
  const l=E('ul');l.className='r127-pairs r127-clans';
  clans.forEach((k,i)=>{const li=E('li');li.append(jump(k,[40,40,40,41,41,41,42,42,42,43,43][i],go));l.append(li);});
  el.append(l);legend(el,'Chiefs by family, place and name.');
 }
 return el;
}
function svgPortrait(i){const t=E('span');t.className='r127-thumbnail';t.innerHTML=window.OneBibleR126Assets.portraits[i];return t;}
function routeCard(idx,go){
 const el=E('div');el.className='r127-edited r127-route';
 if(idx===5){
  const x=E('div','plains of Moab');x.className='r127-route-end';
  const y=E('span','Jordan');const z=jump('Canaan across the river',51,go);x.append(y,z);el.append(x);legend(el,'Verses 50–56 give instructions for crossing the Jordan.');return el;
 }
 const top=S('svg',{viewBox:'0 0 650 150',role:'img','aria-label':'Camps in narrative order'});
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
 el.append(l);legend(el,'Camp order only. Distances and positions are schematic.');
 return el;
}
const familyGroups=[[1,19,'Esau’s household'],[20,30,'Descendants of Seir'],[31,39,'Kings of Edom'],[40,43,'Chiefs and their lands']];
const pathGroups=[[1,11,'Rameses to the wilderness of Sin'],[12,17,'Rephidim, Sinai and Hazeroth'],[18,27,'Rithmah to Terah'],[28,36,'Mithkah to Kadesh'],[37,49,'Mount Hor to the plains of Moab'],[50,56,'Before the crossing']];
window.OneBibleR127Forms=Object.freeze({
 map: {'GEN.36':familyGroups.map(([a,b,title],i)=>({a,b,title,draw:go=>familyCard(i,go)})),'NUM.33':pathGroups.map(([a,b,title],i)=>({a,b,title,draw:go=>routeCard(i,go)}))},
 checkItinerary(rows){return places.every(g=>g.every(([v,n])=>rows.find(x=>String(x.v)===String(v))?.text?.includes(n)));},
 placeCount:places.flat().length
});
})();
