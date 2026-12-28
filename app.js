(()=>{'use strict';
const canvas=document.getElementById('world'),ctx=canvas.getContext('2d',{alpha:false}),$=id=>document.getElementById(id),W=64,H=36,S=16;
let currentSeed='MISTRAL-042',currentBiome='temperate',currentWater='normal',terrain=[],currentFeatures=[];
const palettes={
temperate:{water:'#286b91',shallow:'#398eaa',sand:'#d6bd78',grass:'#6eaa65',dark:'#397b58',tree:'#28634e',leaf:'#4d9663',rock:'#89949a',snow:'#dce9df',accent:'#e6d39a'},
mystic:{water:'#315f83',shallow:'#4c8790',sand:'#b5a477',grass:'#63956d',dark:'#386b60',tree:'#28534e',leaf:'#65977b',rock:'#858a9b',snow:'#d3dfdc',accent:'#b9a5d7'},
frozen:{water:'#315c83',shallow:'#6d9cae',sand:'#b9c7c1',grass:'#789a91',dark:'#537a77',tree:'#365e5c',leaf:'#779b8b',rock:'#8798a5',snow:'#e3f1f0',accent:'#b4dce7'},
volcanic:{water:'#254f70',shallow:'#367b86',sand:'#bd9462',grass:'#7c8954',dark:'#526b42',tree:'#354e3c',leaf:'#71834c',rock:'#77747b',snow:'#d7c7b8',lava:'#e85b2a',lavaDark:'#8e3029',accent:'#f0a05a'}};
function hash(s){let h=2166136261;for(let i=0;i<s.length;i++){h^=s.charCodeAt(i);h=Math.imul(h,16777619)}return h>>>0}
function rng(seed){let a=seed>>>0;return()=>{a+=0x6D2B79F5;let t=a;t=Math.imul(t^t>>>15,t|1);t^=t+Math.imul(t^t>>>7,t|61);return((t^t>>>14)>>>0)/4294967296}}
function noise(rand,cols,rows){const g=Array.from({length:rows+1},()=>Array.from({length:cols+1},rand));return(x,y)=>{let gx=x/W*cols,gy=y/H*rows,ix=Math.floor(gx),iy=Math.floor(gy),fx=gx-ix,fy=gy-iy;fx=fx*fx*(3-2*fx);fy=fy*fy*(3-2*fy);return(g[iy][ix]*(1-fx)+g[iy][ix+1]*fx)*(1-fy)+(g[iy+1][ix]*(1-fx)+g[iy+1][ix+1]*fx)*fy}}
function draw(seed,biome,water){
currentSeed=seed;currentBiome=biome;currentWater=water;const rand=rng(hash(seed+'|'+biome+'|'+water)),elev=noise(rand,8,6),detail=noise(rand,19,14),moist=noise(rand,9,8),p=palettes[biome],grid=Array.from({length:H},()=>Array(W).fill('water'));terrain=grid;let land=0,trees=0,peaks=0,ruins=1;
const at=(x,y)=>y>=0&&y<H&&x>=0&&x<W?grid[y][x]:'water',line=water==='low'?.37:water==='high'?.49:.43;
for(let y=0;y<H;y++)for(let x=0;x<W;x++){const nx=(x-W/2)/(W*.52),ny=(y-H/2)/(H*.52),edge=Math.sqrt(nx*nx+ny*ny),e=elev(x,y)*.62+detail(x,y)*.38-edge*.43,h=e-line;let t='water';if(h>-.075)t='shallow';if(h>-.025)t='sand';if(h>.025)t='grass';if(h>.15&&moist(x,y)>.49)t='forest';if(h>.22&&detail(x,y)>.56)t='rock';if(h>.31&&detail(x,y)>.62)t='snow';if(biome==='frozen'&&t==='grass')t='frozen_ground';if(biome==='volcanic'&&t==='snow')t='rock';if(biome==='volcanic'&&t==='grass'&&detail(x,y)>.57)t='lava';grid[y][x]=t;if(!['water','shallow'].includes(t))land++}
for(let y=0;y<H;y++)for(let x=0;x<W;x++){const t=grid[y][x],px=x*S,py=y*S;ctx.fillStyle=t==='forest'?p.dark:t==='frozen_ground'?p.snow:p[t];ctx.fillRect(px,py,S,S);const r=rand();
if(t==='water'){ctx.fillStyle='#b0dce0';if(r>.76){ctx.fillRect(px+4,py+5,5,1);ctx.fillRect(px+9,py+6,2,1)}}
else if(t==='shallow'){ctx.fillStyle='#b7d7b3';if(r>.6)ctx.fillRect(px+3,py+9,4,1)}
else if(t==='sand'){ctx.fillStyle='#b99e65';ctx.fillRect(px+(r*10|0)+2,py+(rand()*10|0)+2,2,2)}
else if(t==='grass'){ctx.fillStyle=r>.5?'#8ac078':'#548e60';ctx.fillRect(px+3+(r*8|0),py+4+(rand()*8|0),2,2)}
else if(t==='forest'){ctx.fillStyle='#397b58';ctx.fillRect(px+2,py+2,12,12);ctx.fillStyle=p.tree;ctx.fillRect(px+4,py+3,8,9);ctx.fillStyle=p.leaf;ctx.fillRect(px+3,py+2,7,5);ctx.fillRect(px+7,py+6,6,5);ctx.fillStyle='#765b42';ctx.fillRect(px+7,py+10,2,4);trees++}
else if(t==='lava'){ctx.fillStyle=p.lavaDark;ctx.fillRect(px,py,S,S);ctx.fillStyle=p.lava;ctx.fillRect(px+2,py+3,8,3);ctx.fillRect(px+7,py+9,7,3);ctx.fillStyle='#ffbd62';ctx.fillRect(px+4,py+4,4,1);ctx.fillRect(px+9,py+10,3,1)}
else if(t==='rock'){ctx.fillStyle='#626f7a';ctx.fillRect(px+2,py+7,12,7);ctx.fillStyle='#aab4b7';ctx.fillRect(px+5,py+3,7,6);ctx.fillStyle='#d2d8d3';ctx.fillRect(px+7,py+3,3,2);peaks++}
else if(t==='frozen_ground'){/* nieve baja: pradera cubierta, transitable */}
else if(t==='snow'){ctx.fillStyle='#a8c3c6';ctx.fillRect(px+2,py+8,12,6);ctx.fillStyle='#f2f6ed';ctx.fillRect(px+5,py+3,8,7);ctx.fillRect(px+3,py+7,5,4);peaks++}}
currentFeatures=[];
const riverCells=[];
const distance=Array.from({length:H},()=>Array(W).fill(999));
const queue=[];
for(let y=0;y<H;y++)for(let x=0;x<W;x++)if(grid[y][x]==='water'){distance[y][x]=0;queue.push({x,y})}
for(let head=0;head<queue.length;head++){
 const q=queue[head];
 for(const [dx,dy] of [[1,0],[-1,0],[0,1],[0,-1]]){
  const nx=q.x+dx,ny=q.y+dy;
  if(nx>=0&&nx<W&&ny>=0&&ny<H&&distance[ny][nx]===999){distance[ny][nx]=distance[q.y][q.x]+1;queue.push({x:nx,y:ny})}
 }
}
const riverStarts=[];
for(let y=2;y<H-2;y++)for(let x=2;x<W-2;x++)if(['grass','forest','sand'].includes(grid[y][x])&&distance[y][x]>=5&&distance[y][x]<=15)riverStarts.push({x,y});
if(riverStarts.length){
 let point=riverStarts[Math.floor(rand()*riverStarts.length)],guard=0;
 while(point&&distance[point.y][point.x]>0&&guard++<W*H){
  riverCells.push({x:point.x,y:point.y});
  const next=[];
  for(const [dx,dy] of [[1,0],[-1,0],[0,1],[0,-1]]){
   const nx=point.x+dx,ny=point.y+dy;
   if(nx>=0&&nx<W&&ny>=0&&ny<H&&distance[ny][nx]<distance[point.y][point.x])next.push({x:nx,y:ny});
  }
  if(!next.length)break;
  point=next[Math.floor(rand()*next.length)];
 }
 if(point&&distance[point.y][point.x]===0)riverCells.push(point);
}
if(riverCells.length>2){
 for(const q of riverCells)if(!['water','shallow'].includes(grid[q.y][q.x]))grid[q.y][q.x]='river';
 const drawRiver=(color,width)=>{ctx.strokeStyle=color;ctx.lineWidth=width;ctx.lineCap='round';ctx.lineJoin='round';ctx.beginPath();riverCells.forEach((q,i)=>{const x=q.x*S+S/2,y=q.y*S+S/2;i?ctx.lineTo(x,y):ctx.moveTo(x,y)});ctx.stroke()};
 drawRiver('#c3ad79',11);drawRiver(p.water,7);drawRiver('#9ed5d2',1.5);
 currentFeatures.push({id:'feature-'+(currentFeatures.length+1),type:'river',points:riverCells.map(q=>({x:q.x,y:q.y}))});
}
for(let y=1;y<H-1;y++)for(let x=1;x<W-1;x++)if(grid[y][x]==='sand'&&[at(x+1,y),at(x-1,y),at(x,y+1),at(x,y-1)].includes('shallow')){ctx.fillStyle='#ead79a';ctx.fillRect(x*S+2,y*S+2,2,2)}
const candidates=[];
for(let y=3;y<H-3;y++)for(let x=3;x<W-3;x++){
 if(['grass','sand','frozen_ground'].includes(at(x,y))&&['grass','sand','frozen_ground'].includes(at(x+1,y))&&['grass','sand','frozen_ground'].includes(at(x,y+1))) candidates.push({x,y});
}
function addFeature(type,x,y){
 const feature={id:'feature-'+(currentFeatures.length+1),type,x,y};
 currentFeatures.push(feature);
 const a=x*S,b=y*S;
 if(type==='house'){
  ctx.fillStyle='#614b45';ctx.fillRect(a+3,b+7,10,7);
  ctx.fillStyle='#b96f55';ctx.fillRect(a+2,b+5,12,4);
  ctx.fillStyle='#e4bd7d';ctx.fillRect(a+6,b+9,3,5);
 }else if(type==='ruins'){
  ctx.fillStyle='#737b79';ctx.fillRect(a+2,b+8,12,6);ctx.fillRect(a+3,b+4,3,5);ctx.fillRect(a+10,b+2,3,7);
  ctx.fillStyle='#aeb6a8';ctx.fillRect(a+6,b+9,4,2);
 }else if(type==='temple'){
  ctx.fillStyle='#b8a17a';ctx.fillRect(a+2,b+7,12,8);ctx.fillRect(a+4,b+3,8,4);
  ctx.fillStyle='#e4d2a2';ctx.fillRect(a+6,b+9,4,6);ctx.fillRect(a+7,b+1,2,3);
 }else if(type==='watchtower'){
  ctx.fillStyle='#75604d';ctx.fillRect(a+5,b+4,7,11);ctx.fillStyle='#b7a07a';ctx.fillRect(a+3,b+2,11,4);
  ctx.fillStyle='#e8d39a';ctx.fillRect(a+7,b+7,3,3);
 }
}
function pickCandidate(used,minDistance){
 for(let tries=0;tries<250;tries++){
  if(!candidates.length)return null;
  const c=candidates[Math.floor(rand()*candidates.length)];
  if(used.every(q=>Math.hypot(q.x-c.x,q.y-c.y)>=minDistance))return c;
 }
 return null;
}
const used=[];
const village=pickCandidate(used,0);
if(village){
 used.push(village);
 for(let n=0;n<4;n++){
  const c=pickCandidate(used,3);
  if(!c)break;
  used.push(c);
  addFeature('house',c.x,c.y);
 }
 ctx.fillStyle=p.accent;ctx.fillRect(village.x*S+5,village.y*S+4,6,10);
 ctx.fillStyle='#fff0bd';ctx.fillRect(village.x*S+7,village.y*S+2,2,3);
 currentFeatures.push({id:'feature-'+(currentFeatures.length+1),type:'village_center',x:village.x,y:village.y});
}
const landmarkCount=1+Math.floor(rand()*3);
for(let n=0;n<landmarkCount;n++){
 const c=pickCandidate(used,5);if(!c)break;used.push(c);
 addFeature(rand()>.58?'ruins':rand()>.5?'temple':'watchtower',c.x,c.y);
}

// Caminos calculados sobre el terreno: rodean agua y montañas, y pueden cruzar el río.
if(village){
 const destinations=currentFeatures.filter(f=>['house','ruins','temple','watchtower'].includes(f.type));
 function findRoad(target){
  const startIndex=village.y*W+village.x,goalIndex=target.y*W+target.x;
  const occupied=new Set(currentFeatures
   .filter(f=>['house','ruins','temple','watchtower','village_center'].includes(f.type))
   .map(f=>f.y*W+f.x));
  const prev=new Int32Array(W*H);prev.fill(-1);
  const seen=new Uint8Array(W*H),todo=[startIndex];seen[startIndex]=1;
  for(let head=0;head<todo.length&&!seen[goalIndex];head++){
   const index=todo[head],x=index%W,y=(index/W)|0;
   for(const [dx,dy] of [[1,0],[-1,0],[0,1],[0,-1]]){
    const nx=x+dx,ny=y+dy;
    if(nx<0||nx>=W||ny<0||ny>=H)continue;
    const ni=ny*W+nx;
    if(seen[ni]||(occupied.has(ni)&&ni!==goalIndex))continue;
    if(!['grass','sand','forest','river','frozen_ground'].includes(grid[ny][nx])&&ni!==goalIndex)continue;
    seen[ni]=1;prev[ni]=index;todo.push(ni);
   }
  }
  if(!seen[goalIndex])return [];
  const path=[];for(let i=goalIndex;i!==-1;i=prev[i]){path.push({x:i%W,y:(i/W)|0});if(i===startIndex)break}
  path.reverse();
  // El camino termina junto a la construcción, sin dibujarse encima de ella.
  if(path.length>1)path.pop();
  return path;
 }
 for(const target of destinations){
  const path=findRoad(target);if(path.length<2)continue;
  ctx.strokeStyle='#594b3b';ctx.lineWidth=4;ctx.lineCap='round';ctx.lineJoin='round';ctx.beginPath();
  path.forEach((q,i)=>{const x=q.x*S+8,y=q.y*S+8;i?ctx.lineTo(x,y):ctx.moveTo(x,y)});ctx.stroke();
  ctx.strokeStyle='#b99b68';ctx.lineWidth=2;ctx.beginPath();
  path.forEach((q,i)=>{const x=q.x*S+8,y=q.y*S+8;i?ctx.lineTo(x,y):ctx.moveTo(x,y)});ctx.stroke();
  currentFeatures.push({id:'feature-'+(currentFeatures.length+1),type:'road',points:path.map(q=>({x:q.x,y:q.y}))});
  // Cada celda fluvial atravesada recibe su propio tramo de puente.
  for(let i=0;i<path.length;i++){
   const q=path[i];if(grid[q.y][q.x]!=='river')continue;
   const before=path[Math.max(0,i-1)],after=path[Math.min(path.length-1,i+1)];
   const horizontal=before.y===after.y;
   ctx.strokeStyle='#684d37';ctx.lineWidth=7;ctx.beginPath();
   if(horizontal){ctx.moveTo(q.x*S+3,q.y*S+8);ctx.lineTo(q.x*S+13,q.y*S+8)}
   else{ctx.moveTo(q.x*S+8,q.y*S+3);ctx.lineTo(q.x*S+8,q.y*S+13)}
   ctx.stroke();
   ctx.strokeStyle='#d6b77e';ctx.lineWidth=4;ctx.beginPath();
   if(horizontal){ctx.moveTo(q.x*S+3,q.y*S+8);ctx.lineTo(q.x*S+13,q.y*S+8)}
   else{ctx.moveTo(q.x*S+8,q.y*S+3);ctx.lineTo(q.x*S+8,q.y*S+13)}
   ctx.stroke();
   currentFeatures.push({id:'feature-'+(currentFeatures.length+1),type:'bridge',x:q.x,y:q.y,orientation:horizontal?'horizontal':'vertical'});
  }
 }
}
for(let y=2;y<H-2;y++)for(let x=2;x<W-2;x++)if(['grass','sand','frozen_ground'].includes(at(x,y))){const r=rand();if(r>.987){ctx.fillStyle='#e8d58c';ctx.fillRect(x*S+5,y*S+5,2,2);ctx.fillRect(x*S+9,y*S+8,2,2)}else if(r>.979){ctx.fillStyle='#7d8580';ctx.fillRect(x*S+5,y*S+8,6,4)}}
$('seedLabel').textContent='SEED: '+seed;$('landStat').textContent=Math.round(land/(W*H)*100)+'%';$('featureStat').textContent=(trees+peaks+currentFeatures.length).toLocaleString('es-AR');$('biomeStat').textContent=({temperate:'Templado',mystic:'Encantado',frozen:'Helado',volcanic:'Volcánico'})[biome]}
function updatePending(){const changed=$('seed').value.trim()!==currentSeed||$('biome').value!==currentBiome||$('water').value!==currentWater;$('generate').classList.toggle('pending',changed);$('generate').setAttribute('aria-label',changed?'Hay cambios sin aplicar. Generar mundo':'Generar mundo');}
function generate(){const seed=$('seed').value.trim().slice(0,24)||'WORLD';$('seed').value=seed;draw(seed,$('biome').value,$('water').value);updatePending()}
$('generate').addEventListener('click',generate);$('random').addEventListener('click',()=>{const words=['MISTRAL','EMBER','FERN','SOLSTICE','WILLOW','AURORA','THISTLE','MOON'];$('seed').value=words[Math.random()*words.length|0]+'-'+Math.random().toString(36).slice(2,7).toUpperCase();generate()});
$('seed').addEventListener('keydown',e=>{if(e.key==='Enter')generate()});
['seed','biome','water'].forEach(id=>$(id).addEventListener('input',updatePending));
$('download').addEventListener('click',()=>{const a=document.createElement('a');a.download='worldseed-'+currentSeed.toLowerCase().replace(/[^a-z0-9-]/g,'-')+'.png';a.href=canvas.toDataURL('image/png');a.click()});
$('exportJson').addEventListener('click',()=>{
 try{
  const mapData={
   format:'worldseed-map',format_version:1,
   generator:{name:'Worldseed',version:'1.0.3'},
   seed:currentSeed,settings:{biome:currentBiome,water:currentWater},
   dimensions:{width:W,height:H,tile_size:S,pixel_width:W*S,pixel_height:H*S},
   terrain:terrain.map(row=>row.slice()),
   legend:{water:'Agua profunda',shallow:'Agua poco profunda',river:'Río',sand:'Arena',grass:'Pradera',forest:'Bosque',rock:'Roca o montaña',snow:'Pico nevado',frozen_ground:'Nieve transitable',lava:'Lava'},
   features:currentFeatures.map(feature=>({...feature}))
  };
  const blob=new Blob([JSON.stringify(mapData,null,2)],{type:'application/json;charset=utf-8'});
  const url=URL.createObjectURL(blob),link=document.createElement('a');
  link.href=url;link.download='worldseed-'+currentSeed.toLowerCase().replace(/[^a-z0-9-]/g,'-')+'.json';
  document.body.appendChild(link);link.click();link.remove();setTimeout(()=>URL.revokeObjectURL(url),1000);
  $('actionStatus').textContent='Descarga JSON iniciada.';
 }catch(error){$('actionStatus').textContent='No se pudo descargar el JSON: '+error.message;}
});
$('shareWorld').addEventListener('click',async()=>{
 const url=new URL(window.location.href);
 url.hash=new URLSearchParams({seed:currentSeed,biome:currentBiome,water:currentWater}).toString();
 try{
  await navigator.clipboard.writeText(url.toString());
  $('actionStatus').textContent='Enlace del mundo copiado. Podés compartirlo.';
 }catch(error){
  window.prompt('Copiá este enlace para compartir el mundo:',url.toString());
  $('actionStatus').textContent='Se preparó el enlace para compartir.';
 }
});
function loadSharedSettings(){
 const params=new URLSearchParams(window.location.hash.slice(1));
 const seed=params.get('seed'),biome=params.get('biome'),water=params.get('water');
 if(seed)$('seed').value=seed.slice(0,24);
 if(['temperate','mystic','frozen','volcanic'].includes(biome))$('biome').value=biome;
 if(['low','normal','high'].includes(water))$('water').value=water;
}
loadSharedSettings();generate();
})();
