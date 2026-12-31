// After "node apps/moonroom/build.cjs", run with Playwright Chromium and WebKit.
// Synthetic users only. The URL is always the local home page.
'use strict';
const assert=require('node:assert/strict'),pw=require('playwright'),http=require('node:http'),path=require('node:path'),fs=require('node:fs');
const notes=require('./prose/campus/fieldnotes.json'),bank=require('./prose/campus/assessment.json'),check=require('./prose/campus/validate.cjs');
const validate=m=>{const bad=structuredClone(notes);m(bad.c05,bad);assert.throws(()=>check(bad,bank))};
check(notes,bank);
for(const mutate of [x=>x.scene.u=x.u[0],x=>x.scene.r=x.scene.u,x=>x.scene.r=x.targets.r[0]+'。',x=>x.targets.u.pop(),x=>x.targets.r[1]=x.targets.r[2],x=>x.u.pop(),x=>x.r[2][0]=x.r[1][0]+'。',x=>x.u[1][1]='',x=>x.reverse=x.example,x=>x.r[0]=x.u[0],x=>x.u[0]=bank.c05.cases[0][1],x=>x.links[1][1]=x.links[0][1],x=>x.trap='<script>',(x,n)=>delete n.p08])validate(mutate);
const dist=path.join(__dirname,'dist'),worker=fs.readFileSync(path.join(dist,'sw.js'),'utf8');
const allowed=new Set(JSON.parse(worker.match(/files=(\[.*\]);/)[1]));
const mime={js:'text/javascript',css:'text/css',html:'text/html; charset=utf-8',webp:'image/webp',json:'application/json',svg:'image/svg+xml',webmanifest:'application/manifest+json',png:'image/png'};
const srv=http.createServer((req,res)=>{
 const k=new URL(req.url,'http://localhost/').pathname.slice(1)||'index.html';
 if(!allowed.has(k)||k.includes('..')||!/^[-a-z0-9_.\/]+$/.test(k))return res.writeHead(404).end();
 res.writeHead(200,{'Content-Type':mime[k.split('.').at(-1)]||'application/octet-stream'});
 res.end(fs.readFileSync(path.join(dist,k)));
});
async function run(engine,url){
 const b=await pw[engine].launch();
 try{
  const p=await b.newPage({viewport:{width:390,height:844},serviceWorkers:'block',hasTouch:true,isMobile:true,locale:'zh-CN',reducedMotion:'reduce'});
  const errors=[];p.on('pageerror',e=>errors.push(e.message));p.setDefaultTimeout(20000);
  await p.goto(url);await p.locator('.portal.sand').tap();await p.locator('[data-study=campus][data-value=today]').tap();await p.locator('[data-ca=learn]').first().tap();
  const ids=await p.evaluate(()=>Curriculum.chapters.flatMap(t=>t.ids));
  assert.deepEqual([...ids].sort(),Object.keys(notes).sort());
  for(const [ix,id]of ids.entries()){
   const report=await p.evaluate(({id,info,ix})=>{
    const get=sel=>document.querySelector(sel),all=sel=>Array.from(document.querySelectorAll(sel));
    const act=(name,n=0)=>{const v=all('[data-ca='+name+']')[n];ok(v&&!v.disabled,name);v.click()};
    const panel=()=>get('[data-field]'),txt=()=>get('main').innerText;
    function ok(cond,label){if(!cond)throw Error(id+' '+label+' '+txt().slice(-194))}
    const f=k=>{const v=panel().querySelector('[data-value="'+k+'"]');ok(v&&!v.disabled,k);v.click()};
    const choose=x=>{const n=all('[data-field] [data-value^=answer]').find(el=>el.innerText===x);ok(n,x);n.click()};
    const answer=(d)=>{
     const q=info[d];ok(txt().includes(info.scene[d])&&!txt().includes(q[0])&&panel().dataset.field==='field1/'+id+'/'+d,'missing scenario');
     ok(!txt().includes(q[1][1]),'premature answer');
     f('answer2');ok(panel().innerText.includes('上一步已选'),'third');f('undo');
     const asked=[];
     for(let j=0;j<3;j++){
      const question=panel().querySelector('[data-match] h3').innerText.split(' · ').pop();
      const k=info.targets[d].indexOf(question);
      ok(k>=0&&!asked.includes(k),'distinct matching target');asked.push(k);
      ok(!txt().includes(q[1][1]),'early explanation');
      choose(q[1+(k+(j===0?1:0))%3][0]);
     }
     const review=panel().querySelector('[role=status]').innerText;
     ok(review.includes(q[0])&&review.includes('你选了')&&info.targets[d].every((t,k)=>review.includes(t)&&review.includes(q[k+1][1])),'pair feedback');
     f('next');ok(txt().includes(info.contrast[0]),'no variant');choose(info.contrast[3]);ok(txt().includes(info.contrast[6]),'missing uncertainty');
     f('next');choose(info.contrast[3]);choose(info.contrast[1]);f('submit');
     ok(panel().innerText.includes('多选了')&&panel().innerText.includes('漏选')&&panel().innerText.includes(info.contrast[5]),'no error diagnosis');
    };
    const ledger=()=>CampusEngine.decode(localStorage.getItem('tp-web-study-v2'));
    const old=ledger().history.length;
    ok(get('.ca-art img').getAttribute('src').endsWith('/'+id+'.webp'),'order');act('pin',2);act('forward');
    ok(txt().includes(info.hook)&&txt().includes(info.why),'word');
    f('answer2');ok(panel().querySelector('[aria-pressed=true]'),'third');f('next');ok(panel().innerText.includes('从词找画面'),'word to detail');f('answer0');f('next');
    f('answer1');f('submit');ok(panel().innerText.includes('漏选'),'miss');act('forward');
    ok(txt().includes(info.root)&&txt().includes(info.example),'root');answer('u');ok(ledger().history.length===old,'scored preview');
    act('forward');
    for(let stage=0;stage<4;stage++){
     if(stage===3){
      ok([info.turn,info.trap,info.reverse].every(t=>txt().includes(t)),'reverse context');
      answer('r');act('forward');
     }
     for(const n of stage?[2]:[2,1,3,0])act('pick',n);
     if(stage===2)act('cue',1);
     act('check');
     if(stage===1){const input=panel().querySelector('input');input.value='<xx>';f('test');ok(!get('xx')&&panel().innerText.includes(info.root),'blank')}
     act('advance');
    }
    ok(txt().includes('本课结束')&&all('#tabs button').length===4,'finish');
    const state=ledger();ok(state.history.length===old+5&&!state.history.some(h=>h.valid),'new practice gave credit');
    ok(document.documentElement.scrollWidth<=innerWidth+1,'overflow');
    if(ix<77)act('learn');
    return [id,Object.keys(state.completed).length,state.history.length];
   },{id,ix,info:notes[id]});
   assert.deepEqual(report,[id,ix+1,5*(ix+1)]);
   if([0,12,40,56].includes(ix)){await p.reload();await p.locator('[data-ca=pin]').first().waitFor()}
  }
  // Reopen a worked example in an isolated learner profile with two tabs.
  // The older tab may not display a new explanation after a competing edit.
  const ctx=await b.newContext({viewport:{width:320,height:568},serviceWorkers:'block'});
  const race=await ctx.newPage();
  await race.goto(url);
  await race.locator('.portal.sand').click();
  await race.locator('[data-study=campus][data-value=today]').click();
  await race.locator('[data-ca=learn]').first().click();
  await race.locator('[data-ca=forward]').click();
  const other=await race.context().newPage();
  await other.goto(url);
  await other.locator('.portal.sand').click();
  await other.locator('[data-study=campus][data-value=today]').click();
  await other.locator('[data-field]').waitFor();
  await other.locator('[data-ca=forward]').click();
  await other.locator('[data-field$="/u"]').waitFor();
  const before=await other.evaluate(()=>localStorage.getItem('tp-web-study-v2'));
  await race.bringToFront();
  await race.locator('[data-field] [data-value=answer2]').click();
  await race.getByText('已暂停保存').waitFor({timeout:3000});
  assert.equal(await race.locator('[data-field]').count(),0);
  assert.equal(await other.evaluate(()=>localStorage.getItem('tp-web-study-v2')),before);
  assert.deepEqual(errors,[]);
  console.log('PASS',engine,ids.length,'from Home, 156 scenarios, variants, corrections, 390 unchanged ledger events, zero mastery by taps');
 }finally{await b.close()}
}
(async()=>{
 await new Promise(r=>srv.listen(0,'127.0.0.1',r));
 try{for(const e of ['chromium','webkit'])await run(e,'http://127.0.0.1:'+srv.address().port+'/')}
 finally{srv.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
