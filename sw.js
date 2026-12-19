const CACHE='citytec-v22';
const ASSETS=['./','index.html','manifest.webmanifest','jspdf.umd.min.js','icons/icon-192.png','icons/icon-512.png','icons/apple-touch-icon.png','docs/Contrat_TS_PROFESSIONNEL.pdf','docs/Contrat_TS_RESIDENTIEL.pdf','docs/Flyer_CITYTEC_Particuliers_TTC.pdf','docs/Flyer_CITYTEC_Professionnels_HT.pdf','pdf.min.js','pdf.worker.min.js','pdf_viewer.js','pdf_viewer.css','pdf-lib.min.js','xlsx.mini.min.js','supabase.js'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(ASSETS)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==CACHE&&x!=='citytec-img').map(x=>caches.delete(x)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method==='GET'&&(u.hostname==='cdn.smartsd.com'||u.hostname==='www.arlo.com')){e.respondWith(caches.open('citytec-img').then(c=>c.match(e.request).then(r=>r||fetch(e.request).then(n=>{c.put(e.request,n.clone());return n}))));return}
  if(e.request.method!=='GET'||u.origin!==location.origin)return;
  e.respondWith(fetch(e.request,{cache:'no-cache'}).then(r=>{const c=r.clone();caches.open(CACHE).then(x=>x.put(e.request,c));return r}).catch(()=>caches.match(e.request).then(r=>r||caches.match('index.html'))))});
