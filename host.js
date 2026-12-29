// Standalone host for the existing R128 scroll. All text and plates are local.
(() => {
  'use strict';
  const T = window.OneBibleR127Timeline;
  const bar = document.getElementById('barw');
  const book = document.getElementById('book');
  const chapter = document.getElementById('chapter');
  const reader = document.getElementById('reader');
  const listeners = [];
  const valid = p => p && T.order.includes(p.book) && Number.isInteger(p.ch)
    && p.ch > 0 && p.ch <= T.books[p.book][0];
  let pos = {book:'GEN', ch:1, v:'1'};
  try {
    const saved = JSON.parse(localStorage.getItem('onebible:web128:bookmark-v1'));
    if (valid(saved)) pos = saved;
  } catch {}
  function getChapter(b, c) {
    const data = window.WebText[b + '.' + c];
    if (!data) return null;
    return {book:b, ch:c, tid:'web', bookName:T.books[b][1],
      verses:data.map(([v,text]) => ({v,text}))};
  }
  function show() {
    const c = getChapter(pos.book, pos.ch);
    book.value = c.book;
    chapter.max = T.books[c.book][0];
    chapter.value = c.ch;
    const title = document.createElement('h1');
    title.textContent = c.bookName + ' ' + c.ch;
    const article = document.createElement('article');
    article.className = 'scripture';
    let target;
    for (const {v,text} of c.verses) {
      const row = document.createElement('p');
      const num = document.createElement('sup');
      row.dataset.n = v; if (!text) row.dataset.empty = "true";
      num.textContent = v;
      row.append(num, document.createTextNode(text));
      article.append(row);
      if (v === String(pos.v)) target = row;
    }
    reader.replaceChildren(title, article);
    if (target && String(pos.v) !== '1') target.scrollIntoView();
    else window.scrollTo(0,0);
    listeners.forEach(fn => fn());
  }
  function navigate(b,c,v) {
    if (!valid({book:b,ch:c})) return;
    pos = {book:b,ch:c,v:v || '1'};
    window.dispatchEvent(new CustomEvent('onebible:web128:native-choice',
      {detail:{book:b,ch:c,verse:pos.v}}));
    show();
  }
  for (const b of T.order) book.add(new Option(T.books[b][1],b));
  book.onchange = () => { chapter.max = T.books[book.value][0]; chapter.value = 1; };
  bar.onsubmit = e => { e.preventDefault(); navigate(book.value,+chapter.value,'1'); };
  window.OneBible = Object.freeze({
    getState: () => ({main:'web',view:'read',pos:{...pos}}),
    getChapter, navigate, on: (name,fn) => {if (name === 'chapter:render') listeners.push(fn);}
  });
  show();
  window.addEventListener('load',() => requestAnimationFrame(() => {
    if (!window.OneBibleR128.status().open) bar.querySelector('[data-r127-open]').click();
  }), {once:true});
})();
