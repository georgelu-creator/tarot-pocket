const fs=require('node:fs'),path=require('node:path'),crypto=require('node:crypto');
const dist=path.join(__dirname,'dist');
const files=fs.readdirSync(dist,{recursive:true}).map(f=>f.replaceAll('\\','/')).filter(f=>fs.statSync(path.join(dist,f)).isFile()&&f!=='sw.js'&& !f.startsWith('.')).sort();
// During an upgrade a previously installed worker can still own the open tab.
// The edition link and all scripts/styles must bypass that edition's cached files.
const index=path.join(dist,'index.html');
const clean=fs.readFileSync(index,'utf8').replace(/\?edition=[a-f0-9]{14}(?=")/g,'');
const digest=crypto.createHash('sha256');
for(const file of files)digest.update(file).update(file==='index.html'?clean:fs.readFileSync(path.join(dist,file)));
// The installer and its cache share a version. Do not write over the active worker.
digest.update(fs.readFileSync(__filename));
const edition=digest.digest('hex').slice(0,14),name='tp-web-offline-'+edition;
fs.writeFileSync(index,clean.replace(/((?:src|href)="[a-z-]+\.(?:js|css))"/g,'$1?edition='+edition+'"'));
// Hash the final index, including its edition-specific script and style URLs.
const hashes=Object.fromEntries(files.map(f=>[f,crypto.createHash('sha256').update(fs.readFileSync(path.join(dist,f))).digest('hex')]));
fs.writeFileSync(path.join(dist,'sw.js'),`'use strict';
const prefix=new URL(self.registration.scope).pathname==='/alpha-1216/'?'tp-moonroom-':'tp-web-offline-';
const version=prefix+${JSON.stringify(edition)},files=${JSON.stringify(files)};
const hashes=${JSON.stringify(hashes)};
const urls=new Map(files.map(p=>[new URL(p,self.registration.scope).href,p]));
async function intact(file,res,expected=hashes[file]){
 if(!res||res.status!==200||res.redirected||(file!=='index.html'&&/text\\/html/i.test(res.headers.get('content-type')||'')))return false;
 const bytes=await res.arrayBuffer();
 const hash=await crypto.subtle.digest('SHA-256',bytes);
 return Array.from(new Uint8Array(hash),n=>n.toString(16).padStart(2,'0')).join('')===expected;
}
async function download(cache,file,owner){
 owner?.check();
 const url=new URL(file,self.registration.scope);
 const start=performance.now();
 const res=await fetch(url,{cache:'reload',redirect:'error',priority:'low',signal:owner?.signal});
 if(!await intact(file,res.clone()))throw Error('缺少离线资源或版本不符 '+file);
 const elapsed=performance.now()-start;
 owner?.check();
 await cache.put(url,res);
 return elapsed;
}
async function installEdition(cache,retry,owner){
 const started=performance.now();
 // While the old tab is open, avoid downloading unchanged support scripts
 // a second time alongside the new page. Always fetch the entry points.
 // Never write to the active cache, or accept a URL alias or different MIME.
 const prior=self.registration.active&&(await caches.keys()).reverse().find(k=>
  k!==version&&k.startsWith(prefix)&&/^[a-f0-9]{14}$/.test(k.slice(prefix.length)));
 const image=file=>file.startsWith('assets/cards/');
 const install=async f=>{
  owner?.check();
  const url=new URL(f,self.registration.scope);
  // Reuse only verified entries from an interrupted installation.
  if(retry&&await intact(f,await cache.match(url)))return;
  const script=f.endsWith('.js')&&!['academy.js','app.js','study.js'].includes(f);
  const media=f.endsWith('.css')?'text/css':f==='assets/manifest.json'?'application/json':
   /^assets\\/icon-(192|512)\\.png$/.test(f)?'image/png':null;
  if(prior&&(image(f)||script||media)){
   const source=await caches.match(url,{cacheName:prior});
   const type=source?.headers.get('content-type')?.split(';')[0].trim().toLowerCase();
   const compatible=script?['text/javascript','application/javascript'].includes(type):type===(media||'image/webp');
   if(compatible&&source.url===url.href&&source.type==='basic'&&!source.headers.has('content-disposition')&&
     await intact(f,source.clone())){
    owner?.check();
    await cache.put(url,source);
    return;
   }
  }
  return download(cache,f,owner);
 };
 // Leave room for a gesture, a new lesson or a full reading on a cold visit.
 const scripts=files.filter(f=>!image(f));
 for(let i=0;i<scripts.length;i+=3){
  const results=await Promise.allSettled(scripts.slice(i,i+3).map(install));
  const failure=results.find(r=>r.status==='rejected');
  if(failure)throw failure.reason;
 }
 // On a slow first installation, leave gaps between large transfers so a
 // foreground visit can use the link. Never pace upgrades, retries or repairs.
 const art=files.filter(image);
 let allowance=retry||self.registration.active?0:18000;
 let gaps=0;
 for(const file of art){
  const elapsed=await install(file);
  if(allowance>0&&elapsed>=700&&file!==art[art.length-1]){
   const now=performance.now();
   // Give the first foreground visit a longer turn on a congested link.
   // Spread the remaining budget over the next transfers without adding time.
   const cap=gaps<2?3400:gaps<9?Math.min(2000,allowance/(9-gaps)):2000;
   const pause=Math.min(elapsed,cap,allowance,started+90000-now);
   gaps++;
   if(pause>0){
    await new Promise(resolve=>setTimeout(resolve,pause));
    allowance-=Math.max(pause,performance.now()-now);
   }
  }
 }
 owner?.check();
 const stored=new Set((await cache.keys()).map(r=>r.url));
 for(const url of urls.keys())if(!stored.has(url))throw Error('离线安装缺少文件 '+urls.get(url));
}
self.addEventListener('install',e=>e.waitUntil((async()=>{
 // An expired install may still be reading the body of its last image.
 // Cancel only this install. Offline repair and active reads have no owner.
 const worker=self.registration.installing;
 const controller=typeof AbortController==='function'?new AbortController():null;
 let expired=false;
 function inspectOwner(){
  if(worker&&(worker.state==='redundant'||self.registration.installing!==worker)){
   expired=true;
   controller?.abort();
  }
 }
 const owner={signal:controller?.signal,check(){
  inspectOwner();
  if(expired)throw Error('旧安装任务已停止');
 }};
 worker?.addEventListener?.('statechange',inspectOwner);
 // Opening a successor can be observed before statechange is delivered.
 // A message alone never revokes a live worker's ownership.
 let channel;
 let retry;
 try{
  if(typeof BroadcastChannel==='function'){
   channel=new BroadcastChannel(self.registration.scope+version);
   channel.onmessage=inspectOwner;
   channel.postMessage('install');
  }
  retry=await caches.has(version);
  const cache=await caches.open(version);
  await installEdition(cache,retry,owner);
  // Never put an incomplete pack in charge. Waiting for every previous
  // window to close can leave a pinned home-screen app stuck for weeks.
  owner.check();
  if(self.registration.active)await self.skipWaiting();
 }catch(error){
  inspectOwner();
  // Never discard a successor's checkpoint. Real download/integrity
  // failures of a first install still discard only that incomplete cache.
  if(retry===false&&!expired)await caches.delete(version);
  throw error;
 }finally{
  worker?.removeEventListener?.('statechange',inspectOwner);
  channel?.close();
 }
})()));
self.addEventListener('activate',e=>e.waitUntil((async()=>{
 // A running lesson or reading may still lazy-load its own edition.
 // Keep those resources until we know that no old client can use them.
 const clients=await self.clients.matchAll({type:'window',includeUncontrolled:true});
 if(!clients.some(c=>c.url.startsWith(self.registration.scope))){
  for(const key of await caches.keys())if(key.startsWith(prefix)&&key!==version)await caches.delete(key);
 }
 await self.clients.claim();
})()));
// Only inspect on request. A repair never writes another edition into this one.
async function inspect(cache){
 const bad=[];
 for(const [url,file] of urls){
  if(!await intact(file,await cache.match(url)))bad.push(file);
 }
 return bad;
}
self.addEventListener('message',e=>{
 const port=e.ports[0],data=e.data;
 if(!e.source?.url?.startsWith(self.registration.scope))return;
 if(data?.type==='page-ready'&&prefix+data.edition===version){
  // Only a page on this build may retire the previous pack. If a second
  // tab still owns its UI, leave its resources pinned until the next visit.
  e.waitUntil((async()=>{
   const tabs=await self.clients.matchAll({type:'window',includeUncontrolled:true});
   if(tabs.length!==1||tabs[0].id!==e.source.id||self.registration.installing||self.registration.waiting)return;
   for(const key of await caches.keys()){
    if(self.registration.installing||self.registration.waiting)return;
    if(key!==version&&key.startsWith(prefix)&&/^[a-f0-9]{14}$/.test(key.slice(prefix.length)))await caches.delete(key);
   }
  })());
  return;
 }
 if(!port)return;
 if(data?.type==='edition'){port.postMessage({state:prefix+data.edition===version?'current':'changed'});return}
 if(data?.type!=='check-offline')return;
 if(prefix+data.edition!==version){port.postMessage({state:'changed'});return}
 e.waitUntil((async()=>{
  const cache=await caches.open(version);
  let bad=await inspect(cache);
  if(data.repair===true&&bad.length){
   for(const f of bad){
    try{await download(cache,f)}catch{ /* Report unresolved items from actual cache contents below. */ }
   }
   bad=await inspect(cache);
  }
  port.postMessage({state:'checked',remaining:bad.length});
 })().catch(()=>port.postMessage({state:'unavailable'})));
});
// A cache can disappear under storage pressure. Only accept a network
// script for a different edition when the server manifest proves both
// that exact edition and the response digest. Never execute worker text.
let remote;
async function verifiedFallback(request,pin,file){
 const missing=()=>new Response('本页版本资源不足，已保存的记录仍在。请联网重新打开。',{
  status:503,headers:{'Cache-Control':'no-store','X-Content-Type-Options':'nosniff'}
 });
 try{
  if(!remote)remote=(async()=>{
   const res=await fetch(new URL('sw.js',self.registration.scope),{cache:'no-store',redirect:'error'});
   if(!res.ok)throw Error('版本未确认');
   const body=await res.text(),edition=body.match(/version=prefix\\+"([a-f0-9]{14})"/)?.[1];
   const line=body.split('const hashes=')[1]?.split(';')[0];
   return {edition,digests:JSON.parse(line)};
  })();
  const {edition,digests}=await remote;
  if(edition!==pin||!digests[file]){remote=null;return missing()}
  const result=await fetch(request,{cache:'no-store',redirect:'error'});
  if(await intact(file,result.clone(),digests[file]))return result;
 }catch{/* Missing bytes must not downgrade to the current build. */}
 remote=null;
 return missing();
}
self.addEventListener('fetch',e=>{
 if(e.request.method!=='GET')return;
 const requestUrl=new URL(e.request.url);
 requestUrl.hash='';
 if(requestUrl.search==='?edition=${edition}')requestUrl.search='';
 if(e.request.mode==='navigate'&&requestUrl.pathname===new URL(self.registration.scope).pathname&&['?source=homescreen','?lang=zh'].includes(requestUrl.search))requestUrl.search='';
 if(requestUrl.href===self.registration.scope)requestUrl.pathname+='index.html';
 // A superseded tab must never run a mixture of two script sets. New
 // navigations always use the active version, even with a stale bookmark.
 const pin=requestUrl.search.match(/^\\?edition=([a-f0-9]{14})$/);
 if(pin&&requestUrl.href.startsWith(self.registration.scope)){
  requestUrl.search='';
  if(e.request.mode==='navigate'){
   if(requestUrl.href===self.registration.scope)requestUrl.pathname+='index.html';
   if(urls.get(requestUrl.href)!=='index.html')return;
   // A link to a newer edition can reach the network during installation.
   e.respondWith(fetch(e.request,{cache:'no-store'}).catch(()=>caches.match(requestUrl,{cacheName:version})));
   return;
  }
  if(!urls.has(requestUrl.href))return;
  e.respondWith((async()=>{
   const saved=await caches.match(requestUrl,{cacheName:prefix+pin[1]});
   if(saved?.status===200&&saved.type==='basic'&&saved.url===requestUrl.href&&!saved.redirected)return saved;
   // The page may be newer than this worker, but never substitute a
   // different edition's script for a known previous tab.
   return verifiedFallback(e.request,pin[1],urls.get(requestUrl.href));
  })());
  return;
 }
 const url=requestUrl.href;
 if(!urls.has(url))return;
 e.respondWith((async()=>{
  const cache=await caches.open(version),hit=await cache.match(url),file=urls.get(url);
  // A damaged executable can disable the very screen that offers repair.
  if(hit&&(!(file.endsWith('.js')||file==='index.html')||await intact(file,hit.clone())))return hit;
  await download(cache,file);
  const repaired=await cache.match(url);
  if(!repaired)throw Error('离线资源未保存');
  return repaired;
 })().catch(()=>new Response('无法取得本版资源，请联网刷新后重试。',{
  status:503,headers:{'Content-Type':'text/plain; charset=utf-8','Cache-Control':'no-store','X-Content-Type-Options':'nosniff'}
 })));
});`);
console.log(name,files.length);
