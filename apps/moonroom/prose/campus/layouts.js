// Keep the original question, option indices and attempts. One successful
// judgement cannot silently clear a different step's unresolved error.
const tableStages=['demo','guide','solo','repair'];
function tableMisses(k,t){
 if(!t?.tries?.length)return [];
 return [1,2,3].filter(step=>{
  const last=t.tries.findLast(x=>x.step===step);
  return last&&last.pick!==tableCases[k][tableStages[step]].answer;
 });
}

// The demonstration changes with the card the learner inspects. Scaffolding
// fades after the guided scene. Contrast examples belong after submission.
const tableMethods={
 duo:{
  focus:[
   '先分两句说。「三只杯倒了」看得见。「我再也录不好了」要靠别的证据。回头数数还有几只立着。',
   '把两句接成「虽然……，手上还有……可以练」。右边的动作要用到左边仍有的东西。'
  ],
  guide:'两张都是八。先看东西在空中还是在手里，再分清哪张说处境、哪张给回应。',
  solo:'试着用一句话连接两张牌，再说出一个可以向同行者核实的问题。',
  feedback:[
   '把两张牌换位试读。若左边是工匠，眼下可能在反复校音。右边换成飞杖，回应可以是把定稿及时传给各声部。',
   '飞杖倒过来，先查传递中的哪一步出了偏差。若队员说的集合点相同，就收回「没传到」的猜想。',
   '即使两稿确实不合拍，三剑也说不出是谁的错。试试工匠的做法，先修好两句衔接的地方。'
  ]
 },
 'open-three':{
  focus:[
   '「老邻居还愿意来吗」要问本人。改问「怎样开口邀请」，那只递出去的杯才给了我一个可以试的动作。',
   '从两人相向举杯读起也可以。再看递花杯的人，邀请里既有我递出的东西，也要有对方接话的余地。',
   '若把嫩芽移到最左边，仍可以先谈试放映，再问老邻居的记忆。画面可以相连，先后没有预定。'
  ],
  guide:'先任挑两张找联系，再遮住第三张想一想。少了它，提纲里会漏掉哪件事？',
  solo:'从任意一张开口，把三张都用上。倒过来读一次，哪些说法依然有画面依据？',
  feedback:[
   '两只手都从云里伸出，手上却是不同的东西。把「选稿的一条标准」和「能摊开的一页样稿」各指回一张图，再让对方回应。',
   '从工匠开始讲，先比较做工。从举杯的人开始讲，先找同伴的支持。两种讲法都要交代花冠倒转带来的疑问。',
   '把花门放到开头，庆祝仍然说得通。若读成「明年一定再聚」，就替第三张牌加上了日期和承诺。'
  ]
 },
 three:{
  focus:[
   '先用一句话交代现场。几根杖朝向不一，能说明意见在碰头。是否有人故意搅局，还得问当事人。',
   '同一张正位星币四，放在现状可说「各组守着自己的版本」，在阻碍要多问一句「这样守着，什么合不到一起？」',
   '把建议接回中间那张。若难处是各守一版，几个人对着同一张图就能试出差异在哪里。'
  ],
  guide:'我先读左边。人物在两枚币之间腾挪，像两家人在调时间。请接上「难的是……，所以先试……」。',
  solo:'请先自己讲完三句。最后那一步能检验中间的判断吗？如果判断不成立，还得问什么？',
  feedback:[
   '从建议往回查。若分过工，仍是同一人搬土又浇水，天平看似平衡，负重的难处还在。',
   '中间既有阻碍位，也有逆位。把星币三转正，图纸仍在。请两人分别选段，才知道他们用的是不是同一条标准。',
   '把左边守着的工作、中间扛不动的工作和右边能分出的工作说成同一件事，建议才真正接住了难处。'
  ]
 },
 'decision-five':{
  focus:[
   '先把共同条件写清。两种拍法都只有一个月，也都要留出整理时间。若给一边多一倍时间，比较就失了准。',
   '沿左路往上看。骑士稳稳端币，到了工匠手里，怎样才看得到积累？',
   '沿右路往上看。马蹄扬起让人想马上动手，若每次都换布景，谁来收拾？',
   '把成排的星币接回左边那匹停着的马。固定一个机位，能比较的就是光影的变化。',
   '把十根杖接回扬蹄的马。若把道具限制在一箱，原本担心的负担还会一样重吗？'
  ],
  guide:'先沿左路看完起步和延续，再回底部重走右路。两边都要占用什么共同资源？',
  solo:'先沿每条路各讲两句，再说出一个两边都能核对的条件。听完实际安排再作选择。',
  feedback:[
   '两所校区共用一张排班表。把回访和合排放到同一周，才看得出有没有把同一个人算了两次。',
   '两条路都从受过累的人出发。能否留出休整期、能否约定试摆日，是两个可查的条件，不能用牌替主办方答复。',
   '共同的排期不变，分别追到两条路的尽头。街边店消息来得快，可能追加工作。书店起步慢，或能留出独自布展的时间。'
  ]
 },
 celtic:{
  focus:[
   '先把中心翻成一句问题。水要在两杯间流动，三处照片靠谁传递？',
   '十根杖压在一个人身上。把它横在协调这件事上，分工本身也可能成了负担。',
   '目标看希望留下什么。让几代人都能读懂相册，和手里已经有什么材料，分开说。',
   '基础看已经能用什么。递过花杯的旧事能帮助辨认照片里的人，未必就是整理的最终目的。',
   '先问过去发生了什么。搬家打乱旧编号，不能由塔断言接下来还会丢照片。',
   '只往前看一小步。有人一边收图一边补说明，这和全册最后能否查清是两个问题。',
   '右列从我的态度起读。竖剑又伸手，可以先拟规则，也给人补充的机会。',
   '这里要向外求证。家里哪位能照表登记，得问过才知道。',
   '把「我怕遗失」和「清单上确实缺一张」分开。只有后者能在登记表上核对。',
   '回到中心。若不把十根杖分出去，手里有秤也未必来得及逐项核对。'
  ],
  guide:'右列从下往上读。先区分我会怎么做、要去问谁、心里盼什么，再把它们接回中心。',
  solo:'哪句话需要向别人查证？哪句话只描述你的心情？分别说说近期变化和全局的走向。',
  feedback:[
   '拿实际名额对照心里的设想。就算能列出许多想开的课，也得用一张排班表来试配，才知道下周能开几门。',
   '把近期的准入条件放回全局。换到没拿到时段的人的立场看，才知道这条线有没有画偏。',
   '先分清谁能提供种苗和谁在担忧。即便近期选定地块，长期能否轮流浇水仍需再谈。'
  ]
 }
};

