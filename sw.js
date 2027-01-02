// Quadrant Staff App service worker: app shell only, always network-first.
// Supabase requests are not handled here (index.html keeps its own offline copy).
// Excel/PDF libraries are stored so they also work offline.
const LIBS=['https://cdn.sheetjs.com/xlsx-0.20.3/package/dist/xlsx.full.min.js','https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.min.js','https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.worker.min.js'];
const V='qcs-v124';
const SHELL=['./','./index.html','./chat.js?v=2','./manifest.webmanifest','./icons/icon-192.png','./icons/icon-512.png','./icons/icon-maskable-512.png','./icons/apple-touch-icon.png','./icons/favicon.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(V).then(c=>Promise.all(SHELL.map(u=>c.add(u).catch(()=>{})).concat(LIBS.map(u=>fetch(u,{mode:'no-cors'}).then(r=>c.put(u,r)).catch(()=>{}))))).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==V).map(x=>caches.delete(x)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{const r=e.request,u=new URL(r.url);
if(r.method==='GET'&&/^(cdnjs\.cloudflare\.com|cdn\.sheetjs\.com)$/.test(u.hostname)){e.respondWith(caches.match(r.url).then(m=>m||fetch(r).then(res=>{const cp=res.clone();caches.open(V).then(c=>c.put(r.url,cp));return res})));return}if(r.method!=='GET'||u.origin!==location.origin||u.pathname.endsWith(".mp4"))return;
e.respondWith(fetch(r).then(res=>{if(res.ok){const cp=res.clone();caches.open(V).then(c=>c.put(r,cp))}return res}).catch(()=>caches.match(r).then(m=>m||caches.match('./index.html'))))});
self.addEventListener('notificationclick',e=>{const call=e.notification.data&&e.notification.data.call;e.notification.close();e.waitUntil(self.clients.matchAll({type:'window',includeUncontrolled:true}).then(c=>{if(!c.length)return self.clients.openWindow(call?'./?call=1':'./');if(call)c[0].postMessage('answer');return c[0].focus()}))});
self.addEventListener('push',e=>{const d=e.data?e.data.json():{};e.waitUntil(self.registration.showNotification(d.title||'Quadrant',{body:d.body,tag:'chat'+d.title,renotify:true,requireInteraction:!!d.call,data:{call:!!d.call},vibrate:d.call?[800,400,800,400,800]:[300],icon:'./icons/icon-192.png'}))});
