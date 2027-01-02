# Continue on another computer · 跨电脑接力

## 2027-01-02 (UTC+8) · Web source map · 正式网页源码入口

在「读核心词」后点开一张图块，核对图像、词和解释。合上讲解再回想。进入配对时先填三格，再改中间一格，重开后应保留三处选择。翻图不计分，答错后换一道题，结束本课后回到同一张课程地图。

After building, run `node apps/moonroom/check-fieldnotes.cjs` with the project's Playwright Chromium and WebKit. This checks the 78 lessons, both orientations, correction and practice credit. Also test touch, reloading and offline return from Home.

首页「学牌课程」和底栏「学牌」均到「我的课程」。从主按钮走完找图、回想、解释、错后换题和下一张。停在第三个选项，重开核对选择。搜索后面的牌，学完回到原题。新档选合读时先补齐相关牌，再回到原任务。连同旧链接、旧答卷、到期记录及离线重开一起复测。检查独立答卷暂存时隐藏地图，确认查阅后保留已锁答案，后续只作练习。运行构建自带的 check-alignment.cjs 核验教学与试题的对应关系。涉及内容调整时，另需核读场景、干扰项和图像依据。

With the built site served over loopback, run `TP_URL=http://127.0.0.1:8080/ node apps/moonroom/check-study-home.cjs`. Keep the existing navigation and release checks. Verify that a delayed picture tap and a failed image retry leave the lesson record intact. After the picture loads, tap the second and third details without pausing. Check that the card stays visible and the last choice is saved. Confirm both course indexes restore the same task. Browser emulation does not establish physical device behavior.

课程维护时运行 `node apps/moonroom/build.cjs`。构建会先检查先修顺序、旧进度、复习与组卷。继续从手机首页核对顺学、跨主题选修后接回原题、实战暂缓后重新出现、错题换例、考试中途查阅与离线恢复。首次打开一张进阶牌应有自足讲解，连续学到它时要解释它与前课的关系。不要把浏览、辨认或看提示计为独立回忆。

视觉基线取自日签的纸色、主墨色和按钮。全局变量在 `apps/moonroom/web/base.css`，仪式、日签和课程保留各自布局。升级时检查慢速牌图未加载和加载完成两种状态。从首页进入课程、查牌、继续答题、手动选牌及保存牌局，分别检查当前页标记、窄屏编号、操作反馈、返回与重开。记录和课程进度分别备份。

Shared visual tokens live in `web/base.css` under the web app. On small screens, clue-based recall keeps the labels alongside three vertically ordered fields. Reversed cards ask for two changes. Verify navigation and focus during screen changes, especially in saved readings and exams.

