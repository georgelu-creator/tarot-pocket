# Tarot Pocket · 秘境梦屿

[中文说明](README.zh-CN.md) · **[Open the web app](https://tarot.georgelu.cn/)** · [Start a lesson](https://tarot.georgelu.cn/#study/campus) · [Browse the deck](https://tarot.georgelu.cn/#lib) · [What changed](CHANGELOG.md)

Learn to read the 78 Rider–Waite–Smith cards in Chinese. Start with a detail in the illustration, connect it to a meaning, then try that interpretation in a new situation. The course, card library and [readings](https://tarot.georgelu.cn/#draw) work offline after installation.

<img src="docs/images/web-0c578675b0d713-progress.png" width="260" alt="Course overview with today's card, the Five of Cups, and review progress"> <img src="docs/images/web-0c578675b0d713-eight.png" width="260" alt="Eight of Pentacles exercise with the coin on the ground selected">

*Course overview and an Eight of Pentacles exercise. WebKit mobile layout with sample data from build `0c578675b0d713`.*

## Try one card

Look at the Eight of Pentacles. Which coin is under the tool? Which ones hang in a row? Now imagine a musician repeating the same four bars. What would tell you the next attempt improved? The image gives you a starting point for discussing practice and feedback. Tarot interpretations are symbolic and cannot establish what will happen.

- **Follow 17 themes.** Start with a single card or take the optional diagnostic. Study the picture, keywords and structure, then try upright and reversed readings. Open the separate library whenever you want the full entry.
- **See what you can recall.** Tap through practice, review missed details and return when a review is due. Hints and familiar examples count as practice. Independent recall needs different prompts at least a day apart for both orientations. New situations test whether you can give a reason for your reading.
- **Test yourself.** Topic quizzes lead to checkpoints at 13, 41, 57 and 78 cards. After an introduction to all 78, the upright and reversed finals each have three sessions of 26. Pause a paper and resume later. Skipped recall stays untested. Retakes and follow-ups after 7 and 30 days have separate records.

## Take it offline and keep your progress

1. Open the [home page](https://tarot.georgelu.cn/) online. Under **离线与来源**, wait for **离线资源已安装 · 78 张牌**. Allow extra time on a slow connection. If installation is incomplete, reconnect and choose **修复离线资源**. Reopen in the same browser to check offline access before travelling.
2. Open [我的记录](https://tarot.georgelu.cn/#records) → **备份与恢复** before switching browsers or clearing site data. Records stay in the browser. There is no automatic sync.
3. Save **both files** if you use both sets of features. **导出备份** covers regular readings, favourites and the older course. Restoring it replaces those records. **导出新课程** saves the new course, reviews and exam answers. Keep both files private.
4. To restore the new course, close other course tabs and use **恢复新课程** on the same site in a browser with no new-course record. The restore refuses to overwrite existing progress. Today's daily draw stays on the original device.

## Source and builds · 2026-12-30

| Target | Source | What it builds |
| --- | --- | --- |
| [Live website](https://tarot.georgelu.cn/) | [`release/moonroom-cb2c243f38a812`](https://github.com/georgelu-creator/tarot-pocket/tree/release/moonroom-cb2c243f38a812) · [`f5db988`](https://github.com/georgelu-creator/tarot-pocket/commit/f5db98859b58ddefcd9b3125d6ad92038db8f358) | Web build `cb2c243f38a812` |
| Standalone H5 | [`release/h5-navigation-20261230`](https://github.com/georgelu-creator/tarot-pocket/tree/release/h5-navigation-20261230) · [`0475424`](https://github.com/georgelu-creator/tarot-pocket/commit/0475424965d9ed3e52e4e36aab853db166a7af3a) | Touch card fan and spread navigation for the mobile web client. Source only. |
| `main` | [Development guide](docs/DEVELOPMENT.md) | Earlier 2.3.5 code and the GitHub Pages compatibility entry, which forwards to the live website. |

The release branches preserve separate snapshots. Earlier snapshots include the [course loading update](https://github.com/georgelu-creator/tarot-pocket/commit/a95417fa508893808570490accc5634ab3a9097b). The previous [website](https://github.com/georgelu-creator/tarot-pocket/commit/dfe67896a281d5cc716868719bbb5be2999f0947) and [H5 client](https://github.com/georgelu-creator/tarot-pocket/commit/6116173c6f9886b9d01145691dd1ff5b0de5a865) remain available. Use this guide for the current build commands. This release did not publish a WeChat Mini Program update.

### Run the live website locally

Use Node.js 24 to build and Python 3 to preview. The web build uses Node's built-in modules.

```sh
git clone --single-branch --branch release/moonroom-cb2c243f38a812 https://github.com/georgelu-creator/tarot-pocket.git tarot-web
cd tarot-web
node apps/moonroom/build.cjs
python3 -m http.server 8080 --bind 127.0.0.1 --directory apps/moonroom/dist
```

Open [localhost](http://127.0.0.1:8080/) and look for `cb2c243f38a812` in `apps/moonroom/dist/sw.js`. Local preview and the live domain have separate storage.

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
