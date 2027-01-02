'use strict';
// Add --interrupt-return to also force a reload mid-navigation.
// Serve dist over loopback. Walk from the public entrance in a fresh context.
const pw=require('playwright'),assert=require('node:assert/strict');
const url=process.env.TP_URL;
assert.match(url,/^http:\/\/127\.0\.0\.1:\d+\/$/);
async function walk(engine,width,height,reducedMotion){
 const browser=await pw[engine].launch(engine==='chromium'?{chromiumSandbox:true}:{});
 try{
  const p=await browser.newPage({isMobile:width<700,hasTouch:true,viewport:{width,height},serviceWorkers:'block',reducedMotion});
  const faults=[];
  p.on('pageerror',e=>faults.push(e.message));
  p.setDefaultTimeout(6500);
  const shot=async name=>{
   assert(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1),'horizontal overflow '+name);
   if(process.env.TP_HOME_SHOTS)await p.screenshot({path:process.env.TP_HOME_SHOTS+'/'+engine+'-'+width+'-'+name+'.png'});
  };
  const tap=async el=>{await el.scrollIntoViewIfNeeded();await el.tap()};
  const btn=name=>p.getByRole('button',{name,exact:true});
  const main=()=>p.locator('main').innerText();
  const state=()=>p.evaluate(()=>localStorage.getItem('tp-web-study-v2'));
  const home=async()=>{await tap(btn('学牌首页'));await p.getByText('进度与复习',{exact:true}).first().waitFor();
   await btn('继续今天课程').waitFor();
   assert.equal(new URL(p.url()).hash,'#study');
   assert.equal(await p.getByRole('searchbox').count(),1);
   assert.equal(await btn('学牌首页').count(),0)};
  const find=async()=>p.getByRole('searchbox').scrollIntoViewIfNeeded();
  let resume;
  const wait=new Promise(resolve=>{resume=resolve});
  let fail=width===430;
  await p.route('**/assets/cards/c05.webp',async route=>{
   await wait;
   if(fail)return route.abort();
   await route.continue();
  });
  await p.goto(url);
  const edition=await p.evaluate(()=>new URL(document.querySelector('script[src*="app.js?edition="]').src).searchParams.get('edition'));
  assert.match(edition,/^[a-f0-9]{14}$/);
  await p.waitForTimeout(340);
  await shot('landing');
  await tap(btn('离线与来源'));
  const about=await p.getByRole('dialog').innerText();
  const versionVisible=about.includes(edition)&&/主屏幕/.test(about);
  await p.getByRole('dialog').evaluate(d=>Promise.all(d.getAnimations().map(a=>a.finished)));
  await p.waitForTimeout(240);
  assert.equal(await p.getByRole('dialog').evaluate(d=>getComputedStyle(d).opacity),'1');
  await shot('about');
  await p.keyboard.press('Escape');
  await p.getByRole('dialog').waitFor({state:'hidden'});
  await tap(btn('学牌'));
  await btn('开始今天课程').waitFor();
  await shot('course');
  const first=await main();
  const problems=[];
  if(!versionVisible)problems.push('cannot identify running edition or storage environment');
  if(/单牌精练|自由选牌|查漏补缺/.test(first))problems.push('competing exercise catalogues');
  if(!first.includes('课程地图')||!first.includes('17 个主题')||/按主题|按牌找|第一次独立解阵|练习与资料/.test(first))problems.push('more than one course');
  const hidden=await p.locator('main').textContent();
  assert.doesNotMatch(hidden,/单牌精练|自由选牌|查漏补缺|我的专项练习|第一次独立解阵|初学指南/);
  const heading=await p.getByRole('heading',{name:'课程地图'}).boundingBox();
  const field=await p.getByRole('searchbox').boundingBox();
  assert(heading.y+heading.height<=field.y,'search obscures map heading');
  assert.deepEqual(problems,[]);
  assert.equal(await btn('开始今天课程').count(),1);
  const empty=await state();
  await find();
  await shot('find');
  const search=p.getByRole('searchbox');
  assert(await search.evaluate(e=>{
   const b=e.getBoundingClientRect();
   return b.top>0&&b.bottom<innerHeight&&document.elementFromPoint(b.x+10,b.bottom-5)===e&&document.activeElement!==e;
  }),'map must expose the search field without opening the keyboard');
  const groups=await p.locator('details.route-list>summary').allInnerTexts();
  assert.equal(groups.length,17);
  assert.match(groups[0],/从看见到读懂/);
  assert.equal(groups.reduce((sum,line)=>sum+Number(line.match(/\/\s*(\d+) 张/)[1]),0),78);
  assert(!groups.some(t=>/序章|快捷入口|章末测试/.test(t)));
  await search.fill('不存在的牌');
  assert.equal(await p.locator('details.route-list:visible').count(),0);
  await search.fill('');
  assert.equal(await p.locator('details.route-list:visible').count(),17);
  assert.equal(await state(),empty,'browsing must not start a lesson');
  await tap(btn('开始今天课程'));
  const third=p.locator('.ca-tile[data-value="2"]');
  await third.waitFor({state:'attached'});
  assert.equal(await third.isVisible(),false,'offered a clue before its picture');
  assert.equal(await p.locator('.ca-hunt').getAttribute('aria-busy'),'true');
  // The first save can still be queued behind Web Locks when the question paints.
  if(await state()===null)console.log('First save pending',engine,width);
  await p.waitForFunction(()=>localStorage.getItem('tp-web-study-v2')!==null);
  const initial=await state();
  const before=JSON.parse(JSON.parse(initial)[0]).activity;
  assert.equal(before.id,'c05');
  assert.equal(before.page,0);
  assert.equal(await third.getAttribute('aria-pressed'),'false');
  try{
   // A locator would wait for the network. Tap the reserved space while
   // the actual picture request is held, then check the original ledger.
   const point=await third.evaluate(el=>{
    el.scrollIntoView({block:'center',behavior:'instant'});
    const r=el.getBoundingClientRect();
    return [r.x+r.width/2,r.y+r.height/2];
   });
   assert(point[0]>0&&point[0]<width&&point[1]>0&&point[1]<height);
   await p.touchscreen.tap(...point);
   await shot('waiting');
   assert.equal((await state())===initial,true,'loading image must not accept a guessed detail');
   assert.equal(await third.getAttribute('aria-pressed'),'false','loading clue accepted a tap');
  }finally{resume()}
  if(fail){
   const retry=p.locator('.ca-hunt[data-picture=retry]');
   await retry.waitFor();
   assert.equal(await third.isVisible(),false,'failed card left guesses available');
   await shot('retry');
   fail=false;
   let finishRetry;
   const slowRetry=new Promise(resolve=>{finishRetry=resolve});
   const pause=async route=>{await slowRetry;await route.fallback()};
   await p.route('**/assets/cards/c05.webp',pause);
   try{
    await tap(retry);
    assert.equal(await p.locator('.ca-hunt').getAttribute('aria-busy'),'true');
    assert.equal(await third.isVisible(),false,'retry still waiting on the picture');
   }finally{finishRetry();await p.unroute('**/assets/cards/c05.webp',pause)}
   assert.equal((await state())===initial,true,'retry recorded a wrong answer');
  }
  await p.locator('main .ca-hunt img').evaluate(img=>img.decode());
  await p.locator('.ca-hunt[data-picture=ready]').waitFor();
  await p.getByRole('button',{name:'细节 3',exact:true}).waitFor();
  assert.equal(await third.getAttribute('aria-pressed'),'false');
  assert.equal(await p.locator('.ca-hunt').getAttribute('aria-busy'),null);
  // On a slow, uncached origin the second tap used to disappear while
  // the same card was being downloaded again. Don't wait between taps.
  const face=await p.locator('.ca-hunt img').elementHandle();
  let release;
  const stalled=new Promise(resolve=>{release=resolve});
  const delay=async route=>{await stalled;await route.fallback()};
  await p.route('**/assets/cards/c05.webp',delay);
  try{
   await tap(btn('细节 2'));
   assert.equal(await btn('细节 2').getAttribute('aria-pressed'),'true');
   await tap(btn('细节 3'));
   assert.equal(await btn('细节 3').getAttribute('aria-pressed'),'true','lost a fast second tap');
   assert.equal(await btn('细节 2').getAttribute('aria-pressed'),'false');
   assert(await face.evaluate(img=>img.isConnected&&img.complete&&img.naturalWidth>0),'discarded a loaded picture');
  }finally{
   release();
   await p.unroute('**/assets/cards/c05.webp',delay);
  }
  await tap(btn('细节 3'));
  assert.equal(await btn('细节 3').getAttribute('aria-pressed'),'true');
  await shot('clue');
  const clue=await main();
  assert.match(clue,/圣杯五.*找细节/);
  // A refresh in the middle of the hand-off must instead reopen the exact lesson.
  // The identical progress tab on *both* screens cannot identify a completed navigation.
  if(process.argv.includes('--interrupt-return')){
   const mask='**/learning-depth.js*';
   let arrived,releaseHeld;
   const hit=new Promise(r=>arrived=r), held=new Promise(r=>releaseHeld=r);
   const stall=async route=>{arrived();await held;await route.abort()};
   assert(!await p.evaluate(()=>!!window.TAROT_LEARNING_DEPTH));
   await p.route(mask,stall);
   try{
    await tap(btn('学牌首页'));
    await p.getByText('进度与复习',{exact:true}).first().waitFor();
    let timer;
    try{await Promise.race([hit,new Promise((_,reject)=>timer=setTimeout(()=>reject(Error('no delayed request')),6500))])}
    finally{clearTimeout(timer)}
    assert.equal(new URL(p.url()).hash,'#study/campus');
    assert.equal(await btn('继续今天课程').count(),0);
    await p.reload();
    await btn('细节 3').waitFor();
    assert.equal(await main(),clue,'interrupted return lost image feedback');
    assert.equal(await btn('细节 3').getAttribute('aria-pressed'),'true');
    console.log('PASS interrupted return',edition,engine,width);
   }finally{releaseHeld();await p.unroute(mask,stall)}
  }
  await home();
  await shot('resume');
  await p.reload();
  await tap(btn('继续今天课程'));
  await btn('细节 3').waitFor();
  assert.equal(await main(),clue,'lost image feedback');
  await tap(btn('读核心词'));
  await p.getByText(/合上讲解/).first().waitFor();
  const lesson=await main();
  await home();
  const saved=await state();
  await find();
  await p.getByRole('searchbox').fill('圣杯五');
  const card=p.getByRole('button',{name:/圣杯五.*继续/}).first();
  await tap(card);
  await p.getByText(/合上讲解/).first().waitFor();
  assert.equal(await main(),lesson,'index opened a parallel lesson');
  await home();
  await find();
  await p.getByRole('searchbox').fill('月亮');
  await tap(p.getByRole('button',{name:/月亮/}).first());
  await btn('细节 3').waitFor();
  assert.match(await main(),/月亮.*找细节/);
  await home();
  await shot('switched');
  await tap(p.locator('summary').filter({hasText:'从看见到读懂'}).first());
  await tap(p.getByRole('button',{name:/圣杯五.*继续/}).first());
  await p.getByText(/合上讲解/).first().waitFor();
  assert.equal(await main(),lesson,'parked card lost its lesson');
  await home();
  await tap(p.locator('summary').filter({hasText:'从看见到读懂'}).first());
  await tap(p.locator('summary').filter({hasText:'本课试读'}).first());
  await tap(p.getByRole('button',{name:/这套牌是从哪里来的/}).first());
  await p.getByText(/史料参考/).first().waitFor();
  await shot('guided');
  await tap(btn('进度与复习'));
  await tap(p.locator('summary').filter({hasText:'每日新牌与导学'}));
  await shot('plan');
  assert.match(await main(),/入学诊断/);
  await tap(p.getByRole('button',{name:/入学诊断/}).first());
  await p.getByText('入学诊断 · 1 / 6').first().waitFor();
  assert(saved);assert.deepEqual(faults,[]);
  console.log('PASS',edition,engine,width,reducedMotion,'version, one map, resume, parked lesson, tools');
 }finally{await browser.close()}
}
(async()=>{
 for(const engine of ['webkit','chromium'])
  for(const [w,h,m] of [[390,844,'no-preference'],[320,568,'reduce'],[430,932,'no-preference'],[1200,850,'reduce']])
   await walk(engine,w,h,m);
})().catch(e=>{console.error(e);process.exitCode=1});
