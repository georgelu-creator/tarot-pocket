const E=window.CampusEngine, chapters=window.Curriculum.chapters, ids=chapters.flatMap(t=>t.ids);
const storeKey=location.pathname.startsWith('/alpha-1216/')?'tp-studio-study-v2':'tp-web-study-v2';
let raw,s,legacySource,blocked=false;
function lock(reason){
 blocked=true;
 root.innerHTML=`<section class="study-shell campus"><h1>已暂停保存</h1><p role="alert">${esc(reason)}。旧记录保留在本机。请检查储存空间和其他标签页，再刷新。</p><button class="campus-go">重新读取</button><button>返回课程地图</button></section>`;
 root.querySelector('button').onclick=()=>location.reload();root.querySelector('button:last-child').onclick=leave;
}
try{
 raw=localStorage.getItem(storeKey);s=E.decode(raw);
 legacySource=localStorage.getItem(storeKey.replace(/2$/,'1'));
}catch{lock('无法读取或校验学习记录');return}
const legacyMark=()=>E.sum(localStorage.getItem(storeKey.replace(/2$/,'1'))||'');
const now=()=>Date.now(),reliable=()=>E.clock(s,now(),performance.timeOrigin+performance.now());
const stamp=t=>t?new Date(t).toLocaleDateString('zh-CN'):'未测';
const met=id=>learned(id)||window.CourseLine.introduced(s,id);
// Store the intent and required cards, never an answer or a new score.
// On return the target rechecks its live prerequisites (including new cases).
function needs(kind,ref,cards){
 const missing=line.missing(cards,met);
 if(!missing.length)return false;
 park();delete s.activeTable;
 s.returnTask={kind,ref:String(ref),cards:[...new Set(cards.map(x=>x.slice(0,3)))]};
 if(save())prepareTask();
 return true;
}
function prepareTask(){
 const task=s.returnTask;
 if(!task)return today();
 const missing=line.missing(task.cards,met),id=missing[0];
 if(!id)return returnTask();
 const labelTask={paper:'暂存的答卷（补课后续答只计练习）',table:'这组牌',unit:'这次合读',guide:'这道辨析',chapter:'这份练习',restore:'暂存的练习',train:'这道练习',flash:'这次回想',review:'这次复习',coach:'陪练'}[task.kind];
 draw(head('学完后回到'+labelTask,'先学'+label(id))+
  note('先熟悉'+missing.map(label).join('、')+'的画面和正逆位。补完后接回刚才的任务。')+
  go('learn','学习'+label(id),id)+link('cancelTask','稍后再练，继续主课'));
}
function returnTask(){
 const req=s.returnTask;if(!req)return today();
 if(line.missing(req.cards,met).length)return prepareTask();
 delete s.returnTask;
 const {kind,ref}=req;
 if(kind==='paper'){
  s.book=s.heldBook;delete s.heldBook;
  if(save())return paper();
  return;
 }
 if(!save())return;
 if(kind==='restore')return act('restoreParked',ref);
 if(['guide','chapter','unit'].includes(kind))return studio(kind==='unit'?ref:kind+':'+ref);
 return act(kind,ref);
}
const next=()=>window.courseNext(ids,s,met);
const line=window.CourseLine;
const coursePlan=()=>line.plan(s,met,legacyDue,now(),archive());
const recommendedTable=()=>coursePlan().desk;
function engaged(a){
 if(!a||met(a.id))return false;
 if(a.kind==='quiz')return !!a.flow;
 if(a.kind!=='lesson')return false;
 if(a.drill)return ['course','repair'].includes(a.drill.mode);
 return !!(a.page||a.pin||huntFor(a).reply);
}
// A preview does not choose a starting point. An answer, even a wrong
// one, does. Preserve a real unfinished course while studying another card.
function mainDraft(){
 if(s.anchor&&s.parked?.[s.anchor]&&!met(s.anchor))return s.anchor;
 const id=next(),draft=s.parked?.[id];
 return draft&&!draft.at&&engaged(draft.a)?id:null;
}
function settle(id,skip=false){
 const prior=mainDraft(),resume=prior&&prior!==id?prior:null;
 const native=(!s.returnTask&&!s.pathAfter)||next()===id;
 if(s.bypass!==id){
  if(!resume&&native&&!met(id))s.pathAfter=id;
  if(skip){
   if(!s.skipped?.includes(id))(s.skipped||=[]).push(id);
  }else if(!met(id))s.completed[id]=now();
 }
 s.activity=null;delete s.bypass;delete s.bypassAt;
 if(resume&&!s.returnTask)unpack(resume);
 return resume;
}
function park(){
 const a=s.activity;
 if(!a)return;
 // Park the actual pending task, including tap order and the bypass marker.
 delete a.keep;
 const copy={a,...(s.bypass===a.id?{at:s.bypassAt}:{})};
 // A previous release can begin another draft for a parked card. Keep both.
 if(s.parked?.[a.id])(s.recovered||=[]).push(copy);
 else {
  if(!s.anchor&&!copy.at&&engaged(a))s.anchor=a.id;
  (s.parked||={})[a.id]=copy;
 }
 s.activity=null;delete s.bypass;delete s.bypassAt;
}
function unpack(id){
 const old=s.parked?.[id];
 if(!old)return false;
 s.activity=old.a;if(s.anchor===id)delete s.anchor;
 if(old.at){s.bypass=id;s.bypassAt=old.at}
 delete s.parked[id];if(!Object.keys(s.parked).length)delete s.parked;
 return true;
}
function resumeCard(id){
 delete s.activeTable;
 if(s.activity?.id!==id){park();unpack(id)}
 if(s.skipped?.includes(id))s.skipped=s.skipped.filter(k=>k!==id);
}
function tableLink(k,primary=false){
 const x=window.CoursePractice[k],a=s.tables?.[k];
 if(!x)return '';
 return (primary?go:btn)('table',(a?.need?'补练':a?.done&&a.checked?'回看':a?'继续':'实战')+' · '+x.title,k);
}
const sideName=d=>d==='r'?'逆位':'正位';
const orientation=d=>d==='r'?'<small>按逆位解读。上下左右以把牌转正后看到的位置为准。</small>':'';
// Retain the original bank for historic reports. Map reviewed index terms
// to existing concepts only. Two synonyms still earn one concept.
const wordAliases={
 m00:{起点:1},m04:{责任:1},m07:{统合:1},m08:{温和坚定:2},m09:{探寻:2},
 m12:{换视角:1,松手:2},m13:{转化:1},m14:{整合:0},m15:{受限:2},
 m16:{冲击:0,结构失效:1,显露:2},m17:{修复:1},m20:{觉察:0,回应:2},
 w03:{回响:1},w11:{新意:2},w12:{热烈:0,冒险:2},w13:{自在:2},s04:{整理:2},p13:{滋养基础:2}
};
function concepts(id,d){
 const groups=bank[id][d];
 if(id==='s06'&&d==='r')return [groups[0],groups[1],['难以告别','还没准备告别','尚未准备告别','不舍旧处','留恋过去','难舍旧事']];
 if(d==='r'||!wordAliases[id])return groups;
 const result=groups.map(row=>row.slice());
 for(const [word,i] of Object.entries(wordAliases[id]))result[i].push(word);
 return result;
}
function pendingTerm(id,d,value){
 if(d==='u')return approvedCards[id].keywords.some(x=>E.form(x)===value);
 return id==='s06'&&bank[id].r[2].some(x=>E.form(x)===value);
}
const facts=(id,d)=>concepts(id,d).map(g=>g[0]).join(' · ');
const pins=id=>{
 const points=window.CardAnchors[id];
 if(id!=='p01')return points;
 return points.map(([x,y,detail,...rest],i)=>[x,y,i===0?'刻着五角星的圆币':detail,...rest]);
};
// Unfilled fields and unrecognised wording leave the recall unresolved.
// A complete answer using other taught concepts remains evidence of a miss.
const vocabulary=new Set(Object.values(bank).flatMap(b=>[...b.u,...b.r].flat().map(E.form)));
function unresolved(g,values,id,d){
 return ![0,1,2].every(i=>E.form(values[i]))||
  g.hit.some((j,i)=>j<0&&(pendingTerm(id,d,E.form(values[i+1]))||!vocabulary.has(E.form(values[i+1]))));
}
const text=(id,d)=>window.practiceUnit(id,d==='r');
const btn=(action,copy,value='',style='',attrs='')=>`<button type="button" data-ca="${action}" data-value="${esc(value)}" class="${style}" ${attrs}>${copy}</button>`;
const go=(a,c,v='')=>btn(a,c,v,'campus-go');
const link=(a,c,v='')=>btn(a,c,v,'campus-link');
const list=(title,content,open=false)=>`<details ${open?'open':''}><summary>${title}</summary>${content}</details>`;
const head=(note,title)=>`<small>${note}</small><h1>${title}</h1>`;
const note=txt=>`<p class="ca-tint">${txt}</p>`;
const grid=html=>`<div class="ca-row">${html}</div>`;
const progress=(n,total)=>`<progress max="${total}" value="${n}" aria-label="进度"></progress>`;
// Only cover printed rank and title. Keep the actual image clues in view.
function printedBands(id){
 if(id[0]==='m')return '';
 if(id==='p01')return 'ca-no-number ca-path';
 const n=Number(id.slice(1));
 return n>=2&&n<=10?'ca-no-title':'ca-no-number';
}
const art=(id,d='u',mask=false,focus=-1)=>`<div class="ca-art ${mask?'ca-mask ca-recall '+printedBands(id):''} ${d==='r'?'ca-rev':''}">
 <img src="assets/cards/${id}.webp" alt="${mask?'待辨认牌面':label(id)} · ${sideName(d)}" width="210" height="350">
 ${focus<0?'':`<i aria-hidden="true" style="left:${pins(id)[focus][0]}%;top:${pins(id)[focus][1]}%"></i>`}</div>`;
