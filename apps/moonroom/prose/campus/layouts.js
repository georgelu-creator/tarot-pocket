// Each session is a guided application. Only the sealed papers certify transfer.
function tableLesson(k){
 if(!window.CoursePractice[k]||s.book)return;
 park();
 const unit=window.CoursePractice[k], lesson=tableCases[k];
 const {title,positions,grid:layout}=lesson;
 const rows=[lesson.demo,lesson.guide,lesson.solo,lesson.repair];
 const t=(s.tables||={})[k]||={step:0,focus:0,order:E.shuffle([0,1,2,3]),tries:[]};
 s.activeTable=k;delete t.later;
 const cards=rows[t.step].cards;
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
  const missing=[...new Set(rows.flatMap(x=>x.cards).map(id=>id.slice(0,3)))].filter(id=>!met(id));
  const nextCard=window.courseNext(ids,{...s,pathAfter:chapters[unit.topic].ids.at(-1)},met);
  let html=head('主题 '+(unit.topic+1)+' · '+['完整示范','一起试读','独立解读','换例补练'][t.step]+'　'+Math.min(t.step+1,3)+' / 3',title)+progress(Math.min(t.step+1,3),3);
  if(!t.step)html+=note(lesson.fit)+'<p>'+lesson.limit+'</p>'+
   (missing.length?list('先补一张牌，或直接看示范',missing.map(id=>link('learn',label(id),id)).join('')):'');
  html+='<h2>'+q.question+'</h2><small>点牌看大图和方向</small>'+
   '<div style="display:grid;width:100%;grid-template-columns:repeat('+cols+',minmax(0,1fr));gap:4px;max-width:470px;margin:12px auto">'+q.cards.map(picture).join('')+'</div>'+
   '<div aria-live="polite"><b>'+selected+'</b>'+((seen&&q.reasons)?'<p>'+q.reasons[t.focus]+'</p>':'')+'</div>'+
   list('放大这张牌',art(id,r?'r':'u'));
  const why=()=>q.reasons.map((line,j)=>'<p><b>'+positions[j]+' · '+label(q.cards[j].slice(0,3))+(q.cards[j].endsWith('r')?'逆位':'正位')+'</b><br>'+line+'</p>').join('');
  if(!t.step){
   html+=list('逐张看依据',why(),true)+'<h2>合起来读</h2>'+note(q.summary)+
    go('deskNext','换个情境，一起试读')+practiceLinks(unit.topic,true);
  }else if(!t.checked){
   if(t.step===2)html+=note('先在心里说出一段解释和一件能核实的事，再看不同读法。');
   html+='<h2>'+q.ask+'</h2>';
   const choices=t.order.map((j,n)=>{
    const marker=t.pick===j?'已选':String(n+1);
    return btn('deskPick','<span aria-hidden="true">'+marker+' · </span><span>'+q.answers[j][0]+'</span>',j,'ca-choice',
     'style="display:grid;grid-template-columns:3em minmax(0,1fr)" aria-label="'+esc((t.pick===j?'已选 · ':'')+q.answers[j][0])+'" aria-pressed="'+(t.pick===j)+'"');
   }).join('')+
    btn('deskCheck','核对答案','','campus-go',t.pick===undefined?'disabled':'');
   html+=t.step===2?list('想好了，对照四种读法',choices,t.pick!==undefined):choices;
  }else{
   const ok=t.pick===q.answer;
   html+='<section role="status" class="ca-tint"><h2>'+(ok?'依据吻合':'再看两种读法的区别')+'</h2>'+
    '<p>你的选择 · '+q.answers[t.pick][0]+'</p><p>'+q.answers[t.pick][1]+'</p>'+
    (ok?'':'<p>更贴合这组牌 · '+q.answers[q.answer].join('</p><p>')+'</p>')+
    list('其余读法',t.order.filter(j=>j!==t.pick&&j!==q.answer).map(j=>'<p>'+q.answers[j].join('<br>')+'</p>').join(''))+'</section>';
   if(t.step===2)html+=list('逐张核对',why())+q.checks.map(x=>'<p>'+x+'</p>').join('');
   html+='<h2>一种读法</h2>'+note(q.summary)+'<small>只记练习。其他解释也需要具体牌图和问题作依据。</small>';
   if(t.step===1)html+=go('deskNext',ok?'换一组牌，独立解读':'换个故事，验证刚才的区别');
   else{
    const retry=t.step===2&&!ok;
    if(!ok)html+=note('已记入解阵错因。'+(retry?'换个问题，再核对一次。':'回看示范，找出与原问题对应的那一处。'));
    if(retry)html+=go('deskNext','换一道题，试试刚才的区别');
    html+=(retry?btn:go)('deskEnd',(ok?'完成练习':'保留错因')+(nextCard?' · 下一张 '+label(nextCard):' · 查看进度'))+
     practiceLinks(unit.topic,true)+link('deskAgain','重新看示范');
   }
  }
  draw(html+saveLink()+link('deskLater','暂缓解阵，继续单牌'),{keep,focus});
 }
 tableAction=(c,v)=>{
  const q=rows[t.step];
  if(c==='deskFocus'){t.focus=+v}
  else if(c==='deskPick'&&!t.checked){t.pick=+v}
  else if(c==='deskCheck'&&!t.checked&&t.pick!==undefined){
   t.checked=true;t.tries.push({step:t.step,pick:t.pick,at:now()});
   if(t.pick!==q.answer)t.need=true;else delete t.need;
   if(t.step===2)t.done||=now();
  }else if((c==='deskNext'&&t.step<3&&(!t.step||t.checked))||c==='deskAgain'){
   t.step=c==='deskAgain'?0:t.step+1;t.focus=0;delete t.pick;delete t.checked;
   const previous=t.step>1?t.order.indexOf(rows[t.step-1].answer):-1;
   t.order=E.shuffle([0,1,2,3]);
   if(previous>=0&&t.order[previous]===rows[t.step].answer){
    const to=(previous+1)%4;
    [t.order[to],t.order[previous]]=[t.order[previous],t.order[to]];
   }
   return tableLesson(k);
  }else if(c==='deskEnd'||c==='deskLater'){
   if(c==='deskLater')t.later=true;
   s.pathAfter=chapters[unit.topic].ids.at(-1);
   delete s.activeTable;
   if(save())return next()?learn(next()):dashboard();
   return;
  }else return;
  if(save())render(c!=='deskCheck',c==='deskCheck'?'[role=status]':'');
 };
 render();
}
let tableAction;
