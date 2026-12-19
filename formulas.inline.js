(function () {
  var cards = Array.prototype.slice.call(document.querySelectorAll('.formula-card'));
  var pills = Array.prototype.slice.call(document.querySelectorAll('.formula-pill'));
  var search = document.getElementById('formulaSearch');
  var status = document.getElementById('formulaStatus');
  var empty = document.getElementById('formulaEmpty');
  if (!cards.length || !search || !status) return;
  var active = 'all';
  // Counts derived from the cards themselves, never hard-coded.
  var counts = { all: cards.length };
  cards.forEach(function (c) { counts[c.dataset.disc] = (counts[c.dataset.disc] || 0) + 1; });
  document.querySelectorAll('[data-count]').forEach(function (el) {
    el.textContent = counts[el.dataset.count] || 0;
  });
  function apply() {
    var words = search.value.trim().toLowerCase().split(/\s+/).filter(Boolean);
    var shown = 0;
    cards.forEach(function (c) {
      var text = (c.textContent + ' ' + (c.dataset.search || '')).toLowerCase();
      var ok = (active === 'all' || c.dataset.disc === active) &&
        words.every(function (w) { return text.indexOf(w) !== -1; });
      c.hidden = !ok;
      if (ok) shown++;
    });
    var label = active === 'all' ? '' : ' in ' + document.querySelector('.formula-pill[data-filter="' + active + '"]').textContent.replace(/\s*\d+\s*$/, '').trim();
    status.textContent = words.length
      ? 'Showing ' + shown + ' of ' + shown + ' matching formulas' + label
      : 'Showing ' + shown + ' of ' + cards.length + ' formulas' + label;
    if (empty) empty.hidden = shown !== 0;
  }
  pills.forEach(function (p) {
    p.addEventListener('click', function () {
      active = p.dataset.filter;
      pills.forEach(function (x) {
        var on = x === p;
        x.classList.toggle('is-active', on);
        x.setAttribute('aria-pressed', on ? 'true' : 'false');
      });
      apply();
    });
  });
  search.addEventListener('input', apply);
  apply();
})();