- [正式网页](https://tarot.georgelu.cn/) `d3a71cd8e3f28f` 对应 [`release/moonroom-d3a71cd8e3f28f`](https://github.com/georgelu-creator/tarot-pocket/tree/release/moonroom-d3a71cd8e3f28f) · [`4ed765a`](https://github.com/georgelu-creator/tarot-pocket/commit/4ed765ab67a55fc217ea1d7d088133a719f5a5ce)。用 [README 中文版](../README.zh-CN.md) 的网页命令构建。检查 `apps/moonroom/dist/sw.js` 的构建号，预览时从该目录根路径提供服务。
- [`release/h5-navigation-20261230`](https://github.com/georgelu-creator/tarot-pocket/tree/release/h5-navigation-20261230) · [`0475424`](https://github.com/georgelu-creator/tarot-pocket/commit/0475424965d9ed3e52e4e36aab853db166a7af3a) 是独立 H5 牌扇与目录导航源码。本次未发布微信小程序。下方历史交接中的版本、测试范围和构建步骤适用于各自日期。
- The website and H5 builds were reproduced from their separate source snapshots. Keep the release commits pinned. The [default guide](https://github.com/georgelu-creator/tarot-pocket/blob/main/README.md) lives on `main`. Its existing Pages workflow builds the compatibility entry on pushes to `main`. Preserve the redirect and legacy export route.
- 维护时先从首页点「学牌 → 继续今天课程」。检查新手、旧档续课、错后换题、暂存答卷和到期复习。试一次只配两处就退出，再重开完成。检查两个方向和资料查阅标记。做完一张后从底栏依次进入其他模块。
- 网页分支构建后，在安装了 Playwright 双浏览器的环境运行 `node apps/moonroom/check-navigation.cjs`、`node apps/moonroom/check-fieldnotes.cjs`。将 `apps/moonroom/dist` 作为本地站点根目录，另运行 `TP_URL=http://127.0.0.1:8080/ node apps/moonroom/check-retrieval.cjs`。后一项应覆盖 78 张牌，检查主按钮、第三项、先教后考、错后题干不重复及引导不计独立成绩。复核时还要检查移动端按钮遮挡、旧缓存升级、离线重启、跨版本备份和完整原回归。
- 主课直达只下载教学所需的牌义字段和题目数据。构建时将 78 张正逆位逐项与完整资料的输出比对。旧练习仍需完整材料，切换入口时应检查加载失败重试和迟到响应。
- 更新时只复用地址、类型、内容摘要均通过校验的同范围辅助脚本和牌图。升级测试应同时打开旧页面与新首页，检查受损脚本能否从服务器恢复、下载失败时旧版能否继续用，以及关掉旧窗口后离线重开能否保留答卷。
- 首次安装离线资源时，若单张牌图下载和校验耗时达到 700 毫秒，前 90 秒内可在两张之间让出带宽。每次最多 2 秒，计划等待总计最多 18 秒。升级、修复与断点续装不等待。
- 课程界面经 Chromium、WebKit 移动尺寸模拟。多会话共享慢速连接时，首次加载仍可能超过 20 秒。后续需在真实手机上复测并发安装与离线重开。第 7、30 天复测是课程功能，长期学习效果仍需实际观察。

### Lesson checks · 单牌课

From the web release checkout, build once with `node apps/moonroom/build.cjs`. Run `node apps/moonroom/check-reveal.cjs` for overnight hints and an exam opened in a second tab. With Playwright, Chromium and WebKit available, also run `node apps/moonroom/check-fieldnotes.cjs`. These checks exercise all 78 lessons, incorrect matches, omitted and extra choices, third-option taps, reloads, conflicting edits and the distinction between guidance and independent recall.

发布前从首页实点主课，逐项核对图像、错项与变式。小屏也要看见反馈第一行。新情境先遮住题面排查选项暗示，再请独立读者核对每条依据。保留有歧义的反例和修改记录。不能把随堂辨认、熟悉案例或模拟答卷计为真人延迟回忆。

### Continuous course checks · 连续课程

- 从首页进入首课，换到主题、详情和保存的进度。核对同牌同阶段的题面、已选项、错因和下一步。用旧版分流反例验证判据，不能把不同的两套课都能打开当成连贯。
- 连续走满 17 个主题，核对五次解阵实践和下一张。逐主题故意提交错误答案，检查第三项、逐项反馈和同牌新情境。牌图延迟加载时记录第三项与核对按钮的坐标、实际命中和提交内容。窄屏图像应铺满各自的布局格，加载前后位置保持稳定。
- 用旧存档分别验证未完成的正逆配对、补课、跳过、诊断、到期复习和同牌多份草稿。考试暂停后回首页与打开参考内容分别测试。只有查阅后的答题计作练习。旧客户端回退后仍应能导出，跨版本不兼容时拒绝覆盖已有数据。

### Release checks · 全产品路径

每次发布先列出上版用户能完成的任务与入口，包括功能迁移及明确关闭项。用真实浏览器从网站根地址逐步点入课程、练习、考试、牌库、记录、日运、随机及手动解读。对照上一版的可见按钮和返回路径，验证导航命中、屏幕遮挡、重新打开、旧缓存接管和断网恢复。只打开深链接或比对函数不能证明这些入口仍然可用。

Verify Home → 学牌 → 继续今天课程 on a cold, throttled connection as well as a direct course link. Check the picture, a real tap and the original exercise menu. 从首页逐步进入课程，核对卡图和选项，再从学牌菜单进入旧练习。

On the website branch, serve the built site on local port 8080 and run `TP_URL=http://127.0.0.1:8080/ node apps/moonroom/check-open-review.cjs` with Playwright Chromium and WebKit installed. It uses synthetic answers and disposable browser contexts. It covers old and new D papers, D5, split verdicts, offline drafts, conflicting tabs and backup validation. Each review scores five criteria from 0 to 2. Passing requires 8/10 with at least one point each for meaning, visual evidence and limits. The third verdict resolves a split under the same rubric. Reviewer identity cannot be verified locally. Restore backups containing new review data on this build or a compatible successor.

Use the tip of the web release branch for the navigation test. Commit `4ed765a` pins the product source. From the release branch tip, run `node apps/moonroom/check-deck.cjs` to check image scheduling. Also test the live route from the deck through a card and back to a spread while downloading the site files. Repeat from a three-card reading via Home and History back to Study. Verify that revisiting the reading still displays all three images. Keep the 20-second limit, the slowest sample and any failed traces. From the branch checkout, build the website and run `node apps/moonroom/check-navigation.cjs` with Playwright, Chromium and WebKit installed. With the build served on local port 8080, run `TP_URL=http://127.0.0.1:8080/ node apps/moonroom/check-map-load.cjs` to test a search and every topic with stalled previews. Keep this check alongside the full release suite. Check a previously installed client separately and retain the failing route when a regression is found.

## 2026-10-20 · 78张资料、主动回忆、日运同版与连续运动（本轮整合）

最新授权：两端保持完整功能与原UI风格；网页品牌统一“秘境梦屿”；首页日运第一。以用户真实反馈优先，不能再用静态截图代替流畅度检查。本节替代早期微信文化分支及“展开结束再滚动”的时序要求，研究文档保留原材料范围与历史建议，不能当作当前产品规范。

实现：78张原创picture/meaning/example串联均直接可读，保留原详解；生成178条relatedCards（156条原比较+22条补出），两端按同一列表展示。图像复核另修正世界四角形象、星币三持图纸人数、太阳持旗等措辞；补同步基础观察和原英文映射。完整正文留牌库子包，课程只用当前阶段短摘录；新增可选合上讲解→回忆→核对依据／生活例子，不改正式题目、答案、评分、复习或进度。主教材版本及所有正式课程/逐牌题记录与改前逐项相同，仅sourceHash更新。通用单牌资料没有寻物／日运／牌阵牌位分析；既有寻物只留在对应抽牌分支，例子不冒充用户经历。

两端日运结果采用网页既有刊头、日历、牌图与宜忌的纸面布局，普通结果不变。额外复现并修复“放大跨午夜→完成下一天日运→旧放大层自动重开”：明确换日／入口／目录清UI层，同日后台恢复不改当前局。无新增抽牌历史，当前／当天日运／独立学习保存边界不变。

运动：Web滚动回调与微信WXS当场更新可见弧度，去掉再等一帧的滞后；H5被动监听原生scroll，避免重复uni转发。双指Web合并保存、按钮仍即时保存；原生滑动无逐帧Vue/持久化。展开1.8秒，第1.15秒起即衔接1.2秒真实前移约4.5张，全程单向停住；用户立即接管前移，内层展开自然收尾，恢复／减少动态不重播。微信原生duration在WebView仅iOS有官方精确时长承诺，Android仍待实机；原生逐卡最多240ms延迟保留，不假称两端逐像素动画完全相同。洗5秒／切1.2秒／选／揭四个阶段不合并。

已验证：78资料双方向全文、178比较展示、312阶段摘录与回忆、课程恢复和正式题路由；Web和H5多尺寸、日运当天恢复与真实跨午夜弹层、牌库父级返回与原图；微信类型、核心与包检查。原生包main1957657、牌库子包711909字节，均低于2MiB。新回归在旧WXS确认同帧弧度不符，修复后180次快速反向事件即时匹配、停稳只回传一次；实际H5快滑102次事件位置/纵向/旋转误差为0，154帧样本p95约17.5ms、页面Y位移0，均为桌面模拟，不能推断真机60fps。Web双引擎160帧连续开场采样有28–29帧展开与前移重叠；触摸取消不重置CSS起点。另在隔离浏览器录制完整洗切选入场、快速反向和双指，文件只在临时目录，不入Git。

最终发布门禁：PR #48的CI 39429926058在提交9de097be10c2025411d5aca240dea0955552d553上完整npm test及小程序核心、类型、构建、test:ui、learning-polish全部成功；合并882a6fd与已测提交树完全相同。本机最终全量在check_spread_layout_mobile_v19启动Chromium时180秒超时，尚未运行该项断言；原样单独复跑退出0。不得把本机全量记作通过；本次完整通过证据为云端CI。此前主动终止图像事实修订轮及独立600px超时均保留，不减断言、加force或改超时。另修复全量真实发现的刷新后浏览器恢复旧牌桌Y位置、首页浮动导航滑出屏幕：由应用已有导航快照管理滚动，禁用浏览器跨刷新自动恢复；原仪式、返回与首页检查重新通过。

原生工具实际走通日运刊头、比例、宜忌，切牌、78张连续选择、缩放显号、预选、换牌、确认、独立揭牌和本地结果，以及课程可选回忆和女祭司叙事、补出的隐士比较。长会话曾出现navigateTo超时及routeDone system error；重新编译后原样复走首页、牌库、首个资料子包，内容真实加载，Errors0、Warnings4（预载、热重载、长文本建议）。该次异常未直接归为产品或工具根因，不能据此保证真机无问题。官方CLI服务端口关闭，未擅自开启。

发布回执：正式服务器在核对133项静态SHA256与Caddy、systemd配置后，原子切换到9de097be10c2025411d5aca240dea0955552d553，保留原发布及数据库、证书、私有环境。正式HTTPS133项SHA256全部一致，指纹2.3.5-3cdb2d9c593b3021，API与Caddy运行正常、健康检查40场景。22:19官方微信开发者工具明确返回0.5.3“代码上传成功”，备注如实包含完整现有功能；不保留SourceMap访问文件或模拟器用户记录。公众平台此前被站点安全策略阻止，未绕过；本轮尚无后台设置体验版、审核或正式发布回执。真机快速滑动仍待用户iPhone验收。GitHub Pages主分支后续发布与正式域名、小程序上传分开记录。

保留用户4个未跟踪“ 2”文件；无真实问题、学习记录、媒体原件或凭据入Git。后续关键待验收为用户iPhone连续惯性/双指表现与教学效果，不以像素图或覆盖数说已完全顺滑。

## 2026-10-20 · 洛书公开资料分类与78张对照（研究文档，无产品发布）

用户授权执行已找到资料的整合、分类和融入建议，未将本次范围扩大到UI、交互或运行时实现。交付入口：[研究索引](research/luoshu/README.md)、[78张牌义对照](research/luoshu/CARD_COMPARISON.md)、[教学候选稿](research/luoshu/TEACHING_INTEGRATION.md)、[抽牌/寻物/牌库建议](research/luoshu/READING_LIBRARY_INTEGRATION.md)。登记50条来源与线索，另3条归属排除；不等于50篇全文。洛书独立单牌文章覆盖10/78（9全文、1摘录）；另4张只有抖音标题简介，64张未取得对应材料。缺少专文共68张，不借其他作者或总览填齐。宏洋账号仍未核实，与洛书身份和整套内容关系不明。

本地78张字段、五领域双方向、例子、近牌与课程摘录均完整；发现22张已写基础comparison未包含于详情只渲染的深度comparisons中。默认折叠是源码事实，是否导致难用仍需新人查找任务验证；没有把缺少外部材料误记成本地缺文。教学文档有愚人/权杖骑士/圣杯二3份原创样稿；寻物文档核对现有sc40与三个位置、离线分支及服务端场景22，附原创虚构示例，未运行真实AI或改prompt。

研究建议均为候选，不是已进入课程；未修改LEARNING_MASTER、READING_MASTER有效要求或生成教材哈希、牌义和运行代码。后续实际采用时，先复核视频正文及图像事实，再同步相应主文档/脚本与验证。未触碰4个用户未跟踪“ 2”文件，无Git提交/部署/微信上传或审核动作。本轮为文档和研究JSON，不运行产品完整npm test，不将旧UI测试套为本轮证据。JSON解析、78唯一ID与逐牌集合、来源ID映射、9/1/4/64计数、相对文档链接、6项源码SHA256及主线程独立重算22项展示覆盖均通过；私有绝对路径/历史会话URL/私钥文本扫描与git diff --check通过。独立只读复核无阻断，已按两项建议收紧样稿事实与A01映射表述。

## 2026-10-20 快速选牌补充（网页2.3.5上线；微信0.5.3已上传）

按用户实测修复快速滑动掉帧、默认序号过多和整条牌扇晃动。网页缓存78张几何，仅更新可见区附近；微信使用原生惯性和WXS视图层，不逐帧重渲染整副牌。默认隐号，真实双指放大显号；保留铺开，再真实前滑约4–5张并停住，操作可打断。首次提示不再触摸即折叠，防止整页跳动；换牌及末端刷新恢复位置/缩放，当前局已看演示不重播，无新增历史。

当前网页完整npm test退出0，指纹2.3.5-51d40515b10642a3，含126项离线资源、真实1.0升级、全站学习/牌库/40场景/仪式和双引擎手势回归。第一次全量曾在末尾升级激活超时，单独及最终完整重跑均通过，未改弱断言。微信核心/类型、H5四尺寸完整洗切选揭/存储故障/十牌/日运与午夜、78篇资料、父级返回、双引擎四尺寸目录/40条placeholder、预览安全均通过；真实CDP快速滑动和双指缩放覆盖末牌、换牌、刷新及减少动态，无整页Y位移。合成帧样本不代表真机60fps。

官方原生走查发现WXS对scroll-view未知属性不通知，导致放大后首次拖动回落默认尺寸；改用普通view属性监听并明确视口高度后，实际拖动保持尺寸/序号，开场前滑、选牌、换牌、确认、独立揭牌及本地结果走通，应用错误0，仅工具自身预载/热重载警告。最终补丁构建主包1939490、资料分包610236字节，50项编译文件逐项SHA256一致。10月20日官方工具明确返回0.5.3“代码上传成功”；备注如实包含连续选牌、每日运势、学习和牌库。无SourceMap凭据、模拟器数据入Git；后台体验版、审核及正式发布仍未完成，公众平台被站点安全策略阻止，不绕过该限制。

PR #46首次云端类型检查指出全新环境未生成共享缩略图模块；已把prepare:content纳入type-check，并用独立干净Git归档验证通过，不修改运行包或减少检查。PR #46合并于e6dec9553edc54084e522e43a07e9c423d959daa，合并树与已测7dbe4f7完全相同。正式服务器逐文件核验133项静态SHA256并验证Caddy/systemd后，原子切换到7dbe4f7f56b1a02279d2a9ba7d1606682221a1ea发布目录，保留a24380ab旧发布与原数据库/证书/私有环境。API/Caddy运行正常、公开健康检查40场景、管理接口未授权401；HTTPS指纹确认为2.3.5-51d40515b10642a3。正式HTTPS133项资源SHA256逐项与已测构建相同；Chromium/WebKit×320/390/768/1280实际页面走查通过，覆盖40幅等比图示、40条空输入示例、宽屏双列、学牌/牌库导航和无溢出/异常；验证隔离状态且拦截API，不污染真实统计。云端下一轮又复现取消预选后立即再点被旧180ms防连点拦截；只在预选解除禁用时清除此旧冷却，仍保留移动/缩放/惯性结束防误选。新增零时间间隔取消后再激活及移动释放仍不得选牌的回归；旧代码可确定复现；最终VM和实际H5完整手势/父级返回复验均退出0。独立只读VM复核另覆盖拖动、缩放、惯性停止、touchcancel后的解锁/迟到事件，均不得误选，并确认立即取消再选可用。17:56官方工具再次返回0.5.3“代码上传成功”，补包50文件SHA256一致，未把后台审核/真机视为已完成。当前CI未全部通过，不把旧失败写成成功。手机开发预览二维码为短时测试入口，不是后台设置的正式体验版本；最新有效期以二维码自身标注为准。

## 2026-10-20 · 2.3.5 / 0.5.3 全量UI与连续选牌

本轮响应用户再次指出全部目录图示和长条布局的问题。网页宽屏900px以上改为双列，手机保留单列、完整说明和整行点击；微信对应布局使用同样分界。40个图示统一共享纯函数，以明确像素坐标和3:5比例展示原牌背，避开CSS除法兼容与旧网格拉伸，保留原牌位，减小圆角、增加留白。补充四尺寸双引擎跨端真实渲染、复杂图示最小可读尺寸及宽屏列数断言。已发现并修复网页牌库分段标签虽aria正确但没有视觉选中状态；增加两个页签实际颜色和状态检查。

用户进一步明确否定13张分组选牌，故暂停原待上传包。新增整副78张连续弧形牌扇、真实双指缩放及展开/轻移提示，保留原生滚动惯性，WXS仅更新可见牌而不逐帧重渲染78张。补存当前局视图位置/缩放，保留原牌序/方向；窄屏揭牌牌背高度按3:5缩放。组件当前正在实际H5与原生运行核验，编译通过不等于可交付。

独立只读侧线实际走查首页、学牌目录/课堂、牌库/详情/正逆位/返回、仪式与四图标；复现并补修两端切牌拉伸及标签/状态文字重叠，牌堆恢复3:5并垂直居中，小屏允许横向收缩。5秒洗牌/1.2秒切牌不变。所有验证、发布、微信上传均须以本轮最终回执为准；此前2.3.4/0.5.2成功不代表本轮已完成。保持全部既有功能，不修改用户未跟踪的“ 2”文件。公众平台此前被站点安全策略阻止，不经其它表面绕过；允许的官方开发者工具上传与后台审核/正式发布分开记录。


## 2026-10-20 · 网页2.3.4 / 微信0.5.2 逐页对照修复

用户否定0.5.1“已经对齐”的结论；该版本只验证共享颜色、字体和功能，没有逐页比较实际网页。此节替代旧视觉验收结论，0.5.1上传回执仍有效，但不证明UI符合要求。本轮在与当前生产2.3.3内容一致的最新基线上集成，保留管理页单日分析、AI问题自愿授权和撤回功能，不用旧小程序分支覆盖网页。

两端目录共用spread-thumbnail.css：固定竖向3:5牌背、真实牌位行列、明确留白和边界；保留40场景及原顺序。reading-scenarios新增questionExample，逐场景编写40条具体示例，两端共用；placeholder不会写入用户输入或发送。微信使用真实浮动导航组件，经官方hideTabBar隐藏系统栏；抽牌优先顺序不变。首页／牌阵设置／仪式／学习／牌库与详情逐页按实际网页对照，学习内容、引擎、5000ms洗牌／1200ms切牌及当前／当天日运保存规则不变。微信空问题仍是一般牌位参考，“可以这样提问”不假称自动采用网页预设问题。原生13张牌扇及分页／滑块保留；没有假造微信尚未实现的网页AI／手动录牌入口。

验证：根目录完整npm test退出0，指纹2.3.4-032419795c351480，含双引擎离线125资源与真实1.0升级恢复；小程序核心／类型通过，四尺寸320/390/768/1200真实H5洗切选确认揭、保存故障重试、十牌、日运、迁移、午夜及课程恢复通过；全78篇原文、象征、正逆位五领域、比较实例、来源复制与正确原图通过；父级返回、预览安全、Chromium/WebKit三尺寸视觉和40场景实际placeholder逐一通过。微信最终构建主包1921256字节、资料分包610236字节，官方上传体积校验通过。旧文化页测试误指未公开路由，已按当前公开完整牌库重写，保留并加强78字段、方向、出处和恢复断言。

发现并修复：320首课继续按钮被浮动栏遮挡，仅收紧空白，未缩小牌图／14px正文／46px按钮；独立审查指出设置与切牌仍有旧布局，补齐后独立窄复查关闭原阻断。390切牌图板双方354×420、牌堆89×240；13牌原生控件为明确平台边界。原生工具又报浮动导航image标签选择器不兼容，改为类名并加编译检查，重编译后应用错误0、选择器警告消失，仅剩工具自身预载警告。原生首页、首课、牌库、详情方向切换／返回、单牌独立洗切选、换一张、确认入位和揭牌本地结果实际走通；不代表微信真机验收。

2026-10-20 13:57官方开发者工具显示“代码上传成功”，版本0.5.2，备注准确描述完整实际功能与本轮修复，导入包44文件SHA256与最终构建一致。名称秘境梦屿；简介继续逐字使用用户指定原文，不据此声称普通扑克玩法／计分已实现。未保留SourceMap凭据文件或模拟器存储，均未入Git。状态：0.5.2开发版本已上传，尚未后台设体验版、提交审核或正式发布；公众平台被浏览器站点安全策略阻止，不经其他表面绕过。网页发布：PR #45（https://github.com/georgelu-creator/tarot-pocket/pull/45）承载修改；合并主分支时确认2c5324与现主分支6e4574e树内容完全相同，正常合并历史，保留已验证树，不重写历史。正式服务器先逐文件核对132项构建SHA256并验证Caddy/systemd，保留原发布及数据目录，再原子切换到b703e4f8c36f81e80b1292ae52431e5194c4f922-clean发布目录。正式HTTPS返回2.3.4-032419795c351480，8项关键资源（含原管理页/AI授权界面）与本地逐字节一致，健康检查40场景且未授权管理接口401。正式域名Chromium/WebKit×320/390/768页面回归及40条实际placeholder通过；使用隔离状态并阻止测试事件进入真实统计。PR CI 39378035559的小程序构建和完整test:ui通过，但额外learning-polish测试因夹具缺少onBackPress无法挂载。补齐生命周期并增加页面错误断言后，复现并修复学习内容.panel选择器覆盖减少动态规则；默认入场动画不变。原精确none断言保留，新加真实构建双引擎×三尺寸“默认动态→减少动态→恢复默认”断言，专项全部通过。微信只增加6字节样式，无网页运行变化；最终包重新原生编译错误0并再次上传。网页CI还复现牌阵目录按钮持续notstable：独立受控采样75帧证明按钮自身hover上移2px造成悬停/脱离交替，位置反复553.75/555.75，滚动0且时钟实时推进；clock.resume对照无效，没有采用时钟变通。仅移除目录按钮自身2px位移，保留边框与阴影反馈和全部仪式动效；原AI等待测试加入真实底边悬停与15帧精确几何稳定断言，继续用真实click，保留所有取消／迟到回复／问题快照断言。旧CSS精确复现30秒58次notstable，新CSS全部四组合退出0。该网页样式修复的最终完整检查、CI、Git合并与生产指纹以PR #45后续实际回执为准；前述032419795c351480是首次生产发布记录，不能以此代替后续修复上线。


## 10月20日用户指定简介原文

用户最新明确要求简介逐字改为：“从基础牌型到进阶策略，提供玩法规则图解速览，分阶拆解玩法要点，配合真实对局场景模拟，从入门到精通。”。已更新manifest描述和MINIAPP_PROFILE中的简介，不再自行改写；不改名称、UI、交互或功能。这只是文案修改，不代表普通扑克玩法、计分或对局模拟已经实现。后台简介未保存，0.5.1上传/审核/发布回执仍按下节区分。

## 微信0.5.1 官方工具上传回执（2026-10-20 11:13，尚未审核/发布）

用户最新范围为不改变UI、交互或功能，仅优化文案；名称沿用秘境梦屿。没有开发或宣称普通扑克计分/玩法教学，已撤回该转型工作区。简介源文件与资料已按现有卡牌学习、78张资料、抽牌、每日运势和牌阵解读优化；后台简介未保存。

原生模拟器发现了浏览器/Vite检查未覆盖的WXSS通配选择器错误，官方工具定位到pages/draw/index.wxss的`.paused *`。仅替换为洗牌卡/切牌堆/标签的明确类选择器，保持外观、5000ms洗牌/1200ms切牌、暂停/恢复不变；编译包增加WXSS选择器检查。最终类型、核心、绘牌状态、完整test:ui和MP构建均退出0；此前本轮根目录完整npm test退出0，网页源码逻辑无变化。最终主包1883345字节、资料分包609124字节。原生首页、课程首页、78张牌库、详情/逐级返回及单牌洗切选确认揭到本地结果已实际核验，控制台无应用错误，真机未验证。

已通过官方微信开发者工具上传0.5.1，工具明确显示“代码上传成功”，上传前确认版本号0.5.1及真实功能备注。逐文件SHA256核对导入项目与本次构建一致，仅在本机忽略目录保存回执及编译包，不含模拟器存储或SourceMap凭证。官方质量建议仍有主包高于推荐1.5MiB、未启用组件按需注入；均未阻止上传，未为消除建议改动运行功能。

状态：开发版本已上传；未设后台体验版、未提交审核、未正式发布。公众平台此前被浏览器站点安全策略拒绝，不走其它表面绕过；后台名称/简介实际保存、类目和审核状态未核实。后续需在允许的后台入口或由用户本人完成版本管理→0.5.1提交审核，审核通过后发布，不能把上传成功当作正式上线。以下00:50锁屏等记录为被本节取代的历史过程。

## 10月20日文案范围更正

用户收回“微信版实际转为扑克学习与计分工具”，最新明确不改任何UI、交互或功能，仅调整名称/简介。没有实施扑克功能、没有分派开发任务。名称沿用已选“秘境梦屿”；简介按现有卡牌学习、78张资料、抽牌、每日运势及牌阵解读优化，不宣称尚不存在的扑克计分/玩法教学。未上传或提交不实功能说明。此轮仅修改manifest描述及资料/交接文档；前述自动验证对代码仍有效，新的简介包需重新构建。

## 微信 0.5.1 网页视觉对齐（2026-10-20，自动验证通过，待解锁上传）

用户确认先对齐网页版 UI，再验证上传。仅修改小程序，品牌仍为秘境梦屿、抽牌优先、塔罗日运原名与完整功能保持。构建时读取 design-tokens.css 及原始 card-back.svg，统一米色纸面、紫灰色、衬线标题、卡面、按钮、四个原生导航图标和资料章节；分步洗切选揭及原 5000ms 洗牌 / 1200ms 切牌保留，不缩短仪式。学习首页保留单一主任务，课程与牌库逻辑/存储不变。修正 320px 三张教学牌裁切和 320×568 首课继续按钮被导航遮挡。简介和上传说明准确保留抽牌、每日运势、牌阵解读、课程与78张资料，没有审核模式或功能伪装。网页运行逻辑/UI没有修改；生成的 academy-content.js 仅教学主文档 sourceHash 更新，教学内容完全相同。

10月20日本机负载恢复正常后重新验证：根目录完整 npm test 退出0；小程序 type-check、核心/绘牌状态检查、完整 test:ui 退出0（四尺寸实际H5全流程、全78篇资料、父级返回、Chromium/WebKit三尺寸视觉、预览安全）；最终 MP 构建与内容断言通过，主包1883218字节、资料分包609124字节，保留合法域名校验及官方压缩。原生微信模拟器/真机效果尚未验收。独立只读审查已确认两处小屏问题解除。旧标题选择器随新布局更新，保留原牌/逆位/筛选返回断言，并加强新标题出现断言；视觉检查等待课程真实入场动画完成后测量，不缩短产品动画。CI小程序任务补装WebKit，未以更改断言或跳过检查消除失败。10月19日高负载导致的超时已由本次成功检查替代。

用户再次明确授权上传、审核及发布。0.5.1构建已复制为独立待上传包并记录逐文件SHA256；本机Mac锁屏且自动解锁失败，工具明确要求用户手动解锁，已发出解锁请求。当前没有0.5.1原生预览/上传成功回执、未设体验版、未提交审核、未正式发布。此前0.5.0的成功上传与本次状态分开。公众平台此前被浏览器站点安全策略阻止，不经其它表面绕过；后台审核/发布仍需允许的渠道或用户操作。继续时先确认解锁、以本次校验包完成原生验收并上传，再如实记录各阶段，不能把本地通过记作上线。


## 2.3.3 管理页单日分析与自愿AI问题样本（2026-10-19）

按用户反馈默认今天及前6天上海自然日倒序，日使用区同步全局筛选；功能/关键行为局部日期只影响两表，默认最新天，显示分母与人数占比。牌阵查看到开始新增同访问同已知牌阵顺序漏斗及逐牌阵转化，排除日运/手动/未知，不直接拿两项总人数相除。原多步漏斗及90天上限保留。

AI query只使用主动授权样本：请求前默认未勾选、每次独立选择，不勾选仍可AI；只收问题原文、来源、牌阵和所选领域，独立30天、可撤回。普通埋点不含正文/牌面/学习记录，供应商载荷不变，分享失败明确提示且不影响AI。旧样本不补猜，次数不等于人数或全部query；跟随全局日期，来源/主题/牌阵/完全重复/最多100条明细，汇总使用全部匹配样本，截断明确。原五列表保留，metadata伴随表与事务支持撤回和旧版本回滚。

聚合与UI分别完成并通过合成及双引擎三尺寸专项；新增验证覆盖旧schema、新旧授权、严格metadata、撤回与到期、日期/模块/截断、未勾选零提交、勾选后独立提交、失败不影响答案。完整npm test、独立审查、Git/CI和正式HTTPS以本次PR实际回执为证，不由专项成功推断上线。小程序本轮不改，PR #43独立保留，不混入本分支。

独立审查复现的AI/普通反馈并发覆盖撤回凭据、同日跨30天到期残留metadata已修复，并经独立窄复核关闭；截断来源空结果和AI视角缺少查看/开始事件的漏斗也已澄清。首次本机完整npm test通过；Linux WebKit CI随后复现问题样本说明的连续长字符撑宽320px页面，受控逐区隐藏定位到query notes，已补继承断行规则，保留原溢出断言。最终完整测试与CI须以修复后的记录为准。

修复断行后Linux管理页通过，完整CI在接近末尾被20分钟任务上限取消，已将网页check时限增至30分钟，小程序任务不变；本机旧洗牌测试复现暂停尚未提交即读取伪元素首帧的竞态，补等原生animation.ready后再取样，保留120ms后的严格帧相等、牌序、轨迹和尺寸断言，不改产品动效或时长。完整回归重新执行，失败和取消记录不计为成功。

## 2.3.2 返回上一级 / 微信0.4.0 秘境梦屿（2026-10-18）

用户确认微信版名称为“秘境梦屿”，且名称、简介和功能均需实际调整；仅微信版转为经典卡牌图像、象征与故事的文化学习工具，网页版保留现有抽牌、塔罗日运、手动解牌、AI和课程。微信公开路由改为首页、学习、图鉴与图像详情，78幅历史RWS图像来源如实保留；发布包不包含抽牌、日运、牌阵、正逆位应用、预测解读、AI接口、旧服务跳转或远程恢复开关。可填写的准确简介及后台边界见[MINIAPP_PROFILE.md](MINIAPP_PROFILE.md)。

微信课程采用逐幅观察→认识象征→看图辨认，目录在次级入口，答错补讲、完成后安排复习。新进度使用独立存储，不读取、覆盖或删除旧记录。保存失败提供常驻提示与重试，返回后仍保留；重试不重复计入完成，读取失败保护原记录。页面返回、放大关闭和目录原位置保持已覆盖；H5预览内部浏览器历史与微信原生手势仍是单独验收项，微信右上角关闭不能作为可拦截的返回承诺。

网页浏览器和页面返回逐层处理牌库详情／近似牌／放大、课程目录／课程、牌阵设置／当前牌局／详情／手动录牌；保留已提交作答、当前牌局、当天日运，不用导航快照回滚数据，也不把问题原文写入浏览器历史。修复全量回归发现的WebKit History写入限流：同层章节与方向切换只更新内存快照，正常返回不重复replaceState；原78牌详情断言未改弱。同底层页面的弹层返回不重建牌桌，保留header及扇牌节点和动态。原未完成仪式的“直接退出目录”测试路径随新行为改为明确验证“先回所选牌阵、再回目录”，同时保留问题、选项、牌序和选择结果的断言；单牌放大也先回详情，再关闭详情，没有为过测增加重复退出UI。

已完成窄验证：网页逐层返回及78牌详情Chromium/WebKit、原手动录牌27牌阵×双引擎×三尺寸；微信核心、类型、真实H5四尺寸、78幅课程及资料、存储故障重试、旧存储隔离、静态预览安全和最终微信构建。最终微信主包161850字节、图像详情分包5641字节，实际编译内容逐条对应源资料。独立只读审查复现的旧core含牌位解读问题已改用逐牌独立主题并加强源数据／真实DOM／编译包断言。完整npm test、CI、Git合并与生产部署分别以本次PR的成功记录为证，不以窄检查代替全量或上线。

补充回归修复：牌桌内部更新不把无关的牌阵设置制造为历史项，快速牌阵几何检查不再触发WebKit限流。返回恢复程序滚动时同步导航滚动基线，避免把深页恢复误判为用户下滑而隐藏导航；双引擎真实关闭详情后点击课程及浏览器返回保持位置已加入检查。手动录牌旧回调在下一帧无条件恢复按钮焦点，受控真实UI复现其抢走新输入框焦点；现仅在用户未移到新控件时恢复。保留原手动录牌输入／刷新断言，新增双引擎受控抢焦、即时保存与刷新恢复专项，并加入源码和独立离线文件的完整检查。

浏览器安全策略阻止访问微信公众平台；本轮没有在后台保存名称／简介，也没有上传体验版、提交审核或取得平台通过。名称可用性、实际类目、备案／认证和真机仍需后台核实，不能以改名或文化文案保证通过。

## 2.3.1 按模块与日期查看产品数据（2026-10-14）

按用户对旧埋点页“总次数看不出问题”的反馈，管理页改为总览、学习、抽牌、牌库、AI解读五个视角：每天去重浏览器数、访问、功能点击与核心行为可按日期下钻；模块内展示命名功能、实际完成的步骤和同访问顺序漏斗；抽牌与AI显示牌阵的查看、开始、本地解读、客户端请求/结果及服务端响应；另有回访、最后位置、匿名访问路径、可解释的观察与数据覆盖说明。用户自愿提交的query反馈固定为全站最近30天，明确不随筛选改变。

前端仅在实际进入课程、有效答题、完成课程、抽牌仪式成功阶段、本地解读可见和显式AI返回后记录业务结果；预览牌不算选牌。服务端只在完整验证后追加牌阵ID与状态/耗时，不记录原文。旧版不含牌阵或控件名的记录显示未知，服务端调用人数显示未关联，不能从旧总次数推断真实人数。总览人数按匿名浏览器标识去重，各天与模块不能相加。学习内容、抽牌UI、小程序、现有学习和牌局存档均未改；实际事件口径见[ANALYTICS.md](ANALYTICS.md)，教学与抽牌的相关有效记录见各自主文档。

独立只读审查指出首页直接上课的学习漏斗顺序、跨天退出、空闲关闭制造退出三处偏差；已修并加入合成及实际浏览器回归。专项检查：产品聚合、服务端隔离用例、双引擎实际埋点、管理页Chromium/WebKit 320/390/1280px均通过，含筛选、单日返回、鉴权失效、XSS转义、未知旧数据和隐私约束。最终代码的完整 `npm test` 已通过，覆盖全站学习、抽牌、离线和兼容性。一次中途 WebKit 手动录牌草稿恢复断言偶发失败，独立复现该用例六个浏览器/尺寸组合及随后完整回归均通过；未以改弱断言处理。

[PR #40](https://github.com/georgelu-creator/tarot-pocket/pull/40) 合并于 `0974c2341d24287552b4468c94865d5c2ae76800`；其网页全量CI（19分13秒）和小程序兼容CI（3分23秒）均通过。生产服务器从 `9cebd8e2baf82b92522d105b261587787a81e9ba` 原子切换到该合并版本，API/Caddy健康检查通过；公网首页标记为 `2.3.1-def1b9dac2d0358c`，管理页返回200，未授权管理接口返回401。使用服务器既有管理配置，受保护接口的总览、学习、抽牌、牌库、AI五个模块均返回有效的七日聚合与每日数组；没有输出管理口令或原始问题。下一步是观察新版本积累的完整牌阵与AI结果事件，结合真实用户反馈复查漏斗，不把旧版缺维度数据当成定论。

## 2.3.0 网页手动解牌（2026-10-13）

新增抽牌页次级入口“已经有牌了？手动解牌”，支持27个已有非日运/非旧版牌阵、78张搜索选牌、正逆位、可选问题与方案；复用本地解析、显式联网AI和牌库全文。正常随机抽牌仪式、学牌、塔罗日运名称不改，小程序无源码变更。录入可刷新恢复，提交才原子替换当前普通牌局，清理旧输入与旧AI；写入失败回滚保留原局，日运和学习不受影响。实际范围及行业参考见READING_MASTER RM-1.9。

双引擎320/390/1280专项已验证全部27牌阵、无溢出、重复牌防护、方向、刷新/重编、写入失败、日运隔离、牌库全文及仅显式AI请求。独立审查复现的旧问题缓存已修复并补断言；上游失败保留本地内容与精确请求载荷经隔离mock验证。本轮不以mock作为真实供应商效果证据。独立隔离复查已关闭旧输入缓存与320px卡面边界问题，无剩余阻断或未关闭建议；覆盖双引擎写入失败/重试/刷新、五牌方向及A/B载荷、模拟502和文本转义，小程序无差异。本地完整npm test已通过，含source及独立单文件手动录入、全站学习/抽牌、双引擎离线缓存及真实1.0升级。Git、CI与正式HTTPS发布证据分别维护于[PR #39](https://github.com/georgelu-creator/tarot-pocket/pull/39)，只有对应成功记录才证明该阶段完成；本轮不上传微信。

## 2.2.0 / 小程序0.3.0 真人反馈后的学牌重构（2026-10-12）

本轮与下面的逐牌深度资料一起交付。学牌首页收敛为当前课、学习目标和一个开始／继续主按钮；分级和可折叠目录移入“选择其他课程”。首次路线为星币八→愚人→魔术师→牌组分类，之后各阶段穿插方法课；全部78张×三个阶段和20方法保留。未完成课优先恢复，原作答、错题补讲、间隔复习、最多连续3课复习与旧备份保持。

基础讲解默认只展示核心意思，“看图怎么记”容纳画面、记忆线索与资料摘录，其它步骤可展开补充例子；展开状态随课程保存，不计作学习证据。逐步骤显式指定教学牌图与补讲实例，避免把普通词“恋人”误当牌名；分类前两步无装饰牌，完整十字案例在逐位教完后才整组呈现，复习保留题目指代的牌与位置。320×568首次继续按钮在首屏可见，中文正文不依赖极小字号。

第二版Word教学手册保留原20课、78张牌图及来源，并加入每张牌三个阶段的讲解与234道对应题目。原件不改，私人截图、原件与交付文件不进入公开仓库。UX参考及被替代决定见LEARNING_MASTER R9；本轮不改抽牌层级、塔罗日运名称、分阶段仪式或记录保留规则。

已通过course_route、guided_learning、双引擎课程首页／六视口响应式／学习掌握与聚焦、真实Vue生命周期与交叉牌方向；小程序核心、类型、实际H5四尺寸及全78张资料、预览安全、最终微信生产构建通过（主包1,844,924字节、资料分包606,072字节）。手册118页全页排版检查通过，独立抽样与234题／82媒体一致性复核通过。隔离高阶只读审查关闭普通词误配图与到期回访缺图两项，未发现剩余产品阻断。全量检查发现旧五牌断言与新教学时机不一致，保留原五牌布局断言并移到案例步骤，新增首段不展示装饰牌的断言；最小复测及旧离线1.0升级通过。最终完整npm test、CI与正式部署结果分别记录于PR #38，未出现对应成功证据前不称上线。微信上传与真机边界沿用下节。

## 2.1.2 / 小程序0.2.1 逐牌深度资料（2026-10-12）

用户要求78张牌的牌库更全面，并将适合教学的知识融入课程。本轮新增独立knowledge-1资料层，逐牌编写含义辨析、三个逆位分支、五领域正逆应用、两张近似牌比较、两个原创虚构情境和传统出处；原有reference-2继续供解读算法使用，未替换算法、牌阵或仪式流程。

网页与uni-app共享相同资料，长章节默认收起；小程序完整资料置于pages/card分包，主包只带学习摘录，保留既有详情路径并校验实际输出大小；T1/T2/T3/T4讲解分别接入画面、正位情境、逆位条件和综合辨析摘录。既有题目、评分、补学、复习调度与学习存储不改。更新入口文案一并纠正为保留学习/当前牌局/当天日运、清理旧抽牌历史，避免旧文案承诺保存全部历史。

78张资料编写完成：新增参考正文每张1760–2864字符，另保留原有画面与正逆位资料；含156组比较、156个原创虚构情境、780条领域正逆解释及312段课程摘录。结构检查、网页Chromium/WebKit全78张与312摘录、真实Vue课程、uni-app H5全78张和逐牌近似牌跳转、320/390/768/1200px既有流程、核心回归、类型检查、H5/微信生产构建、静态预览安全和学习反馈专项均已通过。实际微信主包1,839,880字节、资料分包606,072字节，编译的78篇全文与源JSON逐字一致；这不是微信平台上传认定。独立高阶只读审查未发现产品阻断，新增编译全文一致性断言的建议已复核关闭。网页手机/桌面代表性长章节截图已人工检查。

第一次完整npm test在旧仪式保存失败测试中发现快照读取与故障注入间的180ms滚动保存竞态，仅fanOffset变化；已改为同一次同步浏览器操作读取快照并安装原有拦截，保留全部存档、数量、弹窗及重试断言，不改产品代码。最终完整回归、CI与正式发布证据在本轮PR中分别记录；没有发布记录前不能宣称线上已更新。微信工具与上传阻断沿用下节事实，不能将本地构建称为体验版上传成功；独立模型审查也不代表外部教师审稿或真人教学效果验收。

## 2.1.1 / 小程序0.2.0 取消历史与补充牌阵（2026-10-11，网页已发布，微信上传受阻）

用户明确取消抽牌历史；仅当前牌局与当天日运可恢复。网页保留原存储及备份封套，history/practice为空，旧问题版本和其它场景输入不再归档；小程序原key迁移version2 draft/dailyDraft/todayDaily/active，删除记录tab与页面。学习存储不变，午夜及后台过夜清理旧日运。旧备份可导入但不恢复过去牌局。

补充截图用途对应的7个原创变体，共40稳定场景、28有效定义（含日运）与19兼容定义。24新牌位的3744正逆位/牌组合、离线OR-1.5.0和AI RP-1.3.2全路由已有定向验证；模型mock不能代表付费模型实测。发布时必须同步API并重启，不只部署静态网页。

独立审查按实际微信生产构建核对audit：默认55项、omit-dev44项（6低11中27高）。13发行chunk共39模块，真正advisory模块未进入发行包，外层uni元漏洞与编译工具风险仍保留，不称零告警。独立审查已关闭Web/小程序首次日运覆盖普通当前牌局、未完成日运重入刷新丢活动状态的阻断；双引擎保留回归及小程序四尺寸H5、核心、类型、最终MP构建通过。新增后的46种普通牌局（含兼容定义）逐一恢复原牌池、选牌与牌位通过；本地完整npm test与最终[PR #36](https://github.com/georgelu-creator/tarot-pocket/pull/36) CI（38133266596：网页12分11秒、小程序2分55秒）通过；合并为3522a6dc9525b3485b1997d7257be80f0d6513cf。腾讯云已原子发布，正式HTTPS指纹2.1.1-7206790b60d13633，API健康为RP-1.3.2/40场景。公网Chromium/WebKit保留回归6分支通过，覆盖当前/日运独立恢复、普通与日运跨日清理及学习保存。两组固定虚构问题真实DeepSeek试读返回1402/1055字，人工审读确认分手抉择分开比较继续/结束条件，失物寻找按回忆/漏查/行动解释且不宣称具体位置；不代表所有40场景长期质量已验收。完整发布证据继续维护于该PR。微信官方当前、上一稳定及开发版PKG的Apple签名/公证通过，但提取应用本体codesign失败；未降低系统安全校验。微信后台页面被浏览器策略禁止自动操作，不绕过；当前尚未上传或生成体验版二维码。

## 2.1.0 分阶段仪式与学习反馈（2026-10-11，已发布）

用户授权按审查方案实施并直接发布，并纠正：洗／切／选／揭保持分阶段，仪式时长不缩短、默认动态保留；学习以学会为核心，只加适当反馈。

已实现：网页／uni-app33场景直接平铺、常用在前专业在后、真实布局缩略图；问题仍在牌阵内；暂选牌背确定／换一张、确认后保存入位、首次可关闭引导；小程序补5秒洗牌、1.2秒切牌合拢、独立揭牌与翻面、生命周期恢复。学习首次牌图提示、稳定答题反馈和小程序解释定位。名称仍为塔罗日运。旧记录、已选牌身份和学习逻辑保持。

本轮独立只读复查指出网页确认后焦点留在关闭弹窗及新增装饰未随暂停停止，两项均已修正。完整回归又发现320×568首次提示挤出牌扇，已收紧提示并去除该尺寸重复说明；五张和十张首屏几何专项保持原断言通过。最终独立复查无阻断。

已验证：抽牌专项Chromium/WebKit × 320/390/1280、真实5秒洗牌/1.2秒切牌、确认原子保存/失败重试、焦点恢复及动画暂停；小程序实际H5四宽度320/390/768/1200（确认/换牌/飞牌/十张牌/日运复用/课程恢复/无溢出和外部请求）、核心回归、类型检查、微信构建与课程反馈专项通过。本地完整npm test已通过，包含双浏览器离线包与实际1.0升级兼容；手机六分类入口随后收敛为对称两行，并保留全部33场景锚点。PR #35负责Git/CI与最终公网发布证据（https://github.com/georgelu-creator/tarot-pocket/pull/35）；PR #35已合并为28b25d901af7bac9076ec99555b4f01bdb9c3239，最终PR CI通过；腾讯云与正式HTTPS提供2.1.0-e05caa1c7cdcff06，双引擎320/390/1280分阶段仪式与学习回归通过。微信产物已生成，但开发者工具、真机、备案/认证与平台上传发布未验收；不把网页发布称为微信上线。

## 2.0.4 日运命名已发布（2026-10-11）

用户确认的名称为“塔罗日运”。本轮查明本地入口修正没有部署，腾讯云仍提供 a27c635；首页辅助标题与结果页另残留“塔罗日签”。本次仅统一四处名称，保持页面结构、问题层级、记录和 AI 流程。旧翻译键仅保留兼容。

隔离正式主分支发布：PR #34 已合并，提交 7ac4e3cafed4cf067cfcc9e6a2fb1a6f9b625b9f；本地完整 npm test、最终 PR CI（38123784392）通过，独立只读复核无阻断。腾讯云已原子切换独立发布目录，正式 HTTPS 构建指纹为 2.0.4-32b9afdff03758f9，服务健康。正式域名 Chromium/WebKit 的首页、抽前/抽后封面、当前与历史结果标题、同日牌面保留及 320/390/1280px 回归通过。首次直接使用离线测试时图片尚未加载导致断言失败；线上临时执行器仅加入图片 decode 等待，原断言全部保留并通过。未宣称真机验收；主分支再次执行的 Pages CI 为独立异步步骤。

当前共享工作区已有小程序与文档未提交变更，未混入本次发布；命名与断言已同步到共享工作区。后续发布先整合 origin/main 的 2.0.4 提交，避免用旧分支覆盖已发布名称。

## 网站与小程序层级统一核查（2026-10-11）

范围限定为先选牌阵、再在其内部填写可选问题。网站现有gallery→detail层级已符合，保留排版和交互，不为同步重排UI。新增`tools/check_reading_hierarchy.cjs`覆盖网站所有33场景的目录无输入、详情内可选问题、返回恢复和空问题开始，并加入全仓回归。小程序继续使用已恢复的目录→所选牌阵设置；实际四屏宽回归覆盖未选择时不显示问题。网站本地与正式域名均已通过Chromium/WebKit、390/1280px的33场景层级检查；小程序320/390/768/1200px实际H5回归通过。未为这次层级同步修改网站UI源码或部署；线上现有层级已符合要求。统一独立只读审查无阻断：复跑网站与小程序回归，并补查小程序全部20牌阵的标题、可选问题、返回恢复与空问题开始，均通过；建议补齐的小程序返回输入断言也已加入现有回归。未重排其他UI。

## 小程序牌阵层级纠正（2026-10-11）

用户指出问题输入被擅自提升到牌阵目录前。已恢复目录只选牌阵，进入所选牌阵后才展示可选问题和开始抽牌；塔罗日运保持独立入口。新增实际H5断言，确保未选牌阵时不出现问题输入或设置面板。该修正不改变其他模块布局。

## 小程序交付修复与独立审查（2026-10-11）

本轮修复：揭牌先完成解读与存储再切页，存储失败保留重试；基础牌阵默认通用主题、领域可选；日运按揭牌保存日期归属、当天记录复用并保留，首页显示实际牌图、牌名、寄语，结果提供独立宜忌；课程回到前台刷新到期复习，A06交叉牌位与正逆位、放大一致。读取存储失败不会覆盖原数据。

小程序核心回归、类型检查、微信和H5构建通过。新增真实Vue课程回归和实际构建H5的320/390/768/1200px测试，覆盖保存失败重试、空问题通用解读、日运展示与再次进入、课程恢复和水平溢出；只使用隔离存储与本地历史牌图。根目录完整`npm test`通过（Chromium/WebKit、现有Web响应式/学习/抽牌/离线升级等），小程序核心、类型、两端构建通过。独立隔离只读审查结论为“本地开发交付无剩余阻断”，额外走查牌库/详情、十牌阵、记录及课程刷新恢复均通过；这些已固化到H5回归。新增回归发现DCloud默认导航阴影预加载第三方图片，已改为本地CSS，未放宽网络断言，四宽度重跑无意外请求。独立审查复现旧Vite开发入口允许任意跨域读取源码，已把dev:h5改为构建后静态预览；真实HTTP回归确认跨来源/Host/路径越界/源码及HMR访问被拒绝，审查者已复核。生产依赖审计已经取得结果：44项（6低11中27高），不再沿用DNS失败说明。微信工具、真机与平台审核仍未验收，未上传发布。

## 微信小程序开发起步（2026-10-11）

用户已从注册准备转入开发，并确认小程序抽牌优先、学牌在后。日运名称统一为“塔罗日运”，Web首页、小程序首页及记录入口已纠正，命名约束写入READING_MASTER。新增 `apps/miniapp/` 独立 uni-app Vue3 + TypeScript 工程：抽牌优先首页和导航、三个阶段课程、独立牌库、牌阵、本地抽牌解读与记录。共享中文教材和纯引擎构建时生成，独立存储，不改既有 Web。微信 AppID 按用户截图填写，名称为星纱塔罗。

依赖安装成功；小程序 `npm test`（78张牌×三个课程阶段、现有牌阵×正逆位、入口与路由）、类型检查、微信构建和H5构建通过。微信输出目录约1764KB（文件系统统计，不等于平台包体认定）。依赖安装审计提示55项告警，未强制升级；最新生产依赖审计已取得44项告警，详见上方本轮记录，正式上传前仍需处理。未进行微信开发者工具、真机、离线牌图或教学效果验收，未上传、提交Git或发布。本阶段没有AI入口和行为采集。备案通知为待修改，原因未见；具体类目待用户提供。详见 `apps/miniapp/README.md`。

## 2.0.3 全站响应式与状态恢复走查（2026-10-09）

本轮发现并修复短屏首页抽牌入口被底部导航遮挡、单牌选中位偏心溢出、学牌答题反馈在屏外、课程阅读位置恢复及逆位放大方向。详情与验证范围见[全站走查](AUDIT_2_0_3.md)。保留原测试并新增全局/学牌/抽牌专项；发布状态和线上证据在GitHub版本记录中另记。

## 2.0.2 初始牌扇宽屏修复（2026-10-09）

- 桌面左侧仍保留半屏padding，导致初始只出现右半扇；已统一左留白、按容器计算连续弧度，并监听容器缩放。
- 回归补充平板/桌面初始可视范围、弧形两侧和resize；原移动触摸、78张可达、恢复与WebKit无filter约束保留。发布验证见GitHub对应版本记录。

## 2.0.1 课程入口收敛（2026-10-09）

- 当前有效学习交互见LEARNING_MASTER R8与RELEASE_2_0_1：阶段先分层、方法课融入逐牌课程、完整目录二级展开。
- 连续上课与目录主动重学分开：前者保留到期调度，后者按所选阶段重学，不删除复习证据。本机完整npm test与新增双引擎回归通过；跨阶段暂停恢复、同牌先修课归属和旧V1到期兼容已审查修复。Git与线上验收见本轮发布记录。

## 2.0 已上线，发布后修正（2026-10-09）

- 本轮以 [REBUILD_2_0](REBUILD_2_0.md) 为有效方案：78张连续进阶、独立完整牌库、基于实际牌位的详细解读；旧版三模块混用不再是保留要求。
- 当前实现和边界见 [RELEASE_2_0](RELEASE_2_0.md)。保留稳定ID、存储与历史结构。高级预审及中等模型修复已经执行；PR #29、本地全量及主分支 CI/Pages 已通过。上线后高级复核发现摘要牌位范围和选择题未知条件不对称问题，修正与验证见发布记录。
- 正式入口仍为 https://tarot.georgelu.cn/ ，受保护后台 https://tarot.georgelu.cn/admin.html 。初次2.0部署构建为 `2.0.0-55fadaf55565c6fa`，公网 Chromium/WebKit 320/390px主要流程已通过。后续修正的部署版本须以发布记录为准。


## 1.9.1 已上线与措辞复核（2026-09-24）

- 依据用户真实 iPhone 截图修复目录缩略图越界与牌扇偏斜；保留 Yes/No 名称，空问题显示各牌位暗语与解读，避免重复缺少问题提示。
- 独立牌库扩充 78 张正逆位资料、图像线索、场景与牌位解释，并供本地解读复用；课程保持重点讲解与练习。资料为原创编辑解释，不是竞品逐字转载。
- RP-1.2.1 同步无问题与 Yes/No 行为；AI 输出标题与强调安全渲染。学习完成状态不再称“已掌握”。
- 1.9.1 已通过完整本地检查及 PR #27 CI 并上线，构建为 `1.9.1-5c1cad187fe520cd`；公网手机尺寸检查通过。真实模型试读发现未知事项被写为未落实，追加 RP-1.2.2 约束。详见 [RELEASE_1_9_1](RELEASE_1_9_1.md) 与对应 PR；真实手机和教学效果仍需分别验收。

## Legacy GitHub Pages cache migration / 旧入口缓存迁移（2026-09-24）

- 用户提供的 `?v=1.7.3-…` 地址从网络读取时已经是 1.9 页面，但装过旧离线包的浏览器仍会由 1.7.3 Service Worker 返回缓存的邀请页，导致网络版 `entry-redirect.js` 无法执行。这不是正式域名回退，也不能用改 `v` 参数破缓存。/ A cached 1.7.3 worker could answer the root navigation before the current redirect script loaded.
- [PR #27](https://github.com/georgelu-creator/tarot-pocket/pull/27) 让退役的 GitHub Pages 主机使用专门迁移路径：新 Worker 跳过整包下载和等待状态，完成激活后才重导航受控页面，再由 fetch 返回正式域名；`tarot.georgelu.cn` 的离线安装与显式升级逻辑不变。/ The migration is host-scoped and does not change the production domain's offline lifecycle.
- 本地完整 `npm test` 通过；新增真实 Chromium 回归先安装并控制模拟 1.7 Worker，再升级迁移 Worker，确认不会卡在 `activating`，最终保留 `lang` 与片段进入正式域名。旧来源的 LocalStorage 与缓存不会在强制迁移时删除；需要导出旧来源记录时可临时使用 `?legacy=export`。/ A browser-level upgrade regression covers the lifecycle deadlock that a VM-only check cannot detect.
- 正式入口始终是 <https://tarot.georgelu.cn/>。PR 合并、主分支 Pages 部署和受影响浏览器画像的公网复测仍应分别确认，不能用本地通过代替。/ Merge, Pages deployment and affected-profile public acceptance remain separate evidence.

## 1.9.0 Chinese-only learning and reading release / 中文学习与解读修复版（2026-09-24）

- 公共界面固定中文并隐藏英文入口；20课、78张独立牌库、98个学习单元和724题均已接入。逐牌学习先讲后练，正位、整牌理解、逆位和两次间隔回访分别记录；381条已审查错误反馈不再复制正确项。/ The public product is Chinese-only; the maintained bilingual source does not expose an English switch. Learning now separates courses from the 78-card library and tracks upright, whole-card, reversed and delayed review stages.
- 抽牌问题可空，默认先给按牌阵、本次问题与正逆位生成的本地解读；AI只在用户明确点击后联网。自由三张不暗设牌位，Yes/No不按正逆位投票，二择一比较同一维度，问题冲突先说明。/ Readings are local-first and spread-aware. Optional AI remains an explicit second action, with free-three, Yes/No and decision-specific constraints.
- 320–1280px、Chromium/WebKit、78张牌扇、牌阵几何、补充问题、升级与离线包通过；72个高风险表达和20个安全近似句的离线及服务端边界通过。/ Browser, reading, safety, upgrade and offline checks pass.
- [PR #25](https://github.com/georgelu-creator/tarot-pocket/pull/25) 合并为 `9d8faa2ec5613ff1c295aeec389846c60aff5d56`；PR CI 与[主分支完整检查及 Pages 部署](https://github.com/georgelu-creator/tarot-pocket/actions/runs/35925099944)成功。生产服务器链接到 `/opt/tarot-pocket/releases/9d8faa2`，正式入口为 <https://tarot.georgelu.cn/>。/ The release is merged, checked, deployed and served from the production domain.
- 公网健康检查为 `RP-1.2.0`／25场景。无需邀请码的公开会话、匿名事件、受保护后台、旧 Pages 跳转及两组固定虚构 DeepSeek 解读通过；人工审读确认先回答所问、牌位正确、比较维度一致且语言具体。/ Public session, telemetry, protected admin, legacy redirect and two synthetic live-AI readings passed.
- 390×844 与 320×568 的独立生产验收未见溢出、穿模或不对称；首页主入口、78张牌库、牌扇全可达、实际牌阵形状、本地优先解读、补充问题和滚动恢复通过。[v1.9.0 发布页](https://github.com/georgelu-creator/tarot-pocket/releases/tag/v1.9.0)附件重新下载后通过 SHA-256 校验。/ Independent production mobile checks and the checksum-verified release asset passed.
- 完整证据见 [RELEASE_1_9](RELEASE_1_9.md)。真实 iPhone、微信 WebView、大字号、长期学习效果、教师审稿和长期模型质量仍未验证。/ Physical devices, accessibility, learning effectiveness and long-term model quality remain separate acceptance work.

## 1.8.0 public local-first reading / 公开进入与本地优先（2026-09-23）

- [PR #23](https://github.com/georgelu-creator/tarot-pocket/pull/23) 已合并为 `82441b7f8fb08f0c095c8f142305b2c535aba9af`；PR检查与[主分支完整检查及Pages部署](https://github.com/georgelu-creator/tarot-pocket/actions/runs/35858627557)成功。正式入口为 <https://tarot.georgelu.cn/?lang=zh>，生产服务器当前链接到 `/opt/tarot-pocket/releases/82441b7`。/ PR #23 is merged, the full main workflow passed, and the production domain serves the merged release.
- 当前分支实现公开入口：学习、抽牌和32种牌阵的本地整组解读不依赖邀请码或AI；问题可空。只有用户点“请 AI 深度解析”才申请短期匿名会话。AI失败不清空牌、题或本地解读。/ Public learning, drawing and local readings no longer require an invitation or AI. AI sessions are created only after explicit confirmation.
- 390px首页首屏已出现学牌和抽牌主入口；抽牌目录和牌扇压缩，牌扇首屏约10–11张且78张均可达。/ The 390px home exposes both primary journeys in the first screen; the directory and 78-card fan are denser.
- 78张牌各增加整牌理解题和默认收起的完整资料，总题量724；保持稳定牌ID、三种存储键和备份格式。/ Each card adds a whole-card question and optional full guide, bringing the course to 724 questions without changing stable IDs or backups.
- 新增同源匿名PV/UV、阅读/学习漏斗和AI健康统计，管理页为 `/admin.html`；不发送问题、牌面、答案或学习记录，保留90天并支持GPC/DNT。/ First-party metrics exclude questions, cards, answers and learning records and use a protected dashboard.
- 正式入口 `https://tarot.georgelu.cn/` 已通过HTTPS公开访问；旧GitHub Pages主页与更新页保留语言和片段后跳转。Caddy把API限制在同源路径，Node只监听服务器回环地址。/ The production domain is live over HTTPS; the legacy Pages entries preserve language and hash when redirecting, and Node listens only on loopback behind Caddy.
- 完整 `npm test` 与主分支CI已通过，构建指纹 `1.8.0-d6aa2d0598f17ed3`。390×844公网Yes/No流程、本地解读、匿名事件、受保护后台和一组虚构问题真实DeepSeek调用通过；这仍不等于真实iPhone/微信或长期模型质量已验证。/ Full tests, public mobile automation, local reading, telemetry, protected admin and one synthetic live-AI case passed; physical phone and long-term model quality remain open.
- [v1.8.0发布页](https://github.com/georgelu-creator/tarot-pocket/releases/tag/v1.8.0)包含重新下载并通过SHA-256校验的离线HTML。旧域名与新域名不能自动共享浏览器本地进度，需要时使用JSON导出与导入。/ The release contains a checksum-verified offline package. Cross-origin local progress requires JSON export/import.
- 本版事实源见 [RELEASE_1_8](RELEASE_1_8.md)、[READING_MASTER](READING_MASTER.md)、[LEARNING_MASTER](LEARNING_MASTER.md)、[ANALYTICS](ANALYTICS.md)、[SERVER_DEPLOY](SERVER_DEPLOY.md) 与 [CROSS_PLATFORM](CROSS_PLATFORM.md)。

## 1.7.3 spread-shaped reading / 牌阵形状贯穿抽牌（2026-09-17）

- 已发布版本将已选牌、揭牌和结果统一放入所选牌阵的真实槽位；二择一五张牌不再落成通用网格，关系十字和凯尔特十字同样保留位置关系。网页中“揭牌并解读”完成翻牌后自动请求已经授权的在线解读；独立离线HTML仍不发网络请求。/ The released build keeps each spread's actual slot map through selection, reveal and results. The web action “Reveal and read” starts the authorized online reading after reveal; the standalone HTML stays offline.
- 学牌移除自动演示和所有相关操作项，只保留牌图、直白讲解、例子和练习。/ Learning removes automatic demonstrations and their controls, retaining only cards, plain explanations, examples and practice.
- [PR #21](https://github.com/georgelu-creator/tarot-pocket/pull/21) 已合并为 `83d01f3465280cdc6357bd24a39505d9456c712c`；PR 与[主分支完整检查和 Pages 部署](https://github.com/georgelu-creator/tarot-pocket/actions/runs/35198855012)成功。公开[手机入口](https://georgelu-creator.github.io/tarot-pocket/update.html?lang=zh&v=1.7.3-104183aa77730345)和主页均返回构建指纹 `1.7.3-104183aa77730345`。[v1.7.3 发布页](https://github.com/georgelu-creator/tarot-pocket/releases/tag/v1.7.3)含离线HTML与 SHA-256 校验文件；本机重建离线包校验和为 `c1969743abdf692f0496342e568c8b9262966b7be1d05d6dc791035c92f422c8`。真实 iPhone / 微信内完整流程仍待实机验收。/ PR #21 and the full main-branch checks with Pages deployment passed; the public pages serve the v1.7.3 fingerprint. The release contains the offline pack and checksum. Physical iPhone and WeChat acceptance remains open.

## 1.7.2 mobile reading flow / 移动端抽牌与学牌控制简化（2026-09-17）

- 1.7.2 已加入抽牌目录一次一个分类、紧凑用途卡与详情页完整说明；同类牌阵按张数由少到多排。扇形牌组密集重叠、放大后才显示顺序号，选牌入更大的可见槽；整组揭牌有短光效。补充问题保留原牌与旧回答，并在在线会话可用时立刻重解。/ v1.7.2 added one category at a time, compact purpose cards, count-first ordering, a denser zoom-numbered fan, larger slots, a short reveal cue, and save-and-reread for changed questions.
- 学牌移除学习者无用的播放、重播、看动效和跳过动效控制；必要画面强调自动进行，减少动态直接保留完整静态讲解。/ Learning removes learner-facing effect controls; necessary emphasis plays automatically and reduced motion keeps the complete static explanation.
- 本地完整 `npm test` 已通过；覆盖构建、资源、双语、20课/78牌、25场景、邀请码与模拟AI、移动浏览器流。最终合并与上线证据见上方 1.7.3 记录；浏览器移动尺寸验证不等于真实手机验收。/ Local `npm test` passed; the final merge and deployment evidence is recorded above. A mobile browser viewport is not a physical-phone check.

## 1.7.1 invitation route recovery / 邀请验证线路故障（2026-09-17）

- 用户提供1.7.0入口截图：邀请码已填写，页面提示“暂时无法验证”。本机对 `tarot-ai.georgelu.cn` 两个解析节点的HTTPS检查均在TLS握手超时，未触达邀请码校验；不能把截图判成邀请码错误。
- 同项目默认域名 `tarot-pocket-ai-x1xpktdj.edgeone.dev` 当前健康检查、网页跨域预检及真实邀请码换会话成功，签名会话通过解读鉴权；从GitHub Pages来源在隔离Chromium/WebKit中发起的真实跨域会话请求也均返回200。验证没有输出凭据或调用付费模型。它之前曾在另一手机网络返回401，因此备用线路的可用性仍要以用户实机复测为准。
- 1.7.1入口在主线路网络故障时尝试备用域名，错误邀请码及限流仍直接拒绝；成功后解读与刷新沿用成功验证的线路。已移除服务的旧会话会失效，避免令牌发往不匹配的地址。前端CSP、配置脚本和抽牌主文档同步更新。Chromium/WebKit隔离回归覆盖断线、错误码、正确码、解读及刷新；旧邀请码和存档格式不变。
- 本机完整 `npm test` 通过，构建指纹 `1.7.1-175b80baefb10370`，118项离线资源；包括双浏览器故障切换、真实v1.0升级及存档保留。公网发布与实机体验是后续独立验收。
- 发布提交、主分支CI、Pages和公网手机入口的最终证据，以[1.7.1发布记录](https://github.com/georgelu-creator/tarot-pocket/releases/tag/v1.7.1)及关联Actions为准。真实iPhone/微信的两条线路仍需用户试用验证；不要用本机备用服务通过替代该结论。

## Previous release / 上一版已发布与公网验证（2026-09-17）

- 网页 **1.7.0已上线**，构建指纹 `1.7.0-c675ca1f888dfacd`。[手机更新入口](https://georgelu-creator.github.io/tarot-pocket/update.html?lang=zh&v=1.7.0-c675ca1f888dfacd)：检查并下载新版，再选择保留记录进入；沿用原邀请码。
- 发布代码提交为 `5ce2237e642213788a3230da80e964920145ad06`。PR #16、#17、[#18](https://github.com/georgelu-creator/tarot-pocket/pull/18)均经完整CI后合并；最终[主分支检查及Pages部署](https://github.com/georgelu-creator/tarot-pocket/actions/runs/35176636451)全部成功。后续仅文档提交不改变此构建指纹。
- 公开入口在Chromium和WebKit的390px手机尺寸下通过：下载和启用新版、真实邀请码跨域会话、版本匹配、20课/78牌、25场景、完整牌阵介绍、78张可达及轻点一次选入。未注入会话，未为该检查额外调用模型。
- WebKit首次公网验证遇到TLS握手失败；只读确认域名、证书正常，两个CDN解析节点及两个浏览器随后健康检查均成功。未修改配置的WebKit完整复测通过。保留这次失败为网络稳定性观察项，不能据此宣称已经修复确定的协议缺陷。
- AI服务RP-1.1.1、25场景已在原EdgeOne Git项目生产部署成功：`dpvr3y4y07kh`，同一发布代码提交。最终2个虚构问题真实调用及审读通过；这不代表全部场景或每次输出质量。
- 1.7.0附件、校验和及最终证据见[GitHub发布记录](https://github.com/georgelu-creator/tarot-pocket/releases/tag/v1.7.0)。离线HTML支持独立学牌和抽牌，在线AI使用网页入口；不得把附件当作绕过在线服务认证的方法。
- 之前两次主分支失败是历史发布阻断，已被上述最终成功记录替代。调查、只读缓存修复和原生后台安装时序复现保留在[交付记录](RELEASE_1_7.md)和PR #17/#18。原缓存清理、旧记录保留、真实v1.0升级与反向检查均保留，没有以放宽断言取得通过。
- 下一步：用户真实iPhone/微信试用，记录不懂的题干、操作和解读。浏览器手机尺寸通过不等于真实手机或长期学习效果已验证。

## Current implementation: 1.7.0 / 完整课程与场景抽牌（2026-09-16）

最新用户已授权完整实现、Git发布和移动端入口，并允许升级旧交互框架；下方仅文档阶段记录均为历史，不再限制本轮开发。

- 先读 [1.7交付与验证](RELEASE_1_7.md)，再读两个主文档末尾的实现记录。
- 学习事实源：LEARNING_MASTER LM-1.0-R4；20课、78牌编译自有效脚本，学院界面和根据实际作答补讲已接入。
- 抽牌事实源：READING_MASTER RM-1.3 / RP-1.1.1；25场景、连续牌桌、78张全可达、整组答案与恢复已接入。
- 新文案只对学习者和抽牌者说话。旧数据兼容不要求保留旧交互。
- 每轮同步有效正文、脚本、英文、测试和交接；不默默改Word教材基线，不上传私人问题、进度或凭据。
- 本地运行、CI、生产部署、实机体验和学习效果分别记录，不以一项代替另一项。
- 合并提交、CI、线上版本和真实模型验收见[1.7.0发布记录](https://github.com/georgelu-creator/tarot-pocket/releases/tag/v1.7.0)及关联Actions；本文件下方旧版本结果不代表本版通过。

## Historical reading revision: RM-1.2 / 实用场景、完整用途与手机浏览（2026-09-16）

- Read [scenario packaging](READING_MASTER.md#scenario-packaging),
  [Yes/No](READING_MASTER.md#yes-no-entry) and
  [mobile browsing](READING_MASTER.md#spread-browsing) first. / 已逐项回应用户
  Quin截图中的14类用途，形成25个场景候选；不再用“不能捏造传统牌阵”排除现代场景。
- The four additional structure proposals are a one-card Yes/No reading,
  five-card new-love spread, three equal choices, and six-card career review.
  Public sources and exact roles are recorded; Quin's private positions are not
  inferred from its thumbnails. / 4种新增结构已有公开资料依据，仍未进入应用配置。
- Purposes now explain when to use each entry and what it answers, with matching
  English. Exam, job-search and event presets focus on the outcome. Outfit ideas
  are a creative daily use; wellbeing covers daily routines and rest. / 用途不再
  压缩成“了解发展”等空话；保留基础入口，同时让新人直接找复合、考试或求职。
- The proposed mobile directory uses continuous vertical scrolling with visible
  topic shortcuts. Details show the whole layout and all positions; return restores
  the original item. This remains a prototype proposal, not a tested UI. / 连续滑动
  与主题定位为优先验证方案，不强制逐页轮播，也不宣称手机体验已经验证。
- Prompt draft RP-1.1 contains 15 scenario modules. The baseline prompt includes
  A/B/C semantics; the current API still supports only A/B. New structures, a third
  option and persistence need compatible design before implementation. / 不把文稿
  的新字段当成当前接口；新增模块还需固定虚构牌组与真实模型检验。
- This revision changes only READING_MASTER and this handoff. Existing application,
  Word, learning scripts, AGENTS and artwork remain unchanged; no model call, commit,
  push or release. / 仅更新设计文档。验证记录见主文档RM-1.2段落。
- Next: review the concrete entry descriptions and shortlist, then prototype finding
  a reunion or exam reading, asking Yes/No and comparing three choices. Keep learning
  separate; agree on the flow before UI design and development. / 下一步验证能否
  找对入口、看懂用途和得到对应问题的回答，不能只验按钮能点或动画能播。

## Previous reading revision: RM-1.1 / 场景化解读提示词 RP-1.0（2026-09-16）

- Read [the complete prompt draft](READING_MASTER.md#prompt-v1),
  [scenario requirements](READING_MASTER.md#prompt-scenes) and
  [input-variation checks](READING_MASTER.md#prompt-regression) before changing AI.
  / 已补完整主提示词、10个场景模块、6类问法要求、3组双语短示范与8项差异回归。
- Keep the actual question central. Answer outcomes and choices before advice;
  preserve spread roles and reversals, use natural concrete language, and do not
  change a conclusion merely to agree with the user's wishes. The new draft removes
  minimum-length targets and obligatory closing reminders. / 先回答所问，不把结果题
  全改成安慰或建议；按实际牌位、方向解释，不凑字数、不套统一结尾。
- Keep free-three positions unassigned across all scenario modules. A clear
  question with a compatible spread still gets answered if its domain label is
  wrong; do not invent positions or request redundant clarification. / 自由三张
  不因切到感情或工作模块就变成时间轴；问题清楚时，不因领域标签错误要求重填。
- Source reading, authored examples and model performance are separate. Existing
  code already has several correct constraints; the documented issues are static
  audit findings, not experimentally proven causes. / 作者方法不是预测准确性的证明，
  新稿质量仍待真实模型对照，不能把写好提示词当成解读已改善。
- Only READING_MASTER and this handoff were edited in this revision. No application,
  API, reference-card content, model settings, Word or learning scripts were changed;
  no live model request, Git commit or release. / 仅文档修订，未接入、未调用AI、未发布。
- Next: review the actual question-and-answer samples, then run an explicitly
  authorized model comparison using fixed fictional inputs and unchanged settings.
  Preserve raw failures and assess RD-Q and RD-PG, not only length or keyword hits.

## Previous reading draft: RM-1.0 / 抽牌主文档（2026-09-16）

- Start with [READING_MASTER.md](READING_MASTER.md#start), its
  [open decisions](READING_MASTER.md#open-decisions) and
  [latest record](READING_MASTER.md#changes). It is independent of the learning
  manuscript. / 先读抽牌主文档状态、待确认及最新记录，再读相关流程；教学另行维护。
- Authored: 43 requirements, 19 current issues, 5 preserved improvements, 12
  bilingual flow scripts, 17 proposed scenarios, 8 motion scripts, 12 recovery
  scripts and 8 fictional AI cases. Sources and spread versions are traceable;
  official descriptions, screenshots, prior isolated browser observations and
  design inferences remain separate. / 已编写要求、走查、流程、场景、动效、异常与
  AI样例；新增凯尔特简介编号不一致及单牌建议位不能冒充结果位的问题记录。
- New interaction details are proposals, not accepted implementation. Cards must
  all be reachable, not forced into a 78-card grid; ritual does not require repeated
  Continue buttons. No default first-card selection on spread introductions.
  / 全牌可达、连续扇形、单击选中、整组答案优先；旧网格和旧说明交互不代表认可。
- Validation is documented in [the actual check record](READING_MASTER.md#changes).
  Current-source checks and prior mocked-browser evidence do not prove real AI,
  new-prototype usability, physical-phone access or public deployment. / 文档检查与
  真实模型、原型、新人、手机实测分开；不能以文稿完成宣称体验已通过。
- Scope: documentation only. App, interfaces, assets, Word baseline and learning
  scripts were not edited; no commit, push or publication. Existing local learning
  work remains intact. / 本轮只改抽牌主文档及两个接力入口，保留先前未提交内容。
- Next: review the remaining proposals, validate complete interaction prototypes
  for free three-card, relationship and two-choice journeys, then UI and development
  only when authorized. Update effective text, tests, decisions and this handoff
  together in each related turn. / 文档讨论确认后做完整原型，再UI和开发；每轮同步。

## Historical revision: LM-1.0-R3 / 全稿中文与学习者视角修订（2026-09-16）

- Read [the learner-only copy contract](LEARNING_MASTER.md#learner-first-copy) and
  [R3 full-manuscript review](LEARNING_MASTER.md#chinese-walkthrough-20260916) first.
  Learning screens have one audience: the learner. Author instructions, scoring,
  routing and acceptance notes must stay internal. Do not introduce an unnecessary
  abstract term merely to explain it afterward. / 学牌只对学习者说话；普通讲解直接说清，
  内部编写、评分和路由说明不能展示，不先抛“静观”等词再解释。
- All 20 lessons and 78 card scripts have been read and revised in Chinese, including
  questions, options, feedback, support, captions and summaries. Necessary English
  changes were synchronized. No self-ratings, confidence scoring or mandatory reflections
  were added. / 全量中文走查并修订，必要英文同步；不新增自评、打分、必填感悟或换名步骤。
- The 646 question answers, stable identifiers and branch structure remain intact.
  Unit/link/asset and unchanged-Word checks were run; this is a manuscript check,
  not a real novice study or app test. / 646题答案与稳定编号保持，文稿结构和素材核对；
  不等于真人学会、专业审校或手机体验验收。
- Remaining teaching issues: easily guessed distractors, support questions that test
  another concept, heavy reliance on advice positions, and limited independent reading
  practice. Discuss and revise these before UI design. R2 proposals are historical;
  its “keep the abstract term, then explain it” approach was explicitly rejected.
  / 题型与补学问题仍待讨论，不能把文案顺了算作教学已通过；R2部分旧样稿已失效。
- No Word baseline, app, production animation, Git commit or release was changed.
  The documents remain local workspace work. / 未改Word、应用和正式动画，未提交或发布；
  本轮资料仍在本地工作区。

## Previous walkthrough: LM-1.0-R2 / 新人文案走查（历史记录）

- Read [the novice wording walkthrough](LEARNING_MASTER.md#novice-walkthrough-20260916).
  It records 13 concrete issues, simulated novice questions and proposed bilingual
  wording: first-use terms, abstract paraphrases, question/answer alignment, changing
  case facts and overloaded position names. / 已记录13项具体问题与替换样稿。
- This was a text-based cognitive walkthrough, not a real novice study or app test.
  At the time of R2, these were proposals and had not replaced the scripts. R3 now
  supersedes that status; see the latest entry above. Word and app remain unchanged.
  / R2当时只提出样稿，尚未改正文；当前以顶部R3记录为准。Word与应用未改。
- Next: discuss the wording changes and update their linked teaching, English,
  answers and support together before UI design. No commit or publishing authorized
  for this documentation discussion. / 先讨论并一致修订相关内容，再进入UI；未提交发布。

## Previous review: LM-1.0-R1 / 教学有效性复核（历史记录）

- Read [the review and proposals](LEARNING_MASTER.md#review-20260916) before treating
  the full scripts as development-ready. Sampling found common-sense distractors,
  remaining mismatched remediation objectives, and limited independent construction
  and delayed transfer checks. / 先读复核；题量完整不代表已能教会，部分补学仍换考点。
- Proposals preserve the three levels, beginner scaffolding, low input, no self-rating,
  and max-two support cycles. Priorities are question quality, objective-aligned support,
  progressively reduced hints, and varied delayed checks. / 保留已确认原则；优先修题目与补学，
  再补逐步撤提示、组织解读及延迟变式。
- No question answers, Word textbook, app or animation were changed by this review;
  no Git commit or release. Proposed revisions need discussion and representative
  text-based trials before UI work. / 仅记录评估与提议，未改原题答案、Word或应用，未提交发布；
  先讨论代表教学链路再做UI。Updated the master status and its requirements table formatting.

## Historical work: learning scripts LM-1.0 / 教学主文档阶段（2026-09-16）

- Read [LEARNING_MASTER.md](LEARNING_MASTER.md) current status and latest change log
  first, then the affected lesson/card. / 先读主文档当前状态与最新变更，再进入相关脚本。
- Authored scope: 20 method lessons (8 beginner, 6 intermediate, 6 advanced), 78
  card scripts, 646 bilingual questions including targeted support and later checks,
  motion storyboards, 46 requirement records, sources and the preserved Word baseline.
  / 已编写20课、78逐牌脚本、646道双语主练习/补练/回访题、分镜、46项要求追踪、
  来源及Word基线对照。新手先教再考，移除自评、固定三词和陌生牌必做比较。
- Text checks cover unit/question counts, anchors, local links, all 78 asset hashes
  and the unchanged Word hash. Internal cross-review corrected mismatched support
  branches and reversal explanations. This is not expert certification or evidence
  of learning effectiveness. / 已做文稿数量、链接、78图哈希、Word不变核对，并修正交叉
  审查发现的补学错配；不等于专家审校、实机验收或学习效果验证。
- New scripts are authored proposals under confirmed principles, not implemented
  lessons. No app, production animation, Git commit or release was changed in this
  task. The Word remains at `output/Tarot-Pocket-初中高级教学手册.docx`; its local
  presence does not establish cross-device or remote backup. / 本轮只改文档，具体脚本
  待用户试学；不改应用、不做正式动画、不提交发布。Word原件保留，本地存在不等于已同步。
- Next: review the actual teaching/answer/support sequence with the user, revise
  affected scripts, then proceed to UI design and implementation only when authorized.
  Keep effective text, superseded decisions, coverage and this handoff synchronized
  in each relevant turn. / 下一步先验收教学链路，再设计UI和开发；每轮相关变更同步主文档。

## Existing implementation: 1.6.0 / 既有版本（不代表新教学方案获认可）

- Full bilingual design and acceptance contract: [EXPERIENCE_V1_6.md](EXPERIENCE_V1_6.md). / 完整问题复盘、方案与验收约定见该文档。
- All 78 cards use a six-stage lesson with a fixed card position and name, plain Chinese and matching English. First lessons remove unfamiliar-card comparison and mid-course switching; old progress and backups remain compatible. / 78 张牌采用统一六环节、固定牌图和牌名，重写中文并同步英文，初学移除陌生牌比较与途中换牌，保留旧进度和备份。
- Seven sourced structures plus an explicitly unpositioned three-card mode are sorted by size. Categories change the examples and carry their topic through setup, saved draws and AI. All 78 backs remain in one continuous overview; one tap commits, one action reveals the group. New draws include reversals; old card directions remain unchanged. / 有出处牌阵加自由三牌按数量排列；分类贯穿问题、存档和 AI；78 张牌连续铺开，一点即选，一次翻开，默认逆位且不改旧牌方向。
- Result return controls and focused navigation prevent obscuring content. Interrupted group reveals and older final-card acknowledgement saves recover into the result. Returning from card details restores browsing navigation. / 结果页可直接返回，专注流程移走悬浮主导航；翻牌中断、旧版末张确认存档均可恢复，从详情返回时恢复浏览导航。
- Server prompts answer the supplied question and category with a supported outcome leaning before explaining the cards. Old generic draws stay generic; API keys and invitation/session behavior are unchanged. / 服务端先回应问题与场景，再解释整组依据；旧通用存档仍按通用解读，密钥与邀请码会话机制不变。
- Updated bilingual screenshots use isolated synthetic data. Full release checks are recorded below; CI, merge, Pages and cloud deployment are separately evidenced by the matching PR/Actions and Release. / 双语截图来自隔离合成数据；本地检查见下，CI、合并、页面和云端部署分别以对应 PR/Actions 与 Release 实际记录为准。
- Release verification: full local `npm test` passed on 2026-09-15 for `1.6.0-94eb7224761ae70d`, including Chromium/WebKit, 114 offline assets, actual v1.0.0 upgrade and all 78 authored lessons. A scan of 477 source/build files found no configured credential values. Physical-iPhone visual/offline acceptance, teacher review and long-term learning effectiveness remain unverified. / 发布检查：2026-09-15 全量 `npm test` 通过，覆盖双浏览器、114 项离线资源、真实 v1.0.0 升级和 78 张牌课程；477 个源码及构建文件未发现配置中的凭证值；未宣称 iPhone 实机离线验收、教师审校或长期学习效果。

## Previous delivery: 1.5.4 / 日签手札

- Daily result is a compact calendar sheet with a prominent saved date, weekday, real card and Embrace/Avoid reminders. Original core and orientation-specific advice remain. No sharing, AI, new spread or storage schema was added. / 日签改为日历手札，大日期、星期、真实牌图与宜忌同屏，保留原牌义和正逆位建议；不增加分享、AI、牌阵或存储结构。
- `daily-content.js` authors 312 short prompts for 78 upright/reversed cards; `locales/en-daily.json` translates all of them. These are life reflections derived from existing card meanings, not historical almanac rules. / 78 张牌共 312 条正逆位短提醒与对应英译，来自现有牌义，用于生活反思，不是传统黄历规则。
- Targeted Chromium/WebKit checks cover 320/390/1280px, both languages, original advice, historical dates, same-day persistence, reversed zoom and reduced motion. The clock is fixed only in an isolated test page for deterministic same-day checks. Screenshots use synthetic saved cards. / 专项双浏览器覆盖三档宽度、双语、原建议、历史日期、同日持久化、逆位放大及减少动态；固定时间仅用于隔离测试，截图无个人记录。
- Daily UI revision: `1.5.4-f6dec509a652cf9d`. Full local validation, PR #14 merge and Pages publication passed for this revision. Physical iPhone visual/offline acceptance remains unverified. / 本版全量本地检查、PR #14 合并与 Pages 发布已通过；iPhone 实机视觉与离线验收仍待用户验证。

## Previous delivery: 1.5.3 / 前版交付

- User reported both WeChat and Safari invitation failures and supplied a real `OPTIONS /api/session` response with HTTP 401 from the EdgeOne default domain. A desktop probe returned 204 and the configured invitation issued a session, so the previous check missed the network-specific platform restriction. / 用户提供真实预检 401；桌面预检及邀请码验证通过，之前验证遗漏默认域名的网络区域限制。
- Added `tarot-ai.georgelu.cn` to the existing AI project, verified domain ownership and added its CNAME. Managed HTTPS certificate provisioning and live acceptance are tracked below. The pre-existing incomplete `tarot-api.georgelu.cn` entry was left unchanged. / 已为现有 AI 项目添加独立子域名、验证归属并添加解析；证书和实测结果见后续记录，未删除原有未完成域名配置。
- Local endpoint and CSP now target the custom domain. Authentication, secrets, server prompts and saved records are unchanged. / 本地接口与 CSP 同步切换，未改动鉴权、密钥、提示词或存档。
- Live service verification on 2026-09-15: custom-domain HTTPS health 200; session and reading OPTIONS 204 with the exact GitHub Pages origin; invalid invitation 401 without a session; the configured valid invitation 200 with a session. No credential was logged and no paid model call was made. / 新域名 HTTPS、两条接口预检、错码拒绝与正确邀请码签发均通过；未输出凭证、未调用付费模型。
- User confirmed the new `/api/health` URL returns `ok: true` on the phone network that previously failed. This confirms that network path only; full invitation entry on the updated phone app remains to be checked after publication. / 用户确认此前失败的手机网络可以访问新域名健康接口；这仅证明该网络路径可达，更新后完整手机登录仍待发布后验证。
- Full local `npm test` passed for `1.5.3-f9d0eba0c8624368`, including both browsers, invitation sessions, 113 offline assets and actual v1.0.0 upgrade preservation. GitHub CI, merge and Pages publication must be checked in the matching PR/Actions. / 本地全量检查通过，含双浏览器、邀请会话、113 项离线资源及真实旧版升级存档保持；GitHub CI、合并与 Pages 发布以对应 PR/Actions 为准。

## Previous delivery: 1.5.2 / 前版交付

- Home uses shared desktop rows for equal primary cards and aligned illustrations, headings and arrows. Self-selection, resume and review remain available below learning. / 首页桌面主卡片等高，插图、标题、箭头对齐；自选、续学、复习入口仍可用。
- The shuffle now has a 6.8-second spread, scatter, crossing and gathering sequence, with bilingual phase labels. Visual trajectories are decorative; the saved 78-card pool, cut, skip, resume and reduced-motion contracts are unchanged. / 洗牌改为 6.8 秒摊开、打散交错、收拢，含双语阶段提示；视觉路径不更改已保存牌序，切牌、跳过、恢复与减少动态的约定保持兼容。
- Focused Chromium/WebKit checks passed at 320/390/1280px for shuffle geometry and at 320/390/768/1280px for bilingual home alignment, including long card names and resumed lessons. The swipe checks include native touch, focus, candidate restoration and unchanged placed-card nodes; AI waiting checks use local mock responses. Full release validation and publication are tracked by this version's PR/Actions and Release. Physical iPhone remains unverified. / 专项 Chromium/WebKit 检查通过：洗牌 320/390/1280px，首页双语对齐 320/390/768/1280px，含长牌名和续学。滑动专项另覆盖真实触摸、焦点、候选恢复及已入位牌节点稳定；AI 等待使用本地模拟响应。完整发布检查与上线记录见本版本 PR/Actions 和 Release；iPhone 实机仍未验证。

- Card selection now uses native horizontal swiping with snap alignment. All 78 card backs stay mounted; tapping lifts a candidate, confirmation places it, and returning restores the same group and cards. Previous/next buttons remain keyboard alternatives. / 选牌支持原生横向滑动与吸附，78 张牌背保留在同一滚动区域；轻点抬起、确认入位，返回恢复原组与牌序，保留前后按钮供键盘操作。

- AI reading waits include gentle card motion and rotating observation tips. A longer-wait message appears after 25 seconds; cancellation and immediate answer display remain. Tips are not model progress. / AI 等待期间显示轻柔牌面动效与轮换观察提示，25 秒后明确说明仍在等候；可取消，答案返回即显示，不将提示冒充模型进度。

- Placed cards no longer reanimate when another candidate is tapped; keyboard paging keeps focus, disabled controls have no press animation, and reduced motion covers legacy feedback scrolling. Current bilingual screenshots and the ritual recording replace the old README gallery. / 切换候选不再重播已入位牌的动画，前后组按钮保留键盘焦点，禁用按钮无按压动效，旧课滚动遵守减少动态；README 同步本版双语截图与抽牌录屏。

- Full local `npm test` passed on 2026-09-15 for `1.5.2-1cf49f4c0c0d7ade`, including all 113 offline assets and the actual v1.0.0 upgrade. Independent UI review found no P1/P2 blockers. GitHub CI, merge and deployment must be confirmed in the matching PR/Actions; no physical-iPhone or VoiceOver acceptance is claimed. / 2026-09-15 本机全量检查通过，含 113 项离线资源及真实 v1.0.0 升级；独立 UI 审查未发现 P1/P2 阻断。GitHub CI、合并和部署以本版 PR/Actions 的实际结果为准；未宣称 iPhone 实机或 VoiceOver 验收。

## Previous delivery: 1.5.1 / 前版交付

- The shareable invitation is now an 8-character, case-insensitive code deterministically derived from the long server signing secret. Users no longer copy the long token; `tools/write_invite_code.cjs` writes the short code to a private ignored file for the maintainer. / 分享给用户的是从长服务端签名密钥确定性派生的 8 位短邀请码，不区分大小写；用户不再复制长 Token，维护者可用 `tools/write_invite_code.cjs` 写入本机私有忽略文件。

- The hosted app is protected by one bilingual invitation gate. A valid 8-character invitation is exchanged through `/api/session` for a signed 12-hour, tab-scoped credential; neither the short invitation nor long signing token can call `/api/reading`. / 托管网页使用统一双语邀请码入口；`/api/session` 将有效的 8 位短邀请码换成签名的 12 小时标签页会话，短邀请码和长签名 Token 都不能直接调用解牌接口。
- Individual readings have no connection-code or API-key UI. The current question is shown as the reading focus and is sent with A/B labels, spread ID, actual cards, positions and reversals after the user explicitly requests a complete reading. / 单次解牌不再出现连接码或 API Key；页面显示本次问题，用户点生成后自动随选项、牌阵、实际牌位、牌与正逆位发送。
- The provider key and long signing token remain server-only. The short invitation exists only in the entrance request; the temporary session lives in `sessionStorage`, is excluded from all three existing product stores and exports, and is cleared on authorization failure. / 供应商密钥与长签名 Token 不进前端；短邀请码只存在于入口验证请求，临时会话只在 `sessionStorage`，不进入既有三个存储键或备份，鉴权失败立即清除。
- Validation on 2026-09-15: full local `npm test` passed, including 113 offline assets, Chromium/WebKit, the v1.0.0 upgrade and the bilingual invitation flow. A review then received focused passing AI/server and cloud checks for missing-secret file preservation, case-insensitive invitation leak rejection and raw-short-code authentication rejection. Independent code review found no remaining release blockers. PR #10 and the merged main commit passed full CI; production evidence follows below. No physical iPhone test is claimed. / 2026-09-15 本机完整 `npm test` 通过，含 113 项离线资源、Chromium/WebKit、v1.0.0 升级及双语邀请码流程；审查修复后的 AI 服务与云函数专项检查通过，覆盖缺失密钥不覆盖私有文件、大小写邀请码防泄漏及短码直调被拒绝。独立复核无剩余发布阻断。PR #10 与合并后的 main 均通过全量 CI；线上证据如下。未宣称 iPhone 实机验收。

### Published 1.5.1 / 发布验证

- [PR #10](https://github.com/georgelu-creator/tarot-pocket/pull/10) merged as `3f57852`; [main checks and Pages deployment](https://github.com/georgelu-creator/tarot-pocket/actions/runs/34943132609) passed. [Release v1.5.1](https://github.com/georgelu-creator/tarot-pocket/releases/tag/v1.5.1) contains the standalone HTML and SHA256SUMS; a fresh download matched its checksum. / PR #10 已合并为 `3f57852`，main 全量检查与 Pages 部署通过；Release 已发布独立 HTML 和校验文件，重新下载后哈希一致。
- Public build `1.5.1-ee9ea82b7293763e` passed a 390px desktop WebKit check: lowercase short invitation accepted, eight-character entrance, same-tab reload without another invitation, and no horizontal overflow. / 公网构建通过 390px 桌面 WebKit 验证：小写短邀请码可进入、入口限八位、同标签刷新免重输、无横向溢出。
- Live EdgeOne checks rejected wrong invitations and the old long token at `/api/session`; neither raw short code nor long token could authorize `/api/reading` (401), while a signed session reached payload validation. A public UI request to DeepSeek returned a displayed 1,677-character reading addressing an invented photography-learning question and both choices. No real personal reading, credential or session was published. / 线上接口拒绝错误邀请码及长 Token；短码和长 Token 直调解牌均为 401，签名会话通过鉴权。公网 UI 的真实 DeepSeek 请求返回约 1,677 字，回应虚构的摄影学习问题与两个选项；未发布私人解读、凭据或会话。
- Next acceptance remains physical iPhone Safari and extended offline use; desktop WebKit and CI do not establish those outcomes. / 下一步仍是 iPhone Safari 实机及长期离线验收，桌面 WebKit 和 CI 不代替实机证据。

### Previous verification: 1.5.0 / 前版验证

- Automated checks cover wrong and valid invitations, signed-session expiry/tampering, refusal of the raw invitation at the reading endpoint, exact question payloads, reload, cancellation, offline saved answers and bilingual mobile UI. PR #8 passed the full CI and deployed commit `568a383` on 2026-09-15. The public 390px WebKit flow exchanged the invitation, survived reload in the same tab, and a synthetic DeepSeek request returned 1,330 Chinese characters addressing both choices; raw-invitation reading returned 401. Physical-iPhone acceptance remains separate and unverified. / 自动检查覆盖错误与正确邀请码、会话过期及篡改、解牌接口拒绝原邀请码、完整问题载荷、刷新、取消、离线回看和双语手机 UI。PR #8 全量 CI 通过并于 2026-09-15 发布提交 `568a383`；公网 390px WebKit 已验证邀请码换会话、同标签刷新免重输，合成问题的 DeepSeek 解读返回 1,330 字并回应两个选项，原始邀请码直调为 401。iPhone 实机仍须另行验收。

## Previous delivery: 1.4.0 / 前版交付

- Home learning now starts a random unstarted card; Resume and Choose a card are separate. Paused sessions stay recoverable. / 首页随机学习还没开始的牌；继续、自选分开，暂停课程仍可恢复。
- `guided-major.js` and `guided-minor.js` contain 78 authored observation/reasoning/reversal/recall guides with matching English files. `guided-learning.js` / `.css` provide the phone UI; `journey.js` creates `playVersion: 4` sessions. / 78 张独立引导与英文已齐，新会话采用 v4。
- New path: observe, reason, explain the framework, distinguish a near card, change the position within one question, use background for reversals, then reconstruct with cues hidden. Open understanding, comparison, position application and recall are explicitly self-assessed; objective causal/reversal choices explain each option. / 七步围绕理解；开放题明确自评，有判据的题才判对错并解释。
- Review found and fixed untracked answer references, a cue leaking into independent recall, leading question prompts and ambiguous neighboring-card advice marked wrong. Assistance is recorded; different valid position readings are not forced into a false exclusive answer. / 复查修复提示绕过、回忆泄漏、题干暗示及错误排除合理建议的问题。
- Compact guides retain sourced definitions and show all names for up to five positions. The AI connection form explains the separate service code and supports in-place correction; token persistence and backend settings are unchanged. / 紧凑牌阵保留定义，五张内名字直接可见；连接码有解释和更正入口，仍只存内存，后端不变。
- Existing three storage keys and JSON backup format remain. Optional `guided` state and bounded `reflections` live inside the existing journey. Old v1–v3 sessions retain their flow and offer an explicit new-course switch. / 保留原键和备份，新增分步状态与短记忆句；旧课可继续或明确切换。
- Tests: `check_guided_v14.cjs` covers all 78 cards, 156 authored questions, 468 position contexts, exact reload, honest assistance/self-assessment and random exploration. `check_reading_connect_v14.cjs` checks 7 guides at 320/390px and mocked AI connection/auth/save/cancel paths. Older course assertions remain under explicit legacy fixtures. / 专项检查覆盖内容、恢复、自评、随机、紧凑 UI 与模拟联网；旧断言继续验证旧存档。
- Full local `npm test` passed on 2026-09-14 (111 offline assets), including both browser engines and the actual v1.0.0 upgrade. A final display-only label now says Consolidating through review instead of claiming application ability from self-report; focused content/flow checks cover that change. Full checked-commit CI and public deployment are recorded by the matching v1.4 PR and Actions. / 本机全量通过，含 111 项离线资源、双引擎与真实旧版升级；最终状态文字改为“持续巩固”，避免以自评宣称能运用，另做针对检查。最终提交 CI 和上线以本版 PR 与 Actions 为准。
- Two configured secrets were compared in memory against 427 public source/build files; no matches. / 两项私有凭证仅在内存对照 427 个公开源码与构建文件，未发现泄漏。
- Real iPhone acceptance, independent tarot/translation review and delayed retention remain unverified. The offline course is authored guidance, not a live AI tutor; no real provider call was made for this frontend change. / 实机、独立专业审校与延迟记忆仍待验证；离线课不是实时 AI 导师，本轮未调用付费模型。
- Next useful acceptance: update without clearing records, use random new learning and explicit resume, finish a card, return the next day without hints, and check the compact spread guide on the actual phone. / 下一步：保留记录更新，实机随机新学与续学，完成后隔天无提示回忆，并查看紧凑牌阵。
- Design and rationale: [EXPERIENCE_V1_4.md](EXPERIENCE_V1_4.md). / 设计与依据见完整体验说明。

## Previous delivery: 1.3.0 / 前版交付

- UI-focused release: held shuffle/cut animation, six large candidates per page, tap/confirm placement and large sequential reveals with unlimited viewing time. / 本轮聚焦 UI：洗切等待、六张大牌背、候选确认及逐张大图观看。
- New lesson `playVersion: 3` adds image-first observation, evidence-to-meaning links and editable close-card matching. Existing v1/v2 sessions retain their original steps; first-attempt memory scores remain unchanged by a guided retry. / 新玩法兼容旧课程；引导后重练不改写首次成绩。
- All 78 original bilingual guide paragraphs live in `card-notes.js` / `locales/en-card-notes.json`; `dossier.css` and the card sheet in `app.js` provide chapter navigation, context matrices and visual comparisons without replacing the sheet on every tap. / 78 张双语解说及图文资料页，切换时不重建整页。
- `reading.js` keeps the existing three application storage keys and adds optional candidate/page/reveal fields inside the existing reading record. Normal motion, skip and reduced motion preserve the already randomized result. / 沿用既有存储键，新增可选候选、页码、翻牌字段，动效路径不改变牌序。
- The backend prompt, AI service settings, spread catalog and memory scheduling rules are unchanged. Question-grounded interpretation-quality refinement is deferred to the next independent task after this UI delivery. / 本轮不修改模型提示、AI 配置、牌阵目录或记忆调度；针对问题的解读质量优化留待后续。
- Design and source references: [EXPERIENCE_V1_3.md](EXPERIENCE_V1_3.md). Real isolated screenshots and the normal-motion recording are under `docs/images/*v13*`; reproduce with `node tools/capture_ritual_v13.cjs`. / 设计依据、真实截图及录屏可在仓库继续复现。
- Validation: full local `npm test` PASS on 2026-09-14 for `1.3.0-8d1beedff364d94d` (107 offline assets). It includes 14,040 legacy configurations, 702 new contextual configurations, all 78 expanded bilingual guides, normal/reduced ritual and save/resume checks, desktop WebKit 320/390px actual face visibility, Chromium/WebKit offline checks and upgrade from the actual v1.0.0 build. / 最终完整本机检查通过；含旧题、新情境、78 张图文资料、动效与续用、WebKit 正面可见性、双浏览器离线及真实旧版升级。
- A WebKit visual check caught a temporary card back covering the revealed face despite successful image decode. The fix removes the temporary 3D layer at the end of the turn; `check_reveal_webkit.cjs` now checks decoded faces, hit visibility, reduced motion and reload recovery. Real 320/390px screenshots were inspected. / 目视抓到 WebKit 翻牌遮挡，已修复并加入正面可见性、减少动态及重载回归；320/390px 实图已核对。
- Two configured credentials were checked in memory against public source and built files; zero matches were found. Credentials and private questions remain excluded from the repository. / 内存读取配置完成公开文件扫描，未发现实际密钥或访问码；私人内容不入库。
- Publication: this handoff is prepared before the single UI publication. The matching v1.3 pull request and Actions checks record the checked commit and Pages deployment; a runtime build ID identifies the installed copy. / 接力文件在统一发布前准备，具体提交、检查与 Pages 上线以 v1.3 PR 和 Actions 回执为准。
- Next physical-phone check: update while retaining records; pause in the middle of a draw, reopen, pick another candidate, finish all reveals, and browse a card without scroll jumps. Then test offline reopening after downloading the new complete pack. Desktop WebKit is not a physical iPhone test. / 下一步实机：保留记录更新、中断续抽、更换候选、完整翻牌、单牌查阅不跳页；下载完整包后再测断网重开。

## Previous delivery: 1.2.0 / 前一版交付

- Seven sourced spread structures plus daily tarot; nineteen earlier templates remain solely for saved-record compatibility. `decision-five` uses 1→2→4 and 1→3→5. See [sources](SPREAD_SOURCES.md). / 七种有出处结构及日签；十九个旧定义仅兼容历史记录。
- Compact guides; whole-spread interpretation precedes optional card details, which can be deselected. Offline references are collapsed. / 压紧介绍；整组解读优先，单牌可取消选中，离线参考默认收起。
- Optional DeepSeek/OpenAI backend, explicit requests, cancellation and honest error states. Answers are saved inside existing reading records; access codes remain in memory and provider keys remain server-side. / 可选服务端 AI；主动请求、取消、错误状态与回答保存；访问码仅内存，密钥仅服务端。
- A real DeepSeek official call returned a 1,407-character coherent reading for a generic study-choice fixture on 2026-09-14. This is a live smoke check, not expert-quality certification. No private reading was sent or committed. / 通用学习案例真实调用成功，不代表专家质量验收。
- Final connected-version npm test PASS on 2026-09-14, revision `1.2.0-29c832a21f5bcac2`, 105 offline assets. Coverage includes all 78 courses, bilingual UI, sourced positions, all 19 legacy reading records, AI request/auth/error/cancellation behavior, safe answer formatting, Chromium/WebKit offline checks and the actual v1.0.0 upgrade. A scan of 391 source/distribution files found zero matches for the real provider key or access code. Physical iPhone acceptance remains unverified. / 接通服务的最终版本完整检查通过；391 个源码及发行文件未包含真实密钥或访问码，仍非 iPhone 实机验收。
- The AI service is deployed to Tencent EdgeOne Makers in the overseas region, using project `tarot-pocket-ai`. The verified endpoint is `https://tarot-pocket-ai-x1xpktdj.edgeone.dev/api/reading`: HTTPS health 200, preflight 204 with exact frontend origin, missing access code 401, and a synthetic five-card request with reversals returned DeepSeek `deepseek-flash` text (1,081 characters) on 2026-09-14. Preview auto-deployment is disabled. Public-page publication is recorded separately below. / 境外云服务真实调用通过；精确来源与鉴权已核验，预览自动部署关闭，网页发布另行记录。
- Cloud integration is documented in [EDGEONE.md](EDGEONE.md). Actual CLI 1.6.28 bundling was tested, including explicit `onRequest` discovery, the platform's parsed-body wrapper and warm-instance limits. Node HTTP cancellation propagates; the platform wrapper removes browser abort signals, so cloud work can continue until completion/timeout after the UI stops waiting. / 已验证实际打包器差异；云端取消限制如实记录。
- Git/production receipt: [PR #5](https://github.com/georgelu-creator/tarot-pocket/pull/5) records the final checked head and public-browser verification; its checks and [Actions](https://github.com/georgelu-creator/tarot-pocket/actions) are the live publication status. The runtime revision above identifies this build independently of documentation-only commits. / 最终提交、上线浏览器核验与发布状态通过 PR 和 Actions 追踪；运行版本号不受纯文档提交影响。
- The optional custom API hostname is not active: Tencent accepted ownership verification but returned an abnormal/empty CNAME target. The application therefore uses the verified provider hostname above. Existing DNS records were preserved. Do not switch `ai-config.js` until any replacement hostname passes HTTPS, auth, CORS and a live request. / 自定义 API 域名的腾讯云 CNAME 返回异常，应用使用已验证的托管地址；原 DNS 记录保留，更换地址前必须重新核验。
- Next useful acceptance: open the published update link on the physical phone, enter the separate service access code from private `server/.env`, draw and request a reading, then verify saved answers after reopening offline. Never copy the provider key into the app or commit either credential. / 下一步：手机实测更新、独立访问码、整组解读与断网重开；密钥及访问码不提交 Git。

[English README](../README.md) · [中文首页](../README.zh-CN.md) · [Development / 开发](DEVELOPMENT.md)

## Current project card · 当前项目接力卡

| Field / 字段 | Baseline / 当前基线 |
| --- | --- |
| Project / 项目 | Tarot Pocket · 塔罗随身学 |
| Canonical repository / 正式仓库 | [georgelu-creator/tarot-pocket](https://github.com/georgelu-creator/tarot-pocket) |
| Release target / 发布版本 | v1.5.3 invitation connectivity / 邀请验证连接修复 |
| Goal / 目标 | Help learners remember cards and understand spreads through image-based, low-typing practice / 用牌图与少输入交互，帮助记牌并理解牌阵 |
| Product stage / 阶段 | Installable mobile website; native app not included / 可安装手机网页，未包含原生 App |
| Source baseline / 源码能力 | 78 variable seven-stage courses, 56 further steps, 7 sourced spreads + daily tarot; optional server-side AI / 78 套七步变式课、56 步进阶、7 种有出处牌阵与日签；可选服务端 AI |
| Deep-course coverage / 深课覆盖 | 78 authored memory anchors, explanations, contrasts and 234 close distractors / 78 组专属助记、依据、对比及 234 个接近干扰项 |
| Persistence / 保存 | Local browser state plus explicit JSON backups; no account or cloud sync / 本地浏览器记录与手动 JSON 备份，无账号或云同步 |
| Review scheduling / 复习 | SM-2 per skill with same-day guard; old quick practice retains legacy rule / 新流程按能力点 SM-2 调度并限制同日晋级，旧快练规则保留 |
| Device acceptance / 设备验收 | iPhone Safari and long-term phone offline use remain unverified / iPhone Safari 与手机长期离线仍待实机验证 |

The source baseline describes implemented features, not proof of a successful deployment. Use the repository's [Actions](https://github.com/georgelu-creator/tarot-pocket/actions), [Releases](https://github.com/georgelu-creator/tarot-pocket/releases), and actual [demo](https://georgelu-creator.github.io/tarot-pocket/) to check the state you receive. A pending job or an uploaded file is not a completed browser acceptance test.

源码能力不等于部署已成功。接手时分别查看 Actions、Releases 和实际演示；排队中的任务或已经上传的文件，不能代替浏览器验收。

### v1.1.0 checkpoint · 自主性与仪式感接力

- Product decisions and primary learning references: [EXPERIENCE_V1_1.md](EXPERIENCE_V1_1.md). / 本轮产品构思与一手学习参考见体验方案。
- New / Continue / Review use different queues. Unseen-only random recommendations replace hardcoded p04/m16 priority. All 78 cards remain directly selectable. / 新学、继续、复习分开；移除固定首牌，78 张可自选。
- Visual game variants, four-suit number and court families, and visible three-position applications; old sessions retain original semantics. / 视觉变式、数字与宫廷四花色对照、可见三位应用；旧课存档题意保留。
- Card sheets retain DOM, open sections, scroll and current favorite state through orientation/position changes, zoom and comparisons. Search and filters retain focus. / 资料不重建，放大与对比保留位置并更新收藏；搜索筛选保留焦点。
- 23 scenario spreads plus a local-date daily card, stored under the existing reading key. Every shuffle/cut/pick/reveal stage exits and resumes without rerolling. Distinct rapid taps are accepted; duplicate outcomes are blocked by state. / 23 场景阵加本地日期日签，仍用旧键；洗切抽翻可退可续，快速操作不丢，重复结果由状态排除。
- Dedicated update.html bypasses the old root-navigation cache. It verifies the full release before explicit activation, without clearing records or refreshing other active tabs. / 独立更新页绕过旧首页缓存，完整校验后明确切换，不清记录或刷新其他在用页面。
- CI checks out full history because the upgrade test builds the actual v1.0.0 tag. New browser checks are included in npm test. / 升级回归构建真实旧标签，因此 CI 取完整历史；新增浏览器检查纳入完整测试。
- Local validation on 2026-09-14: full npm test PASS for revision 1.1.0-32020928a8dff743 (103 offline assets). It covers 14,040 learning configurations, both languages, 23 scenario reading flows plus daily tarot, actual animation transforms, reference DOM/scroll/focus, backup compatibility, Chromium/WebKit offline behavior and a real v1.0.0 upgrade preserving unfinished records. / 本地全量通过：14,040 学习配置、双语、23 场景与日签、实际动画、资料原位、备份、双引擎离线及真实旧版升级。
- Visually inspected isolated mobile home, picture-choice lesson, scene gallery, shuffle, cut and fan screens. The fan appears within the mobile viewport with compact placement slots. / 已目视检查隔离手机首页、识图题、场景列表、洗牌、切牌与扇形选牌；选牌时使用紧凑位置预览。
- Publication: the matching PR, CI and deployment are tracked in GitHub Actions and Releases; public runtime verification follows deployment. / 发布状态以对应 PR、Actions 和 Releases 为准；部署后核对公网实际版本。
- Next useful work: physical iPhone update and next-day return, motion on the actual device, independent tarot/translation review and learning transfer. / 下一步实证：iPhone 更新、隔日续学、实际设备动效、独立审校与迁移效果。

### v1.0.0 checkpoint · 连续学习交接

- Scope and design: [PRODUCT_PLAN.md](PRODUCT_PLAN.md) contains the bilingual product contract and primary industry references. / 双语完整方案与一手行业参考见产品方案。
- `curriculum-content.js` supplies all 78 card-specific memory anchors, visual explanations, comparisons and 234 distractors. `journey.js` runs seven-stage first lessons and shorter adaptive reviews. / 所有牌具有独立助记与对比，初学七步，回访按薄弱能力安排。
- Main key `tarot-pocket-demo-v1` now has optional `journey` with card skills, active and paused sessions. All three old keys and backup identifiers remain. Legacy backups without journey preserve existing new learning. / 三个旧键及备份标识不变，旧备份缺字段时保留新进度。
- Self-report, objective exercise performance and delayed recall remain distinct. Same-day retry cannot advance intervals or erase a lapse. / 自评、客观题与延迟回忆分开；即时重做不能晋级或消除失败记录。
- Real drawing accepts an optional question and optional wording domain, uses all 78 cards, and generates role-aware symbolic references from actual drawn cards. Typed questions remain local and are not semantically analyzed. / 真实抽牌问题可选，按实际牌与牌位解读；不做自由文本语义解析。
- Offline preparation is explicit. Modular web build caches the full verified release and adds home-screen installation; standalone is retained. Updates never force a reload of active learning. / 明确下载完整离线内容，可添加主屏幕；保留单文件，更新不强制打断学习。
- Local verification on 2026-09-11: full `npm test` passed, including all 78 curricula, 3,510 question configurations, continuous learning and backup flows, bilingual UI, eight readings, responsive design and offline checks in Chromium and WebKit. WebKit tests disconnect every request to the app origin because Playwright offline emulation fails in an independently reproduced minimal control app. This is not physical iPhone acceptance. / 2026-09-11 本地完整检查通过：78 套课程、3,510 种题目配置、连续学习与备份、双语、八阵、布局和双浏览器离线。WebKit 用断开全部本站请求验证，因其离线模拟在最小对照中同样失败；仍不等于 iPhone 实机。
- Next useful evidence: physical phone start/close/reopen and backup round trip; independent course/translation review; next-day learning transfer. No account, cloud service or App Store release is implied. / 下一步是手机实机闭环、课程审校与隔天迁移效果，不默认开发账号、云服务或上架。

### v0.5.0 mobile-flow checkpoint · 移动流程接力检查点

- The home screen now has two primary decisions: Learn and Draw. Records are in the
  top bar, and the bottom navigation contains Home, Learn, and Draw. / 首页只保留学牌
  与抽牌两个决定；记录放在顶栏，底部导航收为首页、学牌、抽牌。
- The library is the learning home: it shows learned/due counts, New/Learned filters,
  richer card summaries, a deliberate learned marker, and element/number references.
  Existing advanced units remain in an optional collapsed section. / 牌库成为学习主页，
  展示已学与待复习、未学/已学筛选、丰富卡片简介、主动学过标记及元素/数字知识；原能力
  单元收在可选折叠区。
- Drawing starts with eight visual spread thumbnails and scope. Selecting a spread
  opens its limits, positions and reading order; only then does the user write a real
  question, choose a wording context and shuffle. / 抽牌先看 8 个牌阵缩略图与能力范围，
  进入说明后才填写真实问题、选择措辞语境并洗牌。
- A completed reading now uses five stages: task, position readings, card relationships,
  throughline, and reality checks. Teaching prompts are not shown inside the professional
  report. Card-specific practice ends with a direct Learn the next card action. / 完整
  解牌采用任务、逐位、牌间关系、主线、现实核对五步，专业报告不混教学；单牌练完可直接
  进入下一张。
- Storage keys, stable IDs, content, historical card faces and the build pipeline remain
  compatible. The existing main state accepts an optional learned-card list, and reading
  drafts/history accept an optional local question string; older backups remain valid.
  / 存储键、稳定 ID、内容、历史牌面与构建流程保持兼容；主记录新增可选学过列表，抽牌草稿
  与历史新增可选问题文本，旧备份仍可导入。
- See [the bilingual UX feedback log](UX_FEEDBACK.md) for the six reported issues and
  their UI response. Full local `npm test` covers 78 images, 56 guided steps, 24 quick
  questions, eight live spreads, bilingual rendering, offline Chromium, backup round trips,
  and 320/375/390/430/1280 widths. Physical iPhone Safari remains unverified. / 六条问题与
  对应改动见双语体验记录；本地完整检查覆盖内容、抽牌、双语、离线、备份与多宽度，仍不
  等于 iPhone Safari 实机验收。

### v0.4.0 design checkpoint · 设计接力检查点

- Completed on `design/moonlit-system`: adapted the supplied Moonlit visual system,
  shared design tokens, an engineered celestial card back, focused drawing with an
  exit and skip action, reduced-motion/opaque-material fallbacks, and refreshed gallery.
  / 已完成静光视觉适配、公共样式令牌、几何天体牌背、带退出和跳过操作的专注抽牌、
  减少动态与实体材质回退，以及新版展示图。
- Reuse [the bilingual design contract](design/README.md). The four original supplied
  files are archived with matching hashes; generated concept PNGs are not production
  screenshots or historical RWS faces. / 后续复用双语设计规范；四份原始文件按哈希原样
  归档，生成式概念图与真实界面截图、历史 RWS 正面分别标明。
- Preserved: all 78 historical faces and their hashes, existing lessons and spreads,
  Chinese/English behavior, three storage keys and JSON backup compatibility.
  / 保留 78 张历史牌面及哈希、既有课程和牌阵、中英文行为、三个存储键与 JSON 备份兼容。
- Local validation on 2026-09-11: full `npm test` passed asset, locale, card-back,
  practice, lesson, reading, backup, layout, offline and design checks. Added checks
  cover the visible home action, stacked shuffle cards, skip without reroll, rapid
  reveal, language/resume stability, reduced motion, large text and opaque contrast
  fallback. / 本地完整检查通过，新增检查覆盖首页主按钮、洗牌叠放、跳过不重抽、快速翻牌、
  切语言与续接、减少动态、大字及实体高对比回退。
- Visual inspection used isolated desktop Chromium data: English home, lesson,
  reading and gallery, plus the card back at small widths. Automated layout checks
  include Chinese/English at 320, 390, 430 and 1280 px; this is not an iPhone test.
  / 视觉检查使用隔离桌面 Chromium 数据，观察英文首页、课程、解读、展示图及小尺寸牌背；
  自动布局检查包含中英 320、390、430 与 1280 px，不等于 iPhone 实测。
- Delivery evidence: [v0.4.0 release](https://github.com/georgelu-creator/tarot-pocket/releases/tag/v0.4.0),
  [CI/Pages workflow](https://github.com/georgelu-creator/tarot-pocket/actions/workflows/ci.yml)
  and [public demo](https://georgelu-creator.github.io/tarot-pocket/?lang=zh).
  Check those actual states separately from this source checkpoint. / 发行附件、CI/Pages
  与实际页面各自提供发布证据，本源码检查点不能代替其真实状态。
- Next action: try a full lesson and a three-card draw on the actual phone, including
  language switching, pause/resume and reduced motion; collect concrete friction
  before expanding courses or choosing a native platform. / 下一步在实际手机上体验完整课程
  和三牌抽取，包含切语言、暂停恢复与减少动态，收集具体卡点，再决定课程或平台扩展。

## Start at home · 回家后的第一步

On a new computer:

新电脑首次使用：

```sh
git clone https://github.com/georgelu-creator/tarot-pocket.git
cd tarot-pocket
git remote -v
git status --short --branch
git log -1 --oneline
```

Read `AGENTS.md`, this file, and [DEVELOPMENT.md](DEVELOPMENT.md). Follow the setup there, build the demo, and run the checks before editing. Confirm the remote is the repository above; a familiar folder name alone does not establish identity.

先读 `AGENTS.md`、本文件与开发指南，再准备环境、构建、检查。确认 remote 确实指向上面的仓库；文件夹名字相同不能证明仓库相同。

For an existing checkout, inspect first:

已有克隆先检查：

```sh
git status --short --branch
git remote -v
git branch --show-current
```

Only with a clean working tree, switch to the default branch and update without rewriting history:

工作区干净时，切回默认分支，再按快进方式更新：

```sh
git switch main
git pull --ff-only
git switch -c work/next-learning-improvement
```

The branch name is an example; choose one matching the actual task. If there are local edits, preserve them on their current branch before updating. If fast-forward fails, inspect the divergence. Do not reset, clean, force-push, or overwrite somebody else's work to make the checkout look current.

分支名是示例，请按实际工作命名。若有本地改动，先保留在当前分支；快进失败时检查分叉原因，不要用 reset、clean、强推或覆盖他人改动来强行同步。

## Move learning progress separately · 学习进度单独迁移

1. On the original browser, open **My progress → Export** and save the JSON privately. / 在原浏览器打开 **我的 → 导出**，私下保存 JSON。
2. Transfer it through your own trusted file channel, outside this public repository. / 通过自己的可信文件渠道传到新电脑，不要放进公开仓库。
3. Open Tarot Pocket in the destination browser. If it already has records, export those first. / 在目标浏览器打开项目；若已有记录，先导出目标端备份。
4. Import the original JSON, review the replacement summary, and confirm. / 导入原 JSON，查看替换摘要后确认。
5. Check the lesson step, saved cards, and current reading table. Keep both backups until satisfied. / 检查学习步骤、收藏和当前牌桌，确认无误前保留两份备份。

Git carries source code and project notes. It does not carry browser local storage. Localhost, the public demo, and a downloaded HTML can have separate records even on the same computer.

Git 同步源码与项目说明，不同步浏览器存储。同一台电脑上的 localhost、公开演示和离线 HTML，也可能各自保存独立记录。

Keep these storage keys and existing backup contracts compatible:

- `tarot-pocket-demo-v1`
- `tarot-learning-units-v2`
- `tarot-reading-v3`
- Backup envelope / 备份标记：`app: "tarot-pocket-demo"`, `version: 1`

Do not rename keys as a branding cleanup. Add and test a migration when storage behavior truly needs to change.

不要为了品牌改名顺手更换存储 key；确需修改存储结构时，单独实现并验证迁移。

## What to work on next · 下一步从哪里开始

**First, validate the complete phone loop.** Learn an unfamiliar card, pause and resume, finish and continue to the next card, return on a later day, prepare offline content, and draw a spread. Record concrete friction.

**先验证完整手机闭环。** 学一张陌生牌、中断续学、完成后学下一张、隔天回访、准备离线内容并完成一次牌阵，记录具体卡点。

Current open work:

当前明确待办：

- Independent bilingual editing and tarot-teacher review, especially close distractors and interpretation boundaries. / 独立双语编辑与塔罗教师审核，重点看接近选项与解读边界。
- iPhone Safari acceptance: opening the chosen distribution, airplane mode, unfamiliar images, export/import, closing and reopening, and device restart. / iPhone Safari 实机检查：打开选定发行形式、飞行模式、陌生牌图、备份恢复、退出重开与设备重启。
- Evidence-led refinement of the 78 courses, court-card comparisons, multi-card teaching and return variants. / 根据真实卡点改善现有 78 套课程、宫廷辨析、多牌教学与回访变式。
- Delayed recall and long-absence trials of implemented SM-2 scheduling; real-device verification of implemented offline preparation and update recovery. / 验证已实现的 SM-2 在隔天与中断回归中的表现，并实机核验已实现的离线准备和更新恢复。

Keep native app and App Store decisions after the learning experience is accepted. The [roadmap](ROADMAP.md) records candidates rather than a promised delivery calendar.

学习体验确认之后，再做原生 App 与 App Store 决策。[路线图](ROADMAP.md)记录候选方向，不承诺上线日期。

## Leave the next person a usable handoff · 每次结束怎样交接

Update this file in the project branch when the working state materially changes. Record only project facts safe for a public repository. A short handoff should contain:

项目状态发生实质变化时，在当前项目分支更新本文件。只记录适合公开的项目事实，每次简短交接包含：

```text
Task / 本轮目标:
Branch / 工作分支:
Completed / 已完成:
Validation / 验证命令与实际结果:
Open issues / 未完成与已知问题:
Next action / 接手后的第一个动作:
Delivery / 本地、CI、Release、Pages、实机分别到哪一步:
```

Use the relevant commit, PR, or release link as evidence when it exists. Do not invent a successful check, publish a local absolute path, or place a personal reading in the handoff. If a job is still running, say so.

已有提交、PR 或 Release 时使用真实链接作证据。不要虚构检查通过、公开个人绝对路径或写入私人占卜内容；任务仍在运行就明确写未完成。

This project card enables code-work continuity for a human or assistant. Cloning it does not connect a personal assistant's private memory or grant access to other repositories.

这张接力卡支持人或助理恢复项目开发。克隆本仓库不代表接入私人助理记忆，也不授予其他仓库的访问权限。
