const CACHE='toeic990-v1.5.0';
const SHELL=['./','./index.html','./styles.css?v=1.5.0','./app.js?v=1.5.0','./data.js?v=1.5.0','./data2.js?v=1.5.0','./data3.js?v=1.5.0','./data4.js?v=1.5.0','./data5.js?v=1.5.0','./words.js?v=1.5.0','./manifest.webmanifest','./icon.svg','./icon-192.png','./icon-512.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(SHELL)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k.startsWith('toeic990-')&&k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET')return;const u=new URL(r.url);
 if(u.origin===location.origin){
  // network first for app files so updates arrive; cache fallback offline
  // 電波が弱いときは4秒で保存済みの版に切り替える
  const net=fetch(r,{cache:'no-cache'}).then(res=>{if(res.ok){const c=res.clone();caches.open(CACHE).then(x=>x.put(r,c))}return res});
  e.respondWith(Promise.race([net,new Promise((_,j)=>setTimeout(()=>j(0),4000))]).catch(()=>caches.match(r,{ignoreSearch:r.mode==='navigate'}).then(m=>m||net.catch(()=>caches.match('./index.html')))));return}
 if(/fonts\.(googleapis|gstatic)\.com|cdn\.jsdelivr\.net/.test(u.hostname)){
  e.respondWith(caches.match(r).then(m=>m||fetch(r).then(res=>{const c=res.clone();caches.open(CACHE).then(x=>x.put(r,c));return res})))}
});
