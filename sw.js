/* the series app: its own files are kept for use without internet; the episodes live in IndexedDB on the tablet */
const V='dabbagh-v3',FILES=['./','index.html','manifest.webmanifest','icon-192.png','icon-512.png','maskable-512.png','apple-touch-icon.png','bg-l.jpg','bg-p.jpg','amiri-ar-400.woff2','amiri-ar-700.woff2','amiri-la-400.woff2','amiri-la-700.woff2'];
/* the title pictures of the episodes: whichever exist (1 to 30), so a new episode only needs its picture uploaded */
const POSTERS=['ar','en'].flatMap(l=>Array.from({length:30},(_,i)=>`poster-${l}-${i+1}.jpg`));
self.addEventListener('install',e=>{e.waitUntil(caches.open(V).then(c=>c.addAll(FILES).then(()=>Promise.all(POSTERS.map(f=>fetch(f).then(r=>r.ok?c.put(f,r):null).catch(()=>null))))).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(K=>Promise.all(K.filter(k=>k.startsWith('dabbagh-')&&k!==V).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET'||!r.url.startsWith(self.registration.scope))return;
  const nav=r.mode==='navigate';
  /* online: the newest page, kept for later; offline: the kept one */
  e.respondWith((nav?fetch(r).then(x=>{const y=x.clone();caches.open(V).then(c=>c.put('index.html',y));return x}).catch(()=>caches.match('index.html'))
    :caches.match(r,{ignoreSearch:true}).then(m=>m||fetch(r).then(x=>{if(x.ok){const y=x.clone();caches.open(V).then(c=>c.put(r,y))}return x}))))});
