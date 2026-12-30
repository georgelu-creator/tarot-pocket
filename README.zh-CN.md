# 秘境梦屿 · Tarot Pocket

[English](README.md) · **[打开网页版](https://tarot.georgelu.cn/)** · [开始学牌](https://tarot.georgelu.cn/#study/campus) · [查牌库](https://tarot.georgelu.cn/#lib) · [版本记录](CHANGELOG.md)

从一张牌图开始，学会用画面里的细节解释牌义，再把它放进新的生活情境。中文课程覆盖 78 张韦特塔罗牌。离线资源安装完成后，学牌、查牌和[抽牌解读](https://tarot.georgelu.cn/#draw)都可以断网使用。

<img src="docs/images/web-0c578675b0d713-progress.png" width="260" alt="今天的学习，圣杯五与课程复习进度"> <img src="docs/images/web-0c578675b0d713-eight.png" width="260" alt="星币八看图练习，已选中地上单放的星币">

*左图是课程进度，右图是星币八看图练习。截图来自构建 `0c578675b0d713`，WebKit 移动端模拟，使用示例数据。*

## 先试一张星币八

工匠手里的工具正对着哪一枚星币？哪些已经挂成一列？试着把画面放到练琴这件事上。假如你反复练同样的四小节，除了数练了几遍，还能听出哪些变化？从画面里找依据，再讨论练习和反馈的关系。牌义是象征性的解释，不能据此断定未来。

- **按 17 个主题学单牌。** 可以从第一张开始，也可以先做入学诊断。先观察图像，再联系关键词和牌组结构，分别练习正位与逆位。随时可以去独立牌库查完整释义。
- **分清初识、会认、会记、会用和稳固。** 日常练习可以点选，答错后能查看漏掉的线索，按到期提醒再练。翻面、看提示和做熟悉的例子归入练习。“会记”要求正逆位各自在不同题目上独立回忆，至少间隔一天。“会用”还要能在新情境里找对图像依据。
- **分段自测。** 完成主题可做小考，累计初识 13、41、57、78 张有阶段考。初识全部牌后，正位和逆位各有一份闭卷，每份分三场，每场 26 张。答卷可暂停，跳过回忆会保留为未测。补考、第 7 天和第 30 天的复测单独记录。

## 出门前准备离线，换设备前做备份

1. 联网打开[首页](https://tarot.georgelu.cn/)，在底部「离线与来源」确认出现「离线资源已安装 · 78 张牌」。首次下载在慢网下可能需要较长时间。若未装全，联网点「修复离线资源」，出发前用同一浏览器断网重开一次。
2. 换浏览器或清理网站数据前，打开[我的记录](https://tarot.georgelu.cn/#records) →「备份与恢复」。记录保存在当前浏览器里，不会自动跨设备同步。
3. **普通记录和新课程分成两份文件。**「导出备份」保存普通牌局、解读、收藏和旧课程进度，恢复时会替换对应记录。「导出新课程」单独保存新课程进度、复习和答卷。两类都用过就各导出一份，文件含个人内容，请妥善保管。
4. 恢复新课程前，关闭其他课程页，在同一网站、尚无新课程记录的浏览器中点「恢复新课程」。已有进度时系统会拒绝覆盖。当天日运留在原设备。

## 版本与源码 · 2026-12-30

| 入口 | 对应源码 | 用途 |
| --- | --- | --- |
| [正式网页](https://tarot.georgelu.cn/) | [`release/moonroom-cb2c243f38a812`](https://github.com/georgelu-creator/tarot-pocket/tree/release/moonroom-cb2c243f38a812) · [`f5db988`](https://github.com/georgelu-creator/tarot-pocket/commit/f5db98859b58ddefcd9b3125d6ad92038db8f358) | 现网构建 `cb2c243f38a812` |
| 独立 H5 | [`release/h5-navigation-20261230`](https://github.com/georgelu-creator/tarot-pocket/tree/release/h5-navigation-20261230) · [`0475424`](https://github.com/georgelu-creator/tarot-pocket/commit/0475424965d9ed3e52e4e36aab853db166a7af3a) | 移动网页端的触控牌扇和牌阵目录导航，此次提供源码 |
| `main` | [开发说明](docs/DEVELOPMENT.md) | 保留 2.3.5 代码及 GitHub Pages 兼容入口，旧网址会跳转到正式网页 |

两个发布分支各自保留发布时的快照，复建请使用下方对应命令。也可以查看[主课加载优化](https://github.com/georgelu-creator/tarot-pocket/commit/a95417fa508893808570490accc5634ab3a9097b)及上版[网页](https://github.com/georgelu-creator/tarot-pocket/commit/dfe67896a281d5cc716868719bbb5be2999f0947)和 [H5 源码](https://github.com/georgelu-creator/tarot-pocket/commit/6116173c6f9886b9d01145691dd1ff5b0de5a865)。本次没有发布微信小程序新版本。

### 在本地运行正式网页

用 Node.js 24 构建，用 Python 3 预览。网页构建只使用 Node.js 内置模块。

```sh
git clone --single-branch --branch release/moonroom-cb2c243f38a812 https://github.com/georgelu-creator/tarot-pocket.git tarot-web
cd tarot-web
node apps/moonroom/build.cjs
python3 -m http.server 8080 --bind 127.0.0.1 --directory apps/moonroom/dist
```

打开[本地预览](http://127.0.0.1:8080/)，可在 `apps/moonroom/dist/sw.js` 核对构建号 `cb2c243f38a812`。本地预览和正式域名的存储相互独立。

### 构建独立 H5

另开一个目录，准备 Node.js 24、npm 和可通过 `python3` 调用的 Python 3。

```sh
git clone --single-branch --branch release/h5-navigation-20261230 https://github.com/georgelu-creator/tarot-pocket.git tarot-h5
cd tarot-h5
npm ci --prefix apps/miniapp
npm run build:h5 --prefix apps/miniapp
```

构建产物位于 `apps/miniapp/dist/build/h5/`。

## 牌图、许可与参与

牌图使用 Pamela Colman Smith 绘制的 1910 年 Pam-A 历史扫描版。详见[逐张来源](assets/SOURCES.md)与[牌图许可](ARTWORK_LICENSE.md)。[代码采用 MIT 许可](LICENSE)，[原创教材和文档采用 CC BY-SA 4.0](CONTENT_LICENSE.md)。

[参与贡献](CONTRIBUTING.md) · [安全问题](SECURITY.md) · [开发交接](docs/HANDOFF.md)
