/* Pure draw state, independent of the rendering surface. */
(function (scope) {
  'use strict';
  const preview=scope.location?.pathname?.startsWith('/alpha-1216/');
  const key=preview?'tp-studio-ritual-v1':'tp-web-ritual-v1';
  // Only layouts without a specified subject can take a subject from the reader.
  const openLayouts=new Set(['sc01','sc02','sc03','sc04','sc05','sc06','sc18','sc21','sc26','sc27','sc31','sc33']);
  const angles=['general','love','career','money','academic'];
  const views=['view','attitude','future','evaluation','colleagues','prospects'];
  const modesFor=id=>openLayouts.has(id)?(id==='sc01'||id==='sc18'?['general','timing',...angles.slice(1)]:angles):[];
  function normalizeLens(id,value){
    const modes=modesFor(id);
    if(modes.includes(value))return value;
    if(modes.length&&id!=='sc18'&&views.includes(value))return value;
    return 'general';
  }
  const day=(t=new Date())=>[t.getFullYear(),String(t.getMonth()+1).padStart(2,'0'),String(t.getDate()).padStart(2,'0')].join('-');
  const stamps=()=>Date.now().toString(36)+'-'+Math.random().toString(36).slice(2,10);
  const dev=scope.TAROT_READING_DECK.cards;
  const spreads=Object.fromEntries(scope.TAROT_SPREAD_CONTENT.spreads.map(x=>[x.id,x]));
  const scenes=Object.fromEntries(scope.TAROT_READING_SCENARIOS.map(x=>[x.id,x]));
  scenes.day={name:'塔罗日运',id:'day',spreadId:'daily',description:'一天一张牌，看看今天适合做什么，又有哪些惯性值得留意。'};
  // Historical snapshots may contain explicit subjects even for free hands.
  // Keep normalizeLens available when reading those snapshots, never when
  // choosing a subject for a new unpositioned hand.
  const isFree=id=>spreads[scenes[id]?.spreadId]?.positions.every(p=>p.role==='free')===true;
  const newLens=(id,value)=>isFree(id)?'general':normalizeLens(id,value);
  const size=id=>spreads[scenes[id].spreadId].positions.length;
  function randint(n) {
    if(!scope.crypto?.getRandomValues) return Math.floor(Math.random()*n);
    const a=new Uint32Array(1),lim=4294967296-4294967296%n;
    do{scope.crypto.getRandomValues(a)}while(a[0]>=lim);
    return a[0]%n;
  }
  function create(id,lens='general',date=day()){
    if(!Object.hasOwn(scenes,id))throw Error('未知牌阵');
    const pool=dev.map(c=>({id:c.id,reversed:!!randint(2)}));
    for(let i=pool.length-1;i>0;i--){let j=randint(i+1);[pool[i],pool[j]]=[pool[j],pool[i]]}
    return {id,lens:newLens(id,lens),uid:stamps(),date,at:Date.now(),pool,picked:[],phase:'shuffling',view:null};
  }
  const durations=Object.freeze({shuffling:5000,cutting:1200});
  function advance(d){
    if(!Object.hasOwn(durations,d.phase))return false;
    d.phase=d.phase==='shuffling'?'cut':'pick';
    delete d.motionRemaining;delete d.motionPaused;
    return true;
  }
  function cut(d,i){
    if(d.phase!=='cut'||![0,1,2].includes(i))return false;
    const n=i*26;d.cutIndex=i;
    d.pool=d.pool.slice(n).concat(d.pool.slice(0,n));d.phase='cutting';return true;
  }
  function pick(d,i){
    if(d.phase!=='pick'||!Number.isInteger(i)||i<0||i>=d.pool.length||d.picked.includes(i))return false;
    d.picked.push(i);if(d.picked.length===size(d.id))d.phase='reveal';return true;
  }
  function undo(d){
    if(!['pick','reveal'].includes(d.phase)||!d.picked.length)return false;
    d.picked.pop();d.phase='pick';return true;
  }
  function capture(d,produce) {
    if(d.phase!=='reveal'||d.picked.length!==size(d.id))throw Error('还有牌未选完');
    const cards=d.picked.map(i=>({...d.pool[i]}));
    const out={uid:d.uid,at:Date.now(),date:d.date,id:d.id,cards,lens:d.lens,manual:!!d.manual};
    if(d.labels&&d.id!=='day')out.labels=d.labels.slice();
    if(d.id!=='day')out.reading=produce(d.id,cards,d.lens);
    return out;
  }
  function setup(storage,notice){
    const blank=()=>({drafts:{},daily:null,history:[],saved:[]});
    let s=blank(),unavailable=false,historyRef,encoded,lastRaw=null;
    const dayOnly=state=>state.drafts.day?{day:state.drafts.day}:{};
    function load(){
      try{
        const raw=storage().getItem(key);
        const data=raw?JSON.parse(raw):blank();
        if(!data.drafts||!Array.isArray(data.history)||!Array.isArray(data.saved))throw Error();
        s=data;lastRaw=raw;unavailable=false;
      }catch{unavailable=true;notice('本机存储不可用，当前进度只在本页保留。')}
    }
    load();
    // Completed rows are immutable. Avoid serializing potentially hundreds of
    // long readings at every change in fan position, pick or shuffle progress.
    function save(next=s){
      if(unavailable)return false;
      try{
        const store=storage();
        if(store.getItem(key)!==lastRaw){
          notice('另一页更新了记录，请刷新后继续。');return false;
        }
        const {history,...rest}=next;
        if(history!==historyRef){encoded=JSON.stringify(history);historyRef=history}
        const value=JSON.stringify(rest).slice(0,-1)+',"history":'+encoded+'}';
        store.setItem(key,value);lastRaw=value;
        return true;
      }catch{
        if(next===s)notice('本机空间不足或禁止存储。新进度只在本页保留，请先不要关闭页面。');
        return false;
      }
    }
    function toggleSaved(id){
      const on=!s.saved.includes(id);
      const next={...s,saved:on?[...s.saved,id]:s.saved.filter(v=>v!==id)};
      if(!save(next))return;
      s=next;return on;
    }
    function remove(uid){
      const history=uid?s.history.filter(row=>row.uid!==uid):[];
      if(history.length===s.history.length)return false;
      const next={...s,history};
      if(!save(next))return false;
      s=next;return true;
    }
    function expire(date=day()){
      let stale=false;
      if(s.daily&&s.daily.date!==date){s.daily=null;stale=true}
      if(s.drafts.day&&s.drafts.day.date!==date){delete s.drafts.day;stale=true}
      if(stale)save();
      return stale;
    }
    function start(id,lens,labels){
      expire();
      if(id==='day'&&s.daily)return s.daily;
      if(s.drafts[id])return s.drafts[id];
      const d=create(id,lens);
      if(id!=='day'){
        s.drafts=dayOnly(s);
        if(labels)d.labels=labels.slice();
      }
      s.drafts[id]=d;save();return d;
    }
    function finish(d,render){
      if(d.manual&&d.id==='day')return;
      if(d.id==='day'&&(d.date!==day()||s.daily))return s.daily;
      if(!d.manual&&s.drafts[d.id]?.uid!==d.uid)return;
      if(s.history.some(row=>row.uid===d.uid))return;
      const snapshot=capture(d,render);
      if(d.id==='day'){
        const next={...s,daily:snapshot,drafts:{...s.drafts}};
        delete next.drafts.day;
        if(!save(next)&&!unavailable)return;
        s=next;
      }else{
        // Commit the new hand and its complete interpretation in one write.
        // A failed save must leave the current draft available for retry.
        const next={...s,drafts:dayOnly(s),history:[snapshot,...s.history]};
        if(!save(next)&&(!unavailable||d.manual))return;
        s=next;
      }
      return snapshot;
    }
    expire();
    return {get data(){return s},start,finish,save,remove,toggleSaved,expire,reload(){if(!unavailable){load();expire()}}}
  }
  scope.DrawState={key,day,modesFor,normalizeLens,isFree,newLens,spreads,scenes,create,durations,advance,cut,pick,undo,capture,size,setup};
})(window);
