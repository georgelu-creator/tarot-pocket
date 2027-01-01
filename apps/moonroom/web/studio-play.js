// Independent practice. Store only skill, variant and progress, never free text.
window.StudioPlay=({face,button,primary,icon,esc,label,bridge,roleNotes})=>{
  const cues={};
  for(const line of `
m00 轻便行囊 仰望天空 迈步向崖边
m01 两手连成一线 桌上四件器物 一手指向地面
m02 端坐黑白柱间 帘后隐约有水 衣袍遮住卷轴
m03 流水润泽田地 麦穗连成一片 麦粒日渐饱满
m04 方正石座 袍下铠甲 手握领地与权杖
m05 长者面对后辈 两人姿态一致 脚下交叉的钥匙
m06 两人之间无遮挡 天使庇护两人 分立两树前
m07 两兽分列车前 黑白兽共拉一车 城墙已在身后
m08 慢慢合拢狮口 靠近狮齿 花环牵狮
m09 独立山巅 灯只照亮近处 高举灯中星
m10 圆轮转回原处 身影一升一降 轮转身仍稳
m11 秤盘随重量起落 共用一杆秤 持秤也持剑
m12 单脚悬挂 头脚颠倒 双手收在身后
m13 王冠落地 黑旗开出白花 骑者渐行渐远
m14 双杯互注 水流细而连贯 兼踏水陆
m15 同系一环 尾端葡萄与火焰 锁链圈住脖颈
m16 闪电击塔 塔顶崩离 墙内透出火光
m17 夜里明亮的大星 细流润泽土地 坦身立在岸边
m18 朦胧的双塔 水里冒出怪影 犬狼齐鸣
m19 阳光洒遍画面 向日葵越墙 孩子张开双臂
m20 号角打破沉寂 旧身影重现 人们举臂
m21 花环合拢 四种生灵共聚 两端丝带相接
w01 云里忽然伸出手 离枝仍有新芽 通往远堡的路
w02 掌中地球仪 眺望远岸 一杖固定一杖可动
w03 船驶向远方 岸上等候回音 立杖望海
w04 立杖构成门槛 高举花束 门内有人相迎
w05 同时举杖 木杖半空相撞 姿势各不相同
w06 骑手戴月桂 桂冠随杖前移 挺身走在前面
w07 脚下小块高地 斜举长杖在身前 寡不敌众仍站立
w08 斜飞向前 天空没有阻挡 前后错开的木杖
w09 负伤仍站立 回头侧望 木杖排成围栏
w10 背被压弯 运到前方房屋 十杖挤在一双手
w11 抬头端详手杖 沙地冒出绿色 双手扶杖还未动
w12 马前蹄抬起 红羽迎风飞扬 陌生沙丘在前
w13 挺身端坐 向日葵引人注目 脚边黑猫安卧
w14 目光望向远方 狮子王座 扶着长叶的杖
c01 杯水刚漫出 摊开手掌 杯水汇入池塘
c02 彼此举杯 双蛇交缠 各执一杯
c03 三人围成一圈 丰收果实齐聚 同伴举杯祝贺
c04 双臂交在胸前 已有三杯也提不起劲 又递来第四杯
c05 三杯倾倒 黑袍人低头 身后两杯仍立
c06 旧院里的童年 院墙围成小天地 大孩子递花
c07 云端浮杯 七杯七种景象 云中珠宝看得见摸不着
c08 背对杯子 月下还有长路 杯子完好也留不住人
c09 身后满排金杯 逐一陈列的收藏 抱臂安坐
c10 一家人相拥欢舞 身后家园 彩虹连起十只杯
c11 注意杯口小动静 鱼突然冒出来 仿佛和鱼交谈
c12 白马缓步靠近 举杯向前 头盔生翼
c13 坐得离水很近 长久凝视杯子 杯盖紧闭
c14 浪起仍端坐 一手杯一手杖 船鱼起伏手中杯稳
s01 剑身在山前突出 剑锋划分两边 剑尖穿过王冠
s02 双剑交叉 双手各执一剑 布带遮眼
s03 利剑刺心 云层挤满天空 剑尖向两侧分开
s04 骑士平躺 双手合起 墙上三剑排列
s05 赢得剑却失去同伴 地上散落的剑 两人背身走远
s06 船离旧岸 带剑同行 有人替乘客撑船
s07 绕到营地侧面 只取五剑 回头却往外走
s08 布带缚身 双眼被蒙 剑间留有空隙
s09 夜里惊坐掩面 九剑层层排列 身在床上仍紧绷
s10 十剑尽落 全身伏地 远方露出新天光
s11 侧过脸望向一旁 望向动静来处 云翻风起仍握剑
s12 俯身出发 马腿全速伸展 人马同望一处
s13 端坐神情沉静 摊手示意交谈 另一手竖剑
s14 正面端坐 剑身笔直有序 王冠下握有裁决权
p01 手心送来星币 花园等待播种 石路通往拱门
p02 左右各托一币 八字绳回环 海船随浪起落
p03 三人各有分工 工匠刻出花纹 一起对照图纸
p04 抱紧胸前星币 头脚都被星币护住 两脚压住星币
p05 雪中衣衫单薄 隔窗望见暖光 两人相伴前行
p06 钱币从手中落下 下方摊开手掌 另一手秤量
p07 枝叶尚在生长 倚着工具端详 星币挂满枝头
p08 手上又刻一枚 俯身细看线条 成品排在身旁
p09 独立果园 葡萄累累 鸟安栖腕上
p10 几代人栖身拱门 老人与孩子同院 星币遍布庭院
p11 捧起新星币端详 山野辽阔只看一处 双手托稳星币
p12 马匹前蹄着地 田垄一道接一道 带星币来到田边
p13 星币安放膝头 身旁花木常盛 兔子有草木庇护
p14 一手握权杖 葡萄结满藤蔓 王座的公牛坚实有力
`.trim().split('\n')){
    const [id,...parts]=line.split(' ');cues[id]=parts;
  }
  const names={match:'画面配对',situation:'换个故事',position:'换位解读'};
  const skills={match:'图像与关键词',situation:'辨认情境',turn:'辨别正逆位',position:'分清牌位'};
  const forms=[
    ['现状 · 阻碍 · 建议',['state','obstacle','advice'],'眼前的情况、让它卡住的原因，以及可以试的一步。'],
    ['阻力与对策',['obstacle','advice'],'同一个困局，先辨认哪里受阻，再找一件能改变它的事。'],
    ['处境与行动',['state','advice'],'描述眼下的事实和提出下一步做法，分别需要怎样说？']
  ];
  const roles={state:'现状',obstacle:'阻碍',advice:'建议'};
  const titles={state:'现在发生了什么',obstacle:'什么让人停在原地',advice:'下一步可以怎么做'};
  const weak=info=>Object.keys(skills).filter(k=>info.debt?.[k]).sort((a,b)=>info.debt[b]-info.debt[a]);
  const preferred=info=>weak(info)[0]||(!info.turned&&!info.pairs?'match':!info.turned?'turn':!info.positions||info.lastGame==='situation'?'position':'situation');
  const reorder=(n,seed)=>Array.from({length:n},(_,i)=>(seed+(seed%2?n-i:i))%n);
  function get(id,s){
    const examples=window.FreshCases[id];return examples[(s.variant||0)%examples.length];
  }
  // Each cycle exhausts the pool. After an error, revisit the same idea in a
  // different scene on a later day. Leave at least one other story before repeating.
  function select(id,info,s){
    if(s.variant!==undefined)return;
    const pool=window.FreshCases[id],n=pool.length;
    const seen=(info.seenCases||0)&((1<<n)-1);
    const remaining=pool.map((_,i)=>i).filter(i=>!(seen&(1<<i)));
    const candidates=remaining.length?remaining:pool.map((_,i)=>i).filter(i=>i!==info.recentCase);
    if(!remaining.length)info.seenCases=0;
    const priority=i=>{
      if(!s.review)return 0;
      const scores=info.errors||[];
      const fresh=pool.some((q,k)=>k!==i&&q.word===pool[i].word&&scores[k]>0);
      return (fresh?30:0)+(scores[i]||0);
    };
    // Stable order within a cycle, even on a resumed or retried lesson.
    candidates.sort((a,b)=>priority(b)-priority(a));
    s.variant=candidates[0];
    info.recentCase=s.variant;
    info.seenCases|=1<<s.variant;
  }
  function remember(info,s){
    if(s.variant===undefined)return;
    const failed=s.phase==='situation'?s.slips>0:s.phase==='drill'?!!(s.missed&4):!!s.missedCase;
    const scores=(info.errors ||= []),i=s.variant;
    scores[i]=failed?Math.min(20,(scores[i]||0)+1):Math.max(0,(scores[i]||0)-1);
  }
  // Every place in every layout is tested before a combination repeats.
  // Adjacent exercises always differ in which question they ask.
  const agenda=[[0,0],[1,0],[2,1],[0,1],[1,1],[2,0],[0,2]];
  function slot(info,s){
    const [form,index]=agenda[(info.positions||0)%agenda.length];
    const [name,keys,lead]=forms[form],target=keys[index];
    return {name,keys,lead,target};
  }
  function options(id,info,first=false){
    const focus=preferred(info);
    const text={...names,turn:'练正逆位与应用'};
    const context=weak(info).length?'再练一练「'+skills[focus]+'」，上次这里不太熟。':
      ({match:'看图找出三个关键词。',turn:'试着分清同一张牌的两种变化。',position:'把同一张牌放到不同位置，看看哪一句该跟着变。',situation:'换一件事，再认一次这张牌。'})[focus];
    return `<div class="studio-choices"><small>${context}</small>${button('play',text[focus]+icon('arrow'),first?'study-primary':'study-review',id+':'+focus)}
      <div class="studio-alts">${Object.keys(text).filter(k=>k!==focus&&(k!=='turn'||!info.turned)).map(k=>button('play',text[k],'study-link',id+':'+k)).join('')}</div></div>`;
  }
  function picture(id,html){
    return `<div class="studio-demo studio-cue">${face(id)}<div>${html}</div></div>`;
  }
  function render(id,s,info){
    const items=bridge(id),type=s.phase,done=s.solved,wrong=s.wrong;
    const nav=`<div class="study-head">${button('journey',icon('back')+'旅程','study-link')}<h1>${label(id)}</h1><small>${names[type]}</small></div>`;
    let content='',note='';
    if(type==='match'){
      const count=items.filter((_,n)=>s.mask&(1<<n)).length;
      const left=reorder(3,s.seed),right=reorder(3,s.seed+1);
      const stack=(order,side)=>order.map(i=>{
        const key=side+i,matched=!!(s.mask&(1<<i)),selected=s.selected===key;
        const text=side==='c'?cues[id][i]:items[i][0];
        return button('linkCue',(matched?'✓ ':'')+esc(text),'cue-tile'+(matched?' linked k'+i:selected?' active':''),key,
          `aria-pressed="${selected||matched}" ${matched?'disabled':''}`);
      }).join('');
      content=`<h2>画里的哪一处，让你想到这个词？</h2>${picture(id,`<small>已连对 ${count} / 3</small><p>点一处细节，再点一个词。也可以先选词。</p><div class="cue-dots">${items.map((_,i)=>`<i class="${i<count?'lit':''}"></i>`).join('')}</div>`)}
        <div class="cue-grid"><div>${stack(left,'c')}</div><div>${stack(right,'w')}</div></div>`;
      note=wrong?'「'+items[s.other][0]+'」更贴近「'+cues[id][s.other]+'」。再看看「'+cues[id][s.focus]+'」。'+items[s.focus][1]:
        count?items[s.focus][0]+' · '+items[s.focus][1]:'';
    }else if(type==='situation'){
      const q=get(id,s);
      content=`<h2>${esc(q.ask)}</h2>${picture(id,`<p>${esc(q.scene)}</p>`)}
        <div class="play-answers">${reorder(q.options.length,s.seed).map(i=>button('playChoice',esc(q.options[i]),'study-choice'+(done&&i===q.correct?' good':wrong&&s.choice===i?' miss':''),i,done?'disabled':'')).join('')}</div>`;
      note=wrong||done?(wrong?(s.choice===q.extra?q.miss:q.other)+' ':'')+q.why+' '+items[q.word][0]+' · '+items[q.word][1]:'';
    }else{
      const {name,keys,lead,target}=slot(info,s);
      const lesson=roleNotes[id];
      const reverse=Math.floor((info.positions||0)/agenda.length)%2===1;
      const prompt=reverse?`<small>${roles[target]}位</small><p>${titles[target]}？哪句话回答了这个问题？</p>`:
        `<small>这句话放在哪一位？</small><p>${esc(lesson[target])}</p>`;
      const indexes=reverse?reorder(keys.length,s.seed):keys.map((_,i)=>i);
      content=`<h2>${name}</h2>${picture(id,prompt)}<p>${lead}</p><div class="${reverse?'play-answers':'position-slots'}">${indexes.map(i=>{
        const k=keys[i],text=reverse?esc(lesson[k]):`<span>${i+1}</span><b>${roles[k]}</b>`;
        return button('playChoice',text,(reverse?'study-choice':'place-card')+(done&&k===target?' correct good':wrong&&s.choice===i?' incorrect miss':''),i,done?'disabled':'');
      }).join('')}</div>`;
      if(done||wrong)note=done?'同一张牌，位置一换，问题也跟着换。':'你选的是「'+roles[keys[s.choice]]+'」，回答的是「'+titles[keys[s.choice]]+'」。这里要看「'+titles[target]+'」。';
      if(done)content+=`<div class="role-read">${keys.map(k=>`<p><b>${roles[k]}</b> ${esc(lesson[k])}</p>`).join('')}</div>`;
    }
    const advance=type==='match'?'换个故事试一试':type==='position'?'再换一个位置':'再来一个故事';
    const length=type==='position'?agenda.length:window.FreshCases[id].length;
    const next=type==='match'||(s.series||1)<length;
    return nav+`<div class="studio-page practice-board">${content}<div class="match-response ${wrong?'miss':''}" role="status">${esc(note)}</div>
      ${done?(next?primary('playNext',advance)+button('playDone','结束练习 · 看小结','study-link'):primary('playDone','看看这轮练习')):button('journey','稍后继续','study-link')}</div>`;
  }
  function act(id,info,s,action,value){
    if(!names[s.phase]||s.solved)return false;
    if(s.phase==='match'){
      if(action!=='linkCue'||!/^[cw][012]$/.test(value)||(s.mask&(1<<value[1])))return false;
      s.wrong=false;
      if(!s.selected||s.selected[0]===value[0]){
        s.selected=s.selected===value?'':value;
        return true;
      }
      s.other=Number((value[0]==='w'?value:s.selected)[1]);s.focus=Number((value[0]==='c'?value:s.selected)[1]);
      if(s.selected[1]===value[1])s.mask|=1<<s.focus;
      else s.wrong=true;
      s.selected='';s.solved=s.mask===7;
    }else{
      const spec=slot(info,s),i=Number(value);
      if(action!=='playChoice'||!Number.isInteger(i)||i<0||i>=(s.phase==='situation'?get(id,s).options.length:spec.keys.length))return false;
      s.choice=i;s.solved=s.phase==='situation'?i===get(id,s).correct:spec.keys[i]===spec.target;
      s.wrong=!s.solved;
    }
    if(s.wrong)s.slips=Math.min(20,(s.slips||0)+1);
    return true;
  }
  return {options,slot,get,select,remember,render,act,weak,preferred,skills,cues,names,picture};
};

