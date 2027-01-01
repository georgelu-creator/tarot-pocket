// Separate, finite papers. Every displayed reserved item is bound to its original attempt.
const casesD=[
 ['校刊约好下周出刊。两位编辑各改了一版，印厂只收一份，谁都还没看对方版本。','s02','w05','p03'],
 ['少年宫合唱团刚换排练厅，有老成员失落，新成员又怕跟不上。下次排练只有四十分钟。','c05','s08','m14'],
 ['社区花圃多年靠一位志愿者照管。他要搬家了，三位邻居愿意帮忙，却还没有排值班表。','w10','p04','p06']
];
const rubricLabels=['核心义与方向','可见画面依据','情境与位置','三牌之间的逻辑','边界与可选行动'];
const fixedC=[
 ['w01','图中手握的东西刚冒新芽。若把它读成尝试的冲动，对应哪个元素？','火','木杖上的新芽可联想到起意、行动。'],
 ['w08','八件物体同时穿过晴空。课程用哪种元素连接它们的速度和行动性？','火','飞行的物件是权杖，天空在这里是背景。'],
 ['c02','两个人把器皿举向对方，课中用哪一元素谈感受的交流？','水','两只杯相对，关系中有递出也有接收。'],
 ['c08','人物离开排好的器物，去寻找不同的满足。这组器物归入哪个元素？','水','离开山路前，身后留下的是杯。'],
 ['s03','心形上穿过的三件物品，按花色归入哪种元素？','风','雨是背景，剑可以象征刺痛人的信息。'],
 ['s06','船身插着六件直立的物品。以它们来辨认花色，关联哪种元素？','风','渡水并不改变船上宝剑的归属。'],
 ['p07','人物倚在工具上看眼前的收成，枝叶间的标记属于哪个元素？','土','星币把等待与实在的投入连接起来。'],
 ['p02','人物手里来回调度的资源属于哪个元素？','土','海浪有起伏，两枚星币仍是调配的对象。'],
 ['m01','一手举起，一手向下，桌面工具齐全。这个原型更强调什么？','把意图付诸行动','上下相接，工具已经摆在面前。','暂停争取新视角','权衡两方责任'],
 ['m08','面对动物，人的手仍然轻柔。这种应对的关键是什么？','缓和本能的力量','手与狮口接触，没有举起武器。','用制度建立秩序','退出现场寻找方向'],
 ['m12','单脚悬住，头边却有光。这个阶段给观察者怎样的机会？','倒转习惯的视角','停下来换个角度，暂时无法赶路。','公开衡量得失','把两种资源混合'],
 ['m21','花环围成一圈，四角都有身影。这更接近哪一段故事？','将一轮经历整合起来','环形边界与四角形成呼应。','从零轻装探索','听见召唤作出答复'],
 ['p08','只数星币，柱旁、手边和地面合起来有几枚？','八','柱旁六枚，加手边和地上各一枚。','六','七','九'],
 ['c05','如果把倒下的与仍直立的一起算，共几只杯？','五','三只倒下，两只直立。只数倒下的会漏掉仍有的部分。','三','四','六'],
 ['s11','人物站着举剑，衣发被风吹动。按宫廷序列属于哪一阶？','侍从','没有坐骑或王座，持剑者警觉地观察。'],
 ['p12','人物坐在停住的马上，手托实物。按宫廷序列属于哪一阶？','骑士','马暂时不动，骑乘姿态仍是身份线索。'],
 ['w10','他把两项值班交出去，自己保留最后的核对。怎样读逆位的变化？','松开独自承担的部分','成捆的杖仍要送达，交接改变了谁在扛。','增加手上的职责','把目标改到另一处'],
 ['c04','之前推掉了三次邀请，今天她主动问第四次的地点。逆位可以怎样读？','开始回应递来的机会','伸来的杯开始得到注意，尚未决定是否参加。','需要继续独处','对选项更难取舍'],
 ['s02','两边的提议都收到了，他坚持不拆信，连截止时间也不愿看。逆位偏向什么？','回避让僵局加深','交叉的剑像挡板，拒绝读信又多一层阻隔。','信息增多后动摇','表达立场后松动'],
 ['p04','他从自己的预算里拨出一部分借用设备，仍留了应急金。逆位怎么解释？','稍微放松资源控制','不再把所有资源抱在胸前，仍有保留。','失去对支出的跟踪','把剩余资源全锁住'],
 ['w03','第一批样品已经从港口寄出。主理人每天核对抵达的城市，还没收到回单。哪个画面支持等待外部回应？','远望水面的船只','船已离岸，回音如何仍要等。','脚下的岩坡','握着木杖的手'],
 ['c06','成人后重逢，朋友送来儿时院里常种的花。哪处画面把旧记忆与此刻的交换连起来？','递给另一人的花杯','递出的花把往昔的感受带到眼前。','远处走开的人','围住院落的屋墙'],
 ['s10','工作室已退租，钥匙交还。有人想在别处重开，还没找到场地。哪处图像适合谈仍未落实的转机？','远处天际的亮色','远处透亮，近处的结束仍不能抹掉。','背上密集的剑','倒在地上的人'],
 ['p05','两个人一起赶夜路，活动室亮着灯，却不知道能不能进去。哪处图像支持附近可能有资源？','透出亮光的窗户','光提示可以询问，不能证明一定开放。','两个人的衣着','夜里落下的雪']
];
function cQuestion(i){
 const [id,prompt,key,why,...wrong]=fixedC[i];
 const opts=i<8?['火','水','风','土']:[14,15].includes(i)?['侍从','骑士','王后','国王']:[key,...wrong];
 return {id,prompt,skill:i<16?3:i<20?4:5,side:i>=16&&i<20?'r':'u',answers:opts.map(v=>[v,v===key,why])};
}
const titles={I:'入学诊断',A:'A · 正位闭卷',B:'B · 逆位闭卷',C:'C · 结构与迁移',D:'D · 独立解阵'};
const title=k=>titles[k]||({T:'主题小考 ',S:'阶段考 ',M:'换题补考 ',W:'第 7 天 ',L:'第 30 天 '}[k[0]]+(k[0]==='T'?+k.slice(1)+1:k.slice(1)));
const run=k=>s.runs.find(r=>r.k===k);
const reserveIndex=k=>({A:0,B:4,MA:1,MB:5,WA:2,WB:6,LA:3,LB:7})[k];
const baseline=k=>run(k)?.valid?run(k):run('M'+k)?.valid?run('M'+k):null;
// Two unreliable attempts cannot be a baseline. Start a fresh waiting period
// when the clock is healthy. Delayed results stand alone, without retention claims.
function startDate(k){
 const base=baseline(k);
 if(base)return base.at;
 const makeup=run('M'+k);
 if(!makeup||!reliable())return 0;
 if(!makeup.recoveredAt){makeup.recoveredAt=now();save()}
 return makeup.recoveredAt;
}
const canCount=(row,pin)=>row[0]===pin||(row[3]?.status==='both'&&row[3].alt===pin);
// An untouched reserved case must stay untouched during the exclusion window.
// Check the actual makeup roster, without shuffling or spending a family.
function waitUntil(k){
 const n=reserveIndex(k);
 if(n===undefined)return 0;
 const roster=k[0]==='M'?(run(k[1])?.results||[]).filter(x=>!run(k[1]).valid||x.points!==3||!x.proof).map(x=>x.id):ids;
 let until=0;
 for(const id of roster)for(const skill of [0,1,2,4,5]){
  const h=s.help?.[id+(n>=4?'r':'u')+skill];
  if(h)until=Math.max(until,h.pending?now()+E.day:h.when+E.day);
 }
 return until;
}
function allowed(k){
 if(waitUntil(k)>now())return false;
 if(run(k)||s.book)return false;
 if(k==='I')return true;
 if(k[0]==='T')return chapters[+k.slice(1)].ids.every(met);
 if(k[0]==='S')return chapters.slice(0,stageEnds[k[1]-1]).every(t=>t.ids.every(met));
 if(k.length===2){
  const old=run(k[1]);if(!old)return false;
  if(k[0]==='M')return reliable()&&(!old.valid||old.results.some(r=>r.points!==3||!r.proof));
  const start=startDate(k[1]);
  return !!start&&reliable()&&now()-start>=(k[0]==='W'?7:30)*E.day;
 }
 return reliable()&&['A','B','C','D'].includes(k)&&ids.every(met);
}
const reusedPortrait=(id,d)=>s.history.some(e=>e.id===id&&e.side===d&&e.skill===1&&e.family==='portrait/'+id+'/'+d&&(e.mode==='recall'||e.mode==='test'||e.valid));
function exams(){
 if(s.book)return paused();
 const exam=k=>{
  if(run(k))return btn('report',title(k)+'　查看报告',k);
  const ready=allowed(k),until=waitUntil(k);
  const repeated=['A','B'].includes(k)?ids.filter(id=>reusedPortrait(id,k==='A'?'u':'r')).length:0;
  const showWait=until>now()&&ids.every(met)&&(k.length===1||run(k[1])&&(k[0]==='M'?run(k[1]).results.some(x=>x.points!==3||!x.proof):startDate(k[1])&&now()>=startDate(k[1])+(k[0]==='W'?7:30)*E.day));
  return (repeated?note(title(k)+'中有 '+repeated+' 张在翻卡或旧试卷中已做过同题。原答和图像辨认会保留，重复部分只计练习，可在换题补考中独立作答。'):'')+btn('begin',title(k)+(ready?'':showWait?' · 提示冷却中':' · 待开放'),k,'',ready?'':'disabled')+
   (showWait?note('刚看过相关内容。最早 '+new Date(until).toLocaleString('zh-CN')+' 可以独立作答。保留题还未使用。'):'');
 };
 draw(head('独立考试','从诊断到闭卷')+
 '<p>不确定从哪学？先用 6 张牌找起点。已经学过的内容可以直接测。</p>'+
 exam('I')+note('可暂停。查阅牌库、牌阵说明、速查表或解读后，本卷后续作答只计练习。')+
 list('答题和计分说明','<p>可分次作答，交整卷前不揭答案。暂停后可退出考试页，保留题一经展示就不再用于新卷。打字只用于客观回忆和开放作答，跳过保留未测。</p>')+
 list('主题小考 · 完成本主题后开放',chapters.map((_,i)=>exam('T'+i)).join(''))+
 '<h2>阶段考</h2><p>累计 13、41、57、78 张。逐张回忆，另有结构与情境练习。</p>'+grid(stageEnds.map((_,i)=>exam('S'+(i+1))).join(''))+
 '<h2>期末</h2><p>完成 78 张初识后开放。A、B 各三场，每场 26 张。</p>'+list('补考与延迟卷怎么算','<p>首考、补考与延迟卷分开记录。看过答案或提示后，相关保留卷会等满 24 小时再开放。看过报告也会重新计时。只做辨认仍会使用这份试卷，回忆单列为未测。</p>')+link('home','回课程练习')+link('exams','刷新开放时间')+
 ['A','B','C','D'].map(exam).join('')+
 ['A','B'].map(k=>`<h2>${k} 卷后续</h2><p>${startDate(k)?(baseline(k)?'':'前两次时间异常，从恢复时重新等待。')+'7 日 '+stamp(startDate(k)+7*E.day)+' · 30 日 '+stamp(startDate(k)+30*E.day):'交卷后按真实时间开放。'}</p>`+['M','W','L'].map(n=>exam(n+k)).join('')).join(''),{current:'exams'});
}
// New, stage-specific situations. A choice checks application with support,
// never independent recall. The story is not used in teaching or final papers.
const stageScenes=[
 ['p08','配钥匙的学徒每次锉完就把试样熔掉。老师问他上周和这周的齿口差多少，他答不上来。要解释这次缺了哪种参照，该看哪里？',[0,1,3],'排在一起的作品能留下前后差别。手上有工具，地点也不重要，缺的是往回比的实物。'],
 ['c05','失去搭档后，她几次收到邻队的邀请，一直没去。今天她第一次参加了对方的训练。哪处最适合说明她把邀请变成了实际联系？',[1,3,2],'余下的杯像仍在的邀请，泼出的液体像失去的默契。从此岸走往彼岸这一步，要看连接两边的桥。'],
 ['s08','她以为证件过期就得缺席。规定没变，她查到还能用访客身份参加。哪处细节最适合说清规定仍有效，她却已有可行办法？',[2,0,1],'布带和眼罩还在，脚却一直能迈步。访客途径本来就有，改变的是她对余地的认识。'],
 ['p04','原来每天要等老板到场才能开门。他给值班员配了备用钥匙，小店现在可以准点营业。用哪处细节说明他对资源的态度有了改变？',[1,0,3],'环抱的手可以松开。头顶的标记和身后的城市不如怀中被抓紧的物件贴合交出控制这件事。'],
 ['w11','试演那天，实习生把演出想象得很远，却没留意节目单上刚添的一行新曲目。要谈起头的小变化被忽视，哪处最贴切？',[0,1,3],'刚冒出的嫩叶像才出现的可能。仰头或望向远方可以谈期待，焦点却是尚小的新东西。'],
 ['s13','复核会上她仍然按相同标准打分，却打断了每个申请补充说明的人。要谈收回了倾听的邀请，该看哪里？',[0,1,2],'竖剑仍可代表一致的尺度，侧脸说明朝向。原本向人摊开的手若收回，最像不再给对方开口的机会。'],
 ['m14','两家店原先每周交换样品并修改配方。如今各自在试，配方越改越不像。哪处能代表这次合作中少掉的那一环？',[0,1,2],'杯间的水把两端连起来，像交换试样建立的联系。静止的画面看不出水是否往返。脚下谈立足处，远路谈共同方向。'],
 ['m21','展览已经撤场，四地作者都交回作品，清册只差最后一位签收人盖章。复盘时想提醒大家距离正式收尾还差一道手续，用哪处图像最贴切？',[0,2,3],'四角可以联系到场的各方，舞姿像完成时的感受。末尾还差一步才能接回开头，取意于外围的环。']
];
// A reverse reading depends on what changed. Keep two scenes per paper
// unseen in the lessons. Index refers to the original, upright picture.
// An image choice measures discrimination only, never unaided recall.
const reversalScenes=[
 [
  ['w02',0,'想开一家流动书店。他把未来五年的分店都规划好了，连首站所在镇的路宽都没量过。要表达把很大的计划缩成眼前容易摆弄的模型，看哪一处？','掌心容得下整个世界，实际的街道却还没走过。远处的水面提示可扩展的空间，重点在于想象和实地尺度的落差。'],
  ['c01',1,'读到老友来信时，她一口气录了九条语音，回听却找不到自己最想说的那句。要比喻感受一下涌得太多，哪一处更贴切？','越过杯沿的水强调容量。摊开的手可谈接纳，池上的花叶可谈滋养，都没有表现眼下的满溢。'],
  ['m00',2,'第一次跟队远足。队友连喊两遍要改道，他仍照着昨天的计划走。只谈身旁已经发出却被忽略的提醒，图里什么最像那位队友？','小狗就在脚边，动作像在引起注意。岩层对应前路的风险，仰脸可谈本人没有留神，题目问的是同行者。'],
  ['w03',3,'木工作坊样品寄出很久，外地的回执迟迟没到。要比喻已经离开自己这一端、仍在途中等消息的东西，你选哪处？','帆船已在远处，可比作寄出的样品。岸上张望的人更像等待回执的店主，不能单凭等待断言生意失败。']
 ],
 [
  ['w09',0,'新负责人刚问了一句进度，他就以为要被追责。上次挨批的事还让他紧张。要说明过去留下的伤处，哪处最合适？','包扎痕迹提示已有受伤的经历。握紧木杖和分开双脚是现在的防备，不能证明对方已经要发难。'],
  ['s02',1,'会前双方都不肯谈条件。散会前有人提出先交换一条底线。想象原本挡在身前的防备正松开，该改变哪一处姿势？','双臂交叉像挡住进一步接触。揭开眼罩更像得到新信息，这里改变的是愿不愿意先接触。'],
  ['s06',2,'她换了合租房，和新室友仍因旧的轮值办法起争执。要指出搬家时一并带过去的老问题，哪处最贴切？','立在船内的剑跟着人过河，可以比喻沿用的办法。长篙在推动过渡，树丛更像新的落脚处。'],
  ['p07',3,'试种一季只卖出一小筐，他便认定整片果园不行。用哪一处单独分出的成果，提醒他别用这次样本代替整片收成？','脚边孤立的一枚适合比喻被单拎出来看的收获。枝叶上还有多枚，提醒人把观察范围拉回整体。']
 ],
 [
  ['c11',0,'朋友随口提到一起开店，他已在脑中办完开业庆典。要把故事退回最初那个出乎意料、只露了一点头的念头，哪处最贴切？','突然冒出来的小鱼可以代表意外的想法。歪头注视是人对想法的反应，还看不出任何承诺。'],
  ['w13',1,'她一直是排练的发起人。这回所有人的创意都要改成她的版本。只看那股还在生长、却被她紧握在手里的行动力，选哪一处？','发芽的杖被握在手里，可借来谈如何使用主动权。花朵偏向表达热情，扶手的狮子更像地位的标记。'],
  ['p12',2,'送件员把包装检查了五遍，路线早就选好，车却一直没离开原处。哪一处最能把稳当的脚步和迟迟没有迈步放在一起看？','马蹄仍然着地，稳定和停在原地可以由同一个细节引出。掌中星币像要交付的东西，田垄谈重复工作。'],
  ['c13',3,'朋友一焦虑，她也马上慌起来，事后才发现两个人的难题搅到了一起。若用外面的情绪碰上自己的界线来比喻，应看哪处交界？','水贴着岸石，适合追问哪些感受来自外界。杯盖更像保护内容，注视杯子也可能只是专心体察。']
 ],
 [
  ['m16',0,'他心里猛地意识到整个方案站不住，却还装作一切照旧。只谈突然击中他的那个瞬间，先不推断后果，哪处最贴切？','闪电可比喻突发的领悟。飞走的王冠或坠落的人更像后果，不说明外界已经发生什么。'],
  ['m08',1,'她说自己从不生气，但每次发言都要咬紧牙关。想把温柔安抚变成强行压住的区别演给人看，改变哪一处接触的力度最清楚？','徒手触及狮口，手势可以安抚，也可能用力压住。狮子的体格说明力量的存在，区别在于如何对待它。'],
  ['m02',2,'他只听到讨论的一小段，就替大家猜完了决定。如果把发言比作尚未读完整的文字，哪处能提醒他还有一截没读到？','衣袍盖住卷轴一部分，恰好对应话没听全。帷幕也有遮挡感，但没有给出已经读到一部分文字的对照。'],
  ['m12',3,'停下来复盘了三周，他还是只肯重复原先的理由。要指出这次等待还缺少理解上的亮点，该看头部附近的什么？','头旁的光用来联想新理解。被系住的脚踝对应停下来的处境，光靠延长暂停时间未必出现新视角。']
 ]
];
const reversalItem=id=>reversalScenes.flat().find(row=>row[0]===id);

