/* Learning Paths progress: ticks saved in localStorage on this device. */
(function () {
  var KEY = 'ec-learning-paths-v1';
  var boxes = Array.prototype.slice.call(document.querySelectorAll('.lp-steps input[type=checkbox][data-step]'));
  var doneCount = document.getElementById('lpDoneCount');
  var saved = {};
  try { saved = JSON.parse(localStorage.getItem(KEY) || '{}') || {}; } catch (e) { saved = {}; }

  function refresh() {
    var totalDone = 0;
    boxes.forEach(function (b) {
      var li = b.closest('li');
      if (li) li.classList.toggle('done', b.checked);
      if (b.checked) totalDone++;
    });
    if (doneCount) doneCount.textContent = String(totalDone);
    document.querySelectorAll('.lp-path').forEach(function (path) {
      var inPath = path.querySelectorAll('input[type=checkbox][data-step]');
      var done = path.querySelectorAll('input[type=checkbox][data-step]:checked').length;
      var pct = inPath.length ? Math.round((done / inPath.length) * 100) : 0;
      var bar = path.querySelector('.lp-bar');
      if (bar) {
        bar.setAttribute('aria-valuenow', String(pct));
        var fill = bar.querySelector('span');
        if (fill) fill.style.width = pct + '%';
      }
    });
  }

  boxes.forEach(function (b) {
    b.checked = !!saved[b.getAttribute('data-step')];
    b.addEventListener('change', function () {
      saved[b.getAttribute('data-step')] = b.checked;
      try { localStorage.setItem(KEY, JSON.stringify(saved)); } catch (e) {}
      refresh();
    });
  });

  var reset = document.getElementById('lpReset');
  if (reset) {
    reset.addEventListener('click', function () {
      saved = {};
      try { localStorage.removeItem(KEY); } catch (e) {}
      boxes.forEach(function (b) { b.checked = false; });
      refresh();
    });
  }

  refresh();
})();
