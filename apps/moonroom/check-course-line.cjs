'use strict';
const path=require('node:path'),vm=require('node:vm'),fs=require('node:fs'),assert=require('node:assert/strict');
const read=x=>fs.readFileSync(path.join(__dirname,x),'utf8');
const data=new Map(),writes=[],localStorage={getItem:k=>data.get(k)??null,setItem(k,v){data.set(k,v);writes.push(k)}};
// Reproducible shuffle in this isolated model. Never replace an application RNG.
let seed=91;
const window={location:{pathname:'/'},crypto:{getRandomValues(a){seed=(Math.imul(seed,1664525)+1013904223)>>>0;a[0]=seed;return a}},localStorage},C={window,localStorage,location:window.location,performance,Date,console};
vm.createContext(C);const exec=src=>vm.runInContext(src,C);
for(const src of ['web/curriculum.js','prose/campus/engine.js','prose/campus/remedy.js','prose/campus/papers.js'])exec(read(src));
const E=window.CampusEngine,P=window.CourseLine,topics=window.Curriculum.chapters,ids=topics.flatMap(t=>t.ids),tables=JSON.parse(read('prose/campus/layouts.json'));
Object.assign(C,{E,chapters:topics,ids,s:E.empty(),pins:id=>Array.from({length:4},(_,j)=>[0,0,String(j),'term'+j,'why'+j]),met:()=>true,stageEnds:[3,9,13,17]});
let failed=0;
function check(label,f){try{f();console.log('PASS',label)}catch(e){failed++;console.log('FAIL',label,e.message.slice(0,160))}}
check('automatic application uses exactly learned cards across all cases',()=>{
 const missing=[];
 for(const [i,x] of window.CoursePractice.entries()){
  const base=topics[x.topic].ids,all=['demo','guide','solo','repair'].flatMap(k=>tables[i][k].cards.map(c=>c.slice(0,3)));
  const need=new Set([...all,...base]);
  const s={tables:Object.fromEntries(window.CoursePractice.map((_,j)=>[j,{done:1,step:2,checked:true}]))};delete s.tables[i];
  assert.equal(window.nextApplication(s,id=>need.has(id)),i);
  for(const omitted of need)if(window.nextApplication(s,id=>need.has(id)&&id!==omitted)===i)missing.push(i+'-'+omitted);
 }
 assert.equal(missing.length,0,missing.join(' '));
});
check('first practice does not spend A or B for any of 156 directions',()=>{
 const reused=[];
 for(const id of ids)for(const d of ['u','r']){
  const cue=exec('alternative("'+id+'","'+d+'",1)');
  E.record(C.s,{id,side:d,at:Date.now(),skill:1,family:cue.family,mode:'recall',ok:true,assisted:true,certified:true});
  if(exec('reusedPortrait("'+id+'","'+d+'")'))reused.push(cue.family);
 }
 assert.equal(C.s.history.filter(x=>x.valid).length,0);
 assert.equal(reused.length,0);
});
check('theme and direction questions cannot be solved by a fixed anchor',()=>{
 const distinct={topic:new Set(),direction:new Set()};
 for(let n=0;n<12;n++)for(const k of [...topics.map((_,i)=>'T'+i),'S1','S2','S3','S4']){
  for(const it of exec('makeItems("'+k+'")')){
   if(!Object.hasOwn(distinct,it.kind))continue;
   C.it=it;const answers=exec('extraQuestion(it).answers');
   assert.equal(answers.filter(a=>a[1]).length,1);distinct[it.kind].add(answers.findIndex(x=>x[1]));
  }
 }
 for(const kind of Object.keys(distinct))assert.equal(distinct[kind].size,4,kind+' '+[...distinct[kind]]);
});
check('one course per card, ordered foundations, checkpoints, dispositions',()=>{
 assert.equal(Object.keys(P.nodes).length,78);
 for(const [i,id] of ids.entries()){
  const n=P.nodes[id];assert(n.aim&&n.why);assert.equal(n.index,i);
  assert.equal(n.stage,1+[13,41,57].filter(a=>i>=a).length);
  for(const p of n.foundation)assert(ids.indexOf(p)>=0&&ids.indexOf(p)<i);
 }
 const s=E.empty(),at=Date.now(),met=id=>id==='c05';
 const plan=()=>P.plan(s,met,id=>id==='c05'?at-5:0,at);
 s.touches.c05r4={id:'c05',side:'r',skill:4,misses:0,due:at+1000};
 assert.equal(plan().queue.length,1);assert.equal(plan().kind,'review');
 s.touches.c05u1={id:'c05',side:'u',skill:1,misses:0,due:at+1000};
 assert.equal(plan().queue.length,0);assert.equal(plan().kind,'learn');
 s.pathAfter='m17';s.skipped=['p08'];assert.equal(plan().next,'m18');
 s.activity={kind:'lesson',id:'m18'};assert.equal(plan().kind,'activity');
 s.book={};assert.equal(plan().kind,'paper');
});
check('one write target, assistance, real mistakes, no synthetic independent passes',()=>{
 const key='tp-web-study-v2',old='tp-web-study-v1';
 const before=JSON.stringify({rows:{m00:{due:1}},units:['begin'],cases:[],seen:[]});
 data.set(old,before);
 const p=P.practice(),value=JSON.stringify({...JSON.parse(p.raw),memory:{score:2}});
 const test={ids:['m00'],source:'image',family:'m00',side:'u',skill:2,retry:false,ok:false};
 const fresh=P.savePractice(p.raw,value,test);
 assert.equal(fresh,P.practice().raw);assert.equal(JSON.parse(fresh).memory.score,2);
 P.expose(['c03'],'随堂核对');
 const s=E.decode(data.get(key));assert(s.mistakes.m00u2&&s.touches.m00u2);assert(s.help.c03u1&&s.help.c03r1);
 assert(s.history.length===1&&!s.history[0].valid);
 assert.throws(()=>P.savePractice(p.raw,value,test));assert.equal(data.get(old),before);assert(writes.every(k=>k===key));
 const safe=data.get(key);data.set(key,'x');assert.throws(()=>P.savePractice(fresh,value));assert.equal(data.get(key),'x');data.set(key,safe);
});
check('a deferred spread survives unrelated help and a lesson change',()=>{
 for(let i=0;i<5;i++){
  const at=3*E.day,met=()=>true;
  const s={tables:Object.fromEntries(window.CoursePractice.map((_,k)=>[k,{step:2,checked:true,done:1,tries:[]}])),help:{}};
  s.tables[i]={later:true,deferredAt:at,step:0,tries:[]};
  for(const id of ids)s.help[id+'u5']={source:'专项练习',when:at+100};
  assert.equal(P.application(s,met,at+E.day-1),-1);
  assert.equal(P.application(s,met,at+E.day),i);
 }
});
check('a mistaken group calls up its own session without penalizing the individual cards',()=>{
 for(const [chapter,i] of [0,0,0,2,2].entries()){
  const at=3*E.day,met=()=>true;
  const s=E.empty();
  s.tables=Object.fromEntries(window.CoursePractice.map((_,k)=>[k,{step:2,checked:true,done:1,tries:[{step:2,at:1}]}]));
  const event={at,chapter,step:1,ok:false,retry:false};
  s.workshops=[event];
  const plan=t=>P.plan(s,met,()=>0,t);
  assert.equal(plan(at+E.day-1).desk,-1);
  assert.equal(plan(at+E.day).desk,i);
  assert.equal(plan(at+E.day).queue.length,0);
  s.workshops.push({...event,step:2,ok:true});
  assert.equal(plan(at+E.day).desk,i);
  s.workshops.push({...event,retry:true,ok:true});
  assert.equal(plan(at+E.day).desk,-1);
  s.workshops.push({...event,at:at+E.day});
  s.tables[i].tries.push({step:3,at:at+E.day+1});
  assert.equal(plan(at+2*E.day).desk,-1);
  assert.deepEqual(Object.keys(s.touches),[]);
 }
});
check('a daily target never traps a learner in a flash loop',()=>{
 const at=Date.now(),s=E.empty(),met=id=>!!s.completed[id];
 for(const id of ids.slice(0,3))s.completed[id]=at-2;
 const plan=()=>P.plan(s,met,()=>0,at);
 assert.equal(plan().kind,'flash');
 s.history.push({at:at-1,mode:'self',id:'c05',skill:1,side:'u',family:'self',valid:false});
 assert.equal(plan().kind,'learn');assert.equal(plan().next,ids[3]);
 s.queueDay=new Date(at).toLocaleDateString('zh-CN');s.queueCount=3;
 for(const id of ids)s.completed[id]=at-2;
 s.touches.p08r1={id:'p08',side:'r',skill:1,due:at-100,misses:1};
 s.tables=window.CoursePractice.map(()=>({done:1,checked:true,tries:[{at:1}]}));
 assert.equal(plan().kind,'exams');assert.equal(plan().queue.length,1);
});
check('prior exposure alone cannot turn an untaught card into a required review',()=>{
 const s=E.empty();
 s.touches.m20u5={id:'m20',side:'u',skill:5,misses:1,due:1};
 const next=()=>P.plan(s,id=>!!s.completed[id],()=>0,10*E.day);
 assert.equal(next().kind,'learn');assert.equal(next().next,ids[0]);
 s.completed.m20=1;assert.equal(next().kind,'review');assert.equal(next().queue[0].id,'m20');
});
check('held-out direction scenes match the stage and original saved keys survive',()=>{
 const prompts=new Set();
 for(const [i,rows] of exec('reversalScenes').entries()){
  const stage=topics.slice(0,P.stages[i]).flatMap(t=>t.ids);
  assert.equal(rows.length,4);
  for(const [id,n,prompt,why] of rows){
   assert(stage.includes(id)&&prompt.includes('？')&&why);
   C.it={id,d:'r',kind:'direction',n};
   const q=exec('extraQuestion(it)');
   assert.equal(q.answers.length,4);assert(q.answers[n][1]);assert(q.answers.every(a=>a[2].includes(why)));
   assert.equal(q.skill,4);prompts.add(q.prompt);
   C.it.n=-1;assert(exec('extraQuestion(it)').answers[3][1]);
   C.it.kind='topic';assert(exec('extraQuestion(it)').answers[1][1]);
  }
 }
 assert.equal(prompts.size,16);
});
check('each structure story has its own application, separate from the taught definition',()=>{
 const between=(file,first,last)=>{
  const s=read('prose/campus/'+file),i=s.indexOf('const '+first+'='),j=s.indexOf('const '+last+'=',i);
  assert(i>=0&&j>i);return s.slice(i,j);
 };
 const stories=between('fieldnotes.js','storyReadings','turningCases');
 const ranks=between('lessons.js','archetypes','grouping');
 const [answers,terms,actions]=vm.runInNewContext(ranks+stories+';[storyReadings,archetypes,rankScenes]');
 assert.deepEqual(Object.keys(answers).sort(),Array.from(ids).sort());
 assert.equal(new Set(Object.values(answers)).size,78);
 const held=JSON.parse(read('prose/campus/assessment.json'));
 for(const id of ids){
  const answer=answers[id],n=+id.slice(1),original=id[0]==='m'?terms[n]:actions[id[0]][n-1];
  assert(answer.length>=12&&!answer.includes(original)&&!original.includes(answer),id);
  assert(!held[id].cases.some(row=>row[1].includes(answer)),id);
 }
});
check('supplemental practice can bring review forward but must never discharge or advance it',()=>{
 const key='tp-web-study-v2',old='tp-web-study-v1',at=Date.now();
 for(const legacy of [true,false])for(const delta of [-E.day,0,4*E.day])for(const ok of [true,false]){
  const due=at+delta,s=E.empty(),step=legacy?0:2;
  const base=JSON.stringify({rows:{c05:{due:legacy?due:at-E.day}}});
  data.set(old,base);
  if(!legacy)s.touches.c05u1={id:'c05',side:'u',skill:1,step,misses:0,due};
  data.set(key,E.encode(s));
  const p=P.practice(),item={ids:['c05'],source:'image',family:'word-0',side:'u',skill:1,ok};
  P.savePractice(p.raw,p.raw,item);
  const updated=E.decode(data.get(key)),t=updated.touches.c05u1;
  assert.equal(data.get(old),base);
  assert.equal(updated.history.length,1);assert(!updated.history[0].valid);
  assert.equal(t.step,ok?step:0);
  if(ok||delta<=0)assert.equal(t.due,due);
  else assert(t.due>=at+E.day&&t.due<due);
  assert.equal(t.misses,Number(!ok));
  assert.equal(P.plan(updated,id=>id==='c05',()=>due,at).queue.length,Number(delta<=0));
 }
});
check('an installed lesson can reuse only unchanged scripts, with integrity checks',()=>{
 const old={
   "walkthrough": "f10c9ece9d62bf331c587ac42b980b4129df0866232f81519621c1e818082b5c",
   "transfer": "2a70e8ab6c7d4b79e4c04d04c6b323396592334030fe3d06a5cb96157b3cff5d",
   "bridges": "f67193a2d9694f25613e9100aa9704836cd87e6aea1687582ec762d23c469d78",
   "practice-prompts": "6fc2e11d8780afa6ce33d265c103b8789130c010754695fcd3e17fd85dd106a2",
   "chapter-cases": "963c3cbd6dca30544fe8cb68e1874e186397e1aabab6d5bf00f9be201a7d7b30",
   "chapter-matrix": "cbbc7c8fc2453f81c146adcab346e8c887cae4f61dc8c7012a8193ceb81c60ff",
   "fresh-cases": "09842308d6fdcdca84476b312548c7bf5953dd9cd22e61fdbe0ab9f5d2dda333",
   "studio-play": "82bf608d9db1b916857b38c2558a3d0fec80b2a2e28048a20ba879be0799ac4c"
 };
 const source=read('web/app.js'),revision='?edition=upgrade';
 const logic=source.slice(source.indexOf('const load=name=>'),source.indexOf('const reference=()=>'));
 for(const controller of [false,true]){
  const appended=[],lessonIntegrity={};
  const document={createElement:()=>({integrity:'',remove(){}}),head:{append:s=>appended.push(s)}};
  const load=vm.runInNewContext(logic+'load',{window:{navigator:{serviceWorker:{controller}}},document,stash:new Map(),revision,lessonIntegrity});
  for(const [name,hash] of Object.entries(old)){
   const bytes=read('web/'+name+'.js');
   const digest=require('node:crypto').createHash('sha256').update(bytes).digest();
   const sri=lessonIntegrity[name]='sha256-'+digest.toString('base64');
   const reuse=controller&&hash===digest.toString('hex');
   const once=load(name);
   assert.equal(load(name),once);
   const script=appended.shift();
   assert.equal(script.src,name+'.js'+(reuse?'':revision));
   assert.equal(script.integrity,sri);
   if(reuse){
    script.onerror();
    const fallback=appended.shift();
    assert.equal(fallback.src,name+'.js'+revision);
    assert.equal(fallback.integrity,sri);
    fallback.onload();
   }else script.onload();
   assert.equal(appended.length,0);
  }
 }
});
if(failed)throw Error('Course checks failed: '+failed);
