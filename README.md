# Tarot Pocket · 秘境梦屿

[中文说明](README.zh-CN.md) · **[Open the web app](https://tarot.georgelu.cn/)** · [Study](https://tarot.georgelu.cn/#study) · [Browse the deck](https://tarot.georgelu.cn/#lib) · [What changed](CHANGELOG.md)

Learn to read the 78 Rider–Waite–Smith cards in Chinese. Start with a detail in the illustration, connect it to a meaning, then try that interpretation in a new situation. The course, card library and [readings](https://tarot.georgelu.cn/#draw) work offline after installation.

## Find your way around

- **Home (首页)** opens today's card. **Records (记录)** at the top right contains past readings, unfinished spreads and backups.
- **Draw (抽牌)** offers 40 scenarios. Open **基本牌阵** for the positions, limits and sources of 27 spread layouts. To enter physical cards, choose **用手中的牌解读**, pick a layout and a scenario, then set the cards and orientations.
- **Study (学牌)** includes the course, exams, spread practice and individual cards. Open **元素、数字与宫廷角色** below the beginner guide for a quick reference. While an exam is open, consulting the deck, spread notes, a reading or the reference makes subsequent answers count as practice. Going home or pausing alone preserves independent credit.
- **Deck (牌库)** lets you search and bookmark cards, change orientation, and explore imagery, meanings, topics, correspondences and sources. The grid loads artwork in small batches. Open a card without waiting for the rest of the deck.

All four destinations stay available during lessons on mobile. If an older installation still hides the tabs, save the paper and open the [updated home page](https://tarot.georgelu.cn/?edition=4143ea950b92a1) online. If the page and offline versions differ, close all tabs and windows for this site while online, then reopen it in the same browser. Check **离线与来源** on Home before going offline. Keep your site data.

## Continue where you left off

Open **学牌 → 继续今天课程**. A saved paper, unfinished activity or due review can come first. On the observation page use **开始回想 · 先记住三处线索**. The previous reading pages link to the same course. Due free practice keeps its original recall action first. The next link opens the new lesson for that card.

To try the Eight of Pentacles, open **进度与复习**, expand the first theme and select **星币八**. Start or revisit the card.

1. Study three details. Recall a keyword before seeing choices, then work back from a word to the picture. Type the structure term or tap to choose.
2. Read a worked example. Compare three reasons for repeating the same passage of music. Match each reading to a detail and check the feedback. A missed step offers a different exercise.
3. Apply the idea in a belt workshop. Identify a picture clue before the rest of the story appears. The course records picture evidence and the interpretation separately.

Use **保存进度，稍后继续** even partway through a match. Progress, mistakes and review dates stay in the browser. Guided choices, hints and self-checks earn no independent recall credit. Skips are unassessed. The examples illustrate symbolic readings and do not predict events.

- **Follow 17 themes.** Start with a single card or take the optional diagnostic. Study the picture, keywords and structure, then try upright and reversed readings. Open the separate library whenever you want the full entry.
- **See what you can recall.** Tap through practice, review missed details and return when a review is due. Hints and familiar examples count as practice. Independent recall needs different prompts at least a day apart for both orientations. New situations test whether you can give a reason for your reading.
- **Test yourself.** Topic quizzes lead to checkpoints at 13, 41, 57 and 78 cards. After an introduction to all 78, the upright and reversed finals each have three sessions of 26. Pause a paper and resume later. Skipped recall stays untested. Retakes and follow-ups after 7 and 30 days have separate records.

## Take it offline and keep your progress

1. Open the [home page](https://tarot.georgelu.cn/) online. Under **离线与来源**, wait for **离线资源已安装 · 78 张牌**. Allow extra time on a slow connection. If installation is incomplete, reconnect and choose **修复离线资源**. Reopen in the same browser to check offline access before travelling.
2. Open [我的记录](https://tarot.georgelu.cn/#records) → **备份与恢复** before switching browsers or clearing site data. Records stay in the browser. There is no automatic sync.
3. Save **both files** if you use both sets of features. **导出备份** covers regular readings, favourites and the older course. Restoring it replaces those records. For today’s card, the receiving browser keeps its own draw or draft if it has one. Otherwise it can use the draw or draft from a same-day backup. **导出新课程** saves the new course, reviews and exam answers. Keep both files private.
4. To restore the new course, close other course tabs and use **恢复新课程** on the same site in a browser with no new-course record. The restore refuses to overwrite existing progress.

“Older course” refers to earlier lessons within this website. Records from version 2.5.0 and the GitHub Pages site are stored separately and do not migrate automatically.

## Source and builds · 2026-12-31 (UTC+8)

| Target | Source | What it builds |
| --- | --- | --- |
| [Live website](https://tarot.georgelu.cn/) | [`release/moonroom-4143ea950b92a1`](https://github.com/georgelu-creator/tarot-pocket/tree/release/moonroom-4143ea950b92a1) · [`293f0c3`](https://github.com/georgelu-creator/tarot-pocket/commit/293f0c37ef7a7984d3a08e19c7436ead40f157f4) | Web build `4143ea950b92a1` |
| Standalone H5 | [`release/h5-navigation-20261230`](https://github.com/georgelu-creator/tarot-pocket/tree/release/h5-navigation-20261230) · [`0475424`](https://github.com/georgelu-creator/tarot-pocket/commit/0475424965d9ed3e52e4e36aab853db166a7af3a) | Touch card fan and spread navigation for the mobile web client. Source only. |
| `main` | [Development guide](docs/DEVELOPMENT.md) | Earlier 2.3.5 code and the GitHub Pages compatibility entry, which forwards to the live website. |

The release branches preserve separate snapshots. Earlier snapshots include the [course loading update](https://github.com/georgelu-creator/tarot-pocket/commit/a95417fa508893808570490accc5634ab3a9097b). The previous [website](https://github.com/georgelu-creator/tarot-pocket/commit/dfe67896a281d5cc716868719bbb5be2999f0947) and [H5 client](https://github.com/georgelu-creator/tarot-pocket/commit/6116173c6f9886b9d01145691dd1ff5b0de5a865) remain available. Use this guide for the current build commands. This release did not publish a WeChat Mini Program update.

### Run the live website locally

Use Node.js 24 to build and Python 3 to preview. The web build uses Node's built-in modules.

```sh
git clone --single-branch --branch release/moonroom-4143ea950b92a1 https://github.com/georgelu-creator/tarot-pocket.git tarot-web
cd tarot-web
node apps/moonroom/build.cjs
python3 -m http.server 8080 --bind 127.0.0.1 --directory apps/moonroom/dist
```

Open [localhost](http://127.0.0.1:8080/) and look for `4143ea950b92a1` in `apps/moonroom/dist/sw.js`. Local preview and the live domain have separate storage.

### Build the standalone H5 client

Start in a fresh directory with Node.js 24, npm and Python 3 available as `python3`.

```sh
git clone --single-branch --branch release/h5-navigation-20261230 https://github.com/georgelu-creator/tarot-pocket.git tarot-h5
cd tarot-h5
npm ci --prefix apps/miniapp
npm run build:h5 --prefix apps/miniapp
```

The output is in `apps/miniapp/dist/build/h5/`.

## Credits and contributions

The deck uses the 1910 Pam-A scans of Pamela Colman Smith's illustrations. See [card sources](assets/SOURCES.md) and [artwork terms](ARTWORK_LICENSE.md). [Code is MIT licensed](LICENSE). [Original teaching material and documentation use CC BY-SA 4.0](CONTENT_LICENSE.md).

[Contributing](CONTRIBUTING.md) · [Security](SECURITY.md) · [Maintainer notes](docs/HANDOFF.md)
