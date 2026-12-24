// Data layer. Every method is async: swap `store` for Supabase/Firebase without touching the UI.
const open=new Promise((ok,no)=>{const r=indexedDB.open('revx360',1);r.onupgradeneeded=()=>r.result.createObjectStore('kv');r.onsuccess=()=>ok(r.result);r.onerror=()=>no(r.error)});
const run=async(mode,fn)=>{const db=await open;return new Promise((ok,no)=>{const tx=db.transaction('kv',mode),q=fn(tx.objectStore('kv'));tx.oncomplete=()=>ok(q.result);tx.onerror=tx.onabort=()=>no(tx.error)})};
export const store={get:async(k,d)=>(await run('readonly',s=>s.get(k)))??d,set:(k,v)=>run('readwrite',s=>s.put(v,k))};
const list=key=>({all:()=>store.get(key,[]),async save(item){const a=await this.all();item.id??=crypto.randomUUID();const i=a.findIndex(x=>x.id===item.id);i<0?a.push(item):a[i]=item;await store.set(key,a);return item},async remove(id){await store.set(key,(await this.all()).filter(x=>x.id!==id))}});
export const authService={current:()=>store.get('user'),async guest(){const u={id:'RX-'+crypto.randomUUID().slice(0,8).toUpperCase(),guest:true};await store.set('user',u);return u},
 signInGoogle:async()=>{throw Error('Not connected')},signInApple:async()=>{throw Error('Not connected')},signInEmail:async()=>{throw Error('Not connected')}};
export const garageService=list('cars'),trackService=list('runs'),clanService=list('clans'),pinsService=list('pins');
export const adsService={slot:async()=>({mock:true})};
export const subscriptionService={flags:async()=>store.get('flags',{pro:false,ads:true})};
