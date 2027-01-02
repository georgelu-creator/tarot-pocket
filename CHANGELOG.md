# Changelog · 版本记录

## 2027-01-02 (UTC+8) · [解阵卷评阅 · Open response review](https://github.com/georgelu-creator/tarot-pocket/commit/4ed765ab67a55fc217ea1d7d088133a719f5a5ce) · `d3a71cd8e3f28f`

- D 卷和五种布局补测支持单人自评、暂存和离线续评。两次评阅同结论即可结案，结论相反时可再复核一次。原答、原评分与客观成绩保留。
- D and D5 now keep earlier scores, reasons and worked examples out of pending review forms. Two matching verdicts settle a response. A split goes to a third review. Self-assessment stays separate from exam credit.

## 2027-01-02 (UTC+8) · [课程地图加载 · Course map previews](https://github.com/georgelu-creator/tarot-pocket/commit/9ba53f2bdfedaf329516394ee228d2857970889d) · `d432aff94109d5`

- 搜索或展开多个主题时，只在靠近屏幕的位置加载缩略图。进入课程时取消预览请求，优先显示题目牌图。
- Course previews load at most two at a time. Opening a lesson cancels outstanding previews so the challenge image can load.

## 2027-01-02 (UTC+8) · [同一门课与独立测验 · One course and separate assessments](https://github.com/georgelu-creator/tarot-pocket/commit/b5d521c3d2ad7f5f9f8bdb12f0786d381f1eb55e) · `f5615d3fe5336f`

- 单牌、合读、旧课续学和复习共用一张地图。比较或合读前先补足涉及的牌，再返回原任务。入学诊断只帮助定位。
- 主题和阶段考加入正逆位抽查。结构题换用新情境，独立解阵涵盖双牌、无牌位三张、固定三张、五张和十张。旧答卷保留。
- Search the course map to switch lessons. A missed prerequisite leads back to the same task. Reviews track individual skills. An assisted answer cannot certify recall.
- Offline updates verify the complete resource set before activation. A stale window pauses saving when another window changes the course record.

## 2027-01-02 (UTC+8) · [图像回想与情境配对 · Picture recall and evidence matching](https://github.com/georgelu-creator/tarot-pocket/commit/3518a3691b6e2fa44cb981650c0656dbc68edb0e) · `dfd1e9cebbf39f`

- 78 张牌的课内讲解都能翻看三处原图细节。从词找图和故事题可在整牌上定位所选细节。
- 正位和逆位的三格配对可以逐格改选，核对后能看到每处的解释。课程记录保留原有答题与复习安排。初识与独立答题分开记录。
- Card lessons now use reversible picture tiles and editable matches for both orientations. The menu and lesson resources start loading together on entry to reduce waiting on slow links. The daily draw, deck, readings and past records are unchanged.

## 2027-01-01 (UTC+8) · [单牌与解阵课程](https://github.com/georgelu-creator/tarot-pocket/commit/7ab00cf9f5e5845a3ce503005c4e82f4d85b7cf9) · `c374ea609875bd`

- 单牌、合读、复习与考试共用一份课程记录。旧专项档案仍可读取，新增练习写入新课程备份。选修结束能接回中断的课。
- All 78 lessons now include a structure exercise and a change of context. A direct start explains the card without assuming the previous lesson. Daily recall leaves the full portrait for the first closed paper.
- 首次自动推荐实战会核对所需牌，暂缓后会再次安排。保留原有抽牌、日运、牌库与记录。

- 首页「学牌课程」进入「我的课程」。点「继续今天课程」接着上次的步骤学，或在一张地图里按主题、花色和牌名找课。随堂加练、入学诊断和速查收在「练习与资料」。
- 首页底部「离线与来源」显示当前页面的构建号和打开方式。牌图等待和失败时点图不会记答案，失败后可以点图重试。
- 暂停答卷后可以切换两种课程索引。两处均在确认「查看牌图，后续只计练习」后显示牌图。已作答部分保留。
- Switching indexes during a paused paper preserves independent credit. Confirming the image preview makes later answers practice only.
- 恢复答卷后查阅资料，即使未续答就再次导出，新课程备份也会保留同一份答卷的查阅状态。导出不改写本机原档，新课程备份包含后续专项练习，请用当前或兼容版本恢复。
- Re-exporting a restored paper before resuming now preserves reference use in the exported copy. Use the current version to restore the extra practice records.
- 慢网首次安装离线资源时，前几张后台图片之间会多留时间给正在打开的课程，总等待预算不变。牌图载入后才显示局部选项。在「找细节」里连续点不同的局部图，已载入的牌图会留在原位，选中标记和解释随点按更新。
- Slow first-time offline installs yield more bandwidth to the opening lesson without increasing the total pause budget. Detail choices appear once the card has loaded. In **找细节**, tap different details in quick succession. The loaded card stays in place while the highlight and explanation update.
- The course map and card search share one lesson record. The About panel identifies the running build, including offline visits. Existing scores, readings and the daily card are unchanged.

## 2027-01-01 (UTC+8) · [统一导航、牌面和学习反馈](https://github.com/georgelu-creator/tarot-pocket/commit/3795b78d407ad5f91186e0f9987776fc5c682b20) · `d0f98ce91d2022`

