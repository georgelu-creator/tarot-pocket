// Separate, finite papers. Every displayed reserved item is bound to its original attempt.
const casesD=[
 ['校刊约好下周出刊。两位编辑各改了一版，印厂只收一份，谁都还没看对方版本。','s02','w05','p03'],
 ['少年宫合唱团刚换排练厅，有老成员失落，新成员又怕跟不上。下次排练只有四十分钟。','c05','s08','m14'],
 ['社区花圃多年靠一位志愿者照管。他要搬家了，三位邻居愿意帮忙，却还没有排值班表。','w10','p04','p06']
];
// The original three cases are immutable. All five new cases are held
// out, including the unpositioned one. Only an archived D unlocks D5.
const appliedHands=[
 ['河道巡查小组这周有两次临时加班。小岑还替同事顶了夜班，周六要不要再带新人出发？',
  ['p02','s04r'],'先讲处境，再用第二张回应。提出出发前需要核对的一件事。',
  '看两枚币如何周转，再看休息能否真正恢复。坚持或暂缓，都要交代排班和体力的依据。'],
 ['地方电台只剩一个播音室，直播与录播团队刚开始共用。两边的交班记录对不上。下一次碰面怎样谈？',
  ['w08r','s06','c02'],'三张无指定位置。用一个画面联想串起另外两张，说明可以试什么、还得问什么。',
  '可以从两人相对举杯开始谈交接，再用飞杖与渡船检视节奏和过渡期。不要擅自为三张牌规定时间顺序。'],
 ['字幕组正在合译一部纪录片。已经统一了术语，导演却说对白失去了各人的口气。接下来的一场戏怎样试译？',
  ['p03','c07r','s13'],'分别说明现状、阻碍和建议。逆位放在阻碍上，怎样改变你对第二张的判断？',
  '共同标准帮助合作，也可能过早收窄表达。可比较一段不同语气的译稿，再说明哪些用词不能随意更换。'],
 ['社区剧场只够排一部新戏。方案 A 是邀请青年导演从零创作，方案 B 是修改一部有演出记录的旧作。六周后要试演，如何比较？',
  ['m14','w11','s08r','w10','p07'],'把每条路线的当前发展和趋势连起来。比较两边各要承担的代价，给出会改变建议的条件。',
  '让节制把资源约束放在中心。把侍从与十杖连成一条线；另一边从束缚变化看到等待评估。趋势不能替剧场决定排期。'],
 ['旧街区互助厨房要不要恢复夜间供餐？过去由熟人轮值，停办前发生过一次公开争执。发起人希望新搬来的邻居也能参与。',
  ['p06','p04r','m17','c06','s03','w03','s09','c03r','m18','m20'],'先读中心与阻力，连起基础、过去和趋势，再区分发起人的态度、外界和担忧。覆盖十个位置，用两处相互制约的证据提出一次可核实的行动。',
  '先看分配和资源流动，再比较过去的熟人温情与新成员能否真正参与。区分发起人的失眠与外界信息，不能据此断定有人被排斥。用一次小范围试供和回访检验读法。']
];
function openTask(it){
 const j=it.n-3;
 if(j>=0){
  const [story,cards,ask,guide]=appliedHands[j];
  return {story,cards,ask,guide,index:j,layout:tableCases[j],free:j===1};
 }
 const [story,...cards]=casesD[it.n];
 return {story,cards,index:2,layout:tableCases[2],free:false,ask:'请结合三处图像提出解读、串起位置，并说明不能确定什么。'};
}
function openBoard(q){
 const {grid:cells,title,positions}=q.layout,cols=Math.max(...cells.map(x=>x[0]));
 const rows=q.cards.map((c,j)=>{
  const side=c.endsWith('r')?'r':'u',pos=q.free?'第 '+(j+1)+' 张':positions[j];
  return '<div style="min-width:0;grid-column:'+cells[j][0]+';grid-row:'+cells[j][1]+'"><img width="72" height="120" style="max-width:100%;height:auto;'+(side==='r'?'transform:rotate(180deg)':'')+'" src="assets/cards/'+c.slice(0,3)+'.webp" alt="'+label(c.slice(0,3))+'"><small style="display:block">'+pos+' · '+sideName(side)+'</small></div>';
 });
 return note(q.story)+'<h2>'+title+'</h2><div style="display:grid;grid-template-columns:repeat('+cols+',minmax(0,1fr));gap:5px;text-align:center">'+rows.join('')+'</div>'+
  list('放大各张牌',q.cards.map((c,i)=>'<p>'+(q.free?'第 '+(i+1)+' 张':positions[i])+' · '+label(c.slice(0,3))+'</p>'+art(c.slice(0,3),c.endsWith('r')?'r':'u')).join(''));
}
function topicSide(id){
 const group=chapters.find(t=>t.ids.includes(id)).ids;
 return group.indexOf(id)%2?'r':'u';
}
function stageSide(id,stage){
 const node=window.CourseLine.nodes[id],first=stage===node.stage;
 const prev=run('T'+node.topic)?.results.find(x=>x.kind==='recall'&&x.id===id);
 const mirror=(prev?.d||topicSide(id))==='u'?'r':'u';
 if(first)return mirror;
 const errors=Object.values(s.mistakes).filter(x=>x.id===id&&[1,4,5].includes(x.skill)).sort((a,b)=>b.at-a.at);
 if(errors.length)return errors[0].side;
 const sides=s.runs.flatMap(x=>x.results.filter(r=>r.id===id&&r.kind==='recall'&&r.terms?.some(Boolean)&&!r.assisted&&!r.outside).map(r=>r.d));
 const balance=sides.filter(d=>d==='u').length*2-sides.length;
 return balance?(balance>0?'r':'u'):(stage-node.stage)%2?topicSide(id):mirror;
}
// Old papers retain their original scenario, evidence and marks. New
// administrations keep the same family, so an exposed item cannot return.
const distinctScenes={
 'w12/1':['植物园想让盲人游客也能逛香草区。志愿者刚想到把气味做成路线，便带着第一版嗅闻盒去找人试用。要表现促使他动身的那个新念头，选哪处？','杖端的嫩叶是刚萌生的点子，马匹的动作则表现他已经出发。试用结果尚未得知。'],
 'm15/4':['他总以为晚餐只能参加推销会才能领。今天他第一次拿了餐券就走，门口也没人拦。哪处最能说明他用上了原有的离开余地？','松开的颈圈容得下抽身的动作。领餐后离开是一次具体尝试，不能推出往后再也不会受影响。'],
 'w08/3':['货轮已经看得清引航员手中的旗子，最后一段航道却还没走完。要表示快要抵达和已经靠岸之间的差别，该看哪里？','最低的杖接近地面却还在空中。目的地在眼前，最后一步仍未完成。'],
 'w13/0':['周五闭馆前，她把练了几个月的口琴曲吹给最后一排听，又把副歌改成大家都能跟着哼的一段。哪处细节能表达她愿意把喜欢的事传出去？','花面朝外，像把音乐送到听众面前。能跟着哼，仍由每个人自己选择。'],
 's03/2':['他删掉家里那段语音的开头与结尾，只留下父亲说“你从来没有帮过忙”的那一秒。要表现话落下那一刻的冲击，用哪处画面？','剑穿过红心，可以对应听到这句话的瞬间。它说明话的分量，不能证明父亲概括得对。'],
 'w14/3':['守林员退休多年，山道冲毁后，两支素有分歧的巡护队都愿意由他主持会面。哪处纹样能说明大家为什么认他这个人？','狮子在座椅靠背上，像多年积累的威信。愿意坐到一起，还不等于谈成修路方案。'],
 'm18/3':['排练结束，他没跟大家去吃夜宵，而是在空舞台又站了一会儿。那一刻他第一次想到，自己也许愿意从幕后走到台前。用哪处图像表现这个刚出现的念头？','水中生物只露出一部分，适合表示一个念头才进入意识。站上舞台试一试与决定转行仍有距离。']
};
const caseAt=it=>{
 const row=bank[it.id].cases[it.n],scene=distinctScenes[it.id+'/'+it.n];
 return it.recast&&scene?[row[0],...scene]:row;
};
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
// The item number is also its immutable scoring edition. Never present
// a different prompt to an already saved sheet or regrade a prior answer.
const appliedC=[
 ["w01","窑炉才点着，师傅却说这批器物已经烧成。按花色的元素，怎样纠正这句话？","火已点起，试烧刚开始","新芽只显示有了动能，成品还需要时间。","土已成形，可以交货","风已定向，规格敲定","水已交融，合作成熟"],
 ["w08","空中有风，远处有水。若给这张牌配音，哪种节奏更合主符号的元素和运动方向？","火线传递，连续推进","杖属火，多根杖同向飞行，适合表现接连推进。","风向多变，反复辩论","水面回旋，重温感受","土层沉积，缓慢成形"],
 ["c02","修复壁画时，两只器皿的颜色被换成了红色。要保留原花色的元素与相互性，旁白怎么写？","水在两人间流动，彼此回应","颜色不决定花色，两只杯的相对关系提示情感交流。","火从高处点燃，共同出发","风把约定写清，划定职责","土把财物交接，核清数额"],
 ["c08","有人把登山者当作追逐成绩的主角。回看被留下的花色，哪种提问更贴近这次出走？","水 · 什么已不能满足内心","离开的是杯阵，山路提供方向，问题仍指向情感满足。","土 · 哪笔投入接近收成","火 · 如何加快赶路速度","风 · 怎样证明论点成立"],
 ["s03","雨声很响，导演想让它独占画面。若保留刺穿中心的主符号，哪种冲突更贴花色与元素？","风 · 一句评语戳中了痛处","花色由剑指明。说话和判断能造成切身的痛。","水 · 两人相互承接情绪","土 · 周转资金暂时不足","火 · 两队争夺出场次序"],
 ["s06","渡船要重新装货，哪项改动会删掉本牌花色的主要依据？","卸下剑，失去风的标记","水域是环境，随船的剑才是识别花色的物件。","收起篙，失去火的标记","移走包裹，失去土的标记","擦去水纹，失去水的标记"],
 ["p07","农场主想用这幅图解释该不该再等一季。哪项记录最能检验本花色元素关注的事情？","土 · 比对工时与实际收成","带星的币指向可盘点的投入和产出，不能由画面断定来季丰歉。","水 · 比对家人对土地的感情","火 · 比对试种新品的热情","风 · 比对两种宣传的论点"],
 ["p02","海报只保留前景，背景的波浪被遮住了。哪组记录仍能从人物调度的花色得到支持？","土 · 两笔开支的先后安排","两枚币交替转动，资源调配的证据还在。","水 · 两段关系的亲疏变化","风 · 两份论证的逻辑矛盾","火 · 两支队伍的竞争意愿"],
 ["m01","小剧团借到了灯具、布景和排练场。若要演出这张牌的原型，下一个镜头是什么？","导演用现有道具做出试演","上下相接的动作和桌上的器物，把意念落实成操作。","导演闭门等候新的理解","评委按规则给成片打分"],
 ["m08","驯养员要让受惊的动物靠近检查台。哪种处理能同时保留人物和野兽各自的力量？","稳定自己的呼吸，逐步引导","接触狮口而无武器，强调有自制力的温和引导。","用围栏分区，明确场地规则","远离现场，独自搜集线索"],
 ["m12","调解暂时无进展。怎样让暂停发生这张大牌特别强调的变化？","互换立场，替对方讲述经历","倒悬与光圈把暂停和换视角连起来。","汇总证词，按比例分摊损失","试调预算，平衡两类开支"],
 ["m21","课程最后一天，哪项作业更像画中花环与四角合在一起的含义？","把各组作品编成完整展览","环形和四角提示整合与收尾。","抽一个陌生题目即兴出发","听取召集决定是否要加入"],
 ["p08","展板把工匠手边正在刻的那枚裁掉了，右侧和脚边都还在。要复原数字与练习的关系，应怎样补图？","补正在做的一枚，连成八枚","六枚列在一侧，脚边一枚，手边正在制作的一枚使总数为八，过程与成品同时可见。","补两枚已完工的，连成九枚","保留七枚，把空处当作停工","只留右边六枚，强调交付"],
 ["c05","舞台上用四只杯复原这张牌。三只已倒，身后只有一只立着。怎样修正才能保住原牌的数量和未尽资源？","身后再立一只，形成三倒两立","总数为五，补回的是仍可使用的部分，不能把它算进已失去的三只。","身前再倒一只，形成四倒一立","扶起一只倒杯，形成两倒两立","撤去身后那只，留下三只倒杯"],
 ["s11","画面只剩年轻人、剑与风动的衣角。若要把他改画成同花色下一阶，应作哪种变动？","让侍从骑马上前，变为骑士","立姿持剑、警觉观察对应侍从，接着才到骑乘行动的骑士。","让骑士坐上王座，变为王后","让王后改持令牌，变为国王","让国王下马观察，变为侍从"],
 ["p12","演员误把这张牌演成站着研究样品的侍从。保留币和谨慎气质，哪处改动能纠正阶位？","跨上停稳的马，演骑士","骑士的身份来自骑乘，马停下不代表退回侍从。","转向田野端坐，演王后","坐上石座发令，演国王","低头检查样品，演侍从"],
 ["w10","一位照护者把夜班交给亲属后，终于能休息，仍负责白天。哪条观察支持逆位的减负读法？","负担已分摊，责任仍有保留","夜班确实换了人，既有卸重又没有完全撒手。","工作换了名字，负荷仍相同","退出所有照护，责任已转出"],
 ["c04","读书会连发几次书单都没回应，这次她问能否旁听十分钟。现在能读到哪一步？","从封闭转向试探性接触","询问是开放的迹象，不能把试探直接读成决定。","从犹豫转向固定参加","从接触转向主动回避"],
 ["s02","负责人已经有两份完整报价，却把比价会第三次撤出日程。哪项细节支持逆位的僵持加深？","有可用信息仍回避比较","主动撤会使选择继续停滞，缺的并非第三份报价。","新报价改变了原先偏好","双方已经同意折中方案"],
 ["p04","器材室开放了两台相机外借，保留押金和归还日期。哪种逆位变化有实际依据？","从独占转向有限共享","借出是松动，押金与归期仍保留管理边界。","失去对器材去向的控制","把外借权重新收回内部"],
 ["w03","戏剧节的邀请已发到外地。若把等待回函这件事画成“看向已离开手边的行动”，应保留哪处？","水面上远行的船","船离开岸边，对应已送出的行动，还不能证明对方接受。","脚下所站的高地","握在手边的木杖"],
 ["c06","多年后邻居把旧院里的花送给故人。哪个细节能把念旧和此刻的赠予同时画出来？","递向另一人的花杯","杯里的花与递出的动作同时在场，单看旧院没有此刻的交换。","围住院子的屋墙","远处离去的人影"],
 ["s10","展厅已经封场，后续场地仍在洽谈。海报想画出未来可能有变化，哪处最适合留作微弱的希望？","地平线上的亮色","亮色在远方，表示有转机的余地，不能说明新场地已定。","贴近地面的人物","密集落下的宝剑"],
 ["p05","风雪夜里，临时住所的门还没试过。哪处能支持“可以去问问”，又不足以保证会被接纳？","透出灯光的窗户","窗光说明附近有可询问之处，画中没有获准进入的证据。","互相跟随的脚步","厚重凌乱的衣服"]
];
const stageProblems=[
 ["w04","戏班要拍下众人一起庆祝落成的时刻。保留哪个构图，才能看出行动有了安稳的落脚处？","四根杖围出迎宾的场地","四提供支撑，杖的行动有了阶段性的落点。","六根杖迎接凯旋的骑手","三根杖陪人远望海上的船","两根杖分列城墙的两端"],
 ["s01","法官在争辩前写下第一条判断标准。哪组结构线索能解释“先立一个清楚的判断”？","一把剑，风的起点","一表示起始，剑与风常指思辨。","一只杯，水的起点","一枚币，土的起点","一根杖，火的起点"],
 ["c03","合唱团演出后，三位成员相约庆祝。换掉哪个部分会使这幅图从分享喜悦转为共同施工？","把三只杯换成三枚币","保留三人的协同，花色从感受转向实作。","把三只杯换成三把剑","把三只杯换成三根杖","把三只杯换成两只杯"],
 ["p06","捐助人要检视实物分配是否均衡。看图时哪项能同时说明花色与数量？","六枚币，资源如何流动","实物的给与和接受由星币与分配动作支撑。","六把剑，判断如何过渡","六只杯，记忆如何传递","六根杖，赞誉如何出现"],
 ["s12","信使还在拼命赶路。若让他停下来主持评议，又保留原花色，哪条改编最直接？","持剑骑士改为持剑国王","坐骑承载疾行，国王承担裁断，同为宝剑。","持剑骑士改为权杖国王","持剑侍从改为持剑骑士","持剑王后改为圣杯王后"],
 ["p13","把画中人物变成同阶、通过倾听与情感容纳来照料他人的角色。应怎样换牌？","星币王后换成圣杯王后","保留王后的内在照料，物质滋养改为水的情感承接。","星币王后换成星币骑士","星币王后换成宝剑王后","星币王后换成圣杯国王"],
 ["m11","故事从冲突走向审视责任。这张大牌所在的叙事段，哪一站也在同一段？","倒吊人 · 换个角度再看","本课把 VIII 至 XIV 放在调整与考验一段，XI 与 XII 相邻。","战车 · 确定前进方向","审判 · 回应新的召唤"],
 ["m17","要把星星放回课程的大牌故事中，哪两站正好夹住这次重建信心的时刻？","高塔和月亮之间","XVI 之后是 XVII，再到 XVIII，信心和不确定可以先后出现。","隐士和正义之间","月亮和审判之间"]
];
const topicProblems={
 c05:[2,"馆藏录音修复时，六秒磁带已经化成粉。哪处痕迹最适合解释为什么这六秒只能标记缺失？"],
 p08:[0,"老师想知道新学徒的刀法有没有越来越稳。只留最近一件看不出来，画里哪一处提供了比对条件？"],
 w08:[3,"冲线裁判已抬手，电子计时板还没亮。看哪一处，能区分“眼看就到”和“已经落定”？"],
 s03:[1,"一整页评语里，她只记得父亲也说过的那句“你做不到”。要突出那一下为什么格外疼，选哪一处？"],
 m00:[2,"新来的船员还在说笑，同行的小伙伴已经拽他衣角了。暂不判断前方是否危险，哪里表现了这一下提醒？"],
 w01:[1,"店里空出一个时段，几个人都提了想法，只有一人当场认领试办。画里什么动作对应认领？"],
 c01:[3,"邻里互寄语音后，楼下多了孩子们自发办的故事会。要表现被关心以后萌发的事物，看哪里？"],
 s01:[0,"这份旧地图一直被当作标准，直到一项测量推翻了它。哪一处适合表现对既有权威的突破？"],
 p01:[3,"修路款到账，最难通行的那一段还要实地勘测。画里什么适合代指后面的难关？"],
 w02:[1,"旅行社列了五条线路，他决定自己带队试走第六条。哪处更像他接下了开路的活？"],
 w03:[0,"两年前寄出去的种子，今年第一次收到有人说发了芽。要表现努力仍有生命力，选哪处？"],
 w04:[2,"老队员站在入口挥动手中的彩带，新成员这才敢进场。看哪里最能抓住欢迎的动作？"],
 w06:[1,"领奖报道只给队长一个人加上了称号。哪一处能把荣誉归在这个人身上？"],
 c02:[0,"他们谈的明明是天气，却同时感到气氛一下热了起来。哪处最能表现这种超出礼节的火热？"],
 c03:[2,"伴奏刚到副歌，朋友们就跟着节拍旋转。若只画出跟拍的动作，应选哪里？"],
 c06:[3,"老房子拆迁前，她带走的只有一缕平常的花香。想强调童年的单纯欢喜，应看哪里？"],
 c09:[2,"藏家愿意让大家参观，却想把这份享受先留给自己。哪处姿势更适合这种保留？"],
 c10:[0,"一家人搬去各自的新家，仍有每年相聚的共同心愿。画面上什么把分散的好事联成一体？"],
 p02:[3,"当事人没有改预算，是上游运费时高时低。若只圈出外来的变化，选哪处？"],
 p03:[1,"评委已经看过设计图，下一项要检查石匠现场能否把纹样刻出来。应追踪画中哪一处？"],
 p06:[2,"一屋子人都来申请补贴，分配者此刻在关注谁？要判断注意落在哪个申请人身上，先看什么？"],
 p04:[1,"他同意公开账目，但随身那笔周转金仍不肯交给别人。哪处最像把财物贴身护住？"],
 p05:[3,"他们还没找到落脚处，先把仅有的干衣裹紧。只谈已经采取的自保动作，圈哪里？"],
 p07:[0,"园主暂时不追加肥料，先研究今年的挂果情况。如果重点是评估者此刻的专注，应看哪里？"],
 p09:[3,"她花了三周挑选刺绣图样，只为穿上自己喜欢的衣服。哪处比财物的多少更能体现审美？"],
 p10:[1,"老字号要教下一辈记账，第一次有人主动想接过账册。若看接班一方的回应，选哪里？"],
 w10:[0,"舞台调度要把结伴搬运改成独自承担。把哪处道具分给其他演员，画面的重担就会明显减轻？"],
 w05:[2,"乐手的分歧来自各自的流派。暂不看争执动作，画里哪些外观差别可以表现各自的背景？"],
 w07:[1,"电话、门铃和警报同一刻响起。要说明难题是一齐从外面涌来的，哪处最贴切？"],
 w09:[0,"比赛才开始，他以前受的伤就隐隐作痛。只找过往付出在身体上留下的证据，选哪里？"],
 s05:[2,"一名谈判者不再参与竞价。暂不判断输赢，哪件留在身后的东西能代表他放弃了角逐？"],
 s07:[3,"记者没在辩论台上争论，趁换场先离开会场。哪一处最能说明他走的方向？"],
 c04:[2,"同事把新样递过来，他说现在不想接。哪一处只说明此刻的姿势，不能据此说永远拒绝？"],
 c07:[0,"邀请函有一个亮眼的项目，主办单位和内容却都保密。哪处同时有吸引力和遮掩？"],
 s02:[3,"两个部门都想调他走，他决定本周先留在原岗位。哪处更能表示他暂时维持原处？"],
 s08:[1,"她已想好办法，但合同限定她不能直接发出指令。画中哪处对应动手受到的实际限制？"],
 s09:[2,"插画师想表现心事挤掉了休息，准备裁去画面下半部。裁掉哪个细节会让观众很难看出他刚离开睡姿？"],
 s04:[1,"排练暂停，指挥把注意放回一次呼吸。要借用一个主动收束心神的手势，选哪处？"],
 s06:[3,"船的路线还会变，但新住处的大概位置已经能辨认了。看哪里支持下一站初露轮廓？"],
 c08:[0,"她确定要离开现在的社团，还说不准下一个去处。天上哪个细节能表现清晰和模糊共存？"],
 s10:[3,"纠纷刚告一段落，调解员只说接下来也许能平静几天。哪一片背景适合谈平复而非重新开始？"],
 w11:[1,"大家都想知道新天线能做什么。要表现人物追着新发现看的神态，选哪里？"],
 c11:[0,"他本来要画一组静物，却发现准备用作道具的容器里有个小生命正和他对望。哪个局部让静物变成了一次相遇？"],
 s11:[2,"记者的警觉来自周围局势不断翻动。若用天气而非人物来表现变化，选哪处？"],
 p11:[1,"喧闹的展厅里，实习生看一枚样章看得忘记了时间。人物哪处神态能表现这种专注？"],
 p12:[0,"接班人答应亲自把修复件送到库房。画里哪样东西适合代表他接下的具体托付？"],
 c12:[2,"他愿意去道歉，又怕步子太急惊动对方。坐骑哪个动作最能表现收着力气接近？"],
 w12:[3,"勘探员很兴奋，但从未走过这片地貌。远处哪一处能说明新环境还要适应？"],
 s12:[2,"会还没散，他已赶着去宣布方案。要表现行动冲得太快，画里哪一步最明显？"],
 s13:[0,"她问完关键问题就停住，等证人自己说完。用哪一处手势能把发言机会让回去？"],
 c13:[3,"热线员认真听完哭诉，却不替来电者做决定。画里哪两种东西接触又各有界线？"],
 w13:[1,"这位负责人已经做了十年，仍坚持每季试一种新做法。手边什么最像仍能继续萌发的动力？"],
 p13:[2,"她把阅读角布置成一年四季都适合孩子安坐的地方。若用头顶的环境表现长期照料，选哪处？"],
 p14:[1,"仓库有足够物资，但要等有权限的人决定怎么调度。哪件手持物适合指向调配权？"],
 w14:[3,"开会时负责人注意到角落里传来轻响。若表现大局之外也有小动静，画里该往哪看？"],
 c14:[0,"一位同事还没说完，他就表示愿意继续听。手中哪个容器的状态更贴近这份接纳？"],
 s14:[3,"同一位仲裁员在听完新证词后改变了判断。座椅上哪种纹样适合表现观点也能蜕变？"],
 m01:[1,"每次演完小戏，观众的提问又成了下一场的素材。头顶哪种形状接得上这个往复过程？"],
 m02:[0,"两位口述者对同一天有相反记忆，档案员把两份证词并列保留。背景哪处最合适？"],
 m03:[2,"一片试验田要持续灌溉才能长起来。题目要找供给的来源，而非成熟的作物，看哪里？"],
 m04:[1,"协调人听完各方意见后拍板排期。要突出亲自行使决定权的动作，选哪处？"],
 m05:[0,"毕业典礼上，老师用大家都认得的手势送出祝福。画中哪一个动作对应这种传递？"],
 m06:[2,"两个专业都合适，真正让他心里发热的却只有一个。若看枝头的象征，哪处能表示这股渴望？"],
 m07:[3,"第一次独自外派后，她开始看见家乡之外的世界。若要指出已经离开的熟悉范围，圈哪里？"],
 m08:[2,"面对紧张的动物，她用柔软的引导带慢慢建立联系。哪处像把人和动物温和连起来的线？"],
 m09:[0,"维修员面对整座停电的剧场，只能先查近处的线路。哪处能同时提醒我们看得见和看得有限？"],
 m10:[3,"团队每周换岗，却一直保留同一本交接手册。四角的哪个细节最适合当作稳定的参照？"],
 m11:[1,"面试时两人背景不同，评委决定使用相同标准。哪一处能同时容纳分量不同的两方？"],
 m12:[2,"排练时导演刻意不比画动作，让演员自己摸索。画里哪处能象征暂时放下亲手干预？"],
 m13:[1,"原来的头衔不再能让他优先入场。哪里能看出象征身份的东西已经脱离原来的位置？"],
 m14:[3,"社团把训练量和休息调匀以后，新人渐渐有了起色。岸边哪处生命迹象适合比喻这种结果？"],
 m15:[0,"两家看似互相独立的店，其实都受制于同一份独家合同。画面上哪里能把两方的牵制追到一处？"],
 m16:[3,"突变发生后，负责人再也左右不了自己的去向。若只看人的身体状态，哪处显示失去掌控？"],
 m17:[1,"讨论陷入细枝末节，她决定离开桌边，站远些看全局。画里哪个小生命换了一个更高的视点？"],
 m18:[0,"夜行人把一块模糊的亮斑看成了熟人的脸。哪处最适合讨论形状与想象如何叠在一起？"],
 m19:[2,"第一次做出风筝的孩子笑着向大家展示。若找不用言语也能分享喜悦的表情和动作，圈哪处？"],
 m20:[1,"名单上念到自己的名字，他起身示意愿意承担新工作。哪处表现听到之后的主动回应？"],
 m21:[0,"纪录片的结尾回到了开头那条街，整段旅程这才合拢。哪个轮廓适合表现前后相接？"]
};
function transferQuestion(row,skill=3,side='u'){
 const [id,prompt,key,why,...wrong]=row;
 return {id,prompt,skill,side,answers:[key,...wrong].map(v=>[v,v===key,why])};
}
function cQuestion(i){
 if(i>=24)return transferQuestion(appliedC[i-24],i<40?3:i<44?4:5,i>=40&&i<44?'r':'u');
 const [id,prompt,key,why,...wrong]=fixedC[i];
 const opts=i<8?['火','水','风','土']:[14,15].includes(i)?['侍从','骑士','王后','国王']:[key,...wrong];
 return {id,prompt,skill:i<16?3:i<20?4:5,side:i>=16&&i<20?'r':'u',answers:opts.map(v=>[v,v===key,why])};
}
const titles={I:'入学诊断',A:'A · 正位闭卷',B:'B · 逆位闭卷',C:'C · 结构与迁移',D:'D · 独立解阵',D5:'D · 补测五种布局'};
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
 if(run(k)||s.book||s.heldBook)return false;
 if(k==='I')return true;
 if(k[0]==='T')return chapters[+k.slice(1)].ids.every(met);
 if(k[0]==='S')return chapters.slice(0,stageEnds[k[1]-1]).every(t=>t.ids.every(met));
 if(k==='D5')return reliable()&&ids.every(met)&&run('D')?.results.length===3;
 if(k.length===2){
  if(!ids.every(met))return false;
  const old=run(k[1]);if(!old)return false;
  if(k[0]==='M')return reliable()&&(!old.valid||old.results.some(r=>r.points!==3||!r.proof));
  const start=startDate(k[1]);
  return !!start&&reliable()&&now()-start>=(k[0]==='W'?7:30)*E.day;
 }
 return reliable()&&['A','B','C','D'].includes(k)&&ids.every(met);
}
const reusedPortrait=(id,d)=>s.history.some(e=>e.id===id&&e.side===d&&e.skill===1&&e.family==='portrait/'+id+'/'+d&&(e.mode==='recall'||e.mode==='test'||e.valid));
function exams(){
 if(s.heldBook){
  const b=s.heldBook,it=b.items[b.pos];
  const cards=b.identify?it.names:paperCards(b,it);
  if(needs('paper',b.k,cards))return;
  s.book=b;delete s.heldBook;if(save())return paper();
  return;
 }
 if(s.book)return paused();
 const exam=k=>{
  if(run(k))return btn('report',title(k)+'　查看报告',k)+
   (k==='D'||k==='D5'?note('已交卷 · '+run(k).results.filter(v=>openState(v,run(k).valid).phase).length+' 项待核，评阅可选'):'')+(k==='D'&&run(k).results.length===3?exam('D5'):'');
  const ready=allowed(k),until=waitUntil(k);
  const repeated=['A','B'].includes(k)?ids.filter(id=>reusedPortrait(id,k==='A'?'u':'r')).length:0;
  const showWait=until>now()&&ids.every(met)&&(k.length===1||run(k[1])&&(k[0]==='M'?run(k[1]).results.some(x=>x.points!==3||!x.proof):startDate(k[1])&&now()>=startDate(k[1])+(k[0]==='W'?7:30)*E.day));
  return (repeated?note(title(k)+'中有 '+repeated+' 张在翻卡或旧试卷中已做过同题。原答和图像辨认会保留，重复部分只计练习，可在换题补考中独立作答。'):'')+btn('begin',title(k)+(ready?'':showWait?' · 提示冷却中':' · 待开放'),k,'',ready?'':'disabled')+
   (showWait?note('刚看过相关内容。最早 '+new Date(until).toLocaleString('zh-CN')+' 可以独立作答。保留题还未使用。'):'');
 };
 draw(head('独立考试','从诊断到闭卷')+
 '<p>不确定从哪学？先用 6 张牌找起点。诊断可以遇到新牌，不计掌握，也不解锁练习。已经学过的内容可以直接测。</p>'+
 exam('I')+note('可暂停。查阅牌库、牌阵说明、速查表或解读后，本卷后续作答只计练习。')+
 list('答题和计分说明','<p>可分次作答，交整卷前不揭答案。暂停后可退出考试页，保留题一经展示就不再用于新卷。打字只用于客观回忆和开放作答，跳过保留未测。</p>')+
 list('主题小考 · 完成本主题后开放',chapters.map((_,i)=>exam('T'+i)).join(''))+
 '<h2>阶段考</h2><p>累计 13、41、57、78 张。正逆交错，首次阶段考换方向回忆。结构与情境抽测，未测项保留。</p>'+grid(stageEnds.map((_,i)=>exam('S'+(i+1))).join(''))+
 '<h2>期末</h2><p>完成 78 张初识后开放。A、B 各三场，每场 26 张。D 卷从双牌到十牌，每种布局各一题，可逐题暂存。交卷即可继续学习，自评和人工评阅可选，不计客观成绩。</p>'+list('补考与延迟卷怎么算','<p>首考、补考与延迟卷分开记录。看过答案或提示后，相关保留卷会等满 24 小时再开放。看过报告也会重新计时。只做辨认仍会使用这份试卷，回忆单列为未测。</p>')+link('home','回课程练习')+link('exams','刷新开放时间')+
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
  n:kind==='topic'?4+topicProblems[id][0]:n});
 if(k==='D'||k==='D5')return appliedHands.map((x,j)=>item(x[1][0].slice(0,3),x[1][0].endsWith('r')?'r':'u','open',3+j));
 if(k==='C')return E.shuffle(appliedC.map((x,j)=>item(x[0],cQuestion(24+j).side,'fixed',24+j)));
 if(k==='I')return E.shuffle(['c05','p08','w08','s03','m00','c02'].map((id,j)=>item(id,j%2?'r':'u','recall',6)));
 if(k[0]==='T'){
  const group=chapters[+k.slice(1)].ids;
  const old=E.shuffle(chapters.slice(0,+k.slice(1)).flatMap(t=>t.ids).filter(id=>met(id)&&!s.runs.some(r=>r.results.some(x=>x.id===id&&x.kind==='recall'&&x.n===5)))).slice(0,Math.min(2,12-2*group.length));
  return [...E.shuffle(group.concat(old)).map(id=>group.includes(id)?item(id,topicSide(id),'recall',0):item(id,topicSide(id)==='u'?'r':'u','recall',5)),...E.shuffle(group).map(id=>item(id,'u','topic'))];
 }
 if(k[0]==='S'){
  const group=chapters.slice(0,stageEnds[k[1]-1]).flatMap(t=>t.ids);
  const scenes=stageScenes.slice((k[1]-1)*2,k[1]*2);
  const turns=E.shuffle(reversalScenes[k[1]-1]).slice(0,2);
  const offset=(k[1]-1)*2;
  const structures=stageProblems.slice(offset,offset+2).map(x=>x[0]);
  return [...E.shuffle(group).map(id=>item(id,stageSide(id,Number(k[1])),'recall',Number(k[1]))),
   ...structures.flatMap((id,j)=>[item(id,'u','structure',offset+j),item(turns[j][0],'r','direction',turns[j][1])]),
   ...scenes.map(([id],i)=>item(id,'r','situation',19+i))];
 }
 const n=reserveIndex(k);
 return E.shuffle(k[0]==='M'?run(k[1]).results.filter(r=>!run(k[1]).valid||r.points!==3||!r.proof).map(r=>r.id):ids)
   .map(id=>item(id,n>=4?'r':'u','reserved',n));
}
function extraQuestion(it){
 if(it.kind==='situation'){
  const [id,prompt,keys,why]=stageScenes.find(row=>row[0]===it.id);
  if(it.id==='m21'&&it.recast)return {prompt:'接力队跑过了四段山路，最后一棒却停在离起跑点几十米的岔路。逆位要说整条路线还没接起来，圈哪处？',skill:5,spots:keys,answers:keys.map((j,i)=>[pins(id)[j][2],!i,pins(id)[j][4]+' 外圈回到起点才闭合。四段都有人跑，不代表接力已经回到了出发处。'])};
  return {prompt,skill:5,spots:keys,answers:keys.map((j,i)=>[pins(id)[j][2],!i,pins(id)[j][4]+' '+why])};
 }
 if(it.kind==='fixed')return cQuestion(it.n);
 if(it.kind==='topic'&&it.n>=4){
  const [target,prompt]=topicProblems[it.id];
  if(it.n!==target+4)throw Error('本题的图像依据与存档不符');
  const points=pins(it.id);
  return {prompt,skill:2,spots:[0,1,2,3],answers:points.map(([,,detail,,why],j)=>[detail,j===target,
   why+(j===target?'':' 题目要找的是「'+points[target][3]+'」。')])};
 }
 if(it.kind==='structure'&&it.n>=0){
  const problem=stageProblems[it.n];
  if(problem[0]!==it.id)throw Error('阶段题与存档不符');
  return transferQuestion(problem);
 }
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
// Only placement may present unfamiliar cards. A fallback recognition
// question must be answerable within the same completed lessons.
function paperCards(b,it){
 // All members of a comparison must be known, including alternatives
 // embedded in a stage task after importing a course without its v1 file.
 if(it.kind==='open')return openTask(it).cards.slice();
 if(it.kind==='structure'&&it.n>=0){
  return [
   ['w02','w03','w04','w06'],['s01','c01','p01','w01'],
   ['c03','p03','s03','w03','c02'],['p06','s06','c06','w06'],
   ['s12','s14','w14','s11','s13','c13'],['p13','c13','p12','s13','c14'],
   ['m07','m11','m12','m14','m20'],['m09','m11','m16','m17','m18','m20']
  ][it.n];
 }
 return [it.id];
}
function recognitionNames(id,k){
 const pool=ids.filter(x=>x!==id&&(k==='I'||met(x)));
 const near=E.shuffle(pool.filter(x=>x[0]===id[0]));
 const rest=E.shuffle(pool.filter(x=>x[0]!==id[0]));
 return E.shuffle([id,...near.concat(rest).slice(0,3)]);
}
function begin(k){
 if(!s.book&&run(k))return report(k);
 if(!allowed(k))return exams();
 const items=makeItems(k);
 for(const it of items){
  const q=extraQuestion(it);
  if((it.kind==='reserved'&&distinctScenes[it.id+'/'+it.n])||
     (it.kind==='situation'&&it.id==='m21'))it.recast=true;
  it.order=E.shuffle(Array.from({length:q?q.answers.length:4},(_,j)=>j));
  if(it.kind==='reserved')it.meanings=E.shuffle([0,1,2,3]);
  if(it.kind==='recall'){
   it.names=recognitionNames(it.id,k);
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
 return note('看这'+['','','两','三','四'][pair.length]+'条线索，写牌名和'+(d==='r'?'两处逆位变化。':'两个核心词。'))+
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
 // A course-only restore may have lost its *separate* legacy proof
 // of instruction. Keep the draft and prior locked answers; learning
 // during this attempt is a lookup, so the remaining work is practice.
 if(it&&b.k!=='I'){
  const cards=paperCards(b,it);
  if(b.identify&&it.names.some(x=>!met(x))){
   if(b.pick===undefined&&!it.names.every(met)){
    const replace=recognitionNames(it.id,b.k);
    if(replace.length===4){it.names=replace;if(!save())return}
   }
   cards.push(...it.names);
  }
  if(line.missing(cards,met).length){
   recordReference(b);s.heldBook=b;s.book=null;
   return needs('paper',b.k,cards);
  }
 }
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
  const hand=openTask(it);
  html+=openBoard(hand)+'<label>'+hand.ask+'<textarea maxlength="1800" rows="7"></textarea></label>'+go('paperOpen','锁定解读');
 }else{
  // Keep the full masked portrait for graduation. Training pairs do not
  // occur in the flash, makeup or delayed recall pools.
  const practice=kind==='recall'&&!b.identify;
  const delayed=practice||kind==='reserved'&&n%4&&!b.first&&!b.identify;
  if(delayed)html=html.replace('看图作答','根据细节作答');
  const spots=kind==='reserved'&&b.first&&b.cue===undefined?[0,1,2,3]:q?.spots;
  const visual=spots&&it.help[2]!=='文字辅助';
  if(!spots){
   const stageClues=[[2,3],[0,2,3],[0,1,3],[1,2,3]];
   const hints=b.k[0]==='S'?stageClues[n-1]||[2,3]:n===5?[0,1,2,3]:b.k==='I'&&n===6?[0,1,2]:[0,1];
   html+=delayed?recallView(id,d,practice?hints:n):art(id,d,true)+orientation(d);
  }
  if(q||b.first||b.identify){
   const story=b.identify?'这幅图是哪张牌？':b.cue!==undefined?'刚选的细节是「'+pins(id)[b.cue][2]+'」。它与本课哪条象征解释相连？':q?q.prompt:caseAt(it)[1]+(caseAt(it)[1].endsWith('？')?'':' 哪处画面细节最能呼应这段经历？');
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
  const base={id,d,family,kind,n,...v,previous:it.previous,...(it.recast?{recast:true}:{})};
  const at=v.recalledAt||v.at,help=v.help||aids(id,d,at);
  const priorRecall=kind==='reserved'&&v.outside&&[afterRecall,afterImage].includes(help[5]);
  const priorImage=priorRecall&&help[5]===afterImage;
  const independent=valid&&(!v.outside||priorRecall)&&kind==='reserved'&&!v.skipped;
  const aided=i=>!!(help[i]||!valid||v.outside&&!(i===2?priorImage:[0,1,4].includes(i)&&priorRecall));
  const recallFamily=kind==='recall'?family:kind==='reserved'&&n%4?'case-recall/'+id+'/'+n:'portrait/'+id+'/'+d;
  const reused=kind==='reserved'&&n%4===0&&reusedPortrait(id,d);
  const credit=independent&&!aided(1)&&!aided(0)&&!reused;
  const aidedCheckpoint=kind==='recall'&&k!=='I'&&(aided(0)||aided(1)||aided(4));
  if(kind!=='open'){nameShown(id);if(kind!=='fixed')expose(id,d,[1,2,4,5],'交卷解析')}
  const attempt={at,mode:'test',source:k,assessment:family};
  if(v.identified){
   const named=id===v.identified;
   if(k!=='I')log(id,d,0,family,'recognition',named,{at:v.at,assisted:aided(0)});
   return {...base,identified:v.identified,correct:named,points:0};
  }
  if(q){
   const correct=q.answers[v.choice]?.[1]===true;
   if(!v.skipped)log(id,d,q.skill,family,'recognition',correct,{at:v.at,assisted:aided(q.skill)});
   return {...base,correct};
  }
  if(kind==='open')return {...base,marks:[]};
  const g=E.grade(label(id),concepts(id,d),v.terms||[]);
  if(k!=='I'&&!v.skipped&&v.terms?.some(Boolean)){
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
   const row=caseAt(it);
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
  return {...base,g,points:kind==='reserved'&&!credit||aidedCheckpoint?0:g.points,assisted:kind==='reserved'&&!credit||aidedCheckpoint,proof,disputed};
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
   for(const card of openTask(row).cards){const id=card.slice(0,3);nameShown(id);expose(id,card.endsWith('r')?'r':'u',[1,2,4,5],'解阵报告')}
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
  const hits=choices.filter(x=>canCount(caseAt(x),x.choice)).length+concepts.filter(x=>x.concept===x.choice).length;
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
 const isOpen=k==='D'||k==='D5';
 if(isOpen)html+=openSummary(r);
 else html+=`<p>提示、重复或时间异常 ${rows.filter(x=>x.assisted&&!x.skipped&&x.terms?.some(Boolean)).length} 项，跳过或仅识别 ${rows.filter(x=>x.skipped||x.identified||x.g&&!x.terms?.some(Boolean)).length} 项。${k==='I'?'诊断用于找起点，不计毕业。':''}</p>`;
 if(k==='I')html+=startingPoint(rows);
 if(k==='D'&&rows.length===3)html+=note('旧卷只测固定三牌。其他布局与逆位应用未测，原分数保留。')+(run('D5')?btn('report','查看五种布局报告','D5'):allowed('D5')?btn('begin','接着测五种布局','D5'):'');
 if(/^[TS]/.test(k)){
  const sampled=rows.filter(x=>x.kind==='recall'&&x.terms?.some(Boolean)&&!x.assisted&&!x.outside&&![0,1,4].some(i=>x.help?.[i])&&r.valid);
  html+=note(['u','r'].map(d=>{
   const tested=sampled.filter(x=>x.d===d);
   return sideName(d)+'无提示回想 '+tested.filter(x=>x.g.points===3).length+' / '+tested.length+'，未独立测 '+(recall.length-tested.length)+' 张';
  }).join('。')+'。只显示这次抽测，不能代替延迟考核。');
 }
 html+=rows.map((v,j)=>{
  const {id,d,kind,n}=v;
  if(kind==='open')return openReport(v,j,r.valid,k);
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
   const [pin,scene,why,rule]=caseAt(v);
   if(v.help?.[2]==='文字辅助')part+=note('看过文字辅助。独立看图仍待测。');
   if(v.assisted&&v.terms?.some(Boolean))part+=note('原答已保留。有提示、同题重复、曾查看练习或设备时间异常时，只计练习。');
   part+=`<p>${scene}</p><p>选择 · ${pins(id)[choice]?.[2]||'未答'}　${pins(id)[choice]?.[4]||''}</p><p>对应解读 · ${pins(id)[v.concept]?.[3]||'未答'}。参考 · ${pins(id)[pin][2]}，${pins(id)[pin][3]}。${why}</p>`+
    (rule?note((rule.status==='both'?'另一条同样成立的依据 · ':'区分线索 · ')+rule.feedback):'')+
    (choice===undefined?'':note((canCount(caseAt(v),choice)?'图像吻合':'所选图像与本题焦点有区别')+' · '+(v.concept===undefined?'对应解读待测':v.concept===choice?'图像与解释相符':'所选细节更接近「'+pins(id)[choice][3]+'」')))+
    (v.disputed?note('本题有多种解读，图像依据待独立核对。'):'')+`<small>此前接触 · ${stamp(v.previous)}</small>`;
  }
  const outcome=v.skipped?'未测':v.identified?v.correct?'认对':'认错':q?v.correct?'符合':'待补':!v.terms?.some(Boolean)?'回忆待测':v.assisted?'练习 '+v.g.points+'/3':v.points+'/3';
  const lookup=!v.outside||v.skipped?'':v.help[5]===afterImage?' · 解释只计练习':v.help[5]===afterRecall?' · 后续选择只计练习':v.assisted?' · 查阅后':' · 查阅后练习';
  const skill=q?.skill??(v.identified||v.g&&!v.g.named?0:v.points<3?1:5);
  return list(`${j+1}　${label(id)} ${sideName(d)} · ${outcome}${lookup}`,part+btn('learn','回看原课',id)+link('review','换项补练',[id,d,skill].join('-')));
 }).join('');
 draw(html+btn('exams','返回考试')+link(isOpen?'today':'home','继续课程'));
}
function criteria(q){
 return ['核心义与方向','可见画面依据',q.free?'回应情境，不虚构牌位':'情境与位置',
  ['两张如何彼此回应','三张之间的联系','三牌之间的逻辑','两条路径与代价','十个位置的综合判断'][q.index],'边界与可选行动'];
}
// A verdict uses the original rubric, including its three nonzero checks.
// Never average away a missing boundary or treat a note as evidence of identity.
function openState(v,valid){
 const answer=!!v.answer?.trim()&&!v.skipped,eligible=answer&&valid&&!v.outside;
 if(!eligible)return {status:answer?'练习 · 不计独立解读':'未测',answer};
 const marks=v.marks,review=v.review||{};
 const verdicts=marks.map(m=>E.rubric(m.scores).pass);
 const split=marks.length===2&&verdicts[0]!==verdicts[1];
 const phase=!marks.length?'first':marks.length===1?'second':split&&!review.third?'third':'';
 const pass=split?review.third&&E.rubric(review.third.scores).pass:verdicts[0];
 const status=phase?{first:'开放题待评',second:'待复评',third:'结论有分歧 · 待第三次复核'}[phase]:
  (split?'复核后':'两评一致 · ')+(pass?'符合标准':'需要补练');
 return {answer,eligible,phase,pass:!phase&&pass,status,self:!!review.self};
}
function openSummary(r){
 const states=r.results.map(v=>openState(v,r.valid));
 const count=fn=>states.filter(fn).length;
 const pending=count(x=>x.phase),done=count(x=>x.eligible&&!x.phase);
 return note('已交卷 · 作答 '+count(x=>x.answer)+' / '+states.length+'　自评 '+count(x=>x.self)+' 项')+
  '<p>开放题待核 '+pending+' 项，已核 '+done+' 项，其中符合标准 '+count(x=>x.pass)+' 项。'+
  '评阅可选，自己学习可以直接继续课程。自评和人工记录均不改变客观成绩。</p>'+
  '<small>本机只记录评语和判断，无法核实评阅人身份。交给下一人前请先返回报告。</small>';
}
const markNames={first:'首评',second:'复评',third:'第三次复核',self:'个人自评'};
const markHint='五项各 0 至 2 分。总分至少 8 分，且核心义、画面依据和边界均不能为 0。';
function markDetails(m,names,who){
 const result=E.rubric(m.scores);
 return '<p><b>'+who+' · '+result.sum+' / 10</b> · '+(result.pass?'符合标准':'需要补练')+'</p>'+
  '<p>'+names.map((n,i)=>n+' '+m.scores[i]).join('，')+'</p><p>依据 · '+esc(m.why)+'</p>';
}
function openReport(v,j,valid,k){
 const q=openTask(v),names=criteria(q),state=openState(v,valid),review=v.review||{},key=k+'-'+j;
 const {phase,eligible}=state;
 let body=openBoard(q)+'<p>'+q.ask+'</p><p>原答 · '+esc(v.answer||'未作答')+'</p>';
 if(!eligible&&state.answer)body+=note(v.outside?'查阅后的解读只计练习。':'设备时间有变化，这次解读只计练习。');
 if(eligible){
  body+=review.self?link('selfCheck','回看我的自评',key):btn('mark',review.selfDraft?'继续个人自评':'个人自评',key+'-self');
  if(phase){
   const draft=review.draft?.phase===phase;
   body+=note(phase==='third'?'两次结论不同。请根据原答重新评五项，以第三次判断解决分歧。':'评阅时只看题目和原答。完成复评或必要的复核后，再显示先前评分和示例。')+
    btn('mark',(draft?'继续':'开始')+markNames[phase],key+'-'+phase);
  }else{
   const prior=v.marks;
   body+=note(markHint);
   if(!review.third&&prior[0].scores.join()!==prior[1].scores.join())body+=note('结论相同，分项差异已保留。');
   if(review.third)body+=markDetails(review.third,names,'复核结论');
   body+=list('查看两次评分及依据',prior.map((m,i)=>markDetails(m,names,i?'复评':'首评')).join(''));
  }
 }
 // A collapsed details element is still readable. Keep both prior marks
 // and the guide out of the document until the verdict is settled.
 if(!phase){
  const text=q.guide?note(q.guide):q.cards.map((c,i)=>'<p>'+q.layout.positions[i]+' · '+label(c)+'　'+roleNotes[c][['state','obstacle','advice'][i]]+'</p>').join('');
  body+=list('对照一种读法',text);
 }
 return list((j+1)+' · '+q.layout.title+' · '+state.status+(state.self?' · 已自评':''),body+link('table','回到这类布局补练',q.index));
}
function reviewRow(k,j){
 if(s.book||s.heldBook||!['D','D5'].includes(k)||!Number.isInteger(j))return;
 const r=run(k),v=r?.results[j];
 if(v?.kind==='open'&&openState(v,r.valid).eligible)return v;
}
function selfCheck(k,j){
 const v=reviewRow(k,j),entry=v?.review?.self;
 if(!entry)return exams();
 const names=criteria(openTask(v));
 const tips=['逐张核对方向，哪处解释会随方向改变？','指出画面里支持判断的物件或动作。','把判断放回原问题，只使用题目给出的位置。','说明牌与牌之间的关系，避免只列关键词。','加上一个无法断言的部分和一个可选行动。'];
 const next=tips.filter((_,i)=>entry.scores[i]<2);
 draw(head(title(k)+' · 第 '+(j+1)+' 题','我的自评')+note('个人复盘，不代替他人评阅，不计入客观成绩。')+
  '<p>原答 · '+esc(v.answer)+'</p>'+markDetails(entry,names,'自评')+
  (next.length?note(next.join(' ')):note('下次换一个问题，试着不看提示说出图像依据。'))+
  go('today','继续课程')+link('report','返回答卷报告',k));
}
function canMark(v,phase){
 return v&&(phase==='self'?!v.review?.self:!!phase&&phase===openState(v,true).phase);
}
function formMark(){
 const values=Array.from(root.querySelectorAll('select'),x=>x.value===''?null:Number(x.value));
 const why=root.querySelector('textarea')?.value;
 if(values.length!==5||!values.every(n=>n===null||Number.isInteger(n)&&n>=0&&n<=2)||typeof why!=='string'||why.length>480)return;
 return {scores:values,why};
}
function mark(j,k,phase){
 const v=reviewRow(k,j);
 if(!canMark(v,phase))return exams();
 const q=openTask(v),self=phase==='self',slot=self?'selfDraft':'draft';
 for(const c of q.cards)nameShown(c.slice(0,3));
 if(!save())return;
 const draft=v.review?.[slot];
 draw(head(title(k)+' · 第 '+(j+1)+' 题',markNames[phase])+
  note(self?'只用来找出下一步要练的地方，不计入他评或客观成绩。':'只根据原答评分。本机不验证身份，请勿代填或自行重复评分。')+
  openBoard(q)+'<p>'+q.ask+'</p><p>原答 · '+esc(v.answer)+'</p>'+
  '<p>0 为缺失或错误，1 为部分合理，2 为具体可核。接纳有图像依据的不同读法。</p>'+note(markHint)+
  criteria(q).map(x=>'<label>'+x+'<select><option value="">待评</option><option>0</option><option>1</option><option>2</option></select></label>').join('')+
  '<label>具体依据<textarea rows="4" maxlength="480"></textarea></label><small role="status">草稿保存在本机，提交后锁定。</small>'+
  go('markSave',self?'保存个人自评':'锁定'+markNames[phase],k+'-'+j+'-'+phase)+link('report','稍后核对',k),{menu:false});
 const record=()=>{
  const data=formMark();
  if(!data||!canMark(v,phase))return;
  (v.review||={})[slot]={...data,phase};
  save();
 };
 root.querySelectorAll('select').forEach((el,i)=>{el.value=String(draft?.scores[i]??'');el.onchange=record});
 const why=root.querySelector('textarea');why.value=draft?.why||'';why.oninput=record;
}
function markSave(k,j,phase){
 const v=reviewRow(k,j),data=formMark();
 if(!canMark(v,phase)||!data)return;
 const {scores}=data,why=data.why.trim();
 if(scores.includes(null)||!why)return window.TP.toast('请逐项评分并写明具体依据');
 const review=v.review||{},entry={scores,why},self=phase==='self';
 delete review[self?'selfDraft':'draft'];
 if(self)review.self=entry;
 else if(phase==='third')review.third=entry;
 else v.marks.push(entry);
 if(Object.keys(review).length)v.review=review;
 else delete v.review;
 if(save())return self?selfCheck(k,j):report(k);
}