function makeItems(k){
 // Persist the focus, not an answer derived again on resume. Old
 // papers have n=-1 and keep the original marking for their whole life.
 const item=(id,d='u',kind='recall',n=-1)=>({id,d,kind,
  n:kind==='topic'?E.shuffle([0,1,2,3])[0]:n});
 if(k==='D')return casesD.map((x,j)=>item(x[1],'u','open',j));
 if(k==='C')return E.shuffle(fixedC.map((x,j)=>item(x[0],cQuestion(j).side,'fixed',j)));
 if(k==='I')return E.shuffle(['c05','p08','w08','s03','m00','c02'].map((id,j)=>item(id,j%2?'r':'u')));
 if(k[0]==='T'){
  const group=chapters[+k.slice(1)].ids;
  const old=E.shuffle(chapters.slice(0,+k.slice(1)).flatMap(t=>t.ids).filter(met)).slice(0,Math.min(2,12-2*group.length));
  return [...E.shuffle(group.concat(old)).map(id=>item(id)),...E.shuffle(group).map(id=>item(id,'u','topic'))];
 }
 if(k[0]==='S'){
  const group=chapters.slice(0,stageEnds[k[1]-1]).flatMap(t=>t.ids);
  const scenes=stageScenes.slice((k[1]-1)*2,k[1]*2);
  const turns=E.shuffle(reversalScenes[k[1]-1]).slice(0,2);
  const held=new Set([...scenes,...turns].map(row=>row[0]));
  const structures=E.shuffle(group.filter(id=>!held.has(id))).slice(0,2);
  return [...E.shuffle(group).map(id=>item(id)),
   ...structures.flatMap((id,j)=>[item(id,'u','structure'),item(turns[j][0],'r','direction',turns[j][1])]),
   ...scenes.map(([id],i)=>item(id,'r','situation',19+i))];
 }
 const n=reserveIndex(k);
 return E.shuffle(k[0]==='M'?run(k[1]).results.filter(r=>!run(k[1]).valid||r.points!==3||!r.proof).map(r=>r.id):ids)
   .map(id=>item(id,n>=4?'r':'u','reserved',n));
}
function extraQuestion(it){
 if(it.kind==='situation'){
  const [id,prompt,keys,why]=stageScenes.find(row=>row[0]===it.id);
  return {prompt,skill:5,spots:keys,answers:keys.map((j,i)=>[pins(id)[j][2],!i,pins(id)[j][4]+' '+why])};
 }
 if(it.kind==='fixed')return cQuestion(it.n);
 if(it.kind==='structure'){
  const id=it.id,c=deck[id],major=id[0]==='m';
  const opts=major?['启程与尝试 0–VII','调整与考验 VIII–XIV','转化与整合 XV–XXI']:['火','风','水','土'];
  const key=major?opts[+id.slice(1)<8?0:+id.slice(1)<15?1:2]:c.element;
  return {prompt:major?'这张大牌位于故事的哪一段？':'按课里的花色，对应什么元素？',skill:3,answers:opts.map(x=>[x,x===key,structure(id)])};
 }
 if(it.kind==='direction'&&it.n>=0){
  const [id,n,prompt,why]=reversalItem(it.id);
  if(n!==it.n)throw Error('本题与保存的图像依据不一致');
  return {prompt,skill:4,spots:[0,1,2,3],answers:pins(id).map((x,i)=>[x[2],i===n,x[4]+' '+why])};
 }
 if(it.kind==='topic'||it.kind==='direction'){
  const a=pins(it.id),n=it.n>=0?it.n:it.kind==='topic'?1:3;
  return {prompt:it.kind==='topic'?'哪处画面最能支持「'+a[n][3]+'」？':'逆位时，要观察「'+a[n][3]+'」是否受阻，应先找哪处画面？',skill:it.kind==='topic'?2:4,spots:[0,1,2,3],answers:a.map((x,i)=>[x[2],i===n,x[4]])};
 }
}
function begin(k){
 if(!s.book&&run(k))return report(k);
 if(!allowed(k))return exams();
 const items=makeItems(k);
 for(const it of items){
  const q=extraQuestion(it);
  it.order=E.shuffle(Array.from({length:q?q.answers.length:4},(_,j)=>j));
  if(it.kind==='reserved')it.meanings=E.shuffle([0,1,2,3]);
  if(it.kind==='recall'){
   const near=ids.filter(x=>x!==it.id&&x[0]===it.id[0]);
   it.names=E.shuffle([it.id,...E.shuffle(near).slice(0,3)]);
  }
  it.family=it.kind==='reserved'?'reserve2/'+it.id+'/'+it.n:'paper2/'+k+'/'+it.id+'/'+it.kind;
 }
 if(items.some(it=>s.spent.includes(it.family)))return lock('已有作答题目，不能重复组卷');
 s.book={k,items,pos:0,started:now(),valid:reliable(),legacy:legacyMark(),answers:[]};save();paper();
}
function paused(){
 const b=s.book;
 draw(head('已保存 · '+title(b.k),'暂停答卷')+note('已完成 '+b.pos+' / '+b.items.length+'。交整卷后才能对照原课。')+
  (b.pos<b.items.length?note(b.outside?'已查阅参考内容。后续作答只计练习。':'回首页不会影响成绩。查阅牌库、速查表或解读后，后续作答只计练习。'):'')+
  go('resume','继续答卷')+link('leave','退出学牌'),{menu:false});
}
// Provide visible facts only. Never preview a life event or an interpretation
// before recall. Paired details are disjoint from the regular flash prompt 0/2.
// Neutral descriptions: remove the rank and the printed number, retain
// posture, setting and relationships that distinguish neighbouring cards.
const observed={
 w02:{1:'一手握杖，另一手托着小小的球体'},w03:{1:'背对观者，披着红色斗篷眺望船只'},
 w05:{0:'各色衣服的人把木杖举向交叉处'},w08:{1:'平行飞过空中的杖端生有小叶芽'},
 w09:{1:'额头包着布带的人双手握杖'},w11:{0:'站在沙地上举着冒芽的长杖',1:'双脚踩地，仰头看向长杖上端'},
 w13:{1:'身前一边是长杖，一边是向日葵'},w14:{2:'靠背上有狮子，座前地上有小蜥蜴'},
 c03:{1:'左边举杯的人转头望向围成一圈的同伴'},c08:{0:'月牙轮廓叠在圆月上'},
 c11:{1:'戴着软帽的人歪头望着杯口探出的鱼'},c13:{1:'坐在岸边的人低头端详有盖的杯子'},
 c14:{1:'一手托着杯子，另一手直立握着短杖',3:'石座底板外露出起伏的水面'},
 s01:{1:'云中伸出的手举着笔直长剑'},s02:{1:'两只手持剑交叉在胸前'},
 s09:{1:'一组横向的剑上下排列在床头上方',2:'人从床上坐起，身边露出枕头'},
 s11:{0:'山坡上持剑的人扭过头去'},s12:{1:'持剑的人俯身贴近马颈',3:'路旁树木朝奔马的后方倾斜'},
 s13:{0:'侧坐的人朝外摊开手掌',2:'戴冠的人侧脸平视前方'},
 s14:{0:'头戴金冠，手中握剑',2:'戴冠的人正对观者坐在高背座上'},
 p01:{1:'云中伸出的手掌朝上，托起圆币'},p02:{1:'绿带绕过两手中的圆币，交成横八字'},
 p03:{0:'石拱上方聚着刻有五角星的圆币',3:'工匠站在长凳上，旁边有人展开图纸'},
 p04:{1:'两臂紧紧环着胸前的圆币'},p07:{0:'两手搭在长柄上，低头端详枝叶',3:'脚边单独一枚星币，与枝上那一簇分开'},
 p09:{1:'葡萄藤旁的人抬起戴手套的手'},p10:{0:'披着花纹袍的白发老人身边有狗',1:'拱门下的孩子把手伸向狗'},
 p11:{0:'站着的人把一枚圆币捧到眼前',1:'抬头注视两手捧起的圆币'},
 p12:{1:'铠甲包住前臂，手里平托着圆币'},p13:{1:'座位前端刻着兽首，下方草地上有兔子'},
 p14:{3:'身后有城堡，座椅上有公牛头'},
 m04:{1:'留白色长髯的人握着顶端带环的权杖'},m12:{3:'头在双脚下方，周围有一圈光'}
};
function recallView(id,d,n){
 const pair=Array.isArray(n)?n:[null,[0,3],[1,2],[1,3]][n%4];
 const clues=pair.map(i=>(observed[id]?.[i]||pins(id)[i][2]).replace('太阳正面朝外','圆形人脸向外').replace('施予者','站立者'));
 return note(d==='r'?'看两条线索，写牌名和两处逆位变化。锁定后看原图与情境。':'看两条线索，写牌名和两个核心词。锁定后看原图与情境。')+
  '<ol>'+clues.map(t=>'<li>'+t+'</li>').join('')+'</ol>';
}
// The order in the saved exam controls both the ring and the corresponding
// key. No textual landmark, match result or interpretation is shown yet.
// Place the small number outside its own ring and clear of neighbouring
// landmarks. Use the same layout on both orientations, rotating text back.
function markerOffsets(id){
 const centers=pins(id).map(([x,y])=>[2.1*x,3.5*y]),taken=[];
 return centers.map(([x,y],j)=>{
  const nearCenter=x>105?-1:1;
  const offsets=[[nearCenter*21,0],[-nearCenter*21,0],[0,21],[0,-21]];
  const offset=offsets.find(([dx,dy])=>{
   const u=x+dx,v=y+dy;
   if(u<11||u>199||v<11||v>339)return false;
   return centers.every(([a,b],i)=>i===j||Math.hypot(a-u,b-v)>27)&&taken.every(([a,b])=>Math.hypot(a-u,b-v)>23);
  });
  if(!offset)throw Error('图像标记位置需要复核');
  taken.push([x+offset[0],y+offset[1]]);
  return offset;
 });
}
function markedArt(it,spots){
 const {id,d,order}=it;
 const offsets=markerOffsets(id);
 const rings=order.map((j,i)=>{
  const [x,y]=pins(id)[spots[j]];
  const [dx,dy]=offsets[spots[j]];
  return `<i data-marker="${i}" aria-hidden="true" class="${s.book.pick===i?'chosen':''}" style="left:${x}%;top:${y}%"><b style="left:${dx}px;top:${dy}px">${i+1}</b></i>`;
 }).join('');
 return `<div class="ca-art ca-mask ca-marked ${printedBands(id)} ${d==='r'?'ca-rev':''}">
 <img src="assets/cards/${id}.webp" alt="待辨认牌面 · ${sideName(d)}，可切换文字辅助" width="210" height="350">${rings}</div>`;
}
let checkReference;
// The V2 help vector records what affected each skill. On a multi-part
// item the first lookup can arrive between two irrevocable answers. Keep
// its position with the affected skill, including across pause and export.
// Older outside answers with no boundary remain practice.
const afterRecall='锁定回忆后查阅',afterImage='锁定图像后查阅';
const referenceNotice='已查阅参考内容。本卷后续作答只计练习，已锁定的答案保留。';
function recordReference(b){
 if(b.outside||b.pos>=b.items.length)return;
 const it=b.items[b.pos];
 if(it.kind==='reserved'&&b.first&&it.help){
  it.help[5]=b.cue===undefined?afterRecall:afterImage;
 }
 b.outside=true;
}
function referenceNow(b){
 if(checkReference?.()||b.legacy!==legacyMark())recordReference(b);
}
function watchReference(b){
 if(!window.TP?.watchPaper||checkReference||b.outside||b.pos>=b.items.length)return;
 const sync=()=>{
  if(s.book!==b||b.outside||b.pos>=b.items.length)return;
  recordReference(b);
  save();
  const warning=root.querySelector('[data-paper-outside]');
  if(warning){warning.textContent=referenceNotice;warning.hidden=false}
 };
 checkReference=window.TP.watchPaper(b.started,sync);
 if(checkReference())sync();
}
function paper(){
 const b=s.book,it=b.items[b.pos],len=b.items.length;
 watchReference(b);
 referenceNow(b);
 if(!it)return draw(head(title(b.k),'已完成 '+len+' 项')+go('paperSubmit','交整卷并查看报告')+link('pause','暂存'),{menu:false});
 if(b.rest)return draw(head(title(b.k),'完成第 '+b.pos/26+' 场')+go('paperContinue','进入下一场')+btn('pause','保存，稍后继续'),{menu:false});
 if(!it.seen){
  it.seen=now();it.previous=s.lastSeen[it.id]||0;it.help=aids(it.id,it.d,it.seen);s.lastSeen[it.id]=it.seen;
  s.spent.push(it.family);save();
 }
 const q=extraQuestion(it),{id,d,kind,n}=it;
 let html=head(title(b.k)+' · '+(b.pos+1)+' / '+len,kind==='open'?'独立解读':sideName(d)+' · '+(q?'选择依据':b.first?'新情境':'看图作答'))+progress(b.pos,len);
 html+='<p data-paper-outside role="status" class="ca-tint"'+(b.outside?'':' hidden')+'>'+(b.outside?referenceNotice:'')+'</p>';
 if(kind==='open'){
  const [story,...cards]=casesD[n];
  html+=note(story)+`<div class="ca-trio">${cards.map((c,j)=>`<div>${art(c)}${['现状','阻碍','建议'][j]}</div>`).join('')}</div>
   <label>请结合三处图像提出解读、串起位置，并说明不能确定什么。<textarea maxlength="1800" rows="7"></textarea></label>`+go('paperOpen','锁定解读');
 }else{
  // Keep the full masked portrait for graduation. Training pairs do not
  // occur in the flash, makeup or delayed recall pools.
  const practice=kind==='recall'&&!b.identify;
  const delayed=practice||kind==='reserved'&&n%4&&!b.first&&!b.identify;
  if(delayed)html=html.replace('看图作答','根据细节作答');
  const spots=kind==='reserved'&&b.first&&b.cue===undefined?[0,1,2,3]:q?.spots;
  const visual=spots&&it.help[2]!=='文字辅助';
  if(!spots)html+=delayed?recallView(id,d,practice?(b.k[0]==='S'?[2,3]:[0,1]):n):art(id,d,true)+orientation(d);
  if(q||b.first||b.identify){
   const story=b.identify?'这幅图是哪张牌？':b.cue!==undefined?'刚选的细节是「'+pins(id)[b.cue][2]+'」。它与本课哪条象征解释相连？':q?q.prompt:bank[id].cases[n][1]+(bank[id].cases[n][1].endsWith('？')?'':' 哪处画面细节最能呼应这段经历？');
   const aim=!q&&!b.identify&&b.cue===undefined&&id==='m01'&&n===3?' 这里看创意怎样回到原处。':'';
   if(b.cue!==undefined)html+='<small>这一步回到原牌，按课内图像联想作答。故事里可以有不同的比喻。</small>';
   html+=`<h2>${story}${aim}</h2>`;
   if(spots)html+=orientation(d)+(visual?markedArt(it,spots)+'<small>看圆圈所指的位置，点下方对应的编号。</small>':art(id,d,true)+note('已使用文字辅助。本题只记录辨认，已锁定的回想分保留。'));
   const choices=it.order.map((j,index)=>btn('paperPick',visual?String(index+1):b.identify?label(it.names[j]):b.cue!==undefined?pins(id)[it.meanings[j]][3]:q?q.answers[j][0]:pins(id)[j][2],index,'ca-choice',`aria-pressed="${b.pick===index}"`)).join('');
   html+=(visual?'<div class="ca-mark-keys">'+choices+'</div>':choices)+
    btn('paperConfirm','锁定选择','','campus-go',b.pick===undefined?'disabled':'')+
    (visual?link('paperDescribe','看文字辅助 · 只计辨认'):'');
  }else html+=fields(d)+go('paperName','锁定答案')+link('paperBlank','只做识别，留待下次默写');
 }
 draw(html+grid(link('paperSkip','跳过本项')+link('pause','暂存答卷')),{menu:false});
 root.querySelectorAll('input,textarea').forEach((x,i)=>{x.value=b.draft?.[i]||'';x.oninput=()=>{if(s.book===b&&root.contains(x)){b.draft=values();save()}}});
}
function paperStep(input){
 const b=s.book,it=b.items[b.pos];
 // Check before recording an answer even if its last action needs no draft write.
 referenceNow(b);
 if(raw!==localStorage.getItem(storeKey)&&!save())return;
 delete b.draft;
 const at=now();
 const help=it.help||aids(it.id,it.d,at);
 b.answers.push({...input,at,help,outside:b.outside||legacyMark()!==b.legacy});b.pos++;b.valid=b.valid&&reliable();
 b.rest=b.pos%26===0&&b.pos<b.items.length;
 delete b.first;delete b.identify;delete b.cue;delete b.recalledAt;delete b.pick;save();paper();
}
function submit(){
 const b=s.book;
 if(!b||b.pos!==b.items.length||b.answers.length!==b.pos||run(b.k))return;
 const {k}=b,at=now(),valid=b.valid&&reliable();
 const results=b.items.map((it,i)=>{
  const v=b.answers[i],{id,d,family,kind,n}=it,q=extraQuestion(it);
  const base={id,d,family,kind,n,...v,previous:it.previous};
  const at=v.recalledAt||v.at,help=v.help||aids(id,d,at);
  const priorRecall=kind==='reserved'&&v.outside&&[afterRecall,afterImage].includes(help[5]);
  const priorImage=priorRecall&&help[5]===afterImage;
  const independent=valid&&(!v.outside||priorRecall)&&kind==='reserved'&&!v.skipped;
  const aided=i=>!!(help[i]||!valid||v.outside&&!(i===2?priorImage:[0,1,4].includes(i)&&priorRecall));
  const recallFamily=kind==='recall'?family:kind==='reserved'&&n%4?'case-recall/'+id+'/'+n:'portrait/'+id+'/'+d;
  const reused=kind==='reserved'&&n%4===0&&reusedPortrait(id,d);
  const credit=independent&&!aided(1)&&!aided(0)&&!reused;
  if(kind!=='open'){nameShown(id);if(kind!=='fixed')expose(id,d,[1,2,4,5],'交卷解析')}
  const attempt={at,mode:'test',source:k,assessment:family};
  if(v.identified){
   const named=id===v.identified;
   log(id,d,0,family,'recognition',named,{at:v.at,assisted:aided(0)});
   return {...base,identified:v.identified,correct:named,points:0};
  }
  if(q){
   const correct=q.answers[v.choice]?.[1]===true;
   if(!v.skipped)log(id,d,q.skill,family,'recognition',correct,{at:v.at,assisted:aided(q.skill)});
   return {...base,correct};
  }
  if(kind==='open')return {...base,marks:[]};
  const g=E.grade(label(id),concepts(id,d),v.terms||[]);
  if(!v.skipped&&v.terms?.some(Boolean)){
   if(v.terms[0])log(id,d,0,recallFamily,'test',g.named,{...attempt,assisted:aided(0),certified:independent});
   if(v.terms.slice(1).some(Boolean)){
    const deferred=unresolved(g,v.terms,id,d);
    log(id,d,1,recallFamily,'test',g.points===3,{...attempt,assisted:!credit,repeat:reused,certified:credit&&!deferred,...(deferred?{deferred:true}:{})});
    const contrast=E.grade(label(id),concepts(id,d==='u'?'r':'u'),v.terms);
    if(!deferred)log(id,d,4,recallFamily,'test',g.count===2&&contrast.count<2,{...attempt,assisted:aided(4)||!credit,certified:credit});
   }
  }
  let proof=false,disputed=false;
  if(kind==='reserved'&&v.choice!==undefined){
   const row=bank[id].cases[n];
   disputed=row[3]?.status==='open';
   const match=canCount(row,v.choice);
   proof=credit&&!aided(2)&&!aided(5)&&match&&v.concept===v.choice&&g.points===3&&!disputed;
   if(!disputed){
    const independentImage=credit&&g.points===3&&!aided(2);
    log(id,d,2,family,independentImage?'test':'recognition',match,{certified:independentImage,assisted:aided(2),at:v.at});
    if(v.concept!==undefined){
     const independentUse=independentImage&&!aided(5);
     log(id,d,5,family,independentUse?'test':'recognition',match&&v.concept===v.choice,{certified:independentUse,assisted:aided(5),proof,at:v.at});
    }
   }
  }
  return {...base,g,points:kind==='reserved'&&!credit?0:g.points,assisted:kind==='reserved'&&!credit,proof,disputed};
 });
 s.runs.push({k,at,started:b.started,valid,results});s.book=null;checkReference=null;save();report(k);
 if(!blocked)window.TP?.closePaper?.(b.started);
}
function startingPoint(rows){
 // A single recognition or a missing response cannot establish a level.
 const candidates=rows.slice().sort((a,b)=>ids.indexOf(a.id)-ids.indexOf(b.id));
 const miss=candidates.find(x=>!x.outside&&((x.identified&&!x.correct)||(x.terms?.some(Boolean)&&x.g.points<3)));
 const focus=miss||candidates.find(x=>x.outside||!x.terms?.some(Boolean));
 if(!focus)return note('六张牌都答全了。建议从课程地图挑一个还没学过的主题，试试把图像用到新问题里。')+btn('home','挑选主题');
 const {id,d}=focus;
 const target=!miss?'从图像回想牌名和两个词':focus.identified||!focus.g.named?'把两处图像与牌名连起来':d==='r'?'解释逆位时哪一步受阻或松动':'给两个不同的核心词各找一处依据';
 return note((miss?'建议先补':'还有没独立答过的牌。建议先练')+label(id)+' · '+sideName(d)+'。'+target+'。')+
  go('learn','从'+label(id)+'开始',id);
}
function report(k){
 const r=run(k),rows=r.results,recall=rows.filter(x=>x.g||x.identified),closed=rows.filter(x=>extraQuestion(x)||x.identified);
 // Reports expose the roster and the answer key again, even when opened days later.
 for(const row of rows){
  if(row.kind==='open'){
   for(const id of casesD[row.n].slice(1)){nameShown(id);expose(id,'u',[1,2,4,5],'解阵报告')}
   continue;
  }
  nameShown(row.id);
  expose(row.id,row.d,extraQuestion(row)?[extraQuestion(row).skill]:[1,2,4,5],'查看报告');
 }
 save();
 const result=E.outcome(recall),detailed=reserveIndex(k)!==undefined;
 const compared=r.valid&&['W','L'].includes(k[0])&&baseline(k[1]);
 let html=head(title(k)+' · '+stamp(r.at),'逐项报告');
 if(!r.valid)html+=note('作答时设备时间有变化，仅供练习。');
 const answered=recall.filter(x=>x.terms?.some(Boolean));
 const independent=answered.filter(x=>!x.assisted);
 const incomplete=independent.filter(x=>![0,1,2].every(i=>E.form(x.terms[i]))).length;
 const attempted=answered.reduce((n,x)=>n+x.g.points,0);
 const descriptions=rows.filter(x=>x.help?.[2]==='文字辅助').length;
 if(descriptions)html+=note('文字辅助 '+descriptions+' 张 · 图像和情境仅作辨认。');
 if(detailed){
  const choices=rows.filter(x=>x.choice!==undefined&&!x.disputed);
  const concepts=choices.filter(x=>x.concept!==undefined);
  const hits=choices.filter(x=>canCount(bank[x.id].cases[x.n],x.choice)).length+concepts.filter(x=>x.concept===x.choice).length;
  html+=note('回忆实答 '+answered.length+' / '+rows.length+' 张 · 回忆待测 '+(rows.length-answered.length)+' 张'+(answered.length?' · 原始得分 '+attempted+' / '+answered.length*3:''));
  if(choices.length)html+=note('图像与解释辨认 '+hits+' / '+(choices.length+concepts.length)+' 项。点选不折算回忆分。');
 }
 if(detailed&&independent.length)html+=note('独立回忆作答 '+independent.length+' / '+rows.length+' 张 · 缺项 '+incomplete+' 张 · 满分 '+result.full+' 张 · '+result.points+' / '+independent.length*3+(independent.length===78&&!incomplete&&r.valid?' · '+result.level:''));
 if(!detailed&&recall.length)html+=note('回忆待测 '+(recall.length-answered.length)+' 张'+(answered.length?' · 本轮实答 '+answered.length+' 张 · 答全 '+result.full+' 张 · 合计 '+attempted+' / '+answered.length*3:'')+'。只作练习记录。');
 if(detailed&&independent.length)html+=`<p>依据与回忆均通过 ${rows.filter(x=>x.proof).length} / ${rows.length}。待复核 ${rows.filter(x=>x.disputed||x.g?.pending&&x.g.hit.some((n,i)=>{const t=E.form(x.terms[i+1]);return n<0&&t&&(pendingTerm(x.id,x.d,t)||!vocabulary.has(t))})).length}。依据有分歧时仅给参考，不记独立应用。</p>`;
 if(compared&&compared.results.some(x=>x.points===3)&&independent.length){
   const old=compared.results.filter(x=>x.points===3);
   html+=note((compared.k[0]==='M'?'补考答全的 ':'首考答全的 ')+old.length+' 张中，本次仍答全 '+old.filter(x=>rows.some(y=>y.id===x.id&&y.points===3)).length+' 张。期间允许复习。');
 }
 const picked=closed.filter(x=>!x.skipped);
 if(closed.length)html+=note('选择与辨认 '+(picked.length?picked.filter(x=>x.correct).length+' / '+picked.length:'尚未作答')+'，未答 '+(closed.length-picked.length)+' 项。不折算成独立回忆。');
 const consulted=rows.filter(x=>x.outside&&!x.skipped);
 if(consulted.length)html+=note('有 '+consulted.length+' 项涉及查阅。查阅后作答的部分只计练习，之前锁定的部分保留原记录。');
 html+=`<p>提示、重复或时间异常 ${rows.filter(x=>x.assisted&&!x.skipped&&x.terms?.some(Boolean)).length} 项，跳过或仅识别 ${rows.filter(x=>x.skipped||x.identified||x.g&&!x.terms?.some(Boolean)).length} 项。${k==='I'?'诊断用于找起点，不计毕业。':''}</p>`;
 if(k==='I')html+=startingPoint(rows);
 html+=rows.map((v,j)=>{
  const {id,d,kind,n}=v;
  if(kind==='open')return openReport(v,j,r.valid);
  const q=extraQuestion(v),choice=v.choice,answers=q?.answers;
  let part=v.identified?'<p>仅作识别 · 选了'+label(v.identified)+'，牌名应为'+label(id)+'。无提示回忆待测。</p>':v.g?feedback(v.g,v.terms||[],id,d)+note(facts(id,d)):'';
  if(q){
   const picked=answers[choice],key=answers.find(x=>x[1]);
   const reason=picked&&!v.correct&&(picked[2]!==key[2]?picked[2]:q.skill===3?structureContrast(id,picked[0]):'');
   part+=`<p>${q.prompt}</p><p>选择 · ${picked?.[0]||'未答'}${reason?'。'+reason:''}</p><p>参考 · ${key[0]}。${key[2]}</p>`;
  }
  if(v.outside&&!v.skipped){
   const locked=v.help[5]===afterImage?'已锁定回忆和图像选择。':v.help[5]===afterRecall?'已锁定回忆。':'';
   part+=note(locked+'查阅后的作答只计练习。');
  }
  if(kind==='reserved'){
   const [pin,scene,why,rule]=bank[id].cases[n];
   if(v.help?.[2]==='文字辅助')part+=note('看过文字辅助。独立看图仍待测。');
   if(v.assisted&&v.terms?.some(Boolean))part+=note('原答已保留。有提示、同题重复、曾查看练习或设备时间异常时，只计练习。');
   part+=`<p>${scene}</p><p>选择 · ${pins(id)[choice]?.[2]||'未答'}　${pins(id)[choice]?.[4]||''}</p><p>对应解读 · ${pins(id)[v.concept]?.[3]||'未答'}。参考 · ${pins(id)[pin][2]}，${pins(id)[pin][3]}。${why}</p>`+
    (rule?note((rule.status==='both'?'另一条同样成立的依据 · ':'区分线索 · ')+rule.feedback):'')+
    (choice===undefined?'':note((canCount(bank[id].cases[n],choice)?'图像吻合':'所选图像与本题焦点有区别')+' · '+(v.concept===undefined?'对应解读待测':v.concept===choice?'图像与解释相符':'所选细节更接近「'+pins(id)[choice][3]+'」')))+
    (v.disputed?note('本题有多种解读，图像依据待独立核对。'):'')+`<small>此前接触 · ${stamp(v.previous)}</small>`;
  }
  const outcome=v.skipped?'未测':v.identified?v.correct?'认对':'认错':q?v.correct?'符合':'待补':!v.terms?.some(Boolean)?'回忆待测':v.assisted?'练习 '+v.g.points+'/3':v.points+'/3';
  const lookup=!v.outside||v.skipped?'':v.help[5]===afterImage?' · 解释只计练习':v.help[5]===afterRecall?' · 后续选择只计练习':v.assisted?' · 查阅后':' · 查阅后练习';
  const skill=q?.skill??(v.identified||v.g&&!v.g.named?0:v.points<3?1:5);
  return list(`${j+1}　${label(id)} ${sideName(d)} · ${outcome}${lookup}`,part+btn('learn','回看原课',id)+link('review','换项补练',[id,d,skill].join('-')));
 }).join('');
 draw(html+btn('exams','返回考试')+link('home','继续课程'));
}
function openReport(v,j,valid){
 const [story,...cards]=casesD[j];
 const marks=v.marks,both=marks.length===2;
 const match=both&&marks[0].scores.join()===marks[1].scores.join();
 const practice=v.outside||!valid;
 const status=!v.answer?'未测':practice?'练习 · 不计独立解读':!both?'待双评':!match?'评分分歧，待复核':E.rubric(marks[0].scores).pass?'双评记录达标':'待补';
 return list((j+1)+' · '+status,note(story)+cards.map((c,i)=>`<p>${['现状','阻碍','建议'][i]} · ${label(c)}　${roleNotes[c][['state','obstacle','advice'][i]]}</p>`).join('')+
  `<p>原答 · ${esc(v.answer||'未作答')}</p>`+
  (practice&&v.answer?note(v.outside?'查阅后的解读只计练习。':'设备时间有变化，这次解读只计练习。'):'')+
  (both||practice?marks.map(m=>`<p>${m.scores.join(' / ')}　${esc(m.why)}</p>`).join(''):v.answer?btn('mark','由独立评分人 '+(marks.length+1)+' 记录',j):'')+
  '<small>本机仅记录两次评分，不能验证评分人身份，也不计入客观记牌成绩。</small>');
}
function mark(j){
 if(!run('D').valid||run('D').results[j].outside)return report('D');
 for(const id of casesD[j].slice(1))nameShown(id);save();
 const v=run('D').results[j];
 draw(head('五项各 0 至 2 分','独立评分 '+(v.marks.length+1))+note(casesD[j][0])+grid(casesD[j].slice(1).map(id=>art(id)).join(''))+
  `<p>${esc(v.answer)}</p><p>0 为缺失或错误，1 为部分合理，2 为具体可核。比如指出“有杯仍立着”再联系仍有成员愿意参加，才同时给出证据和情境。</p>`+
  rubricLabels.map(x=>`<label>${x}<select><option value="">待评</option><option>0</option><option>1</option><option>2</option></select></label>`).join('')+
  '<label>具体依据<textarea rows="4" maxlength="480"></textarea></label>'+go('markSave','锁定独立记录',j)+link('report','稍后核对','D'));
}
