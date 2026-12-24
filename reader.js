(function () {
  'use strict';
  var strip = document.getElementById('strip');
  var chapterSel = document.getElementById('chapter');
  var versionSel = document.getElementById('version');
  var nextBtn = document.getElementById('nextChapter');
  var chapters = [];
  var state = { chapter: 0, version: 'color' };

  function remember(key, value) {
    try { localStorage.setItem('rnh-' + key, String(value)); } catch (e) { /* storage unavailable */ }
  }
  function recall(key) {
    try { return localStorage.getItem('rnh-' + key); } catch (e) { return null; }
  }
  function pad(n) { return (n < 10 ? '0' : '') + n; }
  function src(ch, i, version) { return 'chapters/' + ch.id + '/' + version + '/' + pad(i) + '.jpg'; }

  function renderChapter(keepScroll) {
    var ch = chapters[state.chapter];
    if (!ch) { return; }
    var y = window.scrollY;
    strip.textContent = '';
    ch.slices.forEach(function (size, i) {
      var img = document.createElement('img');
      img.width = size[0]; img.height = size[1];
      img.alt = 'Chapter ' + ch.number + ', ' + ch.title + ', part ' + (i + 1) + ' of ' + ch.slices.length;
      img.decoding = 'async';
      if (i > 1) { img.loading = 'lazy'; }
      img.src = src(ch, i + 1, state.version);
      strip.appendChild(img);
    });
    document.title = 'Rei no Hoshi · Chapter ' + ch.number + ': ' + ch.title;
    var more = state.chapter < chapters.length - 1;
    nextBtn.hidden = !more;
    if (more) { nextBtn.textContent = 'Next: Chapter ' + chapters[state.chapter + 1].number + ', ' + chapters[state.chapter + 1].title; }
    remember('chapter', ch.id); remember('version', state.version);
    window.scrollTo(0, keepScroll ? y : 0);
  }
  function setVersion(v) {
    state.version = v; versionSel.value = v;
    var ch = chapters[state.chapter];
    Array.prototype.forEach.call(strip.querySelectorAll('img'), function (img, i) { img.src = src(ch, i + 1, v); });
    remember('version', v);
  }

  versionSel.addEventListener('change', function () { setVersion(versionSel.value); });
  chapterSel.addEventListener('change', function () { state.chapter = Number(chapterSel.value); renderChapter(false); });
  nextBtn.addEventListener('click', function () {
    state.chapter += 1; chapterSel.value = String(state.chapter); renderChapter(false);
  });
  document.addEventListener('keydown', function (e) {
    if (e.target && e.target.tagName === 'SELECT') { return; }
    if (e.key === 'b' || e.key === 'B') { setVersion(state.version === 'bw' ? 'color' : 'bw'); }
  });

  function start(data) {
    chapters = data.chapters;
    chapters.forEach(function (ch, i) {
      var o = document.createElement('option');
      o.value = String(i); o.textContent = ch.number + '. ' + ch.title;
      chapterSel.appendChild(o);
    });
    var v = recall('version'); if (v === 'bw' || v === 'color') { state.version = v; }
    var want = (location.hash || '').replace('#', '') || recall('chapter');
    chapters.forEach(function (ch, i) { if (ch.id === want) { state.chapter = i; } });
    versionSel.value = state.version; chapterSel.value = String(state.chapter);
    renderChapter(false);
  }
  // The chapter list is a script (chapters.js), not a fetch, so the reader
  // also works when index.html is opened straight from a folder.
  if (window.RNH_CHAPTERS && window.RNH_CHAPTERS.chapters) { start(window.RNH_CHAPTERS); }
  else { strip.textContent = 'Could not load the chapter list (chapters.js is missing).'; }
}());
