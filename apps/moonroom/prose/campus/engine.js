/* Local personal study. A checksum detects damaged snapshots, not a trust boundary. */
(() => {
'use strict';
const day=86400000, names=['认牌','核心词','画面依据','结构','方向','情境'];
const digits='零一二三四五六七八九十'.split('');
const traditional='聖幣錢劍權杖騎從術師戀戰車隱命運輪義節審陽惡懸國寶遺憾傷猶豫選擇資開關機會變調動斷執著與風險學習穩應實爭復舊餘還擔壓';
const simple=     '圣币钱剑权杖骑从术师恋战车隐命运轮义节审阳恶悬国宝遗憾伤犹豫选择资开关机会变调动断执著与风险学习稳应实争复旧余还担压';
const form=s=>Array.from(String(s??'').normalize('NFKC').trim().replace(/[\s。！!]+/g,'')).map(c=>simple[traditional.indexOf(c)]||c).join('');
const alias=s=>form(s).replace(/^愚者$/,'愚人').replace(/^隐士牌$/,'隐士').replace(/^命运轮$/,'命运之轮').replace(/^死神牌$/,'死神').replace(/^(钱币|金币|圆盘)/,'星币').replace(/^权仗/,'权杖').replace(/^(倒悬者|吊人)$/,'倒吊人')
 .replace(/^女教皇$/,'女祭司').replace(/^教宗$/,'教皇').replace(/^皇后牌$/,'皇后').replace(/^女皇$/,'皇后')
 .replace(/^塔$/,'高塔').replace(/^(星辰|星)$/,'星星').replace(/^魔法师$/,'魔术师')
 .replace(/(权杖|宝剑|圣杯|星币)(10|[1-9])$/,(_,k,n)=>k+digits[+n])
 .replace(/^(权杖|宝剑|圣杯|星币)(一|A|ACE|首牌)$/i,'$1王牌').replace(/(权杖|宝剑|圣杯|星币)皇后$/,'$1王后');
function grade(name,groups,values){
 const [card,...terms]=values;
 const hit=terms.slice(0,2).map(t=>{
   const v=form(t);if(!v)return -1;
   const found=groups.map((g,i)=>g.map(form).includes(v)?i:-1).filter(i=>i>=0);
   return found.length===1?found[0]:-1;
 });
 const named=!!card&&alias(card)===alias(name), count=new Set(hit.filter(i=>i>=0)).size;
 return {named,hit,count,points:Number(named)+count,pending:hit.some((i,n)=>i<0&&!!terms[n])};
}
const shuffle=(a,rnd=()=>window.crypto.getRandomValues(new Uint32Array(1))[0]/4294967296)=>{
 const arr=a.slice();
 for(let n=arr.length-1;n>0;n--){const j=Math.floor(rnd()*(n+1));[arr[n],arr[j]]=[arr[j],arr[n]]}
 return arr;
};
const multiply=Math.imul;
const sum=txt=>{let h=2166136261;for(let i=0;i<txt.length;i++)h=multiply(h^txt.charCodeAt(i),16777619);return (h>>>0).toString(36)};
// Cache the last verified string only. Objects returned by decode are always
// independent. A different byte in either the body or digest must be checked.
let verified=null;
const empty=()=>({v:2,plan:3,completed:{},last:0,touches:{},mistakes:{},history:[],spent:[],runs:[],book:null,activity:null,checks:{},lastSeen:{}});
const encode=obj=>{const body=JSON.stringify(obj);return verified=JSON.stringify([body,sum(body)])};
function decode(raw){
 if(raw===null)return empty();
 const [body,digest]=JSON.parse(raw);
 if(raw!==verified&&sum(body)!==digest)throw Error('记录校验失败');
 const x=JSON.parse(body);
 if(x.v!==2||!Array.isArray(x.history)||!Array.isArray(x.runs)||!Array.isArray(x.spent)||!x.completed||!x.touches||!x.mistakes||!x.lastSeen)throw Error('学习版本不同');
 const ids=/^(?:m(?:0[0-9]|1[0-9]|2[01])|[cwsp](?:0[1-9]|1[0-4]))$/;
 if(!Number.isSafeInteger(x.last)||![2,3,4].includes(x.plan)||Object.keys(x.completed).some(id=>!ids.test(id))||
   x.history.some(e=>!ids.test(e.id)||!['u','r'].includes(e.side)||!names[e.skill]||!Number.isSafeInteger(e.at))||
   x.activity&&(!ids.test(x.activity.id)||!['lesson','quiz','flash','coach'].includes(x.activity.kind))||
   x.book&&(!Array.isArray(x.book.items)||!x.book.items.length||!Array.isArray(x.book.answers)||x.book.pos!==x.book.answers.length||x.book.pos>x.book.items.length))
  throw Error('学习记录不完整');
 verified=raw;
 return x;
}
const clock=(state,wall,origin)=>{
 const change=wall-origin;
 return Number.isSafeInteger(wall)&&wall>=state.last-30000&&Math.abs(change)<120000;
};
// Only observed evidence enters the ledger. Repeating a family never yields a second independent success.
function record(s,item){
 const {id,side,skill,at,family,mode,ok,assisted,repeat}=item;
 if(![0,1,2,3,4,5].includes(skill)||!['u','r'].includes(side)||!family||!Number.isSafeInteger(at))throw Error('未知学习事件');
 const key=id+side+skill;
 const previous=s.touches[key]||{step:0,misses:0};
 const guided=assisted||mode==='self'||mode==='lesson'||mode==='coach'||mode==='recognition';
 const valid=!guided&&!repeat&&item.certified===true&&['recall','application','test'].includes(mode)&&!s.history.some(e=>e.id===id&&e.family===family&&e.skill===skill&&e.side===side&&e.valid);
 const event={...item,valid};s.history.push(event);
 s.lastSeen[id]=Math.max(s.lastSeen[id]||0,at);

 if(item.deferred)return;
 if(mode==='self'&&assisted){
  s.touches[key]={...previous,id,side,skill,family,due:previous.due>at?Math.min(previous.due,at+day):at+day};
  return;
 }
 if(!ok){
  const error=s.mistakes[key]||{count:0};s.mistakes[key]={...error,id,side,skill,count:error.count+1,at,family};
 }else if(valid||(!assisted&&mode!=='self'&&skill!==1&&previous.family!==family))delete s.mistakes[key];
 // Scheduling is independent of certification. A completed due review can
 // space a drill out without turning repeated or guided practice into mastery.
 const scheduled=previous.due<=at&&(valid||mode==='lesson'||mode==='recall'||mode==='self');
 const step=ok?Math.min(4,previous.step+Number(scheduled)):0;
 const due=at+[1,3,7,14,30][step]*day;
 s.touches[key]={step,due:ok&&previous.due>at?previous.due:due,misses:previous.misses+Number(!ok),family,id,side,skill};
}
function profile(s,id,old=false){
 const history=s.history.filter(e=>e.id===id).sort((a,b)=>a.at-b.at);
 function assess(side){
  const rows=history.filter(e=>e.side===side);
  const active=skill=>{
   // An unsupported repeat cannot add evidence. A later failed retrieval
   // does retire earlier successes. Missing answers never reach this ledger.
   const forgotten=e=>e.ok===false&&(e.mode==='self'&&!e.assisted||
    e.mode==='recall'&&e.certified&&(!e.assisted||e.terms?.some(Boolean)));
   const tests=rows.filter(e=>e.skill===skill&&(e.valid||forgotten(e)));
   return tests.slice(tests.map(e=>e.ok).lastIndexOf(false)+1).filter(e=>e.ok);
  };
  const memo=active(1),apply=active(5);
  const recalled=memo.length>=2&&memo.at(-1).at-memo[0].at>=day;
  const used=apply.some(e=>e.proof===true);
  const stable=recalled&&used&&memo.some(m=>m.at-memo[0].at>=7*day&&apply.some(f=>m.assessment===f.family&&f.proof===true));
  return {recalled,used,stable,counts:names.map((_,skill)=>{
   const tests=rows.filter(e=>e.skill===skill);
   return {seen:tests.length,independent:active(skill).length,weak:!!s.mistakes[id+side+skill]};
  })};
 }
 const u=assess('u'),r=assess('r');
 // Retain the historic seven-day recall/use measure. It is not a
 // certificate for the other four abilities. Structure (number, suit or
 // rank) is invariant under rotation. Do not require the same answer twice.
 const gaps=[];
 for(const [side,sideProfile] of [['u',u],['r',r]]){
  sideProfile.counts.forEach(({weak,independent},skill)=>{
   if(skill===3&&!weak&&(u.counts[3].independent||r.counts[3].independent||side==='r'))return;
   if(weak||!independent)gaps.push({side,skill,weak});
  });
 }
 const weak=(...skills)=>gaps.some(x=>x.weak&&skills.includes(x.skill));
 const met=old||(window.CourseLine?.introduced?window.CourseLine.introduced(s,id):!!s.completed[id]);
 const integrated=met&&u.stable&&r.stable&&!gaps.length;
 return {id,u,r,met,known:history.some(e=>e.skill===0&&e.ok&&!e.assisted&&!e.repeat&&(e.valid||e.mode==='recognition'))&&!s.mistakes[id+'u0']&&!s.mistakes[id+'r0'],
  memory:u.recalled&&r.recalled&&!weak(0,1),usage:u.used&&r.used&&!weak(2,4,5),stable:u.stable&&r.stable,integrated,gaps};
}
const schedule=(s,now)=>Object.values(s.touches).filter(t=>t.due<=now).sort((a,b)=>a.due-b.due||b.misses-a.misses);
const rubric=values=>({sum:values.reduce((a,b)=>a+b,0),pass:values.length===5&&values.every(x=>Number.isInteger(x)&&x>=0&&x<=2)&&values.reduce((a,b)=>a+b,0)>=8&&[0,1,4].every(i=>values[i]>0)});
function outcome(report){
 const complete=report.length===78&&new Set(report.map(r=>r.id)).size===78;
 const full=report.filter(r=>r.points===3).length;
 return {full,points:report.reduce((n,r)=>n+r.points,0),level:complete&&full===78?'全牌通过':complete&&full>=71?'首次基础通关':'继续补习'};
}
window.CampusEngine={sum,names,day,alias,form,grade,shuffle,encode,decode,empty,record,profile,schedule,clock,rubric,outcome};
})();
