# OneBible Illustrated

OneBible also develops **ScrollBible**, an interactive scroll experience. Explore the [shared 3D library](https://mujian0086.github.io/onebible-scene-kit/scrollbible/), [film scenes](https://mujian0086.github.io/onebible-scene-kit/) and [Genesis 22 paper reader](https://mujian0086.github.io/bible-visual-reader-site/). This edition keeps the illustrated Bible available offline.

**[Download the current offline reader](https://github.com/mujian0086/onebible-illustrated/archive/refs/heads/main.zip)** · [Original v1.0.0 archive](https://github.com/mujian0086/onebible-illustrated/releases/download/v1.0.0/OneBible-Illustrated-v1.0.0.zip) · [Chapter index](chapters.csv) · [Credits](RIGHTS.md)

Extract the whole folder and double-click **index.html** in a current desktop browser. Keep the three artwork folders beside it. No server, account or installation is required.

![Genesis 41, seven cattle come up out of the river](preview.png)

Select the chapter title to open the book and chapter picker. Scroll to continue. **Hide art** folds away the pictures and **Text** opens the plain reading view. The browser can remember your place when it allows local storage.

Try Genesis 41 for narrative scenes, Genesis 36 for a family tree, Numbers 33 for an itinerary and Psalm 23 for illustrated poetry.

## English edition

The reader pairs the **World English Bible Updated** with OneBible R128 artwork across 66 books, 1,189 chapters and 6,316 illustrated sections. The text has 31,103 numbered rows, including five empty positions marked in the reader. The [source notes](RIGHTS.md) explain these positions. The pictures and diagram labels offer an interpretation of the passages. All chapters passed automated rendering checks. Full editorial and historical review is still pending.

### Source and checks

The distributed HTML, CSS and JavaScript run directly. `host.js` supplies the text view and chapter interface. `web.js` contains the selected verse rows. The original rendering modules live under `r126/`, `r127/` and `r128/`. The bundled `r128/plates.js` holds chapter records keyed by reference. Individual drawing modules load on demand. [Chapter inventory](chapters.csv) lists the observed counts by chapter. [SHA256SUMS](SHA256SUMS) covers every other file in the release ZIP.

Tested with Microsoft Edge on Windows, including a simulated narrow viewport. Other browsers and physical mobile devices have not been verified. If a browser blocks local scripts, serve this directory on your own device with `python -m http.server 8080 --bind 127.0.0.1` and visit `http://127.0.0.1:8080/`.

[Software license](LICENSE) · [Text, artwork and credits](RIGHTS.md)
