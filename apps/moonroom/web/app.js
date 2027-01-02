(() => {
'use strict';
const $=sel=>document.querySelector(sel), main=$('#main'), layer=$('#layer'), I=window.tpIcon;
const D=DrawState,{scenes:S,spreads}=D, cards=TAROT_READING_DECK.cards,C=Object.fromEntries(cards.map(x=>[x.id,x]));
const spread=id=>spreads[S[id].spreadId], session=D.setup(()=>localStorage,msg=>{$('#warning').textContent=msg;$('#warning').hidden=false});
const esc=x=>String(x??'').replace(/[&<>"']/g,m=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[m]));
const dateLabel=(t=new Date())=>`${t.getMonth()+1}月${t.getDate()}日 · 星期${'日一二三四五六'[t.getDay()]}`;
const face=({id,reversed},cls='',loading='eager')=>`<img loading="${loading}" decoding="async" class="face ${cls} ${reversed===true?'rev':''}" src="assets/cards/${id}.webp" alt="${C[id].name}${reversed===true?'逆位':''}">`;
const back='<img class="face backface" alt="" src="assets/design/card-back.svg">';
const front=c=>`${C[c.id].name} · ${c.reversed?'逆位':'正位'}`, orientation=c=>c.reversed?'逆位':'正位';
const nav=[['home','首页','home'],['draw','抽牌','practice'],['study','学牌','leaf'],['lib','牌库','cards']];
const tabs={spreads:'draw',hands:'draw',guide:'draw',table:'draw',result:'draw',manual:'draw',card:'lib',daily:'home'};
const act=(title,cmd,cls='ghost',extra='')=>`<button type="button" class="${cls}" data-do="${cmd}" ${extra}>${title}</button>`;
const open=(t,r,cls)=>act(t,'go:'+r,cls);
const paper=window.createReadingPaper({cards:C,esc,icon:I});
const deckLabel=c=>c.id.startsWith('m')?`大阿卡纳 · ${c.number}`:`${c.suit} · ${c.element}元素`;
let path='',part='',id='',arg='',ticket=0,fan=null,toastTimer,mode='general',filter='all',suit='all',keyword='',hand=[];
const reduced=()=>matchMedia('(prefers-reduced-motion: reduce)').matches;
const lenses={general:'综合判断',timing:'现在行动',love:'感情',career:'事业',money:'财运',academic:'学业',
 view:'对方怎么看我',attitude:'对方的态度',future:'关系发展',evaluation:'上司评价',colleagues:'同事协作',prospects:'职业发展'};
let currentReading=null;
const suits={all:'全部',m:'大阿卡纳',w:'权杖',c:'圣杯',s:'宝剑',p:'星币',star:'收藏'};
const displayName=key=>key==='sc13'?'学业瓶颈':S[key].name;
const groups={all:'常用牌阵',love:'感情',work:'工作',academic:'学业',life:'生活',professional:'专业通用'};
const everyday=new Set(['one','yes-no','open-three','three','timeline','three-options','decision-five','open-five']);
const revision=new URL(document.currentScript.src).search;
const archiveScope=location.pathname.startsWith('/alpha-1216/');
if(archiveScope&&navigator.onLine&&location.hostname==='tarot.georgelu.cn'){
 try{
  if(!Object.keys(localStorage).some(k=>/^tp-studio-(study|ritual)-/.test(k))){
   location.replace('/'+revision+location.hash);
   return;
  }
 }catch{/* Never leave a storage context that cannot be inspected. */}
}
const stash=new Map();
const lessonIntegrity={};
const load=name=>{
  if(!stash.has(name))stash.set(name,new Promise((resolve,reject)=>{
    const expected=lessonIntegrity[name];
    // A versioned page can still belong to a prior worker. Only unchanged
    // lesson aids can use its normal cache route. SRI checks the bytes
    // before execution, including on a retry via the new edition URL.
    const request=local=>{
      const script=document.createElement('script');
      if(expected&&'integrity' in script)script.integrity=expected;
      const reuse=local&&!!script.integrity&&!!window.navigator?.serviceWorker?.controller;
      script.src=name+'.js'+(reuse?'':revision);
      script.onload=resolve;
      script.onerror=()=>{
        script.remove();
        if(reuse&&revision){request(false);return}
        stash.delete(name);reject(Error('资源暂未就绪'));
      };
      document.head.append(script);
    };
    // The memory exercise now restores saved rounds differently. An older
    // controller must not serve that module, even as a speculative first try.
    request(Boolean(expected)&&name!=='studio-play');
  }));return stash.get(name);
};
const reference=()=>Promise.all(['card-knowledge','card-reference'].map(load));
const reader=()=>Promise.all([load('interpret'),load('card-reference'),load('offline-reading'),load('reading-depth'),load('reading-context'),load('reading-major'),load('reading-firewater'),load('reading-airearth')]);
// Menu art is decorative. Keep the original files, but let navigation
// cancel the response body, including on engines where removing src does
// not release the network slot. Reading and lesson images stay native.
let stopPreviews=()=>{};
function menuArt(markup,{defer=false}={}){
 // The reading deck is part of the normal startup, so its measured
 // response tells us whether large previews risk competing with navigation.
 // Fast and locally cached visits keep the original, immediate image path.
 const deck=window.performance?.getEntriesByType?.('resource')
  .find(r=>r.name.split('?')[0].endsWith('/reading-deck.js'));
 if(!defer&&deck&&deck.duration<700)return markup;
 return markup.replace(/src="(assets\/cards\/[mcwps]\d\d\.webp)"/g,'data-preview="$1" src="assets/design/card-back.svg"');
}
function startPreviews(container){
 stopPreviews();
 const images=Array.from(container.querySelectorAll?.('img[data-preview]')||[])
  .filter(img=>img.getAttribute('src')==='assets/design/card-back.svg'&&
   !img.closest('[data-path-topic]:not([open]),.route-all:not([open]),[data-path-topic][hidden]'));
 if(!images.length)return;
 const ctrl=new AbortController(),queue=[];
 const {signal}=ctrl;
 // The paired pictures on the home portal are decorations. On a
 // constrained link let the front one complete before requesting the
 // second, leaving capacity for a visitor opening a lesson or reading.
 const pair=images.length===2&&images.every(img=>img.closest('.portal .pair'));
 let active=0,watch,rest;
 stopPreviews=()=>{
  ctrl.abort();watch?.disconnect();queue.length=0;clearTimeout(rest);
  for(const timer of pending.values())clearTimeout(timer);
  pending.clear();
  stopPreviews=()=>{};
 };
 async function pump(){
  if(signal.aborted||rest||active>=(pair?1:2)||!queue.length)return;
  const img=queue.shift(),src=img.dataset.preview;
  if(!img.isConnected)return pump();
  active++;
  try{
   const response=await fetch(src,{signal,priority:'low'});
   if(!response.ok)throw Error('preview');
   const blob=await response.blob();
   if(signal.aborted||!img.isConnected)return;
   // Keep each decoded preview scoped to its element. No object URL
   // or image cache survives a detached menu.
   const reader=new FileReader();
   reader.onload=()=>{if(img.isConnected&&!signal.aborted)img.src=reader.result};
   reader.onerror=()=>{if(img.isConnected&&!signal.aborted)img.src=src};
   reader.readAsDataURL(blob);
  }catch{
   if(!signal.aborted&&img.isConnected)img.src=src;
  }finally{
   active--;
   if(pair&&!signal.aborted){
    rest=setTimeout(()=>{rest=undefined;pump()},500);
   }else pump();
  }
 }
 // Do not start large, decorative downloads while a menu is sliding
 // past or the visitor is already moving to the next screen.
 const pending=new Map();
 const add=img=>{
  if(pending.has(img)||signal.aborted)return;
  const timer=setTimeout(()=>{
   pending.delete(img);
   watch?.unobserve(img);
   if(img.isConnected&&!signal.aborted){queue.push(img);pump()}
  },500);
  pending.set(img,timer);
 };
 if(typeof IntersectionObserver==='function'){
  watch=new IntersectionObserver(rows=>{
   for(const r of rows){
    if(r.isIntersecting)add(r.target);
    else{clearTimeout(pending.get(r.target));pending.delete(r.target)}
   }
  });
  for(const img of images)watch.observe(img);
 }else images.forEach(add);
}
const legacyLesson=()=>load('learning-depth');
const lesson=async target=>{await Promise.all([target==='campus'?null:legacyLesson(),load('walkthrough'),load('transfer'),load('bridges'),load('practice-prompts'),load('curriculum'),load('spread-lessons'),load('chapter-cases'),load('chapter-matrix'),load('chapter-path'),load('course'),load('fresh-cases'),load('studio-play')]);
 const menu=load('study');
 // Prime the main course when its menu opens. CampusMount runs only
 // after a real choice. A failed preload is evicted by load(), so the
 // action still requests a fresh copy and reports any failure normally.
 if(target==='campus'&&part==='study'&&!stash.has('academy')){
  void load('academy').catch(()=>{ /* optional preload, retried on demand */ });
 }
 await menu;
};
// A transient action belongs to its screen. Do not dismiss a later warning.
let pageNotice;
function toast(msg,local=false){
 const box=$('#toast');
 clearTimeout(toastTimer);
 const dismiss=()=>{
   if(toastTimer!==timer)return;
   clearTimeout(timer);box.classList.remove('on');pageNotice=null;
   if(local)box.textContent='';
 };
 const timer=toastTimer=setTimeout(dismiss,2350);
 pageNotice=local?dismiss:null;
 box.textContent=msg;box.classList.add('on');
 return dismiss;
}
window.TP={toast,legacyLesson,menuArt,startPreviews,stopMenuArt:()=>stopPreviews(),academy:()=>load('academy'),lessonRoute:cid=>{
 if(part!=='study')return;
 const next='study'+(cid?'/'+cid:'');
 if(path!==next){path=next;id=cid||'';history.replaceState({...history.state},'','#'+path)}
}};
let stopChooserImages;
function close(){stopChooserImages?.();if(layer.open)layer.close();layer.replaceChildren();document.body.classList.remove('modal')}
function dismiss(){
 if(layer.open&&history.state?.paper)return history.back();
 close();
}
// WebKit counts pushState and replaceState together (100 per 10 seconds).
// Reserve room for navigation. Allow 40 immediate edits / detail opens plus
// five per second. Every accepted tap completes synchronously, including the
// native write. Only a sustained burst briefly disables the next action.
let nextEdit=0;
function countEdit(){nextEdit=Math.max(performance.now(),nextEdit)+200}
function coolDown(selector){
 const wait=nextEdit-performance.now()-39*200;
 if(wait<=0)return;
 const controls=[...main.querySelectorAll(selector)].filter(btn=>!btn.disabled);
 controls.forEach(btn=>btn.disabled=true);
 setTimeout(()=>controls.forEach(btn=>btn.disabled=false),Math.ceil(wait));
}
function paperLayer(kind,n){
 if(!history.state?.paper){
   // The underlying page stays mounted. Keep its position in the dialog
   // entry itself, so every open only spends one WebKit history write.
   history.pushState({...history.state,y:scrollY,paper:{kind,n}},'');
   countEdit();
 }else if(history.state.y){
   scrollTo(0,history.state.y);
 }
 if(kind==='meaning'){
   const ref=$('.daily-reference');if(ref)ref.open=true;
   openMeaning(n);
 }else{
   const r=part==='daily'?session.data.daily:session.data.history.find(x=>x.uid===id);
   const c=r?.cards.find(x=>x.id===n);
   if(c)show(face(c)+'<h2>'+front(c)+'</h2>','zoom');
 }
}
function show(html,cl=''){
  const dayDetail=part==='daily'&&cl==='reading-detail-dialog';
  layer.className=cl+(dayDetail?' daily-detail':'');
  layer.innerHTML=(dayDetail?act(I('back'),'close','reading-detail-close','aria-label="返回刚才的位置"'):act(I('close'),'close','dismiss','aria-label="关闭"'))+html;
  if(!layer.open)layer.showModal();document.body.classList.add('modal');layer.scrollTop=0;
}
// A touch can emit a compatibility click after pointerup has already opened
// a preview under the finger. Confirmation requires a new press or keyboard.
let previewPressed=false;
layer.addEventListener('pointerdown',()=>{previewPressed=true},true);
layer.addEventListener('click',event=>{
 if(layer.querySelector('.peek')&&!previewPressed&&event.detail>0){event.stopImmediatePropagation();event.preventDefault()}
},true);
layer.addEventListener('cancel',e=>{e.preventDefault();dismiss()});
layer.addEventListener('click',e=>{if(e.target===layer){const b=layer.getBoundingClientRect();if(e.clientX<b.left||e.clientX>b.right||e.clientY<b.top||e.clientY>b.bottom)dismiss()}});
function stars(n=32){return `<span class="constellation" aria-hidden="true">${Array.from({length:n},(_,i)=>`<i style="left:${(i*89.7+6)%99}%;top:${(i*i*8.9+7)%97}%;--delay:-${i%11*.5}s">${i%7===0?'✧':i%4===0?'✦':'·'}</i>`).join('')}</span>`}
function stack(n=5){return `<span class="palm" aria-hidden="true">${Array.from({length:n},(_,i)=>`<span style="--i:${i-(n-1)/2}">${back}</span>`).join('')}</span>`}
function title(eyebrow,heading,desc=''){return `<div class="tit"><div class="kicker">${eyebrow}</div><h1>${heading}</h1>${desc?`<p>${esc(desc)}</p>`:''}</div>`}
function renderShell(){
 pageNotice?.();
 const root=nav.some(([key])=>key===path),dark=part==='table',cur=tabs[part]||part;
 document.body.classList.toggle('night',dark);
 $('meta[name=theme-color]').content='#f8f6f1';
 $('#mast').innerHTML=`<div class="headin">${!root?act(I('back')+'返回','back','quiet backlink','aria-label="返回"'):''}${open('<span class="moonsign">☾<i>✦</i></span><span>秘境梦屿<small>TAROT POCKET</small></span>','home','brand')}${dark?open('暂存离开','draw','quiet'):act(I('save')+'记录','go:records','quiet recordbutton',cur==='records'?'aria-current="page"':'')}</div>`;
 $('#tabs').hidden=dark;
 // A global destination is never replaced with a placeholder or an inline lesson.
 $('#tabs').innerHTML=dark?'':nav.map(([key,t,icon])=>
   act(I(icon)+t,'go:'+key,'navitem',cur===key?'aria-current="page"':'')).join('');
}
function go(next,replace=false){
  if(!replace&&path!==next){
    // WebKit counts both kinds of history write. Store the open rows
    // and offset together, and do not rewrite a restored entry.
    const prev=history.state;
    const spreadList=['hands','spreads'].includes(part)?Array.from(main.querySelectorAll('details[open]'),el=>el.dataset.spread):null;
    if((prev?.y??0)!==scrollY||spreadList&&String(spreadList)!==String(prev?.spreadList||[])){
     history.replaceState({...prev,y:scrollY,...(spreadList?{spreadList}:{})},'');
    }
    const labels=part==='guide'&&next.startsWith('manual/'+id+'/')?(session.data.drafts[id]?.labels||PocketLabels.sessionNames(id)):null;
    history.pushState({depth:(history.state?.depth||0)+1,...(labels?{choice:{id,labels}}:{})},'','#'+next);
  }else if(replace)history.replaceState({depth:history.state?.depth||0},'','#'+next);
  return render(next,0,true);
}
function backPage(){if(layer.open)return dismiss(); if(history.state?.depth>0)return history.back();go(({spreads:'draw',hands:'draw',guide:'draw',manual:'guide/'+id,table:id==='day'?'home':'guide/'+id,card:'lib',result:'draw',study:'study'})[part]||'home',true)}
// Reference pages never read the course, its answers or its backup. An open
// paper can subscribe to a single signal, also across tabs and reloads.
const signalKey=location.pathname.startsWith('/alpha-1216/')?'tp-studio-paper':'tp-web-paper';
window.TP.watchPaper=(started,listener)=>{
 const token=String(started),used=token+'!';
 const check=()=>localStorage.getItem(signalKey)===used;
 if(!check())localStorage.setItem(signalKey,token);
 window.TP.onReference=()=>{if(check())listener()};
 return check;
};
window.addEventListener('storage',e=>{
 if(e.key!==signalKey)return;
 window.TP.onReference?.();
 // A new paper in another tab must cover an already open course map.
 if(part==='study'&&main.querySelector('.course-index')&&/^\d+$/.test(e.newValue||''))window.Study.mount(main,'');
});
window.TP.paperPending=()=>{
 try{return /^\d+$/.test(localStorage.getItem(signalKey)||'')}
 catch{return false}
};
function viewedReference(confirmed=false,started){
 try{
  let open=localStorage.getItem(signalKey);
  if(confirmed===true&&started){
   if(open===started+'!')return true;
   if(open&&open!==String(started)){
    toast('答卷已在其他页面更新。请回到学牌首页。');
    return false;
   }
   open=String(started);
  }
  if(!open||!/^\d+$/.test(open))return confirmed!==true;
  localStorage.setItem(signalKey,open+'!');
  if(localStorage.getItem(signalKey)!==open+'!')throw Error('paper changed');
  window.TP.onReference?.();
  if(confirmed!==true)toast('答卷已保留。查阅后的作答仅计练习。',true);
  return true;
 }catch{toast('无法核对答卷状态，请检查浏览器储存权限。')}
}
window.TP.viewedReference=viewedReference;
window.TP.closePaper=started=>{
 window.TP.onReference=null;
 if(localStorage.getItem(signalKey)?.replace('!','')===String(started))localStorage.removeItem(signalKey);
};
async function render(next,y=0,inApp=false){
  thumbnails?.disconnect();
  // Detached images can keep downloading and block the next screen's scripts.
  // Cancel only unfinished card art in the view that is about to be replaced.
  for(const image of main.querySelectorAll?.('img[src^="assets/cards/"]')||[]){
    if(!image.complete)image.removeAttribute('src');
  }
  stopMotion(true);clearFlight();close();fan?.destroy();fan=null;session.expire();
  stopPreviews();
  const me=++ticket;
  // Keep old bookmarks usable without letting an extra path segment change a reading.
  const [area,key,angle,...rest]=next.split('/');
  if(key&&['table','result','guide','manual'].includes(area)){
    const parts=[area,key];
    if(area==='manual'||(area==='guide'&&angle)){
      parts.push(D.newLens(key,angle));
      if(area==='manual'&&Object.hasOwn(C,rest[0]))parts.push(rest[0],rest[1]==='r'?'r':'u');
    }
    if(parts.join('/')!==next){
      next=parts.join('/');
      history.replaceState(history.state,'','#'+next);
    }
  }
  path=next;[part,id,arg]=path.split('/');
  if(handNote&&(part!=='result'||handNote.uid!==id))handNote=null;
  renderShell();main.className='page '+part.replace(/[^a-z]/g,'');
  main.innerHTML='<div class="waiting" role="status">✦</div>';window.scrollTo(0,0);
  try{
    if(['guide','result','manual'].includes(part)&&!(part==='guide'&&id==='day'))await reader();
    if(part==='manual'&&id==='day')return go('guide/day',true);
    if(part==='lib'||part==='card')await Promise.all(['atlas','definitions','attributions','encyclopedia','major-history','minor-history'].map(load));
    // Direct links and browser history entries open the study room fully
    // loaded. On in-app entry, fetch its older exercises on first use.
    if(part==='study')await lesson(!id&&inApp?'campus':id);
    if(['home','draw'].includes(part)&&session.data.daily)await load('card-reference');
    if(me!==ticket)return;
    if(['table','guide','manual'].includes(part)&&!Object.hasOwn(S,id))return go('draw',true);
    if(part==='card'&&!Object.hasOwn(C,id))return go('lib',true);
    switch(part){
      case 'home':home();break;
      case 'draw':gallery();break;
      case 'hands':case 'spreads':spreadIndex(part==='hands');break;
      case 'records':records();break;
      case 'lib':library();break;
      case 'card':entry();break;
      case 'study':main.innerHTML='';Study.mount(main,id);break;
      case 'guide':mode=Object.hasOwn(lenses,arg)?arg:'general';guide();break;
      case 'manual':{
        mode=Object.hasOwn(lenses,arg)?arg:'general';
        const [, , ,cid,rev]=path.split('/');
        hand=history.state?.hand?.map(x=>x?{...x}:null)||[];
        if(!hand.length&&Object.hasOwn(C,cid))hand.push({id:cid,reversed:rev==='r'});
        manual();break
      }
      case 'table':table();break;
      case 'daily':if(!session.data.daily)return go('guide/day',true);daily(session.data.daily);break;
      case 'result':{let r=session.data.history.find(x=>x.uid===id);if(!r)return go('records',true);result(r);break}
      default:return go('home',true);
    }
    if(me!==ticket)return;
    if(['lib','card','daily','result'].includes(part))viewedReference();
    if(history.state?.paper&&['result','daily'].includes(part)){
      const {kind,n}=history.state.paper;paperLayer(kind,n);return;
    }
    main.focus({preventScroll:true});if(y)requestAnimationFrame(()=>{if(me===ticket)scrollTo(0,y)});
  }catch(err){console.error(err);main.innerHTML=title('暂时无法打开','这页还没准备好','请检查网络后重新载入，已保存的牌局会保留。')+act('重试','retry','solid')+open('首页','home')}
}
function startDay(){
 if(session.data.daily)return go('daily');
 session.start('day');go('table/day');
}
function dailyTile(){
 const c=session.data.daily?.cards[0];
 const message=c?window.TAROT_CARD_REFERENCE.byId[c.id][c.reversed?'reversed':'upright'].message:session.data.drafts.day?'继续今天的日签':'抽今天的牌';
 return act(`<span>${c?face(c):'☾'}</span><span><small>${D.day()}${c?' · 塔罗日运':''}</small><strong>${c?front(c):'塔罗日运'}</strong><span>${esc(message)}</span></span>${I('arrow')}`,'day','daily-tile');
}
function home(){
 const today=session.data.daily?.cards[0],a=new Date(),r=session.data.history[0],recent=Object.values(session.data.drafts).filter(x=>x.id!=='day').sort((a,b)=>b.at-a.at)[0];
 main.innerHTML=`<h1 class="sr">秘境梦屿</h1><div class="house">
 ${act(`${stars(58)}<div class="orbit" aria-hidden="true"><i></i><i></i><i></i><b>✦</b>${today?face(today):back}</div>
 <div class="herotxt"><span class="date">${dateLabel(a)}</span><h2>塔罗日运</h2><p>${today?front(today):'听听今天的自己。'}</p><span class="gild">${today?'重温今日签':session.data.drafts.day?'继续今日签':'抽取今日牌'}</span></div>`,'day','hero')}
 ${open(`<div class="portalcopy"><small>READING</small><h2>开始抽牌</h2><p>${recent?'继续 · '+S[recent.id].name:'选择你的牌阵'}</p></div>${stack(5)}`,'draw','portal velvet')}
 ${open(`<div class="portalcopy"><small>COURSE</small><h2>学牌课程</h2><p class="journey-caption">从认牌到解阵</p></div><span class="pair" aria-hidden="true">${menuArt(face(C.m17)+face(C.m00))}</span>`,'study','portal sand')}
 </div>
 <div class="lower landing-end">
 ${r?`<section class="resume"><div class="headline"><h2>最近解读</h2>${open('查看记录','records','quiet')}</div>${historyRow(r)}</section>`:''}
 ${open(`<span class="atlas-seal">${I('atlas')}</span><span class="atlas-label"><strong>塔罗牌库</strong><small>78 张牌 · 牌义、图像与原典</small></span>${I('arrow')}`,'lib','atlas-link')}
 </div>
 <footer class="foot">${archiveScope?'<p>此处沿用早期预览存档。课程版本与官网相同，两份记录分开保留。</p><a href="/">打开官网存档</a>':''}${act('离线与来源','about','quiet')}</footer>`;
 startPreviews(main);
}
function historyRow(r){return open(`<span class="mini-pair">${r.cards.slice(0,2).map(c=>face(c,'','lazy')).join('')}</span><strong>${displayName(r.id)}${r.lens!=='general'&&lenses[r.lens]?' · '+lenses[r.lens]:''}${PocketLabels.caption(r.id,r.labels)?'<small class="choice-names">'+esc(PocketLabels.caption(r.id,r.labels))+'</small>':''}<small class="record-faces">${r.cards.slice(0,3).map(c=>'<span>'+front(c)+'</span>').join('　')}${r.cards.length>3?' 等 '+r.cards.length+' 张':''}</small><small>${esc(r.reading.headline)}</small><small class="open-reading">查看完整解读 ${I('arrow')}</small></strong>`,'result/'+r.uid,'historyrow')}
let recordLimit=15;
function records(){
 const {history:rows,drafts}=session.data;
 main.innerHTML=title('JOURNAL','我的记录','完整解读保存在这个浏览器里。日运只保留到今天结束。')+
 Object.values(drafts).map(x=>open(`继续 · ${displayName(x.id)}　${x.picked.length} / ${D.size(x.id)}`,'table/'+x.id,'continuation')).join('')+
 (session.data.daily?open('查看今天的日运','daily','continuation'):'')+
 '<div id="backup-tools"></div>'+
 (rows.length?'<div class="headline"><h2>过往解读 · '+rows.length+'</h2>'+act('清空解读','forgetAll','quiet')+'</div>'+rows.slice(0,recordLimit).map(r=>`<div class="stamp">${r.date} · ${new Date(r.at).toLocaleTimeString('zh-CN',{hour:'2-digit',minute:'2-digit'})} ${r.manual?'· 手动选牌':''} ${act('移除','remove:'+r.uid,'quiet')}</div>${historyRow(r)}`).join('')+(rows.length>recordLimit?act('查看更早的解读','older','ghost'):''):`<div class="blankstate">${stack()}<p>还没有揭开的牌阵解读。</p>${open('去抽牌','draw','solid')}</div>`);
 // Restore writes only the course snapshot. Reconnect a paused paper to
 // reference notifications before the reader can leave the import dialog.
 function closeBackup(){
  if(layer.querySelector('[data-backup=course-confirm]:disabled')){
   try{
    const raw=localStorage.getItem(signalKey.replace(/paper$/,'study-v2'));
    if(raw&&!localStorage.getItem(signalKey)){
     const {book}=window.CampusEngine.decode(raw);
     if(book&&!book.outside&&book.pos<book.items.length)
      localStorage.setItem(signalKey,String(book.started));
    }
   }catch{toast('请先继续答卷，核对完成后再查阅参考内容。')}
  }
  close();
 }
 PocketBackup.mount($('#backup-tools'),{show,close:closeBackup,toast});
}
const filters=(obj,active,cmd)=>`<div class="pills">${Object.entries(obj).map(([k,v])=>act(v,cmd+':'+k,'chip',`aria-pressed="${k===active}"`)).join('')}</div>`;
function gallery(){
 const last=Object.values(session.data.drafts).filter(d=>d.id!=='day').sort((a,b)=>b.at-a.at)[0];
 main.innerHTML=title('THE READING ROOM','选择牌阵')+dailyTile()+
 '<div class="spread-actions">'+open(I('atlas')+'基本牌阵 · 27 种','spreads','ghost')+open(I('cards')+'用手中的牌解读','hands','ghost')+'</div>'+(last?open(`继续上次 · ${S[last.id].name}　 ${last.picked.length} / ${D.size(last.id)}`,'table/'+last.id,'continuation'):'')+filters(groups,filter,'group')+'<div id="grid" class="scene-groups"></div>';
 // Keep all six sections mounted. Category chips locate, never filter.
 const sceneButton=s=>open(`${diagram(spread(s.id),'tiny')}<div><strong>${displayName(s.id)}</strong><p>${s.id==='sc18'?'心里有了一个选择，看看牌面更支持哪一边。':s.id==='sc13'?'投入了时间却总卡在同一处，看看复习时哪些方法值得调整。':esc(s.description)}</p><small>${D.size(s.id)} 张 ${session.data.drafts[s.id]?' · 已暂存':''}</small></div>`,'guide/'+s.id,'scene');
 $('#grid').innerHTML=Object.entries(groups).map(([key,label])=>{
   const list=TAROT_READING_SCENARIOS.filter(s=>{
     const group=s.category==='all'?(everyday.has(s.spreadId)?'all':'professional'):s.category==='study'?'academic':s.category;
     return group===key;
   }).sort((a,b)=>D.size(a.id)-D.size(b.id));
   return `<section aria-labelledby="group-${key}"><h2 id="group-${key}" tabindex="-1">${label} <small>${list.length}</small></h2><div class="catalog">${list.map(sceneButton).join('')}</div></section>`;
 }).join('');
}
function spreadIndex(manual){
 const scenes=window.TAROT_READING_SCENARIOS;
 const rows=[...new Set(scenes.map(s=>s.spreadId))].map(key=>spreads[key]).sort((a,b)=>a.positions.length-b.positions.length);
 const picker=d=>scenes.filter(s=>s.spreadId===d.id).map(s=>
  open(esc(displayName(s.id)),manual?'manual/'+s.id+'/'+D.newLens(s.id,'general'):'guide/'+s.id,'ghost')).join('');
 main.innerHTML=title('THE READING ROOM',manual?'用手中的牌解读':'基本牌阵',
  manual?'先选你已摆好的牌阵，再按牌位填入牌和方向。':'按张数查找。点开牌阵，看每一张负责回答什么。')+
  '<div class="spread-index">'+rows.map(d=>`<details data-spread="${esc(d.id)}">
   <summary>${diagram(d,'tiny')}<strong>${esc(d.name)}</strong><small>${d.positions.length} 张</small></summary>
   <div class="spread-copy"><p>${esc(d.bestFor)}</p>
   <ol>${d.positions.map(p=>'<li><strong>'+esc(p.label)+'</strong><p>'+esc(p.description||p.prompt||p.question)+'</p></li>').join('')}</ol>
   ${d.readingTip?'<h3>怎样串联这些位置</h3><p>'+esc(d.readingTip)+'</p>':''}
   <h3>不适合怎样使用</h3><p>${esc(d.avoid)}</p>
   ${d.variant?'<p>'+esc(d.variant)+'</p>':''}
   <h3>来源与版本</h3><p>${d.source.url?.startsWith('https://')?'<a target="_blank" rel="noreferrer" href="'+esc(d.source.url)+'">'+esc(d.source.title)+'</a>':esc(d.source.title)}</p>
   <p>${esc(d.source.note.includes("用户")?"本应用的牌位编排，供对照使用。":d.source.note)}</p><h3>${manual?'按下面的情境选牌':'选择解读情境'}</h3>
   <div class="spread-links">${picker(d)}</div></div></details>`).join('')+'</div>';
 for(const el of main.querySelectorAll('[data-spread]')){
  el.open=history.state?.spreadList?.includes(el.dataset.spread)===true;
  el.ontoggle=()=>{
   if(el.isConnected&&el.open)viewedReference();
  };
 }
}
function layout(d){
 const spec={decision:[[2,3],[1,2],[3,2],[1,1],[3,1]],'relation-cross':[[1,2],[3,2],[2,1],[2,2],[2,3]],celtic:[[2,2],[3,2],[2,1],[2,3],[1,2],[4,2],[5,4],[5,3],[5,2],[5,1]]};
 return d.layoutPositions?.map(p=>[1+Math.round(p.x*(d.layoutGrid.columns-1)),1+Math.round(p.y*(d.layoutGrid.rows-1))])||spec[d.layout]||d.positions.map((p,i)=>d.layout==='grid'?[1+i%3,1+Math.floor(i/3)]:[i+1,1]);
}
function diagram(d,cls,chosen=[]){
 const coords=layout(d),nx=Math.max(...coords.map(p=>p[0])),ny=Math.max(...coords.map(p=>p[1]));
 return `<span class="diagram ${cls}" style="--nx:${nx};--ny:${ny}">${coords.map(([x,y],i)=>{
 const pos=`style="grid-area:${y}/${x}"`,c=chosen[i];
 return c?act(face(c)+`<b>${i+1}</b>`,'zoom:'+c.id+':'+Number(c.reversed),'placed',pos+` aria-label="查看${front(c)}"`):`<span ${pos}>${cls==='tiny'?'':i+1}</span>`
 }).join('')}</span>`;
}
function anglePicker(scene,chosen){
 const modes=D.modesFor(scene);
 if(!modes.length)return '';
 const current=ReadingContext.family(chosen);
 const group=keys=>Object.fromEntries(keys.map(k=>[k,k==='general'&&modes.length===5?'综合':lenses[k]]));
 const choices=scene==='sc18'?null:current==='love'?{love:'我们走近了吗',view:'对方怎么看我',attitude:'对方有好感吗',future:'会更进一步吗'}:
   current==='career'?{career:'工作顺利吗',evaluation:'上司怎么看我',colleagues:'合作有分歧吗',prospects:'还有上升空间吗'}:null;
 return '<div class="angle-picker" role="group" aria-label="解读角度">'+filters(group(modes),current,'lens')+
   (choices?'<div class="angle-questions">'+filters(choices,chosen,'lens')+'</div>':'')+'</div>';
}
function guide(){
 const s=S[id],d=spread(id),active=session.data.drafts[id];
 if(id==='day'&&session.data.daily)return go('daily',true);
 if(active)mode=active.lens;
 const free=D.isFree(id),hasLens=!free&&D.modesFor(id).length>0;
 main.innerHTML=`<div class="setting"><div class="onvelvet">${stars()}${diagram(d,'outline')}</div><section>${title((id==='day'?dateLabel():'牌阵 · '+D.size(id)+' 张'),displayName(id),id==='day'?s.description:ReadingContext.focus(id,mode))}
 ${hasLens&&!active?anglePicker(id,mode):''}
 ${d.positions.length>1?`<ol class="roles${d.positions.length===3?' triplet':''}">${d.positions.map((p,i)=>PocketLabels.slot(id,active?active.labels:PocketLabels.sessionNames(id),i,p.label.replace(/^\d+ · /,''),'li',esc)).join('')}</ol>`:''}
 ${id!=='day'&&!active&&(Object.keys(session.data.drafts).some(key=>key!=='day'))?'<p class="hint">开始洗牌会替换未完成的牌局，已完成的解读和日运不变。</p>':''}
 ${PocketLabels.editor(id,active,esc)}
 <div class="actions">${active?open('继续这次抽牌','table/'+id,'solid'):act('开始洗牌','start','solid')}
 ${id==='day'?'':open('用手中的牌解读','manual/'+id+'/'+D.newLens(id,mode),'ghost')}${active&&id!=='day'?act('重新洗牌','restart','quiet'):''}</div>
 <p class="hint">${id==='day'?'每天一次，当天回来还是同一张。':free?'心里想着一件事就好。选好后，把这几张牌放在一起看。':id==='sc18'?'在心里想一件能用“是”或“否”回答的事。牌面给出倾向和条件，无法预知结果。':id==='sc21'||d.layout==='decision'?'按字母顺序记住选项，也可以直接开始。':'默想与你有关的情境，这次解读只用牌面和牌位。'}</p></section></div>`;
 PocketLabels.bind(id);
}

let motion=null;
// Card flights are visual only. A new overview tap may arrive before the
// previous card lands. Track each animation so it can finish independently.
const flights=new Map();
const timed=d=>d&&Object.hasOwn(D.durations,d.phase);
function stopMotion(keep=false){
 if(!motion)return;
 const {d,end,handle}=motion;
 clearTimeout(handle);motion=null;
 if(keep&&timed(d)&&d===session.data.drafts[d.id]){
   d.motionRemaining=Math.max(0,Math.round(end-performance.now()));
   session.save();
 }
}
function playStage(d){
 stopMotion();
 if(!timed(d)||d.motionPaused||document.hidden)return;
 const duration=D.durations[d.phase];
 const remaining=Number.isFinite(d.motionRemaining)?Math.max(0,Math.min(d.motionRemaining,duration)):duration;
 const me=ticket,phase=d.phase;
 motion={d,end:performance.now()+remaining,handle:setTimeout(()=>{
   if(me!==ticket||d!==session.data.drafts[id]||part!=='table'||phase!==d.phase)return;
   if(session.expire()&&id==='day'){go('home',true);return}
   finishStage(d,true);
 },remaining)};
}
function finishStage(d,natural=false){
 if(!timed(d))return;
 stopMotion();
 const intro=natural&&d.phase==='cutting'&&!d.view&&!d.picked.length;
 D.advance(d);session.save();refreshTable(intro);
}
function toggleAnimation(d,again){
 if(!timed(d))return;
 if(again){stopMotion();delete d.motionRemaining;d.motionPaused=false}
 else {stopMotion(true);d.motionPaused=!d.motionPaused}
 session.save();refreshTable();
}
function clearFlight(){
 for(const [node,timer] of flights){clearTimeout(timer);node.remove()}
 flights.clear();
}
function take(d,index){
 if(!d||!layer.open||!Number.isInteger(index)||!layer.querySelector('.peek [data-do="take:'+index+'"]')||!D.pick(d,index))return;
 const source=$('.peek img').getBoundingClientRect();
 close();session.save();
 fan.update(d.picked);
 const last=d.phase==='reveal',me=ticket;
 if(last){
   $('#tray h1').textContent=id==='day'?'今天的牌':'已选好';
   const count=$('.traybar>span');count.textContent=d.picked.length+' / '+D.size(id);
   const slot=$('.places .target');slot.innerHTML=back;slot.classList.add('landed');
 }else tray(d);
 const target=$('.places i:nth-child('+d.picked.length+')').getBoundingClientRect();
 if(reduced()||!source.width||!Element.prototype.animate){if(last)refreshTable();return}
 const w=target.width||36,h=target.height||60;
 const x=target.width?target.left:innerWidth/2-w/2,y=target.width?target.top:$('#tray').getBoundingClientRect().bottom;
 const node=document.createElement('div');node.className='to-hand';node.innerHTML=back;
 Object.assign(node.style,{left:source.left+'px',top:source.top+'px',width:source.width+'px',height:source.height+'px'});
 document.body.append(node);
 node.animate([{transform:'none'},{transform:`translate(${x-source.left}px,${y-source.top}px) scale(${w/source.width},${h/source.height})`,opacity:.86}],{duration:400,easing:'cubic-bezier(.2,.7,.2,1)',fill:'both'});
 flights.set(node,setTimeout(()=>{
   flights.delete(node);node.remove();
   if(last&&me===ticket&&d===session.data.drafts[id]&&d.phase==='reveal')refreshTable();
 },420));
}
function revealBoard(d){
 const def=spread(d.id),coords=layout(def),n=Math.max(...coords.map(v=>v[0])),rows=Math.max(...coords.map(v=>v[1]));
 return `<div class="fliprow reveal-layout" style="--n:${n};--rows:${rows}">${d.picked.map((j,i)=>{
   const [x,y]=coords[i];
   return `<figure style="--i:${i};grid-area:${y}/${x}"><span>${back}</span><figcaption${d.labels?' class="choice-caption"':''}>${esc(PocketLabels.position(d.id,d.labels,i,def.positions[i].label))}</figcaption></figure>`;
 }).join('')}</div>`;
}
function table(intro=false){
 const d=session.data.drafts[id];
 if(!d)return go(id==='day'&&session.data.daily?'daily':'guide/'+id,true);
 const caption=`<div class="kicker">${displayName(id)}</div>`;
 if(timed(d)&&reduced()){D.advance(d);session.save()}
 if(timed(d)||d.phase==='cut'){
   main.innerHTML=Ritual.view(d,caption,d.motionPaused||document.hidden);
   playStage(d);
 }else if(d.phase==='pick'){
   main.innerHTML=Ritual.progress('pick')+`<section class="pickstage ${D.size(id)===1?'single':'multi'}">${caption}<div id="tray"></div><div id="fan"></div></section>`;
   tray(d);
   fan=Fan.mount($('#fan'),{intro,picked:d.picked,view:d.view,onView:view=>{d.view=view;if(d===session.data.drafts[d.id])session.save()},onPick:i=>{
     if((flights.size&&d.view?.mode!=='overview')||layer.open||d.phase!=='pick'||d.picked.includes(i)||d!==session.data.drafts[d.id])return;
     previewPressed=false;
     show(`<div class="peek">${back}<div class="kicker">牌背 ${i+1}</div><h2>${esc(PocketLabels.position(id,d.labels,d.picked.length,spread(id).positions[d.picked.length].label))}</h2><div class="actions">${act('再看看','close','ghost')}${act('选这张','take:'+i,'solid')}</div></div>`);
   }});
 }else if(d.phase==='reveal'){
   fan?.destroy();fan=null;
   main.innerHTML=Ritual.progress('reveal')+`<div class="ritual reveal">${stars()}${caption}<h1>${id==='day'?'揭开今天的牌':'选好了，揭开这组牌。'}</h1>${revealBoard(d)}<div class="actions">${act(id==='day'?'揭开今天的牌':'揭牌并查看解读','reveal','solid')}${act('换一张牌','undo','quiet')}</div></div>`;
   window.scrollTo(0,0);
 }
}
function tray(d){
 const ps=spread(d.id).positions;
 $('#tray').innerHTML=`<h1 aria-live="polite"${d.labels?' class="choice-tray"':''}>${esc(PocketLabels.position(d.id,d.labels,d.picked.length,ps[d.picked.length].label))}</h1><div class="traybar"><span>${d.picked.length} / ${ps.length}</span><div class="places" style="--n:${ps.length}">${ps.map((p,i)=>`<i class="${d.picked.length===i?'target':''}">${i<d.picked.length?back:i+1}</i>`).join('')}</div>${act('撤回','undo','quiet',d.picked.length?'':'disabled')}</div>`;
}
async function reveal(){
 const d=session.data.drafts[id],me=ticket,row=$('.fliprow');
 if(!d||d.phase!=='reveal'||!row||row.dataset.revealing)return;
 row.dataset.revealing='1';main.querySelectorAll('button').forEach(b=>b.disabled=true);
 try{
   if(d.id!=='day')await reader();
   if(me!==ticket||d!==session.data.drafts[d.id])return;
   if(session.expire()&&d.id==='day')return go('home',true);
   // Lock the selected cards before the first visible frame, even if the user exits mid-flip.
   const r=session.finish(d,interpretSafe);
   if(!r){
     if(session.data.drafts[id]===d){table();toast('解读未保存，请检查存储空间后再试。原牌已保留。');return}
     toast('这次牌局已结束');return go('home',true);
   }
   const dest=d.id==='day'?'daily':'result/'+r.uid;
   history.replaceState(history.state,'','#'+dest);
   $('#mast [data-do="go:draw"]').textContent='返回抽牌';
   row.querySelectorAll('figure>span').forEach((slot,i)=>slot.insertAdjacentHTML('beforeend',face(r.cards[i])));
   row.classList.add('flipping');
   if(!reduced())await new Promise(resolve=>setTimeout(resolve,1100));
   if(me===ticket)go(dest,true);
 }catch(err){console.error(err);if(me===ticket){table();toast('解读暂时打不开，原牌已保留，请再试一次。')}}
}
function interpretSafe(s,cs,lens){
 const r=ReadingContext.compose(s,cs,lens);
 if(!r?.headline||!r.story||!r.action||r.positions?.length!==cs.length)throw Error('解读不完整');
 return r;
}
// A question belongs to the current view, never the saved draw, URL or share.
let handNote=null;
function manual(changed=false){
 const query=changed?$('#hand-note')?.value||'':'';
 const n=D.size(id),pos=spread(id).positions;
 if(changed){
   history.replaceState({...history.state,hand:hand.map(x=>x?{...x}:null)},'');
   countEdit();
 }
 main.innerHTML=title('手动选牌',displayName(id),ReadingContext.focus(id,mode))+
 (D.isFree(id)?'<label>手上的问题（选填）<input class="search" id="hand-note" autocomplete="off" maxlength="100" placeholder="想用这组牌理清什么？" value="'+esc(query)+'"></label><p class="hint">按关键词对照情境，仅在当前页面使用。问题不会写入记录或分享，刷新后消失。</p>':'')+PocketLabels.editor(id,null,esc)+`<div class="hand" style="--n:${Math.min(n,5)}">${pos.map((p,i)=>`<div>${act((hand[i]?face(hand[i]):'<i>＋</i>')+PocketLabels.slot(id,PocketLabels.sessionNames(id),i,p.label,'small',esc),'choose:'+i,'slot')}${hand[i]?act(orientation(hand[i])+' ↻','flip:'+i,'quiet',hand[i].reversed?'data-side="reverse"':'data-side="upright"'):''}</div>`).join('')}</div>${act('解读这组牌','readhand','solid',pos.every((_,i)=>hand[i])?'':'disabled')}<p class="hint">点牌面可以换牌，点正逆位可以翻转。解读成功后会替换未完成的普通牌局，已保存的解读和日运不变。</p>`;
 PocketLabels.bind(id);
 coolDown('.hand button');
}
// Native lazy loading can enqueue the entire 78-card dialog on mobile.
// Keep every button in place but let only nearby artwork use the connection.
// The lifetime of a request is the shorter of its viewport and its result list.
function loadChooserImages(list){
 const waiting=new Set(),active=new Set();
 let closed=false,frame=0;
 function cancel(img){
  waiting.delete(img);
  if(!active.delete(img))return;
  img.onload=img.onerror=null;
  img.removeAttribute('src');
 }
 // Coalesce scroll and image completions, leaving room for paint and taps.
 function schedule(){
  if(!closed&&!frame&&waiting.size)frame=requestAnimationFrame(pump);
 }
 function pump(){
  frame=0;
  while(!closed&&active.size<2&&waiting.size){
   const img=waiting.values().next().value;
   waiting.delete(img);
   active.add(img);
   img.onload=img.onerror=()=>{
    img.onload=img.onerror=null;
    img.style.visibility='';
    active.delete(img);
    schedule();
   };
   img.src=img.dataset.art;
  }
 }
 function update(entries){
  if(closed)return;
  for(const {target:img,isIntersecting} of entries){
   if(!isIntersecting)cancel(img);
   else if(!img.hasAttribute('src'))waiting.add(img);
  }
  schedule();
 }
 const images=Array.from(list.querySelectorAll('img'));
 const observer=window.IntersectionObserver&&new IntersectionObserver(update,{root:layer});
 function scan(){
  const {top,bottom}=layer.getBoundingClientRect();
  update(images.map(target=>{
   const r=target.getBoundingClientRect();
   return {target,isIntersecting:r.bottom>=top&&r.top<=bottom};
  }));
 }
 if(observer)images.forEach(img=>observer.observe(img));
 else{
  layer.addEventListener('scroll',scan,{passive:true});
  window.addEventListener('resize',scan);
  scan();
 }
 stopChooserImages=()=>{
  closed=true;
  cancelAnimationFrame(frame);
  observer?.disconnect();
  layer.removeEventListener('scroll',scan);
  window.removeEventListener('resize',scan);
  waiting.clear();
  for(const img of active)cancel(img);
  stopChooserImages=null;
 };
}
function choose(i){
 show(`<h2>${spread(id).positions[i].label}</h2><input type="search" class="search" id="cardname" placeholder="搜索牌名或关键词" aria-label="搜索牌名或关键词"><div class="bookgrid" id="choices"></div>`,'chooser');
 const field=$('#cardname'),list=$('#choices');
 const populate=()=>{
  stopChooserImages?.();
  list.innerHTML=search('all',field.value).map(c=>{
   const img=`<img decoding="async" fetchpriority="low" class="face" style="visibility:hidden" data-art="assets/cards/${c.id}.webp" alt="${esc(c.name)}">`;
   return act(img+'<small>'+c.name+'</small>','use:'+i+':'+c.id,'thumb',hand.some((x,k)=>k!==i&&x?.id===c.id)?'disabled':'');
  }).join('')||'<p>没有找到匹配的牌。</p>';
  loadChooserImages(list);
 };
 field.oninput=populate;populate();
}
// Map a visible motif and its direction to a testable collaboration prompt.
function handContext(r){
 if(!r.manual||handNote?.uid!==r.uid||!D.isFree(r.id))return;
 const {query}=handNote, team=/团队|协[作同]|配合|分工|小组|搭档|合作|组员|同事/.test(query);
 const field=team?'work':/工作|求职|面试|项目|任务|职业/.test(query)?'career':
  /复习|课业|学习|考试/.test(query)?'study':/约会|相处|恋爱|感情|伴侣/.test(query)?'love':'state';
 const when=query.match(/这周|本周|下周|今天|明天|本月|这次/)?.[0]||'这次';
 const moves={试:'先试做一小段',散:'把分散的版本放到一起',行:'约定谁接下一步',雾:'标出还没核实的条件',
  等:'给未决事项定一个答复时间',养:'问清谁需要支援',累:'找出哪一步负担过重',界:'说明谁能拍板',
  压:'让执行的人说出限制',约:'对齐完成标准',变:'约定何时调整做法',合:'用同一份样稿试交接',
  岔:'把意见不同的地方圈出来',退:'先停掉一件低优先级的事',明:'写出一条能核对的事实',热:'轮流说清各自的主张'};
 const rows=new Map([window.ReadingMajor,window.ReadingFirewater,window.ReadingAirearth].flatMap(t=>
  t.trim().split('\n').map(line=>{
   const [code,,love,,career,,study,,state,test,,work]=line.trim().split('|');
   return [code,{love,career,study,state,test,work}];
  })));
 const list=r.cards.map(c=>{
  const item=rows.get(c.id+(c.reversed?'r':''));
  return {example:item[field],test:item.test};
 });
 const actions=[...new Set(r.cards.map(x=>moves[window.PocketMotifs[x.id][x.reversed?2:1]]))];
 const focus=team?when+'的协作，可以先'+actions[0]+(actions[1]?'，再'+actions[1]:'')+'。':when+'可以对照的线索';
 const links=list.map((v,i)=>front(r.cards[i])+'　'+window.PocketMotifs[r.cards[i].id][0]+'放到问题里，可以核对「'+v.example+'」是否符合实际。');
 const story=list.map((v,i)=>front(r.cards[i])+'提示「'+v.example+'」').join('；')+'。';
 const action=team?when+'先约一次短交接。'+actions.join('，')+'。请接手的人复述下一步和交付时间，听听两边的说法是否一致。':
  '从「'+list[0].test+'」开始核对。若与实际不符，就放下这条解释。';
 return {query,focus,links,story,action};
}
function result(saved){
 // A result always reads the hand as saved. Previous tabs may carry
 // history.state.angle, including across a restored detail dialog.
 const r={...saved,lens:D.normalizeLens(saved.id,saved.lens)},free=D.isFree(r.id);
 const cs=r.cards,s=S[r.id],single=cs.length===1;
 // Read-only enrichment for earlier snapshots. Keep their conclusions and the saved record intact.
 const original=r.reading;
 const archived=original.depth?.version!==2;
 const a=archived?ReadingDepth.extend(r.id,cs,r.lens,original):original;
 const label=displayName(s.id)+(r.lens!=='general'?' · '+lenses[r.lens]:'');
 const question=a.focus||ReadingContext.focus(r.id,r.lens);
 const explain=ReadingContext.explain(r,a);
 currentReading={uid:r.uid,id:r.id,cs,explain,lens:r.lens,labels:r.labels};
 const headings={sc02:'这三张牌放在一起',sc03:'事情为什么停在这里',sc05:'两条路径的差别',sc06:'贯穿十张牌的线索',sc09:'还缺少的条件',sc12:'两份机会的取舍',sc16:'两种安排的代价',sc18:'什么会改变判断',sc21:'三个选项的区别',sc33:'这五张牌放在一起',sc38:'继续和结束的差别',sc40:'接下来去哪里核对'};
 const notesTitle=single?'这张牌的详解':'逐张细读';
 const cardIndex=single?'':`<nav class="reading-index" aria-label="${free?'逐张查看解读':'按牌位查看解读'}">${a.positions.map((v,i)=>act(`<span>${i+1}</span>${esc(PocketLabels.position(r.id,r.labels,i,v.label.replace(/^\d+ · /,'')))}`,'locate:'+i,'place-link')).join('')}</nav>`;
 main.innerHTML=`<article class="reading">
 <section class="answer ${single?'solo':''}" id="overview" tabindex="-1">${stars(32)}
 <div class="answertxt"><div class="kicker">${esc(label)}</div>
 ${PocketLabels.caption(r.id,r.labels)?'<span class="choice-summary">'+esc(PocketLabels.caption(r.id,r.labels))+'</span>':''}
 <h1>${esc(a.headline)}</h1>${single?`<span>${front(cs[0])}</span>`:''}</div>
 <p class="reading-story">${esc(a.story)}</p>
 <div class="answerboard">${diagram(spread(r.id),'deal',cs)}</div>
 </section>
 <div class="prose">
 <nav class="reading-jumps" aria-label="定位解读内容">${act(single?'本次解读':'整组解读','locate:whole','quiet')}${act(notesTitle,'locate:cards','quiet')}${act('行动建议','locate:action','quiet')}</nav>
 <div id="whole" tabindex="-1">
 <h2 class="prompt">${esc(question)}</h2>
 ${a.links?.length?`<section class="links"><h3>${headings[r.id]||(single?'眼下要留意的事':'牌与牌之间的联系')}</h3>${a.links.map(x=>`<p>${esc(x)}</p>`).join('')}</section>`:''}
 ${archived?'<p class="hint">原来的结论和建议已保留，以下为这组牌补充了详细解读。</p>':''}${ReadingDepth.summary(a)}</div>
 <section id="cards" tabindex="-1"><h2>${notesTitle}</h2>${cardIndex}
 ${a.positions.map((v,i)=>`<section class="reason" id="position-${i}" tabindex="-1">
 ${act(face(cs[i]),'zoom:'+cs[i].id+':'+Number(cs[i].reversed),'inspect','aria-label="放大'+front(cs[i])+'"')}
 <div><div class="kicker">${single?'':(i+1)+' · '}${esc(PocketLabels.position(r.id,r.labels,i,v.label.replace(/^\d+ · /,'')))}</div><h3>${front(cs[i])}</h3>
 ${['sc24','sc40'].includes(r.id)?'':'<p class="position-core">'+esc(explain[i].core)+'</p><h4 class="position-context">'+esc(explain[i].role)+'</h4>'}
 <p class="position-lead">${esc(explain[i].lead)}</p>${a.contextVersion||explain[i].lead===v.text?'':'<p>'+esc(v.text)+'</p>'}${ReadingDepth.position(a,i)}
 <div class="position-tools">${act('查看单牌完整释义','meaning:'+i,'quiet meaning-link')}${single?'':act(free?'返回牌组':'返回牌位','locate:cards','quiet')}</div></div></section>`).join('')}
 </section>
 <aside class="next" id="action" tabindex="-1"><h2>✦　${r.id==='sc18'?'做决定之前':'接下来可以做什么'}</h2><p>${esc(a.action)}</p></aside>
 ${ReadingDepth.closing(a)}
 <div class="end-reading"><small>${r.manual?'手动选牌':'随机抽牌'} · ${esc(r.date)}</small>${act('回看整组牌 ↑','locate:overview','quiet')}</div>
 ${PocketLabels.caption(r.id,r.labels)?'<p class="choice-share">分享内容会包含你填写的选项名称。</p>':''}
 <div id="share-reading"></div>
 <div class="actions">${open('再看这个牌阵','guide/'+r.id+'/'+D.newLens(r.id,r.lens),'ghost')}${open('选择其他牌阵','draw','solid')}</div>
 </div></article>`;
 window.PocketShare.mount($('#share-reading'),{cards:cs.map(({id,reversed})=>({id,reversed:!!reversed})),layout:layout(spread(r.id)),prompt:ReadingContext.focus(r.id,r.lens)});
 // PocketShare snapshots the original blocks synchronously. Only afterwards
 // add the private question and local examples to this live reading.
 const view=handContext(r);
 if(view){
  const h=$('.answertxt h1'),whole=$('#whole');
  h.insertAdjacentHTML('beforebegin','<p>'+esc(view.query)+'</p>');
  h.textContent=view.focus;
  $('.reading-story').textContent=view.story;
  const original=document.createElement('details');
  original.innerHTML='<summary>查看原有整组释义与行动建议</summary>';
  original.append(...whole.childNodes,$('#action p').cloneNode(true));
  if($('.rd-close'))original.append($('.rd-close'));
  whole.innerHTML='<h2 class="prompt">'+esc(view.query)+'</h2><section class="links"><h3>从牌图回到问题</h3><small>这些是象征性的情境举例，请按实际情况取舍。无牌阵不预设位置。</small>'+view.links.map(x=>'<p>'+esc(x)+'</p>').join('')+'</section>';
  whole.append(original);
  $('#action p').textContent=view.action;
  $('#share-reading').insertAdjacentHTML('beforebegin','<p class="hint">记录与分享只含原牌组内容，不含本页的问题和情境对照。</p>');
 }
}
function daily(r){
 $('#mast').replaceChildren();
 $('#tabs').replaceChildren();$('#tabs').hidden=true;
 main.innerHTML=`<header class="reading-header">${act(I('back'),'back','backlink','aria-label="返回上一级"')}<div><small>${esc(r.date)}</small><h1>塔罗日运</h1></div></header>`+paper.render(r);
}
function openMeaning(i){
 if(part==='daily'){
  const r=session.data.daily;
  if(r?.cards[i])show(paper.detail(r,i,spread(r.id).positions[i]),'reading-detail-dialog');
  return;
 }
 const view=currentReading;
 if(part!=='result'||view?.uid!==id||!view.cs[i])return;
 const draw=view.cs[i],c=C[draw.id],v=view.explain[i],slot=spread(view.id).positions[i];
 const heading=orientation(draw),angle=view.lens==='general'?'':' · '+lenses[view.lens];
 const section=(title,body)=>'<section><h3>'+esc(title)+'</h3><p>'+esc(body)+'</p></section>';
 show(`<div class="reading-detail-portrait">
  <button data-do="detailZoom" aria-label="放大牌面" aria-expanded="false"><img src="assets/cards/${esc(c.id)}.webp" alt="${esc(c.name)}" ${draw.reversed?'class="reversed-img"':''}></button>
  <div><h2 id="reading-detail-title">${esc(c.name)}</h2><p>${esc(heading+' · '+PocketLabels.position(view.id,view.labels,i,slot.label)+angle)}</p></div></div>
  ${section('核心意思',v.core)}
  <section><h3>这次的${esc(heading)}怎么读</h3><small>${esc(slot.question)}</small><p>${esc(v.lead)}</p></section>
  ${section('可以核对的细节',v.insight)}
  ${section('画面里的线索',c.observation)}
  <details><summary>${draw.reversed?'正位基础':'也看看逆位'}</summary><p>${esc(v.opposite)}</p><p>${esc(draw.reversed?c.upright:c.reversed)}</p></details>
  <button type="button" class="ghost wide" data-do="close">返回刚才的位置</button>`,'reading-detail-dialog');
}
function search(group,q){
 const word=q.trim().toLowerCase();
 return cards.filter(c=>(group==='all'||(group==='star'?session.data.saved.includes(c.id):c.id[0]===group))&&[c.name,c.en,c.suit,c.element,...c.keywords].join(' ').toLowerCase().includes(word));
}
function library(){
 main.innerHTML=title('THE ARCHIVE','塔罗牌库')+`<input type="search" placeholder="牌名、元素、星座或图像细节" id="query" aria-label="牌名、元素、星座或图像细节" class="search" value="${esc(keyword)}">`+filters(suits,suit,'suit')+`<div class="counter"></div><div class="bookgrid" id="collection"></div>`;
 const field=$('#query');
 field.onfocus=()=>{if(innerWidth<=800)field.scrollIntoView({block:'start'})};
 field.onkeydown=e=>{if(e.key==='Enter')field.blur()};
 field.oninput=()=>{keyword=field.value;collection()};
 collection();
}
// Keep the two small source chapters ahead of the grid. Some mobile browsers
// queue most of the 78 full-size images even with native lazy loading enabled.
const thumbnails=typeof IntersectionObserver==='function'?createThumbnails():null;
function createThumbnails(){
 // The grid uses full artwork. Leave bandwidth for the next screen, especially
 // when a large desktop grid is left before the first images have arrived.
 const queued=new Set(),active=new Set();
 function fill(){
  while(active.size<2&&queued.size){
   const image=queued.values().next().value;
   queued.delete(image);
   if(!image.isConnected||!image.dataset.art||part!=='lib')continue;
   observer.unobserve(image);
   active.add(image);
   image.onload=image.onerror=()=>{
    if(!image.complete)return;
    image.onload=image.onerror=null;
    active.delete(image);
    fill();
   };
   image.src=image.dataset.art;
   delete image.dataset.art;
  }
 }
 const observer=new IntersectionObserver(entries=>{
  for(const {target,isIntersecting} of entries){
   if(isIntersecting&&target.isConnected&&target.dataset.art)queued.add(target);
   else queued.delete(target);
  }
  fill();
 },{rootMargin:'280px 0px'});
 return {
  observe:image=>observer.observe(image),
  disconnect(){
   observer.disconnect();
   queued.clear();
   for(const image of active)image.onload=image.onerror=null;
   active.clear();
  }
 };
}
const thumbnail=c=>thumbnails?`<img decoding="async" class="face" data-art="assets/cards/${c.id}.webp" alt="${esc(c.name)}" src="assets/design/card-back.svg">`:face(c,'','lazy');
function collection(){
 thumbnails?.disconnect();
 const rows=Encyclopedia.search(suit,keyword,session.data.saved);
 $('.counter').textContent=rows.length+' 张牌';
 $('#collection').innerHTML=rows.map(c=>open(thumbnail(c)+'<strong>'+c.name+'</strong><small>'+c.keywords.slice(0,2).join(' · ')+'</small>','card/'+c.id+(/逆位\s*$/.test(keyword)?'/r':''),'thumb')).join('')||(suit==='star'&&!keyword?'点进单张牌即可收藏。':'没有找到相符的牌。');
 if(thumbnails)for(const image of document.querySelectorAll('#collection [data-art]'))thumbnails.observe(image);
}
function entry(){
 const chapter=path.split('/')[3]||'meaning';
 main.innerHTML=Encyclopedia.article(id,arg==='r',session.data.saved.includes(id),chapter,{act,esc,face,I});
}
function checkOffline(repair=false){
 const status=$('#cacheState'),worker=navigator.serviceWorker.controller;
 if(!status)return;
 layer.querySelector('[data-do=cache-repair]')?.remove();
 if(!worker){status.textContent='离线缓存尚未就绪，请保持联网。';return}
 status.textContent=repair?'正在修复本版离线资源…':'正在检查离线资源…';
 const {port1,port2}=new MessageChannel();
 const failed='暂时无法核实本版离线资源，请联网刷新后重试。';
 const timeout=setTimeout(()=>finish(null),repair?60000:12000);
 function finish(result){
  clearTimeout(timeout);port1.close();
  if(!status.isConnected)return;
  if(worker!==navigator.serviceWorker.controller||result?.state==='changed'){
   status.textContent='新版本已就绪。结束当前操作后回到首页，联网重新打开即可。';return;
  }
  if(result?.state!=='checked'||!Number.isInteger(result.remaining)||result.remaining<0){status.textContent=failed;return}
  if(!result.remaining){
   status.textContent='离线资源已安装 · 78 张牌'+(repair?'。请刷新后继续。':'');return;
  }
  status.textContent='还有 '+result.remaining+' 项资源缺失或与本版不符。'+(repair?'请检查网络，或关闭本站所有页面后联网重开。':'联网修复后再离线使用。');
  status.insertAdjacentHTML('afterend',act('修复离线资源','cache-repair'));
 }
 port1.onmessage=e=>finish(e.data);
 try{worker.postMessage({type:'check-offline',edition:new URLSearchParams(revision).get('edition'),repair},[port2])}
 catch{finish(null)}
}
// Picture challenges can appear before the card on a cold connection.
// Wait for the actual card, without delaying the rest of the lesson.
function pictureStatus(e){
 const img=e.target;
 if(!img.matches?.('.ca-hunt img'))return;
 img.parentElement.dataset.picture=img.naturalWidth?'ready':'retry';
}
document.addEventListener('load',pictureStatus,true);
document.addEventListener('error',pictureStatus,true);
document.addEventListener('click',e=>{
 const choice=e.target.closest?.('.ca-hunt,.ca-tile[data-ca=pin]');
 if(!choice)return;
 const img=choice.closest('.campus')?.querySelector('.ca-hunt img');
 if(!img||img.complete&&img.naturalWidth)return;
 e.stopPropagation();
 if(img.complete){
  delete img.parentElement.dataset.picture;
  img.parentElement.setAttribute('aria-busy','true');
  img.src=img.src;
 }
},true);
function info(){
 // Show the page that actually booted, including an old client with a newer worker waiting.
 const edition=new URLSearchParams(revision).get('edition');
 const version=/^[a-f0-9]{14}$/.test(edition)?edition:'本地文件';
 const standalone=window.navigator.standalone===true||matchMedia('(display-mode: standalone)').matches;
 show(`<div class="prose"><h2>秘境梦屿 · Tarot Pocket</h2><p id="pageEdition">当前网页版本 · <bdi>${version}</bdi></p>
 <p>当前在${standalone?'独立窗口':'浏览器'}中打开。浏览器与 iPhone 主屏幕上的独立应用可能各自保存记录，续学请从上次的入口打开。</p>
 <p>抽牌、解读和学习只使用本机牌库。记录保存在当前浏览器，可在「记录」中分别导出常规备份和新课程答卷。清除网站数据会清除这些记录。</p><p id="cacheState" role="status">正在检查离线资源…</p>
 <h3>牌图与内容来源</h3><p>Rider–Waite–Smith，Pamela Colman Smith 绘制，1910 Pam-A 牌图，Wikimedia Commons · TaionWC。</p><p>本版改编自 Tarot Pocket，保留原牌图。原创内容与改编文本采用 CC BY-SA 4.0，代码采用 MIT 许可。</p><p><a href="assets/manifest.json" target="_blank" rel="noopener">逐牌来源</a>　<a href="LICENSES/CC-BY-SA-4.0.txt" target="_blank" rel="noopener">内容许可</a>　<a href="LICENSE" target="_blank" rel="noopener">代码许可</a></p></div>`);
 if(location.protocol==='file:')$('#cacheState').textContent='本地文件版 · 资源来自当前文件夹。';
 else if(!('serviceWorker'in navigator))$('#cacheState').textContent='此浏览器不支持离线缓存。';
 else checkOffline();
}
function rememberLens(v){
 if(part!=='guide'||D.isFree(id)||!D.modesFor(id).length||session.data.drafts[id])return;
 mode=D.newLens(id,v);path='guide/'+id+'/'+mode;history.replaceState(history.state,'','#'+path);
 guide();
}
function refreshTable(intro=false){
 fan?.destroy();fan=null;table(intro);scrollTo(0,0);
}
function openDraw(){
 session.start(id,mode,PocketLabels.sessionNames(id));
 go('table/'+id);
}
document.addEventListener('click',e=>{
 const btn=e.target.closest('[data-do]');if(!btn||btn.disabled||btn.closest('.study-wrap'))return;
 const [action,v,z]=btn.dataset.do.split(':'),d=session.data.drafts[id];
 if(session.expire()&&(part==='daily'||id==='day')){go('home',true);toast('新的一天，可以抽取新的日运。');return}
 switch(action){
 case 'go':go(v);break;
 case 'retry':render(path);break;
 case 'back':backPage();break;
 case 'close':dismiss();break;
 case 'about':info();break;
 case 'cache-repair':checkOffline(true);break;
 case 'group':{
   const heading=document.getElementById('group-'+v);if(!heading)break;
   filter=v;
   for(const chip of main.querySelectorAll('[data-do^="group:"]'))chip.setAttribute('aria-pressed',String(chip===btn));
   heading.focus({preventScroll:true});heading.scrollIntoView({block:'start',behavior:reduced()?'instant':'smooth'});break;
 }
 case 'lens':rememberLens(v);break;
 case 'locate':{
   if(part!=='result')break;
   const anchor=/^\d+$/.test(v)?'position-'+v:v;
   const target=document.getElementById(anchor);
   if(target&&main.contains(target)){
     target.focus({preventScroll:true});
     target.scrollIntoView({block:'start',behavior:reduced()?'instant':'smooth'});
   }
   break;
 }
 case 'day':startDay();break;
 case 'start':openDraw();break;
 case 'restart':show('<h2>重新洗这副牌？</h2><p>当前还没翻开的这组牌会被替换。已经完成的解读不受影响。</p>'+act('保留','close','ghost')+act('重新洗牌','reset','solid'));break;
 case 'reset':if(id!=='day'){delete session.data.drafts[id];openDraw()}break;
 case 'direct':
   if(part==='table'&&d?.phase==='shuffling'){
     // Keep the shuffled deck untouched, including direction and daily identity.
     stopMotion();D.advance(d);D.cut(d,0);D.advance(d);session.save();refreshTable();
   }
   break;
 case 'skip':finishStage(d);break;
 case 'pause':toggleAnimation(d,false);break;
 case 'replay':toggleAnimation(d,true);break;
 case 'cut':if(d&&D.cut(d,Number(v))){session.save();refreshTable()}break;
 case 'take':take(d,Number(v));break;
 case 'undo':
   if(!d||!D.undo(d))break;clearFlight();
   session.save();if(fan){fan.update(d.picked);tray(d)}else refreshTable();break;
 case 'reveal':reveal();break;
 case 'choose':choose(Number(v));break;
 case 'use':hand[Number(v)]={id:z,reversed:false};close();manual(true);break;
 case 'flip':hand[Number(v)].reversed=!hand[Number(v)].reversed;manual(true);break;
 case 'readhand':{
   const r=D.create(id,mode),names=PocketLabels.sessionNames(id);if(names)r.labels=names;r.pool=hand;r.manual=true;r.picked=hand.map((_,i)=>i);r.phase='reveal';
   const snapshot=session.finish(r,interpretSafe);
   if(!snapshot){toast('还没保存成功，录入的牌仍在。请留在这里再试一次。');break}
   const query=$('#hand-note')?.value.trim();
   handNote=query?{uid:snapshot.uid,query}:null;
   go('result/'+snapshot.uid);break}
 case 'suit':suit=v;library();break;
 case 'star':{
   const on=session.toggleSaved(id);
   if(on===undefined){toast('收藏未保存，请检查本机存储或刷新后再试。');break}
   btn.textContent=on?'已收藏':'收藏';btn.setAttribute('aria-pressed',on);toast(on?'已收藏到牌库':'已取消收藏',true);break}
 case 'meaning':paperLayer('meaning',Number(v));break;
 case 'detailZoom':{
   const big=btn.closest('.reading-detail-portrait').classList.toggle('zoomed');
   btn.setAttribute('aria-expanded',String(big));btn.setAttribute('aria-label',big?'缩小牌面':'放大牌面');layer.scrollTop=0;break}
 case 'zoom':if(part==='daily'||part==='result'){paperLayer('zoom',v);break}show(face({id:v,reversed:z==='1'})+`<h2>${C[v].name} · ${z==='1'?'逆位':'正位'}</h2>`,'zoom');break;
 case 'top':main.focus({preventScroll:true});scrollTo(0,0);break;
 case 'chapter':
 case 'orientation':{
   const toc=$('.lex-toc'),top=toc.getBoundingClientRect().top;
   const section=action==='chapter'?v:'meaning';
   if(action==='orientation')arg=v;
   path='card/'+id+'/'+(arg==='r'?'r':'u')+(section==='meaning'?'':'/'+section);
   const y=scrollY;history.replaceState({...history.state},'','#'+path);entry();
   const target=$('.lex-intro');
   const limit=innerHeight<500?12:innerHeight*.32;
   if(top<2||top>limit)scrollTo(0,Math.max(0,target.getBoundingClientRect().bottom+scrollY));
   else scrollTo(0,y);
   main.querySelector('[data-do="'+action+':'+v+'"]')?.focus({preventScroll:true});
   break}
 case 'remove':show('<h2>移除这条解读？</h2><p>只删除此浏览器里的这条记录。移除后无法恢复。</p>'+act('取消','close','ghost')+act('确认移除','confirm:'+v,'solid'));break;
 case 'older':recordLimit+=15;records();break;
 case 'forgetAll':show('<h2>清空所有普通解读？</h2><p>将移除这台设备已保存的 '+session.data.history.length+' 条解读。当天日运、未完成的牌局和收藏会保留。此操作无法撤销。</p>'+act('取消','close','ghost')+act('确认清空','confirmAll','solid'));break;
 case 'confirm':
 case 'confirmAll':{
   if(part!=='records'||!layer.open||(action==='confirm'&&!v))break;
   const done=session.remove(action==='confirm'?v:null);
   close();records();toast(done?'已移除':'移除失败，原记录仍保留。');break
 }
 }
});
function midnight(){
 if(!session.expire())return;
 if(id==='day'||part==='daily'){go('home',true);toast('今天的日运可以重新抽取了。')}
 else if(['home','draw','records'].includes(part))render(path,scrollY);
}
window.addEventListener('storage',e=>{if(e.key===D.key){session.reload();if(['table','home','draw','guide','daily','records'].includes(part))render(path,scrollY)}});
document.addEventListener('visibilitychange',()=>{
 if(!document.hidden)midnight();
 if(part==='table'&&timed(session.data.drafts[id])){
   stopMotion(true);table();
 }
});
window.addEventListener('pagehide',()=>stopMotion(true));
setInterval(midnight,15000);
window.addEventListener('pageshow',e=>{if(e.persisted){session.reload();render(location.hash.slice(1)||'home',scrollY)}});
window.addEventListener('popstate',e=>{
 const next=location.hash.slice(1)||'home', paper=e.state?.paper;
 if(next===path&&['result','daily'].includes(part)){
   if(paper){paperLayer(paper.kind,paper.n);return}
   if(layer.open){
     close();
     coolDown('[data-do^="meaning:"],[data-do^="zoom:"]');
     return
   }
 }
 render(next,e.state?.y||0);
});
if('scrollRestoration' in history)history.scrollRestoration='manual';
if(!history.state)history.replaceState({depth:0},'');
// Drop obsolete view preferences without discarding the saved dialog or scroll offset.
if(location.hash.startsWith('#result/')&&history.state?.angle){
 const {angle,...saved}=history.state;
 history.replaceState(saved,'');
}
render(location.hash.slice(1)||'home');
if(location.protocol!=='file:'&&'serviceWorker' in navigator){
 // A slow first install can outlive the browser's install-event deadline.
 // Resume once, only if this build left a checkpoint and has no active owner.
 const workers=navigator.serviceWorker;
 const reportPage=()=>workers.controller?.postMessage({type:'page-ready',edition:new URLSearchParams(revision).get('edition')});
 window.addEventListener('pageshow',reportPage);
 let checking,lastCheck=0,upgraded=false;
 function restoreAtRest(){
  // No automatic navigation in a paper, lesson, open dialog or reading.
  if(!upgraded||document.hidden||document.querySelector('dialog[open]')||
     !['','#home','#study'].includes(location.hash)||document.activeElement?.matches('input,textarea'))return;
  if(location.hash==='#study'&&!document.querySelector('.course-index'))return;
  upgraded=false;
  if(location.search)location.replace(location.pathname+location.hash);
  else location.reload();
 }
 async function refresh(){
  if(document.hidden||!navigator.onLine||checking||Date.now()-lastCheck<60000)return;
  lastCheck=Date.now();
  checking=true;
  try{
   const r=await workers.getRegistration();
   if(r?.active&&!r.installing&&!r.waiting)await r.update();
  }catch(e){warn(e)}finally{checking=false}
 }
 window.addEventListener('online',()=>{lastCheck=0;refresh()});
 window.addEventListener('pageshow',e=>{if(e.persisted)refresh()});
 document.addEventListener('visibilitychange',()=>{restoreAtRest();refresh()});
 window.addEventListener('hashchange',()=>setTimeout(restoreAtRest,100));
 workers.addEventListener('controllerchange',()=>{
  const controller=workers.controller;
  if(!controller)return;
  const ch=new MessageChannel();
  const close=setTimeout(()=>ch.port1.close(),5000);
  ch.port1.onmessage=e=>{
   clearTimeout(close);ch.port1.close();
   if(controller!==workers.controller||e.data?.state!=='changed')return;
   upgraded=true;restoreAtRest();
  };
  reportPage();
  controller.postMessage({type:'edition',edition:new URLSearchParams(revision).get('edition')},[ch.port2]);
 });
 const warn=e=>console.warn('离线缓存未就绪',e.message);
 // Keep registration options identical on the original visit, an update
 // of an older installation, and recovery. Changing updateViaCache forces
 // another script request when the browser completes a pending update.
 const registerPage=()=>workers.register('./sw.js');
 async function install(){
  if(!navigator.onLine&&workers.controller)return;
  const registration=await registerPage();
  const pending=registration.installing,edition=new URLSearchParams(revision).get('edition');
  if(!pending||registration.active||workers.controller||!edition)return;
  let timer;
  function observe(){
   if(['installing','parsed'].includes(pending.state)&&registration.installing===pending)return;
   clearTimeout(timer);
   pending.removeEventListener('statechange',observe);
   if(registration.active||registration.waiting||workers.controller)return;
   setTimeout(()=>resume().catch(warn),1000);
  }
  async function resume(){
   if(!navigator.onLine||workers.controller||!('caches' in window))return;
   const prefix=location.pathname.startsWith('/alpha-1216/')?'tp-moonroom-':'tp-web-offline-';
   if(!await caches.has(prefix+edition))return;
   const current=await workers.getRegistration();
   if(current?.active||current?.waiting||current?.installing)return;
   await registerPage();
  }
  pending.addEventListener('statechange',observe);
  // A detached installer may disappear before the event reaches this page.
  timer=setTimeout(observe,305000);
  observe();
 }
 window.addEventListener('load',()=>install().catch(warn));
}
})();
