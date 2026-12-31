// In-page worked examples, separate from the durable question/assessment ledger.
// Family names identify content, never an attempt. Retrying, revealing or
// choosing a phrase cannot create mastery or change the learner's schedule.
function fieldTask(id,kind,index=0){
 const f=fieldnotes[id],links=f.links;
 const task=(title,prompt,rows,extra={})=>({title,prompt,rows,family:'field1/'+id+'/'+kind,...extra});
 if(kind==='u'||kind==='r'){
  const [prompt,...opts]=f[kind];
  return task(kind==='u'?'你来读 · 正位':'你来读 · 逆位',prompt,opts.map(([v,why],i)=>[v,i===0,why]),{next:'contrast',side:kind,targets:f.targets[kind]});
 }
 if(kind==='contrast'){
  const [setup,pos,neg,open,up,rev,other]=f.contrast;
  // Different directions of the same comparison are a single family.
  const target=index%2;
  return task('换个故事找证据',setup+' 哪个细节更能说明「'+[up,rev][target]+'」？',[
   [pos,!target,'这一句说的是「'+up+'」。'],[neg,!!target,'这一句更能看出「'+rev+'」。'],[open,false,other+'。']
  ],{next:'both',side:target?'r':'u'});
 }
 if(kind==='both'){
  const [setup,pos,neg,open,up,rev,other]=f.contrast;
  return task('多选 · 分清线索和背景',setup+' 哪两种后续分别支持「'+up+'」和「'+rev+'」？',[
   [pos,true,'正位示范 · '+up+'。'],[neg,true,'逆位示范 · '+rev+'。'],[open,false,other+'。']
  ],{multi:true});
 }
 if(kind==='structure'){
  const q=structureKey(id);
  return task('对照讲解，补全结构词',q.prompt,[],{keys:q.keys});
 }
 const forward=kind==='image';
 return task(forward?'看图记词':'从词找画面',forward?'看到「'+links[index][0]+'」，最容易想起哪层意思？':'哪处细节最能解释「'+links[index][1]+'」？',
  links.map(([fact,meaning,why],i)=>[forward?meaning:fact,index===i,fact+' → '+meaning+'。'+why]),
  {next:forward?'word':'observe',at:index,family:'field1/'+id+'/links'});
}
// Long explanations need a visible beginning on compact phones.
function showFeedback(node){
 node.focus({preventScroll:true});
 node.style.scrollMarginTop='64px';
 node.scrollIntoView({block:'start',behavior:'instant'});
}
function fieldPanel(id,kind){
 // Optional exercises live only on a teaching page. All cues are disclosed
 // before rendering by the existing same-day assistance guard.
 let at=E.shuffle([0,1,2])[0];
 let q,order,picks,done,match,concepts;
 function setup(k,i=0){
  q=fieldTask(id,k,i);match=[];concepts=q.targets?E.shuffle([0,1,2]):[];
  order=E.shuffle(q.rows.map((_,n)=>n));picks=[];done=false;
 }
 setup(kind,kind==='image'?at:0);
 const action=(v,c,attrs='',style='ca-choice')=>btn('field',c,v,style,attrs);
 const labels={word:'反过来，从词找图',observe:'再找两处图像证据',contrast:'换个情境试试',both:'同时找出两种变化'};
 // A situation has three defensible readings. Ask for all three
 // independently, including the two that do not answer the opening question.
 function pairing(caption){
  const n=match.length;
  if(n===3){
   const right=match.every((k,i)=>k===concepts[i]);
   const lines=concepts.map((k,i)=>{
    const pick=match[i],text=q.rows[k][0];
    return '<p><b>'+q.targets[k]+'</b><br>'+(pick===k?'✓ '+text:
     '你选了「'+q.rows[pick][0]+'」，它更贴近「'+q.targets[pick]+'」。<br>对照 · '+text)+'</p>';
   }).join('');
   return caption+'<div role="status" tabindex="-1"><b>'+(right?'三处都找到了':'再看这些区别')+'</b>'+lines+
    '<h3>换成单选，再看一次</h3><p>'+q.prompt+'</p>'+q.rows.map(([v,,why],i)=>
     '<p>'+(i?'再辨 · ':'本题的依据 · ')+v+'<br>'+why+'</p>').join('')+'</div>'+
     action('next',labels[q.next],'','campus-link');
  }
  return caption+'<p>'+fieldnotes[id].scene[q.side]+'</p>'+
   '<small>先想一想，再给三种读法各找一句依据。</small>'+
   '<div data-match tabindex="-1" aria-live="polite">'+
   (n?'<small>上一步已选 · '+q.rows[match[n-1]][0]+'</small>':'')+
   '<h3>配对 '+(n+1)+'/3 · '+q.targets[concepts[n]]+'</h3>'+
   order.map((k,i)=>action('answer'+i,q.rows[k][0])).join('')+
   (n?action('undo','撤回上一项','','campus-link'):'')+'</div>';
 }
 function markup(){
  const caption='<small>随堂练习 · 不计考试成绩</small><h2>'+q.title+'</h2>';
  if(q.targets)return pairing(caption);
  if(q.keys)return caption+'<label>'+q.prompt+'<input autocomplete="off" maxlength="12" inputmode="text" placeholder="可以心想，也可以写下来"></label>'+action('test','核对思路');
  const good=q.rows.every((r,i)=>r[1]===picks.includes(i));
  const result=done?'<div role="status" tabindex="-1"><b>'+(good?'找到了依据':'再看这处区别')+'</b>'+
    [...picks,...order.filter(k=>!picks.includes(k)&&q.rows[k][1])].map(k=>{
     const [v,correct,why]=q.rows[k];
     return '<p>'+(picks.includes(k)?correct?'✓ ':q.multi?'多选了 · ':'你选了 · ':q.multi?'漏选了 · ':'对照 · ')+v+'<br>'+why+'</p>';
    }).join('')+'</div>':'';
  const choices=order.map((k,n)=>action('answer'+n,(picks.includes(k)?'✓ ':'')+q.rows[k][0],
   'aria-pressed="'+picks.includes(k)+'"'+(done?' disabled':''))).join('');
  return caption+'<p>'+q.prompt+'</p>'+choices+(done?result+(q.next?action('next',labels[q.next],'','campus-link'):''):
   q.multi?'<small aria-live="polite">已选 '+picks.length+' 项，可再次点按撤销</small>'+action('submit','核对选择',picks.length?'':'disabled'):'');
 }
 function mount(box){
  const slot=box?.querySelector('[data-field]');
  if(!slot)return;
  const refresh=(focus)=>{
   slot.dataset.field=q.family;slot.innerHTML=markup();
   if(!focus)return;
   const node=slot.querySelector(focus);node.tabIndex=-1;
   showFeedback(node);
  };
  slot.onclick=event=>{
   const b=event.target.closest('button[data-ca=field]');
   if(!b||b.disabled||!slot.contains(b)||blocked||s.book||!box.isConnected)return;
   event.stopPropagation();
   const v=b.dataset.value;
   // The tab can have been idle overnight, or another window may now
   // own a paper. Validate the saved revision before disclosing any clue.
   const compare=q.family.endsWith('/both')||q.family.endsWith('/contrast')||(q.next==='contrast'&&v==='next');
   nameShown(id);
   if(compare){
    for(const d of ['u','r'])expose(id,d,[1,4,5],'情境辨析');
   }else if(q.keys)expose(id,'u',[3],'结构核对');
   else if(q.targets)expose(id,q.side,q.side==='r'?[1,4,5]:[1,2,3,5],'示范');
   else expose(id,'u',[1,2],'正位教学');
   if(!save())return;
   if(v==='test'&&q.keys){
    const given=slot.querySelector('input').value.trim();
    const found=q.keys.some(k=>E.form(k).toUpperCase()===E.form(given).toUpperCase());
    slot.innerHTML='<h2>'+q.title+'</h2><div role="status" tabindex="-1">'+
     (given?'<p>你写下了「'+esc(given)+'」。'+(found?'和本课用词吻合。':'换个说法也可能成立，可以对照下面的讲法。')+'</p>':'')+
     (given&&!found?structureContrast(id,given):'')+'<b>本课用词 · '+q.keys[0]+'</b><p>'+fieldnotes[id].root+'</p></div>';
    showFeedback(slot.querySelector('[role=status]'));return;
   }
   if(q.targets&&v==='undo'&&!done&&match.length){
    match.pop();return refresh('[data-match]');
   }
   if(v==='next'&&done&&q.next){
    if(q.next==='observe'){
     // Reuse the authored wrong details. This scaffold is not a new family.
     const x=fieldnotes[id].links, miss=altered[id];
     q={family:'field1/'+id+'/links',title:'多选 · 只看画面',prompt:'哪两处可以在这张牌上直接看到？',multi:true,
      rows:[0,1].flatMap(j=>[[x[j][0],true,x[j][2]],[miss[j],false,'再看「'+pins(id)[j*2][2]+'」。'+pins(id)[j*2][4]]])};
     order=E.shuffle([0,1,2,3]);picks=[];done=false;
    }else{
     setup(q.next,q.next==='word'?(at+1)%3:q.side==='r'?1:0);
    }
    return refresh('h2');
   }
   if(done||q.keys)return;
   if(/^answer[0-3]$/.test(v)){
    const k=order[Number(v.at(-1))];if(k===undefined)return;
    if(q.targets){
     match.push(k);done=match.length===3;
     return refresh(done?'[role=status]':'[data-match]');
    }
    if(q.multi){
     const i=picks.indexOf(k);if(i<0)picks.push(k);else picks.splice(i,1);
     b.setAttribute('aria-pressed',String(i<0));b.textContent=(i<0?'✓ ':'')+q.rows[k][0];
     slot.querySelector('[aria-live]').textContent='已选 '+picks.length+' 项，可再次点按撤销';
     slot.querySelector('[data-value=submit]').disabled=!picks.length;return;
    }
    picks=[k];
   }else if(v!=='submit'||!q.multi||!picks.length)return;
   done=true;refresh('[role=status]');
  };
  refresh();
 }
 return {html:'<section class="ca-panel" data-field="'+q.family+'"></section>',mount};
}
