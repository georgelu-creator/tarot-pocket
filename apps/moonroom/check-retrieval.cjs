// Structural coverage through the UI. Separate touch tests cover entry and perceived continuity.
'use strict';
const pw=require('playwright'),assert=require('node:assert/strict');
const url=process.env.TP_URL;
assert.match(url,/^http:\/\/127\.0\.0\.1:\d+\/$/);
async function check(engine){
 const b=await pw[engine].launch(engine==='chromium'?{chromiumSandbox:true}:{});
 try{
  const p=await b.newPage({isMobile:true,hasTouch:true,viewport:{width:390,height:844},serviceWorkers:'block',reducedMotion:'reduce'});
  const errors=[];p.on('pageerror',e=>{errors.push(e.message);console.error(e.message)});
  p.setDefaultTimeout(7000);
  await p.goto(url);
  await p.locator('.portal.sand').tap();
  await p.locator('[data-study=campus][data-value=today]').tap();
  await p.getByRole('button',{name:'细节 3',exact:true}).waitFor();
  assert.equal(await p.locator('main [data-ca=pin]:visible').count(),4);
  assert.equal(await p.locator('main [data-ca=learn]:visible').count(),0);
  assert.match(await p.locator('main h1').innerText(),/圣杯五.*找细节/);
  assert(await p.locator('.ca-art img[src="assets/cards/c05.webp"]').evaluate(async img=>{await img.decode();return img.naturalWidth>0}));
  const ids=await p.evaluate(()=>Curriculum.chapters.flatMap(t=>t.ids));
  assert.equal(new Set(ids).size,78);
  const primary=p.locator('main button.campus-go:visible');
  const ends=await p.evaluate(()=>CoursePractice.map(x=>Curriculum.chapters.slice(0,x.topic+1).flatMap(c=>c.ids).length));
  assert.equal(ends.length,5);
  const tap=name=>p.getByRole('button',{name}).first().tap();
  let extra=0;
  for(const [index,id]of ids.entries()){
   assert.equal(await primary.count(),1);
   const opening=await p.locator('main').innerText();
   assert(!/转到本牌|逐页读讲解|原练习/.test(opening));
   assert.match(opening,/找细节/);
   const position=()=>p.locator('main progress').evaluate(n=>({value:n.value,max:n.max}));
   const before=await position();
   await primary.tap();
   const after=await position();
   assert(after.value>before.value&&after.max===before.max);
   const out=await p.evaluate(({id,index})=>{
    const state=()=>CampusEngine.decode(localStorage.getItem('tp-web-study-v2'));
    const get=k=>document.querySelector('main [data-ca="'+k+'"]');
    const go=(k,j=0)=>{
     const el=document.querySelectorAll('main [data-ca="'+k+'"]')[j];
     if(!el||el.disabled)throw Error(id+' '+k+' '+j+' '+document.querySelector('main').innerText.slice(-130));
     el.click();
    };
    const ensure=(v,msg)=>{if(!v)throw Error([id,msg].join(' '))};
    ensure(state().activity.id===id,'order');
    const primary=()=>{const nodes=document.querySelectorAll('main button.campus-go');ensure(nodes.length===1&&!nodes[0].disabled,'missing sole continuation');nodes[0].click()};
    let initial=[],repairs=[],last='',calls=0,stems=new Set();
    let maximum,previous=0;
    for(let n=0;n<36&&!document.querySelector('main h1').innerText.includes('本课结束');n++){
     const bar=document.querySelector('main progress');maximum??=bar.max;
     ensure(bar.value>=previous&&bar.max===maximum,'lost course progress');previous=bar.value;
     ensure(!/原练习|转到本牌|逐页读讲解/.test(document.querySelector('main').innerText),'parallel routes');
     const t=state().activity.drill;
     const i=t.i;
     if(t.mode==='course')initial.push(document.querySelector('main h1').innerText);else repairs.push(i);
     ensure(document.querySelectorAll('#tabs button').length>=4,'tabs');
     ensure(document.documentElement.scrollWidth<=innerWidth+1,'overflow');
     ensure(!document.querySelector('main [role=alert],#warning:not([hidden])'),'storage '+document.querySelector('#warning')?.textContent);
     if(!t.order.length){primary();continue}
     const prompt=document.querySelector('main h2').textContent;
     ensure(t.mode!=='repair'||prompt!==last,'same stem after miss');
     if(i===12){
      ensure(t.step===4&&(t.mode==='course'||t.story),'missing scenario after structure recall');
      ensure(document.querySelector('main h1').innerText.includes('把结构用到故事里'),'missing application');
      ensure(prompt.includes('这一幕')||prompt.includes('这一步'),'lost situation');
     }
     ensure(!stems.has(prompt),'prompt recycled '+prompt);
     stems.add(prompt);
     last=prompt;
     if(get('trailChoices')){
      go('trailChoices');
      if(i===1||i===2)ensure(document.querySelector('main h2').textContent===prompt,'recall prompt changed at reveal');
     }
     if(i===9){
      ensure(!get('trailPick')&&get('trailLock').disabled,'answer disclosed');
      go('trailPoint',2);go('trailLock');
      ensure(state().activity.drill.visual===t.visualOrder[2],'image not retained');
     }
     if(t.targets){
      ensure(prompt.endsWith('。')&&!/[？?]/.test(prompt),'ambiguous pairing');
      for(let j=0;j<3;j++)go('trailPick',2); // independent picks, no process of elimination
     }else if(i===10)go('trailPick',1);
     else go('trailPick',2);
     const a=state().activity.drill;
     ensure(a.picks[0]===t.order[i===10?1:2],'lost selection');
     if(i===9)ensure(t.order.length===4,'transfer options');
     primary();
     const row=state().history.at(-1);
     ensure(!row.valid&&row.assisted&&row.trace.i===i&&row.trace.retry===(t.mode==='repair'),'practice ledger');
     ensure(document.querySelector('main [role=status]').innerText.length>=16,'explanation');
     if(i===4&&!row.ok){
      const explanations=Array.from(document.querySelectorAll('main [role=status] p'),p=>p.lastChild.textContent);
      ensure(explanations.length===2&&explanations.every(x=>x.length>3)&&new Set(explanations).size===2,'missing contrast');
     }
     if(!row.ok&&(i===1||i===2)){
      const detail=document.querySelector('main [role=status] details');
      ensure(detail&&detail.querySelector('summary').innerText.includes('换题前'),'no guide before remediation');
      if(!detail.open)detail.querySelector('summary').click();
      const text=document.querySelector('main [role=status]').innerText;
      ensure(text.includes('换题前')&&window.CardAnchors[id].every((x,n)=>
       text.includes(id==='p01'&&n===0?'刻着五角星的圆币':x[2])&&text.includes(x[3])),'remedial detail tested before teaching');
     }
     if(i===1&&!row.ok){
      const prompt=document.querySelector('.ca-recap p')?.textContent;
      ensure(prompt,'missing reciprocal lookup');stems.add(prompt);
      const button=document.querySelectorAll('.ca-recap button')[2];
      button.click();
      ensure(button.getAttribute('aria-pressed')==='true'&&/^(再看区别。|对。)/.test(document.querySelector('.ca-recap [aria-live]').textContent),'reciprocal answer unavailable');
     }
     if(i===18){
      ensure(row.side===(t.anchor===0?'u':'r')&&row.skill===4,'missed orientation not practiced');
      ensure(row.ok===(a.picks[0]===t.anchor),'wrong continuation');
     }
     const step=t.step;calls++;
     primary();
     if(!row.ok&&t.mode==='course'){
      const x=state().activity.drill;
      if(i===10)ensure(x.d==='r'&&x.anchor===(!a.picks.includes(1)?1:0),'unrelated picture after contrast');
      ensure(x.mode==='repair'&&i!==x.i&&step===x.step,'missing retry');
     }
    }
    const s=state(),h=s.history.filter(x=>x.id===id);
    ensure(s.completed[id]&&h.length===calls+1&&h.every(x=>!x.valid&&(x.family.startsWith('trail1/')||x.trace.retry&&x.family.startsWith('studio2/'))),'false mastery');
    const fill=h.find(e=>e.trace.i===4&&!e.trace.retry),derived=h.filter(e=>e.trace.i===12);
    ensure(fill&&derived.length===1&&derived[0].trace.retry===!fill.ok,'missing structural inference');
    ensure(h.filter(x=>!x.trace.retry&&!x.trace.image).length===7+Number(fill.ok)&&h.filter(x=>x.trace.image).length===1,'missing main tasks');
    ensure(s.touches[id+'u1']&&s.touches[id+'r1'],'recall schedule');
    ensure(document.querySelector('main h1').innerText.includes('本课结束'),'no end');
    if(index!==77)primary();
    return {id,initial,repairs,calls,extra:Number(fill.ok)};
   },{id,index});
   extra+=out.extra;
   assert.match(out.initial.join('/'),/线索.*看图想词.*从词找图.*拆开牌名.*结构词.*正位.*找三处依据.*转过来.*找三处依据.*现场.*分清方向/);
   // Follow the visible recommendation at each milestone, including both
   // new cases, before continuing with the next card.
   if(ends.includes(index+1)){
    const k=ends.indexOf(index+1);
    const data=require('./prose/campus/layouts.json')[k];
    assert((await p.locator('main').innerText()).includes(data.demo.question));
    await tap(/换个情境，一起试读/);
    const cases=[data.guide,data.solo];
    if(data.solo.answer!==2)cases.push(data.repair);
    for(const item of cases){
     const body=await p.locator('main').innerText();
     assert(body.includes(item.question)&&!body.includes(item.summary));
     if(item===data.solo){
      const draft='先讲画面，再回应问题。<练习> '+k;
      await p.getByRole('textbox').fill(draft);
      await p.reload();
      await p.getByRole('textbox').waitFor();
      assert.equal(await p.getByRole('textbox').inputValue(),draft);
      await p.getByText('想好了，对照四种读法').tap();
     }
     await p.getByRole('button',{name:item.answers[2][0],exact:true}).tap();
     assert.equal(await p.getByRole('button',{name:/^已选 · /,pressed:true}).count(),1);
     await tap('核对答案');
     assert((await p.locator('main').getByRole('status').innerText()).includes(item.answers[2][1]));
     await primary.tap();
    }
    const state=await p.evaluate(()=>CampusEngine.decode(localStorage.getItem('tp-web-study-v2')));
    assert(state.tables[k].done&&state.tables[k].tries.length===cases.length&&!state.history.some(e=>e.valid));
    assert.equal(state.tables[k].reading,'先讲画面，再回应问题。<练习> '+k);
    assert.equal(state.tables[k].compared,true);
    assert.equal(state.activity.id,ids[index+1]);
   }
   assert.deepEqual(errors,[]);
   if(index%13===0){await p.reload();await p.getByRole('heading',{name:/找细节/}).waitFor()}
   console.log(engine,JSON.stringify(out));
  }
  assert.deepEqual(errors,[]);
  console.log('PASS main course',engine,78,546,'additional structural applications',extra);
 }finally{await b.close()}
}
(async()=>{for(const engine of ['chromium','webkit'])await check(engine)})().catch(e=>{console.error(e);process.exitCode=1});
