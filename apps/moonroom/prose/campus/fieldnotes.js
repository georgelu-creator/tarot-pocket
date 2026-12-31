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
// A non-scoring explanation after the optional classification exercise.
// Main lessons own the only persistent word, picture and matching interactions.
function structurePanel(id){
 const q=fieldTask(id,'structure');
 function mount(box){
  const slot=box?.querySelector('[data-field]');
  if(!slot)return;
  slot.innerHTML='<label>'+q.prompt+'<input autocomplete="off" maxlength="12" placeholder="可以心想，也可以写下来"></label>'+btn('field','核对思路','test','campus-go');
  slot.onclick=event=>{
   const b=event.target.closest('button[data-ca=field]');
   if(!b||b.disabled||!slot.contains(b)||blocked||s.book||!box.isConnected)return;
   event.stopPropagation();
   const given=slot.querySelector('input').value.trim();
   nameShown(id);expose(id,'u',[3],'结构核对');
   if(!save())return;
   const found=q.keys.some(k=>E.form(k).toUpperCase()===E.form(given).toUpperCase());
   slot.innerHTML='<div role="status" tabindex="-1">'+
    (given?'<p>你写下了「'+esc(given)+'」。'+(found?'和本课用词吻合。':structureContrast(id,given))+'</p>':'')+
    '<b>本课用词 · '+q.keys[0]+'</b><p>'+fieldnotes[id].root+'</p></div>';
   showFeedback(slot.querySelector('[role=status]'));
  };
 }
 return {html:'<section class="ca-panel" data-field="'+q.family+'"></section>',mount};
}
