/* Roadwise service worker: offline app shell + map tiles */
const V='rw-shell-v3',RT='rw-runtime';
const SHELL=['./','./index.html','./manifest.json','./icon.svg','https://unpkg.com/maplibre-gl@4.7.1/dist/maplibre-gl.js','https://unpkg.com/maplibre-gl@4.7.1/dist/maplibre-gl.css'];
const NET_FIRST=/^https:\/\/tiles\.openfreemap\.org\/(styles\/[^/]+$|planet$)/;
const CACHE_FIRST=/^https:\/\/(tiles\.openfreemap\.org\/(planet|natural_earth|fonts|sprites)\/|server\.arcgisonline\.com\/|s3\.amazonaws\.com\/elevation-tiles-prod\/|unpkg\.com\/|fonts\.(googleapis|gstatic)\.com\/)/;
self.addEventListener('install',e=>e.waitUntil(caches.open(V).then(c=>Promise.all(SHELL.map(u=>c.add(u).catch(()=>{})))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k.startsWith('rw-shell-')&&k!==V).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{
 const r=e.request;if(r.method!=='GET')return;
 const u=r.url,same=new URL(u).origin===location.origin;
 if(same||NET_FIRST.test(u))e.respondWith(netFirst(r,same));
 else if(CACHE_FIRST.test(u))e.respondWith(cacheFirst(r));
});
async function netFirst(r,same){
 try{const res=await fetch(r);if(res.ok)(await caches.open(same?V:RT)).put(r,res.clone());return res}
 catch(err){const m=await caches.match(r,{ignoreSearch:same});if(m)return m;if(same&&r.mode==='navigate'){const i=await caches.match('./index.html',{ignoreSearch:true});if(i)return i}throw err}
}
let n=0;
async function cacheFirst(r){
 const m=await caches.match(r);if(m)return m;
 const res=await fetch(r);
 if(res.ok||res.type==='opaque'){const keep=/unpkg|fonts\./.test(r.url);(await caches.open(keep?V:RT)).put(r,res.clone());if(!keep&&++n%100===0)trim()}
 return res;
}
async function trim(){const c=await caches.open(RT),k=await c.keys();for(let i=0;i<k.length-4000;i++)await c.delete(k[i])}
