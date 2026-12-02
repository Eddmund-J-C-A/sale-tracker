// Offline cache for the Sales Tracker page. Keep this file next to the HTML file.
const C='sales-tracker-v1';
self.addEventListener('install',()=>self.skipWaiting());
self.addEventListener('activate',e=>e.waitUntil(clients.claim()));
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET'||new URL(r.url).origin!==location.origin)return;
 e.respondWith((async()=>{const c=await caches.open(C),p=fetch(r);
  try{const n=await Promise.race([p,new Promise((_,j)=>setTimeout(j,3000))]);if(n.ok)c.put(r,n.clone());return n}
  catch(x){return (await c.match(r))||(await c.match(r,{ignoreSearch:true}))||p}})())});
