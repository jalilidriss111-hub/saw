import {t,lang,setLang} from './i18n.js';
import {authService as auth,garageService as garage,trackService as tracks,clanService as clans,pinsService as pins,subscriptionService as subs} from './services.js';
import {watchGPS,camera,remind} from './platform.js';
const view=document.querySelector('#view'),nav=document.querySelector('#nav');
const $=s=>view.querySelector(s),esc=s=>String(s??'').replace(/[&<>"']/g,c=>`&#${c.charCodeAt(0)};`);
const logo='<img class="logo" src="assets/app-icon.png" alt="">',wait=ms=>new Promise(r=>setTimeout(r,ms));
let tab='home',user,stopGPS,stream,path=[],started=0,top=0;
const show=h=>{view.style.animation='none';view.offsetWidth;view.style.animation='';view.innerHTML=h};
const click=(s,f)=>view.querySelectorAll(s).forEach(e=>e.onclick=()=>f(e));
function cleanup(){stopGPS?.();stopGPS=null;stream?.getTracks().forEach(x=>x.stop());stream=null}
const audio=new Audio();
const pages={
async home(){const f=await subs.flags();show(`<div class="card">${t('news')}</div><div class="card">${logo.replace('logo','logo" style="width:100%')}<p>${t('build')}</p></div>${f.ads&&!f.pro?`<div class="card"><small>${t('ad')}</small></div>`:''}`)},
async garage(){const cars=await garage.all();
 show(cars.map(c=>`<form class="card" data-id="${c.id}"><h3>${esc(c.name)}</h3><small>${esc([c.make,c.model,c.year,c.engine,c.hp,c.trim].filter(Boolean).join(', '))}</small>
 ${c.photos?.length?`<img class="spin" src="${c.photos[0]}" draggable="false" alt=""><small>${t('drag')}</small>`:''}<p><small>${t('photos')}</small></p><input type="file" accept="image/*" multiple name="photos">
 ${[['km','number'],['oil','number'],['date','date'],['notes','text']].map(([k,y])=>`<label>${t(k)}<br><input name="${k}" type="${y}" value="${esc(c[k])}"></label><br>`).join('')}
 ${(c.oil&&+c.km>=+c.oil)||(c.date&&new Date(c.date+'T00:00')<=new Date())?`<p style="color:var(--red)">${t('due')}</p>`:''}<button class="primary">${t('save')}</button></form>`).join('')+
 `<form class="card" id="new">${['name','make','model','year','engine','hp','trim'].map(k=>`<input name="${k}" placeholder="${t(k)}">`).join('')}<button class="primary">${t('add')}</button></form>`);
 $('#new').onsubmit=async e=>{e.preventDefault();const c=Object.fromEntries(new FormData(e.target));c.name||=[c.make,c.model].join(' ').trim()||'RevX '+(cars.length+1);await garage.save(c);go()};
 view.querySelectorAll('form[data-id]').forEach(f=>{const c=cars.find(x=>x.id===f.dataset.id),img=f.querySelector('.spin');
  if(img){let x,i=0;img.onpointerdown=e=>{x=e.clientX;img.setPointerCapture(e.pointerId)};img.onpointermove=e=>{if(x==null)return;const d=e.clientX-x;if(Math.abs(d)>30){const n=c.photos.length;i=(i+(d>0?1:n-1))%n;img.src=c.photos[i];x=e.clientX}};img.onpointerup=img.onpointercancel=()=>x=null}
  f.onsubmit=async e=>{e.preventDefault();const d=new FormData(f),files=d.getAll('photos').filter(p=>p.size).slice(0,8);d.delete('photos');Object.assign(c,Object.fromEntries(d));
   if(files.length)c.photos=await Promise.all(files.map(p=>new Promise(r=>{const q=new FileReader();q.onload=()=>r(q.result);q.readAsDataURL(p)})));
   await garage.save(c);await remind(c);go()}})},
async map(){const runs=await tracks.all(),ps=await pins.all();path=[];
 show(`<canvas width="600" height="600"></canvas><div class="speed">0</div><button class="primary" id="rec">${t('start')}</button>
 <div>${['radar','police','traffic','hazard'].map(k=>`<button data-pin="${k}">${t(k)}</button>`).join('')}</div><p id="msg"></p>
 ${ps.map(p=>`<div class="card">${t(p.type)} <small>${new Date(p.at).toLocaleString(lang)} (${p.ok})</small><br><button data-ok="${p.id}">${t('confirm')}</button> <button data-del="${p.id}">${t('clear')}</button></div>`).join('')}
 <h3>${t('runs')}</h3>${runs.sort((a,b)=>b.top-a.top).map(r=>`<div class="card">${r.km.toFixed(2)} km, ${r.sec.toFixed(1)} s, max ${r.top.toFixed(0)} km/h</div>`).join('')}`);
 click('[data-pin]',async b=>{navigator.geolocation.getCurrentPosition(async p=>{await pins.save({type:b.dataset.pin,at:Date.now(),ok:0,lat:p.coords.latitude,lon:p.coords.longitude});if(!started)go()},()=>$('#msg').textContent=t('nogps'))});
 click('[data-ok]',async b=>{const p=ps.find(x=>x.id===b.dataset.ok);p.ok++;await pins.save(p);if(!started)go()});
 click('[data-del]',async b=>{await pins.remove(b.dataset.del);if(!started)go()});
 click('#rec',async b=>{if(started){const km=dist(path),sec=(Date.now()-started)/1000;started=0;cleanup();if(path.length>1)await tracks.save({km,sec,top,path});return go()}
  if(!confirm(t('closed')))return;started=Date.now();top=0;b.textContent=t('stop');b.className='red';
  stopGPS=await watchGPS(p=>{const {latitude:a,longitude:o,speed,accuracy}=p.coords;if(accuracy>30)return;path.push([a,o]);const v=(speed||0)*3.6;top=Math.max(top,v);$('.speed').textContent=v.toFixed(0);draw()},()=>$('#msg').textContent=t('nogps'))})},
async clans(){const a=await clans.all();show(`<div class="card"><input id="c" placeholder="${t('clan')}"><br><button class="primary" data-a="create">${t('create')}</button> <button data-a="join">${t('join')}</button></div>${a.map(c=>`<div class="card">${esc(c.name)}<br><small>${esc(c.members.join(', '))}</small></div>`).join('')}`);
 click('[data-a]',async b=>{const v=$('#c').value.trim();if(!v)return;await clans.save({name:v,members:[user.id],joined:b.dataset.a==='join'});go()})},
async profile(){const cars=await garage.all(),runs=await tracks.all();show(`<div class="card"><h3>${user.id}</h3><button id="copy">${t('copy')}</button><p>${t('garage')}: ${cars.length}<br>${t('runs')}: ${runs.length}</p></div>
 <button class="primary" id="hud">${t('hud')}</button><div id="h"></div><div class="card">${t('music')}<br><input type="file" accept="audio/*" id="m"></div>`);
 click('#copy',b=>navigator.clipboard.writeText(user.id).then(()=>b.textContent=t('saved')));
 $('#m').onchange=e=>{const f=e.target.files[0];if(f){audio.src=URL.createObjectURL(f);audio.controls=true;audio.play();e.target.after(audio)}};
 if(audio.src)$('#m').after(audio);
 click('#hud',async b=>{b.disabled=true;$('#h').innerHTML='<video autoplay playsinline muted></video><div class="speed">0</div>';try{stream=await camera();$('video').srcObject=stream;stopGPS=await watchGPS(p=>$('.speed').textContent=((p.coords.speed||0)*3.6).toFixed(0),()=>{})}catch(e){$('#h').textContent=e.message}})}};
function dist(p){let s=0;for(let i=1;i<p.length;i++){const r=Math.PI/180,[a,b]=p[i-1],[c,d]=p[i];s+=Math.hypot((d-b)*r*Math.cos((a+c)/2*r),(c-a)*r)*6371}return s}
function draw(){const c=$('canvas'),g=c.getContext('2d');g.clearRect(0,0,600,600);if(path.length<2)return;const k=Math.cos(path[0][0]*Math.PI/180),x=path.map(p=>p[1]*k),y=path.map(p=>p[0]),mx=Math.min(...x),my=Math.min(...y),s=540/Math.max(Math.max(...x)-mx,Math.max(...y)-my,1e-4);
 g.strokeStyle='#35a7ff';g.lineWidth=8;g.lineJoin='round';g.beginPath();x.forEach((v,i)=>g.lineTo(30+(v-mx)*s,570-(y[i]-my)*s));g.stroke()}
function go(next=tab){cleanup();started=0;tab=next;
 nav.innerHTML=Object.keys(pages).map(k=>`<button class="${k===tab?'on':''}" data-t="${k}">${t(k)}</button>`).join('');
 nav.querySelectorAll('button').forEach(b=>b.onclick=()=>go(b.dataset.t));
 pages[tab]().then(()=>{view.insertAdjacentHTML('afterbegin',`<header><img src="assets/app-icon.png" alt=""><h1>RevX360</h1><button id="lang">${lang==='ar'?'EN':'عربي'}</button></header>`);$('#lang').onclick=()=>{setLang(lang==='ar'?'en':'ar');go()}})}
setLang(lang);nav.hidden=true;
show(`<div class="center">${logo}<h1>RevX360</h1></div>`);await wait(1800);
for(const n of ['n1','n2']){show(`<div class="center"><h2>${t(n)}</h2></div>`);await wait(n==='n1'?2500:6000)}
const enter=()=>{nav.hidden=false;nav.style.display='';go()};
user=await auth.current();
if(user)enter();else{nav.style.display='none';show(`<div class="center">${logo}<h1>RevX360</h1><button class="primary" id="g">${t('guest')}</button><button disabled>${t('signin')}</button></div>`);click('#g',async()=>{user=await auth.guest();enter()})}