// Each session is a guided application. Only the sealed papers certify transfer.
function tableLesson(k){
 if(!window.CoursePractice[k]||s.book)return;
 park();
 const unit=window.CoursePractice[k], lesson=tableCases[k];
 const {title,positions,grid:layout}=lesson;
 const rows=tableStages.map(name=>lesson[name]),method=tableMethods[lesson.id];
 const t=(s.tables||={})[k]||={step:0,focus:0,order:E.shuffle([0,1,2,3]),tries:[]};
 const refresh=()=>{
  if(tableMisses(k,t).length)t.need=true;else delete t.need;
 };
 refresh();
 const due=window.CourseLine.workshopDue(s,k);
 const revisit=due&&due<=now()&&s.activeTable!==k;
 if(revisit){
  // Only a finished, untroubled example can be revisited here. Never replace
  // a selected option or a saved correction still awaiting feedback.
  t.step=t.step===3?2:3;t.focus=0;t.order=E.shuffle([0,1,2,3]);
  delete t.checked;delete t.pick;
 }
 const cards=rows[t.step].cards;
 if(needs('table',k,cards))return;
 s.activeTable=k;delete t.later;
 {
  for(const card of cards){
   const id=card.slice(0,3);
   nameShown(id);expose(id,card.endsWith('r')?'r':'u',[1,2,4,5],'解阵练习');
  }
 }
 if(!save())return;
 function render(keep=false,focus=''){
  const q=rows[t.step],seen=t.step===0||t.checked;
  const cols=Math.max(...layout.map(p=>p[0]));
  const picture=(key,j)=>{
   const id=key.slice(0,3),r=key.endsWith('r'),pos=positions[j].replace(/^\d+ · /,'');
   const name=label(id)+' · '+sideName(r?'r':'u');
   // Reserve the same box before and after asynchronous WebP decode. A change
   // in the row height here can put another answer under a pending tap.
   const image='<span style="display:block;position:relative;aspect-ratio:3/5">'+
    '<img width="72" height="120" style="position:absolute;inset:0;width:100%;height:100%;object-fit:contain;'+(r?'transform:rotate(180deg)':'')+'" src="assets/cards/'+id+'.webp" alt="'+name+'"></span>';
   const caption=lesson.id==='open-three'?pos:(j+1)+' '+pos;
   return btn('deskFocus',image+'<small>'+caption+'</small>',j,'',
    'aria-label="查看'+caption+' '+name+'" aria-pressed="'+(j===t.focus)+'" style="grid-column:'+layout[j][0]+';grid-row:'+layout[j][1]+';padding:3px;min-width:0;overflow-wrap:anywhere;line-height:1.2"');
  };
  const key=q.cards[t.focus],id=key.slice(0,3),r=key.endsWith('r');
  const selected=positions[t.focus]+' · '+label(id)+' · '+sideName(r?'r':'u');
  const nextCard=next();
  let html=head('主题 '+(unit.topic+1)+' · '+['完整示范','一起试读','独立解读','换例补练'][t.step]+'　'+Math.min(t.step+1,3)+' / 3',title)+progress(Math.min(t.step+1,3),3);
  if(revisit)html+=note('上次合读时，有一步还没连起来。换一组牌，看看每张怎样回应同一个问题。');
  if(!t.step)html+=note(lesson.fit)+'<p>'+lesson.limit+'</p>';
  html+='<h2>'+q.question+'</h2><small>点牌看大图和方向</small>'+
   '<div style="display:grid;width:100%;grid-template-columns:repeat('+cols+',minmax(0,1fr));gap:4px;max-width:470px;margin:12px auto">'+q.cards.map(picture).join('')+'</div>'+
   '<div aria-live="polite"><b>'+selected+'</b>'+((seen&&q.reasons)?'<p>'+q.reasons[t.focus]+'</p>':'')+
    (!t.step?'<p>'+method.focus[t.focus]+'</p>':'')+'</div>'+
   list('放大这张牌',art(id,r?'r':'u'));
  const why=()=>q.reasons.map((line,j)=>'<p><b>'+positions[j]+' · '+label(q.cards[j].slice(0,3))+(q.cards[j].endsWith('r')?'逆位':'正位')+'</b><br>'+line+'</p>').join('');
  if(!t.step){
   html+=list('逐张看依据',why(),true)+'<h2>合起来读</h2>'+note(q.summary)+
    go('deskNext','换个情境，一起试读')+practiceLinks(unit.topic,true);
  }else if(!t.checked){
   if(t.step===1)html+=note(method.guide);
   if(t.step===2){
    html+=note(method.solo);
    if(t.compared){
     if(t.reading)html+=list('你先想到的读法','<p>'+esc(t.reading)+'</p>');
    }else{
     html+='<label>先给一句回应，带上你的画面依据（可心答）<textarea rows="3" maxlength="600" placeholder="可留空。写下的内容仅存在本机学习记录和手动备份中。">'+esc(t.reading||'')+'</textarea></label><small>展开读法后保留原稿，方便自行对照。这里不评书面答案。</small>';
    }
   }
   html+='<h2>'+q.ask+'</h2>';
   const choices=t.order.map((j,n)=>{
    const marker=t.pick===j?'已选':String(n+1);
    return btn('deskPick','<span aria-hidden="true">'+marker+' · </span><span>'+q.answers[j][0]+'</span>',j,'ca-choice',
     'style="display:grid;grid-template-columns:3em minmax(0,1fr)" aria-label="'+esc((t.pick===j?'已选 · ':'')+q.answers[j][0])+'" aria-pressed="'+(t.pick===j)+'"');
   }).join('')+
    btn('deskCheck','核对答案','','campus-go',t.pick===undefined?'disabled':'');
   html+=t.step===2?'<details data-compare'+(t.pick!==undefined?' open':'')+'><summary>想好了，对照四种读法</summary>'+choices+'</details>':choices;
  }else{
   const ok=t.pick===q.answer;
   html+='<section role="status" class="ca-tint"><h2>'+(ok?'依据吻合':'再看两种读法的区别')+'</h2>'+
    '<p>你的选择 · '+q.answers[t.pick][0]+'</p><p>'+q.answers[t.pick][1]+'</p>'+
    (ok?'':'<p>更贴合这组牌 · '+q.answers[q.answer].join('</p><p>')+'</p>')+
    '<p>'+method.feedback[t.step-1]+'</p>'+
    list('其余读法',t.order.filter(j=>j!==t.pick&&j!==q.answer).map(j=>'<p>'+q.answers[j].join('<br>')+'</p>').join(''))+'</section>';
   if(t.step===2)html+=(t.reading?'<h2>你的原话</h2><p>'+esc(t.reading)+'</p>':'')+list('逐张核对',why())+q.checks.map(x=>'<p>'+x+'</p>').join('');
   html+='<h2>一种读法</h2>'+note(q.summary)+'<small>只记练习。其他解释也需要具体牌图和问题作依据。</small>';
   const misses=tableMisses(k,t);
   const triedRepair=t.tries.some(x=>x.step===3);
   if(!ok)html+=note('已记入解阵错因。'+(t.step===2&&!triedRepair?'换个问题，再核对一次。':'回看这次选法，找出与原问题对应的那一处。'));
   if(t.step===1&&!t.done){
    html+=go('deskNext',ok?'换一组牌，独立解读':'换个故事，验证刚才的区别');
    if(!ok)html+=link('deskRedo','重做这次试读',1);
   }else{
    const retry=t.step===2&&!ok&&!triedRepair;
    if(retry)html+=go('deskNext','换一道题，试试刚才的区别');
    html+=(retry?btn:go)('deskEnd',(t.need?'保留错因':'完成练习')+(nextCard?' · 下一张 '+label(nextCard):' · 查看进度'));
    if(t.step===1&&!misses.includes(2))html+=link('deskNext','重做独立解读');
    if(t.step===2&&!retry&&!misses.includes(3)){
     if(triedRepair)html+=link('deskNext','重做补练场景');
     else if(t.need)html+=link('deskNext','再换个情境试读');
    }
    if(misses.length)html+=list('待补的读法 · '+misses.length,misses.map(i=>link('deskRedo','重做'+['','一起试读','独立解读','换例补练'][i],i)).join(''),true);
    html+=practiceLinks(unit.topic,true)+link('deskAgain','重新看示范');
   }
  }
  draw(html+saveLink()+link('deskLater','暂缓解阵，继续单牌'),{keep,focus});
  const draft=root.querySelector('textarea'),compare=root.querySelector('details[data-compare]');
  if(draft&&compare){
   draft.oninput=()=>{if(!t.compared){t.reading=draft.value.slice(0,600);save()}};
   compare.ontoggle=()=>{
    if(compare.open&&!t.compared&&compare.isConnected){t.compared=true;draft.readOnly=true;save()}
   };
  }
 }
 tableAction=(c,v)=>{
  const q=rows[t.step];
  if(c==='deskFocus'){t.focus=+v}
  else if(c==='deskPick'&&!t.checked){if(t.step===2)t.compared=true;t.pick=+v}
  else if(c==='deskCheck'&&!t.checked&&t.pick!==undefined){
   t.checked=true;t.tries.push({step:t.step,pick:t.pick,at:now()});
   refresh();
   if(t.step===2)t.done||=now();
  }else if((c==='deskNext'&&t.step<3&&(!t.step||t.checked))||c==='deskAgain'||
   (c==='deskRedo'&&t.checked&&tableMisses(k,t).includes(+v))){
   const previous=t.step?t.order.indexOf(q.answer):-1;
   t.step=c==='deskAgain'?0:c==='deskRedo'?+v:t.step+1;t.focus=0;delete t.pick;delete t.checked;
   t.order=E.shuffle([0,1,2,3]);
   if(previous>=0&&t.order[previous]===rows[t.step].answer){
    const to=(previous+1)%4;
    [t.order[to],t.order[previous]]=[t.order[previous],t.order[to]];
   }
   return tableLesson(k);
  }else if(c==='deskEnd'||c==='deskLater'){
   if(c==='deskLater'||t.need){t.later=true;t.deferredAt=now()}
   // A detour into a spread never advances the single-card cursor.
   delete s.activeTable;
   if(save())return next()?learn(next()):dashboard();
   return;
  }else return;
  if(save())render(c!=='deskCheck',c==='deskCheck'?'[role=status]':'');
 };
 render();
}
let tableAction;
