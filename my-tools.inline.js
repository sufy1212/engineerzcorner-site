(function () {
  var SAVED_KEY = 'ec-mytools-saved';
  var RECENT_KEY = 'ec-mytools-recent';
  function read(key) {
    try {
      var v = JSON.parse(localStorage.getItem(key) || '[]');
      return Array.isArray(v) ? v.filter(function (i) { return i && i.url && i.title; }) : [];
    } catch (e) { return []; }
  }
  function write(key, list) {
    try { localStorage.setItem(key, JSON.stringify(list)); } catch (e) {}
  }
  function card(item, key, onRemove) {
    var a = document.createElement('a');
    a.className = 'mt-card';
    a.href = item.url;
    var tag = document.createElement('span');
    tag.className = 'mt-tag';
    tag.textContent = item.kind || 'Page';
    var title = document.createElement('span');
    title.className = 'mt-title';
    title.textContent = item.title;
    var cta = document.createElement('span');
    cta.className = 'mt-cta';
    cta.textContent = 'Open →';
    var rm = document.createElement('button');
    rm.type = 'button';
    rm.className = 'mt-remove';
    rm.textContent = '×';
    rm.setAttribute('aria-label', 'Remove ' + item.title);
    rm.addEventListener('click', function (ev) {
      ev.preventDefault();
      ev.stopPropagation();
      write(key, read(key).filter(function (i) { return i.url !== item.url; }));
      onRemove();
    });
    a.appendChild(tag);
    a.appendChild(title);
    a.appendChild(cta);
    a.appendChild(rm);
    return a;
  }
  function render() {
    var saved = read(SAVED_KEY);
    var recent = read(RECENT_KEY);
    var sg = document.getElementById('mtSavedGrid');
    var rg = document.getElementById('mtRecentGrid');
    if (!sg || !rg) return;
    sg.innerHTML = '';
    rg.innerHTML = '';
    saved.forEach(function (i) { sg.appendChild(card(i, SAVED_KEY, render)); });
    recent.forEach(function (i) { rg.appendChild(card(i, RECENT_KEY, render)); });
    document.getElementById('mtSavedEmpty').hidden = saved.length !== 0;
    document.getElementById('mtRecentEmpty').hidden = recent.length !== 0;
    document.getElementById('mtSavedCount').textContent = saved.length;
    document.getElementById('mtRecentCount').textContent = recent.length;
    document.getElementById('mtClearSaved').hidden = saved.length === 0;
    document.getElementById('mtClearRecent').hidden = recent.length === 0;
  }
  var cs = document.getElementById('mtClearSaved');
  var cr = document.getElementById('mtClearRecent');
  if (cs) cs.addEventListener('click', function () { write(SAVED_KEY, []); render(); });
  if (cr) cr.addEventListener('click', function () { write(RECENT_KEY, []); render(); });
  render();
})();
