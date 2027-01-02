// Run after build.cjs with Playwright and its Chromium and WebKit browsers.
// Fresh contexts only. The local server can read just the public build files.
'use strict';
const fs=require('node:fs'),path=require('node:path'),http=require('node:http');
const pw=require('playwright'),assert=require('node:assert/strict');
const dist=path.join(__dirname,'dist');
const worker=fs.readFileSync(path.join(dist,'sw.js'),'utf8');
const files=new Set(JSON.parse(worker.match(/files=(\[.*\]);/)[1]));
const mime={'.html':'text/html; charset=utf-8','.css':'text/css','.js':'text/javascript',
 '.json':'application/json','.webmanifest':'application/manifest+json','.webp':'image/webp',
 '.svg':'image/svg+xml','.png':'image/png'};
let base;
const server=http.createServer((req,res)=>{
 const key=new URL(req.url,base).pathname.slice(1)||'index.html';
 if(req.method!=='GET'||!files.has(key)||key.includes('..')||!/^[-a-z0-9_./]+$/i.test(key)){
  res.writeHead(404).end();return;
 }
 res.setHeader('Content-Type',mime[path.extname(key)]||'application/octet-stream');
 fs.createReadStream(path.join(dist,key)).on('error',()=>res.destroy()).pipe(res);
});
async function journey(engine,w,h){
 const b=await pw[engine].launch();
 const touch=w<801;
 const c=await b.newContext({isMobile:touch,hasTouch:touch,viewport:{width:w,height:h},locale:'zh-CN',timezoneId:'Asia/Shanghai',serviceWorkers:'block',reducedMotion:'reduce'});
 const p=await c.newPage(),errors=[];
 p.setDefaultTimeout(20000);p.on('pageerror',e=>errors.push(e.name));
 const one=selector=>p.locator(selector).first(),wait=selector=>one(selector).waitFor(),state=()=>p.evaluate(()=>JSON.parse(localStorage.getItem(DrawState.key)));
 let step=0;
 const snap=async label=>{
  const image=p.locator('.ca-art img:visible').first();
  if(await image.count())await image.evaluate(n=>n.decode());
  await p.evaluate(()=>new Promise(ok=>requestAnimationFrame(()=>requestAnimationFrame(ok))));
  const data=await p.evaluate(()=>{
   const bounds=n=>{const r=n.getBoundingClientRect(),cx=r.x+r.width/2,cy=r.y+r.height/2;return {text:n.innerText.trim(),hit:n.contains(document.elementFromPoint(cx,cy)),box:[r.x,r.y,r.width,r.height]}};
   return {hash:location.hash,tabs:[...document.querySelectorAll('#tabs button')].map(bounds),records:[...document.querySelectorAll('#mast .recordbutton')].map(bounds),heading:document.querySelector('main h1')?.textContent,overflow:document.documentElement.scrollWidth-innerWidth}
  });
  step++;
  assert(data.overflow<=1,'horizontal overflow at '+label);
  assert.deepEqual(errors,[]);
  return {...data,label};
 };
 const tap=async (s,label,ready)=>{
  const n=one(s);
  await n.waitFor();
  await n.evaluate(el=>{const r=el.getBoundingClientRect();if(!el.contains(document.elementFromPoint(r.x+r.width/2,r.y+r.height/2)))el.scrollIntoView({block:'center',behavior:'instant'})});
  await n[touch?'tap':'click']();
  if(ready)await wait(ready);
  return snap(label)
 };
 const act=(key,label,ready)=>tap('[data-do="'+key+'"]',label,ready);
 const nav=(key,ready)=>tap('#tabs [data-do="go:'+key+'"]','nav-'+key,ready);
 const tabs=row=>{
  assert.deepEqual(row.tabs.map(x=>x.text),['首页','抽牌','学牌','牌库']);
  assert(row.tabs.every(x=>x.hit&&x.box[2]>=44&&x.box[3]>=44),'hidden or obstructed tabs '+row.label);
  assert(row.records.length===1&&row.records[0].hit,'records button unavailable '+row.label);
 };
 try{
  const r=await p.goto(base);assert.equal(r.status(),200);assert.equal(new URL(p.url()).hash,'');
  await wait('.hero');tabs(await snap('root'));
  tabs(await tap('.portal.sand','journey','[data-study=campus]'));
  const intro=await tap('[data-study=campus][data-value=today]','campus','[data-ca=pin]');
  await p.getByRole('button',{name:'细节 3',exact:true}).waitFor();
  assert.equal(await p.locator('main [data-ca=pin]:visible').count(),4);
  assert.equal(await p.locator('main [data-ca=learn]:visible').count(),0);
  assert.match(await p.locator('main h1').innerText(),/圣杯五.*找细节/);
  assert(await p.locator('.ca-art img[src="assets/cards/c05.webp"]').evaluate(async img=>{await img.decode();return img.naturalWidth>0}));
  tabs(intro);
  if(touch){
   // The former rule hid both controls at every learning depth.
   const bad=await p.addStyleTag({content:'body:has(.study-focus) :is(#tabs,#mast){display:none!important}'});
   const hidden=await snap('intentionally hidden');
   assert.throws(()=>tabs(hidden),/hidden or obstructed/);
   await bad.evaluate(node=>node.remove());
   tabs(await snap('restored'));
  }
  const second='[data-ca=pin][data-value="1"]';
  tabs(await tap(second,'learn',second+'[aria-pressed=true]'));
  assert.equal(await one(second).getAttribute('aria-pressed'),'true');
  await tap('[data-ca=pin][data-value="2"]','third');
  await p.reload();await wait('[data-ca=pin]');tabs(await snap('reopen'));
  assert.equal(await one('[data-ca=pin][data-value="2"]').getAttribute('aria-pressed'),'true');
  const learning=()=>p.evaluate(()=>localStorage.getItem('tp-web-study-v2'));
  const course=await learning();assert(course);
  await nav('lib','#collection .thumb');assert.equal(await p.locator('.thumb').count(),78);
  await one('#query').fill('星币八');await snap('search');await tap('#collection .thumb','folio','.folio h1');
  await act('orientation:r','reverse','.portrait img.rev');await act('star','bookmark');
  for(const k of ['image','topics','stars','sources','meaning']){
   await act('chapter:'+k,'library-'+k,'#lex-section');
   if(k==='topics')assert.equal(await p.locator('.lex-topic').count(),5)
  }
  await nav('draw','.scene');assert.equal(await p.locator('.scene').count(),40);
  await act('go:spreads','spread index','[data-spread]');
  assert.equal(await p.locator('[data-spread]').count(),27);
  assert.equal(await p.locator('[data-spread] ol li').count(),107);
  for(const el of await p.locator('[data-spread]').all()){
   const key=await el.getAttribute('data-spread');
   await tap('[data-spread="'+key+'"] summary','read spread');
   const text=await el.innerText();
   assert.match(text,/不适合怎样使用/);
   assert.match(text,/来源与版本/);
   assert.doesNotMatch(text,/undefined/);
  }
  await nav('draw','.scene');
  await act('go:hands','physical cards','.spread-index');
  assert.equal(await p.locator('.spread-links button').count(),40);
  await tap('[data-spread=three] summary','three cards');
  await tap('[data-spread=three] .spread-links button','enter by spread','.hand');
  assert.equal(await p.locator('.slot').count(),3);
  await tap('#mast .backlink','return to physical cards','[data-spread=three][open]');
  await nav('draw','.scene');
  for(const k of ['love','work','academic','life','professional','all'])await act('group:'+k,'group-'+k,'#group-'+k);
  await act('go:guide/sc18','single','[data-do=start]');
  await act('lens:love','reading-context');
  await tap('[data-do^="go:manual/sc18"]','use-own','[data-do="choose:0"]');
  await act('choose:0','own-choices','#cardname');
  await one('#cardname').fill('星币八');await act('use:0:p08','own-card');
  await act('flip:0','own-reverse','.slot .rev');await act('readhand','interpretation','.answer');
  await act('meaning:0','card-detail','.reading-detail-dialog');await act('close','return-to-text');
  const own=(await state()).history[0];assert(own.manual&&own.lens==='love'&&own.cards[0].id==='p08'&&own.cards[0].reversed);
  await nav('draw','.scene');await act('go:guide/sc34','spread','[data-do=start]');
  await act('start','shuffle','[data-do="cut:1"]');await act('cut:1','cut','.fan-stage');
  if(await one('.fan-close').isVisible())await tap('.fan-close','fan-ready');
  const choose=async i=>{
   if(!await one('.fan-sky').isVisible())await tap('[data-fan=overview]','overview','.fan-star');
   assert.equal(await p.locator('.fan-star').count(),78);
   await tap('.fan-star[data-index="'+i+'"]','preview-'+i,'.peek');await act('take:'+i,'take-'+i)
  };
  await choose(77);await act('undo','undo');await choose(1);await choose(26);
  await p.reload();await wait('.fan-sky');await snap('resume-spread');await choose(77);
  await act('reveal','three-reading','.answer');assert.equal(await p.locator('.reason').count(),3);
  const hist=(await state()).history;assert.equal(hist.length,2);assert(!hist[0].manual);assert.deepEqual(hist[1],own);
  await nav('home','.hero');await tap('.hero','daily-start','[data-do="cut:2"]');await act('cut:2','daily-fan','.fan-card[tabindex="0"]');
  await tap('.fan-card[tabindex="0"]','daily-preview','[data-do^="take:"]');await tap('[data-do^="take:"]','daily-take','.fliprow');
  await act('reveal','daily','.daily-almanac');const day=await one('.daily-almanac').innerText();
  assert.match(day,/宜/);assert.match(day,/忌/);
  await tap('.reading-header .backlink','exit-daily','.hero');await tap('.hero','same-day','.daily-almanac');assert.equal(await one('.daily-almanac').innerText(),day);
  await tap('.daily-footer button','daily-exit','.daily-tile');
  await tap('.recordbutton','records','.historyrow');assert.equal(await p.locator('.historyrow').count(),2);
  await tap('#backup-tools summary','backups','[data-backup=course-export]');
  for(const k of ['export','import','course-export','course-import'])assert(await one('[data-backup="'+k+'"]').isVisible());
  await tap('.historyrow','saved-result','.answer');assert.equal(await p.locator('.reason').count(),3);
  await nav('home','.hero');await act('about','offline-sources','#cacheState');await tap('#layer [data-do=close]','close-sources');
  assert.equal(await learning(),course);assert.deepEqual((await state()).history,hist);
  await nav('study','.campus-entry');
  const seen=new Set();
  const sections=p.locator('[data-path-topic]');
  assert.equal(await sections.count(),17);
  for(let i=0;i<17;i++){
   const block=sections.nth(i),summary=block.locator(':scope > summary');
   await summary[touch?'tap':'click']();await block.locator('.path-node').first().waitFor();
   if(i<13){
    await block.locator('[data-structure] summary')[touch?'tap':'click']();
    const notes=block.locator('[data-structure] p:visible');
    assert(await notes.count()>0);
    (await notes.allInnerTexts()).forEach(t=>seen.add(t));
   }
   await summary[touch?'tap':'click']();
  }
  assert.equal(seen.size,18);
  await tap('[data-study=campus][data-value=home]','progress','[data-ca=exams]');
  await tap('[data-ca=exams]','exams','[data-ca=begin]');
  await nav('home','.hero');
  assert.deepEqual((await state()).history,hist);assert((await state()).daily);
  console.log('PASS',engine,w,step);
 }catch(e){
  console.error('Failed at',engine,w,step,p.url());throw e;
 }finally{await b.close()}
}

(async()=>{
 await new Promise((resolve,reject)=>server.on('error',reject).listen(0,'127.0.0.1',resolve));
 base='http://127.0.0.1:'+server.address().port+'/';
 try{
  for(const [engine,w,h] of [['webkit',390,844],['chromium',1440,900],['chromium',320,568],['webkit',430,932]]){
   await journey(engine,w,h);
  }
 }finally{server.close()}
})().catch(err=>{console.error(err);process.exitCode=1});
