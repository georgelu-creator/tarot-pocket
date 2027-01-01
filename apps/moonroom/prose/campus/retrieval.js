// The guided course and the independent papers never share a question ID.
// A lesson checkpoint is a v2 lesson. An older offline build can open the
// corresponding reading page without interpreting a new index as an old quiz.
const trailSteps=['记住三处线索','看图想词','从词找图','拆开牌名','补出结构词','读一次正位','正位 · 找三处依据','把牌转过来','逆位 · 找三处依据','换个现场','多选 · 分清方向'];
const drillTitle=['','','','','','','','','','','','看图找位置','换种方式拆牌','辨认线索','换个角度看图','正位 · 再找一处依据','逆位 · 换个例子','换一个现场','回到另一处图像'];
const sourceKey=(id,name)=>'trail1/'+id+'/'+name;
function trailTask(id,t){
 const f=fieldnotes[id],i=t.i,d=t.d;
 const row=(name,skill,prompt,options,props={})=>({family:sourceKey(id,name),skill:t.reviewSkill??skill,prompt,options,...props});
 if(i===1||i===2){
  const j=(t.anchor+i-1)%3;
  const part=fieldTask(id,i===1?'image':'word',j);
  return row('links',i===1?1:2,part.prompt,part.rows,{tip:f.links[j][2]});
 }
 if(i===4){
  const q=task(id,d==='u'?12:14);
  return row('root',3,q.prompt,q.answers,{keys:q.keys,tip:f.root});
 }
 if(i===6||i===8){
  const options=f[d].slice(1);
  return row(d,d==='u'?5:4,f.scene[d],options.map(([line,why])=>[line,false,why]),{targets:f.targets[d],tip:d==='u'?f.why:f.turn});
 }
 if(i===9){
  const g=transferCases[id];
  return row('transfer',d==='r'?4:5,g.scene+' '+g[d],g.rows.map(([v,why],j)=>[v,j===(d==='u'?0:1),why]),{tip:d==='u'?f.why:f.turn});
 }
 if(i===10||i===13){
  const m=i===10;
  const q=fieldTask(id,m?'both':'contrast',d==='u'?0:1);
  return row('contrast',d==='u'?5:4,q.prompt,q.rows,{multi:m,tip:f.trap});
 }
 if(i===11||i===14){
  const p=pins(id),k=t.anchor;
  return row('spot',i===11?2:1,i===11?'看圆环所在的地方。哪句话说明了它在这张牌里的作用？':'从「'+p[k][3]+'」回到牌上，哪处能找到这个意思？',
   p.map((x,j)=>[x[i===11?3:2],j===k,x[2]+' → '+x[3]+'。'+x[4]]),{focus:i===11?k:-1,tip:p[k][4]});
 }
 if(i>=15){
  // Reuse actual studio IDs for earlier material. No old item is rebranded
  // as a new family. Every remedial step in the course has a different case.
  const q=task(id,i===15?2:i===16?3:i===17?(d==='u'?4:1):0);
  return row('parallel',q.skill,q.prompt,q.answers,{family:q.family,tip:d==='u'?f.why:f.turn});
 }
 if(i===12){
  const q=task(id,9);
  return row('derive',3,q.prompt,q.answers,{tip:f.root});
 }
 return null;
}
function orientationFor(id){
 const prior=s.history.findLast(e=>e.family===sourceKey(id,'transfer'));
 return prior?.side==='u'?'r':'u';
}
function startTrail(id,i=0,mode='course',d='u',step=i,anchor,avoid,reviewSkill){
 const f=fieldnotes[id];
 if(!f)return dashboard();
 if(i===18)d='u';
 else if(i===9&&mode==='course')d=orientationFor(id);
 else if([7,8].includes(i))d='r';
 else if([0,1,2,3,5,6].includes(i)&&mode==='course')d='u';
 const t={i,step,d,mode,anchor:anchor??E.shuffle([0,1,2])[0],picks:[],order:[],hint:false,choices:false};
 if(reviewSkill!==undefined)t.reviewSkill=reviewSkill;
 const q=trailTask(id,t);
 if(q){
  t.order=E.shuffle(q.options.map((_,k)=>k));
  if(q.targets)t.targets=E.shuffle([0,1,2]);
  if(i===9)t.visualOrder=E.shuffle([0,1,2,3]);
  // Move the answer if the variant would otherwise repeat its slot.
  if(avoid!=null&&!q.targets&&!q.multi&&q.options[t.order[avoid]]?.[1]){
   const k=(avoid+1)%t.order.length;
   [t.order[avoid],t.order[k]]=[t.order[k],t.order[avoid]];
  }
 }
 s.activity={kind:'lesson',id,page:step<3?1:step<7?2:3,pin:0,drill:t};
 nameShown(id);s.intro=true;
 if(!q||t.hint)expose(id,d,i===0?[1,2]:i===3?[3]:[1,4,5],'单牌讲解');
 s.lastSeen[id]=now();save();activity();
}
function drillFrom(id){return learn(id)}
const pinLegend=id=>pins(id).map(x=>'<p><b>'+x[2]+'</b> · '+x[3]+'</p>').join('');
function drillIntro(id,i){
 const f=fieldnotes[id];
 if(i===0)return art(id)+note(f.hook)+'<h2>'+facts(id,'u')+'</h2><p>'+f.why+'</p>'+
  f.links.map(([what,word])=>'<p>'+what+' → <b>'+word+'</b></p>').join('')+
  list('词义与例句','<p>'+text(id,'u').teach[0]+'</p>'+window.WordBridge[id].map(([word,line])=>list(word,'<p>'+line+'</p>')).join(''))+
  list('牌图与释义来源','<p>'+refs[id].core+'</p><p>Rider–Waite–Smith 牌图。画面事实与课程解释分开，个人联想可以不同。</p>')+
  '<small>下一步合上讲解，试着用自己的话说出关键词。</small>';
 if(i===3)return art(id)+note(f.root)+'<p>'+structure(id)+'</p>'+list('回到图上看四处细节',pinLegend(id));
 if(i===5)return art(id)+note(f.example)+
  list('再看一个例子','<p>'+text(id,'u').teach[1]+'</p><p>'+window.Transfer[id].scene+'</p>'+note(window.Transfer[id].reason))+
  list('换到不同位置',['现状','阻碍','建议'].map((x,i)=>'<p>'+x+' · '+roleNotes[id][['state','obstacle','advice'][i]]+'</p>').join(''))+
  '<small>这是现代情境示范。接下来换个故事，为三种读法各找一句依据。</small>';
 return art(id,'r')+note(facts(id,'r'))+'<p>'+f.turn+'</p><h2>换到生活里</h2><p>'+f.reverse+'</p><h2>容易误读的地方</h2>'+note(f.trap)+
  list('还有哪些可能','<p>'+text(id,'r').teach.join('</p><p>')+'</p><small>情境是帮助理解变化的象征解释，不能预测实际结果。</small>');
}
function trailPage(a,keep=false,lecture=false){
 const {id,drill:t}=a,{i,d,picks,order}=t,q=trailTask(id,t);
 const skills=lecture?(i===0?[1,2]:i===3?[3,5]:[1,4,5]):!q||t.hint||t.done?[1,2,3,4,5]:[q.skill];
 const nameDue=!reliable()||eligible(id,d,0,now())||!lecture&&eligible(id,d==='u'?'r':'u',0,now());
 const other=d==='u'?'r':'u';
 const stale=nameDue||skills.some(k=>eligible(id,d,k,now()))||i===10&&[4,5].some(k=>eligible(id,other,k,now()));
 // The final contrast exposes examples of both orientations. Neither
 // should be mistaken for unaided transfer later in the same session.
 if(i===10)expose(id,other,[4,5],'随堂对照');
 if(!lecture||nameDue)nameShown(id);
 expose(id,d,skills,lecture?({0:'正位教学',3:'示范',7:'逆位教学'})[i]:t.done?'随堂核对':t.hint?'随堂提示':'单牌课');
 if(stale&&!save())return;
 const main=t.mode==='course'||t.mode==='repair';
 const hidden=(i===4&&!t.done||i===1&&!t.choices&&!t.done);
 let html=lessonHead(id,t.step,trailSteps[i]||drillTitle[i],hidden,t.mode,i===10?'正逆对照':q?sideName(d):'');
 const leave=saveLink();
 if(!q)return draw(html+drillIntro(id,i)+go(lecture?'forward':'trailNext',({0:'合上讲解，试着回想',3:'试着补出结构词',5:'我来读正位',7:'我来读逆位'})[i])+leave);
 const cue=transferCases[id].cue;
 if(i===9&&t.visual===undefined){
  const pic=pins(id);
  html+=art(id,'u')+'<h2>先想画面，再读故事</h2><p>'+transferCases[id].scene+'</p>'+note(cue[0]);
  const selected=t.point!==undefined;
  html+=t.choices?t.visualOrder.map((k,j)=>btn('trailPoint',(t.point===k?'✓ ':'')+pic[k][2],j,'ca-choice','aria-pressed="'+(t.point===k)+'"')).join('')+
   '<small role="status">'+(selected?'已选一处。下一步读完整故事，再一起核对。':'选择一处课中学过的图像细节。')+'</small>'+
   btn('trailLock','记下这处，读下半题','','campus-go',selected?'':'disabled'):go('trailChoices','想好了，找出那处细节');
  if(t.hint)html+=note(pic[cue[1]][3]);
  return draw(html+(!t.hint?link('trailHint','想不起来，看一条线索'):'')+link('trailPass','跳过此题，留到下次')+leave,{keep});
 }
 const reveal=t.done||t.choices||q.targets||q.multi||i===9||i===13;
 const rows=q.options;
 const paired=q.targets;
 const target=paired?t.targets[Math.min(picks.length,2)]:0;
 html+=art(id,d,(i===4&&!t.done)||(i===1&&!reveal),q.focus??-1)+orientation(d)+'<h2>'+(i===1&&!reveal?'收起刚才的词。看着图，说出一个关键词和支持它的那处细节。':q.prompt)+'</h2>';
 if(i===4&&!t.done)html+='<small>用课上学过的元素、宫廷称呼或大牌编号回答。</small>';
 if(t.hint)html+=note(q.tip);
 if(t.done){
  const why=k=>'<p><b>'+rows[k][0]+'</b><br>'+rows[k][2]+'</p>';
  let report='';
  if(paired){
   report=t.targets.map((k,j)=>{
    const v=picks[j];
    return '<h3>'+paired[k]+'</h3><p>'+(v===k?'✓ 对上了':'你选的「'+rows[v][0]+'」更符合「'+paired[v]+'」。')+'</p>'+why(k);
   }).join('');
   const drill=fieldnotes[id][d];
   report+=list('换个问法，抓住重点','<p>'+drill[0]+'</p><p>'+drill[1][0]+' · '+drill[1][1]+'</p>');
  }else{
   if(t.given)report+='<p>你填了「'+esc(t.given)+'」。'+(t.ok?'':structureContrast(id,t.given))+'这张牌对应的结构词是「'+q.keys[0]+'」。</p>';
   report+=order.filter(k=>q.multi||picks.includes(k)||rows[k][1]).map(k=>{
    const picked=picks.includes(k),right=rows[k][1];
    return '<b>'+(right?picked?'选对了':t.given?'回到牌图':i===4?'这张牌的结构词':'漏掉的依据':picked?q.multi?'多选了':i===4?'你选的结构词':'你选的细节':'背景信息')+'</b>'+why(k);
   }).join('');
  }
  if(i===9){
   const pic=pins(id),v=t.visual,k=cue[1],answered=rows[picks[0]][1];
   report='<h3>第一步 · '+(v===k?'找到了图上依据':'再认一处图像')+'</h3><p>'+cue[0]+'</p>'+
    (v===k?'':'<p>你选了「'+pic[v][2]+'」。'+pic[v][4]+'</p>')+
    note(pic[k][2]+' · '+cue[2])+'<h3>第二步 · '+(answered?'故事判断吻合':'对照两种做法')+'</h3>'+report;
  }
  const correct=t.ok,change=!correct&&(t.mode==='course'||t.mode==='review');
  if(change&&(i===1||i===2)){
   report+='<h3>换题前，先认清四处图像</h3>'+pinLegend(id);
  }
  return draw(html+'<section class="ca-tint" role="status"><h2>'+(correct?'依据吻合':'把两处区别分开看')+'</h2>'+report+
   '<small>'+(correct?'本次只记练习。':'已记下这处错因。')+' 到期再独立回想。</small></section>'+
   go('trailNext',change?'换一道题，试试刚才的区别':main?t.step===10?'完成本课':'继续 · '+trailSteps[t.step+1]:'继续今天课程')+
   (change?link('trailPass','这次先不重试'):'')+leave,{focus:'[role=status]'});
 }
 if(!reveal){
  html+=i===4?'<label>填一个结构词，也可以直接点选<input autocomplete="off" maxlength="20" value="'+esc(t.draft||'')+'"></label>'+go('trailCheck','核对填空')+btn('trailChoices','换成点选'):
   go('trailChoices','想好了，选出对应的'+(i===2||i===14?'画面':i===1?'意思':'依据'));
 }else{
  if(paired){
   html+='<p>给三种读法各找一句依据。每次都可以选任意一句。</p>'+
    t.targets.slice(0,picks.length).map((k,n)=>'<p>'+paired[k]+' → '+rows[picks[n]][0]+'</p>').join('')+
    '<h3>'+(picks.length<3?'第 '+(picks.length+1)+' 处 · '+paired[target]:'三处都选好了')+'</h3>';
  }
  const ready=paired?picks.length===3:picks.length>0;
  html+=order.map((k,j)=>{
   const mark=paired?false:picks.includes(k);
   return btn('trailPick',(mark?'✓ ':'')+rows[k][0],j,'ca-choice','aria-pressed="'+mark+'" '+(paired&&ready?'disabled':''));
  }).join('')+'<small role="status">已选 '+picks.length+(paired?' / 3':q.multi?' 项 · 可多选':' / 1')+'</small>'+
   (paired&&picks.length?btn('trailUndo','撤回上一处'):'')+btn('trailCheck','核对答案','','campus-go',ready?'':'disabled');
 }
 draw(html+(!t.hint?link('trailHint','看一条线索'):'')+link('trailPass','跳过此题，留到下次')+leave,{keep,focus:keep?'':paired&&picks.length?'h3':reveal&&t.choices?'h2':''});
 const input=root.querySelector('input');
 if(input)input.oninput=()=>{t.draft=input.value.replace(/[<>]/g,'').slice(0,20);save()};
}
const trailIs=e=>!!e?.family?.startsWith('trail1/');
function trailReview(id,d,skill){
 const key=id+d+skill;
 const previous=s.history.findLast(e=>e.id===id&&e.side===d&&e.skill===skill&&e.mode!=='skip');
 const pool=skill===2?[2,11]:skill===3?[4,12]:[9,d==='u'?6:8,13];
 // Old mistakes and their original answer rows remain readable.
 if(skill<2||(!trailIs(previous)&&!s.mistakes[key]&&!previous?.trace))return false;
 const last=previous?.family;
 const index=pool.filter(i=>trailTask(id,{i,d,anchor:0}).family!==last);
 const i=index.find(i=>!s.history.some(e=>e.family===trailTask(id,{i,d,anchor:0}).family))??index[0];
 startTrail(id,i,'review',d,i,undefined,undefined,skill);return true;
}
function trailRecord(a,q){
 const {drill:t,id}=a;
 const {i,d,picks,targets}=t;
 const contentOk=targets?targets.every((k,j)=>picks[j]===k):t.given?
  q.keys.some(k=>E.form(k).toUpperCase()===E.form(t.given).toUpperCase()):
  q.options.every((x,j)=>x[1]===picks.includes(j));
 const ok=contentOk&&(i!==9||t.visual===transferCases[id].cue[1]);
 t.done=true;t.ok=ok;
 const retry=t.mode==='repair'||t.mode==='again',repeat=retry||s.history.some(e=>e.family===q.family);
 const trace={i,anchor:t.anchor,picks:picks.slice(),hint:t.hint,retry,typed:!!t.given,...(targets?{targets:targets.slice()}:{}),...(i===9?{visual:t.visual}:{})};
 const key=id+d+q.skill,error=s.mistakes[key];
 if(i===9){
  const imageOK=t.visual===transferCases[id].cue[1];
  log(id,d,2,q.family,'lesson',imageOK,{repeat,assisted:true,trace:{...trace,image:true}});
 }
 log(id,d,q.skill,q.family,'lesson',contentOk,{repeat,assisted:true,trace});
 // A just-seen answer cannot resolve an error. A different unprompted
 // exercise at a later review can retire a practice error, never a paper.
 const remedial=error&&s.history.findLast(e=>e.id===id&&e.at===error.at&&e.family===error.family&&e.side===d&&e.skill===q.skill&&!e.ok);
 if(contentOk&&!t.hint&&remedial?.mode==='lesson'&&error.family!==q.family&&t.mode==='review'&&reliable()&&now()-error.at>=E.day)delete s.mistakes[key];
 expose(id,d,[1,2,4,5,q.skill],'随堂核对');
 save();activity();
}
function trailAdvance(a,pass=false){
 const {id,drill:t}=a,{step,i,mode,d,anchor}=t,q=trailTask(id,t);
 const main=mode==='course'||mode==='repair';
 if(q&&pass&&!t.done){
  const at=now(),key=id+d+q.skill;
  s.history.push({id,side:d,skill:q.skill,at,mode:'skip',family:'暂缓',valid:false});
  const touch=s.touches[key]||{id,side:d,skill:q.skill,step:0,misses:0};
  if(!touch.due||touch.due<=at||touch.due>at+E.day)touch.due=at+E.day;
  s.touches[key]=touch;
  expose(id,d,[q.skill],'随堂跳过');
 }
 if(q&&!pass){
  if(!t.done)return;
  if(!t.ok&&['course','review'].includes(mode)){
   const other=({1:14,2:11,4:12,6:15,8:16,9:17,10:18,11:2,12:4,13:9,14:1,15:9})[i];
   const at=q.multi||q.targets?null:t.order.indexOf(q.options.findIndex(r=>r[1]));
   return startTrail(id,other,main?'repair':'again',d,step,(anchor+1)%3,at);
  }
 }
 if(!main)return afterReview();
 if(step===10)return finish(id);
 // After a word-to-picture repair, change the cue again before the
 // scheduled reverse lookup. Keep the original anchor for all saved items.
 const follow=mode==='repair'&&i===14?(anchor+1)%3:anchor;
 startTrail(id,step+1,'course',d,step+1,follow);
}
function trailAction(a,action,v){
 const {id,drill:t}=a,q=trailTask(id,t);
 if(action==='trailNext'||action==='trailPass')return trailAdvance(a,action==='trailPass');
 if(!q||t.done)return;
 switch(action){
 case 'trailPoint':t.point=t.visualOrder[+v];break;
 case 'trailLock':if(t.point===undefined)return;t.visual=t.point;break;
 case 'trailChoices':t.choices=true;break;
 case 'trailHint':t.hint=true;expose(id,t.d,[1,2,4,5,q.skill],'随堂提示');break;
 case 'trailUndo':t.picks.pop();break;
 case 'trailPick':{
  const k=t.order[+v];
  if(q.targets){if(t.picks.length<3)t.picks.push(k)}
  else if(q.multi){const j=t.picks.indexOf(k);if(j<0)t.picks.push(k);else t.picks.splice(j,1)}
  else t.picks=[k];
  break;
 }
 case 'trailCheck':
  if(q.keys&&!t.choices){
   const given=values()[0]?.trim();
   if(!given||/[<>]/.test(given))return window.TP.toast('可以写一个词，也可以换成点选');
   t.given=given;
  }else if(!t.picks.length||q.targets&&t.picks.length!==3)return;
  return trailRecord(a,q);
 default:return;
 }
 save();trailPage(a,action==='trailPoint'||action==='trailPick'&&!q.targets);
}
function trailMistake(e){
 if(!e.trace)return '';
 const t={...e.trace,d:e.side},q=trailTask(e.id,t);
 if(t.i===9&&t.image)return '<br>'+esc((t.retry?'错后变式':e.repeat?'再练':'首答')+' · 牌面依据 · '+pins(e.id)[t.visual][2]+(e.ok?'':'。'+transferCases[e.id].cue[2]));
 const j=t.targets?.findIndex((v,k)=>t.picks[k]!==v);
 const k=t.targets?t.picks[j]:t.picks.find(k=>!q.options[k][1]);
 const extra=e.ok?'':k!==undefined?' · '+q.options[k][0]+'。'+q.options[k][2]:t.typed?' · 看结构词 '+q.keys[0]:' · 再找出遗漏的依据';
 return '<br>'+esc((t.retry?'错后变式':e.repeat?'再练':'首答')+(t.hint?' · 看过线索':'')+' · '+(trailSteps[t.i]||drillTitle[t.i])+extra);
}