- 新用户从学牌直接看牌。可以点牌面或局部图，先按物件找线索，再从意思反找图像。两轮随堂游戏均可略过，不计入掌握。78 张各有观察问题，先回想牌名和核心词，再在同一问题上核对。每课列出正逆位回想用词、牌库参照和出处，错因旁可当场反向核对。自检不记成绩。
- 首页、抽牌、牌库、记录和课程沿用日签的暖白纸色与梅紫主色。当前入口有底色，记录页不再误亮抽牌。选牌和揭牌保留专注操作，日签保留原有印刷版式。
- 为日运的牌图预留空间。调整窄屏选牌入口、牌位编号、手牌方向切换和诊断题序号。窄屏下，线索默写页把标签放到答案左侧，正位提示填核心词，逆位提示填两处变化。收藏成功提示在离开当前画面后收起，打开练习的提示随加载结束。
- 课程地图、练习、复习和考试使用相同的操作样式。复习页分列显示每日新牌、到期项目和需要补练的内容。计分规则、抽牌和已有记录保持原样。

Tap the card or a close-up to hunt for a detail. Then use its meaning to find it again. Neither round counts toward mastery. Each card has its own observation question and worked interpretation. The prompt stays the same at recall and reveal. A quick check after a miss carries no credit. Shared controls and current-page indicators now follow the daily card’s palette. The daily picture reserves space while loading. Study, review and exam navigation share one visual hierarchy.

## 2027-01-01 (UTC+8) · [一条课程，从认牌到解阵](https://github.com/georgelu-creator/tarot-pocket/commit/311c9eef8acc28b13c5cbb65a5dd65119089420b) · `0a55242a07e24a`

- 把图像观察、双向回想、结构、正逆案例、纠错与迁移放进同一课序。主题地图和继续课程接回同一进度。主题加练保留三项解释与换例纠错。
- 五次解阵实践穿插在 17 个主题中。回看错因时展示当时的牌图和所选读法。延迟加载牌图时给按钮和选项保留位置。
- 保留旧进度、暂存答卷、错题和到期记录。区分中途回首页与查阅参考内容。无牌阵手动解读可在当前页面附加问题，不写入历史。
- 旧标签页还开着时，新课程可复用已安装的八份学习资源。浏览器在执行前按当前版本核对内容，校验失败时改取当前版本。
- One course now connects card lessons, guided readings, five spread applications and review. Saved work resumes in place. Practice stays separate from independent exams. The standalone H5 and Mini Program are unchanged.

## 2026-12-31 (UTC+8) · [单牌主课与错后换题](https://github.com/georgelu-creator/tarot-pocket/commit/293f0c37ef7a7984d3a08e19c7436ead40f157f4) · `4143ea950b92a1`

保留自由练习的到期复习首位。升级时校验并复用未变的样式、图标与牌图清单，减少恢复课程时的重复下载。

- 「继续今天课程」从观察牌图进入有存档的图词回想、结构填空或点选、正逆位配对、两步情境题和多选。错后先看原因，再换一道题。保留原讲义和练习入口。
- 为 78 张牌各写一个新情境。每个情境先找图像依据，再分方向读故事。同一个情境的正逆问法属于同一题族。查提示、随堂辨认、自评与独立回忆分开。
- 新课程备份可以带走本轮选择、未完成的配对和补练记录。接收端若有新课程进度仍拒绝覆盖。原日运、抽牌、牌义、历史和独立考试材料沿用原版。

The main course now saves guided work and offers a different problem after a miss. Each card adds one scenario with a picture question and two possible reading directions. Existing records and independent papers are preserved.

## 2026-12-31 (UTC+8) · [离线升级与练习细节](https://github.com/georgelu-creator/tarot-pocket/commit/6b93f0c343bf4a3f2b5d5b5dc49704c50a59cb06) · `32a7aaea805cf9`

- 旧版更新时，后台安装和新开的首页可能重复下载相同脚本。现在先核对本地文件的地址、响应类型和新版本的内容摘要，符合条件的辅助脚本直接复用。页面和课程入口仍从服务器获取。校验失败会重新下载，旧缓存保留到安装成功并接管。
- 练习补充了八个故事里的判断依据，例如先说清维修费分摊约定，再看谁临时改变标准。另有三处题面或配对措辞调整。原成绩和独立考题保持不变。

Upgrades reuse verified support scripts so an open lesson and a new tab compete for fewer downloads. Eight practice stories and three prompts or labels now give clearer evidence for each reading. Exam records and independent questions are unchanged.

## 2026-12-31 (UTC+8) · [单牌示范与情境辨析](https://github.com/georgelu-creator/tarot-pocket/commit/7978ab2b18ab76a3cb3365b1ca0e94bbf5f9c6a6) · `dc6093e681a891`

- 78 张牌的正逆位都有新的讲解和生活示范。看图找词，再从词找回画面。拆开数字、宫廷角色或大牌原型，说明图像如何支持读法。
- 156 个随堂情境各有三句话需要辨析。另有 78 个变式故事。错配时同时解释你选了什么、能说明什么以及还缺什么依据。长反馈从开头显示。
- 随堂练习不计入独立成绩。跨日再看提示会重新记录帮助，发现另一窗口已经更新进度时暂停旧页面。原题库、考试与历史记录保持兼容。
- 慢网下离开菜单会取消装饰牌图下载。从首页进入主课时，旧练习资料会留到打开练习时再加载。旧链接会完整加载练习。离线首次安装中断后，旧的安装任务会停止请求并为重试保留已校验的文件。答卷进行中查阅初学指南或单牌精练，后续作答只计练习。

On slow connections, leaving the menu cancels preview downloads. When entering the course from Home, the older exercises load on demand. Interrupted installers yield pending downloads and keep verified cache entries. Opening the beginner guide or a practice lesson during an exam marks subsequent answers as assisted. The Chinese course adds picture cues, structural reasoning, worked upright and reversed examples, three-way evidence matching and follow-up stories for every card. In-lesson practice has no independent credit. Revealing a hint after an overnight pause renews the assistance marker. A stale tab stops before showing feedback.

