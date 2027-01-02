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
// A question to look for on the card, followed by a worked interpretation.
const closeReading={
 m00:["他仰着脸，脚尖前方是什么？", "抬头让人想到开放，包袱轻便于起步。崖边提醒你，探索和看清脚下可以同时做。"],
 m01:["白杖举向哪儿，另一只手又指向哪儿？", "桌上的工具只是资源。把高举的意图接到向下的动作，才是把专注用在实践上。"],
 m02:["卷轴露出了多少？背后又隔着什么？", "两根柱之间还挂着帘。信息不全时先静观，给直觉留位置，也给核实留时间。"],
 m03:["看水流和麦穗，哪样在供给，哪样在生长？", "水流像持续的滋养，麦穗让生长变得可见。创造也有照料条件的阶段。"],
 m04:["他坐在什么样的座椅上？袍下露出了什么？", "石座让秩序有了支点，护腿让边界可见。掌权还意味着为守护的范围担责。"],
 m05:["谁朝向谁？两把钥匙摆在哪里？", "看共同受教的姿态，再看仪式手势。经验通过示范和规范传下去，钥匙才像入门的线索。"],
 m06:["两个人之间隔着什么？树上还藏着什么？", "共同看重的东西能建立联结。山和蛇又提出两种考验，遇到困难和诱惑时怎样选择？"],
 m07:["黑白两兽并排，身体朝向完全一样吗？", "两股动力各有趋向。驾驭的要点是协调方向，背后的城墙提示熟悉的起点。"],
 m08:["她的手靠狮口多近？手里可有武器？", "靠近需要勇气，手势和花带却很柔和。温柔坚定还需要反复调节的耐心。"],
 m09:["看山上的人，灯藏在袍里还是举在外面？", "独处把注意力收回来，灯边的一圈光提示先找眼前的线索。高举的灯也能为后来的人指路。"],
 m10:["轮子两旁，蛇和红兽的头分别朝哪儿？", "左边的蛇头朝下，右边的红兽抬头。轮辐提示周期，上升和回落把转变画在同一刻。谈时机先辨认眼下的势头。"],
 m11:["天平和剑各由哪只手拿着？", "画面左侧举剑，右侧持秤。秤提示权衡，剑意味着作出裁决。公平既要权衡，也要承担决定的后果。"],
 m12:["脚踝被系住，头部却多了什么？", "行动暂停时，倒过来的视角让别的解释出现。放手可以先放下原先的看法。"],
 m13:["看马蹄边和黑旗上，分别留下了什么？", "金冠落地像旧身份的结束，白花提示更新的可能。马还在走，转变有一段过程。"],
 m14:["两只杯之间是什么？两脚又分别在哪里？", "一边接触水，一边站稳。调和像控制倒水的量，平衡要靠一次次微调。"],
 m15:["链条连着谁的颈项？双手也被拴住了吗？", "葡萄提示吸引力，圆环提示共同的束缚。辨认依赖时，也检查还有哪些选择。"],
 m16:["闪电打在何处？火光又从哪里露出？", "撞击来得突然，冠顶脱落，窗里冒出火。突变既可能动摇结构，也可能让旧问题显形。"],
 m17:["两壶水都倒进了池里吗？", "一壶水荡开涟漪，另一壶流向土地。希望可以同时落在内心复苏和照料日常上。"],
 m18:["小路过了双塔，还能看清尽头吗？", "月光下的形状会引发想象。犬狼的反应让不安可见，路的尽头仍待确认。"],
 m19:["墙挡住了向日葵吗？孩子的手臂怎样展开？", "阳光使轮廓明朗，伸展的身体流露喜悦。花越过墙头，也给活力一个形状。"],
 m20:["号角朝向谁？下方的人怎样回应？", "先有唤醒人的声音，再有从旧处起身的动作。反省过去之后，回应才有了方向。"],
 m21:["绿叶围成什么形状？舞者哪条腿弯起？", "四角的不同形象围住完整的环。整合使一轮经历收尾，抬起的脚仍留有下一个动作。"],
 c01:["手掌怎样托杯？水流最后到了哪里？", "摊开的掌心像愿意接纳，水由杯中流出去。感受刚萌发，连接还有待另一方回应。"],
 c02:["两人各拿着什么？还有哪只手伸了出去？", "各有一杯，位置对等。看彼此如何靠近，才能分清互相回应和单方示好。"],
 c03:["三只杯举向哪里？地上还摆着什么？", "瓜果提供庆贺的由头，面向同伴让庆贺变成共享。支持体现在彼此都被看见。"],
 c04:["地上几只杯？递来的那只被接住了吗？", "双臂交叠，地上的三只杯与刚递来的那只都没有被拿起。可以先读作退回内心，给重新审视留时间。"],
 c05:["黑袍人面前几只倒了？身后几只还立着？", "三只倒下，两只仍立着。失落有来由，目光却停在损失上。转身才可能注意到仍有的支持。"],
 c06:["杯里装着什么？谁弯下身把它递出去？", "熟悉的院子唤起怀旧，递花的动作又把记忆里的温暖变成了眼前的善意。"],
 c07:["哪些杯里看得清，哪一只还罩着布？", "宝物和怪兽都在云上。可能性很多，吸引和担心都可能来自想象，需要逐一查证。"],
 c08:["杯子被打翻了吗？人正朝哪里走？", "杯子还在，人却转身。主动离开可能源于已有的满足不再足够，新的意义还在寻找中。"],
 c09:["杯子排成什么形状？人物的双手在做什么？", "一排杯展示成果，抱臂坐着的人像在独自品味。愿望达成与享受当下可以分开看。"],
 c10:["彩虹下，成人和孩子各用什么动作表达感受？", "共同望向远处，脚下又有人在嬉戏。归属感既来自共同愿景，也来自此刻共享的快乐。"],
 c11:["杯口多了什么？人物的头转向哪里？", "小鱼像突然冒出的灵感，侧头细看才有好奇探索。细腻感受可以从留意意外开始。"],
 c12:["杯子朝哪边托着？白马的前腿怎样弯起？", "托出的杯让心意有了对象，抬起的马蹄让向往化成靠近。回应仍在对方手里。"],
 c13:["杯口有盖吗？她在看杯子还是看远方？", "凝视让人想到用心倾听，盖子又提醒还有没说出的心事。同理心需要给对方保留表达的空间。"],
 c14:["海浪在动，座椅和杯子怎样了？", "浪头翻涌，座椅底板平直，金杯口朝上。情绪调节容得下感受，也能给出稳定的回应。"],
 p01:["星币已经在手中，远山还隔着什么？", "掌上的币是可用资源，通向花门的路是落实步骤。现实机会还要经过行动才有发展。"],
 p02:["两枚币怎样相连？哪只脚离开了地面？", "海面起伏，双脚也在换重心。动态平衡需要随情况调整轻重，两端会相互影响。"],
 p03:["谁拿工具，谁拿图纸？", "工具说明各有专长，图纸给分工一个共同标准。合作的关键是能对照同一份要求。"],
 p04:["双脚各踩着什么？这样容易迈步吗？", "抱紧、踩住让资源贴近自己。安全感得到照顾的同时，也要看紧抓是否妨碍行动。"],
 p05:["两人在雪里走，哪处透出光？", "披巾和拐杖显示现实需要。亮窗给了寻求支持的方向，能否进入还需要询问。"],
 p06:["哪只手拿天平，哪只手在分币？", "衡量份额和实际给出是两件事。再看等候的手，才能追问分配是否回应了需要。"],
 p07:["手里的工具正在用吗？他的目光落在哪儿？", "暂时停工让检视成为可能。评估已有成果，再判断哪些投入值得继续等待。"],
 p08:["他两手各拿着什么？刻具正抵在哪里？", "把几次作品放在一起，就能比较哪里需要改。反复练习中有比较和调整，技艺才会精进。"],
 p09:["葡萄长在哪里？鸟停在哪儿？", "成熟的果实可以享用，鸟停在手套上又让人想到培养耐心。自主常有长期积累的基础。"],
 p10:["拱门边有哪些年龄不同的人？", "老人、孩子和房屋把时间拉长。谈长期保障时，可以看资源怎样在几代人之间传递。"],
 p11:["人物的视线落在哪里？脚后还有什么？", "把实物拿到眼前仔细观察，是务实求学的起点。看清材料，才能着手尝试。"],
 p12:["马是在疾奔还是站定？远处的田地怎样排列？", "平稳托住任务，田垄一行行延伸。可靠来自按次序执行，也来自持续做下去。"],
 p13:["星币被怎样托住？草丛里有什么小动物？", "手里有资源，脚边有细小的需要。把资源用到具体需要上，就是日常的滋养与照顾。"],
 p14:["膝旁、手中和身后分别有什么？", "币是成果，权杖提示管理，城堡需要长期经营。稳住成果还要为以后的使用负责。"],
 w01:["杖端长出了什么？手指怎样握住杖身？", "新叶像灵感初生，握紧木杖让热情有了着力点。起步可以是先动手试一次。"],
 w02:["哪根杖固定在墙上？另一只手正托着什么？", "固定的一端提供依托，地球把眼光带到远处。规划时要比较现有条件和远景之间的距离。"],
 w03:["人在岸上，船在哪儿？", "船已离岸，背影还在远望。拓展有了行动，下一步要等外部回应，同时守住自己能做的部分。"],
 w04:["四根杖撑起了什么？远处的人举起什么？", "彩饰标记阶段成果，举花欢迎让庆祝有了同伴。一个里程碑也能带来归属感。"],
 w05:["杖尖都朝一个方向吗？", "五根杖高低交错，像几种主张抢在一起。把碰撞看作竞争时，也可以找需要磨合的地方。"],
 w06:["哪两处有花冠？谁陪在骑手身边？", "个人头上的叶冠和众人看得见的花环，把进展变成公开认可，也能增强信心。"],
 w07:["上方有几个人？下方有几根杖伸来？", "高地提供立足点，来自不同方向的压力让防守有了对象。坚持前先说清自己守什么。"],
 w08:["杖与杖之间有没有阻挡？最下一根快到哪儿？", "八根杖同向，留出的空间让流动显得顺畅。快到落点时，注意力可以从加速转向衔接。"],
 w09:["额头上有什么？身后的杖怎样排列？", "布带提示已有消耗，侧目说明仍在警觉。韧性也包括知道边界在哪儿。"],
 w10:["十根杖分在几个人手里？他还能看见前方吗？", "目标仍在前面，责任却集中到一个人身上。弯下的背提醒你检查负担能否重新分配。"],
 w11:["人物抬头看向哪儿？两只手在做什么？", "新叶引起好奇，两手扶杖又像亲手摸索。新点子可以从一次小探索开始。"],
 w12:["马的前蹄在哪里？骑手靠什么调方向？", "跃起的马让冲劲可见，缰绳提醒还要控制方向。果断出发时也会面对陌生的挑战。"],
 w13:["花朝向哪里？黑猫坐在哪里？", "向外的花像能感染别人的热情，独坐的猫又保留自在。自信并不要求所有人一起行动。"],
 w14:["他的脸朝画面哪边？脚旁有什么？", "面向远处的姿态让人想到远见。带队的人还要照应近处容易漏掉的动静，担当就落在这里。"],
 s01:["剑身有几条刃？下方的山峰平坦吗？", "抓住一个念头后，还要辨别两边的根据。判断可以很清晰，落实时仍会遇到困难。"],
 s02:["她能看清海上的礁石吗？剑又怎样交叠？", "遮眼使信息有限，交叉的剑维持僵持。暂缓决定能留出权衡时间，也可能让阻碍继续存在。"],
 s03:["剑穿过了什么？背景的雨朝哪里落？", "红心被刺穿像直接的刺痛，阴云和雨线延续失望的感受。图像本身不能确定发生过哪件事。"],
 s04:["哪三把剑挂在墙上？另一把放在哪里？", "剑暂时搁下，双手合拢。安静的休整让注意力收回，也给整理思绪留出时间。"],
 s05:["剑集中在谁手中？另外两人走向哪里？", "手中的剑像占了上风，渐远的身影却带来疏离。看争胜时要把关系的代价也算进去。"],
 s06:["船在移动，剑留在岸上还是跟着船走？", "长篙提供支持，船驶向对岸，旧事却仍在船上。过渡可以带着尚未解决的问题发生。"],
 s07:["脚往哪边走？脸又朝哪边看？", "绕行和回看提示策略，留下的剑提示保留。回避正面交锋有多种动机，画面无法替人定性。"],
 s08:["布带缠住了哪里？双脚还能动吗？", "手臂受限，双眼被遮，脚下却还有空隙。区分实际束缚和视野盲点，才能找出行动空间。"],
 s09:["身体已坐起，双手却挡住了哪里？", "睡眠被打断，层叠的剑像反复出现的念头。遮脸显示压力，担忧的事情是否发生仍待核实。"],
 s10:["近处的人怎样躺着？远处天际是什么颜色？", "密集的剑与贴地的身体让耗尽可见。停止重复已经走到尽头的办法，远处的亮色才有讨论空间。"],
 s11:["剑朝哪儿举，目光又朝哪儿看？", "风里有变化，目光转向另一边。把好奇和警觉用来核实消息，先站稳再判断。"],
 s12:["身体和剑朝向哪里？披风被拉向哪边？", "身体和剑同向，向后飘的披风显示速度。目标明确可以推动果断行动，也要留意来不来得及核对。"],
 s13:["一只手把剑竖起，另一只手如何放？", "剑把界限立起来，空手却向外摊开。清醒直言和邀请对方回应可以同时发生。"],
 s14:["人物正对谁？冠冕和椅背各画了什么？", "正面端坐像对不同人使用同一原则。作出决断要能交代逻辑，有新依据时也要重看判断。"]
};
function intro(){
 nameShown('c05');expose('c05','u',[1,2,5],'导学');save();
 draw(head('导学 · 可跳过','先看见，再解释')+art('c05')+
 note('低头的人朝着哪几只杯？站在画外的你，还能多看见什么？')+
 note('三只杯倒在地上，另两只还立着。这是眼睛能核对的。把它读成“失去之后仍有支持”，是基于图像的一种解释。')+
 '<p>22 张大牌谈重要经历。56 张小牌里，权杖与火看行动，圣杯与水看感受，宝剑与风看判断，星币与土看资源。先看物件，再看数量或人物。</p>'+
 go('learn','从'+label(next()||'c05')+'开始',next()||'c05')+btn('begin',run('I')?'查看入学诊断报告':'先做入学诊断 · 不计毕业','I')+link('leave','回课程地图选课'));
}
function afterReview(){
 s.activity=null;if(!save())return;
 const p=coursePlan();
 if(['activity','learn','review','table','paper'].includes(p.kind))return today();
 return dashboard();
}
function today(){
 const p=coursePlan();
 switch(p.kind){
 case 'paper':return paper();
 case 'activity':return activity();
 case 'prerequisite':return prepareTask();
 case 'carry':return learn(p.carry.id);
 case 'table':return tableLesson(p.desk);
 case 'review':{
  const t=p.queue[0];return act('review',[t.id,t.side,t.skill].join('-'));
 }
 case 'gaps':return dashboard();
 case 'exams':return exams();
 case 'flash':{
  const recentSkips=new Set(s.history.filter(e=>e.mode==='skip'&&now()-e.at<900000).map(e=>e.id));
  const pool=ids.filter(id=>met(id)&&!recentSkips.has(id)).sort((a,b)=>(s.lastSeen[a]||0)-(s.lastSeen[b]||0));
  if(pool.length){
   const id=pool[0],last=s.history.findLast(e=>e.id===id&&e.skill===1);
   return act('flash',id+(last?.side==='u'?'-r':'-u'));
  }
  if(!p.next)return dashboard();
 }
 }
 return learn(p.next);
}
function learn(id){
 if(s.book)return paused();
 if(!met(id)&&s.parked?.[id]&&s.returnTask?.kind==='restore'&&s.returnTask.ref===id){
  if(s.activity?.id!==id)park();
 }else resumeCard(id);
 if(s.activity){save();return activity()}
 const old=archive(),prior=line.previousTask(old,id);
 if(prior){
  const p=s.practice||={rows:{}};
  // Preserve the earlier answer as evidence, not an answer to a new question.
  p.rows[id]={...old.rows?.[id],[prior.memory?'adoptedMemory':'adopted']:prior.key};
  if(prior.part>=0&&met(id)){
   const i=({0:1,3:4,5:6,7:8})[prior.part]??prior.part;
   return startTrail(id,i,'review',i===8?'r':'u');
  }
 }
 nameShown(id);s.intro=true;delete s.bypass;delete s.bypassAt;s.activity={kind:'lesson',id,page:0,pin:0};s.lastSeen[id]=now();save();activity();
}
// Keep optional in-lesson controls on this device. The course record remains
// independently usable on older clients. No helper can generate a grade.
const hunts=new WeakMap();
function readAid(key){
 try{
  const value=JSON.parse(localStorage.getItem(storeKey+'-'+key));
  if(value?.v===1)return value;
 }catch{ /* A damaged hint must never prevent opening the lesson. */ }
}
function writeAid(key,data){
 try{localStorage.setItem(storeKey+'-'+key,JSON.stringify({v:1,...data}));return true}
 catch{return false}
}
function rememberHunt(a){
 const h=hunts.get(a);
 if(!h||!h.reply)return;
 const {stage,order,found,reply}=h;
 h.unsaved=!writeAid('picture-'+a.id,{seen:s.lastSeen[a.id],pin:a.pin,stage,order,found:[...found],reply});
}
function huntFor(a){
 if(!hunts.has(a)){
  // Start each card on its own route through the picture. Opening that
  // same lesson from a spread or a saved page must keep its first clue.
  const points=pins(a.id),start=1+(points[0][0]+points[0][1])%3;
  const order=[start,...[0,1,2,3].filter(i=>i!==start)
   .sort((i,j)=>points[i][1]-points[j][1]||points[i][0]-points[j][0])];
  if(order[0]===a.pin)order.push(order.shift());
  const v=readAid('picture-'+a.id);
  if(v&&v.seen===s.lastSeen[a.id]&&v.pin===a.pin&&[0,1].includes(v.stage)&&
     Array.isArray(v.order)&&Array.isArray(v.found)&&v.order.length+v.found.length===4&&
     [...v.order,...v.found].every(Number.isInteger)&&[...v.order,...v.found].sort().join()==='0,1,2,3'&&
     (v.order.length||v.stage===1)&&['另一处','找到了','四处都找到了','四个意思都对上了'].includes(v.reply))
   hunts.set(a,{order:v.order,found:new Set(v.found),stage:v.stage,reply:v.reply});
  else hunts.set(a,{order,found:new Set(),stage:0,reply:''});
 }
 return hunts.get(a);
}
function inspectDetail(a,k){
 const h=huntFor(a);
 if(!h.order.length)return;
 if(h.order[0]!==k){h.reply='另一处';return}
 h.found.add(h.order.shift());
 h.reply='找到了';
 if(h.order.length)return;
 if(h.stage===0){
  h.order=E.shuffle([0,1,2,3]);
  if(h.order[0]===k)h.order.reverse();
  h.stage=1;h.found.clear();h.reply='四处都找到了';
 }else h.reply='四个意思都对上了';
}
function cluePrompt(id,h){
 const target=pins(id)[h.order[0]];
 const ask=target?(h.stage?'哪处让你想到「'+target[3]+'」？':target[2]):closeReading[id][0];
 const label=!h.reply?'点图找一找 · 也可选下方局部图':h.reply==='另一处'?'你点到了另一处 · 再试试':!target?h.reply:h.reply+(h.stage?' · 从意思找画面':' · 再找一处');
 return '<strong>'+esc(label)+'</strong>'+esc(ask);
}
function fragments(id,a){
 const h=huntFor(a),points=pins(id);
 const crops=points.map(([x,y,title],i)=>{
  const dx=Math.min(0,Math.max(-166,Math.round(22-x*2.1)));
  const dy=Math.min(0,Math.max(-306,Math.round(22-y*3.5)));
  const tile='<span aria-hidden="true" style="background-image:url(assets/cards/'+id+'.webp);background-position:'+dx+'px '+dy+'px"><b>'+(i+1)+'</b></span>';
  return btn('pin',tile+'<span hidden id="clue-'+i+'">'+esc(title)+'</span>',i,'ca-tile',
   'aria-label="细节 '+(i+1)+'" aria-describedby="clue-'+i+'" aria-pressed="'+(i===a.pin)+'" data-found="'+h.found.has(i)+'"');
 }).join('');
 return '<p class="ca-look" aria-live="polite">'+cluePrompt(id,h)+'</p>'+(h.unsaved?'<small role="alert">本机未能保存找图小步，课程进度已另存。</small>':'')+
  art(id,'u',false,a.pin).replace('ca-art','ca-art ca-hunt')+grid(crops);
}
// A new element can trigger a second download on an uncached connection.
// Keep the loaded card and the four tap targets for this observation only.
const observations=new WeakMap();
function refreshClue(a,h,explanation){
 const face=root.querySelector('.ca-hunt');
 if(!face||observations.get(face)!==a||!reliable()||h.unsaved||root.querySelector('[role=alert]'))return false;
 const [x,y]=pins(a.id)[a.pin];
 // Only the focus ring should replay its cue. Its CSS respects reduced motion.
 const ring=face.querySelector('i'),nextRing=ring.cloneNode(false);
 Object.assign(nextRing.style,{left:x+'%',top:y+'%'});
 ring.replaceWith(nextRing);
 for(const tile of root.querySelectorAll('.ca-tile')){
  const n=Number(tile.dataset.value);
  tile.setAttribute('aria-pressed',String(n===a.pin));
  tile.dataset.found=String(h.found.has(n));
 }
 root.querySelector('.ca-look').innerHTML=cluePrompt(a.id,h);
 root.querySelector('.ca-explanation').innerHTML=explanation;
 return true;
}
function findOnCard(a){
 const face=root.querySelector('.ca-hunt');
 if(!face?.isConnected)return;
 observations.set(face,a);
 // Keep space for the choices, but don't offer a picture answer before the
 // learner can see the picture. The same image handles a failed-load retry.
 const photo=face.querySelector('img'),choices=face.nextElementSibling;
 if(!photo.complete||!photo.naturalWidth){
  choices.style.visibility='hidden';
  choices.inert=true;
  face.setAttribute('aria-busy','true');
  photo.addEventListener('error',()=>face.removeAttribute('aria-busy'));
  photo.addEventListener('load',()=>{
   choices.inert=false;
   choices.style.visibility='';
   face.removeAttribute('aria-busy');
  },{once:true});
 }
 face.onclick=e=>{
  if(a!==s.activity||s.book||blocked||!face.isConnected)return;
  const r=face.getBoundingClientRect(),x=e.clientX-r.left,y=e.clientY-r.top;
  const near=pins(a.id).map(([u,v],i)=>[i,Math.hypot(x-u*r.width/100,y-v*r.height/100)]).sort((u,v)=>u[1]-v[1]);
  // Wide objects and adjacent details can overlap. Never guess at a boundary.
  if(near[0][1]>Math.max(22,r.width*.18)||near[1][1]-near[0][1]<6){
   const line=root.querySelector('.ca-look');
   line.querySelector('strong').textContent='这里不太好分辨，试试下方局部图';
   return;
  }
  act('pin',String(near[0][0]));
 };
}
function activity(){
 const a=s.activity;if(!a)return dashboard();
 const guided=a.kind==='lesson'&&(!a.drill||['course','repair'].includes(a.drill.mode))||a.kind==='quiz'&&a.flow;
 if(!guided&&!met(a.id)){
  // A restored review can predate the corresponding lesson. Hold it
  // separately so starting the lesson cannot reopen the same review.
  const id=a.id;park();
  if(needs('restore',id,[id]))return;
 }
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
 const hunt=huntFor(a);
 if(!reliable()||eligible(id,'u',0,now())){nameShown(id);if(!save())return;rememberHunt(a)}
 const explanation='<h2>'+c[2]+'</h2><p><b>'+c[3]+'</b> · '+c[4]+'</p>';
 if(refreshClue(a,hunt,explanation))return;
 draw(lessonHead(id,-1,'找细节')+
  fragments(id,a)+
  '<div class="ca-explanation" aria-live="polite">'+explanation+'</div>'+
  go('forward','读核心词')+list('本主题的目标','<p>'+closeReading[id][0]+'</p><p>'+chapters[chapter(id)].aim+'</p>')+link('skip','已经学过，直接练习')+(!met(id)?link('laterCard','跳过这张，留到以后补'):'')+saveLink());
 findOnCard(a);
}
// Keep in-flight quizzes from older releases. Once answered they continue at
// their knowledge point in the shared sequence; no old chain can be started.
const continuation={picture:3,structure:5,story:7,reverse:9};
function lessonHead(id,step,title,hidden=false,mode='course',direction=''){
 const stage=step<0?'观察':step<3?'核心词':step<5?'结构':step<7?'正位':step<9?'逆位':'应用';
 const main=mode==='course'||mode==='repair';
 const chapterNo='主题 '+(chapter(id)+1)+' · ';
 const pos=main?stage+'　'+(step+2)+' / 12':'复习';
 const info=(hidden?pos:chapterNo+pos)+(['repair','again'].includes(mode)?' · 换题再练':'')+(direction&&(!main||direction!==stage)?' · '+direction:'');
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
  ((q.visual||q.derive)&&!done?'':card)+orientation(q.side)+`<h2>${q.prompt}</h2>`+
  (q.links?'<small>任选一个角度，再看牌找依据。三种读法都可以讨论，本轮只比较图像和解释。</small>':'');
 if(a.hint&&!q.visual)html+=note(['','先找画面中的动作和方向。',pins(id)[q.focus??0][2],text(id,q.side).teach[0]][a.hint]);
 if(q.visual&&!done){
  html+='<div class="ca-compare">'+card+'<div>'+a.order.map(choice).join('')+'</div></div>'+
   '<small aria-live="polite">'+(picks.length===4?'四处均已配对，核对前还可以撤回。':'请看第 '+(picks.length+1)+' 处。'+(a.hint?'这里是「'+q.match[current]+'」。':'需要文字描述可点线索。'))+'</small>';
 }else if(q.match)html+=`<ol>${targets.map((k,i)=>`<li>${q.match[k]}　${picks[i]===undefined?'…':q.answers[picks[i]][0]}</li>`).join('')}</ol>`;
 if(q.keys&&a.write&&!done)return draw(html+'<label>先自己想<input maxlength="12" autocomplete="off"></label>'+go('structureTry','核对填空')+btn('structureChoices','换成点选')+link('later','跳过此题，留到下次')+saveLink());
 if(a.given!==undefined){
  const why=q.derive?q.answers.find(x=>x[0]===a.given)?.[2]:structureContrast(id,a.given);
  return draw(html+note('你的回答 · '+esc(a.given)+'　'+(a.ok?'吻合':'参考 · '+q.keys[0]))+(a.ok?'':why||'')+'<p>'+structure(id)+'</p>'+checkedNext(a)+saveLink());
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
 const first=!met(id);
 // Seeing the screens (or passing every exercise) is not instruction
 // in both directions. Keep the learner at the first missing application.
 if(first&&s.bypass!==id){
  const missing=['u','r'].find(d=>!s.history.some(e=>e.id===id&&e.mode==='lesson'&&e.side===d&&e.trace&&[6,8,9,10,15,16,17,18].includes(e.trace.i)));
  if(missing){
   if(!save())return;
   return draw(head(label(id)+' · 初识还差一步','补一次'+sideName(missing)+'应用')+
    note('跳过的题不计作答。先试着把牌用到情境里，答错也会讲解。')+
    go('fillGap','试一个情境',missing)+link('laterCard','暂时跳过这张牌'));

  }
 }
 const resume=settle(id);
 if(met(id))for(const d of ['u','r'])if(!s.touches[id+d+'1'])s.touches[id+d+'1']={id,side:d,skill:1,due:now()+E.day,step:0,misses:0};
 if(s.returnTask&&s.returnTask.cards.includes(id)){
  const missing=line.missing(s.returnTask.cards,met);
  if(!save())return;
  return draw(head(label(id)+' · '+(met(id)?'初识完成':'未完成'),'回到刚才的任务')+
   note(met(id)?fieldnotes[id].trap:'略过教学不会解锁比较题。')+
   go('resumeTask',missing.length?'接着学'+label(missing[0]):'接着完成练习')+link('cancelTask','稍后再练，继续主课'));
 }
 save();
 const nx=next(),t=chapter(id),desk=resume?-1:recommendedTable(),weak=Object.values(s.mistakes).filter(x=>x.id===id);
 const group=chapters[t].ids,done=group.filter(met).length;
 const win=first&&met(id)?'<div class="ca-win"><b>'+(done===group.length?'这个主题的牌都见过了':label(id)+' · 初识完成')+'</b><span>'+esc(chapters[t].title)+' · '+done+' / '+group.length+'</span>'+
  '<small>先记作初识。隔日回想再看记住了多少。</small></div>':'';
 draw(win+head((met(id)?'初识':'未完成')+' · '+ids.filter(met).length+' / 78',label(id)+' · 本课结束')+progress(ids.filter(met).length,78)+
  note(!met(id)?'跳过了教学，练习已记录。可回看本课补完初识。':weak.length?'建议再练 '+[...new Set(weak.map(x=>sideName(x.side)+E.names[x.skill]))].join('、')+'。已经记下，可以先往前走。':'明天再独立回想一次。学完本课只记初识。')+
  (met(id)?'<div class="ca-summary"><b>'+fieldnotes[id].hook+'</b><p>'+closeReading[id][1]+'</p><p>转到逆位 · '+fieldnotes[id].turn+'</p></div>':'')+
  (resume?'':desk>=0?tableLink(desk,true):nx&&nx!==id?'<p class="ca-look">'+label(nx)+' · '+closeReading[nx][0]+'</p>':'')+
  (resume?go('today','接着上次的进度'):nx?(desk>=0?btn:go)('learn',(nx===id?'补完本课 · ':'下一张 · ')+label(nx),nx):s.skipped?.length?btn('home','回补跳过的牌'):go('exams','开始独立考试'))+
  (chapters[t].ids.every(met)?milestone('T'+t,'主题小考'):'')+
  stageEnds.map((n,i)=>t===n-1&&chapters.slice(0,n).every(c=>c.ids.every(met))?milestone('S'+(i+1),'第 '+(i+1)+' 阶段考'):'').join('')+
  list('回顾这张牌',btn('flash','不看词，试试回想',id+'-u')+link('detail','查看本牌与补练',id))+(chapters[t].ids.every(met)?practiceLinks(t,window.CoursePractice[desk]?.topic===t):''));
}
function review(id,d,skill){
 if(s.queueDay!==stamp(now()))s.queueCount=0;s.queueDay=stamp(now());s.queueCount=(s.queueCount||0)+1;
 if(skill<2)return flash(id,d,skill);
 if(skill===3&&eligible(id,d,3,now())&&profile(id).gaps.some(x=>x.skill===3)){
  const used=pair=>s.history.some(e=>e.id===id&&pair.some(i=>e.family==='supplement2/'+id+'/'+i));
  if(!used([12,14]))return quiz(id,d==='u'?12:14);
  if(!used([21,22]))return quiz(id,d==='u'?21:22);
 }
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
  (a.grade?feedback(a.grade,a.terms,id,d,named)+note(unresolved(a.grade,a.terms,id,d)?'原答已保留，缺项或用词待核对。不算记错，也不增加独立核心词成绩。':s.history.findLast(e=>e.id===id&&e.family===a.cue.family&&e.mode==='recall')?.valid?'已记录独立作答。':'看过本题、牌名或提示时只记练习。未填的项目留待下次。')+go('flashEnd','记录本次回想','done'):
   '<p>只调整复习时间</p>'+grid(btn('flashEnd','还想再练','miss')+btn('flashEnd','想起来了','self')))+btn('flashTrail',a.grade?'再用这张牌读一个情境':'保留未测，换个情境练这张牌'):
  a.write?fields(d,named)+'<small role="alert" hidden>还没有填写内容，可以改为翻面自评。</small>'+go('recall',named?'核对两个词':'独立核对')+link('flip','改为翻面自评'):
   go('flip','翻面核对')+btn('write',named?'写出两个词':'写出三个答案')+link('later','稍后再想')));
}
function feedback(g,v,id,d,named=false){
 const missing=term=>{
  const value=E.form(term);
  if(!value)return '未答';
  if(pendingTerm(id,d,value))return d==='r'?'旧课说法，保留待核。要判断难以告别，还要看人是否仍舍不得旧处。':'本牌的索引词，含义待核。试着说得更具体，例如「'+facts(id,d)+'」。';
  if(concepts(id,d==='u'?'r':'u').flat().some(x=>E.form(x)===value))
   return '对应本课另一方向。再看'+sideName(d)+'时，图中的动作发生了什么变化？';
  if(vocabulary.has(value))return '这是课程中的词，本题需要关联'+label(id)+'的'+sideName(d)+'线索。';
  return '未能核实，待复核';
 };
 return `<p>${named?'已给牌名，只核对词义':esc(v[0]||'空白')+' · '+(g.named?'牌名吻合':'应为 '+label(id))}。${g.count}/2 个概念</p>`+
 g.hit.map((i,j)=>`<p>${esc(v[j+1]||'空白')} → ${i<0?missing(v[j+1]):j&&i===g.hit[0]?'同义重复':id==='s06'&&d==='r'&&i===2&&pendingTerm(id,d,E.form(v[j+1]))?'放下包袱（原记录）':concepts(id,d)[i][0]}</p>`).join('');
}
function showCoach(a){
 const {id,d,step}=a, lines=['请你先讲讲，这张牌会让你注意到故事里的什么？','你为什么这样理解？能指出一处画面细节吗？','如果换到建议位，有哪个小行动可以验证？'];
 draw(head('离线脚本陪练 · 不计分',label(id)+' · '+sideName(d))+art(id,d)+note(d==='r'?fieldnotes[id].r[0]:fieldnotes[id].u[0])+
 (step<3?`<h2>${lines[step]}</h2>`+go('coachNext',step===2?'对照课程':'我想好了')+link('coachEnd','直接看示范'):
 `<p>${fieldnotes[id][d][1][0]}。${fieldnotes[id][d][1][1]}</p><p>${fieldnotes[id].trap}</p><p>${roleNotes[id].advice}</p>`+btn('flash','换成无提示回想',id+'-'+d)+link('detail','结束陪练',id)));
}
