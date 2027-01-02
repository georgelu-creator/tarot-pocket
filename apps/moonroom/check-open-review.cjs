'use strict';
const a=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm'),pw=require('playwright');
// Run against a throwaway local build, never a personal browser profile.
const url=process.env.TP_URL;
a(/^http:\/\/127\.0\.0\.1:\d+\/$/.test(url));
const w={};vm.runInNewContext(fs.readFileSync(__dirname+'/prose/campus/engine.js','utf8'),{window:w});
const E=w.CampusEngine,key='tp-web-study-v2',time=Date.now()-86400000*3;
const ids=fs.readdirSync(__dirname+'/../../assets/cards').filter(n=>n.endsWith('.webp')).map(n=>n.split('.')[0]);a.equal(ids.length,78);
function seed(){
 const s=E.empty();s.completed=Object.fromEntries(ids.map(id=>[id,time]));
 return s;
}
const one={scores:[2,2,2,1,2],why:'首评私有判断甲：位置联系不够明确'},two={scores:[2,2,1,2,2],why:'复评私有判断乙：情境依据要再说明'},fail={scores:[2,2,2,2,0],why:'边界缺失，未说明不能判断的部分'};
const answers=['用两张图中的不同动作看这次选择，先确认一个可行的步骤，不断言结果。','按画面连接三张牌，不给三张牌强加时间顺序。','问题的阻碍可从中间牌寻找，建议位只提供可选行动。','把两条路线的投入与代价分开考虑，再做小规模尝试。','核心矛盾和外部条件要区分，最后的位置也不保证结果。'];
function add(s,k='D',old=false,marks=[]){
 const results=(old?['s02','c05','w10']:['p02','w08','p03','m14','p06']).map((id,j)=>{
  const n=j+(old?0:3),family='paper2/'+k+'/'+id+'/open';
  s.spent.push(family);
  return {id,d:n===4?'r':'u',family,kind:'open',n,at:time+20+j,help:Array(6).fill(''),outside:false,answer:answers[j],previous:0,marks:marks[j]||[]};
 });
 const run={k,started:time+1,at:time+99,valid:true,results};s.runs.push(run);return run;
}
async function client(b,s,width=390){
 const initial=s?{cookies:[],origins:[{origin:new URL(url).origin,localStorage:[{name:key,value:E.encode(s)}]}]}:undefined;
 const c=await b.newContext({hasTouch:true,isMobile:true,locale:'zh-CN',viewport:{width,height:width===320?568:844},storageState:initial,serviceWorkers:'allow'});
 const p=await c.newPage(),errors=[];p.setDefaultTimeout(13000);p.on('pageerror',e=>errors.push(e.message));
 const press=async(r)=>{await r.first().tap()};
 const tap=async(name)=>press(p.getByRole('button',{name,exact:true}));
 const course=async()=>{await tap('学牌');await p.locator('main .course-index').waitFor();await tap('独立考试')};
 const status=async()=>E.decode(await p.evaluate(k=>localStorage.getItem(k),key));
 const view=async(k)=>{await tap(k==='D5'?'D · 补测五种布局　查看报告':'D · 独立解阵　查看报告');await p.locator('main summary').first().waitFor()};
 const open=async(i=0)=>{const l=p.locator('main summary').filter({hasText:new RegExp('^'+(i+1)+' · ')}).first();if(!await l.evaluate(x=>x.parentElement.open))await l.tap();return l.locator('..')};
 await p.goto(url);await course();
 return {c,p,tap,press,status,view,open,course,errors};
}

