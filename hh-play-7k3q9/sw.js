// Hoot Hollow offline cache. Bump VERSION on every release.
const VERSION="hh-v0.39.6-dev";
const CORE=["./","./index.html","./privacy.html","./manifest.webmanifest","./icons/icon-192.png","./icons/icon-512.png",...["bg","oak1","oak2","oak3","oakp1","oakp2","nest","h_ruin","h_red","h_yellow","h_blue","h_green","h_purple","h_orange","h_pink","h_cyan","h_white","h_maroon","h_brown","h_lime","bg2","map","plot","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","d10","d11","fL","fR","fP","fG","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","c10","c11","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","a10","a11"].map(n=>"./img/v/"+n+".webp")];
self.addEventListener("install",e=>{e.waitUntil(caches.open(VERSION).then(c=>c.addAll(CORE)).then(()=>self.skipWaiting()));});
self.addEventListener("activate",e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==VERSION).map(k=>caches.delete(k)))).then(()=>self.clients.claim()));});
self.addEventListener("fetch",e=>{const r=e.request;if(r.method!=="GET")return;
  const font=/fonts\.(googleapis|gstatic)\.com/.test(r.url);
  if(font){e.respondWith(caches.open(VERSION+"-fonts").then(c=>c.match(r).then(m=>m||fetch(r).then(res=>{c.put(r,res.clone());return res;}))));return;}
  if(new URL(r.url).origin!==location.origin)return;
  e.respondWith(fetch(new Request(r.url,{cache:"no-cache",credentials:"same-origin"})).then(res=>{const cp=res.clone();caches.open(VERSION).then(c=>c.put(r,cp));return res;}).catch(()=>caches.match(r).then(m=>m||caches.match("./index.html"))));});
