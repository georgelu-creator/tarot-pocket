/* Interpret the card inside the actual question. Only ordinary readings load
   this module. A change of perspective is a view of the same draw. */
(function(w){
 'use strict';
 const D=w.DrawState,deck=new Map(w.TAROT_READING_DECK.cards.map(c=>[c.id,c]));
 const text=new Map();
 // The three source files are loaded in parallel. Do not allow partial copy.
 function dictionary(){
  if(!text.size){
   const lines=[w.ReadingMajor,w.ReadingFirewater,w.ReadingAirearth].flatMap(t=>t.trim().split('\n'));
   const rows=new Map();
   for(const line of lines){
    const [code,core,love,view,career,money,study,move,state,test,other,work,trait,approach,...extra]=line.trim().split('|');
    if(extra.length||![core,love,view,career,money,study,move,state,test,other,work,trait,approach].every(Boolean)||rows.has(code))throw Error('单牌资料不完整 '+code);
    rows.set(code,{core,love,view,career,money,study,move,state,test,other,work,trait,approach});
   }
   for(const id of deck.keys())for(const key of [id,id+'r'])if(!rows.has(key))throw Error('缺少牌义 '+key);
   for(const [key,row] of rows)text.set(key,row);
  }
  return text;
 }
 const fields={view:'love',attitude:'love',future:'love',evaluation:'career',colleagues:'career',prospects:'career'};
 const family=lens=>Object.hasOwn(fields,lens)?fields[lens]:lens;
 const topics={love:'感情',career:'事业',money:'财运',academic:'学业'};
 const questions={
  love:'你们的相处中，最值得注意的是什么？',view:'在这段相处里，对方可能怎么看我？',
  attitude:'对方表露出的态度，和实际投入是否一致？',future:'照现在的相处方式，关系可能怎样变化？',
  career:'目前的工作处在什么阶段？',evaluation:'我的哪些表现可能影响上司的评价？',
  colleagues:'与同事合作时，哪些地方容易产生分歧？',prospects:'哪些条件会影响下一步的职业发展？',
  money:'眼下的收支和资源分配，哪里最值得留意？',academic:'目前的学习状态怎样影响接下来的进展？'
 };
 function focus(id,value){
  const l=D.normalizeLens(id,value);
  const prompt=w.PocketDialogue.question(id,l);
  if(prompt)return prompt;
  if(id==='sc18'&&l==='money')return '目前的预算支持这笔安排吗？';
  if(id==='sc18'&&l==='academic')return '按目前的准备，能达到这次学习目标吗？';
  if((id==='sc01'||id==='sc18')&&['general','timing','love','career'].includes(l))return w.focusFor(id,l);
  if(!questions[l])return w.focusFor(id);
  if(['sc01','sc02','sc33'].includes(id))return questions[l];
  return (topics[l]||questions[l])+' · '+w.focusFor(id);
 }
 // An observation, a concrete test and a condition for reconsidering it.
 const cues={
  试:['愿意作一次小尝试','这份好奇能否变成一次主动联系','一次小范围试做','先确认试用结束后是否会自动续费','尝试的成本是否在原先的预算内'],
  行:['能把想法落实','口头说好的事情有没有兑现','把计划兑现的速度','按实际到账日排一遍付款顺序','实际到账和付款时间是否衔接'],
  练:['肯在细节上花心思','对方是否记得上次谈过的细节','修改前后的差异','逐项对照同一类开销的两张账单','小额重复开销是否在累积'],
  辨:['习惯先弄清事实','对方有没有正面答复那个具体问题','判断依据是否充分','先对照一次实际账单和当初的报价','原先的估计和实际金额相差多少'],
  说:['愿意说出真实需求','双方对同一句话的理解是否一致','需求能否说清','把共同开支里谁承担哪部分说清楚','口头约定与分担的金额是否相符'],
  合:['重视双方的参与','除了接受安排，对方有没有主动发起过一次','协作中的责任分配','与共同承担费用的人核对一次分摊方式','各自承诺承担的部分有没有兑现'],
  守:['坚持自己的界限','意见不一致时，对方能否尊重你的选择','坚持标准与接纳反馈之间的分寸','划清必要开支与额外请求的界限','新要求有没有挤占原先留好的部分'],
  停:['给决定留出时间','放慢联系后，对方会不会主动把话接下去','等待有没有换来新信息','核实下一笔固定支出的到期日','等待期间可用的余额能否覆盖必要开销'],
  养:['重视长久的照顾','忙碌时彼此能不能留出一点时间','投入能否持续','给日常必需和临时开支分别留出余量','持续支出是否超出日常承受范围'],
  变:['能察觉条件的变化','安排改变后对方是否主动另约时间','面对变化的反应','按变化后的收入和实际支出重算本月余额','过去的预算前提是否还成立'],
  调:['愿意调整节奏','彼此能不能商量出都舒服的联系频率','多项要求之间的取舍','把同一时段内的几笔付款按到期日排开','几笔支出是否挤在同一时间'],
  收:['有结束旧模式的决心','谈过的旧问题是否仍在重复','遗留问题有没有收尾','查清一项已经停用的服务是否还在扣费','旧承诺有没有继续占用预算']
 };
 // A supervisor can see work and results. A partner's intent, a private
 // feeling and a supervisor's assessment have different sources of evidence.
 const workplace={
  试:['试出了什么新办法','小范围尝试后，哪项原本未知的条件已经有了答案'],
  行:['承诺能否兑现','最近一次答应的时间与实际交付时间相差多少'],
  练:['怎样根据反馈改进','上次被指出的同一处问题，这次是否又出现了'],
  辨:['做决定时的依据','哪些假设已经用事实核实过，哪些还没有'],
  说:['能否把要求说清楚','交接后，双方说出的验收标准是否一致'],
  合:['怎样与人分工','哪一部分由你负责，哪一部分是同事帮忙完成的'],
  守:['面对分歧时的判断','哪条要求值得坚持，哪条反馈已经被采纳'],
  停:['何时暂缓、何时推进','停下来以后，下一步所需的条件有没有更清楚'],
  养:['能否维持稳定的投入','忙起来时，最重要的工作能否保持质量'],
  变:['如何处理临时变化','条件变化后，有没有及时重新确认范围和时间'],
  调:['同时接到几件事怎样安排','给一件事加时间时，另一件事的期限是否也有调整'],
  收:['怎样处理收尾和交接','遗留问题是否有人接手，接手的人是否清楚进展']
 };
 function describe(draw,slot,i,ctx){
  const {l,field}=ctx,card=deck.get(draw.id),dir=draw.reversed?'reversed':'upright';
  const key=draw.id+(draw.reversed?'r':''),entry=dictionary().get(key);
  const c=w.readingCuesFor(draw,slot),[trait,interaction,standard,payment,budget]=cues[c.theme];
  const [ok,risk]=w.ReadingDepth.signals(card.id,draw.reversed,field);
  const q=card.readingCues[dir],m=card.reading[dir];
  const general=entry.state,[ability,evidence]=workplace[c.theme];
  const state=({
   career:entry.work,
   view:'对方可能觉得'+entry.view,
   attitude:'对方可能'+entry.other,
   future:'如果「'+entry.love+'」持续下去，值得留意「'+risk+'」的可能',
   evaluation:entry.work+'。从上司的角度，可以留意你'+ability,
   colleagues:entry.work+'。合作的关键在于'+standard,
   prospects:entry.work+'。下一阶段的发展尤其取决于'+standard
  })[l]||entry[field]||general;
  const step=({love:q.relationshipResource.replace(/。$/,''),career:c.work,study:c.study,money:payment})[field]||entry.move;
  const check=({love:interaction,career:standard,money:budget,study:c.ask})[field]||c.ask;
  return {card,key,slot,dir,i,entry,ability,evidence,core:entry.core+'。',state,step,check,ask:c.ask,ok,risk,q,m,trait,standard,interaction,
   visual:card.observation,theme:c.theme,issue:c.issue,name:card.name,face:card.name+(draw.reversed?'逆位':'正位')};
 }
 function context(id,cs,value){
  const scene=D.scenes[id],slots=D.spreads[scene.spreadId].positions,l=D.normalizeLens(id,value);
  if(cs.length!==slots.length)throw Error('请核对牌位数');
  const ctx={id,n:Number(id.slice(2)),l,field:scene.topic==='general'?(l==='academic'?'study':family(l)):scene.topic,
   free:slots.every(s=>s.role==='free'),subject:D.modesFor(id).length>0};
  ctx.xs=cs.map((draw,i)=>describe(draw,slots[i],i,ctx));
  return ctx;
 }
 const direction=x=>x.state+'。';
 const within=x=>'「'+x.ok+'」';
 function pressure(x,field){
  if(field==='love')return '相处中的阻力可能来自这样的反复。'+x.risk+'。';
  if(field==='money')return '容易漏算的是'+x.check+'。'+direction(x);
  if(field==='career'||field==='study')return x.m.obstacle+'具体的迹象可能是，'+x.risk+'。';
  return x.m.obstacle.replaceAll('；','。');
 }
 function path(x,field){
  if(field==='money')return '先对照自己的账目，看看有没有这样的情形。'+x.entry.money+'。如果有，'+x.step+'。';
  if(field==='love')return x.q.relationshipResource;
  if(field==='career'||field==='study')return x.entry.move+'。'+x.step+'。';
  return x.step+'。';
 }
 // Scope takes priority over broad role. E.g. three different "state" slots
 // in a Celtic cross do not answer the same question.
 function place(ctx,x){
  const {n,field,xs,free,l}=ctx,{slot:s,i,q}=x;
  const angle=direction(x),proof=within(x);
  const risk=l==='evaluation'?'容易影响评价的，是工作里这一面没有被说清楚。'+x.entry.work+'。具体要核实的是，'+x.evidence+'。':
   l==='attitude'?'分辨态度的难处在于，'+x.entry.love+'。单凭一次表现还不能判断对方愿意投入多少。':pressure(x,field);
  const action=l==='evaluation'?'可以挑一件类似的事来谈。比如，'+x.entry.career+'。请上司对照当时的工作说说，'+x.evidence+'？':
   l==='attitude'?'如果对方'+x.entry.other+'，先别替对方解释原因。留意接下来的回应。'+x.interaction+'？如果对方明确拒绝，就尊重这个答复。':path(x,field);
  const other='对方可能'+x.entry.other+'。仅凭这一点还无法确定心意。更有分量的线索是，'+x.interaction+'。';
  if(n===24)return x.q.style;
  if(n===40)return [q.searchMemory,q.searchOverlooked,q.searchNext][i];
  if(n===18)return '这个倾向的依据是，'+angle+'关键在于'+x.check+'。';
  if(n===1)return l==='timing'?'这个时机取决于'+x.check+'。'+angle:angle;
  if(n===17)return x.entry.state+'。'+q.body;
  if(free)return angle;
  if(n===31&&i===5)return '你期待的变化是，'+x.ok+'。它还需要外部条件支持。';
  if(n===34)return [
   '你可能格外盼着看到'+proof+'。这个期待会影响你怎样理解下一次回应，尚不能说明对方也这样想。',
   other,x.face+'放在靠近的方式上，关键在于「'+x.ok+'」。'+
    (withdrawn.has(xs[1].key)?'如果对方正在退后，这份空间要先留给彼此。':'如果只有一方在努力促成，就放慢一点，看看对方是否也感到自在。')
  ][i];
  if(n===19&&i<3)return ['你带进新关系的准备，体现在'+proof+'。','可能吸引你的是'+proof+'这样的表现。还不能据此锁定某个人。',q.meeting][i];
  if(n===29)return [angle,'别人可能从行为上看到，'+x.entry.view+'。','你心里反复权衡的可能是，'+x.check+'。','未必已被察觉的顾虑是，'+x.risk+'。这只是一种可能的解释。'][i];
  if(n===32)return ['你的思绪可能围绕这个分歧打转。'+x.risk+'。',q.body,q.value][i];
  if(n===25)return [q.body,'让精力难以恢复的一个原因是，'+x.risk+'。',action][i];
  if(n===22)return [
   '当初吸引你的，可能是这份工作给了你这样的机会。'+x.m.resource,
   '仍让你愿意投入的部分，是有机会做到'+proof+'。','职责里较考验你的是'+x.standard+'。'+angle,
   '工作中已经能看到这样的局面。'+angle,'可以积累下来的，是'+proof+'这方面的经验。','接下来可能出现的变化，与'+x.standard+'有关。'+angle
  ][i];
  if(n===6){
   if(i===2)return '真正想争取的，是能做到'+proof+'。目标和已经得到的结果仍有距离。';
   if(i===3)return '长期起作用的基础，可能来自这样的经历。'+angle;
   if(i===4)return '最近的转折，可能正是这件事。'+angle;
   if(i===6)return '你应对这件事的习惯，可能是'+x.trait+'。'+angle;
   if(i===7)return '外部是否支持这件事，可以从'+x.check+'看出来。'+angle;
   if(i===8)return '你可能盼着'+proof+'，又担心「'+x.risk+'」。这份担忧还没有成为结果。';
   if(i===9)return '如果眼下几股力量延续，最终可能出现的局面是，'+angle;
  }
  switch(s.scope){
   case 'other-perspective':return other;
   case 'expectation':case 'own-perspective':return field==='love'?'你希望相处里出现'+proof+'。这是你的需要，不能替对方作答。':'你期待看到的进展是，'+x.ok+'。这份期待可能影响你如何判断眼前的条件。';
   case 'other-expectation':return '对方可能更在意'+proof+'。是否真有这种期待，还要听对方自己怎么说。';
   case 'expression':return '表面能看到的是互动方式。'+angle+'这还不足以确认背后的动机。';
   case 'environment':return field==='general'||field==='love'?q.environment:'周围的支持和限制，可能以这种方式显现。'+angle;
   case 'relationship-tension':return risk;
   case 'coordination':return '当两个人的需要不同，'+action;
   case 'repair-condition':return '修复至少要出现一个具体变化。'+proof+'能否重复出现，比一次示好更能说明问题。';
   case 'crisis-support':return '眼下可以依靠的支持是，'+x.ok+'。'+action;
   case 'first-step':return '先让双方都能安心地停下来。'+action;
   case 'continue-condition':return '若继续相处，双方仍要一起面对这件事。'+angle+'能否改善取决于'+x.interaction+'。';
   case 'separate-condition':return q.afterSeparation;
  }
  if(n===23)return [
   '在这段来往中，你可能更习惯'+x.trait+'。这会影响你理解眼下的情形。'+x.entry.state+'。',
   '对方也许在意的是「'+x.ok+'」。可以从最近一次来往里找依据。若实际看到的却是「'+x.risk+'」，这个猜测就需要重新核实。',
   '你们的配合可能出现这样的局面。'+angle][i];
  if([7,8,9,20].includes(n)&&i===0)return '在这段互动里，你可能特别在意'+proof+'。也容易因而放大「'+x.risk+'」的那一面。';
  if(n===27&&i===2)return '另一层难处与'+xs[1].name+'不同。'+risk;
  if(n===5||n===12||n===16){
   if(i===0)return '两条路都绕不开的现实条件是，'+angle;
   const which=i%2?'A':'B';
   return i<3?'走 '+which+' 时，眼前可能遇到这样的情况。'+angle:'沿 '+which+' 走下去，可能逐渐出现这样的局面。'+angle+'这还取决于'+xs[i-2].check+'。';
  }
  switch(s.role){
   case 'state':return angle;
   case 'tension':return risk;
   case 'advice':return action;
   case 'unknown':return other;
   case 'past':return '过去可能经历过这样的情形。'+angle+'它留下的影响，在于'+x.issue+'。';
   case 'trend':return '如果眼下的做法延续，可能逐渐出现这样的情形。'+angle;
   case 'outcome':return '这是一种有条件的结果。'+angle+'能否走到这一步，还取决于'+x.check+'。';
   case 'choice':return s.label+' 可能带来这样的处境。'+angle+'代价在于，'+x.risk+'。';
   case 'resource':return x.m.resource;
   default:throw Error('缺少这个牌位的解读 '+s.label);
  }
 }
 // A pair is selected by the question, never by a hidden chronology.
 // Each interaction describes what could follow from BOTH dynamics.
 const group={试:0,行:0,练:0,辨:1,说:1,合:1,守:2,停:2,养:2,变:3,调:3,收:3};
 const patterns={
  '00':['速度和方向得分开看','几股力量都在推动行动，进度容易被当作效果。第一轮做完后最能辨别方向的，是原先的问题有没有缩小'],
  '01':['有了动作，还要有回应','单方面加快进度容易把分歧带到下一步。一次很小的尝试如果换来清楚的反馈，比再往前赶一大段更有价值'],
  '02':['想往前走，余力却有上限','进展和承受力可能出现落差。把下一步缩小后仍有人愿意继续，才说明阻力主要来自负担'],
  '03':['行动的前提正在改变','原先有效的办法可能追不上条件的变化。沿用原计划时最容易忽略的，是当初作决定的依据是否还在'],
  '11':['分歧可能藏在同一句话里','各自以为已经说清楚，实际执行时却可能得出两种结果。双方对同一件具体小事的描述，比口头上的一致更有说服力'],
  '12':['分歧不等于否定','一边想把话谈清楚，另一边担心一开口就得让步。若界限能被尊重，很多看似对立的意见才有机会变成可以商量的条件'],
  '13':['条件变了，原来的默契也会变','先前的共识容易被沿用到新的处境里。双方若能分别指出这次与上次的不同，就更容易看出分歧出在理解还是现实条件'],
  '22':['两种顾虑可能互相放大','保护已有的东西会占用余力，余力越少，对新要求就越敏感。即使暂时没有外部压力，也可能迟迟无法放松下来'],
  '23':['变化触及了原来想保住的东西','拖延有时是在保护一项仍然重要的需要。弄清哪部分在改变、哪部分还能保留，才看得出这次调整的真实代价'],
  '33':['几处变化正在互相影响','同时调整几件事，容易把一处好转误当成整件事已经解决。仍然反复出现的那个问题，最能说明旧模式还有多少影响']
 };
 function pair(a,b){
  const themes=[group[a.theme],group[b.theme]].sort().join('');
  const [headline,body]=patterns[themes];
  if(a.theme===b.theme)return ['两张牌都在提醒你留意'+a.issue,body+'。两处都牵涉'+a.issue+'，偶尔出现一次和反复发生，分量很不一样。'];
  return [headline,body+'。'];
 }
 // Give priority to a diagnostic contrast. A stable tie-breaker makes a
 // shuffle of an unpositioned spread change display order only.
 function contrast(xs){
  const rank={'12':9,'02':8,'23':7,'01':6,'13':5,'03':4};
  const all=xs.slice().sort((a,b)=>a.key.localeCompare(b.key));
  const pairs=all.flatMap((a,i)=>all.slice(i+1).map(b=>({a,b,weight:rank[[group[a.theme],group[b.theme]].sort().join('')]||1})));
  const {a,b}=pairs.sort((p,q)=>q.weight-p.weight)[0];
  return [a,b,...all.filter(x=>x!==a&&x!==b)];
 }
 const relevant={
  general:['真正有变化的地方','回到最近发生过的一件事'],
  love:['两个人的投入是否对等','留意下一次自然发生的联系'],
  view:['你表现出的样子与对方的理解','印象只能从对方的反馈中核实'],
  attitude:['把回应和投入分开看','用持续的行动核对态度'],
  future:['关系延续的条件','关系的方向取决于双方接下来的选择'],
  career:['工作推进的关键','下次讨论时对照一件实际成果'],
  evaluation:['容易被上司看见的表现','核对评价的具体依据'],
  colleagues:['分工和沟通的落差','在一次交接后对照双方的理解'],
  prospects:['发展的空间与条件','把机会和已经能用的资源分开'],
  money:['预算里容易忽略的变化','下一次对账时看实际的收支'],
  academic:['学业上最容易忽略的地方','换一道没见过的题独立验证']
 };
 function testFor(x,l){
  if(l==='attitude')return '对方的回应能否延续到下一次安排？如果「'+x.ok+'」在没有催促的情况下再次出现，才更支持双方都有投入。';
  if(l==='evaluation')return x.evidence+'？上司具体提到哪件事，比一次谈话的语气更能说明评价依据。';
  if(l==='view')return '问问对方记得的一个细节，看看「'+x.entry.trait+'」是不是你单方面的印象。';
  if(l==='future')return '如果「'+x.ok+'」能在双方自愿的情况下再次出现，这才支持关系正在改变。一次回应还不足以下结论。';
  const checks={
   love:'遇到下一次分歧时，彼此能否保留选择和拒绝的余地？',
   career:'下次交接时，对方能否直接接手，还是仍要反复返工？',
   colleagues:'交接之后，同一项职责是否又被重复承担或遗漏？',
   prospects:'新责任是否同时带来了实际权限和资源？',
   money:'扣掉已承诺的开销后，实际余额是否仍有余地？',
   academic:'离开提示以后，能否在新题里独立做出最容易错的那一步？'
  };
  return (checks[l]||'对照上次的情况，看有没有这个具体变化。')+'一个值得留意的信号是，'+x.entry.test+'。';
 }
 function nextStep(x,l){
  return ({
   view:'可以问对方，最近相处时哪一刻让他们留下了特别的印象。听完具体的描述，再和自己的感受对照。',
   attitude:'留出一次让对方主动接续话题的机会。若对方已经拒绝，就尊重这个答复。',
   future:'只商量一件双方都愿意做的小事，看看下一次是否仍然有人主动回应。',
   evaluation:'选一次真实交付，请上司说出最值得保留的一点和最需要改的一点。',
   colleagues:'和下一位接手的同事确认，什么样的结果能让对方直接继续做。',
   prospects:'问清下一步能独立负责哪一件事，以及谁能给出必要的支持。'
  })[l]||x.step+'。';
 }
 // The same pair can change the reading of a budget, a relationship or a
 // piece of work in completely different ways. No card is assigned a role.
 const bridges={
  '00':['彼此都在主动时，相处很容易升温。热情能维持多久，要看忙起来时是否仍愿意为彼此留出时间','几项工作同时往前赶，容易把完成的数量当成解决问题的程度。一轮结束后重复出现的问题最有价值','几笔看似很小的尝试叠在一起，也会占掉原本的余量','重复做得越来越快，也可能只是在记住题目的顺序。换个条件更容易看出理解到了哪一步'],
  '01':['愿意主动和能够互相理解是两件事。你发出的善意，未必正好是对方想要的回应','边做边改的价值在于尽早发现双方理解的差别。如果反馈来得太晚，进度越快，返工的代价反而越大','做决定的速度快过了核对条件的速度，容易漏掉下一次还要付的费用','把解法说给别人听，往往比再做一道原题更容易暴露跳过的步骤'],
  '02':['想靠近和需要空间可能同时存在。把邀请变得容易拒绝，反而更能看清对方是否愿意主动参与','进度和实际承载能力可能已有落差。临时加速能救一次急，却未必能让下一次交接更顺','眼前想办的事和日常必需可能都在用同一笔钱，实际余地比表面小','练习量在增加，精力却未必跟得上。错题如果集中在后半段，疲劳也可能是原因'],
  '03':['先前让彼此靠近的做法，在相处节奏改变后也可能让一方觉得吃力','新的要求已经出现，手上仍按旧目标推进的部分最容易白费力气','原先算得过来的支出，在收入时间改变后也可能造成短暂缺口','越熟悉一种解法，越容易在条件变化时沿用它。错误可能出在辨认题意的第一步'],
  '11':['两个人可能都以为已经谈妥，到了具体约定才发现，彼此理解的亲近程度并不同','各有一套说得通的理由时，讨论容易停在措辞上。对同一个结果的具体评价，才会显出判断标准的差别','共同支出的分歧可能出在双方对分担范围的理解，未必是金额本身','听讲时每句话都懂，独立解释时却可能漏掉前提。最先说不清的地方往往正是缺口'],
  '12':['想先看清彼此的想法，又担心表态会带来压力，很容易让两个人都停在揣测里','真正卡住的可能是可用条件还没谈清。先分开哪些要求必须守住、哪些可以协商，才容易判断眼前的分歧有多大','一边想弄清实际条件，一边又得留足余量。尚未兑现的支持最容易让人高估手中能动用的钱','迟迟不敢尝试，可能和对要求的理解有关。先搞清楚评分看什么，才知道哪一步确实没学会'],
  '13':['原先默认的相处方式可能已经变了。若双方仍按以前的默契判断对方，很容易把节奏变化当成态度变化','一旦条件有变，过去谈好的分工可能留下空白。谁来承接变化的部分决定了后续是否顺利','当初谈好的条件可能没有覆盖后来新增的开销，先前的分配方式未必仍然合适','做法变了，检验理解的标准也要跟着变。只看旧题正确率，容易错过刚出现的盲点'],
  '22':['两个人若都在等一个安全的信号，即使彼此在意，也可能看起来都很冷淡。沉默本身给不了确定答案','反复保护已有成果会占用处理新要求的时间。即使没有再增加任务，余力也可能越来越少','账上留下的钱可能已经有了好几个用途，同一笔余量不能重复计算','投入很久却不敢停，容易让疲劳被误当作能力不足。休息前后的差别值得比较'],
  '23':['变化可能碰到了原本很看重的界限。对某一种安排犹豫，和不愿继续相处有不同含义','想保住的部分可能限制了调整空间。分清哪些是必要标准、哪些只是过去的做法，会改变对成本的判断','调整支出时最难放下的，可能是已经形成习惯的那部分。原来的用途也许已经改变','换一种练法让人不踏实，可能只是暂时失去了熟悉感。能否独立解决新问题更有参考价值'],
  '33':['几处变化同时发生时，一次联系的冷暖很难说明关系走向。更有价值的是变化过后还保留了什么','同时改目标和做法，很难判断究竟是哪一项起了作用。重复出现的难处更能说明原有的约束','收支同时变化时，单看本月结余很容易忽略一次性支出和长期负担的差别','同时换资料和方法，很难知道哪个环节改善了理解。相同难度的新题更适合做对照']
 };
 const familyIndex={love:0,career:1,money:2,study:3};
 function domainBridge(a,b,field){
  const ix=familyIndex[field];
  return ix===undefined?pair(a,b)[1]:bridges[[group[a.theme],group[b.theme]].sort().join('')][ix]+'。';
 }
 function freeReading(ctx){
  const {l,xs,field}=ctx,[a,b,c,d,e]=contrast(xs),[head]=pair(a,b),[,review]=relevant[l];
  // Use the question's subject all the way through to the suggestion.
  // Generic second-person instructions can reverse who did the work.
  if(l==='evaluation'){
   const output=x=>x.face+'对应的是「'+x.entry.work+'」。';
   const same=a.theme===b.theme;
   return {headline:'上司可能最留意的，是'+c.ability+'。',
    story:output(a)+output(b)+'这两点放在一起，'+(same?'同一种表现是否稳定，比一次的结果更有分量。':'上司看到的结果，未必能说明你在过程中做了什么。'),
    links:[a.name+'涉及'+a.ability+'。'+(same?b.name+'提供了另一个核对机会。':b.name+'则涉及'+b.ability+'。')+'可以对照两件具体的事。'+a.evidence+'？'+(same?'换一次任务，答案还一样吗？':b.evidence+'？')],
    heading:c.name+'让这份评价多了一层条件',
    body:[output(c)+'如果只汇报最后的结果，旁人可能看不见这一层。'+c.evidence+'？这要靠工作中的具体反馈核实。',...(d?[output(d)+output(e)+'也可以从这两种表现中，找一个与原先印象不同的例子。']:[])],
    action:'选一次能看出「'+c.ability+'」的工作，把当时的限制、自己的选择和最后的结果讲清楚。再请上司指出哪一点值得保留，哪一点需要调整。',
    last:review,closing:testFor(a,l)};
  }
  const impression=l==='view';
  const seenBy='对方';
  const tell=x=>x.face+'指向'+x.issue;
  const oneSided=l==='attitude'&&xs.some(x=>x.key==='w10');
  const unclear=[a.theme,b.theme].includes('辨')&&[a.theme,b.theme].includes('停');
  const title=impression?seenBy+'可能觉得你'+c.entry.trait+'，同时也'+b.entry.trait+'。':
   l==='career'?c.entry.work+'。':l==='general'?head+'。':({
    attitude:'对方可能'+c.entry.other,
    future:'这段关系能走多远，还要看「'+c.ok+'」能否持续',
    colleagues:'合作时要先弄清一件事。'+c.evidence+'？',
    prospects:'眼下的发展机会，与'+c.ability+'有关',
    love:c.entry.love,money:c.entry.money,academic:c.entry.study
   })[l]+(l==='colleagues'?'':'。');
  const angle=x=>x.face+'提示，'+direction(x);
  const story=impression?a.face+'让人看到你'+a.entry.trait+'的一面。'+b.face+'又提示，'+direction(b):
    (field==='career'?'把这几张牌放到同一件工作里看，':'')+angle(a)+angle(b);
  let bridge=domainBridge(a,b,field);
  if(impression)bridge=unclear?'心里有很多打算，却没有表明倾向，旁人就很难分辨你想要什么。'+seenBy+'也许看得见你的投入，却未必了解你的偏好。':
   '把'+a.name+'和'+b.name+'放在一起看，「'+b.entry.trait+'」可能影响'+seenBy+'对「'+a.entry.trait+'」的理解。只凭一次相处，容易漏看其中一面。';
  if(unclear&&l==='career')bridge='当几个方向各有吸引力时，迟迟定不下来也可能是因为支持条件还不清楚。先核实每个选项能拿到多少时间和人手，才看得出哪个可以先试。';
  if(l==='attitude')bridge=a.theme===b.theme?'两张牌都提到同一件事。'+a.interaction+'？一次主动只能说明当时的选择，换个时间能否继续做到更重要。':
   '可以把当下的回应与后续的行动分开看。'+a.interaction+'？'+b.interaction+'？两者不一致时，先别把一次热情当成长久承诺。';
  if(l==='attitude'&&(a.theme==='合'||b.theme==='合'))bridge='主动提出安排和愿意长期承担，是两件事。即使一次约定顺利兑现，也要看彼此能不能商量分工，给忙的那一方留出余地。';
  if(oneSided)bridge='权杖十提醒你留意主动背后的负担。对方也许愿意安排见面，却未必有余力每次都来张罗。如果接下来联系少了，也可能是累了。';
  if(l==='future')bridge='看这段关系能否往前走，有个细节值得核实。'+a.interaction+'？若下一次又出现「'+b.risk+'」，原来的相处模式就可能重来。';
  if(l==='colleagues')bridge='一个人关注'+a.standard+'，另一个人可能更看重'+b.standard+'。即便目标相同，双方对做到什么程度才算完成，也容易有不同理解。';
  if(l==='prospects')bridge='一份工作能带来什么积累，要看'+a.standard+'。而能否把它变成新的机会，还取决于'+b.standard+'。';
  if(a.theme===b.theme&&(l==='colleagues'||l==='prospects'))bridge='两张牌都落在同一个工作问题上。'+a.evidence+'？相同的情况一再出现，可能和工作安排本身有关。';
  const links=[(impression?'':a.theme===b.theme?a.name+'和'+b.name+'都指向'+a.issue+'。':tell(a)+'，'+b.face+'带出'+b.issue+'。')+bridge];
  if(d)links.push(d.face+'和'+e.face+'放在一起，还有一层可能。'+(impression?'同一件事上，你既可能显得'+d.entry.trait+'，也可能显得'+e.entry.trait+'。':domainBridge(d,e,field)));
  let addition={
   general:'如果你发现「'+c.entry.test+'」，前面的矛盾就可能有了缓和的余地。',
   love:'如果「'+c.ok+'」也能在你们之间反复出现，短暂的亲近才更可能变成稳定的相处。',
   attitude:'如果「'+c.risk+'」经常发生，偶尔的热络还不足以说明愿意继续投入。',
   future:'一个可能的转折，是「'+c.ok+'」开始在双方都愿意的情况下发生。',
   career:'这意味着，判断眼下能不能推进，尤其要核实'+c.check+'。',
   colleagues:'交接时最有用的线索是'+c.standard+'。',
   prospects:'比起承担更多事情，'+c.standard+'更值得用来判断这一步能积累什么。',
   money:'把这几张牌放回同一份预算，最值得核实的是'+c.check+'。',
   academic:'如果「'+c.risk+'」，同类题的熟练程度就可能掩盖了理解上的缺口。'
  }[l];
  if(impression)addition='这能解释为什么「'+c.entry.trait+'」有时会盖过「'+b.entry.trait+'」。能核实这个印象的，是'+seenBy+'在具体事情上给过的反馈。';
  const decision=field==='love'?'这些是可能的解读。真实感受还要由当事人表达。':field==='money'?'这里看的是资源安排，无法从牌面确定收益或损失。':'';
  const choosing=unclear&&l==='career';
  const check=choosing?'约定复核时间，看承诺的人手是否真的到位，试做后有没有解决最初的疑问。若关键条件还没落实，先保留另一个选项。':
   oneSided?'你分担一部分安排后，对方是否更愿意说出自己的偏好和空闲时间？看双方能否自在地商量，比数谁发了几条消息更有用。':
   impression?'下次你表现出「'+b.entry.trait+'」这一面时，听听'+seenBy+'怎么描述当时的情况。若对方举出的例子与预想不同，就以实际反馈为准。':testFor(c,l);
  const action=choosing?'每个方向都问清楚谁能腾出多少时间，再核对「'+c.check+'」。先试一个支持已经到位、改动成本又低的方案。':
   oneSided?'如果对方愿意再约，你可以负责一件具体的事，比如查路线。把时间和去不去的选择留给对方。':
   l==='attitude'?'如果对方愿意再见面，给彼此一次商量安排的机会。'+c.interaction+'？对方若已说不方便，就先停在这里。':
   l==='future'||l==='colleagues'||l==='prospects'?nextStep(c,l):
   impression&&unclear?'下次一起做决定时，说出自己的偏好，再问问'+seenBy+'之前有没有听出来。':impression?'回想一次你'+c.entry.trait+'的时刻。'+nextStep(c,l):
   nextStep(c,l)+(l==='general'?'':'结合'+c.name+'，可以先试一个具体的做法。'+c.entry.move+'。');
  const extra=({career:c.entry.state,love:c.entry.state,attitude:c.entry.love,academic:c.entry.state,money:c.entry.state})[l];
  return {headline:title,story,links,heading:c.name+'带来的另一条线索',body:[(extra?c.face+'也提示，'+extra+'。':angle(c))+addition,...(d?[angle(d)+angle(e)]:[]),...(decision?[decision]:[])],action,last:choosing?'试过之后，怎样决定去留':review,closing:check};
 }
 const withdrawn=new Set(['c08','s06','s04','m09','m13','w08r','c04','c02r','s10']);
 function specific(ctx,base){
  const {l,xs,n,field}=ctx,[a,b,c,d,e]=xs;
  if(ctx.free)return freeReading(ctx);
  if(n===34)return w.PocketDialogue.crush(a,b,c);
  if(n===3||n===11||n===13){
   const isWork=field==='career',isStudy=field==='study',isLove=field==='love';
   const first=a.key==='w07'&&b.key==='w05',other=a.key==='w05'&&b.key==='w07';
   const why=domainBridge(b,c,field);
   const problem=place(ctx,b);
   const grounded=first?'不同的声音都集中到你这里，容易让你以为自己的立场不够有说服力。其实大家可能连判断标准都没有谈拢。':other?'分歧本来有机会带来新的想法，但每条意见都被当成了对立场的挑战，讨论就容易变成自我辩护。':why;
   const phrase=isWork?'工作推进':isStudy?'学习进展':isLove?'这段相处':field==='money'?'收支安排':'这件事';
   const move=place(ctx,c);
   const action=l==='evaluation'?'先准备一个能说明「'+b.ability+'」的工作实例。'+move:
    l==='attitude'?'把「对方可能'+b.entry.other+'」和后续的行动分开看。'+move:
    first&&c.key==='p03'?(isLove?'彼此各说出一件最在意的事，一起定下下次遇到分歧时能接受的做法。':isStudy?'找一份做过的答案，和同伴一起对照评分要求，圈出最关键的一处分歧。':field==='money'?'把各方对同一笔支出的要求放在一起，先说清共同承担的范围和各自的上限。':'请大家用同一个具体例子说清什么算完成，再按共同标准分工试一次。'):
    other&&c.key==='p03'?'先说清自己不能让步的一点，选一条不触及这条界限的反馈，与提出意见的人一起试一次。':
    (n===3&&l==='general'?base.action:b.entry.move+'。'+move);
   const together=first||other||n!==3||l!=='general';
   return {
    headline:first?'承受质疑的是你，分歧却可能在各方之间。':other?'让讨论停下来的，可能是对立场的过度保护。':together?phrase+'的关键在于'+b.issue+'。':base.headline,
    story:together?a.face+'说的是眼前的处境。'+(l==='general'&&n===3?a.core:direction(a))+b.face+'点出卡住的原因。'+problem+c.face+'给出的方向是，'+move:base.story,
    links:[(first||other?a.name+'和'+b.name:b.name+'和'+c.name)+'放在一起看。'+grounded,...(together?[a.name+'带来的提醒是，'+a.entry.state+'。判断这条路能否走通，还要看'+b.check+'。']:base.links.slice(1))],
    heading:together?'从哪里着手':base.depth.heading,body:together?[c.visual+'对'+phrase+'而言，'+c.entry.state+'。',first&&c.key==='p03'?'当不同的人能对同一个例子作出相近的判断，才有可能从各自坚持走到真正合作。':'从「'+b.risk+'」到「'+c.ok+'」，可以用一件小事来验证。'+(c.key==='p03'?'如果一起试改一处，原先衔接不上的两部分能接上吗？':'试过之后，有没有出现这样的变化？比如，'+c.entry.test+'。')]:base.depth.body,
    action,last:together?'怎样看出阻力在减轻':base.depth.last,closing:together?testFor(b,isStudy?'academic':l==='general'?field:l):base.depth.closing};
  }
  if(n===1&&l==='general'){
   return {...base.depth,headline:a.core,story:a.face+'指向'+a.issue+'。'+a.entry.state+'。',
    links:[a.visual+'这张牌里值得分辨的是，'+a.ask+'。',a.m.obstacle],action:a.entry.move+'。'+base.action};
  }
  if(!ctx.subject||l==='general'||l==='timing')return null;
  if(xs.length===1){
   if((l==='love'||l==='career')&&n===18)return null;
   const [,last]=relevant[l],yes=n===18;
   const headline=({career:a.entry.work,love:a.entry.state,view:'对方可能觉得你'+a.entry.trait,
    attitude:'对方可能'+a.entry.other,future:'这段关系的变化要看「'+a.ok+'」能否持续',evaluation:'上司可能最留意的，是'+a.ability,
    prospects:'发展的空间取决于'+a.standard,colleagues:'协作的关键在于'+a.standard,money:a.entry.state,academic:a.entry.state})[l];
   return {headline:yes?base.headline:headline+'。',story:a.face+'提示，'+(l==='career'?a.entry.state+'。':l==='attitude'?'当下值得分辨的是，'+a.interaction+'。':direction(a)),
    links:[a.visual+'这里的关键在于'+a.check+'。',...(l==='view'||l==='evaluation'?['这是一种可能的印象，不能替对方作判断。']:[])],
    heading:yes?'这个倾向有一个前提':'什么会影响这个判断',body:[(yes?a.entry.state:a.entry.core)+'。'+(yes?'只有现实条件支持，才适合按这个倾向行动。':'眼下值得分辨的是，'+a.ask+'。')],
    action:nextStep(a,l),last,closing:testFor(a,l)};
  }
  const [heading,last]=relevant[l],trend=xs.at(-1),answer=x=>x.face+'落在「'+x.slot.label+'」。'+place(ctx,x);
  const [lead]=pair(a,b),why=domainBridge(a,b,field);
  const choices=n===5||n===21;
  const links=choices?(n===5?['A 这条路，'+answer(b)+answer(d),'B 这条路，'+answer(c)+answer(e)]:xs.map(answer)):
    [a.name+'与'+b.name+'一起看。'+why,...xs.slice(2,-1).map(answer)];
  return {headline:heading+' · '+(choices?'几条路各有代价。':lead+'。'),story:choices?(n===5?answer(a):'三个选项分别牵涉'+xs.map(y=>y.issue).join('、')+'。')+questions[l]:answer(a)+answer(b),
   links,heading:choices?'比较时看同一件事':'影响走向的条件',
   body:choices?xs.slice(n===5?3:0).map(x=>x.slot.label+' 需要核对的是'+x.check+'。'): [answer(trend)+'这个方向能否延续，还要看'+trend.check+'。'],
   action:choices?'用同一项你最看重的标准比较，先核对'+a.check+'，再看'+b.check+'。':nextStep(trend,l)+b.entry.move+'。',
   last,closing:testFor(choices?a:trend,l)};
 }
 function application(ctx,x){
  const label=x.slot.label.replace(/^\d+ · /,'');
  const lead=place(ctx,x);
  const role=ctx.free&&ctx.l==='general'?'可以对照的情形':ctx.free?(questions[ctx.l]||'这张牌在说什么'):ctx.xs.length===1?'放在这件事里':label+' · 在这里的含义';
  const insight=ctx.l==='evaluation'?x.evidence+'？':
   ctx.l==='attitude'?'如果「'+x.ok+'」能持续出现，比一次答复更能说明彼此的投入。':
   ctx.l==='future'?'如果「'+x.ok+'」再次出现，才有更多依据判断变化。':
   ctx.n===40||ctx.n===24?x.visual:ctx.free?(ctx.l==='general'?'可以留意这种变化有没有发生。比如，'+x.entry.test+'。':x.entry.state+'。'):
   x.slot.role==='tension'?'阻力松动时，可能看到这样的变化。'+x.entry.test+'。':
   x.slot.role==='advice'?'是否合适，可以看这件事有没有发生。'+x.entry.test+'。':
   x.slot.role==='unknown'?'对照实际表现，留意「'+x.ok+'」和「'+x.risk+'」哪一种更常出现。':
   '判断有没有变化，可以留意这个迹象。'+x.entry.test+'。';
  return {core:x.core,role,lead,insight,opposite:dictionary().get(x.card.id+(x.dir==='upright'?'r':'')).core+'。'};
 }
 function compose(id,cs,value){
  const ctx=context(id,cs,value),{l,field,xs}=ctx;
  const engineLens=['love','career','timing'].includes(field)?field:'general';
  const original=w.interpret(id,cs,engineLens);
  const base=w.ReadingDepth.extend(id,cs,engineLens,original,field);
  const groupText=specific(ctx,base);
  const output={...base,depth:{...base.depth},focus:focus(id,l),contextVersion:1};
  if(groupText){
   for(const k of ['headline','story','links','action'])output[k]=groupText[k];
   for(const k of ['heading','body','last','closing'])output.depth[k]=groupText[k];
  }
  output.positions=xs.map((x,i)=>{
   const previous=base.positions[i];
   const result=application(ctx,x);
   // New general three-position readings only. Replays keep their saved checks,
   // and the legacy supplement in explain() still uses the original wording.
   if(ctx.id==='sc03'&&ctx.l==='general'){
    const check=w.PocketPositionChecks[x.key];
    const question=check?.[x.slot.role];
    if(!check?.image||!question)throw Error('缺少牌位核对问题 '+x.key+' '+x.slot.role);
    result.insight=check.image+question;
   }
   if(ctx.n===18)result.lead=output.headline+result.lead;
   return {...previous,...result,text:result.lead};
  });
  output.depth.positions=xs.map((x,i)=>{
   const notes=base.depth.positions[i],v=output.positions[i];
   if(ctx.n===24||ctx.n===40)return notes.filter(t=>t.text!==v.lead);
   const keep=notes.filter(t=>{
    if(t.text===v.lead||t.text===v.core)return false;
    // A concrete obstacle and the way adjacent cards qualify it carry
    // information not present in the card's short position summary.
    if(t.label==='真正的阻力')return l==='general'||['career','love','academic'].includes(l);
    if(ctx.n===3&&l==='general'&&(t.label==='应对的关键'||t.label.startsWith('放在「')))return true;
    if(t.label==='眼下的处境'||t.label==='应对的关键'||t.label===x.slot.label&&!x.slot.scope)return false;
    if(t.label==='暗语'||/^(正位|逆位)在这里|牌面中的线索|告别后的变化/.test(t.label))return true;
    if(ctx.n===34||ctx.free||Object.hasOwn(fields,l)||ctx.subject&&l!=='general'&&xs.length>1)return false;
    if(ctx.subject&&l==='money'||ctx.n===1&&field==='study')return false;
    return !/^放在「|与整组牌的联系/.test(t.label);
   });
   if(field==='career'&&(ctx.n===1||!['advice','tension'].includes(x.slot.role)))keep.unshift({label:'一种可能的工作情境',text:'比如，'+x.entry.career+'。'});
   if(ctx.n===34&&x.i===2)keep.push({label:'靠近时的分寸',text:'留意对方有没有自行接过话题。一次相谈甚欢，并不代表已经同意了下一次邀约。'});
   // A position-specific paragraph already ties the sign of change to
   // a neighbouring card. Avoid repeating a generic check directly below it.
   if(!keep.some(t=>t.label.startsWith('放在「'))&&(ctx.free||ctx.subject&&xs.length>1||ctx.n===11||ctx.n===13)){
    const note=ctx.free&&l==='general'?'当这股力量走得太远，可能出现「'+x.risk+'」。':v.insight;
    keep.push({label:ctx.free?'值得分辨的细节':'怎样看出变化',text:note});
   }
   return keep;
  });
  return w.PocketDialogue.compose(ctx,output,contrast,domainBridge);
 }
 // Old snapshots still own their original narrative. Supply the missing
 // per-position explanation without saving a new interpretation in their place.
 function explain(r,reading){
  const ctx=context(r.id,r.cards,r.lens);
  return ctx.xs.map((x,i)=>reading.contextVersion===1?reading.positions[i]:application(ctx,x));
 }
 w.ReadingContext={compose,explain,focus,family};
})(window);
