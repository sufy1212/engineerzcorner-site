(function () {
  var cards = Array.prototype.slice.call(document.querySelectorAll('.calc-card'));
  var pills = Array.prototype.slice.call(document.querySelectorAll('.calc-pill'));
  var search = document.getElementById('calcSearch');
  var status = document.getElementById('calcStatus');
  var empty = document.getElementById('calcEmpty');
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
      var text = c.textContent.toLowerCase();
      var ok = (active === 'all' || c.dataset.disc === active) &&
        words.every(function (w) { return text.indexOf(w) !== -1; });
      c.hidden = !ok;
      if (ok) shown++;
    });
    var label = active === 'all' ? '' : ' in ' + document.querySelector('.calc-pill[data-filter="' + active + '"]').textContent.replace(/\s*\d+\s*$/, '').trim();
    status.textContent = words.length
      ? 'Showing ' + shown + ' of ' + shown + ' matching calculators' + label
      : 'Showing ' + shown + ' of ' + cards.length + ' calculators' + label;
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
