// The guided course and the independent papers never share a question ID.
// A lesson checkpoint is a v2 lesson. An older offline build can open the
// corresponding reading page without interpreting a new index as an old quiz.
const trailSteps=['记住三处线索','看图想词','从词找图','拆开牌名','补出结构词','读一次正位','正位 · 找三处依据','把牌转过来','逆位 · 找三处依据','换个现场','多选 · 分清方向'];
const drillTitle=['','','','','','','','','','','','看图找位置','换种方式拆牌','辨认线索','换个角度看图','正位 · 再找一处依据','逆位 · 换个例子','换一个现场','回到另一处图像'];
// Each studio scene has three possible continuations: upright, reversed, and background.
// These are guided variants, never new independent assessment families.
const directions={
 c01:'搂着孩子说起当年哄睡的夜晚 几次想说多感动却发不出声 把节目单夹进孩子的琴谱',
 c02:'两人轮流录一段请对方辨认 一个要保留街声一个想滤掉街声 两人把录音机架到巷子口',
 c03:'团员轮流说起她帮忙救的场 大家约好再聚却只叫了老团员 店员来问小师妹想喝哪种茶',
 c04:'翻出旧作想想自己还喜欢什么 给策展人发去三幅画报名 收到印着展览日期的明信片',
 c05:'守着慢镜头又看了那次失误 接过队友递来的复盘笔记 把录像的文件名改成比赛日期',
 c06:'也给刚入学的弟弟画了套卡片 坚持弟弟得照自己当年的顺序背 按笔画把卡片重新装订成册',
 c07:'连领奖那天拍谁都已经想好 核对卡口发现不适配，放弃参赛 把截稿日期抄到了日历上',
 c08:'谢过挽留走出了住惯的小镇 每到镇口又折回家说再住一晚 给水壶系上一根结实的绳子',
 c09:'留出一整晚慢慢享受这炉面包 味道如愿了却仍觉得心里空 把出炉的时间记在烤箱旁',
 c10:'两人兴致勃勃一起规划校园生活 都笑着点头却各盼她留乡或远行 祖孙在信封上写了收信日期',
 c11:'惊喜于自己突然想养条小鱼 认定小鱼敲缸是在向自己求救 把鱼缸旁的小凳往前挪了挪',
 c12:'给老朋友寄去一封同行邀请 说好每站寄封信却从未动笔 到站后去柜台领了张地图',
 c13:'问父亲提到离家时心里什么滋味 从一声叹气断定父亲不许她走 和父亲约好在老车站碰面',
 c14:'承认心急仍耐心安顿身边的人 笑着说无所谓却把指甲掐进掌心 低头看手表又抬头看公示栏',
 m00:'愿意去试试从未玩过的帆板 没看潮汐表就冲向礁石 把海边照片换成手机桌面',
 m01:'用现有的纸偶把新歌演了出来 筹划了很久的演出还只在脑海 把童谣的曲名写在封面上',
 m02:'记下两人的停顿等下次再听 凭一次停顿认定邻居会退让 按门牌顺序誊写了两份意见',
 m03:'留块地让孩子自己试种新品种 怕孩子费力替他包办选种嫁接 按大小把摘下来的果子分筐',
 m04:'说好丢车由谁登记谁负责赔付 连骑车穿哪双鞋也得由院长定 给每个挂钩贴了院子里新选的图案',
 m05:'带新人实际核验一份操作记录 只传下了盖章的规矩 给证书封面加上了协会的纹样',
 m06:'两人一起把预算留给长辈接送 答应大宴心里只想家宴 把婚礼的邀请函装进了信封',
 m07:'主辩先陈述搭档及时补上出处 两人用同一张表互相拆台 把原表从双面改成了单面打印',
 m08:'平声请对方等他说完再回应 笑着点头手却在桌下攥到发麻 将自己的发言稿翻到下一页',
 m09:'独自理清担忧后想好怎么沟通 借口需要静一静从此拒收消息 散会后独自乘了最后一班车',
 m10:'开学前就给修车摊备足了零件 等学生放假才添置高峰用的工具 把每月的流水装订成一本册子',
 m11:'对照两方证词承认自己的疏漏 同样出错单免自己责任 在公告栏贴出两个小组的名单',
 m12:'站到观众席才看清队形的空隙 借暂停一再拖延定稿 让助理在地板上贴了几个标记',
 m13:'腾空旧库房开始改造社区食堂 每天照旧回空铺守着等客人来 把旧招牌拍照存进搬迁档案',
 m14:'和书友分段试读慢慢磨合速度 都说合适，私下一个嫌快一个嫌慢 给读书会的原著包了一层书皮',
 m15:'下一轮又为赠品加购了三本 放回册子只买那支笔 拍下货架上新到的徽章样式',
 m16:'核算中断才发现两套账都在用 先封存副本避免错账继续扩散 把两张原单收进同一个文件袋',
 m17:'试着报名参加第一次合唱排练 怕唱不好没交报名表 把合唱团的地址抄在便条上',
 m18:'越想越怕照片里的人早已忘了她 找到回信才知没被忘记 按年份把小城的照片重新排好',
 m19:'演完大家笑着拥抱还想再来一首 看几个人跟拍就认定巡演会满座 把广场的演出时间写进了日历',
 m20:'回想上次交接的疏漏主动补上清单 忙着怪自己犯错迟迟没回交接信 把新部门的工牌挂到了胸前',
 m21:'把勘误和索引一并归档结束交接 为求完美一再推迟交存 在村志封面旁摆了一束当地的花',
 p01:'手边的材料够第一批学生试做 清点后发现还缺烧制用的窑 把机器铭牌擦干净拍了照片',
 p02:'看订单量每天调整陈列的时段 来回接单改橱窗漏送了两束花 把节日花价写在橱窗的玻璃上',
 p03:'木工和灯光师共用图上的基准线 木工量净高灯光师却算上了底座 导演在图纸背面写上了剧名',
 p04:'特意留下一笔应急搬运费 把空了几年的储物柜借给同学 按宿舍门牌给搬家纸箱编号',
 p05:'线轴也用完了隔壁有一整盒 借线后积压的活少了半数 给每条裤子都别上了布签',
 p06:'按孩子的手掌大小分配不同提琴 领琴的孩子还得替老师打扫私宅 老师把两把琴都放到桌面上',
 p07:'对比产量和成本再定明年种多少 只因花过钱就不肯停种 给每张照片添上当天的气温',
 p08:'对照花纹深浅逐本调整压力 纹浅了仍照旧连压十本 在托盘旁列出剩余的书名',
 p09:'闲下来就享受练成的那段高音 有了琴房反倒唱不痛快 把曲谱从活页夹装订成册',
 p10:'把暗房的钥匙和配方交给下一代 三家分不清收益归谁交接搁浅 把门面的招牌刷回原来的颜色',
 p11:'拿起镊子轻拨齿轮观察啮合 把工具买齐就当今天已经练过 把闹钟外壳的型号记在纸上',
 p12:'接下带队任务每小时都清点人数 上了陡坡仍按平路配速催全队 给这条线路存了一个新名字',
 p13:'给他备了适合单手操作的夹具 连款式都替学徒定好 把板材的批号写进领料单',
 p14:'留足维修费保证明年还能用 借拨款替全村定品种 在清册边写下三台机器的编号',
 s01:'核实有配件才去另找师傅 没问原因就把店铺列作缺货 把两栏表格打印成一张单子',
 s02:'两份先留着等条款补齐 房东限时收回一份只剩另一份 两份合同各打印了一份副本',
 s03:'回家提到这句比较又落了泪 说出委屈后终于愿意再试一次 散场后把曲谱按顺序装回袋里',
 s04:'暂时放下清单让脑子也歇一会 闭着眼仍一遍遍在心里核数 伸手把靠背垫子折了两折',
 s05:'当选了却失去了最亲近的搭档 先放下输赢邀对方坐下谈分歧 把计票纸折好放进文件袋里',
 s06:'请师兄陪着把旧班的交接办完 又因交接没人接手错过报到 把两所学校标在同一张地图上',
 s07:'只交相册清单暂不提那两本日记 返回柜台把漏掉的日记也转存好 把新机锁屏换成旧机的颜色',
 s08:'只盯着两家关门的店认定没处练 试着给文化馆打电话预约了时段 把琴谱从大包移到小包里',
 s09:'夜里又挨页回想有没有排错 和编辑说了顾虑终于睡了个整觉 把稿件按寄出日期存进档案',
 s10:'承认已经撑不住交回了工作牌 歇过一夜后试着自己搬了只空箱 在值班簿上记下最后一车的时间',
 s11:'致电俱乐部问清新公告的出处 看到一张截图就转作官宣发给全群 把名单改成按球衣号码排列',
 s12:'看清退票时限立刻提交了申请 客服刚说要看城市又点了原场次 把电子票的截图存进相册',
 s13:'对照分贝读数划出能接受的上限 因旧房吃过亏认定临街一定吵 把窗户的宽度记在看房本上',
 s14:'对陌生作者也按同样证据改判 遇见好友的信便免了核验原件 把新版说明排在正文前一页',
 w01:'当晚试着糊出第一只灯罩 等着等着兴头就散了 日记这页印着市集地图',
 w02:'摊开地图比较渡船和步行路线 怕安排有变一直没敢选定路线 数了数对岸露营地的帐篷',
 w03:'寄出剪辑样带等待外地听众回音 约好周末回信过了两周仍无消息 把来访者带来的磁带编上号',
 w04:'大家举杯庆祝联演终于收官 一起排演的伙伴却被挡在门外 把彩旗从街角移到院子中央',
 w05:'各方试排一周才找出共享时段 谁都没提撞期各自照原计划招生 三方各自量了教室的长和宽',
 w06:'演出后主持人当众肯定他的进步 掌声一停他就怀疑自己 回程时他换到了靠窗的座位',
 w07:'面对催促仍坚持先讲清事实 听众问时间他以为在赶人 主持人挪了一下桌上的话筒',
 w08:'前台一签收花艺师立刻接手 地址刚改司机已经按旧单送走了 前台给花束拍了一张近照',
 w09:'听到雷声按预案护住外圈的书 晴天也半夜惊醒查书 他给每个袋子贴上书摊名字',
 w10:'修图对单送件继续自己全包 请班长接手逐班核对名单 交付的相册改成了横版封面',
 w11:'拿着手电试着走通第一条过道 转眼又丢下地图去看印章 登记当天进库和出库的时间',
 w12:'确认山路通了马上背起相机 没问封路时间就赶上山 把镜头按焦段装进不同的包',
 w13:'她画得兴起，同事也想来试试 她坚持每位同事都得交一幅画 她在画纸背面记下当晚的日期和地点',
 w14:'敲定巡演方向并负责筹齐路费 不看承重就定了水景大戏 给新剧场索取一张入口照片'
};
// For each starting image, revisit a detail distinct from both adjacent links.
const revisitPins={
 c01:'120',
 c02:'120',
 c03:'201',
 c04:'201',
 c05:'120',
 c06:'102',
 c07:'210',
 c08:'021',
 c09:'102',
 c10:'102',
 c11:'201',
 c12:'201',
 c13:'201',
 c14:'120',
 m00:'201',
 m01:'201',
 m02:'102',
 m03:'120',
 m04:'021',
 m05:'102',
 m06:'201',
 m07:'120',
 m08:'012',
 m09:'021',
 m10:'201',
 m11:'210',
 m12:'012',
 m13:'012',
 m14:'201',
 m15:'120',
 m16:'201',
 m17:'102',
 m18:'201',
 m19:'102',
 m20:'102',
 m21:'201',
 p01:'102',
 p02:'012',
 p03:'012',
 p04:'201',
 p05:'201',
 p06:'201',
 p07:'210',
 p08:'201',
 p09:'210',
 p10:'201',
 p11:'201',
 p12:'201',
 p13:'102',
 p14:'201',
 s01:'021',
 s02:'201',
 s03:'210',
 s04:'012',
 s05:'201',
 s06:'102',
 s07:'102',
 s08:'210',
 s09:'021',
 s10:'201',
 s11:'120',
 s12:'201',
 s13:'210',
 s14:'120',
 w01:'201',
 w02:'120',
 w03:'201',
 w04:'210',
 w05:'201',
 w06:'201',
 w07:'021',
 w08:'102',
 w09:'201',
 w10:'201',
 w11:'210',
 w12:'201',
 w13:'102',
 w14:'102'
};
const sourceKey=(id,name)=>'trail1/'+id+'/'+name;
function trailTask(id,t){
 const f=fieldnotes[id],i=t.i,d=t.d;
 const row=(name,skill,prompt,options,props={})=>({family:sourceKey(id,name),skill,prompt,options,...props});
 if(i===1||i===2){
  const j=(t.anchor+i-1)%3;
  const part=fieldTask(id,i===1?'image':'word',j);
  return row('links',i===1?1:2,part.prompt,part.rows,{tip:f.links[j][2]});
 }
 if(i===4){
  const q=task(id,d==='u'?12:14);
  return row('root',3,q.prompt,q.answers,{keys:q.keys,tip:lessonLens(id).root});
 }
 if(i===6||i===8){
  const options=f[d].slice(1);
  return row(d,d==='u'?5:4,f.scene[d],options.map(([line,why])=>[line,false,why]),{targets:f.targets[d],tip:d==='u'?f.why:f.turn});
 }
 if(i===9){
  const g=transferCases[id];
  const context=id==='m18'&&d==='r'?'她原以为是导演正拍着桌子催人。':'';
  return row('transfer',d==='r'?4:5,g.scene+context+' '+g[d],g.rows.map(([v,why],j)=>[v,j===(d==='u'?0:1),why]),{tip:d==='u'?f.why:f.turn});
 }
 if(i===10||i===13){
  const m=i===10;
  const q=fieldTask(id,m?'both':'contrast',d==='u'?0:1);
  return row('contrast',d==='u'?5:4,q.prompt,q.rows,{multi:m,tip:f.trap});
 }
 if(i===11||i===14){
  const p=pins(id),k=t.anchor;
  if(i===11&&t.step===4&&t.mode==='repair'){
   return row('spot',2,turningCases[id][0]+' 看圆环里的「'+p[k][2]+'」。它能给刚才的判断补上哪一层依据？',
    p.map((x,j)=>[x[3],j===k,x[2]+' → '+x[3]+'。'+x[4]]),{focus:k,tip:p[k][4]});
  }
  return row('spot',i===11?2:1,i===11?'看圆环所在的地方。哪句话说明了它在这张牌里的作用？':'从「'+p[k][3]+'」回到牌上，哪处能找到这个意思？',
   p.map((x,j)=>[x[i===11?3:2],j===k,x[2]+' → '+x[3]+'。'+x[4]]),{focus:i===11?k:-1,tip:p[k][4]});
 }
 if(i===18&&d==='r'){
  // Earlier clients saved this slot exclusively as upright. Leave those
  // drafts on their original question. Both variants use the same scene.
  const original=task(id,0),k=t.anchor;
  const side=k===0?'u':'r';
  const setup=original.prompt.split(/引导练习|按本课的正位联想|看正位原图/)[0]+(id==='p12'?'下回他负责带队。':'');
  const up=id==='s03'?'被比较的刺痛浮现':f.contrast[4],rev=f.contrast[5];
  const prompt=setup+(k===2?'哪一幕只补充了背景，还看不出正逆方向？':'接下来，哪一幕更能说明「'+(k===0?up:rev)+'」？');
  const reasons=['正位 · '+up+'。'+f.why,'逆位 · '+rev+'。'+f.turn,'只补充了场景。要区分方向，还要看「'+up+'」或「'+rev+'」的依据。'];
  return row('parallel',4,prompt,directions[id].split(' ').map((line,j)=>[line,j===k,reasons[j]]),
   {family:original.family,side,tip:k===1?f.turn:k===0?f.why:f.trap});
 }
 if(i>=15){
  // Reuse actual studio IDs for earlier material. No old item is rebranded
  // as a new family. Every remedial step in the course has a different case.
  const q=task(id,i===15?2:i===16?3:i===17?(d==='u'?4:1):0);
  return row('parallel',q.skill,q.prompt,q.answers,{family:q.family,tip:d==='u'?f.why:f.turn});
 }
 if(i===12){
  const q=task(id,9);
  // A saved repair without this marker retains its previous prompt and order.
  if((t.mode==='course'||t.story)&&t.step===4){
   const [scene]=turningCases[id], [look,reason]=closeReading[id];
   const prompt=scene+' '+(id[0]==='m'?'对照牌图，这一幕让你想到哪个原型？':
    +id.slice(1)>10?'看人物的动作，哪种回应方式最符合这一幕？':'把画面和数字合起来，哪句话最能说明这一步？');
   const cue=pins(id)[+storyPins[id][0]];
   const n=+id.slice(1),major=id[0]==='m',court=!major&&n>10;
   const count=major?22:court?4:10,base=major?0:court?11:1;
   const options=q.answers.map(([,yes,source],j)=>{
    const k=base+(n-base+j-1+count)%count;
    const other=id[0]+String(k).padStart(2,'0');
    return [storyReadings[other],yes,yes?reason:
     '你的读法更像「'+source+'」。这里，'+cue[2]+'让人想到「'+cue[3]+'」。'+reason];
   });
   return row('derive',3,prompt,options,{tip:look});
  }
  return row('derive',3,q.prompt,q.answers,{tip:lessonLens(id).root});
 }
 return null;
}
function orientationFor(id){
 const prior=s.history.findLast(e=>e.family===sourceKey(id,'transfer'));
 return prior?.side==='u'?'r':'u';
}
function startTrail(id,i=0,mode='course',d='u',step=i,anchor,avoid,reviewSkill){
 const f=fieldnotes[id];
 if(!f)return dashboard();
 if(i===18)d='r';
 else if(i===9&&mode==='course')d=orientationFor(id);
 else if([7,8].includes(i))d='r';
 else if([0,1,2,3,5,6].includes(i)&&mode==='course')d='u';
 const t={i,step,d,mode,anchor:anchor??E.shuffle([0,1,2])[0],picks:[],order:[],hint:false,choices:false};
 if(i===12&&step===4&&mode==='repair'&&d==='u')t.story=true;
 if(reviewSkill!==undefined)t.reviewSkill=reviewSkill;
 const q=trailTask(id,t);
 if(q){
  t.order=E.shuffle(q.options.map((_,k)=>k));
  if(q.targets)t.targets=E.shuffle([0,1,2]);
  if(i===9)t.visualOrder=E.shuffle([0,1,2,3]);
  // Move the answer if the variant would otherwise repeat its slot.
  if(avoid!=null&&!q.targets&&!q.multi&&q.options[t.order[avoid]]?.[1]){
   const k=(avoid+1)%t.order.length;
   [t.order[avoid],t.order[k]]=[t.order[k],t.order[avoid]];
  }
 }
 s.activity={kind:'lesson',id,page:step<3?1:step<7?2:3,pin:0,drill:t};
 nameShown(id);s.intro=true;
 if(!q||t.hint)expose(id,d,i===0?[1,2]:i===3?[3]:[1,4,5],'单牌讲解');
 s.lastSeen[id]=now();save();activity();
}
function drillFrom(id){return learn(id)}
const pinLegend=id=>pins(id).map(x=>'<p><b>'+x[2]+'</b> · '+x[3]+'</p>').join('');
const approvedCards=Object.fromEntries(window.TAROT_READING_DECK.cards.map(c=>[c.id,c]));
function studyWords(id,d){
 const groups=concepts(id,d).map(group=>'<p><b>'+esc(group[0])+'</b>'+group.slice(1).map(esc).map(word=>' · '+word).join('')+'</p>');
 return list('回想时可以怎样说','<p>每行是一组意思。任挑两行，各记一个词。同一行换个说法只算一次。图像联想帮你理解，核对用下列课程词。</p>'+groups.join(''));
}
function readingSources(id,d){
 const c=approvedCards[id];
 const url='https://en.wikisource.org/wiki/The_Pictorial_Key_to_the_Tarot/Part_';
 const cite=(href,name)=>'<a href="'+href+'" target="_blank" rel="noopener noreferrer">'+name+'</a>';
 const chapter=id[0]==='m'?'2':'3';
 return list('牌图与释义来源',
  '<h3>对照牌库 · '+c.name+'</h3><p>牌库索引词 · '+c.keywords.map(esc).join('、')+'</p><p>'+esc(c.observation)+'</p><p>'+esc(d==='r'?c.reversed:c.upright)+'</p>'+
  '<p>'+esc(refs[id].core)+'</p><h3>传统图说</h3><p>Pamela Colman Smith 绘制的 RWS 牌图。可按 '+esc(c.en)+' 对照 A. E. Waite《The Pictorial Key to the Tarot》（1910）。</p>'+
  cite(url+chapter,chapter==='2'?'第二部 · 大牌图说':'第三部 · 小牌图说与释义')+
  (chapter==='2'?cite(url+'3','第三部 · 传统占断条目'):'')+
  '<h3>现代教学</h3><p>核心词和例子是本课的中文归纳。图上能看到的物件与它引发的联想分开看。逆位要结合问题判断受阻、过度或松动，不能据此预测事实。</p>'+
  '<p>Joan Bunning 的课程提供花色和逆位的教学参照。具体中文用词、案例和练习由本课编写。</p>'+
  cite('https://www.learntarot.org/less3.htm','第 3 课 · 花色与元素')+cite('https://www.learntarot.org/less17.htm','第 17 课 · 逆位'));
}
// A lesson phrase and an observation pin describe the same picture in
// different words and orders. Indices refer to the four observation pins.
// Zero marks a separate point on the original illustration.
const linkPositions={
 m:'124 143 132 342 324 134 124 342 231 421 123 213 234 231 123 310 123 134 124 132 132 143',
 c:'312 302 124 423 342 142 214 420 132 134 124 124 124 312',
 w:'124 314 423 413 123 123 321 134 103 024 213 124 134 134',
 s:'324 123 213 234 124 134 432 213 021 123 314 120 214 314',
 p:'134 234 231 123 143 124 214 124 214 124 123 124 134 124'
};
const extraDetails={m15:[45,65],c02:[52,42],c08:[36,55],s09:[48,60],s12:[85,28],w09:[63,34],w10:[60,58]};
function linkPoint(id,j){
 const pos=Number(id.slice(1))-(id[0]==='m'?0:1);
 const n=Number(linkPositions[id[0]].split(' ')[pos][j]);
 return n?pins(id)[n-1]:extraDetails[id];
}
function detailTile(id,[x,y],side){
 // Centre the fragment, keeping a complete tile at the edge of the card.
 const left=Math.min(100,Math.max(0,(x*3-50)/2));
 const top=Math.min(100,Math.max(0,(y*6-50)/5));
 return '<span class="ca-piece'+(side==='r'?' ca-rev':'')+'" aria-hidden="true" style="background-image:url(assets/cards/'+id+'.webp);background-position:'+left+'% '+top+'%"></span>';
}
function clueDeck(id,f){
 return '<div class="ca-memory">'+art(id)+'<div><b>'+f.hook+'</b><h2>'+facts(id,'u')+'</h2><p>'+f.why+'</p></div></div>'+
  '<small>点图翻开，看看画面和词怎么连起来</small><div class="ca-cards">'+
  f.links.map(([what,word,why],k)=>'<details class="ca-turn"><summary>'+detailTile(id,linkPoint(id,k))+'<span>'+esc(what)+'</span><b>'+esc(word)+'</b></summary><p>'+esc(why)+'</p></details>').join('')+'</div>';
}
// Only the focus of an edit is temporary. Every filled socket is an
// ordinary answer in this exact lesson and survives pause, export and reload.
const edits=new WeakMap();
function evidenceRack(t,q){
 const slots=t.targets.map((k,n)=>{
  const placed=n<t.picks.length,active=(edits.get(t)??t.picks.length)===n;
  const sig=placed?'ABC'[t.order.indexOf(t.picks[n])]:'·';
  return btn('trailSlot','<b>'+sig+'</b>'+esc(q.targets[k]),n,'ca-socket',
    'aria-pressed="'+active+'" '+(placed?'':'disabled')+' aria-label="'+esc(q.targets[k])+'，'+(placed?'已放 '+sig+'，点按换一句':'待放入')+'"');
 }).join('');
 const n=edits.get(t)??t.picks.length;
 return '<div class="ca-cards ca-rack">'+slots+'</div>'+
  '<h3>'+(n<3?(edits.has(t)?'换一句 · ':'第 '+(n+1)+' 处 · ')+q.targets[t.targets[n]]:'三处都选好了')+'</h3>'+
  '<small>'+(t.picks.length===3?'点上方任一格可以改配。':'点一句放进亮格。同一句可多次使用。')+'</small>';
}

