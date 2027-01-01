// Tiene una copia di tutta l'app: dopo la prima apertura funziona senza rete. L'elenco lo scrive tools/web.mjs, con l'impronta di ogni file:
// a ogni aggiornamento si scaricano solo i file cambiati, e la versione nuova entra alla riapertura.
const V='__VERSIONE__',F=__ELENCO__,C='r64',B=self.registration.scope,chiave=p=>B+p+'?h='+F[p];
self.addEventListener('install',e=>e.waitUntil((async()=>{const c=await caches.open(C),gia=new Set((await c.keys()).map(r=>r.url)),P=Object.keys(F).filter(p=>!gia.has(chiave(p)));
  await Promise.all(Array.from({length:6},async()=>{let p;while((p=P.pop())!=null){const r=await fetch(chiave(p),{cache:'no-store'});if(!r.ok||r.redirected)throw Error(p);await c.put(chiave(p),r)}}))})()));
self.addEventListener('activate',e=>e.waitUntil((async()=>{const c=await caches.open(C),buoni=new Set(Object.keys(F).map(chiave));for(const r of await c.keys())if(!buoni.has(r.url))await c.delete(r);await self.clients.claim()})()));
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET'||!r.url.startsWith(B))return;let p=decodeURIComponent(new URL(r.url).pathname.slice(new URL(B).pathname.length));if(p==='index.html')p='';if(!(p in F))return;
  e.respondWith(caches.open(C).then(c=>c.match(chiave(p))).then(x=>x||fetch(r)))});
