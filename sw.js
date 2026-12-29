const P='footdrop-rehab-', V=P+'v2';
const CORE=['./','./index.html','./manifest.json','./icons/icon-192.png','./icons/icon-512.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(V).then(c=>c.addAll(CORE)).then(()=>self.skipWaiting()))});
// 同網域還有其他 App：只清自己的舊快取。舊版名稱 rehab-v1 可能與別的 App 相同，所以只刪屬於本 App 網址的項目
self.addEventListener('activate',e=>{e.waitUntil((async()=>{
  const ks=await caches.keys();
  await Promise.all(ks.filter(k=>k.startsWith(P)&&k!==V).map(k=>caches.delete(k)));
  if(ks.includes('rehab-v1')){const c=await caches.open('rehab-v1');for(const r of await c.keys())if(r.url.startsWith(self.registration.scope))await c.delete(r);}
  await self.clients.claim();
})())});
self.addEventListener('fetch',e=>{
  if(e.request.method!=='GET')return;
  const url=new URL(e.request.url);
  // 同源頁面：網路優先、離線退回快取；字型/圖示等外部資源：快取優先並在背景更新
  if(url.origin===location.origin){
    e.respondWith(fetch(e.request).then(r=>{const cp=r.clone();caches.open(V).then(c=>c.put(e.request,cp));return r}).catch(()=>caches.match(e.request).then(m=>m||caches.match('./index.html'))));
  }else if(/fonts\.(googleapis|gstatic)\.com|cdn\.jsdelivr\.net/.test(url.host)){
    e.respondWith(caches.match(e.request).then(m=>{const n=fetch(e.request).then(r=>{const cp=r.clone();caches.open(V).then(c=>c.put(e.request,cp));return r}).catch(()=>m);return m||n}));
  }
});