const copy=x=>JSON.parse(JSON.stringify(x));
async function fill(p,m){
 const inputs=p.locator('main select');await inputs.first().waitFor();a.equal(await inputs.count(),5);
 for(const [i,n] of m.scores.entries())await inputs.nth(i).selectOption(String(n));
 await p.locator('main textarea').fill(m.why);
}
async function grade(x,k,old,decision,width){
 const s=seed();if(k==='D5')add(s,'D',true);
 const run=add(s,k,old,[[one],[one,two],[one,fail],[fail,{...fail,scores:[1,2,2,2,0]}]]);
 const {c,p,view,open,tap,status,errors,course}=await client(x,s,width);
 await view(k);
 const item=j=>status().then(t=>t.runs.find(r=>r.k===k).results[j]);
 const action=async(j,name)=>{const box=await open(j);await box.getByRole('button',{name,exact:true}).tap()};
 const concealed=async box=>{
  const text=await box.textContent();
  for(const hidden of [one.why,two.why,fail.why,'对照一种读法','查看两次评分及依据',' / 10'])a(!text.includes(hidden),hidden);
 };
 const first=await open(0);await concealed(first);
 await action(0,'开始复评');await concealed(p.locator('main'));
 await tap('锁定复评');a.equal((await item(0)).marks.length,1);
 await fill(p,two);await tap('锁定复评');
 for(const j of [0,1]){
  const box=await open(j),text=await box.textContent();
  for(const value of ['两评一致 · 符合标准','结论相同，分项差异已保留',one.why,two.why,'对照一种读法'])a(text.includes(value),value);
  a.equal(await box.getByRole('button',{name:/复核|复评/}).count(),0);
  a.deepEqual(copy((await item(j)).marks),[one,two]);
 }
 if(!old)a.match(await (await open(3)).textContent(),/两评一致 · 需要补练/);
 const split=await open(2);await concealed(split);
 await action(2,'开始第三次复核');await concealed(p.locator('main'));
 await p.locator('main select').first().selectOption('0');
 await p.locator('main textarea').fill('暂存依据');
 await tap('稍后核对');await p.goto(url);await course();await view(k);
 await action(2,'继续第三次复核');await concealed(p.locator('main'));
 a.equal(await p.locator('main textarea').inputValue(),'暂存依据');
 a.equal(await p.locator('main select').first().inputValue(),'0');
 await tap('锁定第三次复核');a(!(await item(2)).review.third);
 await fill(p,decision);await tap('锁定第三次复核');
 const resolved=await open(2),text=await resolved.textContent();
 a(text.includes(decision===fail?'复核后需要补练':'复核后符合标准'));
 for(const value of [one.why,fail.why,decision.why,'对照一种读法'])a(text.includes(value));
 a.equal(await resolved.getByRole('button',{name:/复核|复评/}).count(),0);
 const saved=await item(2);a.deepEqual(copy(saved.marks),run.results[2].marks);
 a.deepEqual(copy(saved.review),{third:decision});a.equal(saved.answer,run.results[2].answer);
 a.deepEqual(errors,[]);await c.close();
 console.log('PASS',k,old?'legacy':'current',width,'blind second, split restored, third',decision===fail?'needs work':'meets rubric');
}
async function solo(b,k,width){
 const s=seed();if(k==='D5')add(s,'D',true);
 const {c,p,tap,open,status,errors}=await client(b,s,width);
 await tap(k==='D5'?'D · 补测五种布局':'D · 独立解阵');
 for(const [i,answer] of answers.entries()){
  const input=p.locator('main textarea');await input.fill(answer);
  if(i===1){
   await tap('暂存答卷');await tap('继续答卷');a.equal(await input.inputValue(),answer);
  }
  a(!((await p.locator('main').textContent()).includes('对照一种读法')));
  await tap('锁定解读');
 }
 await tap('交整卷并查看报告');
 const main=p.locator('main');a.match(await main.textContent(),/开放题待核 5 项/);
 const before=await status();const row=t=>t.runs.find(r=>r.k===k).results[0];
 a.deepEqual(copy(before.runs.find(r=>r.k===k).results.map(v=>v.answer)),answers);
 await open();await tap('个人自评');await fill(p,one);await tap('保存个人自评');
 a.match(await main.textContent(),/不代替他人评阅/);a.match(await main.textContent(),/说明牌与牌/);
 const after=await status();a.deepEqual(copy(row(after).review),{self:one});
 delete row(after).review;
 for(const key of ['runs','completed','history','spent','events','records'])a.deepEqual(after[key],before[key]);
 await tap('返回答卷报告');a.match(await main.textContent(),/自评 1 项/);a.match(await main.textContent(),/开放题待核 5 项/);
 const box=await open();a(!(await box.textContent()).includes(one.why));
 await tap('继续课程');a(!((await main.textContent()).includes('逐项报告')));
 a.deepEqual(errors,[]);await c.close();
 console.log('PASS',k,width,'all five layouts, pause, submit, self review, objective unchanged, continue');
}
async function practice(b){
 const s=seed(),r=add(s);r.results[0].outside=true;
 delete r.results[1].answer;r.results[1].skipped=true;
 const {c,p,open,view,errors}=await client(b,s);await view('D');
 for(const j of [0,1]){
  const box=await open(j);a.match(await box.textContent(),j?/未测/:/练习 · 不计/);
  a.equal(await box.getByRole('button',{name:/评/}).count(),0);
 }
 a.match(await p.locator('main').textContent(),/开放题待核 3 项/);a.deepEqual(errors,[]);await c.close();
 console.log('PASS assistance and omission excluded');
}


