const unitInput=(v)=>v.split('-');
// A longer, reversed prompt can put the enabled action underneath the tabs.
// Only reveal it when the learner can keep the chosen answer in view too.
function revealConfirmation(choice,action){
 const tabs=document.getElementById('tabs');
 if(!tabs||tabs.hidden||getComputedStyle(tabs).position!=='fixed')return;
 const edge=tabs.getBoundingClientRect().top;
 const shift=Math.ceil(action.getBoundingClientRect().bottom-edge+12);
 if(shift>0&&shift<=choice.getBoundingClientRect().top-12)window.scrollBy({top:shift,behavior:'instant'});
}
function act(c,v,button){
 const a=s.activity, b=s.book, it=b?.items[b.pos], [id,d,skill]=unitInput(v);
 if(button&&a?.kind==='lesson'&&a.page&&!a.drill&&c!=='resume')save();
 if(c==='resumeTask')return prepareTask();
 if(c==='cancelTask'){delete s.returnTask;if(save())return today();return}
 if(['review','train','coach','flash'].includes(c)){
  if(needs(c,v,[id]))return;
  // A request for a particular exercise must not silently turn into
  // resume, even if a lesson on that very card is already in flight.
  delete s.activeTable;
  park();
 }
 if(c.startsWith('desk'))return tableAction?.(c,v);
 if(c==='flashTrail')return startTrail(a.id,9,'review',a.d);
 if(c.startsWith('trail')&&a?.drill)return trailAction(a,c,v);
 switch(c){
 case 'diagnose':return begin('I');
 case 'table':return tableLesson(+v);
 case 'restoreParked':{
  if(!s.parked?.[id])return;
  delete s.activeTable;park();unpack(id);
  if(save())return activity();
  return;
 }
 case 'restoreDraft':{
  const saved=s.recovered?.[+v];if(!saved)return;
  s.recovered.splice(+v,1);delete s.activeTable;park();
  if(!s.recovered.length)delete s.recovered;
  s.activity=saved.a;
  if(saved.at){s.bypass=saved.a.id;s.bypassAt=saved.at}
  if(save())return activity();
  return;
 }
 case 'fillGap':
  if(a?.drill?.step===10&&['u','r'].includes(v))return startTrail(a.id,v==='u'?6:8,'course',v);
  return;
 case 'laterCard':{
  if(!a||a.kind!=='lesson'||met(a.id))return;
  const resume=settle(a.id,true);
  if(!save())return;
  return resume?activity():next()?learn(next()):dashboard();
 }
 case 'today':return today();
 case 'resume':return b?paper():s.activeTable!==undefined?tableLesson(s.activeTable):a?activity():dashboard();
 case 'home':return dashboard();
 case 'leave':return leave();
 case 'studio':return studio(v);
 case 'detail':return detail(v);
 case 'guide':return intro();
 case 'plan':s.plan=+v;save();return dashboard();
 case 'learn':return learn(v);
 case 'pin':{
  const y=window.scrollY,refocus=button?.matches(':focus-visible');
  inspectDetail(a,+v);a.pin=+v;if(!save())return;rememberHunt(a);activity();window.scrollTo(0,y);
  if(refocus)root.querySelector('[data-ca="pin"][aria-pressed=true]')?.focus({preventScroll:true});
  return;
 }
 case 'skip':s.bypass=a.id;s.bypassAt=now();return startTrail(a.id,1);
 case 'forward':return startTrail(a.id,[0,1,4,8][a.page]);
 case 'train':return quiz(id,+d);
 case 'structureTry':return structureTry(a);
 case 'structureChoices':a.write=false;a.hint=1;save();return activity();
 case 'cue':a.spot=a.cueOrder[+v];save();a.keep=true;return activity();
 case 'pick':{
  const q=task(a.id,a.i),k=a.order[+v],at=a.picks.indexOf(k);
  if(q.links&&a.picks[0]!==k)delete a.spot;
  if(!q.multi&&!q.match)a.picks=[k];
  else if(at>=0)a.picks.splice(at,1);else a.picks.push(k);
  save();a.keep=true;return activity();
 }
 case 'hint':expose(a.id,task(a.id,a.i).side,[1,2,3,4,5],'练习提示');a.hint++;save();return activity();
 case 'check':{
  if(a.done)return;
  const q=task(a.id,a.i);
  const targets=a.targets||[0,1,2,3];
  a.ok=q.match?a.picks.every((k,i)=>k===targets[i]):q.answers.every((r,i)=>r[1]===a.picks.includes(i));
  if(a.id==='m13'&&q.visual&&a.picks.every((k,i)=>k===[0,1,3,2][targets[i]]))a.ok=true;
  if(q.explore){
   a.done=true;
   expose(a.id,q.side,[1,4,5],'牌位示范');
   s.history.push({id:a.id,side:q.side,at:now(),mode:'compare',family:q.family,picks:a.picks.slice(),skill:q.skill,assisted:true,repeat:a.retry,valid:false});
   save();return activity();
  }
  if(q.links){
   if(a.picks.length!==1||a.spot===undefined)return;
   a.done=true;a.ok=q.links[a.picks[0]]===a.spot;
   expose(a.id,q.side,[1,2,5],'看图对照');
   for(const skill of [2,5]){
    s.history.push({id:a.id,side:q.side,at:now(),mode:'compare',family:q.family,skill,
     ...(skill===2?{selected:a.spot}:{picks:a.picks.slice()}),assisted:true,repeat:a.retry,valid:false});
    // A guided comparison can postpone a practice reminder, never clear a
    // mistake, replace a first attempt, or grant evidence.
    const key=a.id+q.side+skill,t=s.touches[key];
    if(t&&t.due<=now())t.due=now()+E.day;
   }
   save();return activity();
  }
  expose(a.id,q.side,[1,q.skill],'练习核对');a.done=true;log(a.id,q.side,q.skill,q.family,'lesson',a.ok,{assisted:!!a.hint||!!q.coached,repeat:a.retry,picks:a.picks.slice(),targets:a.targets});
  save();return activity();
 }
 case 'advance':return advance(a);
 case 'variant':return quiz(a.id,variantOf(a.id,a.i),a.flow,true);
 case 'later':{
  const q=a.kind==='quiz'?task(a.id,a.i):null;
  const key=a.id+(q?.side||a.d)+(q?.skill??a.skill??1);
  // A migrated reminder may still live only in the read-only archive.
  // Snooze just this reminder without deriving a successful review.
  const archived=key===a.id+'u1'&&legacyDue(a.id);
  if(!s.touches[key]&&archived&&archived<=now())
   s.touches[key]={id:a.id,side:'u',skill:1,due:archived,step:0,misses:0};
  const t=s.touches[key];
  if(t&&t.due<=now())t.due=now()+15*60000;
  s.history.push({id:a.id,side:a.d||task(a.id,a.i).side,skill:q?.skill??a.skill??1,at:now(),mode:'skip',family:'暂缓',valid:false});if(a.kind==='quiz')return advance(a);s.activity=null;save();return dashboard();
 }
 case 'review':return review(id,d,+skill);
 case 'coach':nameShown(id);expose(id,d,[1,2,4,5],'陪练');s.activity={kind:'coach',id,d,step:0};s.lastSeen[id]=now();save();return activity();
 case 'coachNext':case 'coachEnd':a.step=c==='coachEnd'?3:a.step+1;save();return activity();
 case 'flash':return flash(id,d);
 case 'flip':nameShown(a.id);expose(a.id,a.d,[1,2,4],'翻面');a.reveal=true;s.lastSeen[a.id]=now();save();return activity();
 case 'write':a.write=true;save();return activity();
 case 'recall':{
  if(a.reveal)return;
  const input=values();
  if(!input.some(Boolean)){root.querySelector('[role=alert]').hidden=false;return}
  const g=E.grade(label(a.id),concepts(a.id,a.d),a.terms=a.cue.kind==='name'?[label(a.id),...input]:input);
  a.grade=g;a.reveal=true;
  const family=a.cue.family;
  const repeat=s.history.some(e=>e.family===family);
  for(const i of [0,1]){
   if(i===0&&(a.cue.kind==='name'||!a.terms[0])||i===1&&!a.terms.slice(1).some(Boolean))continue;
   const assisted=!eligible(a.id,a.d,i,now())||i===1&&(a.cue.kind==='name'||!eligible(a.id,a.d,0,now()));
   const deferred=i===1&&unresolved(g,a.terms,a.id,a.d);
   log(a.id,a.d,i,family,'recall',i?g.points===3:g.named,{certified:!deferred,assisted,repeat,terms:a.terms,...(deferred?{deferred:true}:{})});
  }
  nameShown(a.id);expose(a.id,a.d,[1,2,4],'回想核对');
  save();return activity();
 }
 case 'flashEnd':
  if(v!=='done')log(a.id,a.d,a.skill??1,'self','self',v==='self',{assisted:v==='miss'});
  return afterReview();
 case 'exams':return exams();
 case 'begin':return begin(v);
 case 'pause':if(b&&!b.rest&&it){b.draft=values();save()}return paused();
 case 'paperContinue':b.rest=false;save();return paper();
 case 'paperDescribe':
  if(!it||!it.help||!(it.kind==='reserved'&&b.first&&b.cue===undefined||extraQuestion(it)?.spots))return;
  it.help[2]='文字辅助';if(!b.outside)it.help[5]='文字辅助';
  if(it.kind==='direction')it.help[4]='文字辅助';delete b.pick;save();return paper();
 case 'paperPick':{
  b.pick=+v;save();
  for(const node of root.querySelectorAll('[data-ca=paperPick]'))node.setAttribute('aria-pressed',String(node===button));
  for(const node of root.querySelectorAll('[data-marker]'))node.classList.toggle('chosen',Number(node.dataset.marker)===b.pick);
  const confirm=root.querySelector('[data-ca=paperConfirm]');
  confirm.disabled=false;
  revealConfirmation(button,confirm);return;
 }
 case 'paperSkip':return paperStep(b.first?{terms:b.first,recalledAt:b.recalledAt,choice:b.cue}:{skipped:true});
 case 'paperOpen':return paperStep(values()[0]?{answer:values()[0]}:{skipped:true});
 case 'paperName':case 'paperBlank':{
  const terms=c==='paperBlank'?[]:values();delete b.draft;
  if(c==='paperBlank'&&it.kind==='recall'){b.identify=true;save();return paper()}
  if(it.kind==='reserved'){referenceNow(b);b.recalledAt=now();b.first=terms;save();return paper()}
  return paperStep(terms.some(Boolean)?{terms}:{skipped:true});
 }
 case 'paperConfirm':{
  const j=it.order[b.pick];
  if(b.identify)return paperStep({identified:it.names[j]});
  if(b.cue!==undefined)return paperStep({terms:b.first,recalledAt:b.recalledAt,choice:b.cue,concept:it.meanings[j]});
  if(it.kind==='reserved'){referenceNow(b);b.cue=j;delete b.pick;save();return paper()}
  return paperStep({choice:j});
 }
 case 'paperSubmit':return submit();
 case 'report':return report(v);
 case 'mark':return mark(+d,id);
 case 'markSave':{
  if(!['D','D5'].includes(id)||!run(id)?.valid||!run(id).results[+d]?.answer||run(id).results[+d].outside)return report(id);
  const scores=Array.from(root.querySelectorAll('select'),x=>x.value),why=values()[0],marks=run(id).results[+d].marks;
  if(scores.includes('')||!why||marks.length>=2)return window.TP.toast('请逐项评分并写明具体依据');
  marks.push({scores:scores.map(Number),why});save();return report(id);
 }
 }
}
if(reliable()&&Object.values(s.help||{}).some(h=>h.pending)){
 for(const h of Object.values(s.help))if(h.pending){h.when=now();h.pending=false}
 save();
}
if(s.book)where='resume';
if(where&&typeof where==='object'){
 if(!needs(where.kind,where.ref,where.cards))return studio(where.kind==='unit'?where.ref:where.kind+':'+where.ref);
 return;
}
if(/^table-[0-4]$/.test(where))tableLesson(+where.slice(6));
else if(where?.startsWith('drill-')&&ids.includes(where.slice(6)))drillFrom(where.slice(6));
else if(where==='next')today();
else if(where?.startsWith('recall-')&&ids.includes(where.slice(7)))act('review',where.slice(7)+'-u-1');
else act(where||'home','');
