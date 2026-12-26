"use strict";
/* Keeps the game on the device. Game files are answered from the device's own copy; load.js replaces those copies, all at once, when there is an update.
   The page itself, the loader and the file list are always asked for fresh, with the saved copy as the fallback. */
const KEEP="greatsword-2",HOME=new URL("./",location.href).href;
self.addEventListener("install",()=>self.skipWaiting());
self.addEventListener("activate",e=>e.waitUntil(self.clients.claim()));
const hex=b=>[...new Uint8Array(b)].map(x=>x.toString(16).padStart(2,"0")).join("").slice(0,16);
const bare=u=>u.split(/[?#]/)[0];
async function keep(url,r){const b=await r.clone().arrayBuffer(),h=hex(await crypto.subtle.digest("SHA-256",b));await(await caches.open(KEEP)).put(url,new Response(b,{headers:{"content-type":r.headers.get("content-type")||"","x-h":h}}))}
self.addEventListener("fetch",e=>{const r=e.request;if(r.method!=="GET"||/[?&]v=/.test(r.url)&&r.url.startsWith(HOME)/* the loader, fetching an update */||r.headers.has("range")||!/^https?:/.test(r.url))return;
  const mine=r.url.startsWith(HOME),url=mine?bare(r.url):r.url,path=url.slice(HOME.length),fresh=!mine||r.mode==="navigate"||/^(index\.html|load\.js|files\.json|manifest\.webmanifest|deck\/.*)?$/.test(path);
  e.respondWith((async()=>{const c=await caches.open(KEEP);if(!fresh){const a=await c.match(url);if(a)return a}
    try{const a=await fetch(r);if(a.status===200&&a.type!=="opaque")e.waitUntil((mine?keep(url,a.clone()):c.put(url,a.clone())).catch(()=>{}));return a}
    catch(x){const a=await c.match(url)||(r.mode==="navigate"&&!path.startsWith("deck")&&(await c.match(HOME)||await c.match(HOME+"index.html")));if(a)return a;throw x}})())});
