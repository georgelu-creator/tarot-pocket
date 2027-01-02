'use strict';
// Point TP_URL at an isolated local build. Deliberately stall only map card art.
// The first real lesson must remain usable even before these responses complete.
const assert=require('node:assert/strict'),pw=require('playwright');
const url=process.env.TP_URL;
assert(/^http:\/\/127\.0\.0\.1:\d+\/$/.test(url));
async function check(engine){
 const browser=await pw[engine].launch(engine==='chromium'?{chromiumSandbox:true}:{});
 try{
  const ctx=await browser.newContext({hasTouch:true,isMobile:true,viewport:{width:390,height:844},serviceWorkers:'block'});
  const p=await ctx.newPage(),errors=[],requests=[];
  p.setDefaultTimeout(20000);
  p.on('pageerror',e=>errors.push(e.message));
  let held=false,release;
  const unblock=new Promise(resolve=>{release=resolve});
  await p.route('**/*',async r=>{
   const q=r.request();
   if(!q.url().startsWith(url))return r.abort();
   if(held&&q.url().includes('/assets/cards/')){
    requests.push(q);
    await unblock;
   }
   await r.continue();
  });
  await p.goto(url);
  await p.locator('.portal.sand').first().tap();
  const folders=p.locator('main [data-path-topic]');
  await folders.first().waitFor();
  assert.equal(await folders.count(),17);
  const first=folders.first(),summary=first.locator('summary').first();
  await summary.tap();
  const art=first.locator('.path-node img').first();
  await art.scrollIntoViewIfNeeded();
  await p.waitForFunction(img=>img.complete&&img.naturalWidth>0&&!img.src.endsWith('card-back.svg'),await art.elementHandle());
  await summary.tap();
  held=true;
  const search=p.getByRole('searchbox',{name:'搜索牌名或主题'});
  await search.fill('宝剑');
  const results=p.locator('main [data-path-topic][open]:visible');
  await results.first().locator('.path-node img').first().waitFor();
  assert(await results.count()>1);
  await search.fill('');
  await p.locator('main [data-path-topic][open]').first().waitFor({state:'detached'});
  for(const folder of await folders.all()){
   await folder.locator('summary').first().tap();
   await folder.locator('.path-node img').first().waitFor();
  }
  assert.equal(await p.locator('.path-node[data-study=route] img').count(),78);
  await folders.last().locator('.path-node img').first().scrollIntoViewIfNeeded();
  await p.waitForTimeout(950);
  console.log(engine,'stalled map downloads',requests.length);
  try{
   assert(requests.length>0&&requests.length<=2,'course map must leave slots for lesson media');
   // A real lesson uses a native image. Any preview fetch that slips
   // through after navigating away belongs to the abandoned map.
   const late=[];
   p.on('request',r=>{if(r.url().includes('/assets/cards/')&&r.resourceType()==='fetch')late.push(r.url())});
   held=false;
   await p.getByRole('button',{name:'开始今天课程',exact:true}).tap();
   await p.locator('main .ca-hunt[data-picture=ready]').waitFor();
   const third=p.locator('main [data-ca=pin]').nth(2);
   await third.tap();
   assert.equal(await third.getAttribute('aria-pressed'),'true');
   await p.waitForTimeout(650);
   assert.deepEqual(late,[]);
  }finally{release()}
  await p.waitForTimeout(650);
  assert.deepEqual(errors,[]);
  console.log(engine,'PASS first lesson while preview requests stalled');
 }finally{await browser.close()}
}
(async()=>{for(const name of ['webkit','chromium'])await check(name)})().catch(e=>{console.error(e);process.exitCode=1});
