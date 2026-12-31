// Exercise real navigation and save points. No app imports or access to the exam key.
'use strict';
const pw=require('playwright'),assert=require('node:assert/strict');
const url=process.env.TP_URL;
assert.match(url,/^http:\/\/127\.0\.0\.1:\d+\/$/);
async function check(engine){
 const b=await pw[engine].launch();
 try{
  const p=await b.newPage({isMobile:true,hasTouch:true,viewport:{width:390,height:844},serviceWorkers:'block',reducedMotion:'reduce'});
  const errors=[];p.on('pageerror',e=>{errors.push(e.message);console.error(e.message)});
  p.setDefaultTimeout(7000);
  await p.goto(url);
  await p.locator('.portal.sand').tap();
  await p.locator('[data-study=campus][data-value=today]').tap();
  await p.locator('[data-ca=learn]').tap();
  const ids=await p.evaluate(()=>Curriculum.chapters.flatMap(t=>t.ids));
  assert.equal(new Set(ids).size,78);
  assert.equal(await p.locator('main button.campus-go').first().getAttribute('data-ca'),'trailStart','Main action still goes straight to the static reading');
  for(const [index,id]of ids.entries()){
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
    go('trailStart');
    let initial=[],repairs=[],last='',calls=0,stems=new Set();
    for(let n=0;n<32&&state().activity?.drill;n++){
     const t=state().activity.drill;
     const i=t.i;
     if(t.mode==='course')initial.push(i);else repairs.push(i);
     ensure(document.querySelectorAll('#tabs button').length>=4,'tabs');
     ensure(document.documentElement.scrollWidth<=innerWidth+1,'overflow');
     ensure(!document.querySelector('main [role=alert],#warning:not([hidden])'),'storage '+document.querySelector('#warning')?.textContent);
     if(!t.order.length){go('trailNext');continue}
     const prompt=document.querySelector('main h2').textContent;
     ensure(t.mode!=='repair'||prompt!==last,'same stem after miss');
     ensure(!stems.has(prompt),'prompt recycled '+prompt);
     stems.add(prompt);
     last=prompt;
     if(get('trailChoices'))go('trailChoices');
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
     go('trailCheck');
     const row=state().history.at(-1);
     ensure(!row.valid&&row.assisted&&row.trace.i===i&&row.trace.retry===(t.mode==='repair'),'practice ledger');
     ensure(document.querySelector('main [role=status]').innerText.length>=16,'explanation');
     if(i===4&&!row.ok){
      const explanations=Array.from(document.querySelectorAll('main [role=status] p'),p=>p.lastChild.textContent);
      ensure(explanations.length===2&&explanations.every(x=>x.length>3)&&new Set(explanations).size===2,'missing contrast');
     }
     if(!row.ok&&(i===1||i===2)){
      const text=document.querySelector('main [role=status]').innerText;
      ensure(text.includes('换题前')&&window.CardAnchors[id].every((x,n)=>
       text.includes(id==='p01'&&n===0?'刻着五角星的圆币':x[2])&&text.includes(x[3])),'remedial detail tested before teaching');
     }
     const step=t.step;calls++;
     go('trailNext');
     if(!row.ok&&t.mode==='course'){
      const x=state().activity.drill;
      ensure(x.mode==='repair'&&i!==x.i&&step===x.step,'missing retry');
     }
    }
    const s=state(),h=s.history.filter(x=>x.id===id);
    ensure(s.completed[id]&&h.length===calls+1&&h.every(x=>!x.valid&&(x.family.startsWith('trail1/')||x.trace.retry&&x.family.startsWith('studio2/'))),'false mastery');
    ensure(h.filter(x=>!x.trace.retry&&!x.trace.image).length===7&&h.filter(x=>x.trace.image).length===1,'missing main tasks');
    ensure(s.touches[id+'u1']&&s.touches[id+'r1'],'recall schedule');
    ensure(document.querySelector('main h1').innerText.includes('本课结束'),'no end');
    if(index!==77)go('learn');
    return {id,initial,repairs,calls};
   },{id,index});
   assert.deepEqual(out.initial,Array.from({length:11},(_,n)=>n));
   assert.deepEqual(errors,[]);
   if(index%13===0){await p.reload();await p.waitForSelector('[data-ca=trailStart]')}
   console.log(engine,JSON.stringify(out));
  }
  assert.deepEqual(errors,[]);
  console.log('PASS main course',engine,78,546);
 }finally{await b.close()}
}
(async()=>{for(const engine of ['chromium','webkit'])await check(engine)})().catch(e=>{console.error(e);process.exitCode=1});