// Every scene contains two defensible readings. The question selects a moment,
// never a "best card" for the person or for the story as a whole.
window.MemoryPractice=({order,learned,progress,deck,face,label,bridge,button,primary,icon,esc,suits,save})=>{
  const stories=[
    {pair:['c05','p08'],cases:[
      ['陶艺展落选，老师愿意借窑让她再试。她把退件信读了又读，后来才去做样杯，每次只调一点釉的浓度。',
       ['哪一刻她还没顾上老师的好意？','把退件信读了又读','目光停在落选上，像看着倒下的杯子，老师借窑的提议还在身后。'],
       ['怎样看出她在摸索釉色？','每次只调一点浓度','改一点再烧一只，就像工匠逐枚雕刻，前后有了可以比较的样品。']],
      ['他一直回放比赛失误的那一秒，没点开队友发来的邀约。第二天，他逐次调整跑动时的落脚点。',
       ['哪处表现出失误还占着他的注意？','反复回放失误那一秒','他眼里只有那一秒，队友的邀约像身后还立着的杯子。'],
       ['哪处显示他正用身体找出改法？','逐次调整跑动时的落脚点','每一趟都微调一个动作，和工匠逐枚刻制一样，凭一次次尝试来校准。']],
      ['旧手稿泡坏了，朋友送来一份复印件。她捧着湿纸坐了很久，后来一页页试着调整扫描的明暗。',
       ['哪处看出她一时还放不下原件？','捧着湿纸坐了很久','视线留在湿纸上，复印件像身后的两只杯，提供了另一条路。'],
       ['她怎样一点点恢复字迹？','一页页调整扫描的明暗','把前后两页拿来比，和工匠对照身旁的成品一样，能看到哪一笔更清楚。']]
    ]},
    {pair:['p08','w08'],cases:[
      ['天幕换景出了问题。幕布师反复校准每道褶的宽度。尺寸刚确定，灯光、音效、场务就接连回了就绪的手势。',
       ['哪处在改进同一门手艺？','反复校准褶的宽度','每一道褶都要仔细量，像工匠手边一枚接一枚的刻痕。'],
       ['哪处说明几个环节接上了？','几组人接连打出手势','手势从一组传到下一组，像前后错开、同向飞行的木杖。']],
      ['修复师逐格修正旧胶片的颜色。样片送出十分钟，场地确认、海报定稿、售票通知都来了。',
       ['哪里能看出修复的细致？','逐格修正胶片的颜色','工匠低头看手上的成品，修复师也要把每一格的色差校好。'],
       ['哪里看得出放映筹备突然提速？','十分钟内接到三件通知','关注通知之间的间隔，三件事像空中的杖一样接连向前。']],
      ['他为手偶的关节换了好几次线，每次都试试能不能弯。成品一亮相，几所学校当晚就接连来约演。',
       ['哪一点说明他在试材料？','每次换线都试着弯一弯','他一次只换一处，紧盯动作的变化，像工匠细看手上那枚星币。'],
       ['哪一点说明邀约来得很快？','几所学校当晚就来约演','从亮相到接连约演，时间短，方向一致，像八根飞杖快要落地。']]
    ]},
    {pair:['c05','s03'],cases:[
      ['听到“这次巡演不带你”，她握着的水杯一抖。回家后，她盯着作废的车票，没留意另一支乐队的邀请。',
       ['哪一幕里她的目光还留在失去的机会？','盯着那张作废的车票','车票失效已成事实，另一个邀请仍在，像倒下的三只杯和身后的两只杯。'],
       ['哪一刻最能看出那句话的冲击？','听见消息时手中的杯子一抖','一句话和身体的反应同时出现，像剑锋刺入心形的那个瞬间。']],
      ['撤展时，策展人说“你的作品和主题无关”，他鼻子一酸。整晚他只翻着撤展通知，没看到邻馆发来的档期。',
       ['哪处显示他还没顾上另一种可能？','整晚只翻着撤展通知','撤展让人难受，可邻馆还有档期。黑袍人身后也有还立着的杯子。'],
       ['哪处能看出评价落在他心上的那一下？','听到和主题无关时鼻子一酸','说出口的评语像穿心的剑，话音刚落，鼻子已经酸了。']],
      ['旧搭档宣布要另组一队，她的笑僵了一下。散会后她一直坐在两人以前的座位前，没听到旁边有人叫她入组。',
       ['哪处让她错过了身边的招呼？','散会后一直守着旧座位','目光留在失去的搭档那里，身边的邀请像黑袍人背后的两只杯。'],
       ['哪处显出听到决定时的难受？','宣布另组一队时笑容僵住','笑容僵在决定传来的那一刻，像剑刺进心形的一下。']]
    ]},
    {pair:['m00','w08'],cases:[
      ['第一次进社区剧团，她没定角色就去试戏。试完不到一小时，排期、剧本和排练通知陆续传到手机上。',
       ['从哪一处能看出她愿意试未知的事？','没定角色就去试戏','像仰头迈步的青年，前路还有未知，先试才知道适不适合。'],
       ['哪一处显示剧团已经运转起来？','一小时内陆续收到三份消息','剧本、排期、通知已在传递，像一列飞向落点的木杖。']],
      ['他从没做过广播，带着一段街声去参加开放麦。录完不到半天，剪辑、审听和上架都排好了。',
       ['哪件事显出他愿意先迈入陌生领域？','带着街声去参加开放麦','只带一段录音就去试，像青年带着轻便的行囊走向未知。'],
       ['哪一处让人看见制作的节奏？','半天内排好几段后续工作','剪辑之后紧接审听和上架，像八根杖朝着同一个方向在飞。']],
      ['她头一次坐夜船，没查小岛有什么就买了票。刚上岸，朋友传来地址，车到了，船屋也回了房号。',
       ['哪里能看出她把未知留给旅程？','没查岛上有什么就买票','和抬头望向远处的青年一样，她对没走过的路充满好奇。'],
       ['哪一段让人感觉接应很顺畅？','地址、接车和房号接连落实','接应一环接一环，像八根杖前后错开，去路通畅。']]
    ]}
  ];
  const kinds={image:'看图认词',sign:'花色与数字',twins:'分清两张牌'};
  const available=kind=>{
    if(kind==='twins')return stories.filter(s=>s.pair.every(learned));
    return order.filter(k=>learned(k)&&(kind!=='sign'||k[0]!=='m'));
  };
  const ready=kind=>Object.hasOwn(kinds,kind)&&(!!progress.memory?.[kind]?.live||available(kind).length>=(kind==='twins'?1:2));
  const roll=n=>Math.floor(Math.random()*n);
  function shuffle(items){
    const a=items.slice();
    for(let i=a.length-1;i>0;i--){const j=roll(i+1);[a[i],a[j]]=[a[j],a[i]]}
    return a;
  }
  const rank=id=>deck[id].number==='Ace'?'一（王牌）':deck[id].number;
  const fields=[
    ['花色',k=>deck[k].suit,'看手里或身边反复出现的图案。这是哪种花色？'],
    ['元素',k=>deck[k].element+'元素','按刚才学过的花色，这张牌和哪个元素相连？'],
    ['数字或人物',rank,'画中的数字或人物是哪一个？']
  ];
  const groupFor=pair=>stories.find(o=>o.pair.every((id,i)=>pair[i]===id));
  const exclusive=(k,ids)=>bridge(k).filter(([word])=>!ids.some(j=>j!==k&&bridge(j).some(([other])=>word===other)));
  const pairsFor=ids=>fields.filter(([,fn])=>new Set(ids.map(fn)).size>=2);
  // Only small indices and card IDs are persisted, inside the existing study store.
  // A visit or a correction cannot advance a lesson, recall streak or a badge.
  const variants=(kind,ids)=>kind==='twins'?3:kind==='sign'?ids.length*2:6;
  const same=(a,b)=>a.ids.join()===b.ids.join();
  const dueFor=record=>record?.retries.find(t=>t.due<=Date.now()&&t.ids.every(learned));
  function restore(raw){
    const result={};
    for(const kind of Object.keys(kinds)){
      const r=raw?.[kind];
      // A saved round can predate the restored lesson records. Keep its
      // checkpoint; only newly selected material requires current coverage.
      if(!r)continue;
      const item={round:Math.max(0,r.round|0),retries:[]};
      const valid=keys=>Array.isArray(keys)&&[2,3].includes(keys.length)&&new Set(keys).size===keys.length&&
        keys.every(k=>order.includes(k))&&(kind==='twins'?keys.length===2&&!!groupFor(keys):kind!=='sign'||keys.every(k=>k[0]!=='m'));
      const sane=t=>t&&valid(t.ids)&&(kind!=='image'||t.ids.every(k=>exclusive(k,t.ids).length>=2))&&Number.isInteger(t.v)&&t.v>=0&&t.v<variants(kind,t.ids)&&
        Number.isInteger(t.step)&&t.step>=0&&t.step<size(kind,t.ids);
      if(r.last&&valid(r.last.ids)&&Number.isInteger(r.last.v)&&r.last.v>=0&&r.last.v<variants(kind,r.last.ids))
        item.last={ids:r.last.ids,v:r.last.v};
      if(Array.isArray(r.retries))for(const t of r.retries){
        if(sane(t)&&Number.isSafeInteger(t.due)&&t.due>0&&t.ids.includes(t.focus))
          item.retries.push({ids:t.ids,v:t.v,step:t.step,focus:t.focus,due:t.due});
      }
      const t=r.live;
      if(sane(t)&&Array.isArray(t.order)&&t.order.length===t.ids.length&&new Set(t.order).size===t.ids.length&&
        t.order.every(id=>t.ids.includes(id))&&Array.isArray(t.targets)&&t.targets.length===4&&t.targets.every(id=>t.ids.includes(id))&&
        t.targets[0]!==t.targets[2]&&t.targets[1]!==t.targets[3]){
        item.live={ids:t.ids,v:t.v,step:t.step,order:t.order,targets:t.targets,flipped:!!t.flipped,miss:!!t.miss};
      }
      result[kind]=item;
    }
    return result;
  }
  function size(kind,ids){return kind==='twins'?4:kind==='sign'?pairsFor(ids).length+1:4}
  if(progress.memory)progress.memory=restore(progress.memory);
  function menu(){
    const entries=Object.keys(kinds).filter(ready);
    if(!entries.length)return '';
    const state=progress.memory||{},due=k=>!!dueFor(state[k]);
    const priority=k=>state[k]?.live?2:due(k)?1:0;
    return '<section class="memory-tools"><h3>把读过的牌放在一起</h3>'+
      entries.sort((a,b)=>priority(b)-priority(a)).map(k=>{
        const hint=state[k]?.live?'接着练':due(k)?'上回有点难，换一题':({image:'从词找图，也从图找词',sign:'看图案，联想元素',twins:'找证据，再选牌'})[k];
        return button('memorySet','<b>'+kinds[k]+'</b><small>'+hint+'</small>'+icon('arrow'),'memory-entry',k);
      }).join('')+'</section>';
  }
  function make(kind,record,swap){
    const pool=available(kind),index=record.round;
    const todo=swap?record.live:dueFor(record);
    if(todo){
      // Keep the distinction, change the actual picture or story. Even an
      // immediate second try must leave a different example for tomorrow.
      const v=(todo.v+1)%variants(kind,todo.ids);
      return {ids:todo.ids,v};
    }
    if(kind==='twins'){
      const group=pool[index%pool.length];
      return {ids:group.pair,v:Math.floor(index/pool.length)%group.cases.length};
    }
    const first=pool[index%pool.length];
    let ids=[first,...shuffle(pool.filter(k=>k!==first))];
    if(kind==='sign'){
      const other=ids.find(k=>k[0]!==first[0]),number=ids.find(k=>rank(k)!==rank(first));
      ids=[...new Set([first,other,number,...ids].filter(Boolean))];
    }
    ids=ids.slice(0,3);
    if(kind==='image'&&ids.some(k=>exclusive(k,ids).length<2))ids.pop();
    return {ids,v:Math.floor(index/pool.length)%variants(kind,ids)};
  }
  function start(kind,swap=false){
    if(!ready(kind))return false;
    const memory=progress.memory||={};
    const record=memory[kind]||={round:0,retries:[]};
    if(!record.live||swap&&record.live.miss){
      const batch=make(kind,record,swap);
      if(batch.ids.length<2)return false;
      // The first ordinary round after swapping or reviewing must also move
      // forward, even when only a single pair has been introduced.
      const prior=record.last;
      if(prior&&prior.ids.length===batch.ids.length&&prior.ids.every(k=>batch.ids.includes(k))){
        batch.ids=prior.ids;
        batch.v=(prior.v+1)%variants(kind,batch.ids);
      }
      record.last=batch;
      const a=shuffle(batch.ids),b=shuffle(batch.ids);
      const targets=[a[0],b[0],a[1],b[1]];
      const retry=swap?record.live:dueFor(record);
      if(kind==='image'&&retry){
        // Keep the missed direction and card but use a different keyword.
        const i=retry.step, key=retry.focus||retry.targets[i];
        if(targets[i^2]===key)targets[i^2]=targets[i];
        targets[i]=key;
      }
      record.live={...batch,order:shuffle(batch.ids),targets,flipped:!!roll(2),step:0,miss:false};
      for(const t of record.retries)if(same(t,batch))t.v=batch.v;
      if(!retry)record.round++;
      save();
    }
    return true;
  }
  function task(kind,r){
    const {ids,step,v,order:choices,flipped}=r;
    if(kind==='twins'){
      const [story,...parts]=groupFor(ids).cases[v];
      const i=(Number(flipped)+Math.floor(step/2))%2, alt=1-i;
      const evidence=step%2===0;
      return {family:'pair-'+ids.join('-')+'-'+v,skill:5,title:evidence?parts[i][0]:'哪张牌最贴近这一刻？',story,caption:evidence?'先找故事里的依据':parts[i][1],
        choices,answer:ids[i],draw:evidence?k=>esc(parts[ids.indexOf(k)][1]):face,
        images:!evidence,preview:evidence?ids:[],
        detail:evidence?'你找到的这段是「'+parts[i][1]+'」。留意这个动作，再去看图。':parts[i][2],
        wrong:evidence?'你找到的「'+parts[alt][1]+'」也发生了。它能回答另一个问题。'+parts[alt][0]+' 回到刚才问的这一刻。':
          '「'+parts[alt][1]+'」说的是另一刻。'+parts[alt][2]+' 再看「'+parts[i][1]+'」。'+parts[i][2]};
    }
    if(kind==='sign'){
      if(!step)return {teach:true,title:'先把图案和花色连起来'};
      const field=pairsFor(ids)[step-1],[name,fn,title]=field;
      const answer=ids[(step-1+v)%ids.length];
      const options=choices.filter((id,i)=>choices.findIndex(k=>fn(k)===fn(id))===i);
      const inverse=v>=ids.length&&options.length===ids.length;
      const why=k=>name==='数字或人物'?label(k)+'的标记是「'+rank(k)+'」。'+bridge(k)[0][1]:suits[k[0]];
      return {family:'field-'+fields.indexOf(field),skill:3,card:answer,title:inverse?'哪幅图对应「'+fn(answer)+'」？':title,art:inverse?null:answer,choices:options,answer:options.find(k=>fn(k)===fn(answer)),draw:inverse?face:k=>esc(fn(k)),images:inverse,
        detail:why(answer),wrong:k=>'「'+fn(k)+'」可以在'+label(k)+'上找到。'+why(k)+' 再看'+label(answer)+'。'+why(answer)};
    }
    const reverse=step%2===0;
    // Words such as 耐心 belong to more than one picture. Exclude shared cues
    // across all three columns, not just words printed on this question.
    const answer=r.targets[step];
    const clue=k=>{
      const unique=exclusive(k,ids);
      return unique[(v+step%2)%unique.length];
    };
    const word=k=>clue(k)[0];
    const why=k=>label(k)+' · '+word(k)+'。'+clue(k)[1];
    return {family:'word-'+bridge(answer).findIndex(([term])=>term===word(answer)),skill:reverse?2:1,title:reverse?'哪幅图让你想到「'+word(answer)+'」？':'哪个词最贴近这幅画？',
      art:reverse?null:answer,answer,choices,images:reverse,draw:reverse?face:k=>esc(word(k)),
      detail:why(answer),wrong:k=>why(k)+' 再对照一下。'+why(answer)};
  }
  function mount(show){
    let kind='',pick='';
    function display(){
      const record=progress.memory[kind],r=record.live,q=task(kind,r),length=size(kind,r.ids);
      const ok=pick===q.answer,done=pick&&ok&&r.step+1===length;
      const header='<div class="study-head">'+button('journey',icon('back')+'旅程','study-link')+'<h1>'+kinds[kind]+'</h1><small>'+(r.step+1)+' / '+length+'</small></div>';
      let html='<h2>'+esc(q.title)+'</h2>';
      if(q.teach){
        html+=r.ids.map(k=>'<div class="studio-demo studio-cue">'+face(k)+'<div><b>'+esc(label(k))+' · '+deck[k].element+'元素</b><p>'+esc(suits[k[0]])+'</p><small>数字或人物 · '+esc(rank(k))+'</small></div></div>').join('')+
          primary('memoryNext','收起提示，试试看');
      }else{
        if(q.story)html+='<p class="memory-story">'+esc(q.story)+'</p><p class="memory-focus">'+esc(q.caption)+'</p>';
        if(q.art)html+='<div class="memory-portrait">'+face(q.art)+'</div>';
        if(q.preview?.length)html+='<div class="memory-pair">'+q.preview.map(id=>face(id)).join('')+'</div>';
        html+='<div class="memory-options '+(q.images?'art':'')+'" style="--choices:'+q.choices.length+'">'+q.choices.map(id=>
          button('memoryPick',q.draw(id),'memory-pick'+(id===pick?(ok?' yes':' no'):''),id,'aria-pressed="'+(id===pick)+'" '+(pick?'disabled':''))).join('')+'</div>';
        if(pick){
          const why=ok?q.detail:typeof q.wrong==='function'?q.wrong(pick):q.wrong;
          html+='<div class="study-feedback '+(ok?'study-good':'study-retry')+'" role="status"><h3>'+(ok?'找到了':'再分辨一下')+'</h3><p>'+esc(why)+'</p>'+
            (ok?primary('memoryNext',done?'回到旅程':kind==='twins'&&r.step===1?'换个问题再看':'下一步'):
              primary('memoryAgain','重新辨认')+button('memoryFresh','换一组再试','study-link'))+'</div>';
        }
      }
      if(done)html+=button('memoryMore','再来一组','study-link');
      const seen=new Set(q.teach?r.ids:q.images?q.choices:q.preview||[q.art]);
      if(pick){seen.add(q.card||q.answer);if(!ok)seen.add(pick)}
      show(header+'<section class="memory-round">'+html+'</section>',kind,pick?'memoryFeedback':'',[...seen]);
    }
    function open(k){
      if(!start(k))return false;
      kind=k;pick='';display();return true;
    }
    function click(action,value){
      const record=progress.memory?.[kind],r=record?.live;
      if(!r)return false;
      const q=task(kind,r);
      let result;
      if(action==='memoryPick'&&!pick&&q.choices?.includes(value)){
        pick=value;
        // A repeated suit can have one shared button for several cards.
        // Attribute the result to the actual picture shown in the question.
        const outstanding=t=>same(t,r)&&t.step===r.step&&t.focus===q.answer;
        result={source:kind,ids:[q.card||q.answer],skill:q.skill,side:'u',family:q.family,
          ok:pick===q.answer,retry:record.retries.some(outstanding)};
        if(pick!==q.answer){
          r.miss=true;
          const due=new Date(Date.now());due.setHours(0,0,0,0);due.setDate(due.getDate()+1);
          record.retries=record.retries.filter(t=>!outstanding(t));
          record.retries.push({ids:r.ids,v:r.v,step:r.step,focus:q.answer,due:due.getTime()});
        }
      }else if(action==='memoryAgain'&&pick&&pick!==q.answer){
        pick='';r.order=shuffle(r.ids);
      }else if(action==='memoryFresh'&&pick&&pick!==q.answer){
        start(kind,true);pick='';
      }else if((action==='memoryNext'||action==='memoryMore')&&(q.teach||pick===q.answer)){
        if(++r.step===size(kind,r.ids)){
          // A clean next-day round settles only the distinctions actually revisited.
          if(!r.miss)record.retries=record.retries.filter(t=>t.due>Date.now()||!same(t,r)||
            (kind==='image'&&r.targets[t.step]!==t.focus));
          delete record.live;save();pick='';
          if(action==='memoryMore'){open(kind);return true}
          return 'journey';
        }
        r.order=shuffle(r.ids);pick='';
      }else return false;
      save(result);display();return true;
    }
    return {open,click};
  }
  return {menu,mount};
};
