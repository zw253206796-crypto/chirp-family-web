'use strict';
const rev='e4845f3d490a',prefix='chirp-travel-shell-',name=prefix+rev;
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
 const keys=await caches.keys();
 await self.clients.claim();
 for(const k of keys)if(k.startsWith(prefix)&&k!==name)await caches.delete(k);
 // Move only an unused legacy launcher off the cached link form. Never reload
 // a learner's active session, discard media, or touch another app's windows.
 const old='bcfa6ee61ad5';
 if(!keys.includes(prefix+old))return;
 try{
  for(const k of keys)if(k.startsWith('chirp-travel-packets-')&&(await (await caches.open(k)).keys()).length)return;
  const legacy=new Set([root,first,first+'?home=1',first+'?v='+old]);
  for(const page of await self.clients.matchAll({type:'window'})){
   if(legacy.has(page.url)&&typeof page.navigate==='function'){
    // Navigation can only finish once activation has completed.
    page.navigate(first+'?v='+rev).catch(()=>{})
   }
  }
 }catch{ /* A closed window will use the new cached page on its next launch. */ }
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
