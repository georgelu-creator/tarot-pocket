const taskLabels=['看图找依据','逆位有什么变化','辨析另一处细节','换个逆位故事','情境里找依据','新故事一','新故事二','新故事三','画面与解释配对','结构分类','辨认位置','事实与推论多选'];
const archetypes=['带着未知出发','把意图化成行动','等待未显露的信息','照料正在生长的事物','建立秩序和边界','进入共同的传统','在重要关系中选择','协调力量驶向目标','温和地调节本能','独处中寻找方向','面对变化的周期','衡量根据与责任','暂停并转换视角','结束后腾出空间','调节比例与节奏','觉察欲望与束缚','原有结构突然动摇','风暴之后重获希望','穿过不明朗的感受','看见活力与坦诚','听见召唤并作回应','整合经历，完成一轮'];
// Ranks suggest questions. The pictured scene takes priority over a generic number.
const rankScenes={
 w:['新芽开启一次行动的念头','拿着地球仪衡量未来的去向','从岸边看已经出发的船','花门标记可庆祝的一段成果','不同方向的杖在场中碰撞','骑手在众人面前得到认可','站在高处抵住下方的挑战','飞杖朝同一方向迅速推进','受伤后仍留在防线上','负担累积，连视线也被挡住','举杖端详刚萌生的热情','马上动身追随一个目标','把自己的热情传给身边的人','决定行动的方向并带动众人'],
 c:['新的感受涌出杯沿','双方各自举杯作出回应','众人举杯分享收获','坐着的人暂时不接递来的杯','失落占据目光，仍有支持在身后','借着递花重温旧日的亲近','多种想象并列，尚待辨认','离开旧有满足去寻找新意义','坐在自己的收藏前感受满足','一道彩虹连起家人的喜悦','注意杯中意外出现的新感受','带着邀请向对方靠近','凝视有盖的杯，细察内心','身边有波动仍能稳住回应'],
 s:['抓住一个可以说清的判断','交叉的剑让两方暂时相持','分歧显出后果，心形被刺穿','暂时躺下，给思绪留出休息','赢下一场交锋却拉开了距离','借船离开旧处，带着困扰过渡','绕开正面交锋，留下未带走的剑','遮挡与捆缚限制了能看见的路','深夜忧虑反复，占住心神','旧局面抵达难以延续的尽头','持剑侧望，留心新消息','迅速冲向一个认定的目标','分清事实，给表达划出边界','按原则判断并为裁定负责'],
 p:['看见一个能落实的机会','在起伏中调配手头的资源','各用专长，对照图纸合作','抱紧已有资源，维持安全感','困难中经过可能求助的地方','权衡需要之后分配物资','停下手中的活，衡量投入和收成','反复做同一道工序，逐渐熟练','在积累的成果中享受自主','财富与经验在家庭中延续','从端详实物开始学习','按定下的步子把任务做完','照顾眼前的生活与具体需要','为资源的长期安排负责']
};
const grouping=id=>id[0]==='m'?archetypes[+id.slice(1)]:numbers[+id.slice(1)];
function structure(id){
 const rank=Number(id.slice(1)),c=deck[id];
 return id[0]==='m'?`大牌 ${c.number} · ${grouping(id)}。在从启程到整合的故事里，这是一个观察人生处境的角度。`:
 `${c.suit} · ${c.element}　${suits[id[0]]} ${rank===3&&id==='s03'?'三在这里呈现的是冲突的后果。':rank===11&&id==='s11'?'侍从代表初学与警觉，目光正转向外界。':grouping(id)} 具体看这张牌，${rankScenes[id[0]][rank-1]}。`;
}
function task(id,i){
 if(i>=12)return remedy(id,i);
 const side=[1,3].includes(i)?'r':'u',u=text(id,'u'),r=text(id,'r'),a=pins(id);
 const family='studio2/'+id+'/'+i;
 const rows=(prompt,skill,answers,opts={})=>({id,family,side,prompt,skill,answers,...opts});
 if(i<5){
  const q=[u.questions[0],r.questions[0],u.review,r.review,u.questions[1]][i];
  return rows(q.prompt,[2,4,2,4,5][i],q.options.map(o=>[o.text,o.id===q.correct,o.feedback]),{coached:q.coached,focus:q.anchor});
 }
 if(i<8){
  const q=window.FreshCases[id][i-5];
  return rows(q.scene,5,q.options.map((o,k)=>[o,k===q.correct,k===q.correct?q.why:k===q.extra?q.miss:q.other]),{coached:true,evidence:q.word,links:q.links,reference:q.ask});
 }
 if(i===8)return rows('依次看圆环标出的细节，选择相应的解释。',2,a.map(x=>[x[3],true,x[4]]),{match:a.map(x=>x[2]),coached:true,visual:true});
 if(i===9){
   const n=Number(id.slice(1)), major=id[0]==='m';
   const pool=major?archetypes:n>10?rankScenes[id[0]].slice(10):rankScenes[id[0]].slice(0,10);
   const index=pool.indexOf(major?grouping(id):rankScenes[id[0]][n-1]),len=pool.length;
   return rows(major?'课程用哪段经历概括这个原型？':n>10?'这位宫廷人物在课中示范哪种回应方式？':'同一花色中，这个数字与画面合起来更支持哪种经历？',3,
    [-1,0,1,2].map(o=>{const j=(index+o+len)%len;return [pool[j],!o,(major?deck['m'+String(j).padStart(2,'0')].name:n>10?numbers[j+11].slice(0,2):'数字 '+(j+1))+' · '+pool[j]]}));
 }
 if(i===10){
  const slots=['现状','阻碍','建议','逆位可能的变化'];
  return rows('将四句放到你认为合适的位置。阻碍和逆位可能重叠，完成后对照示范。',5,
   ['state','obstacle','advice','change'].map((k,j)=>[roleNotes[id][k],true,slots[j]+' · '+[refs[id].core,refs[id].misread,text(id,'u').teach[1],text(id,'r').teach[0]][j]]),
   {coached:true,explore:true,match:slots});
 }
 const visible=[a[0],a[2]];
 return rows('请核对牌图。选出两处与原画相符的细节。',2,visible.flatMap((x,j)=>[
  [x[2],true,x[4]],[altered[id][j],false,'回到图上核对「'+x[2]+'」。'+x[4]]
 ]),{multi:true});
}
function intro(){
 nameShown('c05');expose('c05','u',[1,2,5],'导学');save();
 draw(head('导学 · 可跳过','先看见，再解释')+art('c05')+
 note('低头的人朝着哪几只杯？站在画外的你，还能多看见什么？')+
 note('三只杯倒在地上，另两只还立着。这是眼睛能核对的。把它读成“失去之后仍有支持”，是基于图像的一种解释。')+
 '<p>22 张大牌谈重要经历。56 张小牌里，权杖与火看行动，圣杯与水看感受，宝剑与风看判断，星币与土看资源。先看物件，再看数量或人物。</p>'+
 go('learn','从'+label(next()||'c05')+'开始',next()||'c05')+btn('begin',run('I')?'查看入学诊断报告':'先做入学诊断 · 不计毕业','I')+link('home','自己选起点'));
}
function afterReview(){
 s.activity=null;if(!save())return;
 const count=Object.values(s.completed).filter(t=>stamp(t)===stamp(now())).length;
 if(due().length&&(s.queueDay!==stamp(now())||s.queueCount<3)||next()&&count<s.plan)return today();
 return dashboard();
}
function today(){
 if(s.book)return paper();
 if(s.activeTable!==undefined)return tableLesson(s.activeTable);
 if(s.activity)return activity();
 if(!s.intro&&!ids.some(met))return intro();
 const t=due()[0];
 if(t&&(s.queueDay!==stamp(now())||s.queueCount<3))return act('review',[t.id,t.side,t.skill].join('-'));
 const count=Object.values(s.completed).filter(t=>stamp(t)===stamp(now())).length;
 const desk=recommendedTable();
 if(desk>=0)return tableLesson(desk);
 if(!next()&&!due().length)return s.skipped?.length?dashboard():exams();
 if(!next()||count>=s.plan){
  const recentSkips=new Set(s.history.filter(e=>e.mode==='skip'&&now()-e.at<900000).map(e=>e.id));
  const pool=ids.filter(id=>met(id)&&!recentSkips.has(id)).sort((a,b)=>(s.lastSeen[a]||0)-(s.lastSeen[b]||0));
  if(pool.length)return act('flash',pool[0]+'-u');
  if(!next())return dashboard();
 }
 return learn(next()||ids[0]);
}
function learn(id){
 if(s.book)return paused();
 resumeCard(id);
 if(s.activity){save();return activity()}
 nameShown(id);s.intro=true;delete s.bypass;delete s.bypassAt;s.activity={kind:'lesson',id,page:0,pin:0};s.lastSeen[id]=now();save();activity();
}
function activity(){
 const a=s.activity;if(!a)return dashboard();
 if(a.drill)return trailPage(a);
 if(a.kind==='quiz'){
  const q=task(a.id,a.i);
  if((!q.keys||a.done)&&eligible(a.id,q.side,0,now())){nameShown(a.id);save()}
  if(a.done||a.hint){expose(a.id,q.side,[1,2,4,5,q.skill],'练习回看');save()}
  return question(a);
 }
 if(a.kind==='flash')return showFlash(a);
 if(a.kind==='coach'){expose(a.id,a.d,[0,1,2,4,5],'陪练');save();return showCoach(a)}
 const {id,page,pin}=a;
 // A lecture page saved before course unification keeps its original coordinates.
 // Rendering never writes a synthetic answer or starts a second lesson.
 if(page){
  const i=[-1,0,3,7][page];
  return trailPage({id,drill:{i,step:i,d:page===3?'r':'u',mode:'course',picks:[],order:[]}},false,true);
 }
 const c=pins(id)[pin];
 if(!reliable()||eligible(id,'u',0,now())){nameShown(id);save()}
 draw(lessonHead(id,-1,'找细节')+
  art(id,'u',false,pin)+
  grid(pins(id).map((x,i)=>btn('pin',i+1,i,'',`aria-label="细节 ${i+1}" aria-pressed="${i===pin}"`)).join(''))+
  '<div aria-live="polite"><h2>'+c[2]+'</h2><p>'+c[4]+'</p></div>'+
  go('forward','读核心词')+list('本主题的目标','<p>'+chapters[chapter(id)].aim+'</p>')+link('skip','已经学过，直接练习')+(!met(id)?link('laterCard','跳过这张，留到以后补'):'')+saveLink());
}
// Keep in-flight quizzes from older releases. Once answered they continue at
// their knowledge point in the shared sequence; no old chain can be started.
const continuation={picture:3,structure:5,story:7,reverse:9};
function lessonHead(id,step,title,hidden=false,mode='course',direction=''){
 const stage=step<0?'观察':step<3?'核心词':step<5?'结构':step<7?'正位':step<9?'逆位':'应用';
 const main=mode==='course'||mode==='repair';
 const chapterNo='主题 '+(chapter(id)+1)+' · ';
 const pos=main?stage+'　'+(step+2)+' / 12':'复习';
 const info=(hidden?(main?stage:'复习'):chapterNo+pos)+(['repair','again'].includes(mode)?' · 换题再练':'')+(direction&&(!main||direction!==stage)?' · '+direction:'');
 return head(info,(hidden?'':label(id)+' · ')+title.replace(/^(正位|逆位) · /,''))+(main?progress(step+2,12):'');
}
const saveLink=()=>link('home','保存进度，稍后继续');
function checkedNext(a){
 const next=a.flow?'继续 · '+trailSteps[continuation[a.flow]]:'回到单牌进度';
 if(!a.ok&&!a.retry&&!task(a.id,a.i).explore&&!task(a.id,a.i).links)
  return go('variant','换一道题，试试刚才的区别')+link('advance',next);
 return go('advance',next)+(!a.flow?link('variant','换一道练习'):'');
}
function quiz(id,i,flow='',retry=false){
 const q=task(id,i);if(!q.keys)nameShown(id);retry=retry||s.history.some(e=>e.family===q.family);
 s.activity={kind:'quiz',id,i,flow,retry,targets:q.visual?E.shuffle([0,1,2,3]):undefined,write:!!q.keys,cueOrder:E.shuffle([0,1,2]),order:E.shuffle(q.answers.map((_,n)=>n)),picks:[],hint:0};
 s.lastSeen[id]=now();save();activity();
}
function question(a){
 const q=task(a.id,a.i),{id,picks,done}=a,chosen=k=>picks.includes(k);

 const checkRoot=done&&!a.flow&&a.i===9?structurePanel(id):null;
 const choice=(k,j)=>btn('pick',`${q.match&&chosen(k)?(picks.indexOf(k)+1)+' ↔ ':chosen(k)?'✓ ':''}${q.answers[k][0]}`,j,'ca-choice',
 `aria-pressed="${chosen(k)}" ${done?'disabled':''}`);
 const targets=a.targets||[0,1,2,3],current=targets[Math.min(3,picks.length)];
 const paired=q.match?targets.map((_,i)=>picks[targets.indexOf(i)]):[];
 const covered=!!q.keys&&!done;
 const card=art(id,q.side,covered,q.visual&&!done?current:done&&Number.isInteger(q.focus)?q.focus:-1);
 const step=a.flow?continuation[a.flow]-1:0;
 let html=lessonHead(id,step,covered?'补出结构词':taskLabels[a.i]||E.names[q.skill],covered,
  a.flow?a.retry?'repair':'course':a.retry?'again':'review',sideName(q.side))+
  (q.visual&&!done?'':card)+orientation(q.side)+`<h2>${q.prompt}</h2>`+
  (q.links?'<small>任选一个角度，再看牌找依据。三种读法都可以讨论，本轮只比较图像和解释。</small>':'');
 if(a.hint&&!q.visual)html+=note(['','先找画面中的动作和方向。',pins(id)[q.focus??0][2],text(id,q.side).teach[0]][a.hint]);
 if(q.visual&&!done){
  html+='<div class="ca-compare">'+card+'<div>'+a.order.map(choice).join('')+'</div></div>'+
   '<small aria-live="polite">'+(picks.length===4?'四处均已配对，核对前还可以撤回。':'请看第 '+(picks.length+1)+' 处。'+(a.hint?'这里是「'+q.match[current]+'」。':'需要文字描述可点线索。'))+'</small>';
 }else if(q.match)html+=`<ol>${targets.map((k,i)=>`<li>${q.match[k]}　${picks[i]===undefined?'…':q.answers[picks[i]][0]}</li>`).join('')}</ol>`;
 if(q.keys&&a.write&&!done)return draw(html+'<label>先自己想<input maxlength="12" autocomplete="off"></label>'+go('structureTry','核对填空')+btn('structureChoices','换成点选')+link('later','跳过此题，留到下次')+saveLink());
 if(a.given!==undefined){
  return draw(html+note('你的回答 · '+esc(a.given)+'　'+(a.ok?'吻合':'参考 · '+q.keys[0]))+(a.ok?'':structureContrast(id,a.given))+'<p>'+structure(id)+'</p>'+checkedNext(a)+saveLink());
 }
 if(!q.visual||done)html+=a.order.map(choice).join('');

 if(q.evidence!==undefined&&picks.length){
  const cues=window.StudioPlay({}).cues[id];
  html+='<h2>哪处细节支持你的判断？</h2>'+a.cueOrder.map((k,j)=>btn('cue',(a.spot===k?'✓ ':'')+cues[k],j,'ca-choice',`aria-pressed="${a.spot===k}" ${done?'disabled':''}`)).join('');
 }
 if(!done){
  html+=`<small role="status">已选 ${picks.length+(a.spot!==undefined?1:0)} ${q.evidence!==undefined?' / 2，请选一个解释和一处依据。':q.match?' / 4，按顺序配对，点已选项可撤销。':q.multi?'项，可多选':'项'}</small>`+
   btn('check','核对答案','','campus-go',(!picks.length||q.match&&picks.length!==4||q.evidence!==undefined&&a.spot===undefined)?'disabled':'')+
   (a.hint<(q.visual?1:3)?link('hint','给我一点线索'):'')+link('later','跳过此题，留到下次')+saveLink();
 }else{
  if(q.links){
   const cues=window.StudioPlay({}).cues[id], k=picks[0],at=q.links[k],other=q.links.indexOf(a.spot);
   const fit=at===a.spot;
   const explain=j=>`<p><b>${q.answers[j][0]}</b><br>${cues[q.links[j]]} · ${q.answers[j][2]}</p>`;
   html+='<section class="ca-tint" role="status"><h2>'+(fit?'这一组可以连起来':'试着分开这两条线索')+'</h2>'+
    '<p>你选了「'+q.answers[k][0]+'」和「'+cues[a.spot]+'」。'+(fit?'看图对照这条读法。':'你指的细节更适合讨论「'+q.answers[other][0]+'」。你的读法可以从「'+cues[at]+'」谈起。')+'</p>'+
    [k,...a.order.filter(j=>j!==k)].map(explain).join('')+
    '<h2>换个焦点再想一想</h2>'+q.reference+'<p>课中示范 · '+q.answers[q.links.indexOf(q.evidence)][0]+'</p>'+
    '<small>这是象征联想，不预测结果。三种联系只作对照，不计独立作答。</small></section>'+
    checkedNext(a)+saveLink();
   draw(html,{focus:'[role=status]'});return;
  }
  const wrong=q.match?q.answers.map((_,i)=>i).filter(i=>paired[i]!==i):q.answers.map((_,i)=>i).filter(i=>q.answers[i][1]!==chosen(i));
  html+=`<section class="ca-tint" role="status"><h2>${q.explore?'一种排法与理由':a.ok?'依据吻合':'再看这处区别'}</h2>`+
    (q.match?q.match.map((v,j)=>`<p>${paired[j]===j?'✓':q.explore?'你给这里选了「'+q.answers[paired[j]][0]+'」。另一种读法 · ':id==='m13'&&a.ok&&j>1&&paired[j]>1?'也可以谈新阶段。按画面动作再细分 · ':'错配 · '+q.answers[paired[j]][0]+' 应连到 '+q.match[paired[j]]+'。'}${v} → ${q.answers[j][0]}。${q.answers[j][2]}</p>`).join(''):
    q.answers.map(([v,right,why],i)=>!right&&!chosen(i)?'':`<p><b>${wrong.includes(i)?right?'漏选':'多选或错选':'符合'} · ${v}</b><br>${why}</p>`).join(''))+
    '<small>本轮用于练习，不计闭卷。</small></section>'+(checkRoot?.html||'')+checkedNext(a)+saveLink();
 }
 draw(html,{keep:!!a.keep,focus:done?'[role=status]':''});delete a.keep;
 if(checkRoot&&!blocked)checkRoot.mount(root.firstElementChild);
}
function advance(a){
 if(a.flow)return startTrail(a.id,continuation[a.flow]);
 s.activity=null;save();detail(a.id);
}
function milestone(k,txt){
 return run(k)?btn('report',txt+' · 查看报告',k):allowed(k)?btn('begin',txt,k):link('exams',txt+' · 查看开放时间');
}
function finish(id){
 s.activity=null;if(s.bypass!==id){s.completed[id]||=now();s.pathAfter=id}delete s.bypass;delete s.bypassAt;
 for(const d of ['u','r'])if(!s.touches[id+d+'1'])s.touches[id+d+'1']={id,side:d,skill:1,due:now()+E.day,step:0,misses:0};
 save();
 const nx=next(),t=chapter(id),desk=recommendedTable(),weak=Object.values(s.mistakes).filter(x=>x.id===id);
 draw(head((met(id)?'初识':'未完成')+' · '+ids.filter(met).length+' / 78',label(id)+' · 本课结束')+progress(ids.filter(met).length,78)+
  note(!met(id)?'跳过了教学，练习已记录。可回看本课补完初识。':weak.length?'建议再练 '+[...new Set(weak.map(x=>sideName(x.side)+E.names[x.skill]))].join('、')+'。已经记下，可以先往前走。':'明天再独立回想一次。学完本课只记初识。')+
  (desk>=0?tableLink(desk,true):'')+
  (nx?(desk>=0?btn:go)('learn',(nx===id?'补完本课 · ':'下一张 · ')+label(nx),nx):s.skipped?.length?btn('home','回补跳过的牌'):go('exams','开始独立考试'))+
  (chapters[t].ids.every(met)?milestone('T'+t,'主题小考'):'')+
  stageEnds.map((n,i)=>t===n-1&&chapters.slice(0,n).every(c=>c.ids.every(met))?milestone('S'+(i+1),'第 '+(i+1)+' 阶段考'):'').join('')+
  btn('flash','不看词，试试回想',id+'-u')+link('detail','查看本牌与补练',id)+practiceLinks(t,window.CoursePractice[desk]?.topic===t));
}
function review(id,d,skill){
 if(s.queueDay!==stamp(now()))s.queueCount=0;s.queueDay=stamp(now());s.queueCount=(s.queueCount||0)+1;
 if(skill<2)return flash(id,d,skill);
 if(trailReview(id,d,skill))return;
 const group=reviewPlan(id,d,skill);
 const seen=i=>s.history.some(e=>e.family===task(id,i).family);
 quiz(id,group.find(i=>!seen(i))??group.find(i=>task(id,i).family!==s.touches[id+d+skill]?.family)??group[0],'',false);
}
function fields(d,named=false){
 return ['牌名',d==='r'?'逆位变化一':'核心词一',d==='r'?'逆位变化二':'核心词二'].slice(named?1:0).map((v,i)=>`<label>${v}<input name="term${i}" maxlength="28" autocomplete="off" autocorrect="off" spellcheck="false"></label>`).join('');
}
const values=()=>Array.from(root.querySelectorAll('input,textarea'),n=>n.value.trim());
function flash(id,d,skill=1){s.activity={kind:'flash',id,d,skill,cue:alternative(id,d,skill)};save();activity()}
function showFlash(a){
 const {id,d}=a;
 if(a.reveal){nameShown(id);expose(id,d,[1,2,4],'翻面核对');save()}
 const named=a.cue.kind==='name';
 if(named&&eligible(id,d,0,now())){nameShown(id);save()}
 const clue=a.reveal||a.cue.kind==='picture'?art(id,d,!a.reveal):a.cue.kind==='detail'?note(pins(id)[0][2]+' · '+pins(id)[2][2]):note(label(id)+'　不看图，说出两个词');
 draw(lessonHead(id,0,a.reveal?'回想核对':named?'看到牌名，想出两个词':'先在心里想出牌名和两个词',!a.reveal,'review',sideName(d))+clue+
 (a.reveal?note(facts(id,d))+'<p>'+(d==='r'?fieldnotes[id].turn:fieldnotes[id].why)+'</p>'+
  list('看例子和读法','<p>'+(d==='r'?fieldnotes[id].reverse:fieldnotes[id].example)+'</p><p>'+text(id,d).teach[0]+'</p>')+
  (a.grade?feedback(a.grade,a.terms,id,d,named)+note(unresolved(a.grade,a.terms)?'原答已保留，缺项或用词待核对。不算记错，也不增加独立核心词成绩。':s.history.findLast(e=>e.id===id&&e.family===a.cue.family&&e.mode==='recall')?.valid?'已记录独立作答。':'看过本题、牌名或提示时只记练习。未填的项目留待下次。')+go('flashEnd','记录本次回想','done'):
   '<p>只调整复习时间</p>'+grid(btn('flashEnd','还想再练','miss')+btn('flashEnd','想起来了','self')))+btn('flashTrail',a.grade?'再用这张牌读一个情境':'保留未测，换个情境练这张牌'):
  a.write?fields(d,named)+'<small role="alert" hidden>还没有填写内容，可以改为翻面自评。</small>'+go('recall',named?'核对两个词':'独立核对')+link('flip','改为翻面自评'):
   go('flip','翻面核对')+btn('write',named?'写出两个词':'写出三个答案')+link('later','稍后再想')));
}
function feedback(g,v,id,d,named=false){
 const missing=term=>{
  const value=E.form(term);
  if(!value)return '未答';
  if(bank[id][d==='u'?'r':'u'].flat().some(x=>E.form(x)===value))
   return '对应本课另一方向。再看'+sideName(d)+'时，图中的动作发生了什么变化？';
  if(vocabulary.has(value))return '这是课程中的词，本题需要关联'+label(id)+'的'+sideName(d)+'线索。';
  return '未能核实，待复核';
 };
 return `<p>${named?'已给牌名，只核对词义':esc(v[0]||'空白')+' · '+(g.named?'牌名吻合':'应为 '+label(id))}。${g.count}/2 个概念</p>`+
 g.hit.map((i,j)=>`<p>${esc(v[j+1]||'空白')} → ${i<0?missing(v[j+1]):j&&i===g.hit[0]?'同义重复':bank[id][d][i][0]}</p>`).join('');
}
function showCoach(a){
 const {id,d,step}=a, lines=['请你先讲讲，这张牌会让你注意到故事里的什么？','你为什么这样理解？能指出一处画面细节吗？','如果换到建议位，有哪个小行动可以验证？'];
 draw(head('离线脚本陪练 · 不计分',label(id)+' · '+sideName(d))+art(id,d)+note(d==='r'?fieldnotes[id].r[0]:fieldnotes[id].u[0])+
 (step<3?`<h2>${lines[step]}</h2>`+go('coachNext',step===2?'对照课程':'我想好了')+link('coachEnd','直接看示范'):
 `<p>${fieldnotes[id][d][1][0]}。${fieldnotes[id][d][1][1]}</p><p>${fieldnotes[id].trap}</p><p>${roleNotes[id].advice}</p>`+btn('flash','换成无提示回想',id+'-'+d)+link('detail','结束陪练',id)));
}
