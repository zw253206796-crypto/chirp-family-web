'use strict';
(()=>{
 const meta={"locked":"HiisnwLvcXC6vtIZZQskcs3YwQVNGeTtQDXFmV4hV3ZWNtRCN/wczYf3gq7tZOi4knhJzMIo99fqO10tWCi/35h/mpJB4Vfg5aSd63d138SGz8jRplXGgkl90qn8oUUxjtVbfh0a2fbcAayojf2O6ttGM0+Yk/SoBwRVrQRk7gqFS1pVCZdjuX7aknolCtwCFYyXHCboXydD4SF5i3PbRjRJfpc=","rev":"1bfb83c81481","id":"56b8bd7abe8cc4","count":22},version=meta.id,find=id=>document.getElementById(id);
 const form=find('access'),credentials=find('credentials'),remember=find('remember'),peek=find('peek'),enter=find('enter'),secret=find('pass');
 const text=new TextEncoder(),decoder=new TextDecoder(),lockFlag='chirp-travel-lock';
 const name='chirp-travel-packets-'+version;
 const bytes=s=>Uint8Array.from(atob(s),c=>c.charCodeAt(0));
 function base64(v){
  const b=new Uint8Array(v);let s='';
  for(let i=0;i<b.length;i+=24576)s+=btoa(String.fromCharCode(...b.subarray(i,i+24576)));
  return s
 }
 const info=(msg,error=false)=>{const e=find('status');if(e){e.textContent=msg;e.className=error?'error':''}};
 let active=false,busy=false,locking=false,stored=true,offline=false,shown=false;
 function prompt(msg){
  credentials.hidden=false;info(msg||'',!!msg)
 }
 peek.onclick=()=>{
  const view=secret.type==='password';
  secret.type=view?'text':'password';peek.textContent=view?'隐藏':'显示';peek.setAttribute('aria-pressed',String(view))
 };
 const access=()=>location.hash.slice(1);
 const linked=()=>/^[A-Za-z0-9_-]{22}$/.test(access());
 const storeReady=(async()=>{try{return await caches.open(name)}catch{return null}})();
 const shellReady=(async()=>{
  try{
   if(!navigator.serviceWorker||!window.caches)return false;
   await navigator.serviceWorker.register('sw.js',{scope:'./',updateViaCache:'none'});
   await navigator.serviceWorker.ready;
   const c=await caches.open('chirp-travel-shell-'+meta.rev);
   return (await c.keys()).length===5
  }catch{return false}
 })();
 function deviceIO(op,record){
  return new Promise((resolve,reject)=>{
   let db,tx,finished=false;
   const end=(failed,result)=>{
    if(finished)return;
    finished=true;clearTimeout(timer);
    if(failed)try{tx?.abort()}catch{}
    db?.close();
    if(failed)reject(Error('device storage unavailable'));else resolve(result)
   };
   const timer=setTimeout(()=>end(true),2500);
   try{
    const req=indexedDB.open('chirp-travel-device-v1',1);
    req.onupgradeneeded=()=>req.result.createObjectStore('access');
    req.onerror=req.onblocked=()=>end(true);
    req.onsuccess=()=>{
     db=req.result;
     if(finished){db.close();return}
     try{
      tx=db.transaction('access',op==='read'?'readonly':'readwrite');
      const table=tx.objectStore('access');
      const action=op==='read'?table.get('device'):op==='write'?table.put(record,'device'):table.delete('device');
      tx.onabort=tx.onerror=()=>end(true);
      tx.oncomplete=()=>end(false,action.result)
     }catch{end(true)}
    }
   }catch{end(true)}
  })
 }

 const usable=rec=>rec?.edition===version&&rec.key?.extractable===false&&rec.key.algorithm?.name==='AES-GCM'&&rec.key.usages?.includes('decrypt');
 function locked(){try{return !!localStorage.getItem(lockFlag)}catch{return false}}
 async function forget(){
  try{localStorage.setItem(lockFlag,String(Date.now()))}catch{}
  try{await deviceIO('delete');return true}catch{return locked()}
 }
 async function enroll(key){
  if(!remember.checked){await forget();return false}
  try{
   await deviceIO('write',{edition:version,key});
   if(usable(await deviceIO('read'))){
    try{localStorage.removeItem(lockFlag)}catch{}
    if(!locked())return true
   }
  }catch{}
  await forget();return false
 }
 const importKey=raw=>crypto.subtle.importKey('raw',raw,{name:'AES-GCM'},false,['decrypt']);
 function decrypt(key,value,label){
  const encrypted=value instanceof Uint8Array?value:new Uint8Array(value);
  return crypto.subtle.decrypt({name:'AES-GCM',iv:encrypted.subarray(0,12),additionalData:text.encode(label)},key,encrypted.subarray(12))
 }
 async function invitation(){
  if(!linked())throw Error('link');
  const decoded=bytes(access().replaceAll('-','+').replaceAll('_','/')+'==');
  const wrap=await importKey(decoded);
  return JSON.parse(decoder.decode(await decrypt(wrap,bytes(meta.locked),'family-invite/'+version)))
 }
 async function passwordKey(pass,secretBox){
  const initial=await crypto.subtle.importKey('raw',text.encode(pass),'PBKDF2',false,['deriveKey']);
  const wrap=await crypto.subtle.deriveKey({name:'PBKDF2',hash:'SHA-256',iterations:600000,salt:bytes(secretBox.salt)},initial,{name:'AES-GCM',length:256},false,['decrypt']);
  const raw=await decrypt(wrap,bytes(secretBox.wrapped),'chirp-iphone-1/key');
  try{return await importKey(raw)}finally{new Uint8Array(raw).fill(0)}
 }
 async function getPart(key,i){
  const c=await storeReady;
  const url=new URL(version+'-'+i+'.bin',document.baseURI).href;
  const unseal=b=>decrypt(key,b,'chirp-iphone-1/'+i);
  if(c)try{
   const saved=await c.match(url);
   if(saved)return await unseal(await saved.arrayBuffer())
  }catch{await c.delete(url).catch(()=>{})}
  const res=await fetch(url,{credentials:'omit',referrerPolicy:'no-referrer',redirect:'error'});
  if(!res.ok)throw Error('connection');
  const raw=await res.arrayBuffer(),data=await unseal(raw);
  if(c)try{await c.put(url,new Response(raw,{headers:{'content-type':'application/octet-stream'}}))}catch{stored=false}
  else stored=false;
  return data
 }
 function note(){
  const el=document.querySelector('.myDevice');if(!el)return;
  const msg=(window.familyRemembered?'已记住这台设备。':'下次进入需要密码。')+(offline?'离线课程已就绪。':'当前使用本机存档。')+'锁定课程会保留进度。';
  if(msg!==el.textContent)el.textContent=msg
 }
 function install(){
  new MutationObserver(note).observe(find('panel'),{subtree:true,childList:true});
  document.addEventListener('click',async e=>{
   const b=e.target.closest?.('[data-do="familyLock"]');if(!b)return;
   e.preventDefault();e.stopImmediatePropagation();
   if(locking)return;
   locking=true;b.disabled=true;
   try{save()}catch{}
   if(await forget())location.reload();
   else{locking=false;b.disabled=false;toast('锁定未成功，请重新试一次')}
  },true)
 }
 function ready(){
  const until=performance.now()+5000;
  function afterStorage(){
   if(typeof courseStore==='undefined'||!courseStore.started||courseStore.opening){
    if(performance.now()<until)setTimeout(afterStorage,35);return
   }
   if(mode==='home'&&!find('panel').open&&data.runs[day]&&!data.done[day]&&!checkpoint(day).pending)resumeLesson(day);
   shown=true;note()
  }
  afterStorage()
 }
 async function openRoom(key,auto){
  info('正在读回课程…');
  const packet=JSON.parse(decoder.decode(await getPart(key,0)));
  if(auto&&locked())return prompt();
  window.familyRemembered=auto||await enroll(key);
  const style=document.createElement('style');style.textContent=packet.css;
  const audio=document.createElement('script');audio.id='offline-audio';audio.type='application/octet-stream';
  const parts=[];let next=1,loaded=0;
  async function take(){
   while(next<meta.count){
    const i=next++;
    parts[i]=base64(await getPart(key,i));
    info('正在准备示范音 '+(++loaded)+' / '+(meta.count-1))
   }
  }
  const results=await Promise.allSettled([take(),take(),take()]);
  if(results.some(x=>x.status==='rejected'))throw Error('media');
  if(auto&&locked())return prompt();
  for(let i=1;i<parts.length;i++)audio.append(document.createTextNode(parts[i]));
  parts.length=0;
  const src=URL.createObjectURL(new Blob([packet.js],{type:'text/javascript'}));
  const runner=document.createElement('script');runner.src=src;
  runner.onload=()=>{URL.revokeObjectURL(src);startCourse();ready()};
  runner.onerror=()=>{URL.revokeObjectURL(src);find('app').textContent='课程载入失败，请联网刷新。'};
  active=true;find('gateStyle').remove();document.head.append(style);
  document.body.innerHTML='<main id="app"></main><dialog id="panel"></dialog><div id="note" role="status"></div>';
  install();document.body.append(audio,runner);
  shellReady.then(ok=>{offline=stored&&ok;if(shown)note()});
 }
 const onFail=()=>prompt('课程未载入完整。请联网刷新，原进度会保留。');
 form.onsubmit=async e=>{
  e.preventDefault();if(busy||credentials.hidden)return;
  if(!secret.value)return info('请输入密码。',true);
  busy=true;enter.disabled=remember.disabled=true;info('正在验证…');
  try{
   let box,key;
   try{box=await invitation()}catch{return info('请使用完整的家庭链接，包含末尾的 # 和后面的字符。',true)}
   try{key=await passwordKey(secret.value,box)}catch{secret.select();return info('密码不正确，请注意大小写。',true)}
   secret.value='';await openRoom(key,false)
  }catch{onFail()}finally{busy=false;enter.disabled=remember.disabled=false}
 };
 async function boot(){
  if(!crypto.subtle)return info('请用 Safari 打开安全网址。',true);
  if(!locked()){
   const rec=await deviceIO('read').catch(()=>null);
   if(usable(rec)&&!locked()){
    try{await openRoom(rec.key,true);return}catch{onFail();return}
   }
  }
  if(!linked())return info('请使用家长提供的完整家庭链接打开课程。');
  prompt()
 }
 window.addEventListener('storage',e=>{if(e.key===lockFlag&&e.newValue&&!locking)location.reload()});
 window.addEventListener('hashchange',()=>{if(!active)location.reload()});
 window.addEventListener('pageshow',ev=>{if(ev.persisted)location.reload()});
 boot().catch(onFail)
})();
