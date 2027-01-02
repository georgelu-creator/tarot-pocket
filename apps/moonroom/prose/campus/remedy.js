// Reviews may reuse a lesson scene. They are never additional unseen exam families.
function reviewPlan(id,d,skill){
 if(skill<2)return 'flash';
 return (d==='u'?[[2,8,11,0],[9,12],[17,18],[6,7,4,10,5]]:[[15,16],[13,14],[3,1],[19,20]])[skill-2];
}
function variantOf(id,i){
 const q=task(id,i),pool=reviewPlan(id,q.side,q.skill);
 const pinned=[2,3,0,1,7,6,7,5,11,12,4,8];
 return pinned[i]??pool[(pool.indexOf(i)+1)%pool.length];
}
function structureKey(id){
 const m=id[0]==='m',n=+id.slice(1),c=deck[id];
 return m?{prompt:'这张大牌在从零开始的旅程中编号是多少？',keys:[String(n),c.number]}:
  n>10?{prompt:'这张牌在宫廷中承担哪一种角色？',keys:[c.number]}:
  {prompt:'按这门课，图中花色对应哪个元素？',keys:[c.element,c.element+'元素']};
}
// Look up only known terms. Free text is escaped in the view and never
// interpolated here. Wrong terms need their own example, not the answer's.
function structureContrast(id,v){
 const form=x=>E.form(x).toUpperCase();
 const key=Object.keys(deck).find(k=>k[0]===id[0]&&(k[0]==='m'||+k.slice(1)>10)&&structureKey(k).keys.some(x=>form(x)===form(v)));
 if(key)return label(key)+' · '+(key[0]==='m'?grouping(key):rankScenes[key[0]][+key.slice(1)-1])+'。';
 const suit=Object.keys(suits).find(k=>deck[k+'01'].element===form(v).replace(/元素$/,''));
 return suits[suit]||'';
}
function remedy(id,i){
 const a=pins(id),side=[12,17,18,21].includes(i)?'u':'r';
 const row=(skill,prompt,answers,attrs={})=>({id,side,family:'supplement2/'+id+'/'+i,skill,prompt,answers,...attrs});
 if(i===21||i===22){
  // Reconstruct the rank from the taught action. No illustration, title
  // or printed number until the response has been recorded.
  const n=+id.slice(1),major=id[0]==='m',court=!major&&n>10;
  const action=task(id,9).answers.find(x=>x[1])[0];
  const names=['侍从','骑士','王后','国王'],numbers='一二三四五六七八九十'.split('');
  const count=major?22:10;
  const opts=court?names:[-1,0,1,2].map(j=>String((n+j+count-(major?0:1))%count+(major?0:1)));
  const keys=court?[names[n-11]]:major?[String(n),deck[id].number]:[String(n),numbers[n-1],...(n===1?['A','王牌']:[])];
  const prompt=(major?'大阿卡纳':label(id).slice(0,2)+(court?'宫廷牌':'数字牌'))+' · 本课用「'+action+'」概括哪'+(court?'个角色？写下称谓。':'个编号？写下数字。');
  return row(3,prompt,opts.map((v,j)=>{
   const k=major?'m'+String(v).padStart(2,'0'):id[0]+String(court?j+11:v).padStart(2,'0');
   return [v,v===keys[0],label(k)+' · '+task(k,9).answers.find(x=>x[1])[0]];
  }),{derive:true,keys});
 }
 if(i===13)return {...task(id,9),family:'supplement2/'+id+'/13',side};
 if([12,14].includes(i)){
  const {keys,prompt}=structureKey(id),m=id[0]==='m',n=Number(id.slice(1));
  const opts=m?[-2,0,1,3].map(x=>String((n+x+22)%22)):n>10?['侍从','骑士','王后','国王']:['火','水','风','土'];
  return row(3,prompt,opts.map(v=>[v,keys[0]===v,keys[0]===v?structure(id):structureContrast(id,v)]),{keys});
 }
 if([15,16].includes(i)){
  const k=i===15?0:2;
  return row(2,'先把牌转回原方向来看。哪一处最能支持「'+a[k][3]+'」？',a.map((x,j)=>[x[2],j===k,x[4]]),{focus:k});
 }
 if([17,18].includes(i)){
  const k=i===17?0:2,focus=k+1;
  return row(4,'还是正位。若要说明「'+a[k][3]+'」如何发挥作用，哪句描述有画面支持？',
    [[a[k][4],true,a[k][2]+' → '+a[k][3]],[a[focus][4],false,a[focus][2]+' → '+a[focus][3]],[roleNotes[id].change,false,'这是课中逆位的一种变化。'+text(id,'r').teach[0]]],{focus:k,coached:true});
 }
 // Return to an already taught example and find the visible support for a
 // proposed reading. The prompt changes, but the story family stays the same.
 const original=i===19?1:3,scene=task(id,original);
 const unit=text(id,'r'),q=original===1?unit.questions[0]:unit.review;
 const story=q.prompt.slice(0,q.prompt.lastIndexOf('。')+1).replace('逆位可以读成受阻、过度或松动。','');
 const meaning=q.options.find(o=>o.id===q.correct).text.split(' → ').at(-1);
 const prompt=story+'若把变化读作「'+meaning+'」，回到图中，哪处细节能支撑这个说法？';
 return {...scene,prompt,answers:q.options.map(o=>[a[o.anchor][2],o.id===q.correct,o.feedback]),skill:5,coached:true};
}
function expose(id,d,skills,source){
 const pending=!reliable(),when=pending?s.last:now();
 s.help||={};
 for(const i of skills){
  s.help[id+d+i]={when,source,pending};
  if(i===3)s.help[id+(d==='u'?'r':'u')+i]={when,source,pending};
 }
 if(!pending)s.lastSeen[id]=when;
}
function eligible(id,d,skill,at){
 const hint=s.help?.[id+d+skill];
 if(hint?.pending){
  if(reliable()){hint.when=now();hint.pending=false}
  return false;
 }
 return !hint||at-hint.when>=E.day;
}
function aids(id,d,at){
 return E.names.map((_,i)=>eligible(id,d,i,at)?'':s.help[id+d+i].source);
}
function nameShown(id){
 for(const d of ['u','r'])expose(id,d,[0],'牌名');
}
function alternative(id,d,skill){
 const family=kind=>kind==='picture'?'portrait/'+id+'/'+d:'flash2/'+id+'/'+d+'/'+kind;
 // Keep the entire portrait for the first closed paper. Old exposed
 // portraits retain their original family and never regain eligibility.
 const pool=skill===0?['detail']:['detail','name'];
 const old=s.history.filter(e=>e.id===id&&e.side===d&&e.skill===skill);
 const kind=pool.find(x=>!old.some(e=>e.family===family(x)))||pool.find(x=>family(x)!==old.at(-1)?.family)||pool[0];
 return {family:family(kind),kind};
}
function structureTry(a){
 const q=task(a.id,a.i);
 const answer=E.form(values()[0]).toUpperCase();
 if(!answer)return window.TP.toast('可以先想一想，或者换成点选');
 const ok=q.keys.map(k=>E.form(k).toUpperCase()).includes(answer);
 a.ok=ok;a.done=true;a.given=answer;
 const at=now(),assisted=!!a.hint||!eligible(a.id,q.side,3,at)||(a.id[0]!=='m'&&+a.id.slice(1)>10&&!eligible(a.id,q.side,0,at));
 const repeat=a.retry||s.history.some(x=>x.id===a.id&&(q.derive?[21,22]:[12,14]).some(i=>x.family==='supplement2/'+a.id+'/'+i));
 log(a.id,q.side,3,q.family,'recall',ok,{assisted,repeat,certified:true,answer});
 expose(a.id,q.side,[3],'结构核对');save();activity();
}