function drillIntro(id,i,next){
 const f=fieldnotes[id];
 if(i===0)return clueDeck(id,f)+next+
  list(lessonLens(id).question,'<p>'+lessonLens(id).bridge+'</p>')+
  studyWords(id,'u')+
  list('词义与例句','<p>以下是帮助理解的联想，回想时从上面的词组中选词。</p><p>'+text(id,'u').teach[0]+'</p>'+window.WordBridge[id].map(([word,line])=>list(word,'<p>'+line+'</p>')).join(''))+
  readingSources(id,'u');
 if(i===3){
  const {root,explain}=lessonLens(id);
  return art(id)+note(root)+'<p>'+structure(id)+'</p>'+(explain?'<p>'+explain+'</p>':'')+
   next+list('回到图上看四处细节',pinLegend(id));
 }
 if(i===5)return art(id)+note(f.example)+next+
  list('再看一个例子','<p>'+text(id,'u').teach[1]+'</p><p>'+window.Transfer[id].scene+'</p>'+note(window.Transfer[id].reason))+
  list('换到不同位置',['现状','阻碍','建议'].map((x,i)=>'<p>'+x+' · '+roleNotes[id][['state','obstacle','advice'][i]]+'</p>').join(''))+
  '<small>这是现代情境示范。接下来换个故事，为三种读法各找一句依据。</small>';
 return '<div class="ca-memory">'+art(id,'r')+'<div><h2>'+facts(id,'r')+'</h2><p>'+f.turn+'</p></div></div>'+
  note(f.reverse)+'<p><b>容易误读的地方</b> · '+f.trap+'</p>'+next+list('换个条件，再看变化',teachTurn(id))+studyWords(id,'r')+
  list('还有哪些可能','<p>'+text(id,'r').teach.join('</p><p>')+'</p><small>情境是帮助理解变化的象征解释，不能预测实际结果。</small>')+readingSources(id,'r');
}
function revisitCue(id,t,q){
 const {i,anchor,d,picks,targets}=t,f=fieldnotes[id];
 if(i===1||i===2){
  const k=(anchor+i-1)%3;
  const inverse=fieldTask(id,i===1?'word':'image',k);
  return [inverse.prompt,inverse.rows];
 }
 if(i===4){
  const major=id[0]==='m',court=+id.slice(1)>10;
  const stem=major?'从原型回到序号。「'+grouping(id)+'」在大牌旅程中排哪一号？':
   court?'从动作回到身份。「'+rankScenes[id[0]][+id.slice(1)-1]+'」对应哪一阶？':
   '先不看数字。用「'+deck[id].suit+'」表达这段经历，四元素里选哪一个？';
  return [stem,q.options];
 }
 if(i===12&&(t.mode==='course'||t.story)){
  const inverse=fieldTask(id,'word',anchor);
  return [inverse.prompt,inverse.rows];
 }
 if(targets){
  const k=targets.findIndex((key,n)=>picks[n]!==key);
  if(k<0)return;
  const answer=targets[k];
  return ['反过来读。「'+q.options[answer][0]+'」最贴近哪一层？',q.targets.map((v,j)=>[v,j===answer,q.options[j][0]+' · '+q.options[j][2]])];
 }
 if(i===10){
  const k=[0,1].find(j=>!picks.includes(j))??2;
  const [,,,,up,rev,other]=f.contrast;
  return ['单看这句「'+f.contrast[k+1]+'」，方向怎么判？',
    [up,rev,'只交代背景'].map((v,j)=>[v,j===k,j===2?other:f.contrast[j+1]+' · '+v])];
 }
 if(i===9){
  const [,k,why]=transferCases[id].cue;
  if(t.visual!==k)return [why+' 回到图上，对应哪一处？',pins(id).map((x,j)=>[x[2],j===k,x[4]])];
  const match=q.options.find(r=>r[1]);
  return ['「'+match[2]+'」哪一幕给出了这条依据？',q.options];
 }
}
function repairFeedback(card,id,t,q){
 const check=revisitCue(id,t,q);
 if(!check)return;
 const [prompt,rows]=check;
 // Same saved answer, same follow-up order after a reload.
 const order=t.order.filter(i=>i<rows.length);
 for(let i=0;i<rows.length;i++)if(!order.includes(i))order.push(i);
 const old=t.order.indexOf(q.options.findIndex(r=>r[1]));
 if(old>=0&&rows[order[old]]?.[1]){
  const other=(old+1)%order.length;
  [order[old],order[other]]=[order[other],order[old]];
 }
 card.innerHTML='<h3>刚才这处，反过来想</h3><p>'+esc(prompt)+'</p>'+
   order.map(k=>'<button type="button" aria-pressed="false" class="ca-recheck">'+esc(rows[k][0])+'</button>').join('')+
   '<p aria-live="polite">当场核对，不计成绩。</p>';
 const choices=Array.from(card.querySelectorAll('button'));
 const key='recap-'+id,stamp=s.history.findLast(e=>e.id===id&&e.trace?.i===t.i)?.at;
 function select(n,user){
  const [,ok,why]=rows[order[n]];
  choices.forEach(el=>el.setAttribute('aria-pressed',String(el===choices[n])));
  const response=card.lastElementChild;
  response.textContent=(ok?'对。':'再看区别。')+why;
  if(user){
   if(stamp&&!writeAid(key,{stamp,step:t.i,choice:order[n]}))response.textContent+=' 本机未能保存这次自检。';
   revealConfirmation(choices[n],response);
  }
 }
 choices.forEach((b,n)=>b.onclick=()=>select(n,true));
 const v=readAid(key);
 if(stamp&&v?.stamp===stamp&&v.step===t.i&&order.includes(v.choice))select(order.indexOf(v.choice),false);
}
function trailPage(a,keep=false,lecture=false){
 const {id,drill:t}=a,{i,picks,order}=t,q=trailTask(id,t),d=q?.side||t.d;
 const skills=lecture?(i===0?[1,2]:i===3?[3,5]:[1,4,5]):!q||t.hint||t.done?[1,2,3,4,5]:[q.skill];
 const nameDue=!reliable()||eligible(id,d,0,now())||!lecture&&eligible(id,d==='u'?'r':'u',0,now());
 const other=d==='u'?'r':'u';
 const stale=nameDue||skills.some(k=>eligible(id,d,k,now()))||i===10&&[4,5].some(k=>eligible(id,other,k,now()));
 // The final contrast exposes examples of both orientations. Neither
 // should be mistaken for unaided transfer later in the same session.
 if(i===10)expose(id,other,[4,5],'随堂对照');
 if(!lecture||nameDue)nameShown(id);
 expose(id,d,skills,lecture?({0:'正位教学',3:'示范',7:'逆位教学'})[i]:t.done?'随堂核对':t.hint?'随堂提示':'单牌课');
 if(stale&&!save())return;
 const main=t.mode==='course'||t.mode==='repair';
 const hidden=i===4&&!t.done||i===1&&!t.done&&!t.choices;
 const derived=i===12&&(t.mode==='course'||t.story);
 let html=lessonHead(id,t.step,derived?'把结构用到故事里':i===18&&t.d==='r'?'换一幕 · 辨认方向':trailSteps[i]||drillTitle[i],hidden,t.mode,i===10||i===18&&t.d==='r'&&t.anchor===2?'正逆对照':q?sideName(d):'');
 const leave=saveLink();
 if(!q)return draw(html+drillIntro(id,i,go(lecture?'forward':'trailNext',({0:'合上讲解，试着回想',3:'试着补出结构词',5:'我来读正位',7:'我来读逆位'})[i]))+leave);
 const cue=transferCases[id].cue;
 if(i===9&&t.visual===undefined){
  const pic=pins(id);
  html+=art(id,'u',false,t.point??-1)+'<h2>先想画面，再读故事</h2><p>'+transferCases[id].scene+'</p>'+note(cue[0]);
  const selected=t.point!==undefined;
  html+=t.choices?'<div class="ca-cards ca-four">'+t.visualOrder.map((k,j)=>btn('trailPoint',detailTile(id,pic[k])+(t.point===k?'✓ ':'')+pic[k][2],j,'ca-choice','aria-pressed="'+(t.point===k)+'"')).join('')+'</div>'+
   '<small role="status">'+(selected?'已选一处。下一步读完整故事，再一起核对。':'选择一处课中学过的图像细节。')+'</small>'+
   btn('trailLock','记下这处，读下半题','','campus-go',selected?'':'disabled'):go('trailChoices','想好了，找出那处细节');
  if(t.hint)html+=note(pic[cue[1]][3]);
  return draw(html+(!t.hint?link('trailHint','想不起来，看一条线索'):'')+link('trailPass','跳过此题，留到下次')+leave,{keep});
 }
 const reveal=t.done||t.choices||q.targets||q.multi||i===9||i===13;
 const rows=q.options;
 const paired=q.targets;
 const picture=i===2||i===14;
 const tile=k=>i===2?linkPoint(id,k):pins(id)[k];
 let face=art(id,d,hidden,q.focus??-1);
 if(picture&&picks.length){
  const [x,y]=tile(picks[0]);
  face=face.replace('</div>','<i aria-hidden="true" style="left:'+x+'%;top:'+y+'%"></i></div>');
 }
 const rack=paired&&!t.done;
 if(rack)html+='<div class="ca-scene">'+face+'<h2>'+q.prompt+'</h2></div>'+orientation(d);
 else html+=face+orientation(d);
 if(i===9&&d==='r')html+='<small>故事里的动作变化是假设。逆位不改变原画。</small>';
 if(i===1&&!t.done)html+=reveal?'<small>先选图像对应的联想，提交后核对核心词。</small>':'<p class="ca-look">先想牌名和两个核心词，再用画面找依据。</p>';
 if(!rack)html+='<h2>'+q.prompt+'</h2>';
 if(i===4&&!t.done)html+='<small>先想牌名，再用课上学过的元素、宫廷称呼或大牌编号回答。</small>';
 if(t.hint)html+=note(q.tip);
 if(t.done){
  const why=k=>'<p><b>'+rows[k][0]+'</b><br>'+rows[k][2]+'</p>';
  let report=i===1?'<p>核对刚才想的词 · '+facts(id,'u')+'</p>':'';
  if(paired){
   report='<b>三处依据 · 对上 '+t.targets.filter((k,j)=>picks[j]===k).length+' 处</b>'+t.targets.map((k,j)=>{
    const v=picks[j];
    return '<div class="ca-match"><b>'+(v===k?'✓ ':'↺ ')+paired[k]+'</b>'+
     (v===k?'':'<p>你选的「'+rows[v][0]+'」更符合「'+paired[v]+'」。</p>')+
     '<p>'+rows[k][0]+' · '+rows[k][2]+'</p></div>';
   }).join('');
   const drill=fieldnotes[id][d];
   report+=list('换个问法，抓住重点','<p>'+drill[0]+'</p><p>'+drill[1][0]+' · '+drill[1][1]+'</p>');
  }else{
   if(t.given)report+='<p>你填了「'+esc(t.given)+'」。'+(t.ok?'':structureContrast(id,t.given))+'这张牌对应的结构词是「'+q.keys[0]+'」。</p>';
   report+=order.filter(k=>q.multi||picks.includes(k)||rows[k][1]).map(k=>{
    const picked=picks.includes(k),right=rows[k][1];
    return '<b>'+(right?picked?'选对了':t.given?'回到牌图':i===4?'这张牌的结构词':'漏掉的依据':picked?q.multi?'多选了':i===4?'你选的结构词':'你选的细节':'背景信息')+'</b>'+why(k);
   }).join('');
  }
  if(i===9){
   const pic=pins(id),v=t.visual,k=cue[1],answered=rows[picks[0]][1];
   report='<h3>第一步 · '+(v===k?'找到了图上依据':'再认一处图像')+'</h3><p>'+cue[0]+'</p>'+
    (v===k?'':'<p>你选了「'+pic[v][2]+'」。'+pic[v][4]+'</p>')+
    note(pic[k][2]+' · '+cue[2])+'<h3>第二步 · '+(answered?'故事判断吻合':'对照两种做法')+'</h3>'+report;
  }
  const correct=t.ok,change=!correct&&(t.mode==='course'||t.mode==='review');
  if(t.mode==='review'&&(q.skill===4||q.skill===3))report+=list('换个条件再读一次',teachTurn(id));
  if(change&&(i===1||i===2)){
   report+=list('换题前，先认清四处图像',pinLegend(id));
  }
  draw(html+'<section class="ca-tint" role="status" data-result="'+(correct?'match':'review')+'"><small>'+label(id)+' · '+(main?'第 '+(t.step+2)+' 步':'复习')+'</small><h2>'+(correct?'依据吻合':'把两处区别分开看')+'</h2>'+report+
   '<small>'+(correct?'本次只记练习。':'已记下这处错因。')+' 到期再独立回想。</small></section>'+
   (change?'<section class="ca-recap"></section>':'')+
   go('trailNext',change?'换一道题，试着用在别处':i===4&&t.mode==='course'?'对照牌图，读一个故事':main?t.step===10?'完成本课':'继续 · '+trailSteps[t.step+1]:'继续今天课程')+
   (change?link('trailPass','这次先不重试'):'')+leave,{focus:'[role=status]'});
  const recap=root.querySelector('.ca-recap');
  if(recap)repairFeedback(recap,id,t,q);
  return;
 }
 if(!reveal){
  html+=i===4?'<label>填一个结构词，也可以直接点选<input autocomplete="off" maxlength="20" value="'+esc(t.draft||'')+'"></label>'+go('trailCheck','核对填空')+btn('trailChoices','换成点选'):
   go('trailChoices','想好了，选出对应的'+(i===2||i===14?'画面':i===1?'意思':'依据'));
 }else{
  if(paired)html+=evidenceRack(t,q);
  const ready=paired?picks.length===3:picks.length>0;
  const answers=order.map((k,j)=>{
   const mark=paired?false:picks.includes(k);
   const piece=picture?detailTile(id,tile(k),d):'';
   const letter=paired?' data-piece="'+'ABC'[j]+'" aria-label="'+'ABC'[j]+' '+esc(rows[k][0])+'"':'';
   return btn('trailPick',piece+(mark?'✓ ':'')+rows[k][0],j,'ca-choice','aria-pressed="'+mark+'"'+letter+(paired&&ready&&!edits.has(t)?' disabled':''));
  }).join('');
  html+=(picture||i===1?'<div class="ca-cards'+(i===14?' ca-four':'')+'">'+answers+'</div>':answers)+
   '<small role="status">已选 '+picks.length+(paired?' / 3':q.multi?' 项 · 可多选':' / 1')+'</small>'+
   (paired&&picks.length?btn('trailUndo','撤回上一处'):'')+btn('trailCheck','核对答案','','campus-go',ready&&!edits.has(t)?'':'disabled');
 }
 draw(html+(!t.hint?link('trailHint','看一条线索'):'')+link('trailPass','跳过此题，留到下次')+leave,{keep,focus:keep?'':paired&&picks.length?'h3':reveal&&t.choices?'h2':''});
 const input=root.querySelector('input');
 if(input)input.oninput=()=>{t.draft=input.value.replace(/[<>]/g,'').slice(0,20);save()};
}
const trailIs=e=>!!e?.family?.startsWith('trail1/');
function trailReview(id,d,skill){
 // The transfer and matching tasks assess application upright and
 // directional change reversed. For the opposite pair use the dedicated
 // bank; relabelling a task must never be able to pay off another skill.
 if((d==='u'&&skill===4)||(d==='r'&&skill===5))return false;
 const key=id+d+skill;
 const previous=s.history.findLast(e=>e.id===id&&e.side===d&&e.skill===skill&&e.mode!=='skip');
 const pool=skill===2?[2,11]:skill===3?[4,12]:[9,d==='u'?6:8,13];
 // Old mistakes and their original answer rows remain readable.
 if(skill<2||(!trailIs(previous)&&!s.mistakes[key]&&!previous?.trace))return false;
 const last=previous?.family;
 const index=pool.filter(i=>trailTask(id,{i,d,anchor:0}).family!==last);
 // Give the unpractised direction of an existing scene a turn. Its family
 // remains shared, so this is still guided practice even on a new day.
 const unseenDirection=skill>=4&&index.includes(9)&&!s.history.some(e=>e.family===sourceKey(id,'transfer')&&e.side===d);
 const i=unseenDirection?9:index.find(i=>!s.history.some(e=>e.family===trailTask(id,{i,d,anchor:0}).family))??index[0];
 startTrail(id,i,'review',d,i,undefined,undefined,skill);return true;
}
function trailRecord(a,q){
 const {drill:t,id}=a;
 const {i,picks,targets}=t;
 const d=i===10&&t.mode==='course'&&!picks.includes(1)?'r':i===10&&t.mode==='course'&&!picks.includes(0)?'u':q.side||t.d;
 if(i===10&&t.mode==='course')q.skill=d==='r'?4:5;
 const contentOk=targets?targets.every((k,j)=>picks[j]===k):t.given?
  q.keys.some(k=>E.form(k).toUpperCase()===E.form(t.given).toUpperCase()):
  q.options.every((x,j)=>x[1]===picks.includes(j));
 const ok=contentOk&&(i!==9||t.visual===transferCases[id].cue[1]);
 t.done=true;t.ok=ok;
 const retry=t.mode==='repair'||t.mode==='again',repeat=retry||s.history.some(e=>e.family===q.family);
 const trace={i,anchor:t.anchor,picks:picks.slice(),hint:t.hint,retry,typed:!!t.given,...(targets?{targets:targets.slice()}:{}),...(i===9?{visual:t.visual}:{})};
 const key=id+d+q.skill,error=s.mistakes[key];
 if(i===9){
  const imageOK=t.visual===transferCases[id].cue[1];
  log(id,d,2,q.family,'lesson',imageOK,{repeat,assisted:true,trace:{...trace,image:true}});
 }
 log(id,d,q.skill,q.family,'lesson',contentOk,{repeat,assisted:true,trace});
 // A just-seen answer cannot resolve an error. A different unprompted
 // exercise at a later review can retire a practice error, never a paper.
 const remedial=error&&s.history.findLast(e=>e.id===id&&e.at===error.at&&e.family===error.family&&e.side===d&&e.skill===q.skill&&!e.ok);
 if(contentOk&&!t.hint&&remedial?.mode==='lesson'&&error.family!==q.family&&t.mode==='review'&&reliable()&&now()-error.at>=E.day)delete s.mistakes[key];
 expose(id,d,[1,2,4,5,q.skill],'随堂核对');
 save();activity();
}
function trailAdvance(a,pass=false){
 const {id,drill:t}=a,{step,i,mode,anchor}=t,q=trailTask(id,t),d=q?.side||t.d;
 const main=mode==='course'||mode==='repair';
 if(q&&pass&&!t.done){
  const at=now(),key=id+d+q.skill;
  s.history.push({id,side:d,skill:q.skill,at,mode:'skip',family:'暂缓',valid:false});
  const touch=s.touches[key]||{id,side:d,skill:q.skill,step:0,misses:0};
  if(!touch.due||touch.due<=at||touch.due>at+E.day)touch.due=at+E.day;
  s.touches[key]=touch;
  expose(id,d,[q.skill],'随堂跳过');
 }
 if(q&&!pass){
  if(!t.done)return;
  // The old correct-fill path skipped the inference entirely. When the
  // fill was missed, its original repair already covers the same family.
  if(mode==='course'&&i===4&&t.ok)return startTrail(id,12,'course','u',4,anchor);
  if(!t.ok&&['course','review'].includes(mode)){
   const other=i===12&&mode==='course'?11:({1:14,2:11,4:12,6:15,8:16,9:17,10:18,11:2,12:4,13:9,14:1,15:9})[i];
   const at=q.multi||q.targets?null:t.order.indexOf(q.options.findIndex(r=>r[1]));
   const nextAnchor=i===12&&mode==='course'?Number([...storyPins[id]].find(k=>+k!==anchor)):
    i===10?(!t.picks.includes(1)?1:!t.picks.includes(0)?0:2):
    i===1||i===2?Number(revisitPins[id][anchor]):(anchor+1)%3;
   return startTrail(id,other,main?'repair':'again',d,step,nextAnchor,at);
  }
 }
 if(!main)return afterReview();
 if(step===10)return finish(id);
 // The repair used its own pin. Resume from the actual preceding
 // question, even if that pin was chosen by a previous release.
 const before=mode==='repair'&&i===14?s.history.findLast(e=>e.id===id&&e.trace?.i===1&&!e.trace.retry):null;
 const follow=before?.trace.anchor??anchor;
 startTrail(id,step+1,'course',d,step+1,follow);
}
function trailAction(a,action,v){
 const {id,drill:t}=a,q=trailTask(id,t);
 if(action==='trailNext'||action==='trailPass')return trailAdvance(a,action==='trailPass');
 if(!q||t.done)return;
 switch(action){
 case 'trailPoint':t.point=t.visualOrder[+v];break;
 case 'trailLock':if(t.point===undefined)return;t.visual=t.point;break;
 case 'trailChoices':t.choices=true;break;
 case 'trailHint':t.hint=true;expose(id,t.d,[1,2,4,5,q.skill],'随堂提示');break;
 case 'trailSlot':
  if(!q.targets||!Number.isInteger(+v)||+v<0||+v>=t.picks.length)return;
  if(edits.get(t)===+v)edits.delete(t);else edits.set(t,+v);
  return trailPage(a,true);
 case 'trailUndo':edits.delete(t);t.picks.pop();break;
 case 'trailPick':{
  const k=t.order[+v];
  if(q.targets){
   if(edits.has(t)){t.picks[edits.get(t)]=k;edits.delete(t)}
   else if(t.picks.length<3)t.picks.push(k);
   else return;
  }
  else if(q.multi){const j=t.picks.indexOf(k);if(j<0)t.picks.push(k);else t.picks.splice(j,1)}
  else t.picks=[k];
  break;
 }
 case 'trailCheck':
  if(edits.has(t))return;
  if(q.keys&&!t.choices){
   const given=values()[0]?.trim();
   if(!given||/[<>]/.test(given))return window.TP.toast('可以写一个词，也可以换成点选');
   t.given=given;
  }else if(!t.picks.length||q.targets&&t.picks.length!==3)return;
  return trailRecord(a,q);
 default:return;
 }
 if(!save())return;
 const held=action==='trailPoint'||action==='trailPick'||action==='trailUndo';
 trailPage(a,held);
 if(held&&q.targets){
  const box=root.querySelector('.ca-rack'),submit=root.querySelector('button.campus-go:enabled');
  if(submit)revealConfirmation(box,submit);
  else if(box.getBoundingClientRect().top<0)box.scrollIntoView({block:'start'});
 }else if(held){
  const picked=root.querySelector('.ca-choice[aria-pressed=true][data-value="'+v+'"]');
  const check=root.querySelector('button.campus-go:enabled');
  if(picked&&check)revealConfirmation(picked,check);
 }
}
function trailMistake(e){
 if(!e.trace)return '';
 // The event records the learner's direction, while the saved drill
 // distinguishes the contrast variant from the older image exercise.
 const contrast=e.trace.i===18&&e.skill===4;
 const t={...e.trace,d:contrast?'r':e.side},q=trailTask(e.id,t);
 if(t.i===9&&t.image)return '<br>'+esc((t.retry?'错后变式':e.repeat?'再练':'首答')+' · 牌面依据 · '+pins(e.id)[t.visual][2]+(e.ok?'':'。'+transferCases[e.id].cue[2]));
 const j=t.targets?.findIndex((v,k)=>t.picks[k]!==v);
 const k=t.targets?t.picks[j]:t.picks.find(k=>!q.options[k][1]);
 const extra=e.ok?'':k!==undefined?' · '+q.options[k][0]+'。'+q.options[k][2]:t.typed?' · 看结构词 '+q.keys[0]:' · 再找出遗漏的依据';
 return '<br>'+esc((t.retry?'错后变式':e.repeat?'再练':'首答')+(t.hint?' · 看过线索':'')+' · '+(contrast?'换一幕 · 辨认方向':trailSteps[t.i]||drillTitle[t.i])+extra);
}