## 2026-12-31 (UTC+8) · [牌库图片加载](https://github.com/georgelu-creator/tarot-pocket/commit/365d4c816a30e38202c439b480440e5ba8de553c) · `1790e81c6ee149`

从牌库切到抽牌时，大量排队的原图可能让牌阵说明长时间停在加载画面。牌库现在每批最多同时加载两张图。筛选、滚动或离开后，移除队列里已经不需要的图片。切换页面时，网页还会通知浏览器停止加载上一页未完成的牌图。浏览器有时仍会传完已发出的请求。原图、牌义与抽牌逻辑不变。

The deck grid loads up to two illustrations at a time. Scrolling, filtering or leaving the grid drops queued images you no longer need, leaving bandwidth for the next page. On navigation the app asks the browser to stop unfinished artwork requests from the old view. Some browsers may finish those transfers. The artwork and readings are unchanged.

## 2026-12-30 UTC · [手机导航与牌阵资料](https://github.com/georgelu-creator/tarot-pocket/commit/94eac1989be59c1aead104815762d9517f611de7) · `590e8a6872ecbc`

- 修复小屏课程中顶部记录与底部导航同时消失、看图按钮被挡，以及退出精练后刷新误回主课的问题。
- 在抽牌页恢复基本牌阵参考与手动解读入口。快速往返时合并浏览器历史写入。学牌页可集中查阅四元素、数字和宫廷角色。
- 查阅参考内容后保留当前答卷、草稿和已锁定的答案，后续作答按辅助练习处理。日运、随机抽牌、原有释义和历史记录格式保持不变。

Mobile lessons keep navigation and records accessible. The draw screen restores spread references and manual entry. Quick reference is available in Study. Looking up answers during an exam preserves earlier work and marks subsequent responses as assisted.

## 2026-12-30 · [慢网下的首次离线安装](https://github.com/georgelu-creator/tarot-pocket/commit/f5db98859b58ddefcd9b3125d6ad92038db8f358) · `cb2c243f38a812`

首次安装时，如果牌图下载慢，浏览器会在两张图之间短暂等待，给前台打开课程留出带宽。首次备齐 78 张牌图可能多花一点时间。已有离线包的升级、断点续装和单独修复保持原来的下载方式。

On slower connections, the first offline installation briefly pauses between card images to leave bandwidth for foreground navigation. The first download can take longer. Updates, resumed installations and repairs use their existing download schedule.

## 2026-12-30 · [学牌加载优化](https://github.com/georgelu-creator/tarot-pocket/commit/a95417fa508893808570490accc5634ab3a9097b) · `1e9c56521c0e53`

