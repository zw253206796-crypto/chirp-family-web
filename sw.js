'use strict';
const rev='1bfb83c81481',prefix='chirp-travel-shell-',name=prefix+rev;
const root=self.registration.scope;
const paths=['./','gate.js?rev='+rev,'badge.png','badge.svg','manifest.webmanifest'].map(p=>new URL(p,root).href);
self.addEventListener('install',e=>e.waitUntil((async()=>{
 const c=await caches.open(name);
 for(const url of paths){
  const res=await fetch(url,{credentials:'omit',cache:'reload',redirect:'error',referrerPolicy:'no-referrer'});
  if(!res.ok||res.url!==url)throw Error('Failed to prepare app');
  if(url===root&&!(await res.clone().text()).includes('name="family-access" content="'+rev+'"'))throw Error('App update pending');
  await c.put(url,res)
 }
 await self.skipWaiting()
})()));
self.addEventListener('activate',e=>e.waitUntil((async()=>{
 await self.clients.claim();
 for(const k of await caches.keys())if(k.startsWith(prefix)&&k!==name)await caches.delete(k)
})()));
self.addEventListener('fetch',e=>{
 const req=e.request;if(req.method!=='GET')return;
 const uri=new URL(req.url);uri.hash='';
 const page=req.mode==='navigate'&&[root,root+'index.html'].includes(uri.origin+uri.pathname);
 const target=page?root:uri.href;
 if(!paths.includes(target))return;
 e.respondWith((async()=>{
  const cached=await caches.match(target,{cacheName:name,ignoreVary:true});
  if(cached)return cached;
  return fetch(req)
 })())
})
