'use strict';
const rev='6cbb23857655',prefix='chirp-travel-shell-',name=prefix+rev;
const root=self.registration.scope;
const first=root+'start.html';
const paths=[first,root+'mobile.js?rev='+rev,root+'badge.svg',root+'badge.png',root+'manifest.webmanifest'];
self.addEventListener('install',e=>e.waitUntil((async()=>{
 const c=await caches.open(name);
 await Promise.all(paths.map(async url=>{
  const requestUrl=url===first?url+'?v='+rev:url;
  const res=await fetch(requestUrl,{credentials:'omit',cache:'reload',redirect:'error',referrerPolicy:'no-referrer'});
  if(!res.ok||res.url!==requestUrl)throw Error('Failed to prepare app');
  if(url===first){
   if(!(await res.clone().text()).includes('name="family-access" content="'+rev+'"'))throw Error('Page update pending');
   await c.put(root,res.clone())
  }
  await c.put(url,res)
 }));
 await self.skipWaiting()
})()));
self.addEventListener('activate',e=>e.waitUntil((async()=>{
 await self.clients.claim();
 for(const k of await caches.keys())if(k.startsWith(prefix)&&k!==name)await caches.delete(k)
})()));
self.addEventListener('fetch',e=>{
 const req=e.request;if(req.method!=='GET')return;
 const uri=new URL(req.url);uri.hash='';
 const path=uri.origin+uri.pathname;
 const page=req.mode==='navigate'&&[root,root+'index.html',first].includes(path)&&(!uri.search||uri.search==='?v='+rev);
 const target=page?(path===first?first:root):uri.href;
 if(target!==root&&!paths.includes(target))return;
 e.respondWith((async()=>{
  try{
   const cached=await Promise.race([caches.match(target,{cacheName:name,ignoreVary:true}),new Promise(r=>setTimeout(()=>r(null),1300))]);
   if(cached)return cached
  }catch{}
  return fetch(req)
 })())
})
