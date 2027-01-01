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
 const b=await pw[engine].launch(engine==='chromium'?{chromiumSandbox:true}:{});
 try{
  const p=await b.newPage({viewport:{width:390,height:844},serviceWorkers:'block',hasTouch:true,isMobile:true,locale:'zh-CN',reducedMotion:'reduce'});
  const errors=[];p.on('pageerror',e=>errors.push(e.message));p.setDefaultTimeout(20000);
  await p.goto(url);await p.locator('.portal.sand').tap();await p.locator('[data-study=campus][data-value=today]').tap();
  await p.getByRole('button',{name:'细节 3',exact:true}).waitFor();
  assert.equal(await p.locator('main [data-ca=pin]:visible').count(),4);
  assert.equal(await p.locator('main [data-ca=learn]:visible').count(),0);
  assert.match(await p.locator('main h1').innerText(),/圣杯五.*找细节/);
  assert(await p.locator('.ca-art img[src="assets/cards/c05.webp"]').evaluate(async img=>{await img.decode();return img.naturalWidth>0}));
  const ids=await p.evaluate(()=>Curriculum.chapters.flatMap(t=>t.ids));
  assert.deepEqual([...ids].sort(),Object.keys(notes).sort());
  for(const [ix,id]of ids.entries()){
   const report=await p.evaluate(({id,info,ix})=>{
    const get=sel=>document.querySelector(sel),all=sel=>Array.from(document.querySelectorAll(sel));
    const act=(name,n=0)=>{const v=all('[data-ca='+name+']')[n];ok(v&&!v.disabled,name);v.click()};
    const txt=()=>get('main').innerText;
    const status=()=>get('main [role=status]').innerText;
    const ledger=()=>CampusEngine.decode(localStorage.getItem('tp-web-study-v2'));
    const old=ledger().history.length;
    function ok(cond,label){if(!cond)throw Error(id+' '+label+' '+txt().slice(-194))}
    function primary(){
     const nodes=all('main button.campus-go');
     ok(nodes.length===1&&!nodes[0].disabled,'one primary action');nodes[0].click();
    }
    const heading=()=>get('main h1').innerText;
    const visible=()=>all('main button.ca-choice');
    const select=(j)=>{const el=visible()[j];ok(el&&!el.disabled,'choose '+j);el.click()};
    ok(ledger().activity.id===id,'card');
    ok(all('main [aria-label^=细节]').length===4,'image anchors');
    primary();ok(txt().includes(info.hook)&&txt().includes(info.why),'word');
    const first=txt();ok(info.links.every(r=>first.includes(r[0])&&first.includes(r[1])),'image and meaning');
    ok(old===ledger().history.length,'reading gave a score');
    // The facts are visible; each explanation belongs to that specific picture.
    const turns=all('main details.ca-turn');
    ok(turns.length===3,'three picture links');
    const source=el=>el.querySelector('.ca-piece')?.style;
    const regions=turns.map((el,n)=>{
     const summary=el.querySelector('summary'),area=source(summary);
     const [fact,word,why]=info.links[n];
     ok(area.backgroundImage.includes('/'+id+'.webp')&&area.backgroundPosition,'missing art');
     ok(!el.open&&summary.innerText.includes(fact)&&summary.innerText.includes(word),'wrong link');
     summary.click();ok(el.open&&el.innerText.includes(why),'wrong explanation');
     summary.click();return area.backgroundPosition;
    });
    ok(new Set(regions).size===3,'repeated fragment');
    ok(old===ledger().history.length,'turning a detail gave a score');
    const seen=[];
    for(let step=0;step<36&&!/本课结束/.test(heading());step++){
     const page=txt(),drill=ledger().activity.drill;
     ok(document.documentElement.scrollWidth<=innerWidth+1,'overflow');
     if(drill.mode==='repair'){act('trailPass');continue}
     if(!drill.order.length){
      for(const key of ['root','example','turn','trap','reverse'])if(page.includes(info[key]))seen.push(key);
      primary();continue;
     }
     if(drill.targets){
      const d=drill.d,q=info[d],targets=info.targets[d];
      ok(page.includes(info.scene[d])&&!page.includes(q[0]),'pairing scene');seen.push(d);
      ok(!page.includes(q[1][1]),'premature answer');
      select(2);ok(status().includes('1 / 3'),'third');act('trailUndo');
      const asked=new Set();
      for(let j=0;j<3;j++){
       const current=get('main h3').innerText.split(' · ').slice(1).join(' · ');
       const k=targets.indexOf(current);ok(k>=0&&!asked.has(k),'target');asked.add(k);
       ok(!txt().includes(q[1][1]),'early explanation');
       select(visible().findIndex(el=>el.innerText===q[1+(k+(j===0?1:0))%3][0]));
      }
      const stored=ledger().activity.drill.picks;
      ok(stored.length===3,'three placements');
      const idx=drill.order.indexOf(stored[1]),alt=(idx+1)%3;
      act('trailSlot',1);
      ok(get('main button.campus-go').disabled,'submit during edit');
      select(alt);
      const picks=ledger().activity.drill.picks;
      ok(picks[1]===drill.order[alt]&&picks[0]===stored[0]&&picks[2]===stored[2],'lost a placement');
      act('trailSlot',1);select(idx);
      ok(ledger().activity.drill.picks.join()===stored.join(),'restore placement');
      primary();const feedback=status();
      ok(feedback.includes('对上 2 处'),'match count');
      ok(feedback.includes('你选的')&&targets.every((t,j)=>feedback.includes(t)&&feedback.includes(q[j+1][1])),'matching feedback');
      ok(get('main [role=status]').textContent.includes(q[0]),'post-task analysis');
     }else if(get('main input')){
      ok(seen.includes('root'),'structure tested before teaching');
      const input=get('main input');input.value='<xx>';input.dispatchEvent(new Event('input'));
      ok(!get('xx')&&!/[<>]/.test(ledger().activity.drill.draft),'invalid markup');
      input.value='另一个词';input.dispatchEvent(new Event('input'));primary();
      ok(status().includes('结构词'),'blank');seen.push('blank');
     }else{
      if(!visible().length)primary();
      if(get('main [data-ca=trailPoint]')){select(2);primary();seen.push('evidence')}
      if(page.includes(info.contrast[0])){
       select(visible().findIndex(el=>el.innerText===info.contrast[3]));
       select(visible().findIndex(el=>el.innerText===info.contrast[1]));
       primary();ok(status().includes('漏掉')&&status().includes('多选')&&status().includes(info.contrast[6]),'excess, miss, uncertain');
       seen.push('both');
      }else{
       select(2);ok(visible()[2].getAttribute('aria-pressed')==='true','third selected');
       if(drill.i===2){
        ok(visible().every((el,j)=>source(el)?.backgroundPosition===regions[drill.order[j]]),'wrong region');
        const mark=get('.ca-art i');
        ok(mark?.style.left&&mark.style.top,'no location feedback');
       }
       primary();ok(status().length>16,'explanation');
       if(heading().includes('从词找图'))seen.push('reverse link');
      }
     }
     const event=ledger().history.at(-1);
     if(!ledger().activity.drill.ok){
      const before=JSON.stringify(ledger());
      const choices=all('.ca-recap button');
      ok(choices.length>=3,'missing targeted correction');
      choices[2].click();
      ok(choices[2].getAttribute('aria-pressed')==='true'&&/^(对。|再看区别。)/.test(get('.ca-recap [aria-live]').textContent),'correction not registered');
      ok(JSON.stringify(ledger())===before,'checking the answer changed the ledger');
     }
    ok(event.assisted&&!event.valid,'false mastery');
     primary();
    }
    for(const goal of ['root','example','turn','trap','reverse','u','r','blank','both','evidence','reverse link'])ok(seen.includes(goal),goal);
    ok(txt().includes('本课结束')&&all('#tabs button').length===4,'finish');
    ok(get('main .ca-win')?.innerText.includes('初识'),'missing lesson feedback');
    const state=ledger();ok(!state.history.some(h=>h.valid),'false credit');
    ok(state.history.slice(old).filter(e=>e.trace&&!e.trace.retry).length===8,'source evidence count');
    if(ix<77){
     primary();
     if(CoursePractice.some(u=>Curriculum.chapters[u.topic].ids.at(-1)===id)){
      ok(txt().includes('完整示范'),'integrated practice');
      act('deskLater');
      ok(!ledger().tables[CoursePractice.findIndex(u=>Curriculum.chapters[u.topic].ids.at(-1)===id)].done,'defer cannot complete a case');
     }
    }
    return [id,Object.keys(state.completed).length];
   },{id,ix,info:notes[id]});
   assert.deepEqual(report,[id,ix+1]);
   if([0,12,40,56].includes(ix)){await p.reload();await p.locator('[data-ca=pin]').first().waitFor()}
  }
  // Reopen a worked example in an isolated learner profile with two tabs.
  // The older tab may not display a new explanation after a competing edit.
  const ctx=await b.newContext({viewport:{width:320,height:568},serviceWorkers:'block'});
  const race=await ctx.newPage();
  await race.goto(url);
  await race.locator('.portal.sand').click();
  await race.locator('[data-study=campus][data-value=today]').click();
  await race.getByRole('button',{name:'细节 3',exact:true}).waitFor();
  assert.equal(await race.locator('main [data-ca=pin]:visible').count(),4);
  assert.equal(await race.locator('main [data-ca=learn]:visible').count(),0);
  assert.match(await race.locator('main h1').innerText(),/圣杯五.*找细节/);
  assert(await race.locator('.ca-art img[src="assets/cards/c05.webp"]').evaluate(async img=>{await img.decode();return img.naturalWidth>0}));
  await race.locator('[data-ca=forward]').click();
  const other=await race.context().newPage();
  await other.goto(url);
  await other.locator('.portal.sand').click();
  await other.locator('[data-study=campus][data-value=today]').click();
  await other.getByText('合上讲解，试着回想').waitFor();
  await other.getByText('合上讲解，试着回想').click();
  await other.getByText(/想好了，选出对应/).waitFor();
  const before=await other.evaluate(()=>localStorage.getItem('tp-web-study-v2'));
  await race.bringToFront();
  await race.getByText('合上讲解，试着回想').click();
  await race.getByText('已暂停保存').waitFor({timeout:3000});
  assert.equal(await race.locator('button.ca-choice').count(),0);
  assert.equal(await other.evaluate(()=>localStorage.getItem('tp-web-study-v2')),before);
  assert.deepEqual(errors,[]);
  console.log('PASS',engine,ids.length,'from Home, 156 scenarios, variants, corrections, 624 guided observations, zero mastery by taps');
 }finally{await b.close()}
}
(async()=>{
 await new Promise(r=>srv.listen(0,'127.0.0.1',r));
 try{for(const e of ['chromium','webkit'])await run(e,'http://127.0.0.1:'+srv.address().port+'/')}
 finally{srv.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
