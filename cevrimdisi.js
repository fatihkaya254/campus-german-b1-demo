"use strict";

// Bump the release name whenever the application files change.
const prefix = "campus-b1-" + new URL(self.registration.scope).pathname + "-";
const cacheName = prefix + "kasus-aktif-20261213-1";
const assets = ["./","moduller.css","kelime-kitabi.webp","kelime-resimleri.webp","verben.js","ogretmen-fiilleri.js","sinav-provalari.js","kelime-kullanimi.js","alistirma-verileri.js","tekrar.js","atolyeler.js",
  "alistirmalar.js","kelime-destesi.js","kelime-ogren.js","kelime-resimleri.js","kelime-gez.js","konu-kaynaklari.js","iletisim-ayrim.js", "mufredat.js","kasus.js","gramer-pratik-1-3.js", "gramer-pratik-4-6.js", "gramer-pratik-7-10.js", "gramer-ayrim-1-3.js", "gramer-ayrim-4-6.js", "gramer-ayrim-7-10.js", "gramer-ayrim-kapiteller.js", "gramer-konulari.js","ilerleme.js",
  "genel-sorular-1-3.js","genel-sorular-4-6.js","genel-sorular-7-10.js","genel-deneme.js","panel.js","yedek.js","cihazlar.js","moduller.js","sesler/arkadas.mp3","sesler/istasyon.mp3","sesler/randevu.mp3","sesler/praxis-befund.mp3","sesler/bahnhof-ersatzbus.mp3","sesler/nachricht-schluessel.mp3"];
const urls = new Set(assets.map(name=>new URL(name,self.registration.scope).href));
self.addEventListener("install",event=>{
  event.waitUntil((async()=>{
    const cache = await caches.open(cacheName);
    await cache.addAll([...urls].map(url=>new Request(url,{cache:"reload"})));
    await self.skipWaiting();
  })());
});
self.addEventListener("activate",event=>{
  event.waitUntil((async()=>{
    for(const name of await caches.keys()) if(name.startsWith(prefix)&&name!==cacheName) await caches.delete(name);
    await self.clients.claim();
  })());
});
self.addEventListener("fetch",event=>{
  const req=event.request;
  if(req.method!=="GET")return;
  const url=new URL(req.url);
  if(url.origin!==self.location.origin)return;
  url.search="";url.hash="";
  if(url.href===new URL("index.html",self.registration.scope).href)url.href=self.registration.scope;
  if(!urls.has(url.href))return;
  event.respondWith((async()=>{
    const cache=await caches.open(cacheName), response=await cache.match(url.href);
    if(!response)return fetch(req);
    const range=req.headers.get("Range");
    if(!range)return response;
    const match=/^bytes=(\d*)-(\d*)$/.exec(range);
    if(!match||(!match[1]&&!match[2]))return response;
    const bytes=await response.arrayBuffer();
    const start=match[1]?Number(match[1]):Math.max(0,bytes.byteLength-Number(match[2]));
    const end=match[1]&&match[2]?Math.min(Number(match[2]),bytes.byteLength-1):bytes.byteLength-1;
    if(start>end||start>=bytes.byteLength)return new Response(null,{status:416,headers:{"Content-Range":"bytes */"+bytes.byteLength}});
    return new Response(bytes.slice(start,end+1),{status:206,headers:{"Content-Type":response.headers.get("Content-Type"),"Accept-Ranges":"bytes","Content-Range":"bytes "+start+"-"+end+"/"+bytes.byteLength,"Content-Length":String(end-start+1)}});
  })());
});
