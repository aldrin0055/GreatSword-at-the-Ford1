"use strict";
/* Offline play: always ask for the newest file first, keep a copy, and use the copy when there is no connection.
   Files are kept as they are first used, so a place or fighter works offline once it has been seen online. */
const KEEP="greatsword-1";
self.addEventListener("install",e=>e.waitUntil(caches.open(KEEP).then(c=>c.addAll(["./","style.css","manifest.webmanifest"])).then(()=>self.skipWaiting())));
self.addEventListener("activate",e=>e.waitUntil(caches.keys().then(L=>Promise.all(L.filter(k=>k.startsWith("greatsword-")&&k!==KEEP).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
self.addEventListener("fetch",e=>{const r=e.request;if(r.method!=="GET"||r.headers.has("range")||!/^https?:/.test(r.url))return;
  e.respondWith(fetch(r).then(a=>{if(a.status===200){const c=a.clone();e.waitUntil(caches.open(KEEP).then(k=>k.put(r,c)).catch(()=>{}))}return a}).catch(async x=>{const a=await caches.match(r,{ignoreSearch:true})||(r.mode==="navigate"&&await caches.match("./"));if(a)return a;throw x}))});
