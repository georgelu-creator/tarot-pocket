// Load the delivered course in a VM. Only tests capture the private state and mark scheme.
'use strict';
const assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm'),path=require('node:path');
const root=path.resolve(__dirname,'dist'),source=name=>fs.readFileSync(path.join(root,name+'.js'),'utf8');
const window={crypto:require('node:crypto').webcrypto,scrollTo(){}};
let tick=Date.UTC(2026,0,1),origin=tick,raw=null;
class Clock extends Date{static now(){return tick}}
const context={window,location:{pathname:'/'},performance:{get timeOrigin(){return origin},now:()=>0},Date:Clock,
 localStorage:{getItem(k){if(k==='tp-web-study-v1')return null;assert.equal(k,'tp-web-study-v2');return raw},setItem(k,v){assert.equal(k,'tp-web-study-v2');raw=v}}};
for(const file of ['card-reference','learning-depth','reading-deck','walkthrough','transfer','bridges','practice-prompts','curriculum','spread-lessons','chapter-cases','chapter-matrix','chapter-path','course','fresh-cases','studio-play','study','academy']){
 let code=source(file);
 if(file==='study')code=code.replace(/window\.Study=\{mount,summary[^\n]+;/,'$&window.L={roleNotes,suits,numbers,deck,label,refs,esc};');
 if(file==='academy')code=code.replace("if(s.book)where='resume';","window.Test={paperCards,closeReading,recognitionNames,openTask,appliedHands,finish,tableLesson,s,bank,task,review,act,reviewPlan,variantOf,expose,eligible,makeItems,allowed,begin,submit,ids,extraQuestion,profile,pins,trailTask,chapters,stageEnds,fieldnotes,transferCases,turningCases,tableCases,casesD,distinctScenes,caseAt,topicProblems,appliedC,stageProblems,stageScenes,reversalScenes,variantOf,concepts,recallView};return;");
 if(file==='academy')code=code.replace("save();report(k);","save();").replace('function draw(html,{','function draw(){return}function unused(html,{');
 vm.runInNewContext(code,context,{filename:file});
}
context.root={querySelector:()=>null,querySelectorAll:()=>[]};window.CampusMount({root:context.root,...window.L,learned:()=>false,legacyDue:()=>false});
const {s,bank,task,makeItems,allowed,begin,submit,ids,extraQuestion,profile}=window.Test;
const E=window.CampusEngine,{chapters,stageEnds,fieldnotes,trailTask,variantOf,reviewPlan,transferCases,turningCases,tableCases,casesD,distinctScenes,caseAt,topicProblems,stageProblems,stageScenes,reversalScenes,pins,act,review,concepts}=window.Test;
const {nodes}=window.CourseLine;
const normal=v=>E.form(v).replace(/[\p{P}\p{Z}\p{S}]/gu,'');
const practice=[],exams=[],matrix=[];
function separated(training,held){
 const keys=new Set(training.map(x=>normal(x.text)));
 const used=new Map();
 for(const row of held){
  const k=normal(row.text);
  assert(k.length>=6&&!keys.has(k),'practice leaked into '+row.id+' '+row.k);
  assert(!used.has(k),'same prompt: '+used.get(k)+' '+row.k);
  used.set(k,row.k+'/'+row.id);
 }
}
function item(it,k){
 const q=extraQuestion(it);
 assert(q);
 assert.equal(q.answers.filter(x=>x[1]).length,1);
 assert.equal(new Set(q.answers.map(x=>normal(x[0]))).size,q.answers.length);
 assert(q.answers.every(x=>normal(x[2])));
 exams.push({id:it.id,k,text:q.prompt});
}
assert.equal(new Set(ids).size,78);
const skipped=E.empty();
skipped.completed.w08=tick;
for(let j=0;j<7;j++)skipped.history.push({id:'w08',side:j<5?'u':'r',mode:'skip',at:tick-7+j});
assert(!window.CourseLine.introduced(skipped,'w08'));
assert.equal(skipped.completed.w08,tick);
assert(!E.profile(skipped,'w08').met);
assert.throws(()=>window.CourseLine.missing(['w08','x99'],()=>true),/未知/);
for(const id of ids){
 const node=nodes[id],f=fieldnotes[id],cases=bank[id].cases;
 assert(node.aim&&node.why&&node.foundation.every(x=>nodes[x].index<node.index));
 assert(f.hook&&f.why&&f.root&&f.trap&&f.example&&f.turn&&f.reverse&&f.links.length===3);
 assert.equal(pins(id).length,4);
 const add=text=>{assert(text);practice.push({id,text})};
 for(const str of [f.example,f.reverse,transferCases[id].scene,turningCases[id][0]])add(str);
 for(let i=0;i<21;i++){
  const q=task(id,i),v=task(id,variantOf(id,i));
  assert.equal(q.skill,v.skill);assert.equal(q.side,v.side);
  assert.notEqual(q.family,v.family);assert.notEqual(normal(q.prompt),normal(v.prompt));
  add(q.prompt);
 }
 for(const d of ['u','r']){
  for(const i of [1,2,4,6,8,9,10,11,12,13,14,15,16,17,18])for(let anchor=0;anchor<3;anchor++)
    add(trailTask(id,{i,d,anchor,step:i===12?4:i,mode:'course'}).prompt);
  for(let skill=2;skill<6;skill++){
   const pool=reviewPlan(id,d,skill);
   assert(pool.length>=2);
   for(const i of pool){const q=task(id,i);assert.equal(q.side,d);assert.equal(q.skill,skill)}
  }
 }
 assert.equal(cases.length,8);
 cases.forEach((old,n)=>{
  assert.deepEqual(old,caseAt({id,n}));
  const [spot,text,reason,rule]=caseAt({id,n,recast:true});
  assert.equal(spot,old[0]);
  assert(![window.L.label(id),...bank[id][n<4?'u':'r'].flat()].some(v=>normal(text).includes(normal(v))),id+' leaked answer');
  assert.equal(old[1]!==text,!!distinctScenes[id+'/'+n]);
  assert(pins(id)[spot]&&reason);exams.push({id,k:['A','MA','WA','LA','B','MB','WB','LB'][n],text});
 });
 const [spot,prompt]=topicProblems[id];
 assert(pins(id)[spot]);item({kind:'topic',id,n:4+spot},'T'+node.topic);
 assert.notEqual(prompt,extraQuestion({kind:'topic',id,n:spot}).prompt);
 const {closeReading}=window.Test;
 const targets=[
  [closeReading[id][0],window.L.label(id)],
  ...['u','r'].map(d=>concepts(id,d).map(g=>g[0])),
  [pins(id)[spot][2],pins(id)[spot][3]], [f.root,f.why],
  [f.turn,f.trap], [transferCases[id].scene,turningCases[id][0]]
 ];
 matrix.push({id,targets,name:window.L.label(id),...node,core:['u','r'].map(d=>concepts(id,d).map(g=>g[0])),root:f.root,
  question:prompt,evidence:pins(id)[spot].slice(2),activities:Array.from({length:21},(_,i)=>task(id,i).family)});
}
for(let stage=1;stage<=4;stage++){
 const k='S'+stage,group=makeItems(k);
 assert(group.every(x=>nodes[x.id].stage<=stage));
 for(const it of group){
  const req=window.Test.paperCards({k},it);
  assert(req.includes(it.id)&&req.every(id=>nodes[id].stage<=stage),'untaught comparison '+stage+'/'+it.id);
 }
 for(const q of group)if(['structure','situation'].includes(q.kind))item({...q,recast:q.id==='m21'},k);
 for(const [id,n]of reversalScenes[stage-1]){
  assert(nodes[id].stage<=stage);item({id,n,kind:'direction'},k);
 }
}
for(const it of makeItems('C')){
 assert(it.n>=24);item(it,'C');
 const old=extraQuestion({...it,n:it.n-24}),q=extraQuestion(it);
 assert.notEqual(normal(q.prompt),normal(old.prompt));
 assert.equal(q.skill,old.skill);assert.equal(q.side,old.side);assert.equal(q.answers.length,old.answers.length);
}
for(const [j,t]of tableCases.entries()){
 const desk=window.CoursePractice[j];assert.equal(t.topic,desk.topic);
 for(const key of ['demo','guide','solo','repair']){
  const q=t[key];
  assert.equal(q.cards.length,t.positions.length);
  assert(q.cards.every(c=>desk.requires.includes(c.slice(0,3))));
  practice.push({id:t.id,text:q.question});
 }
}
for(const [j,[text,id]]of casesD.entries()){
 assert.equal(window.Test.openTask({n:j}).story,text);
 exams.push({id,text,k:'D-legacy'});
}
for(const [j,it] of makeItems('D').entries()){
 const q=window.Test.openTask(it);
 assert.equal(q.cards.length,[2,3,3,5,10][j]);
 assert.equal(q.cards.length,q.layout.positions.length);
 assert.equal(q.cards.length,q.layout.grid.length);
 assert(q.cards.every(c=>ids.includes(c.slice(0,3)))&&q.cards.some(c=>c.endsWith('r')));
 assert.equal(it.id,q.cards[0].slice(0,3));assert.equal(it.d,q.cards[0].endsWith('r')?'r':'u');
 assert.equal(q.free,j===1);
 exams.push({id:it.id,text:q.story,k:'D'+(j+1)});
}
assert.equal(new Set(matrix.map(m=>m.targets[0][0])).size,78);
assert(!allowed('T0')&&!allowed('S1')&&!allowed('A')&&!allowed('D')&&allowed('I'));
for(const [j,unit] of tableCases.entries()){
 window.Test.tableLesson(j);
 assert.equal(s.returnTask.kind,'table');
 assert.equal(s.returnTask.ref,String(j));
 assert(!s.activeTable&&s.returnTask.cards.length===unit.demo.cards.length);
 for(const missing of unit.demo.cards){
  const key=missing.slice(0,3);
  assert.deepEqual([...window.CourseLine.missing(unit.demo.cards,id=>id!==key)],[key]);
 }
 act('cancelTask','');
}
for(const card of ids){
 const t='T'+nodes[card].topic,stage='S'+nodes[card].stage;
 const find=k=>makeItems(k).find(it=>it.id===card&&it.kind==='recall');
 assert.notEqual(find(t).d,find(stage).d);
 for(const ref of ['review','train','flash','coach']){
  const v=ref==='train'?card+'-9':card+'-r'+(ref==='review'?'-4':'');
  act(ref,v);
  assert.equal(s.returnTask.kind,ref);assert(!s.activity);
  delete s.returnTask;
 }
}
for(const [t,chapter]of chapters.entries()){
 const own=chapter.ids;
 for(const id of own)s.completed[id]=tick;
 assert(allowed('T'+t));
 for(const id of own){
  const pool=window.Test.recognitionNames(id,'T'+t);
  assert.equal(new Set(pool).size,4);assert(pool.every(x=>s.completed[x]));
 }
 for(const id of own)delete s.completed[id];
}
assert(!s.history.length&&!s.spent.length&&!s.runs.length);

separated(practice,exams);
assert.throws(()=>separated(practice,[{...exams[0],text:practice[0].text+'。'}]),/practice leaked/);
assert.throws(()=>separated(practice,[...exams,exams[0]]),/same prompt/);
const state=E.empty(),at=Date.UTC(2026,1,1),id='s06';
state.completed[id]=at;
const check=()=>E.profile(state,id);
function record(side,skill,family,days,ok=true){
 E.record(state,{id,side,skill,at:at+days*E.day,mode:'test',ok,family,assessment:'scene',proof:skill===5,certified:true});
}
for(const d of ['u','r']){
 record(d,1,'first',0);record(d,1,'later',7);record(d,5,'scene',7);
}
assert(check().stable&&!check().integrated);
for(const d of ['u','r'])for(const skill of [0,2,4])record(d,skill,'other',7);
assert(!check().integrated&&check().gaps.every(x=>x.skill===3));
record('u',3,'structure',8);assert(check().integrated);
record('r',2,'other-case',9,false);assert(!check().integrated&&!check().usage);
// A failed structure recall must have an independent recovery path after a delay.
act('train','s06-12');assert.equal(s.returnTask.kind,'train');assert(!s.activity);
s.completed.s06=tick;act('resumeTask','');assert(!s.returnTask&&s.activity);
context.root.querySelectorAll=()=>[{value:'水'}];act('structureTry','');
assert(s.mistakes.s06u3);tick+=2*E.day;origin=tick;
review('s06','u',3);
assert(!s.activity.drill,"only a guided drill is reachable");const recovery=task('s06',s.activity.i);
assert(recovery.keys&&recovery.prompt!==task('s06',12).prompt,'no unaided recovery after a miss');
context.root.querySelectorAll=()=>[{value:'6'}];act('structureTry','');
assert(s.history.at(-1).valid&&s.history.at(-1).ok&&!s.mistakes.s06u3);
for(const card of ids){
 const q=task(card,21);
 assert(q.derive&&q.keys.length&&q.answers.filter(x=>x[1]).length===1);
 assert(!q.prompt.includes(window.L.label(card)),'name leaked: '+card);
}

// Use the shipped course backup validator, including the old answer
// shapes, instead of checking a second test-only serialization.
window.location=context.location;window.DrawState={day:()=>'2026-01-01'};
vm.runInNewContext(source('backup').replace(' function courseControls(', ' w.validateForTest=raw=>validateCourse(courseFile(raw));function courseControls('),context,{filename:'backup'});
function backup(){
 const bytes=E.encode(s);assert.equal(E.encode(window.validateForTest(bytes)),bytes);
}
context.root.querySelectorAll=()=>[];
const fresh=()=>{for(const k of Object.keys(s))delete s[k];Object.assign(s,E.empty());origin=tick+=E.day*2;raw=context.localStorage.getItem('tp-web-study-v2')};
function paper(k,respond){
 begin(k);assert(s.book?.k===k,k);backup();
 while(s.book.pos<s.book.items.length){
  if(s.book.rest)act('paperContinue','');
  const j=s.book.pos,it=s.book.items[j];respond(it,j);
  assert.equal(s.book.pos,j+1,k);
 }
 backup();submit();assert(!s.book);backup();tick+=2*E.day;origin=tick;
}
fresh();
paper('I',(it,j)=>{
 if(!j){act('paperBlank','');s.book.pick=0;act('paperConfirm','');return}
 context.root.querySelectorAll=()=>[{value:window.L.label(it.id)},{value:'甲'},{value:'乙'}];
 act('paperName','');
});
assert(!s.history.length&&!Object.keys(s.touches).length&&!Object.keys(s.mistakes).length&&!allowed('T0'));
context.root.querySelectorAll=()=>[];
for(const [idx,{ids:group}]of chapters.entries()){
 for(const id of group)s.completed[id]=tick;
 paper('T'+idx,(it,j)=>{
  if(it.kind==='recall'){
   assert(it.names.every(id=>s.completed[id]));
   if(!j){
    context.root.querySelectorAll=()=>[window.L.label(it.id),...concepts(it.id,it.d).slice(0,2).map(x=>x[0])].map(value=>({value}));
    s.book.outside=true;act('paperName','');context.root.querySelectorAll=()=>[];
   }else{act('paperBlank','');s.book.pick=2;act('paperConfirm','')}
  }else act('paperSkip','');
 });
 const first=s.runs.at(-1).results[0];
 assert(first.outside&&first.assisted&&first.points===0&&!first.proof);
}
for(const k of ['S1','S2','S3','S4','C','D','A','B','MA','MB','WA','WB','LA','LB']){
 if(k[0]==='W'||k[0]==='L')origin=tick+=31*E.day;
 paper(k,(it,j)=>{
  if(k==='D'){
   context.root.querySelectorAll=()=>[{value:'同一位置在另一情境需要重看证据'}];
   act('paperOpen','');context.root.querySelectorAll=()=>[];
  }else act('paperSkip','');
 });
}
assert(!s.history.some(e=>e.valid));
assert.equal(s.runs.find(x=>x.k==='D').results.length,5);
const wrong=JSON.parse(JSON.stringify(s));wrong.runs.find(x=>x.k==='D').results[1].d='u';
assert.throws(()=>window.validateForTest(E.encode(wrong)),/invalid backup/);
fresh();for(const id of ids)s.completed[id]=tick;
begin('T0');const draft=s.book,first=draft.items[0];
draft.draft=['未答完','',''];delete s.completed[first.id];act('resume','');backup();
assert(!s.book&&s.heldBook===draft&&s.returnTask.kind==='paper');
s.completed[first.id]=tick;act('resumeTask','');backup();
assert(s.book===draft&&s.book.outside&&s.book.draft[0]==='未答完');
if(process.argv.includes('--matrix'))console.log(JSON.stringify({matrix,practice,exams}));
else console.log('Checked dependencies, task alternatives, prerequisites, exact leakage, legacy score shapes and negative controls:',matrix.length,'cards,',exams.length,'prompts');
