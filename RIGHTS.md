# 来源与许可 · Sources and rights

## 软件 · Software

OneBible 项目原有软件许可为 GNU AGPL 第 3 版。本版沿用该许可。2026-12-30 的独立版新增静态入口、章节读取接口和离线数据封装，调整了分镜索引与读取方式，使解压后可以直接阅读。没有附带其他译本、注释库、音频或用户记录。

The OneBible reader software is distributed under the [GNU Affero General Public License, version 3](LICENSE), without warranty. The 30 December 2026 standalone edition adds the HTML host, chapter interface and offline packaging. It changes the lookup in `r128/chapters.js` and `r128/paper.js` to read bundled chapter records instead of making a separate fetch for each chapter. The [source repository](https://github.com/mujian0086/onebible-illustrated) contains the readable scripts and styles used directly by the browser.

## 简体经文 · Bible text

**新标点和合本 · Chinese Union Version (simplified)**, eBible.org, Mandarin, `cmn-cu89s`, source dated 2026-11-10.

- [版权页 · Public Domain](https://ebible.org/cmn-cu89s/copyright.htm)
- [分发目录 · Redistribution catalogue](https://ebible.org/Scriptures/translations.csv) — `Redistributable=True`, `Copyright=public domain`
- [USFM source](https://ebible.org/Scriptures/cmn-cu89s_usfm.zip) · SHA-256 `cfb125d2d9de4bde3d5b9f1ca5f3f5f703a091e1b1cf67279399ea26d4d36214`

仅收录本版本带节号的正文。逐行对照上述来源，去掉脚注和排版标记、忽略空白后，31,021 行正文和标点一致。其他出版社的版式、标题、注释、译本及修订版各有自己的权利状态。

The numbered verse rows match this specific source after removing USFM formatting and notes and disregarding spacing. Section headings and notes are excluded. The public-domain designation applies to this source and does not extend to other editions.

## 图画与说明 · Illustrations and interpretation

场景、美术、图解与分镜来自 OneBible R128 及其沿用的 R126、R127 绘本模块。522 个按需加载的绘图组件与共用绘制代码一起工作。人物、服饰、姿态、地景和示意图均为阅读演绎。没有附加博物馆图像、外部参考图、字体文件或音轨。

The illustrated scenes, diagrams, captions and chapter compositions come from the OneBible R128 edition and its earlier R126 and R127 modules. OneBible provides these materials as part of this reader. The software license covers the program code. No separate license for reuse of the illustrations outside the reader is granted here. The screenshot shows the running reader at Genesis 41.
