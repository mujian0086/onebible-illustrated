# OneBible · 和合本绘本

**[下载离线绘本 ZIP](https://github.com/mujian0086/onebible-illustrated/releases/download/v1.0.0/OneBible-Illustrated-v1.0.0.zip)**　·　[English](#english)　·　[章节清单](chapters.csv)　·　[来源与许可](RIGHTS.md)

解压整个文件夹，双击 **index.html**。经文和插图都在本地，阅读时无需联网、安装应用或登录。若只看到说明文字，请确认已经解压，且 `r126`、`r127`、`r128` 三个目录与入口放在一起。

![创世记 41 章，法老梦见七头牛从河里上来](preview.png)

点顶部章名选书卷和章，向下滚动可继续阅读下一章。「收图」暂时隐藏画面。「返回读经」切到纯经文，再点「画卷」回到绘本。浏览器允许本地存储时会记住阅读位置。移动文件夹或清理浏览器数据后可能需要重新选章。

|从这里试读|可以看到|
|---|---|
|创世记 1、41 章|从水面与光，到法老的梦|
|创世记 36 章|家族关系图|
|民数记 33 章|按经文顺序排列的行程|
|诗篇 23 篇|分节诗画|

本版保留 OneBible R128 的二维绘本和简体和合本经文。66 卷、1189 章，共 31,021 行经文和 6316 个图文分段。合并节号按一行计。场景、族谱、图解和诗画各有不同的表现方式。画面是阅读辅助，不能作为历史考证。自动检查覆盖全书，内容仍有待人工校阅。

## English

**[Download the offline ZIP](https://github.com/mujian0086/onebible-illustrated/releases/download/v1.0.0/OneBible-Illustrated-v1.0.0.zip)**, extract the entire folder and open **index.html** in a current desktop browser. No server, account or package installation is required. The reader and Bible text are in simplified Chinese.

Select the chapter title at the top to jump to another book or chapter. Scroll to continue. **收图** hides illustrations, **返回读经** opens the text view, and **画卷** brings back the pictures. Local bookmarks depend on browser storage. Try Genesis 41 for narrative scenes, Numbers 33 for an itinerary and Psalm 23 for illustrated poetry.

This standalone edition preserves the R128 artwork across 66 books and 1,189 chapters, with 31,021 numbered text rows and 6,316 illustrated sections. Some verse ranges occupy a single row. The illustrations are interpretive. Automated rendering checks do not amount to editorial or historical review.

### Source and checks

The distributed HTML, CSS and JavaScript run directly. `host.js` supplies the text view and chapter interface. `cuv.js` contains the selected verse rows. The original rendering modules live under `r126/`, `r127/` and `r128/`. The bundled `r128/plates.js` holds chapter records keyed by reference. Individual drawing modules load on demand. [Chapter inventory](chapters.csv) lists the observed counts by chapter. [SHA256SUMS](SHA256SUMS) covers every other file in the release ZIP.

Tested with Microsoft Edge on Windows, including a simulated narrow viewport. Other browsers and physical mobile devices have not been verified. If a browser blocks local scripts, serve this directory on your own device with `python -m http.server 8080 --bind 127.0.0.1` and visit `http://127.0.0.1:8080/`.

[Software license](LICENSE) · [Text, artwork and credits](RIGHTS.md)