- 直达主课时只加载课程会用到的牌义字段和单牌题目数据。构建时逐张核对正逆位的教学正文、选项与反馈。完整练习资料仍保留在离线包中。
- 从主课切到其他练习时，加载失败可以在原页重试。已离开页面时，延迟返回的资源不会抢回页面。
- [独立 H5 源码](https://github.com/georgelu-creator/tarot-pocket/commit/0475424965d9ed3e52e4e36aab853db166a7af3a)修复了快速返回牌阵目录时，上一屏滚动可能使下一次点选失效的问题。微信小程序没有发布变更。

The course now loads a smaller set of card data on direct entry. The build compares every upright and reversed practice unit with the full source. Offline installations retain the full exercise files. Switching to another exercise can be retried after a failed download. The separate H5 client stops a previous scroll from interfering with the next spread selection.

## 2026-12-30 · [秘境梦屿网页版](https://tarot.georgelu.cn/) · `0c578675b0d713`

- [正式网页源码](https://github.com/georgelu-creator/tarot-pocket/commit/dfe67896a281d5cc716868719bbb5be2999f0947) · 78 张牌按 17 个主题学习。提示练习、独立回忆和新情境应用分开记录，增加到期复习、阶段考及正逆位闭卷。补考与第 7、30 天复测独立记录。
- 新课程进度、复习和答卷可单独导出。恢复前检查网站来源和本机记录，避免覆盖已有新课程。保留日运、抽牌规则、原有牌义与历史记录。
- [独立 H5 源码](https://github.com/georgelu-creator/tarot-pocket/commit/6116173c6f9886b9d01145691dd1ff5b0de5a865) · 改进触控滑动与牌扇末张选择。本次未发布微信小程序新版本。

The [web course](https://tarot.georgelu.cn/#study/campus) groups all 78 cards into 17 themes. Guided practice, independent recall and new situations have separate progress measures. Reviews, checkpoint exams and upright and reversed finals can be revisited over time. The new course has a separate backup with safeguards against overwriting progress. Daily draws, reading rules, existing meanings and saved readings are preserved.

The standalone H5 source includes touch scrolling and end-of-fan selection fixes. This entry identifies a web build and two source snapshots. The earlier package versions below retain their original numbering.

[Build and backup guide](README.md) · [复建与备份说明](README.zh-CN.md)

## 2.3.5 / 微信0.5.3

- 牌阵目录宽屏双列、手机单列，40个缩略图共用等比像素布局及原牌背，增加留白并保留真实牌位。
- 牌库分段标签显示当前选中页；保留全部课程、牌阵、仪式时长和存储规则。
- 微信取消分组选牌，改为全78张连续弧形牌扇与真实双指缩放；所有阶段牌背保持3:5。
- 快速滚动缓存几何并限制可见区更新，默认隐号、放大显号；铺开后真实前滑数张，操作即可打断；修复末端刷新恢复和换牌位置。
- 修复取消预选后立即再次点击被旧防连点冷却拦截，保持拖动与缩放防误选。
- 发布与验证以本轮HANDOFF及PR回执为准。


## 2.3.4 / 微信0.5.2 — 牌阵图示与逐场景问题示例

网页与微信共用竖向牌背缩略图，三角、菱形、十字等位置保持真实牌位比例与留白；40个场景分别提供具体提问示例。微信首页、浮动导航、牌阵设置、洗切选揭、学习、牌库与单牌资料按实际网页逐页校对，保留分阶段仪式时长、学习内容和当前/当天日运恢复。修正小屏课程按钮遮挡与微信自定义导航组件选择器兼容问题。自动、原生模拟器、上传与正式发布状态分别见交接记录。

## 2.3.3 — 单日分析、牌阵转化与自愿问题样本

管理页默认近7天倒序，日使用区可筛范围；功能点击与关键行为可选单日/汇总并明确人数分母。牌阵新增同访问同牌阵的查看到开始漏斗及逐牌阵转化。AI提问每次明确勾选后才进入独立30天样本库，支持撤回及日期/来源/所选主题/牌阵/重复问题分析；普通埋点仍无问题原文。

## 2.3.2 / 微信0.4.0 — 返回上一级与秘境梦屿文化版

网页浏览器返回、嵌套资料、课程目录和抽牌子页面按实际父级逐层返回，保留学习证据、牌局和底层动态；修复返回滚动后导航隐藏与手动录牌抢焦。微信新版按用户确认改为“秘境梦屿”，仅提供78幅图像资料与观察／象征／辨认课程；实际移除占卜、日运和预测服务，独立学习进度，保留真实来源和旧本机数据。后台资料、体验版上传与平台审核状态分别验证。

## 2.3.1 — 按产品模块查看使用数据

管理页按学习、抽牌、牌库与AI解读展示每日去重使用、功能点击、真实完成步骤、常用牌阵和访问中断位置；可按日期及模块下钻。新增明确的事件维度和AI客户端结果，服务端调用与用户人数分开显示；旧事件缺失维度保留未知。学习、抽牌和牌库的原有流程不变，小程序不变。

## 2.3.0 — 网页手动解牌

抽牌页新增次级入口，录入已抽出的牌、正逆位及可选问题，复用27个现有牌阵、本地和显式AI解读及完整牌库。提交后替换当前普通牌局，不归档历史；保存失败保留录入和原牌局，当天日运与学习进度保持。小程序不变。

## 2.2.0 — 真实反馈驱动的学牌重构

学牌首页单一任务，首次从星币八开始，方法课穿插，牌图按当前步骤呈现；78张详细资料与课程摘录共享。

## 2.0.3 — 全站走查修复

修复短屏首页入口遮挡、单牌选中位偏心、学牌答题反馈不可见、阅读位置恢复及逆位放大方向；新增全局、学牌、抽牌多尺寸双浏览器回归。

## 2.0.2 — 完整的初始牌扇

修复宽屏初始选牌只显示右半扇；牌扇在各屏宽铺满可视区并保持居中弧形，窗口缩放后自动重排。

## 2.0.1 — 直接进入课堂

初级、中级、高级从入口分层；每阶段围绕78张牌推进，20节方法课穿插到课程中。首页只保留当前课堂、下两课与二级目录，继续上课可恢复跨阶段暂停内容和到期复习。

## 1.9.0 — Chinese learning and reading repair / 中文学习与解读修复

- Make the public product Chinese-only for this release. Old English query links fall back to Chinese while stable IDs, storage and prior records remain compatible. / 本期公共产品只显示中文；旧英文参数回落中文，稳定ID、本地存储与旧记录保持兼容。
- Separate the 78-card library from the staged course page and restore the missing three-part explanation before every card's first assessment. / 78张牌库从三阶段课程页独立出来，并恢复每张牌首次答题前实际缺失的三段讲解。
- Correct local Yes/No, choice and open-three readings so they use the question, card meanings, spread roles and orientations instead of orientation voting or hidden positions. / 修复本地Yes/No、选择题和自由三张，结合问题、牌义、牌位与正逆位，不再按方向投票或暗设牌位。
- Constrain RP-1.2.0 to the spread's actual evidence and improve routing for negated and natural questions. / RP-1.2.0只在牌阵实际支持范围内作答，并改善否定句与自然问法路由。
- Repair narrow-screen learning, category discovery, card-fan framing, selection copy, loading placeholders, card dossiers and touch targets. / 修复窄屏学习首屏、分类发现、牌扇构图、选牌文案、加载占位、牌义详情与点击区域。

## 1.8.0 — Public, local-first reading / 公开进入与本地牌阵解读

- Remove the invitation gate. Learning, drawing and spread-aware local readings open directly; AI is requested only after an explicit confirmation. / 移除邀请码入口；学牌、抽牌与按真实牌阵生成的本地解读直接可用，只有明确确认后才请求 AI。
- Compact the mobile home, gallery and card fan so useful actions appear in the first screen while all 78 cards remain reachable. / 压缩移动首页、目录和牌扇，首屏展示有效入口，同时保持78张全可达。
- Expand every card with an optional full guide and add one whole-card understanding question per card, bringing the authored course to 724 questions. / 每张牌新增可选完整资料与整牌理解题，课程题量增至724道。
- Add privacy-limited first-party PV/UV, funnel and AI health metrics with a protected dashboard. Questions, cards and learning records are excluded. / 新增第一方匿名PV/UV、漏斗及AI健康监控与受保护后台；不采集问题、牌面或学习记录。
- Establish `tarot.georgelu.cn` as the primary site and redirect legacy GitHub Pages links after the server is live. / 将正式入口迁至 `tarot.georgelu.cn`，服务器上线后旧GitHub Pages链接自动跳转。

## 1.7.3 — Spread-shaped reading / 牌阵形状贯穿抽牌

- Selected cards, the group reveal, and settled results now use the selected spread's actual position map, including the five-card decision pattern, relationship cross and Celtic Cross. The layout remains visible while a reader moves from choosing to reading the answer. / 已选牌、整组揭牌和结果页都采用所选牌阵的真实位置图，包括五牌二择一、关系十字与凯尔特十字；从选牌到阅读答案始终保留牌位关系。
- Learning no longer renders automatic demonstrations or any related controls. Lessons show the authored card, explanation and practice directly. / 学牌不再渲染自动演示及其控制，直接呈现编写好的牌图、讲解和练习。
- A normal web reading now uses one action, “Reveal and read”, and begins the authorized online interpretation after the cards finish revealing. The standalone offline file remains intentionally local-only. / 正常网页抽牌只需“揭牌并解读”一个动作，牌面揭开后即开始已获授权的在线解读；独立离线文件仍保持纯本地。

## 1.7.2 — Mobile reading flow / 移动端抽牌闭环

- The spread directory now shows one real category at a time. Its compact cards explain enough to choose a spread; complete positions and the longer description appear after entry. Each category is ordered from fewer cards to more cards, with one-card and three-card basics first. / 牌阵目录一次只展示一个真实分类；外层紧凑卡片提供足够的用途说明，进入后才展开完整牌位与长说明。每类按张数由少到多排列，单牌与三张基础牌优先。
- The continuous card fan is denser, keeps all 78 backs reachable, hides sequence numbers until zoomed, and moves a selected card into a larger visible position slot. Whole-group reveal adds a brief light cue; reduced-motion users receive the same final state without motion. / 连续扇形牌组更紧凑，78 张均可到达；编号仅在放大后显示，选中的牌会进入更大且完整可见的牌位槽。整组揭牌加入短暂光效；减少动态时直接得到同一结果。
- Saving a changed or supplemented question keeps the same cards, preserves the earlier answer as history, and immediately starts a new online interpretation when a session is available. / 补充或修改问题会保留原牌，将旧回答存入历史，并在可用在线会话下立刻重新解读。
- Learning demonstrations no longer show learner-facing “play”, “replay”, “view effect”, or “skip effect” controls. Necessary visual emphasis runs automatically; reduced-motion shows the full static explanation. / 学牌不再向学习者展示“播放、重播、看动效、跳过动效”等控制项。必要的画面强调自动呈现；减少动态时直接展示完整静态说明。

## 1.7.1 — Recover invitation verification / 邀请验证故障切换

- When the custom AI domain cannot complete a network request, the entrance also tries the verified provider domain. Wrong codes and rate limits remain errors; a successful session keeps its chosen service for later readings and reloads. / 自定义AI域名连接失败时，入口自动尝试已验证的同项目托管域名。邀请码错误与限流仍直接报错；验证成功后，解读和同标签刷新沿用实际连通的服务。
- The backup address is explicitly allowed by CSP and contains no credential. Isolated Chromium and WebKit checks cover a broken primary connection, correct and incorrect invitations, reading requests, and reload. / 备用地址仅在网页CSP中明确放行，不包含凭据；隔离的双浏览器检查覆盖主线路断开、正确与错误邀请码、解读和刷新。

## 1.7.0 — Learn step by step, read your question / 循序学牌与场景抽牌

- Twenty beginner/intermediate/advanced lessons and 78 card units teach before practice, with mistake-specific feedback, bounded remediation, saved attempts and later review. No self-ratings or required journaling. / 20课与78牌先教后练，按错误补讲，保存作答与回访，取消自评和必填感悟。
- Teaching animations support pause, replay and static alternatives. Artwork stays in a stable frame; references use the same teaching source. / 教学动效可暂停、重播和静态查看，牌图固定，手册与课程同源。
- 25 scenes include Yes/No, two/three choices, relationships, jobs and exams. Guides show every position; continuous shuffle/cut/fan selection reaches every card with one tap and supports zoom. / 25场景与完整介绍，连续洗切、扇形滑选、单击入位、双指与按钮缩放。
- Whole-group reveal and question-first AI retain context and roles. Cancelled or superseded requests cannot overwrite a newer question. Inputs, cards and results survive returns and backup restore. / 整组揭牌、先答具体问题，迟到回答不污染新问题，返回与备份保留进度。
- Bilingual screenshots, mobile checks, daily almanac and offline assets are refreshed. Production and physical-phone acceptance remain separate evidence. / 同步双语截图、移动检查、日签和离线资源；上线与实机验收分别记录。

## 1.6.0 — Focused lessons and intuitive drawing / 集中学牌与直觉抽牌

- All 78 lessons use plain authored wording and a fixed six-stage single-card layout. No forced unfamiliar-card comparison, reflection input or mid-lesson card switching; old records remain. / 78 张牌重写直白文案并采用固定六阶段单牌布局，移除强制陌生牌比较、感悟输入和课中换牌，保留旧记录。
- Category-specific purposes and questions persist into AI requests. Catalog sorted by count; open three-card reading adds no invented fixed roles or traditional provenance. / 分类用途和问题贯穿至 AI 请求；按张数排序，增加无预设牌位的自由三张，不冒充传统结构。
- All 78 backs form one continuous overview: tap once to pick, see selection order, then reveal the whole group. Reversals default on; interrupting the animation preserves the result. / 78 张连续铺开，单击入位并标记顺序，一次翻开整组；默认正逆位，中断动画仍保留结果。
- Navigation no longer obscures the reading; explicit returns, compact guides and safe bottom spacing improve small screens. / 抽牌移除遮挡导航，提供明确返回、紧凑说明和底部安全留白。
- AI responds to the selected context and specific outcome first, with supported yes/no leanings and conditions instead of generic feelings. / AI 优先回应所选语境和具体结果，有依据时给明确倾向与条件，不以泛泛感受代替回答。

## 1.5.4 — Daily calendar / 日签手札

- Daily results use a single calendar sheet with a large saved date, weekday, full card and subtle arrival motion; no duplicate single-card board or sharing action. / 日签采用独立日历手札，突出原日期、星期与完整牌图，加入轻柔入场，去掉重复牌阵展示，不加分享。
- Add 312 bilingual, card-specific Embrace/Avoid prompts for all 78 upright and reversed cards. Original core meanings and advice remain, with optional evidence and full card reference. These are reflective prompts, not traditional almanac rules. / 78 张牌分别编写正逆位宜忌，共 312 条双语提醒；保留原牌义、行动建议、依据与完整释义，宜忌用于生活反思。
- Saved days, same-day cards and backups remain compatible. Enlarging a reversed daily card preserves its orientation. / 历史日签、当天牌与备份兼容，逆位牌放大时保持方向。

## 1.5.3 — Invitation connectivity / 邀请验证连接修复

- Invitation verification and AI reading use the custom HTTPS domain `tarot-ai.georgelu.cn`. The previous EdgeOne default domain rejected mainland-network preflight requests before the invitation reached the application. / 邀请验证与 AI 解读改用自定义 HTTPS 域名；旧默认域名会在大陆网络的跨域预检阶段返回 401，请求尚未进入邀请码验证逻辑。
- The frontend endpoint and CSP allowlist change together. Invitation codes, server-held keys, session lifetime, origin checks and learning records remain unchanged. / 前端接口与 CSP 允许来源同步更新；邀请码、服务端密钥、会话时效、来源校验与学习记录保持不变。

## 1.5.2 — A smoother card table / 更流畅的随身牌桌

- Home learning and reading cards now share aligned artwork, text and arrow rows; learning shortcuts stay below the primary cards instead of stretching the reading card. / 首页学牌与抽牌卡片的插图、文字、箭头对齐，学习快捷入口独立放在下方，不再拉长抽牌卡片。
- Shuffling visibly spreads the deck, scatters and crosses cards on the table, then gathers them into one stack over 6.8 seconds. Continue remains explicit; skipping or reduced motion preserves the same already-randomized cards. / 洗牌以 6.8 秒完成摊开、打散交错、收拢；观看完成后手动继续，跳过和减少动态均保留已生成的牌序。

- Card selection now uses native horizontal swiping with snap alignment. All 78 card backs stay mounted; tapping lifts a candidate, confirmation places it, and returning restores the same group and cards. Previous/next buttons remain keyboard alternatives. / 选牌支持原生横向滑动与吸附，78 张牌背保留在同一滚动区域；轻点抬起、确认入位，返回恢复原组与牌序，保留前后按钮供键盘操作。

- AI reading waits include gentle card motion and rotating observation tips. A longer-wait message appears after 25 seconds; cancellation and immediate answer display remain. Tips are not model progress. / AI 等待期间显示轻柔牌面动效与轮换观察提示，25 秒后明确说明仍在等候；可取消，答案返回即显示，不将提示冒充模型进度。

- Placed cards no longer reanimate when another candidate is tapped; keyboard paging keeps focus, disabled controls have no press animation, and reduced motion covers legacy feedback scrolling. Current bilingual screenshots and the ritual recording replace the old README gallery. / 切换候选不再重播已入位牌的动画，前后组按钮保留键盘焦点，禁用按钮无按压动效，旧课滚动遵守减少动态；README 同步本版双语截图与抽牌录屏。

## 1.5.1 — Shareable short invitation / 易分享短邀请码

- The app entrance now accepts an 8-character, case-insensitive invitation derived server-side from the private signing secret. The long `TAROT_AI_ACCESS_TOKEN` remains server-only and is no longer the value users share or type. / 应用入口改用服务端从私有签名密钥派生的 8 位邀请码，不区分大小写；长 `TAROT_AI_ACCESS_TOKEN` 只留在服务端，不再由用户分享或输入。
- Wrong invitations retain the separate attempt limit. Changing the signing secret changes the short invitation and invalidates existing sessions. / 错误邀请码继续使用独立尝试限流；更换签名密钥会同时更换短邀请码并使旧会话失效。

- The private invitation writer preserves the existing file when signing configuration is missing; invitation leak checks cover lowercase variants in both questions and provider output. / 未配置签名密钥时保留既有私有邀请码文件；问题与上游返回中的小写邀请码也会被防泄漏检查拦截。

## 1.5.0 — Invitation sessions / 邀请码与自动解读会话

- The hosted app now opens at one bilingual invitation gate. A valid invitation creates a 12-hour, tab-scoped reading session; individual readings no longer ask for a connection code or provider key. / 托管网页统一从双语邀请码入口进入；验证后获得 12 小时、当前浏览器标签页有效的解读会话，单次解牌不再要求连接码或供应商密钥。
- The server accepts the invitation only at `/api/session`. `/api/reading` rejects the original invitation and accepts only signed, expiring session credentials; rotating the invitation invalidates existing sessions. / 服务端仅在 `/api/session` 接收邀请码；解牌接口拒绝原邀请码，只接受签名且过期的会话凭证，更换邀请码会令旧会话失效。
- The AI action visibly names the user's question and sends that question, A/B options, spread, exact positions, cards and reversals. The prompt must answer the actual question before developing the whole-spread throughline. / AI 区明确显示本次问题，并发送问题、A/B 选项、牌阵、真实牌位、牌与正逆位；模型先回应具体问题，再展开整组主线。
- Provider keys remain server-side. Invitation attempts and readings retain separate rate limits; sessions are never included in local progress or JSON backups. / 供应商密钥仍只在服务端；邀请码尝试与解牌分别限流，会话不进入学习记录或 JSON 备份。

## 1.4.0 — Guided understanding / 逐步理解

- All 78 new lessons use authored causal questions, concrete reversed contexts and open reconstruction; element/number support, close-card comparison and same-question position changes connect the steps. / 78 张新课以因果推导、具体逆位背景和开放回忆为主，串联元素数字、近牌辨析及同题换位。
- Home prioritizes random unseen cards; resume and self-selection stay explicit. Old sessions and backups remain compatible. / 首页随机新学，继续与自选分开，旧课与备份兼容。
- Compact spread guides display position names and purpose; online reading shows an explained connection-code form with in-place correction. / 紧凑牌阵直接显示用途与牌位；联网解读连接码有入口、来源说明和原位纠错。
- Errors and hints remain recorded. Open understanding, comparison, position reading and recall use explicit self-assessment rather than false exclusive answers. Personal memory sentences are optional and local. / 错误及提示如实记录；理解、辨析、换位和回忆采用明确自评，不把同样合理的解读硬判错；记忆句可选且本地保存。
- No server prompt, authorization policy, spread definitions or scheduling changes. / 未修改服务端提示、权限策略、牌阵定义或复习调度。


## 1.3.0 — 2026-09-14

- Deliberate shuffle/cut/reveal animation, explicit viewing time, six large candidates per page and confirmed placement. All 78 remain selectable; interruption and reduced motion preserve the result. / 洗切翻动效和自主观看、六张大牌背候选与确认入位；78 张可选，中断与减少动态保留结果。
- Image-first discovery, evidence-to-meaning connection and reversible paired-card matching, with specific feedback and honest first-attempt memory records. Old lesson sessions remain compatible. / 先看图、连接依据与含义、双牌配对可撤回；明确错因并保留首次记忆成绩，兼容旧课程。
- 78 expanded bilingual card guides with chapters, contextual tables, visible positions, paired images and uninterrupted sheet interactions. / 78 张双语图文手册、情境表、可见牌位、双牌对照与不跳页查阅。
- Existing AI API, sourced spreads and scheduling rules remain unchanged in this UI-focused release. / 本轮聚焦 UI，保留既有 AI 接口、牌阵来源及调度规则。
- Details and research: [EXPERIENCE_V1_3](docs/EXPERIENCE_V1_3.md).

## 1.2.0 — 2026-09-14

- Replace unsourced reading catalog entries with seven sourced structures plus daily tarot; retain nineteen legacy definitions for saved readings. Correct five-card decision and relationship layouts with versioned IDs. / 采用有出处的七种结构及日签；十九个旧定义仅兼容存档，五牌二择一与关系阵使用独立 ID。
- Compact purpose-first guides; overall results precede optional, dismissible card references. / 介绍页聚焦用途、缩略图和牌位，结果先于可收起的单牌释义。
- Optional server-side DeepSeek/OpenAI interpretation, explicit requests, cancellation, errors and offline saved answers. No provider credentials in static files or backups. / 可选服务端 AI 完整解读，主动请求、取消、错误提示及离线保存；静态文件与备份不含供应商密钥。
- Sources and deployment details: [SPREAD_SOURCES](docs/SPREAD_SOURCES.md), [AI_SERVICE](docs/AI_SERVICE.md).


Changes describe the product included in each version. Deployment and device acceptance are recorded separately; a release entry alone does not prove either.

版本记录描述该版产品内容；部署与实机验收分别记录，出现一个版本条目不代表两者都已完成。

## v1.1.0 — Choice and ritual / 自主学牌与抽牌仪式

- Choose any of 78 cards; unseen-only new recommendations, exact continuation and due review are separate. / 78 张自由选择，新牌推荐只含未开始内容，继续与到期复习明确分开。
- Image choices, real four-suit comparisons and visible placement exercises vary the learning action. Reference sheets, search and comparisons preserve context and focus. / 图像选择、四花色对照和可见放牌训练改变学习动作；资料切换、搜索与对比保留上下文和焦点。
- 23 scenario spreads plus daily tarot; inspect all roles before using a spread. Shuffle, cut, fan selection and reveal have meaningful animations with reduced-motion support. / 23 个场景牌阵加日运，先看全部位置；洗、切、挑、翻有对应动画及减少动态支持。
- Every reading stage can exit and resume; a daily draw stays fixed within the local date. References contain no teaching task. / 抽牌每步可退可续，日签当天固定，解读不混教学题。
- Explicit update page escapes old cached homepages, verifies all assets and preserves old progress. Existing storage keys and JSON backups remain compatible. / 独立更新页绕过旧首页缓存、核验完整资源并保留进度；存储键与 JSON 备份兼容。

See [the experience contract](docs/EXPERIENCE_V1_1.md) and [actual handoff evidence](docs/HANDOFF.md). / 详见体验方案与实际接力证据。

## v1.0.0 — Continuous learning / 连续学习

- All 78 cards now have seven-stage first lessons, card-specific visual explanations and memory anchors, close distractors, quiet recall, comparisons, contextual application and reversal practice. / 78 张牌均有七步初学、专属图像解释与助记、接近选项、静默回忆、对比、情境应用和逆位练习。
- Six skill records per card, SM-2 interval scheduling with same-day retry protection, adaptive reviews and per-card pause/resume. Finishing a card leads directly to the next. / 每牌六种能力记录，SM-2 复习与同日保护、自适应回访、逐牌暂停续学；完成可直接学下一张。
- A two-choice home, searchable learning library, richer dossiers, visible progress and foundations under the library. / 首页只保留学牌与抽牌，牌库可搜索、资料更完整、进度可见，基础知识收在牌库。
- Eight separate reading flows with optional questions, optional domain wording and interpretation based on actual card combinations and spread roles. Input is local and is not semantically analyzed. / 八种独立抽牌流程，问题与领域措辞均可选，按实际组合和牌位解读；输入只保存在本地，不做语义解析。
- Explicit verified offline download, installable PWA, safe deferred updates and retained standalone HTML; no account, analytics or external runtime service. / 明确下载并校验完整离线内容，可安装 PWA，更新延后生效，保留单文件；无账号、追踪或外部运行服务。
- Existing storage keys and backups remain compatible. New bilingual product plan, handoff and refreshed actual application screenshots. / 旧存储键与备份保持兼容，新增双语完整方案与接力说明，更新真实应用截图。

Physical iPhone acceptance, independent teacher review and long-term retention effectiveness remain open. Desktop Chromium and WebKit checks do not establish those outcomes.

iPhone 实机验收、独立教师审核与长期记忆效果尚待验证，桌面 Chromium 和 WebKit 检查不能代替这些证据。

## v0.4.0 — Moonlit design preview / 静光设计预览版

A visual update to the existing learning demo; course coverage is unchanged.
Implementation checks, deployment and real-device acceptance remain separate evidence.

本版更新既有学习 Demo 的视觉体验，课程覆盖范围不变；实现检查、部署与实机验收分别记录。

- Shared warm-white, plum and charcoal tokens, local serif display headings, opaque learning and reading surfaces, and restrained frosted navigation. / 共用暖白、梅紫与炭墨令牌，本地衬线展示标题、不透明学习和阅读表面，以及克制的磨砂导航。
- A newly constructed celestial card back, shared by all cards, with exact half-turn geometry and its own asset check. All 78 verified historical faces are retained. / 新构建统一天体牌背，使用精确半周旋转几何并增加独立牌背检查；完整保留 78 张已核验历史正面。
- Focused shuffle, selection and reveal screens retain an exit; skipping the shuffle animation preserves the existing shuffled pool. Reduced-motion presentation preserves the same reading result. / 洗牌、选牌和翻牌进入保留退出操作的专注视图；跳过洗牌动画保持既有牌序，减少动态模式呈现同一次结果。
- Chinese/English language behavior, practice-first navigation, explicit wrong-answer feedback, lessons, spreads, stored IDs and JSON backup compatibility remain intact. / 保留中英语言行为、练习优先导航、明确判错、课程、牌阵、存档 ID 与 JSON 备份兼容性。
- A bilingual [design contract](docs/design/README.md), the supplied reference archive, shared design tokens and repeatable gallery capture document the adaptation for future contributors. / 用双语设计规范、原始参考归档、公共设计令牌与可重复的界面截图支持后续协作。

No journal, daily-draw limit, system-language mode, account or native app is added by this design update. The deep single-card sample remains Four of Pentacles; iPhone Safari and long-term phone offline use remain unverified.

本次设计更新不增加手记、每日抽牌限制、跟随系统语言、账号或原生 App。深入单牌样本仍为星币四；iPhone Safari 与手机长期离线仍待验证。

## v0.3.0 — Preview / 预览版

First public-preview release of **Tarot Pocket · 塔罗随身学**.

**Tarot Pocket · 塔罗随身学** 首个公开预览版本。

### Learning / 学习

- One practice homepage, with explicit right/wrong feedback and separate interpretation/evidence scoring. / 首页统一为练习，明确判错，解释与依据分别评分。
- 56 learning steps in eight units, plus 24 mixed questions. The deep single-card sample is Four of Pentacles. / 八个单元、56 个学习环节，另有 24 道混合题；深入单牌样本为星币四。
- Elements, numbers, quiet recall, near-meaning comparisons, positions, and love/career/study contexts. / 元素、数字、静默回忆、近义辨析、牌位与感情／事业／学业情境。
- English and Simplified Chinese interface and learning content. / 中英文界面与学习内容。

### Reading / 抽牌

- Full 78-card shuffle and draw without replacement, optional reversals, and reveal animations. / 完整 78 张随机洗牌与无放回抽取，可选逆位与翻牌动效。
- Eight spread guides, position practice, resumable tables, and the most recent 40 saved readings. / 八阵指南、牌位练习、可续抽牌桌与最近 40 组记录。
- Local export/import covers practice, learning, and readings. / 本地导入导出覆盖快练、学习与抽牌。

### Distribution / 发行

- 78 historical Pam-A card images with provenance and checksum records. / 78 张历史 Pam-A 牌图，保留来源与哈希记录。
- A standalone HTML with embedded images, scripts, styles, and current learning content. / 图片、脚本、样式与当前内容内嵌的独立 HTML。
- Public-project documentation in English and Chinese, contribution templates, and a cross-computer handoff guide. / 中英文开源文档、贡献模板与跨电脑接力指南。
- MIT for code; CC BY-SA 4.0 for original content and documentation; separate artwork rights notice. / 代码 MIT，原创内容与文档 CC BY-SA 4.0，牌图独立声明。

### Known limits / 已知边界

The 78-card reference library is not 78 complete deep courses. Review uses a 1/3-day demonstration rule. Independent content review, real iPhone Safari acceptance, and long-term phone offline validation remain open. There is no PWA, account, cloud sync, or native app in this release.

78 张基础牌库不等于 78 套完整深入课程；复习仍是 1／3 天演示规则。独立内容审核、iPhone Safari 实机与手机长期离线验证尚待完成。本版没有 PWA、账号、云同步或原生 App。
