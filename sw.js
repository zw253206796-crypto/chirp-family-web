'use strict';
const rev='bcfa6ee61ad5',prefix='chirp-travel-shell-',name=prefix+rev;
const root=self.registration.scope,first=root+'start.html';
const paths=['start.html','mobile.js?rev='+rev,'badge.svg','badge.png','manifest.webmanifest?rev='+rev,
 'apple.webmanifest?rev='+rev,'apple-touch-icon.png','icon-192.png','icon-512.png','icon-maskable.png'].map(p=>root+p);
self.addEventListener('install',e=>e.waitUntil((async()=>{
 const c=await caches.open(name);
 await Promise.all(paths.map(async url=>{
  const requestUrl=url===first?url+'?v='+rev:url;
  const res=await fetch(requestUrl,{credentials:'omit',cache:'reload',redirect:'error',referrerPolicy:'no-referrer'});
  if(!res.ok||res.url!==requestUrl)throw Error('Incomplete app shell');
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
 const page=req.mode==='navigate'&&[root,root+'index.html',first].includes(path);
 const future=page&&uri.searchParams.has('v')&&uri.searchParams.get('v')!==rev;
 if(!page&&!paths.includes(uri.href))return;
 const target=page?(path===first?first:root):uri.href;
 e.respondWith((async()=>{
  if(future){
   try{
    const online=await Promise.race([fetch(req),new Promise(r=>setTimeout(()=>r(null),3200))]);
    if(online?.ok)return online
   }catch{}
  }
  try{
   const cached=await Promise.race([caches.match(target,{cacheName:name,ignoreVary:true}),new Promise(r=>setTimeout(()=>r(null),1300))]);
   if(cached)return cached
  }catch{}
  return fetch(req)
 })())
})
