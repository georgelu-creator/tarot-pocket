/* Optional names are local display metadata. No question text or network input. */
(() => {
 'use strict';
 const count=id=>id==='sc21'?3:['sc05','sc12','sc16'].includes(id)?2:0;
 const letter=i=>'ABC'[i];
 function clean(text){
  if(typeof text!=='string')return '';
  return text.replace(/[<>\x00-\x1F\x7F-\x9F]/g,'').trim().slice(0,20).replace(/[\uD800-\uDBFF]$/,'').trim();
 }
 function normalize(id,labels){
  if(!count(id)||!Array.isArray(labels))return;
  const names=Array.from({length:count(id)},(_,i)=>clean(labels[i]));
  return names.some(Boolean)?names:undefined;
 }
 function sessionNames(id){
  const edited=history.state?.choice;
  if(edited?.id===id)return normalize(id,edited.labels);
 }
 function caption(id,labels){
  return normalize(id,labels)?.map((v,i)=>v?letter(i)+' · '+v:'').filter(Boolean).join('　')||'';
 }
 function position(id,labels,index,original){
  const slot=id==='sc21'?index:index===0?-1:(index-1)%2;
  const name=normalize(id,labels)?.[slot];
  if(!name)return original;
  const suffix=id==='sc21'?'':original.replace(/^\d+ · /,'').replace(/^[AB]\s*·\s*/,'');
  return letter(slot)+' · '+name+(suffix?' · '+suffix:'');
 }
 function editor(id,active,esc){
  if(!count(id))return '';
  const labels=active?active.labels:sessionNames(id);
  const summary=caption(id,labels);
  if(active)return summary?'<p class="choice-summary">'+esc(summary)+'</p>':'';
  return '<details class="choice-editor"><summary>'+esc(summary||'给选项命名（选填）')+'</summary>'+
    '<p>可以留空。名称会出现在解读、记录和分享里，建议用简称。</p>'+
    Array.from({length:count(id)},(_,i)=>'<label>'+letter(i)+'<input type="text" maxlength="20" autocomplete="off" autocorrect="off" spellcheck="false" aria-label="选项 '+letter(i)+' 的名称" placeholder="选项 '+letter(i)+' 的名称" value="'+esc(labels?.[i]||'')+'"></label>').join('')+
    '</details>';
 }
 function slot(id,labels,index,original,tag,esc){
  const tagAttrs=count(id)?' data-choice-slot="'+index+'" data-original="'+esc(original)+'"':'';
  return '<'+tag+tagAttrs+'>'+esc(position(id,labels,index,original))+'</'+tag+'>';
 }
 function bind(id){
  if(!count(id))return;
  const panel=document.querySelector('main .choice-editor');
  if(!panel)return;
  const inputs=[...panel.querySelectorAll('input')];
  let last=JSON.stringify(sessionNames(id));
  const update=()=>{
   const labels=normalize(id,inputs.map(el=>el.value));
   const next=JSON.stringify(labels);
   if(last===next)return;
   // Only committed text goes into this page's local history entry. A Chinese
   // keyboard can emit many intermediate events for each syllable.
   history.replaceState({...history.state,choice:{id,labels}},'');
   last=next;
   panel.querySelector('summary').textContent=caption(id,labels)||'给选项命名（选填）';
   document.querySelectorAll('main [data-choice-slot]').forEach(el=>{
    el.textContent=position(id,labels,Number(el.dataset.choiceSlot),el.dataset.original);
   });
  };
  panel.addEventListener('input',ev=>{if(!ev.isComposing)update()});
  panel.addEventListener('compositionend',update);
  panel.addEventListener('change',ev=>{ev.target.value=clean(ev.target.value);update()});
 }
 window.PocketLabels={sessionNames,caption,position,editor,slot,bind};
})();