const main=p=>p.locator('main');
async function modes(type){
 const b=await type.launch({headless:true,...(type===pw.chromium?{chromiumSandbox:true}:{})});
 try{
 const s=seed();add(s,'D',true,[[one],[one,fail],[one,two]]);add(s,'D5',false,[[one,fail]]);
 const before=E.encode(s);
 const {p,c,course,status,view,tap,open,errors}=await client(b,s);
 const slot=async()=> (await status()).runs[1].results[0];
 await view('D5');await open();await tap('开始第三次复核');
 await p.locator('main select').first().selectOption('1');
 await p.locator('main textarea').fill('给出依据 <b>方向</b>');
 await tap('稍后核对');await open();await tap('个人自评');
 await p.locator('main textarea').fill('自评草稿');
 const draft=copy((await slot()).review);
 a.deepEqual(draft.draft.scores,[1,null,null,null,null]);a.equal(draft.selfDraft.why,'自评草稿');
 // Poll the resolved value. A Promise can itself satisfy a truthiness check.
 const deadline=Date.now()+30000;
 const edition=await p.evaluate(()=>new URL(document.querySelector('script[src^="app.js?"]').src).searchParams.get('edition'));
 a.match(edition,/^[a-f0-9]{14}$/);
 for(;;){
  const ready=await p.evaluate(async id=>{
   const reg=await navigator.serviceWorker.getRegistration();
   if(!reg||reg.active?.state!=='activated'||reg.active!==navigator.serviceWorker.controller)return false;
   const name='tp-web-offline-'+id;
   return await caches.has(name)&&(await (await caches.open(name)).keys()).length===148;
  },edition);
  a(Date.now()<deadline,'this edition did not finish installing in 30 seconds');
  if(ready===true)break;
  await new Promise(resolve=>setTimeout(resolve,100));
 }
 await c.setOffline(true);
 const home=await p.goto(url);
 a(home?.ok()&&home.fromServiceWorker());
 a.equal(await p.evaluate(()=>navigator.onLine),false);
 a.equal(await p.locator('script[src^="app.js?"]').getAttribute('src'),'app.js?edition='+edition);
 console.log('PASS offline home from installed worker',edition);
 await course();await view('D5');await open();await tap('继续个人自评');
 a.equal(await p.locator('main textarea').inputValue(),'自评草稿');
 await fill(p,two);await tap('保存个人自评');await tap('返回答卷报告');await open();await tap('继续第三次复核');
 a.equal(await p.locator('main textarea').inputValue(),draft.draft.why);
 a.equal(await p.locator('main select').first().inputValue(),'1');
 await fill(p,one);await tap('锁定第三次复核');
 const final=copy(await slot());a.deepEqual(final.review,{self:two,third:one});a.deepEqual(final.marks,[one,fail]);
 a.equal(final.answer,answers[0]);await c.setOffline(false);
 console.log('PASS',type.name(),'offline navigation, separate self/third drafts and resolution');
 await open(1);await tap('开始首评');await fill(p,one);
 const q=await c.newPage();q.setDefaultTimeout(10000);
 await q.goto(url);const click=async name=>q.getByRole('button',{name,exact:true}).first().tap();
 await click('学牌');await click('独立考试');await click('D · 补测五种布局　查看报告');
 await q.locator('main summary').filter({hasText:/^2 · /}).first().tap();
 await click('继续首评');await fill(q,two);await click('锁定首评');
 await tap('锁定首评');a.deepEqual(copy((await status()).runs[1].results[1].marks),[two]);
 a.match(await p.locator('body').innerText(),/另一个窗口|进度.*更新|其他窗口|另一页|重新打开/);
 console.log('PASS stale window cannot overwrite');
 await q.locator('#mast .recordbutton').tap();await q.locator('#backup-tools summary').tap();
 const [dl]=await Promise.all([q.waitForEvent('download'),q.locator('[data-backup=course-export]').tap()]);
 const file=JSON.parse(fs.readFileSync(await dl.path()));
 const raw=await q.evaluate(k=>localStorage.getItem(k),key);a.equal(file.snapshot,raw);
 await c.close();a.deepEqual(errors,[]);
 async function restore(mutate,previous=false){
  const ctx=await b.newContext({hasTouch:true,viewport:{width:390,height:844},isMobile:true,serviceWorkers:'block'});
  const page=await ctx.newPage();page.setDefaultTimeout(9000);
  await page.goto(url);await page.locator('#mast .recordbutton').tap();await page.locator('#backup-tools summary').tap();
  const data=E.decode(previous?before:raw);if(mutate)mutate(data.runs[1].results);
  const snapshot=E.encode(data);
  const [fc]=await Promise.all([page.waitForEvent('filechooser'),page.locator('[data-backup=course-import]').tap()]);
  await fc.setFiles({name:'review.json',mimeType:'application/json',buffer:Buffer.from(JSON.stringify({...file,snapshot}))});
  if(mutate)await page.getByText(/无法恢复新课程/).first().waitFor();
  else{await page.locator('[data-backup=course-confirm]').tap();await page.getByText(/恢复完成。下次/).waitFor()}
  a.equal(await page.evaluate(k=>localStorage.getItem(k),key),mutate?null:snapshot);
  await ctx.close();
 }
 await restore(null,true);await restore(null);
 console.log('PASS old and new backup imported without alteration');
 const bad=[
  t=>{t[0].marks[1]=two},t=>{t[0].marks.push(two)},t=>{t[0].review.third.scores[1]=3},
  t=>{t[0].review.third.why='  '},t=>{t[0].outside=true},t=>{t[0].review.selfDraft=draft.selfDraft},
  t=>{t[0].review.draft=draft.draft},t=>{t[1].review={draft:draft.draft}},
  t=>{t[0].review.self.scores=[2,2,2,2,null]},t=>{t[1].review={unknown:one}}
 ];
 for(const change of bad)await restore(change);
 console.log('PASS rejected',bad.length,'invalid imports');
 }finally{await b.close()}
}

(async()=>{
 for(const type of [pw.webkit,pw.chromium]){
  const b=await type.launch({headless:true,...(type===pw.chromium?{chromiumSandbox:true}:{})});
  try{
   console.log(type.name());
   await grade(b,'D',true,fail,320);await grade(b,'D',false,two,390);await grade(b,'D5',false,fail,430);
   await solo(b,'D',390);await solo(b,'D5',320);await practice(b);
  }finally{await b.close()}
  await modes(type);
 }
})().catch(e=>{console.error(e);process.exitCode=1});
