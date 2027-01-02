// File transport only. Never inspect course progress on an ordinary records visit.
((w)=>{
 'use strict';
 const D=w.DrawState, studyKey=w.location.pathname.startsWith('/alpha-1216/')?'tp-studio-study-v1':'tp-web-study-v1';
 const keys=[D.key,studyKey];
 const format='tarot-pocket-web', maxBytes=20*1024*1024;
 const cardIds=new Set(w.TAROT_READING_DECK.cards.map(c=>c.id));
 const object=x=>x!==null&&typeof x==='object'&&!Array.isArray(x);
 const text=x=>typeof x==='string', list=(x,f)=>Array.isArray(x)&&x.every(f);
 const strings=x=>list(x,text),unique=x=>new Set(x).size===x.length;
 const validDate=x=>text(x)&&/^\d{4}-\d\d-\d\d$/.test(x)&&D.day(new Date(x+'T12:00:00'))===x;
 const check=ok=>{if(!ok)throw Error('invalid backup')};
 const empty=()=>({drafts:{},daily:null,history:[],saved:[]});
 function safeTree(v,level=0){
  check(level<25);
  if(object(v)||Array.isArray(v)){
   for(const [k,item] of Object.entries(v)){
    check(!['__proto__','prototype','constructor'].includes(k)&&!/[<>]/.test(k));
    safeTree(item,level+1);
   }
  }else if(text(v))check(!/[<>]/.test(v));
  else if(typeof v==='number')check(Number.isFinite(v));
 }
 function reading(a,n){
  check(object(a)&&a.contextVersion===1&&[a.headline,a.story,a.action,a.focus].every(text)&&strings(a.links));
  check(list(a.positions,p=>object(p)&&[p.label,p.core,p.text,p.role,p.insight,p.lead,p.opposite].every(text))&&a.positions.length===n);
  const d=a.depth;
  check(object(d)&&d.version===2&&[d.heading,d.last,d.closing].every(text)&&strings(d.body));
  check(list(d.positions,items=>list(items,b=>object(b)&&text(b.label)&&text(b.text)&&(!('more' in b)||strings(b.more))))&&d.positions.length===n);
 }
 function table(row,draft){
  check(object(row)&&text(row.id)&&Object.hasOwn(D.scenes,row.id)&&validDate(row.date));
  check(text(row.uid)&&/^[a-z0-9]+-[a-z0-9]+$/.test(row.uid)&&Number.isSafeInteger(row.at)&&row.at>0);
  check(text(row.lens)&&D.newLens(row.id,row.lens)===row.lens);
  if('labels' in row){
   const count=({sc05:2,sc12:2,sc16:2,sc21:3})[row.id];
   check(count&&strings(row.labels)&&row.labels.length===count&&row.labels.every(s=>s.length<=20&&s===s.trim()&&!/[\u0000-\u001F\u007F-\u009F]/.test(s)));
  }
  const n=D.size(row.id),cards=draft?row.pool:row.cards;
  check(list(cards,c=>object(c)&&cardIds.has(c.id)&&typeof c.reversed==='boolean'));
  check(cards.length===(draft?78:n)&&unique(cards.map(c=>c.id)));
  if(!draft){
   check(typeof row.manual==='boolean');
   if(row.id==='day')check(!row.manual&&!row.reading);
   else reading(row.reading,n);
   return;
  }
  check(!row.manual&&['shuffling','cut','cutting','pick','reveal'].includes(row.phase));
  check(list(row.picked,i=>Number.isInteger(i)&&i>=0&&i<78)&&unique(row.picked));
  check(row.phase==='reveal'?row.picked.length===n:row.phase==='pick'?row.picked.length<n:!row.picked.length);
  if(row.view!=null)check(['precise','overview'].includes(row.view.mode)&&Number.isFinite(row.view.center)&&Number.isFinite(row.view.zoom));
  if('cutIndex' in row)check([0,1,2].includes(row.cutIndex));
  if('motionRemaining' in row)check(Number.isFinite(row.motionRemaining)&&row.motionRemaining>=0&&row.motionRemaining<=5000);
 }
 function validate(data){
  safeTree(data);
  check(object(data)&&data.format===format&&data.version===1&&validDate(data.date));
  const {draw,study}=data;
  check(object(draw)&&object(draw.drafts)&&Array.isArray(draw.history));
  check(list(draw.saved,id=>cardIds.has(id))&&unique(draw.saved));
  const ids=[];
  for(const r of draw.history){table(r,false);check(r.id!=='day');ids.push(r.uid)}
  if(draw.daily!==null){table(draw.daily,false);check(draw.daily.id==='day'&&!draw.drafts.day);ids.push(draw.daily.uid)}
  check(Object.keys(draw.drafts).filter(id=>id!=='day').length<=1);
  for(const [id,r] of Object.entries(draw.drafts)){table(r,true);check(id===r.id);ids.push(r.uid)}
  check(unique(ids));
  if(study!==null){
   check(object(study)&&object(study.rows));
   for(const [k,v] of Object.entries(study.rows))check(cardIds.has(k)&&object(v)&&(!v.run||object(v.run)));
   for(const k of ['cases','seen'])if(k in study)check(list(study[k],Number.isSafeInteger));
   if('units' in study)check(strings(study.units));
   if('memory' in study)check(object(study.memory));
  }
  return data;
 }
 const read=()=>keys.map(k=>localStorage.getItem(k));
 function loadPair([a,b]){
  return validate({format,version:1,date:D.day(),draw:a===null?empty():JSON.parse(a),study:b===null?null:JSON.parse(b)});
 }
 function restore(data,before){
  // Read again after confirmation: a second tab may have finished a draw.
  const now=read();
  if(now.some((x,i)=>x!==before[i]))return '其他页面刚刚更新了记录，请重新确认。';
  const current=loadPair(now).draw,today=D.day(),incoming=data.draw;
  const own=current.daily?.date===today||current.drafts.day?.date===today;
  const day=own?current:incoming;
  const draw={...incoming,drafts:{...incoming.drafts},daily:day.daily?.date===today?day.daily:null};
  delete draw.drafts.day;
  if(!draw.daily&&day.drafts.day?.date===today)draw.drafts.day=day.drafts.day;
  const next=[JSON.stringify(draw),data.study===null?null:JSON.stringify(data.study)];
  const write=(i,v)=>v===null?localStorage.removeItem(keys[i]):localStorage.setItem(keys[i],v);
  const delta=i=>(next[i]?.length||0)-(now[i]?.length||0);
  const changed=[];
  try{
   // Free space first. Each individual Storage operation is atomic.
   for(const i of [0,1].sort((a,b)=>delta(a)-delta(b))){
    if(now[i]===next[i])continue;
    write(i,next[i]);changed.push(i);
   }
  }catch{
   try{for(const i of changed.reverse())write(i,now[i])}
   catch{return '恢复中断，原记录未能完整还原。请保留备份文件，检查存储权限。'}
   return '操作未完成，原记录已保留。请检查浏览器存储空间。';
  }
  return '';
 }
 // The course file is independent of the historical two-key backup above.
 // Neither opening records nor expanding the panel reads the course store.
 const courseKey=studyKey.replace(/1$/,'2'),courseFormat='tarot-pocket-course';
 const courseFile=snapshot=>({format:courseFormat,version:2,origin:location.origin,scope:courseKey,date:D.day(),snapshot});
 function fields(x,required,optional=''){
  const must=required?required.split(' '):[],allowed=must.concat(optional.split(' ').filter(Boolean));
  check(object(x)&&must.every(k=>Object.hasOwn(x,k))&&Object.keys(x).every(k=>allowed.includes(k)));
 }
 const index=(n,size)=>Number.isInteger(n)&&n>=0&&n<size;
 const time=n=>Number.isSafeInteger(n)&&n>=0&&n<=8640000000000000;
 const bool=v=>typeof v==='boolean';
 const side=d=>d==='u'||d==='r';
 const words=(x,size)=>text(x)&&x.length<=size;
 const terms=a=>list(a,x=>words(x,28))&&a.length===3;
 const permutation=(a,n)=>list(a,i=>index(i,n))&&a.length===n&&unique(a);
 const coordinate=r=>cardIds.has(r.id)&&side(r.side)&&index(r.skill,6);
 const quizSize=i=>i>=8&&i<=16||i===21||i===22?4:3;
 const paper=k=>text(k)&&/^(?:T(?:[0-9]|1[0-6])|S[1-4]|[MWL]?[AB]|[ICD]|D5)$/.test(k);
 const reserve=k=>({A:0,B:4,MA:1,MB:5,WA:2,WB:6,LA:3,LB:7})[k];
 const aids=a=>list(a,s=>words(s,32))&&a.length===6;
 const same=(a,b)=>a.length===b.length&&a.every((x,i)=>x===b[i]);
 const validFamily=(f,id)=>{
  if(!words(f,64))return false;
  const [p,k,d,t,...tail]=f.split('/');
  if(tail.length)return false;
  if(p==='paper2')return paper(k)&&d===id&&['recall','topic','structure','direction','situation','fixed','open'].includes(t);
  if(k!==id)return false;
  if(p==='practice')return ['image','sign','twins','match','position','situation','turn','lab','topic'].includes(d)&&!!t&&/^[A-Za-z0-9_-]{1,24}$/.test(t);
  if(p==='flash2')return side(d)&&['name','detail'].includes(t);
  if(t!==undefined)return false;
  if(p==='trail1')return ['links','root','u','r','transfer','contrast','spot','derive'].includes(d);
  if(p==='portrait')return side(d);
  return p==='studio2'?/^(?:[0-9]|1[01])$/.test(d):p==='supplement2'?/^(?:1[2-9]|2[0-2])$/.test(d):
   ['reserve2','case-recall'].includes(p)&&/^[0-7]$/.test(d);
 };
 function grade(g,values){
  fields(g,'named hit count points pending');
  check(bool(g.named)&&bool(g.pending)&&list(g.hit,i=>i===-1||index(i,3))&&g.hit.length===(values?.length?2:0));
  check(g.count===new Set(g.hit.filter(i=>i>=0)).size&&g.points===Number(g.named)+g.count);
 }
 const drills=[1,2,4,6,8,9,10,11,12,13,14,15,16,17,18];
 const pairStep=i=>i===6||i===8;
 const trailSize=i=>[4,9,11,12,14].includes(i)?4:drills.includes(i)?3:0;
 function selected(t,done,typed){
  const n=trailSize(t.i),pair=pairStep(t.i);
  check(index(t.anchor,3)&&bool(t.hint)&&list(t.picks,k=>index(k,n)));
  if(pair)check(permutation(t.targets,3)&&t.picks.length<=3&&(!done||t.picks.length===3));
  else check(!('targets' in t)&&unique(t.picks)&&(t.i===10||t.picks.length<=1));
  if(typed)check(t.i===4&&t.picks.length===0&&done);
  if(done)check(n>0&&(typed||t.picks.length>0));
 }
 function checkpoint(t){
  fields(t,'i step d mode anchor picks order hint choices','targets done ok draft given visualOrder point visual reviewSkill story');
  check(index(t.i,19)&&index(t.step,19)&&side(t.d)&&bool(t.choices)&&['course','repair','review','again'].includes(t.mode));
  const derive=t.step===4&&t.d==='u';
  check(t.mode==='course'?(t.i===t.step&&t.step<=10||derive&&t.i===12):drills.includes(t.i)&&drills.includes(t.step));
  if(t.mode==='review')check(t.step===t.i&&t.i<15);
  if(t.mode==='repair'||t.mode==='again')check(({1:14,2:11,4:12,6:15,8:16,9:17,10:18,11:2,12:4,13:9,14:1})[t.step]===t.i||t.mode==='repair'&&derive&&t.i===11);
  check(t.mode!=='repair'||t.step<=10);
  if('story' in t)check(t.story===true&&derive&&t.i===12&&t.mode==='repair');
  if('reviewSkill' in t){
   check(t.mode==='review'&&[2,3,4,5].includes(t.reviewSkill));
   check((t.reviewSkill===2?[2,11]:t.reviewSkill===3?[4,12]:[6,8,9,13]).includes(t.i));
  }
  check(permutation(t.order,trailSize(t.i)));
  check(('done' in t||'ok' in t)?t.done===true&&bool(t.ok):true);
  for(const k of ['draft','given'])if(k in t)check(t.i===4&&words(t[k],20));
  if(t.i===9){
   check(permutation(t.visualOrder,4));
   if('point' in t)check(t.choices&&index(t.point,4));
   if('visual' in t)check(index(t.visual,4)&&t.point===t.visual);
   else check(!t.done&&!t.picks.length);
  }else check(!('visualOrder' in t||'point' in t||'visual' in t));
  selected(t,!!t.done,'given' in t);
 }
 function activity(a){
  check(object(a)&&cardIds.has(a.id));
  if(a.kind==='lesson'){
   fields(a,'kind id page pin','drill');if('drill' in a)checkpoint(a.drill);check(index(a.page,4)&&index(a.pin,4));
  }else if(a.kind==='coach'){
   fields(a,'kind id d step');check(side(a.d)&&index(a.step,4));
  }else if(a.kind==='flash'){
   fields(a,'kind id d skill cue','reveal write terms grade');
   fields(a.cue,'kind family');
   check(side(a.d)&&index(a.skill,2)&&['picture','detail','name'].includes(a.cue.kind));
   check(a.cue.family===(a.cue.kind==='picture'?'portrait/'+a.id+'/'+a.d:'flash2/'+a.id+'/'+a.d+'/'+a.cue.kind));
   if('grade' in a||'terms' in a){check(a.reveal===true&&terms(a.terms));grade(a.grade,a.terms)}
  }else{
   fields(a,'kind id i flow retry write cueOrder order picks hint','targets done ok alternate linked given spot');
   const i=a.i,n=quizSize(i);
   check(a.kind==='quiz'&&index(i,23)&&['','picture','structure','story','reverse'].includes(a.flow));
   if(i>=21)check(!a.flow);
   check(bool(a.retry)&&bool(a.write)&&permutation(a.order,n)&&permutation(a.cueOrder,3)&&index(a.hint,4));
   check(i===8?permutation(a.targets,4):!('targets' in a));
   check(list(a.picks,k=>index(k,n))&&unique(a.picks)&&([8,10,11].includes(i)||a.picks.length<=1));
   if('spot' in a)check(i>=5&&i<=7&&index(a.spot,3));
   if('given' in a)check([12,14,21,22].includes(i)&&words(a.given,256)&&a.done);
   if(a.done){
    check(bool(a.ok)&&('given' in a||a.picks.length>0));
    if([8,10].includes(i))check(a.picks.length===4);
    if(i>=5&&i<=7)check(index(a.spot,3));
   }
  }
  for(const k of ['reveal','write','done','ok','alternate','linked'])if(k in a)check(bool(a[k]));
 }
 // Storage version 2 binds each answer to its actual item, never an arbitrary
 // property or a raw DOM value. A checksum alone cannot enforce those bounds.
 const fixed='w01 w08 c02 c08 s03 s06 p07 p02 m01 m08 m12 m21 p08 c05 s11 p12 w10 c04 s02 p04 w03 c06 s10 p05'.split(' ');
 const focusByCard={c05:6,p08:4,w08:7,s03:5,m00:6,w01:5,c01:7,s01:4,p01:7,w02:5,w03:4,w04:6,w06:5,c02:4,c03:6,c06:7,c09:6,c10:4,p02:7,p03:5,p06:6,p04:5,p05:7,p07:4,p09:7,p10:5,w10:4,w05:6,w07:5,w09:4,s05:6,s07:7,c04:6,c07:4,s02:7,s08:5,s09:6,s04:5,s06:7,c08:4,s10:7,w11:5,c11:4,s11:6,p11:5,p12:4,c12:6,w12:7,s12:6,s13:4,c13:7,w13:5,p13:6,p14:5,w14:7,c14:4,s14:7,m01:5,m02:4,m03:6,m04:5,m05:4,m06:6,m07:7,m08:6,m09:4,m10:7,m11:5,m12:6,m13:5,m14:7,m15:4,m16:7,m17:5,m18:4,m19:6,m20:5,m21:4};
 const structureByStage=['w04','s01','c03','p06','s12','p13','m11','m17'];
 const diagnostic=['c05','p08','w08','s03','m00','c02'],openCases=['s02','c05','w10','p02','w08','p03','m14','p06'];
 const turns=['w02 c01 m00 w03','w09 s02 s06 p07','c11 w13 p12 c13','m16 m08 m02 m12'];
 const situations=[['p08','c05'],['s08','p04'],['w11','s13'],['m14','m21']];
 function itemSize(k,it){
  const {id,d,kind,n,family}=it;
  check(cardIds.has(id)&&side(d)&&Number.isInteger(n));
  if('recast' in it)check(it.recast===true&&(kind==='reserved'&&['w13/0','s03/2','w14/3','m18/3','w12/1','w08/3','m15/4'].includes(id+'/'+n)||
   kind==='situation'&&id==='m21'));
  check(family===(kind==='reserved'?'reserve2/'+id+'/'+n:'paper2/'+k+'/'+id+'/'+kind));
  if(k==='I')check(kind==='recall'&&diagnostic.includes(id)&&d===(diagnostic.indexOf(id)%2?'r':'u')&&(n===-1||n===6));
  else if(k==='D'||k==='D5')check(kind==='open'&&index(n,8)&&openCases[n]===id&&d===(n===4?'r':'u'));
  else if(k==='C'){
   const i=n%24;
   check(kind==='fixed'&&index(n,48)&&fixed[i]===id&&d===(i>=16&&i<20?'r':'u'));
   return i<8||i>=12&&i<16?4:3;
  }else if(k[0]==='T')check(kind==='recall'?(n===-1&&d==='u'||n===0||n===5):kind==='topic'&&d==='u'&&(n===-1||index(n,4)||focusByCard[id]===n));
  else if(k[0]==='S'){
   if(kind==='situation'){check(situations[k[1]-1][n-19]===id&&d==='r');return 3}
   check(['recall','structure','direction'].includes(kind)&&(d===(kind==='direction'?'r':'u')||kind==='recall'&&n===Number(k[1]))&&(n===-1||
    kind==='direction'&&index(n,4)&&turns[k[1]-1].split(' ')[n]===id||
    kind==='recall'&&n===Number(k[1])||
    kind==='structure'&&Math.floor(n/2)===k[1]-1&&structureByStage[n]===id));
   if(kind==='structure'&&id[0]==='m')return 3;
  }else check(kind==='reserved'&&reserve(k)===n&&d===(n>=4?'r':'u'));
  return 4;
 }
 function roster(k,items){
  check(paper(k)&&Array.isArray(items)&&items.length>0&&items.length<=84);
  check(unique(items.map(it=>it.family)));
  const size={I:6,D:items[0].n===0?3:5,D5:5,C:24,S1:19,S2:47,S3:63,S4:84}[k];
  if(size)check(items.length===size);
  else if(k[0]==='M')check(items.length<=78);
  else if(k[0]==='T')check(items.length>=8&&items.length<=12);
  else check(items.length===78);
  if(k==='D'||k==='D5')check(items.every((x,i)=>x.n===i+(size===3?0:3)));
  if(k[0]==='S'||k[0]==='T'){
   const recall=items.filter(it=>it.kind==='recall').map(it=>it.id),extra=items.filter(it=>it.kind!=='recall').map(it=>it.id);
   check(unique(extra)&&extra.every(id=>recall.includes(id))&&(k[0]==='T'?extra.length>=4&&extra.length<=6:extra.length===6));
  }
 }
 function answer(a,it,n,result,valid){
  const {kind}=it;
  fields(a,'at help outside'+(result?' id d family kind n previous':''),
   'skipped identified terms recalledAt choice concept answer'+(result?' g points assisted proof disputed correct marks recast'+(kind==='open'?' review':''):''));
  check(time(a.at)&&aids(a.help)&&bool(a.outside));
  if(result)check(time(a.previous));
  if('skipped' in a)check(a.skipped===true&&!['terms','answer','choice','identified'].some(k=>k in a));
  if('answer' in a)check(kind==='open'&&words(a.answer,1800));
  if('identified' in a)check(kind==='recall'&&cardIds.has(a.identified)&&(result||it.names.includes(a.identified)));
  if('choice' in a)check(index(a.choice,n)&&!['open','recall'].includes(kind));
  if('concept' in a)check(kind==='reserved'&&index(a.concept,4)&&'choice' in a);
  if('recalledAt' in a)check(kind==='reserved'&&time(a.recalledAt));
  if('terms' in a)check(['recall','reserved'].includes(kind)&&(terms(a.terms)||kind==='reserved'&&Array.isArray(a.terms)&&!a.terms.length));
  if(!a.skipped)check(kind==='open'?!!a.answer:kind==='recall'?!!a.terms!==!!a.identified:kind==='reserved'?a.terms&&time(a.recalledAt):'choice' in a);
  if(!result)return;
  if(kind!=='open')check(!('marks' in a));
  if(kind==='open'||a.identified||!['recall','reserved'].includes(kind))check(!['g','assisted','proof','disputed'].some(k=>k in a));
  if(!a.identified&&['open','recall','reserved'].includes(kind))check(!('correct' in a));
  if(kind==='open'||!['recall','reserved'].includes(kind))check(!('points' in a));
  if(kind==='open'){
   check(Array.isArray(a.marks)&&a.marks.length<=2);
   const rating=(m,phase)=>{
    fields(m,phase?'scores why phase':'scores why');
    check(list(m.scores,i=>index(i,3)||!!phase&&i===null)&&m.scores.length===5&&words(m.why,480));
    check(phase?m.phase===phase:m.why.trim());
   };
   for(const m of a.marks)rating(m);
   if('review' in a){
    const r=a.review;
    fields(r,'','self third draft selfDraft');
    check(valid&&!a.outside&&!a.skipped&&a.answer?.trim()&&Object.keys(r).length);
    const votes=a.marks.map(m=>w.CampusEngine.rubric(m.scores).pass);
    const split=votes.length===2&&votes[0]!==votes[1];
    if('self' in r)rating(r.self);
    if('selfDraft' in r){check(!('self' in r));rating(r.selfDraft,'self')}
    if('third' in r){check(split);rating(r.third)}
    if('draft' in r){
     check(!('third' in r)&&(votes.length<2||split));
     rating(r.draft,['first','second','third'][votes.length]);
    }
   }
  }else if(a.identified||!['recall','reserved'].includes(kind)){
   check(bool(a.correct)&&(!a.identified||a.points===0&&a.correct===(a.id===a.identified)));
  }else{
   grade(a.g,a.terms);
   if(!a.terms?.[0])check(!a.g.named);
   if(!a.terms?.slice(1).some(Boolean))check(a.g.count===0);
   check(bool(a.assisted)&&bool(a.proof)&&bool(a.disputed)&&a.points===(a.assisted?0:a.g.points));
   if(a.proof)check(kind==='reserved'&&a.points===3&&!a.disputed&&a.concept!==undefined&&a.concept===a.choice);
  }
 }
 function book(b,spent){
  fields(b,'k items pos started valid legacy answers','outside rest draft first identify recalledAt cue pick');
  roster(b.k,b.items);
  check(time(b.started)&&bool(b.valid)&&text(b.legacy)&&/^[0-9a-z]{1,7}$/.test(b.legacy));
  check(Array.isArray(b.answers)&&b.pos===b.answers.length&&b.pos<=b.items.length);
  for(const k of ['outside','rest','identify'])if(k in b)check(bool(b[k]));
  for(const [j,it] of b.items.entries()){
   fields(it,'id d kind n family order','names meanings seen previous help recast');
   const n=itemSize(b.k,it);
   check(permutation(it.order,n));
   check(it.kind==='recall'?list(it.names,id=>cardIds.has(id)&&(id[0]===it.id[0]||/^[TS]/.test(b.k)&&(it.n>=0||j<b.pos&&b.answers[j]?.identified||j===b.pos&&b.identify)))&&it.names.length===4&&unique(it.names)&&it.names.includes(it.id):!('names' in it));
   check(it.kind==='reserved'?permutation(it.meanings,4):!('meanings' in it));
   if('seen' in it){
    check(j<=b.pos&&time(it.seen)&&time(it.previous)&&aids(it.help));spent.push(it.family);
   }else check(j>=b.pos&&!('previous' in it)&&!('help' in it));
   if(j<b.pos){answer(b.answers[j],it,n,false);check(same(it.help,b.answers[j].help))}
  }
  const it=b.items[b.pos];
  if('first' in b||'recalledAt' in b)check(it?.kind==='reserved'&&time(b.recalledAt)&&(terms(b.first)||Array.isArray(b.first)&&!b.first.length));
  if('cue' in b)check(b.first&&index(b.cue,4));
  if(b.identify)check(it?.kind==='recall');
  if('pick' in b)check(it&&index(b.pick,it.order.length)&&(b.identify||b.first||!['recall','reserved','open'].includes(it.kind)));
  if('draft' in b)check(it&&Array.isArray(b.draft)&&(!b.draft.length||(it.kind==='open'?b.draft.length===1&&words(b.draft[0],1800):['recall','reserved'].includes(it.kind)&&terms(b.draft))));
 }
 function validateCourse(file){
  fields(file,'format version origin scope date snapshot');
  check(file.format===courseFormat&&file.version===2&&file.origin===location.origin&&file.scope===courseKey&&validDate(file.date));
  check(words(file.snapshot,5*1024*1024));
  const E=w.CampusEngine,s=E.decode(file.snapshot);
  // Round-trip also rejects trailing payloads, ambiguous keys and noncanonical snapshots.
  check(E.encode(s)===file.snapshot);
  safeTree(s);
  fields(s,'v plan completed last touches mistakes history spent runs book activity checks lastSeen','intro help bypass bypassAt queueDay queueCount parked skipped activeTable tables recovered pathAfter anchor practice workshops returnTask heldBook');
  if('returnTask' in s){
   const r=s.returnTask;
   fields(r,'kind ref cards');
   check(list(r.cards,id=>cardIds.has(id))&&r.cards.length&&unique(r.cards));
   check(words(r.ref,40)&&/^[a-zA-Z0-9_-]+$/.test(r.ref));
   const [id,d,skill,...more]=r.ref.split('-');
   if(r.kind==='paper')check(paper(r.ref)&&s.heldBook?.k===r.ref);
   else if(r.kind==='table')check(/^[0-4]$/.test(r.ref));
   else if(r.kind==='chapter')check(/^(?:[0-9]|1[0-9]|2[01])$/.test(r.ref));
   else if(r.kind==='unit')check(['begin','duo','turn','eights','roles','lead','together','solo','ask','practice'].includes(r.ref));
   else if(r.kind==='guide')check(/^[a-zA-Z][a-zA-Z0-9_-]*$/.test(r.ref));
   else{
    check(cardIds.has(id)&&r.cards.includes(id)&&!more.length);
    if(r.kind==='restore')check(!d&&r.ref===id);
    else if(r.kind==='train')check(index(+d,23)&&skill===undefined);
    else check(side(d)&&(r.kind==='review'?index(+skill,6):['flash','coach'].includes(r.kind)&&skill===undefined));
   }
  }
  if('workshops' in s)check(list(s.workshops,x=>{
   fields(x,'at chapter step cards variant ok retry');
   return time(x.at)&&index(x.chapter,5)&&index(x.step,40)&&x.cards.length>0&&x.cards.length<=10&&
    list(x.cards,k=>cardIds.has(k))&&words(x.variant,24)&&/^[a-zA-Z0-9_-]+$/.test(x.variant)&&bool(x.ok)&&bool(x.retry);
  }));
  if('anchor' in s)check(cardIds.has(s.anchor)&&s.parked?.[s.anchor]?.a?.id===s.anchor);
  if('practice' in s){
   const p=s.practice;
   fields(p,'rows','seen cases units memory focus last chapter');
   check(object(p.rows));
   for(const [id,row] of Object.entries(p.rows)){
    check(cardIds.has(id)&&object(row)&&(!row.run||object(row.run)));
    if('due' in row)check(time(row.due));
   }
   for(const k of ['seen','cases'])if(k in p)check(list(p[k],n=>Number.isSafeInteger(n)&&n>=2)&&unique(p[k]));
   if('units' in p)check(list(p.units,u=>['begin','duo','eights','turn','ask','roles','lead','together','solo'].includes(u))&&unique(p.units));
   if('memory' in p)check(object(p.memory));
   for(const k of ['focus','last'])if(k in p)check(p[k]===''||cardIds.has(p[k]));
   if('chapter' in p)check(index(p.chapter,17));
  }
  fields(s.checks,'');check(time(s.last));
  if('intro' in s)check(bool(s.intro));
  if('bypass' in s||'bypassAt' in s)check(cardIds.has(s.bypass)&&time(s.bypassAt));
  if('queueCount' in s||'queueDay' in s)check(words(s.queueDay,40)&&index(s.queueCount,Number.MAX_SAFE_INTEGER));
  for(const rows of [s.completed,s.lastSeen]){
   check(object(rows));for(const [id,at] of Object.entries(rows))check(cardIds.has(id)&&time(at));
  }
  for(const rows of [s.touches,s.mistakes]){
   check(object(rows));
   for(const [key,r] of Object.entries(rows)){
    if(rows===s.mistakes){
     fields(r,'id side skill count at family');check(time(r.at)&&time(r.count)&&r.count>0);
    }else{
     fields(r,'id side skill due step misses','family');check(time(r.due)&&index(r.step,5)&&time(r.misses));
    }
    check(coordinate(r)&&key===r.id+r.side+r.skill);
    if('family' in r)check(r.family==='self'||validFamily(r.family,r.id));
   }
  }
  if('help' in s){
   check(object(s.help));
   for(const [key,h] of Object.entries(s.help)){
    fields(h,'when source pending');
    check(key.length===5&&cardIds.has(key.slice(0,3))&&side(key[3])&&/[0-5]/.test(key[4]));
    check(time(h.when)&&bool(h.pending)&&words(h.source,32));
   }
  }
  if(s.activity!==null)activity(s.activity);
  if('skipped' in s)check(list(s.skipped,id=>cardIds.has(id))&&unique(s.skipped));
  if('parked' in s){
   check(object(s.parked));
   for(const [id,p] of Object.entries(s.parked)){
    fields(p,'a','at');activity(p.a);check(id===p.a.id&&cardIds.has(id));
    if('at' in p)check(time(p.at));
   }
  }
  if('pathAfter' in s)check(cardIds.has(s.pathAfter));
  if('recovered' in s)check(list(s.recovered,p=>{
   fields(p,'a','at');activity(p.a);
   return !('at' in p)||time(p.at);
  }));
  if('activeTable' in s)check(index(s.activeTable,5)&&s.tables?.[s.activeTable]);
  if('tables' in s){
   check(object(s.tables));
   for(const [id,t] of Object.entries(s.tables)){
    fields(t,'step focus order tries','pick checked done later need deferredAt reading compared');
    if('reading' in t)check(words(t.reading,600));
    if('compared' in t)check(t.compared===true);
    check(/^[0-4]$/.test(id)&&index(t.step,4)&&index(t.focus,[2,3,3,5,10][id])&&permutation(t.order,4));
    check(list(t.tries,row=>{fields(row,'step pick at');return [1,2,3].includes(row.step)&&index(row.pick,4)&&time(row.at)}));
    if('pick' in t)check(t.step>0&&index(t.pick,4));
    if('checked' in t)check(t.checked===true&&t.pick!==undefined&&t.tries.at(-1)?.pick===t.pick&&t.tries.at(-1).step===t.step);
    if('done' in t)check(time(t.done)&&[1,2].every(i=>t.tries.some(x=>x.step===i)));
    if('need' in t)check(t.need===true&&t.tries.length>0);
    if('later' in t)check(t.later===true);
    if('deferredAt' in t)check(time(t.deferredAt));
   }
  }
  const spent=[],attempts=new Set();
  for(const r of s.runs){
   fields(r,'k at started valid results','recoveredAt');
   check(time(r.at)&&time(r.started)&&bool(r.valid)&&!attempts.has(r.k));
   if('recoveredAt' in r)check(time(r.recoveredAt));
   roster(r.k,r.results);attempts.add(r.k);
   for(const a of r.results){answer(a,a,itemSize(r.k,a),true,r.valid);spent.push(a.family)}
  }
  if(s.book!==null){check(!attempts.has(s.book.k));book(s.book,spent)}
  if(s.heldBook){
   check(s.book===null&&s.heldBook.outside&&!attempts.has(s.heldBook.k));
   book(s.heldBook,spent);
  }
  if((s.book||s.heldBook)?.k==='D5'||attempts.has('D5'))check(s.runs.some(r=>r.k==='D'&&r.results.length===3));
  check(unique(spent)&&same(spent,s.spent));
  const passed=new Set(),used=new Set(spent);
  for(const e of s.history){
   fields(e,'id side at skill family mode valid','ok assisted repeat certified proof picks selected targets terms answer source assessment deferred trace');
   check(coordinate(e)&&time(e.at)&&bool(e.valid));
   for(const k of ['ok','assisted','repeat','certified','proof'])if(k in e)check(bool(e[k]));
   check(['lesson','self','recall','test','recognition','skip','compare'].includes(e.mode));
   check(e.mode==='skip'?e.family==='暂缓':e.mode==='self'?e.family==='self':validFamily(e.family,e.id));
   if(e.family.startsWith('practice/'))check(e.mode==='lesson'&&e.assisted===true&&e.certified===false&&!e.valid);
   if('trace' in e||e.family.startsWith('trail1/')){
    const t=e.trace;
    fields(t,'i anchor picks hint retry typed','targets visual image');
    check(drills.includes(t.i)&&bool(t.retry)&&bool(t.typed)&&e.mode==='lesson'&&e.assisted===true&&e.certified===false&&!e.valid);
    const name=['','links','links','','root','','u','','r','transfer','contrast','spot','derive','contrast','spot','parallel'][t.i];
    if(t.i>=15){
     const n=t.i===15?2:t.i===16?3:t.i===17?(e.side==='u'?4:1):0;
     check(e.family==='studio2/'+e.id+'/'+n&&t.retry);
    }else check(e.family==='trail1/'+e.id+'/'+name);
    if(t.i===9)check(index(t.visual,4)&&('image' in t?t.image===true&&e.skill===2:[4,5].includes(e.skill)));
    else check(!('visual' in t||'image' in t));
    selected(t,true,t.typed);
   }
   if('deferred' in e)check(e.deferred===true&&e.skill===1&&['recall','test'].includes(e.mode)&&e.certified===false&&!e.valid&&!e.ok);
   if('terms' in e)check(e.mode==='recall'&&terms(e.terms));
   if('answer' in e)check(e.mode==='recall'&&words(e.answer,256));
   if(e.mode==='recall')check(e.skill===3?!!e.answer:!!e.terms);
   if(e.mode==='test'||e.mode==='recognition')check(used.has(e.assessment||e.family));
   if('proof' in e)check(e.skill===5&&e.family.startsWith('reserve2/'));
   if('picks' in e)check(list(e.picks,i=>index(i,4))&&unique(e.picks));
   if('selected' in e)check(index(e.selected,3));
   if('targets' in e)check(permutation(e.targets,4));
   if('source' in e||'assessment' in e)check(attempts.has(e.source)&&validFamily(e.assessment,e.id)&&used.has(e.assessment));
   if(!['skip','compare'].includes(e.mode))check(bool(e.ok));
   const key=e.id+e.side+e.skill+'/'+e.family;
   check(e.valid===(!e.assisted&&!e.repeat&&e.certified===true&&['test','recall','application'].includes(e.mode)&&!passed.has(key)));
   if(e.valid)passed.add(key);
  }
  return s;
 }
 function courseControls(el,{show,close,status,error}){
  const input=el.querySelector('[data-course-file]'),confirm='course-confirm';
  const occupied='本机已有新课程记录，无法覆盖。请在尚未开始新课程的浏览器中恢复。';
  const space='恢复未完成，请检查存储权限和剩余空间，并保留备份文件。';
  const saved='恢复完成。下次进入新课程时会读取恢复的进度。';
  const unavailable='当前浏览器无法安全恢复。请用支持网页锁的新版浏览器打开本站。';
  const prepare=async()=>{
   try{await w.TP.academy();return el.isConnected}
   catch{if(el.isConnected)error('课程校验工具暂未就绪。请确认离线资源完整或联网后重试。');return false}
  };
  el.querySelector('[data-backup=course-export]').onclick=async()=>{
   if(!await prepare())return;
   try{
    const raw=localStorage.getItem(courseKey);
    if(raw===null)return error('本机还没有新课程记录。');
    const file=courseFile(raw),copy=validateCourse(file),b=copy.book;
    // A restored or reopened paper may have no live watcher yet. Carry a
    // pending lookup into this export only, using the same lock boundary
    // as recordReference in campus/papers.js. Never rewrite the source.
    if(b&&!b.outside&&b.pos<b.items.length&&
       localStorage.getItem(courseKey.replace(/study-v2$/,'paper'))===b.started+'!'){
     const item=b.items[b.pos];
     if(item.kind==='reserved'&&b.first&&item.help){
      item.help[5]=b.cue===undefined?'锁定回忆后查阅':'锁定图像后查阅';
     }
     b.outside=true;
     file.snapshot=w.CampusEngine.encode(copy);
     validateCourse(file);
    }
    download(file,'Tarot-Pocket-Course-');
    status.textContent='请在下载列表或文件中确认新课程备份已保存。';
   }catch{error('未能导出新课程，请检查进度文件和浏览器权限。')}
  };
  el.querySelector('[data-backup=course-import]').onclick=()=>{status.textContent='';input.value='';input.click()};
  input.onchange=async()=>{
   const f=input.files?.[0];if(!f)return;
   status.textContent='';
   let file,s;
   try{
    check(f.size>0&&f.size<=maxBytes);
    const inputText=await f.text();
    file=JSON.parse(inputText);
    check(JSON.stringify(file)===inputText);
    if(!await prepare()||input.files?.[0]!==f)return;
    s=validateCourse(file);
   }catch{
    if(el.isConnected&&input.files?.[0]===f)error('无法恢复新课程，请选择从同一网站导出的完整课程备份。');
    return;
   }
   try{if(localStorage.getItem(courseKey)!==null)return error(occupied)}catch{return error(space)}
   if(!navigator.locks?.request)return error(unavailable);
   show(`<h2>恢复新课程？</h2><p>备份日期 ${file.date}，含 ${Object.keys(s.completed).length} 张初识、${s.runs.length} 份已交答卷${s.book?'和一份暂停的答卷':''}。</p>
    <p>请先关闭其他课程页。只恢复自己的文件，保留本机牌局、日签和旧课程。旧课程不同时，暂停卷可能只计练习。</p>
    <div class="backup-buttons"><button type="button" class="ghost" data-do="close">取消</button><button type="button" class="solid" data-backup="${confirm}">确认恢复</button></div>`,'backup-confirm');
   const button=document.querySelector('#layer [data-backup="'+confirm+'"]');
   button.onclick=async()=>{
    button.disabled=true;
    let msg;
    try{
     msg=await navigator.locks.request(courseKey,{ifAvailable:true},lock=>{
      if(!button.isConnected||!el.isConnected||input.files?.[0]!==f)return;
      if(!lock||localStorage.getItem(courseKey)!==null)return '其他页面正在更新记录，恢复已取消。';
      // One atomic setItem. Never compensate a failure by deleting a possibly newer value.
      localStorage.setItem(courseKey,file.snapshot);
      return localStorage.getItem(courseKey)===file.snapshot?saved:'未能核对恢复结果，请保留备份并重新查看本机进度。';
     });
    }catch{msg=space}
    if(button.isConnected)close();
    if(msg&&el.isConnected){
     if(msg===saved)status.textContent=msg;else error(msg);
    }
   };
  };
 }
 function download(data,prefix='Tarot-Pocket-'){
  const file=new Blob([JSON.stringify(data)],{type:'application/json'});
  check(file.size<=maxBytes);
  const a=document.createElement('a'),url=URL.createObjectURL(file);
  a.href=url;a.download=prefix+D.day()+'.json';document.body.append(a);
  try{a.click()}finally{a.remove();setTimeout(()=>URL.revokeObjectURL(url),60000)}
 }
 function mount(el,{show,close,toast}){
  el.innerHTML=`<details class="backup-panel"><summary>备份与恢复</summary>
   <p class="hint">牌局、收藏和旧课程进度保存在同一份文件中。请妥善保管备份。</p>
   <div class="backup-buttons"><button type="button" class="ghost" data-backup="export">导出备份</button><button type="button" class="ghost" data-backup="import">恢复备份</button></div>
   <input type="file" hidden accept=".json,application/json" aria-label="选择备份文件">
   <button type="button" class="quiet" data-backup="reset">重置本机记录</button>
   <section class="backup-course"><h3>新课程与答卷</h3>
    <p class="hint">请单独备份新课程进度、复习和答卷。文件含作答原文，请勿外传。仅能恢复到本站没有新课程记录的浏览器。上方的重置不会清除新课程。</p>
    <div class="backup-buttons"><button type="button" class="ghost" data-backup="course-export">导出新课程</button><button type="button" class="ghost" data-backup="course-import">恢复新课程</button></div>
    <input type="file" hidden data-course-file accept=".json,application/json" aria-label="选择新课程备份">
   </section><p role="status"></p>
  </details>`;
  const input=el.querySelector('input'),status=el.querySelector('[role=status]');
  const error=msg=>{status.textContent=msg;toast(msg)};
  courseControls(el,{show,close,status,error});
  function confirm(data,reset=false){
   const before=read();
   const info=reset?'本机的普通牌局、解读记录、收藏和旧课程进度将被清空。此操作无法撤销。':
    `备份日期为 ${data.date}，包含 ${data.draw.history.length} 条解读和 ${data.draw.saved.length} 张收藏。恢复会替换本机的普通牌局、解读记录、收藏和旧课程进度。建议先导出当前记录。`;
   show(`<h2>${reset?'重置本机记录':'恢复这份备份'}？</h2><p>${info}</p><p>本机今天的日签和正在抽取的日签、新课程与答卷会保留。</p>
    <div class="backup-buttons"><button type="button" class="ghost" data-do="close">取消</button><button type="button" class="solid" data-backup="confirm">${reset?'确认重置':'确认恢复'}</button></div>`,'backup-confirm');
   document.querySelector('#layer [data-backup="confirm"]').onclick=()=>{
    let msg;
    try{msg=restore(data,before)}catch{msg='无法读取本机记录，请检查浏览器存储权限。'}
    close();
    if(msg)return error(msg);
    location.reload();
   };
  }
  el.querySelector('[data-backup="export"]').onclick=()=>{
   try{download(loadPair(read()));status.textContent='请在下载列表或文件中确认备份已保存。'}
   catch{error('未能导出，请检查本机记录和浏览器权限。')}
  };
  el.querySelector('[data-backup="import"]').onclick=()=>{status.textContent='';input.value='';input.click()};
  input.onchange=async()=>{
   const f=input.files?.[0];if(!f)return;
   try{
    check(f.size>0&&f.size<=maxBytes);
    const parsed=validate(JSON.parse(await f.text()));
    if(el.isConnected&&input.files?.[0]===f)confirm(parsed);
   }catch{if(el.isConnected)error('无法恢复，请选择本站导出的完整 JSON 备份。')}
  };
  el.querySelector('[data-backup="reset"]').onclick=()=>{
   try{confirm({draw:empty(),study:null},true)}catch{error('无法读取本机记录，请检查浏览器存储权限。')}
  };
 }
 w.PocketBackup={mount};
})(window);
