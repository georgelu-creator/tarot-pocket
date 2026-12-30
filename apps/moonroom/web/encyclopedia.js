/* The reference can be rendered with only these catalogues and plain HTML helpers.
   Only explicit bibliography links ever leave the offline app. */
(() => {
 'use strict';
 const chapters={meaning:'牌义',image:'图像',topics:'领域',stars:'对应',sources:'原典'};
 // Reference-only editorial notes. Terms follow the individual book entries
 // (II §2 for trumps, III §2 for suits). The final field, only for suits,
 // is an editorial comparison with III §4, not an alternative primary text.
 const supplement='https://sacred-texts.com/book/the-pictorial-key-to-the-tarot/section-4-some-additional-meanings-of-the-lesser-arcana';
 const greater='https://sacred-texts.com/book/the-pictorial-key-to-the-tarot/section-3-the-greater-arcana-and-their-divinatory-meanings';
 const sourceNotes={
   m00:['in search of experience','寻求经验',
     '崖边的青年暂时停步，狗还在跃动。韦特用这个瞬间表现经验尚待展开的好奇。现代常说的「新起点」取自这段图说。翻到占义一章，同一张牌正位竟会出现愚行、狂热等警示。'],
   m01:['endless cord','无尽之绳',
     '韦特把头顶的横八字比作一根没有尽头的绳子，把它和生命联系在一起。今天说「善用资源」则着眼于桌上的器物。两处符号各有侧重，桌上有工具本身无法保证成功。'],
   m02:['Tora','卷上的律法',
     '韦特将这个词解释为大律法与隐秘的律法。披风只遮住一部分卷文，于是「未显露」仍留有线索，一些内容已经说出，另一些只留下暗示。现代谈直觉，仍须给未知留出位置。'],
   m03:['universal fecundity','万物的生发力',
     '画面中庄稼已经开始成熟。韦特把这种生长扩展到整个自然界。现代用「滋养」描述支持生长的过程，原书占义则也保留隐情、疑虑等不确定的一面。'],
   m04:['realization','使之实现',
     '这里的词和执行权并列，指让一项意志在现实中成立。现代所谓「边界」取自权力的行使范围。原书的逆位还保留了仁厚与同情，权威减弱也可能表现为宽让。'],
   m05:['power of the keys','钥匙代表的权柄',
     '两把钥匙和跪在前面的人指向公开传授教义的资格。现代谈「传承」，常着眼于获得引导的一面。占义里结盟与拘束同时出现，恰好留下制度也会限制成员的另一面。'],
   m06:['human love','人间之爱',
     '韦特有意舍去一个人在美德与恶习之间犹豫的旧构图，让两个人一同站在日光下。「选择」是现代从双方意愿引申出来的读法，原书更直接地谈爱与吸引。'],
   m07:['triumph in the mind','心智上的胜利',
     '韦特把驾车者解开斯芬克斯之谜的本领放在首位，同时指出理智也有到不了的地方。现代谈「统合方向」，关注的是胜利之后能否继续驾驭两股力量。'],
   m08:['chain of flowers','花串做的链子',
     '花链能牵住狮子，因为书中写它在这一刻以前已经驯服。现代所说的「温和坚定」着眼于两者已有的关系。韦特也在这段图说中交代了将力量换到第八号的安排。'],
   m09:['attainment','已经抵达的境界',
     '灯举在高处，斗篷没有遮住它。韦特强调此人已经抵达，还可以照见后来者的路。现代说「独处」容易遗漏这份向外的指引。第三部收录的伪装、背叛则另有来路。'],
   m10:['perpetual motion','永不停息的运动',
     '转轮周围的形象在变化，轮顶却保有平衡。现代所说的「周期」取自这个动静关系。第三部的逆位从增长一直写到过剩，翻转牌面并不会把好运直接变成厄运。'],
   m11:['according to his works','依其所行',
     '韦特讨论的是行为和后果之间的道德秩序，还把它与神恩区分开来。今天常从天平引申出「衡量证据」。原书另录的诉讼胜负是历史占说，不能当作现实裁判的保证。'],
   m12:['life in suspension','悬停中的生命',
     '木架仍在生叶，人也安然入神。韦特用两处细节区分悬停与死亡。现代由倒置姿态想到「换个角度」，原书逆位却还谈到人群和政治共同体，含义跨到了个人之外。'],
   m13:['transformation','形态的转变',
     '黑旗上的玫瑰与远处的日光，让终结之外还留有变化的余地。今天常用这层图义描述一个阶段的告别。第三部更严厉的旧辞属于历史记录，不能据此预告人的生死。'],
   m14:['essences of life','生命的精华',
     '在韦特笔下，两杯之间流动的东西有精神含义。现代所说的「调和」把关注点放在倒入与承接的分寸。到第三部，正位甚至谈到俭朴和经营，落在具体的用度上。'],
   m15:['two chains','两条锁链',
     '韦特特别写到高踞其上的形象自身也受束缚。现代借锁链谈相互依附，有时把逆位理解为束缚松动。原书的逆位仍有盲目与软弱之义，未许诺解脱。'],
   m16:['House of Falsehood','虚妄之屋',
     '韦特讨论一套失去真实根基的教义如何破裂。现代所谓「结构失效」由此扩展到日常生活。第三部所录灾祸是另一层旧说，图里高塔倒塌无法证明现实中有特定灾难。'],
   m17:['Gifts of the Spirit','精神的馈赠',
     '两壶水源源倒出，韦特在图说里强调给予。占义一章却先列失落，再列希望。现代说「修复」取了水能再度滋润土地这一层，保留了经历损失后才需要恢复的意味。'],
   m18:['reflected light','反射的光',
     '路依然存在，只是月光不足以照清远方。韦特用犬与狼对应面对未知的恐惧。现代所谓「迷雾渐散」是一种可能，书中逆位仍留有较轻的差错，远没有完全看清。'],
   m19:['simplicity','纯真质朴',
     '韦特让白马上的孩子代表一种带有智慧的纯真，又把阳光写成直接照临的光。现代常由此说「清晰」。第三部逆位只把幸福的程度调低，仍保留幸福本身。'],
   m20:['summons','召唤',
     '号角来自画面上方，韦特却说听见并回应召唤的地方在人心之内。「复盘」是今天对这种回应的日常化解释。旧辞里的审议、判决甚至列在逆位，与牌名的直观含义有出入。'],
   m21:['perfection','圆满',
     '韦特在图说里写整个宇宙趋于完整。今天用「完成」指一个阶段告一段落，尺度已小了许多。第三部还写航行、迁居与出逃，圆满的形象也能和离开原地并存。'],
   w01:['clouded joy','蒙上阴影的喜悦',
     '原书逆位在败落之后仍写到喜悦。这给「热情消退」留下一点余地，起步受挫和依然喜欢一件事可以同时成立。',
     '补遗把灾患列在正位，把出生放到逆位。出生在正文却属正位，两处方向正好相反。'],
   w02:['no marriage possible','两说难以调和',
     '这里的婚配是比喻。韦特说难以调和的是财富和忧苦两组占义。现代的「规划」回到持球者向远处看的动作，暂把这份矛盾搁在一旁。',
     '补遗把失意限定为年轻女子遇到的小挫折，范围窄于正文。'],
   w03:['established strength','已立稳的实力',
     '书中说海上的船载着此人自己的货物。因此「远望」还带有已经付诸行动、等待回响的意味。正文逆位讲困境告终，和今天常说的回音迟来有别。',
     '补遗再次把事业向好与协作联系起来，呼应正文中能提供帮助的商人。'],
   w04:['haven of refuge','可以安身的港湾',
     '花环和举起的花束容易让人先想到庆祝，韦特还写到休憩与安身。现代所谓「归属」承接后一层。原书甚至明说方向改变时吉意仍在。',
     '正位另录意外的好运，逆位有关于已婚女子子女相貌的旧说，延续两面皆吉的特点。'],
   w05:['mimic warfare','模拟的争斗',
     '挥动木杖的青年也可能只是在较量本领。现代区分「竞争」与「恶性竞争」，正好保留了游戏和冲突之间那条会移动的界线。',
     '补遗把争胜写到投机获利，逆位又认为争论可能转为有利。两者都属旧占辞。'],
   w06:['great news','重大消息',
     '戴桂冠者既可以是受欢呼的胜者，也可以是传递捷报的信使。现代所谓「获得认可」选取了前一种身份，众人目光还可能投向他带来的消息。',
     '正文逆位有无限期的拖延，补遗逆位却让久候的愿望实现。两处都写等待，结局迥异。'],
   w07:['vantage position','有利地势',
     '六根杖从下方伸来，人数占优的一方却居低处。韦特据此说明何以能守。现代的「坚持」因此包含对立足之处的判断，单靠勇气难以概括。',
     '补遗只留下按外貌辨认孩子的旧称，已脱离高处防守的构图。'],
   w08:['swiftness','迅疾',
     '原文说杖已经接近飞行的终点。这里的快带有「即将抵达」的方向，和一时兴起、刚要出发的冲动还有一段距离。',
     '正文逆位提到的已婚者家庭争执，在补遗中单独列出，未再标为逆位。'],
   w09:['strength in opposition','面对抵抗的力量',
     '人物还在等候，身后八根杖已排成栅栏。所谓「警觉」包括尚未交锋时的准备，正文连正位也列有延期和搁置。',
     '补遗仅笼统判为不利，省掉了正文中当事人有能力抵挡的条件。'],
   w10:['oppression','重压',
     '韦特写到，收获本身也能成为沉重的负担。画中人手里一根杖都没有丢。现代从「责任分配」谈减负，原书逆位却仍可指麻烦和计谋。',
     '补遗给困难与矛盾加了条件，须看附近是否出现吉利的一张。'],
   w11:['proclamation','公开宣告',
     '站立的侍从在书中正在宣告消息。现代从他端详权杖的神态引申出「探索」，关注点从传话的身份移到了对新事物的兴趣。',
     '补遗把人物具体写成寻觅对象的年轻人，逆位保留不利消息。'],
   w12:['precipitate mood','急切的心境',
     '韦特让马的动作透露骑手的心境，尽管身穿铠甲，他此行并无战事。「冒险」是对行事风格的概括，原书正位更具体地列了远行、迁居。',
     '正位另有疏离之说，逆位提到可能受阻的婚事，都延续了分离或中断的主题。'],
   w13:['magnetic','富有吸引力',
     '韦特用这个词刻画王后对人的吸引力。现代所说的「感染力」与此接近。正文逆位仍列乐于助人，嫉妒一义另附条件，不能只凭方向定性。',
     '收成可以有多层含义。逆位写有善意却没有施展的机会，仍然保留善意。'],
   w14:['conscientious','尽责',
     '王冠和狮纹容易引人想到权力，占义里反复强调的却是诚实。现代用「担当」连接这两面。原书逆位的严厉也可以与宽容共存。',
     '补遗另谈良缘，逆位甚至指值得采纳的劝告，和单纯负面的强势有距离。'],
   c01:['nourishment','滋养',
     '原文将滋养、居所和圣餐意象写在一起。现代由满溢的水想到「感受萌发」。还有个容易忽略的版本细节，韦特写四道水流，这幅牌图却能数出五道。',
     '补遗正位侧重坚定的意志和不可改变的法则，逆位却提到处境忽然变化。'],
   c02:['pledging','彼此致意、相互许诺',
     '两个人同时举杯，动作有来有往。原书还列了友谊与和谐，范围比恋爱更广。现代把逆位读作「回应错位」取自双方动作的平衡，不能将它说成原书逆位的直译。',
     '正位还谈到事业与荣誉。逆位单列 Passion，译作激情。这个词也出现在第二节正位清单里，不能只凭它判断两人是否相爱。'],
   c03:['conclusion','事情告一段落',
     '三人举杯可以是在庆贺某件事有了结果。正文连逆位也写到完成，随后才提享乐过度。现代的「热闹而疏离」着眼于人在庆祝时能否感到连接。',
     '正位有军人意外晋升的旧说，逆位所列慰藉、复原、事情结束，与正文正位也有重合。'],
   c04:['satiety','饱足以至生厌',
     '树下的人面前还有三杯，云中又递来一杯。一旦已经足够，再好的馈赠也可能难以带来安慰。现代说的「重新审视」由此留下了拒绝与尚未看见两种可能。',
     '正位另有事与愿违之义。逆位的预感与正文逆位所列预兆相近，未必要求立刻接下新杯。'],
   c05:['something remains over','仍有余留',
     '韦特在讲损失的同一句里就加了保留。背后两杯站立与眼前三杯倾倒同时发生，今天说「尚存资源」有清楚的画面依据，仍不能替人物决定何时走出失落。',
     '正文所说的继承可能不及预期，补遗却偏向有利的遗赠，逆位还细写久别亲人的归来。'],
   c06:['unfamiliar precinct','陌生的地方',
     '孩子和旧园让人想起过去。韦特另录一说，孩子恰好来到陌生之地。这两个方向在正位里就已并存，现代的「回忆」只取了第一层。',
     '正位保留愉快的回忆。逆位另录很快收到遗产的说法，远比正文的「将来」具体。'],
   c07:['nothing permanent','没有持久之物',
     '七杯里的形象都能想见，却未必能在现实里持续。现代把它们读作多个选项，需要区分一个念头成形和一项计划已可落实。',
     '补遗逆位写成功时附有与圣杯三同现的条件。正文逆位说的是意志与决心，两处不能互相替换。'],
   c08:['slight consequence','影响有限',
     '原文提到一度看得很重的事，后来可能显得无足轻重。于是背身离开也可能来自重新衡量。现代讨论去留，和正文逆位的宴饮欢愉相距颇远。',
     '正位另记婚配，逆位谈十分满足，后者更接近正文逆位的欢庆。'],
   c09:['contentment','满足',
     '书里的人已经饱餐一顿，身后还有余酒。现代常说的「愿望」容易让人想到未来，画中表现的却是此刻已经享有的丰足。',
     '补遗把正位的吉意限定于军人，逆位又可指生意顺利。'],
   c10:['after their own manner','以各自的方式',
     '大人抬头望着彩虹，孩子们根本没注意到异象，仍跳得很开心。今天说「共享幸福」，其中也容得下不同的人被不同的事物打动。',
     '正位把圆满具体写成超出预期的婚姻，逆位另录悲伤与激烈争执。'],
   c11:['taking form','逐渐成形',
     '韦特把杯中探头的鱼比作心里刚有了形状的意象。现代所谓「新感受」保留这份初生的惊奇，正文还让侍从担任带来消息的人。',
     '正位的一般吉意同失恋的年轻人并列，逆位另录阻碍。两种正位说法也能彼此冲突。'],
   c12:['invitation','邀请',
     '骑手安静地接近，杯子还举在自己手中。韦特把邀约和提议列在同一组，现代说「追求」也停在接近这一步，尚不涉及对方会怎样答复。',
     '补遗把来访者写成意外带钱来的朋友，逆位另提不合常规的情形。'],
   c13:['she also acts','她也付诸行动',
     '韦特写她有所看见，行动又反过来滋养想象。现代用「同理」概括这份敏感，还要保留回应的部分，否则容易把凝视杯子读成只沉浸于内心。',
     '补遗正位对女性品行存疑，逆位却记录有利的婚配。这种按性别和身份评人的说法带有时代局限。'],
   c14:['responsible','负有责任',
     '书中把责任感和公平、艺术、学识并列。现代从海面起伏而王座稳定引申出「情绪调节」，将外在角色转为对内在分寸的描述。',
     '补遗告诫人提防有地位者借帮助掩饰恶意，与正文明写的乐于相助恰成反面。逆位另记损失。'],
   s01:['triumph of force','力量的胜出',
     '剑尖托起王冠，韦特强调的是一种足以压倒别的东西的力量，连爱与恨都可能被放大。现代从剑锋引申出「辨别」，仍要区分作出鲜明判断和判断确实正确。',
     '补遗将极度繁荣与极度困厄并列，把正文的「过度」推向两种不同结局。'],
   s02:['equipoise','均衡',
     '原书里的和谐带着条件，双方仍然持剑。现代的「僵持」和古义的「均衡」描述着同一个动作，区别在于平衡能否让人安心。',
     '正位另有馈赠和庇护的身份旧说，逆位则谈与不诚实的人打交道，接近正文的欺瞒。'],
   s03:['division','分开',
     '雨云下的心形十分醒目，原书却也列了远离、缺席与延迟。现代所说的「刺痛」更贴近感受，单凭这个形象无法认定具体的感情事件。',
     '补遗将分离具体写成爱人离去，逆位另有相见之说。正文逆位侧重的却是混乱。'],
   s04:['effigy','墓上的卧像',
     '韦特写的是骑士墓上的祈祷像。现代取静卧的姿势谈「休整」，实际把一个纪念性的雕像转成了暂时退下的活人。由此可见静止为何有多种读法。',
     '补遗的逆位把有限的成功同审慎料理事务相连，延续正文所说的明智管理。'],
   s05:['in possession','占有其地',
     '画中人留在场上，另外两人离去。正文给出的却有失名和损失。今天说「胜负的代价」，恰好区分了谁占据场地和谁真正有所收获。',
     '正位另说财富受到损害，逆位转入哀悼，和正文的损失之意相接。'],
   s06:['further shore','彼岸',
     '韦特还写到载重不大，摆渡人在能力之内可以应付。现代的「过渡」保留了这份可行性，但船仍在水上，抵达后的生活怎样不在画里。',
     '补遗正位写旅途愉快。逆位另录诉讼不顺，和正文中的公开、表白是两条不同的旧说。'],
   s07:['attempt','尝试',
     '人带走五把剑，两把还在原处。韦特承认各种占义分歧很大，计划也有失败的可能。现代从动作推想到「有所保留」，无法单凭画面判定人物有意欺骗。',
     '正文逆位收录忠告，补遗更进一步写到好建议可能没有被采纳。'],
   s08:['temporary durance','暂时的拘束',
     '韦特把眼前的束缚写成暂时的处境，未说明何时能脱困。现代由蒙眼想到「盲点」，仍要承认绳索与剑的存在。困局有变化的可能，也可以包含现实限制。',
     '补遗把诽谤落实到针对女性的流言，逆位则提亲属离开。这些具体身份是旧占说的限定。'],
   s09:['reasonable fear','有来由的恐惧',
     '这个词组出现在逆位。韦特收录的恐惧也可能有根据。现代从夜里掩面的姿态读到「反复思虑」，仍不足以断定担心的事全是想象。',
     '补遗逆位再次强调怀疑可能有根据。正位另有人物身份上的教士之说，与夜间的场景关联很弱。'],
   s10:['none of these are permanent','这些都不会持久',
     '韦特说逆位的获益、成功与青睐都难以持久，未说明会持续多久。远处天色转亮是画面细节。现代由此想到「恢复」，可以理解为最难熬的时候过去后，出现了喘息的机会。',
     '补遗中关于受困的说法另有特定排列条件，逆位的获胜则限定于战时军人，不能当作通用结论。'],
   s11:['examination','审察',
     '侍从边走边左右张望。正文把查验和窥探并排列出，同一种警觉也可能越过界线。现代的「好奇」只取其中较为开放的一面。',
     '补遗将窥探落实到打听隐私，逆位另记令人吃惊的消息。'],
   s12:['in full course','全速前进',
     '韦特把骑手比作传奇中的骑士。正位兼收勇敢与愤怒，速度可以服务于两者。现代读为「果断」时也要保留方向是否经过判断的问题。',
     '补遗沿用军人的身份，正位谈英勇行为，逆位转到争执，侧重点从能力移到了遭遇。'],
   s13:['familiarity with sorrow','熟悉悲伤',
     '原文从王后的表情读到历经悲伤，甚至提醒持剑未必象征权力。现代的「清醒与边界」借用了竖起的剑和伸出的手，给原书的离散之意加上了主动的一面。',
     '正位把人物限定为寡妇。逆位对女性品性的指控属时代旧说，不能据此给现实人物贴标签。'],
   s14:['judgment','裁断',
     '韦特强调国王因职务而具有裁断权。现代的「逻辑」侧重判断的过程，旧义的重心还在于这个人有权让裁断发生效力。',
     '补遗列出律师、议员、医生等身份，逆位还收有终止耗费过大的诉讼之说。'],
   p01:['material conditions','物质条件',
     '韦特认为即使逆位也可能很富有，区别在于这些条件是否对拥有者有益。现代从掌中托出的星币想到「机会」，仍可保留拥有和受益之间的距离。',
     '正位被列为格外有利，逆位甚至可能分到意外发现的财宝，再次保留财富本身。'],
   p02:['Enforced gaiety','强作欢颜',
     '两枚星币随着舞步起落，动作尚能维持，心情却未必轻松。现代用「勉力维持」描述逆位，承接的正是外在灵活和内在负担的差距。',
     '补遗认为烦恼或有被想象放大的部分。逆位另列无知与不公，和正文的强颜欢笑不同。'],
   p03:['skilled labour','熟练的技艺劳动',
     '原书把修道院的雕匠写成已能正式承担工作的匠人。现代的「协作」还看见旁边两人手里的图纸，把一个人的专业能力放进了共同商议的过程。',
     '正位另有长子成名的身份旧说，逆位则明确把含义留给前后文。'],
   p04:['cleaving','紧守不放',
     '头顶、怀中、脚下都有星币。韦特把拥有的保障和对所有物的紧抓列在一起。现代所谓「安全感」，正落在守得住与不肯松手之间。',
     '正位另记未婚男子收到女子的好消息，逆位保留受阻的意思，与正文的延迟相通。'],
   p05:['destitution','穷困无依',
     '两个人都在亮窗外。正文一面强调物质匮乏，一面又记录亲密和相爱，并承认难以调和。现代由亮窗想到「支持的可能」，画面并没有画出援助已经到来。',
     '补遗正位转而强调靠理智掌握境遇，逆位却列感情困扰，恰好再次交错了钱财与情感两条线。'],
   p06:['weighs','称量',
     '人物一边给出钱币，一边还握着秤。韦特借此写他的善意与成就。现代的「资源分配」多追问了一层，数量由谁衡量，谁有权决定。',
     '正文提到眼下的兴盛，补遗却告诫不可倚赖眼前境况。逆位另谈抱负受阻。'],
   p07:['looks intently','凝神注视',
     '原文写的是人倚杖注视已有的星币。现代说「耐心评估」取自这个停下来的动作。第三部列出的占义分歧很大，画里的停步并未许诺收获的日期。',
     '正文逆位把担忧限定在拟借出的钱上，补遗逆位才把不耐、忧虑和猜疑并列，范围更宽。'],
   p08:['craftsmanship','工艺与手艺',
     '韦特笔下的石匠既在动手，也把作品陈列出来。现代的「反复打磨」来自这一排成品。逆位还有更尖锐的一层，手艺依旧高明，心思却用在算计上。',
     '正位另记有业务往来的年轻人。逆位把正文的苛索与高利贷具体写成卷入借贷纠纷的风险。'],
   p09:['Possibly','也许',
     '庄园丰饶，韦特说也许归这位女子所有，特意留下余地。现代的「独立」取自她独自在园中从容站立的姿态，无法仅凭所处环境断定财产归属。',
     '补遗要合看前后文，认为相邻条目所示的事会很快发生。逆位另有希望落空的旧说。'],
   p10:['archives','家族档案',
     '韦特把档案、家世和住所都列入占义。画里长者、成人与孩子同处一道拱门内外，现代所谓「传承」由此也包含家族记忆和保存它的方式。',
     '补遗单列房屋和居所，价值随上下文而定。逆位是一场际遇，吉凶都可能。'],
   p11:['Application','用心钻研',
     '这个词紧挨着求学和学识，人物目光始终留在星币上。现代由此说「专注」。正文另录传递消息一义，同一位侍从也能以传信者的身份出现。',
     '补遗改按年龄与职业辨人，提到孩子或年轻军人。逆位另录失势与劫掠。'],
   p12:['enduring','有耐力的',
     '韦特先用这个词写马，再说骑手也有相同气质。「可靠」由能持续负重而来。正文逆位的停滞提醒人，走得慢和已经停止之间还有区别。',
     '补遗正位提到实用的发现，逆位称勇者暂时无业。即使无事可做，能力也可能还在。'],
   p13:['greatness of soul','宽厚的胸怀',
     '韦特从王后的神情谈到胸襟和稳重的智慧。现代从她捧住星币、身旁草木繁盛的图像延伸出「日常照顾」，宽厚在这里有了具体的生活形式。',
     '正位把富足写成亲属馈赠或优渥婚配，逆位另录疾病。这类历史说法没有诊断意义。'],
   p14:['realizing intelligence','把想法落实的才智',
     '韦特在这一页专门谈到，旧牌组常画流通的钱币，而这个花色的占义并不局限于钱财。现代的「管理」也保留了把本领转成持续成果这一层。',
     '补遗给出商人、师长等人物身份，逆位则沿用按年龄和品性辨人的旧式描述。'],
 };
 const topics={love:'感情与关系',career:'事业与工作',money:'金钱与资源',study:'学业',life:'日常生活'};
 const keyText=t=>t.trim().toLowerCase().replace(/\s+/g,'');
 const aliases={m00:'愚者 傻瓜',m01:'魔法师 魔术士',m02:'女教皇 女司祭',m03:'女皇 皇后',m05:'教宗 大祭司',m06:'爱人 恋人们',m09:'隐者 隐遁者',m10:'命运轮',m12:'倒悬人 吊人 悬吊者',m13:'死亡',m15:'魔鬼',m16:'塔 闪电塔',m17:'星辰 希望之星',m20:'审判日 最后的审判'};
 const normalize=q=>keyText(q.normalize('NFKC')).replace(/钱币|金币|圆盘|五芒星/g,'星币').replace(/錢幣|星幣/g,'星币')
   .replace(/聖杯/g,'圣杯').replace(/寶劍|刀剑/g,'宝剑').replace(/權杖|棍棒/g,'权杖')
   .replace(/(权杖|宝剑|星币|圣杯)(?:的|之)?(10|[1-9]|一|首牌|公主|女王|侍者|随从|A)$/i,
     (_,s,n)=>s+({1:'王牌','一':'王牌',A:'王牌',a:'王牌',首牌:'王牌',公主:'侍从',侍者:'侍从',随从:'侍从',女王:'王后',10:'十'}[n]||'〇一二三四五六七八九'[+n]));
 const lookup=new Map();
 function search(suit,value,saved){
   const raw=keyText(value).replace(/[·•.—-]?(正位|逆位)$/,'');
   const q=normalize(raw.endsWith('牌')&&!/(权杖|宝剑|圣杯|星币|钱币|金币|圓盤|圆盘)(王|首)牌$/.test(raw)?raw.slice(0,-1):raw);
   const exact=Object.values(CardAtlas).find(c=>q===keyText(c.name)||q===keyText(c.en)||(aliases[c.id]||'').split(' ').includes(q)&&q);

   return Object.values(CardAtlas).filter(c=>{
     if(suit!=='all'&&!(suit==='star'?saved.includes(c.id):c.id[0]===suit))return false;
     if(!q)return true;
     if(exact)return exact.id===c.id;
     if(!lookup.has(c.id)){
       const a=Correspondences[c.id],d=CardDefinitions[c.id];
       lookup.set(c.id,keyText([c.name,c.en,aliases[c.id]||'',c.group,c.rank,a.element+'元素',a.astrology,...c.keywords,...d.reverse,...c.symbols.map(x=>x.detail)].join('|')));
     }
     return lookup.get(c.id).includes(q);
   });
 }
 function article(id,reversed,saved,chapter,{act,esc,face,I}){
   const c=CardAtlas[id],d=CardDefinitions[id],a=Correspondences[id],h=MajorHistory[id]||MinorHistory[id];
   const active=Object.hasOwn(chapters,chapter)?chapter:'meaning';
   const keywordLabel=(reversed?'逆位':'正位')+'关键词';
   const keywords=`<div class="lex-keywords" role="group" aria-label="${keywordLabel}"><span>${keywordLabel}</span><div>${(reversed?d.reverse:c.keywords).map(k=>`<strong>${esc(k)}</strong>`).join('')}</div></div>`;
   const text=t=>`<p>${esc(t)}</p>`;
   const heading=t=>`<h3>${esc(t)}</h3>`;
   const link=(url,name)=>`<a rel="noopener noreferrer" target="_blank" href="${esc(url)}">${esc(name)} <span aria-hidden="true">↗</span></a>`;
   const pair=(label,t)=>`<div class="lex-pair"><strong>${label}</strong>${text(t)}</div>`;
   function both(info){
     const up=pair('正位',info.upright),down=pair('逆位',info.reversed);
     return reversed?down+up:up+down;
   }
   function traditions(){
     const refs=c.references;
     const page=(label,url)=>link(url,'塔罗网 · '+(refs.alias||c.name)+label);
     const up=page('正位',refs.upright),down=page('逆位',refs.reversed);
     return (c.traditions?heading('现代解释与传统占义的分歧')+text(c.traditions.note):'')+
       '<section class="lex-references">'+heading('延伸阅读 · 现代解说')+
       text('以下为中文作者的不同读法，与韦特原书分列。外部文章需联网打开。')+
       link(refs.luke,'Luke · '+c.name+'的正逆位释义')+(reversed?down+up:up+down)+'</section>';
   }
   const title={meaning:'现代牌义',image:'画面与象征',topics:'各领域的含义',stars:'元素与占星',sources:'韦特《塔罗图解》'};
   function sources(){
     const major=!!MajorHistory[id], [term,gloss,note,variant]=sourceNotes[id];
     const part=major?'第三部第三节':'第三部第二节';
     const location=major?'第二部第二节':'第三部第二节';
     const key=c.en.split(' of ').reverse().join(' · ');
     const fold=(label,body,open=false)=>`<details class="lex-topic"${open?' open':''}><summary>${esc(label)}</summary>${body}</details>`;
     const origin=`<div class="kicker">${location} · 原词与现代释义辨析</div>
       <h3><q lang="en">${esc(term)}</q> · ${esc(gloss)}</h3>${text(note)}`;
     const image=heading(location+' · 图像与象征')+text(h.image)+
       (major?link(h.pictureSource,c.name+'图说原文 · '+c.en):text('图说结合原书与史密斯牌图，画面细节有些只见于图中。'));
     const senses=heading(part+' · 传统占义摘述')+
       pair('正位',h.upright)+pair('逆位',h.reversed)+link(h.source,c.name+'占义原文 · '+c.en);
     const other=major?fold('图说与占义为何有出入',text('第二部是韦特对图像内涵的阐释。第三部收录的是流传的占义，他在本节末尾也质疑其中许多联系过于随意。两处各有来历，不能逐项对译。')+link(greater,'第三部第三节 · 末段评述')):
       fold('第三部第四节 · 补遗',text(variant)+
         link(supplement,(id==='c02'?'圣杯二逆位 · 第三部第四节补遗':c.name+'补遗原文')+' · '+key)+
         text('韦特在节末提醒，补遗与图案往往关系不大，也会和正文冲突。具体的人物与事件属于当时的占说。'),true);
     return origin+image+senses+other+
       heading('画家与版本')+text('A. E. Waite · The Pictorial Key to the Tarot')+
         text('Rider–Waite–Smith 牌组由 Pamela Colman Smith 绘制，1909 年首次出版。本页采用 1910 年 Pam-A 版牌图。')+
         link(c.art,'Wikimedia Commons · '+c.en)+link('https://www.vam.ac.uk/articles/tarot-cards','V&A · 塔罗牌的历史')+link('https://www.themorgan.org/exhibitions/online/tarot/13','摩根图书馆与博物馆 · 牌组档案')+traditions();
   }
   const buttonGroup=(items,selected,cmd,cls,label)=>`<div class="${cls}" role="group" aria-label="${label}">${Object.entries(items).map(([k,t])=>act(t,cmd+':'+k,'lex-option',`aria-pressed="${k===selected}"`)).join('')}</div>`;
   const body={
     meaning:()=>buttonGroup({u:'正位',r:'逆位'},reversed?'r':'u','orientation','lex-side','牌面方向')+
       '<p class="lex-meaning">'+esc(reversed?c.meaning.reversed:c.meaning.upright)+'</p>'+
       (reversed?c.reversed.map(b=>heading(b.title)+text(b.text)).join(''):c.upright.map(text).join(''))+
       (c.traditions?heading('传统占义与现代释义')+text(c.traditions.note):'')+
       '<p class="lex-direction">图案正立为正位，倒置为逆位。逆位也可表示受阻、过度或转变。</p>',
     image:()=>(reversed?'<p class="lex-direction">当前选中逆位。下文按原图正向描述方位和细节。</p>':'')+
       `<div class="lex-figure">${act(face({id,reversed:false})+I('zoom'),'zoom:'+id+':0','inspect','aria-label="放大原图"')}${text(c.picture)}</div>`+c.symbols.map(b=>heading(b.detail)+text(b.meaning)).join('')+
       heading('韦特图说与牌面观察')+text(h.image)+link(h.pictureSource||h.source,'韦特图说原文')+link(c.art,'高清原图与版本信息')+traditions(),
     topics:()=>Object.entries(topics).map(([key,t],i)=>
       `<details class="lex-topic" ${i?'':'open'}><summary>${t}</summary>${both(c.domains[key])}</details>`
     ).join(''),
     stars:()=>heading(a.element+'元素')+text(({火:'意志、创造与向外表达的力量。',水:'情感、感受力、记忆与关系中的流动。',风:'思想、判断、语言与信息的传递。',土:'物质、身体、劳动与可积累的成果。'})[a.element])+
       heading(a.astrology)+text(a.note)+text('这里列出黄金黎明与后世的象征对应。不同传统对元素、星体和宫廷位阶的划分有所不同。')+
       a.sources.map(s=>link(s.url,s.title)).join(''),
     sources
   };
   return `<article class="folio" data-id="${id}">
     <div class="portrait">${act(face({id,reversed})+I('zoom'),'zoom:'+id+':'+Number(reversed),'inspect','aria-label="放大'+esc(c.name)+'牌图"')}</div>
     <header class="lex-head"><div class="kicker">${esc(c.group)} · ${esc(c.rank)}</div>
     <div class="lex-name"><h1>${esc(c.name)}</h1>${act(saved?'已收藏':'收藏','star','quiet',`aria-pressed="${saved}"`)}</div>
     <p lang="en">${esc(c.en)}</p><div class="lex-meta"><b>${a.element}元素</b> <span>${esc(a.astrology)}</span></div></header>
     <div class="prose"><p class="lex-intro">${esc(d.core)}</p>${buttonGroup(chapters,active,'chapter','lex-toc','条目目录')}
     ${keywords}
     <section id="lex-section" tabindex="-1" aria-label="${title[active]}"><h2 class="${active==='meaning'?'sr':''}">${title[active]}</h2>${body[active]()}</section>
     ${act('回到牌首 ↑','top','quiet lex-top')}</div></article>`;
 }
 window.Encyclopedia={article,search};
})();