function draw(html,{keep=false,focus='',menu=true,current=''}={}){
 if(blocked)return;
 const tab=(key,title)=>btn(key,title,'','campus-link',key===current?'aria-current="page"':'');
 const nav=menu?`<nav class="ca-row ca-menu" aria-label="学牌栏目">${tab('leave','学牌首页')+tab('home','进度与复习')+tab('exams','独立考试')}</nav>`:'';
 root.innerHTML=`<section class="study-shell study-focus campus">${nav}
 ${reliable()?'':note('设备时间有变化。请核对后刷新，本次不增加独立证据。')}${html}</section>`;
 const box=root.firstElementChild;
 box.onclick=e=>{
   const b=e.target.closest('button[data-ca]');
   if(!b||b.disabled||!box.isConnected)return;
   const {ca,value}=b.dataset;
   if(s.book&&ca!=='resume'&&ca!=='pause'&&ca!=='leave'&&!ca.startsWith('paper')&&!ca.startsWith('mark')&&ca!=='reload'&&ca!=='exams')return;
   act(ca,value,b);
 };
 if(!keep)window.scrollTo(0,0);
 const target=box.querySelector(focus||'h1');
 if(target&&!keep){target.tabIndex=-1;target.focus({preventScroll:true});if(focus)showFeedback(target)}
}
// Only the first write can race an empty-store import. Serialize that write with
// restore; recheck inside the lock. Existing stores refuse in-place restoration.
let initializing=false;
function save(held=false){
 if(blocked)return false;
 if(raw===null&&!held&&window.navigator?.locks){
  if(!initializing){
   initializing=true;
   window.navigator.locks.request(storeKey,()=>{initializing=false;save(true)})
    .catch(()=>lock('无法安全建立学习记录'));
  }
  return true;
 }
 try{
  const latest=localStorage.getItem(storeKey);
  // A previous client can still edit the legacy source of a resumed
  // lesson. Never save this page's stale assumptions across that edit.
  // Papers instead preserve the locked answer and mark later work aided.
  const previousSource=localStorage.getItem(storeKey.replace(/2$/,'1'));
  if(previousSource!==legacySource){
   if(!s.book&&!E.decode(raw).book){lock('其他页面更新了旧版学习记录');return false}
   if(s.book)recordReference(s.book);
   legacySource=previousSource;
  }
  if(raw!==latest){
   // Merge only the assistance flag from a reference tab. Any other
   // difference is still a conflicting edit, including a different draft.
   const previous=E.decode(raw);
   if(previous.book&&s.book&&!previous.book.outside){
    recordReference(previous.book);
    if(E.encode(previous)===latest){recordReference(s.book);raw=latest}
   }
   if(raw!==latest){lock('另一个窗口已更新进度');return false}
  }
  if(s.book&&!reliable())s.book.valid=false;
  if(reliable())s.last=Math.max(s.last,now());
  // Scroll retention is transient; never leak it into a backup.
  const value=E.encode(s.activity?.keep?{...s,activity:{...s.activity,keep:undefined}}:s);localStorage.setItem(storeKey,value);raw=value;return true;
 }catch{lock('保存未完成');return false}
}
function log(id,side,skill,family,mode,ok,extra={}){
 const at=now();
 E.record(s,{id,side,at,skill,family,mode,ok,...extra,certified:!!extra.certified&&reliable()});
}
const stageEnds=line?.stages||[3,9,13,17];
const chapter=id=>chapters.findIndex(t=>t.ids.includes(id));
const gradeNames=['初识','会认','会记','会用','稳固'];
const profile=id=>E.profile(s,id,learned(id));
const measures=p=>[p.met,p.known,p.memory,p.usage,p.integrated];
const due=()=>line.reviews(s,legacyDue,now());
function dashboard(){
 if(s.book)return paused();
 const plan=coursePlan(),all=ids.map(profile),queue=plan.queue,misses=Object.values(s.mistakes).sort((a,b)=>b.count-a.count);
 const today=plan.count;
 const badges=p=>{
  const achieved=measures(p).map((v,i)=>v?gradeNames[i]:'').filter(Boolean);
  const errors=[...new Set(p.gaps.filter(x=>x.weak).map(x=>E.names[x.skill]))];
  if(errors.length)achieved.push('待补 '+errors.join('、'));
  else if(p.gaps.length)achieved.push('待独立验证 '+[...new Set(p.gaps.map(x=>E.names[x.skill]))].join('、'));
  return achieved.join(' · ')||'未测';
 };
 const action=(t,i)=>btn('review',`<b>第 ${i+1} 项 · ${sideName(t.side)}</b>　${E.names[t.skill]}${t.count?' × '+t.count:''}`,[t.id,t.side,t.skill].join('-'));
 const nx=plan.next,queueFirst=plan.kind==='review';
 const desk=plan.kind==='table'?plan.desk:-1;
 const labelTable=k=>window.CoursePractice[k].title+' · '+['完整示范','一起试读','独立解读','换例补练'][s.tables?.[k]?.step||0];
 const drafts=Object.keys(s.tables||{}).filter(k=>+k!==desk&&(!s.tables[k].done||!s.tables[k].checked));
 const wrong=Object.entries(s.tables||{}).flatMap(([k,t])=>[1,2,3].flatMap(i=>{
  const answer=t.tries.findLast(x=>x.step===i),q=tableCases[k][['','guide','solo','repair'][i]];
  if(!answer||q.answer===answer.pick)return [];
  const faces=q.cards.map((key,n)=>'<div><small>'+tableCases[k].positions[n]+'</small>'+art(key.slice(0,3),key.endsWith('r')?'r':'u').replace('<img ','<img loading="lazy" ')+'</div>');
  const layout=Array.from({length:Math.ceil(faces.length/3)},(_,j)=>grid(faces.slice(j*3,j*3+3).join(''))).join('');
  return [list(window.CoursePractice[k].title+' · '+(i===1?'试读':i===2?'独立判断':'换例补练'),'<p>'+q.question+'</p>'+layout+'<p>'+q.ask+'</p>'+note('当时选择 · '+q.answers[answer.pick].join('<br>'))+'<p>对照 · '+q.answers[q.answer].join('<br>')+'</p>'+btn('table','打开当前进度 · '+['完整示范','一起试读','独立解读','换例补练'][t.step],k))];
 }));
 draw(head('17 个主题 · 从单牌到解阵','进度与复习')+
   `<div class="ca-panel"><small class="ca-counts"><span>新牌 ${today} / ${s.plan}</span> <span>到期 ${queue.length} 项</span> <span>单牌待补 ${misses.length} 项</span> <span>解阵错因 ${wrong.length} 项</span></small>
    ${progress(all.filter(p=>p.met).length,78)}<h2>${desk>=0?labelTable(desk):s.activity?'已初识 '+all.filter(p=>p.met).length+' / 78 张':queueFirst?'先回想，再学新牌':nx&&plan.kind==='learn'&&nx!==s.anchor?label(nx):nx&&nx===s.anchor?'接着上次的进度':nx?'回想一张学过的牌':'回顾与独立考试'}</h2>
    ${go('today',s.activity?'接着上次的进度':'继续今天课程')}</div>`+
   (drafts.length?list('未完成的解阵练习',drafts.map(k=>btn('table','继续 · '+labelTable(k),k)).join(''),true):'')+
   (wrong.length?list('解阵错因与补练　'+wrong.length,wrong.join('')):'')+
   (s.recovered?.length?list('其他暂存答案',s.recovered.map(({a},j)=>btn('restoreDraft',label(a.id)+' · 恢复第 '+(j+1)+' 份暂存',j)).join(''),true):'')+
   (Object.keys(s.parked||{}).length?list('暂存的课与练习',Object.keys(s.parked).map(id=>btn('restoreParked','继续 · '+label(id),id)).join(''),true):'')+
   (s.skipped?.length?list('已跳过 · 可回补',s.skipped.map(id=>btn('learn','补学 · '+label(id),id)).join('')):'')+
   grid(gradeNames.map((x,j)=>`<span>${x}<b>${all.filter(p=>measures(p)[j]).length}</b></span>`).join(''))+
   list('这五项如何计算',`<p>初识保留原有课程进度。会认包括无提示辨认。会记要正逆两面各有不同题族的独立回忆，至少相隔一天。会用要求两面都在新情境中找对图像依据。稳固还要完成本课，正逆两面分别有间隔七天的独立回忆与应用，认牌、图像、结构和方向也要有独立依据，且没有待补错误。结构正逆共用。翻面、提示和练过的故事只参与练习。</p><p>本机自测依赖设备时间，无法防范修改本地记录。进度保存在本浏览器。在「记录」的备份与恢复里，单独导出新课程和答卷。常规备份不含这部分。清除网站数据将丢失记录。</p>`)+
   list('到期复习　'+queue.length,queue.map(action).join('')||'<p>暂无到期项</p>')+
   list('错因与补练　'+misses.length,misses.map(action).join('')||'<p>暂无待补项</p>')+
   list('每日新牌与导学',grid([2,3,4].map(n=>btn('plan',n+' 张'+(n===s.plan?' ✓':''),n)).join(''))+btn('diagnose',run('I')?'查看入学诊断报告':'入学诊断 · 帮我找起点')+btn('guide','如何看图与理解花色'))+
   '<h2>学习记录</h2>'+ids.filter(id=>met(id)||s.activity?.id===id||s.parked?.[id]||s.history.some(e=>e.id===id)).map(id=>
    btn('detail',`<b>${label(id)}</b><small>${badges(all[ids.indexOf(id)])}</small>`,id)).join(''),{current:'home'});
}
function detail(id){
 nameShown(id);save();
 const p=profile(id),past=archive()?.rows?.[id];
 draw(head('单牌档案 · 最近接触 '+stamp(s.lastSeen[id]),label(id))+go('learn',s.activity?.id===id||s.parked?.[id]?'接着上次的进度':met(id)?'重温单牌':'开始观察',id)+
 (p.gaps.length?note(p.stable?'七天回忆与情境已有证据，仍有能力待核对。':'缺项只标待核对。选一项查看或补练，练过不等于独立通过。')+
   grid(p.gaps.map(({skill,side,weak})=>btn('review',(skill===3?'':sideName(side)+' · ')+E.names[skill]+(weak?' · 待补':' · 待独立验证'),id+'-'+side+'-'+skill)).join('')):'')+
 (past?note('此前练习 '+Math.max(0,past.round|0)+' 轮 · 独立回顾 '+Math.max(0,past.independent|0)+' 次。保留原记录，不折算考试成绩。'):'')+
 ['u','r'].map(d=>`<h2>${sideName(d)}</h2>`+grid(btn('flash','回想',id+'-'+d)+btn('coach','陪练',id+'-'+d))+
 p[d].counts.map((x,i)=>btn('review',`${E.names[i]}　${x.weak?'待补':x.seen?'练过 '+x.seen+' 次':'未测'}　独立通过 ${x.independent}`,[id,d,i].join('-'))).join('')).join('')+
 list('查看首答、重试与帮助记录',s.history.filter(e=>e.id===id).reverse().map(e=>`<p>${stamp(e.at)} · ${sideName(e.side)} · ${E.names[e.skill]} · ${e.repeat?'重试 · ':''}${e.trace?e.trace.hint?'随堂 · 看过线索':'随堂练习':e.assisted?'有提示':e.valid?'独立':e.mode==='self'?'自评':e.mode==='skip'?'跳过':e.mode==='recognition'?'辨认':'练习'} · ${e.deferred?'留待核对':e.mode==='self'&&e.assisted?'已安排补练':e.mode==='skip'?'未测':e.mode==='compare'?'已对照':e.ok?'符合':'待补'}<br><small>${esc(e.family)}</small>${trailMistake(e)}</p>`).join(''))+
 grid(['u','r'].map(d=>btn('train',sideName(d)+'结构填空',id+'-'+(d==='u'?12:14))).join(''))+
 list('单项补练',taskLabels.map((x,i)=>btn('train',x,id+'-'+i)).join('')));
}
function practiceLinks(i,onlyUnits=false){
 const k=window.CoursePractice.findIndex(x=>x.topic===i);
 if(k<0)return '';
 const x=window.CoursePractice[k];
 return (onlyUnits?'':tableLink(k))+(x.units.length?list('分步讲解 · '+x.units.length+' 讲',x.units.map(u=>{
  const info=window.Study.practice(u);
  return link('studio',info.title+(info.done?' · 回看':''),u);
 }).join('')):'');
}
