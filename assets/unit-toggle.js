/* Engineerz Corner Metric/US unit toggle.
   The calculator itself always calculates in metric, exactly as before.
   In US mode this layer only changes what the visitor sees and types:
   - input labels and displayed values are converted to US units;
   - when the visitor types, the value is converted back to metric
     before the calculator reads it (capture-phase swap), then the
     typed US text is restored;
   - result text written by the calculator in metric is converted
     to US units for display.
   Switching back to Metric restores the exact metric values and
   re-runs the calculator, so results are identical to before.

   Page config (set before this script):
   window.EC_UNIT_TOGGLE = {
     fields:  [{id, type, metric, us, dec}],   // dec = decimals shown in US mode
     outputs: [{id, type, metric, us, dec}]    // metric/us = unit text in result
   };
   Conversion factors are exact definitions where they exist:
   1 in = 25.4 mm, 1 ft = 0.3048 m, 1 US gal = 3.785411784 L,
   1 hp = 0.745699872 kW, 1 lbf = 4.4482216152605 N,
   1 psi = 6.894757293168 kPa, degF = degC*9/5 + 32. */
(function () {
  'use strict';

  var TYPES = {
    mm_in:      { f: 1 / 25.4 },
    m_ft:       { f: 1 / 0.3048 },
    mm2_in2:    { f: 1 / 645.16 },
    m2_ft2:     { f: 1 / 0.09290304 },
    m3_yd3:     { f: 1 / 0.764554857984 },
    lps_gpm:    { f: 60 / 3.785411784 },
    m3h_gpm:    { f: 1000 / 60 / 3.785411784 },
    lps_cfm:    { f: 60 / 28.316846592 },
    kw_hp:      { f: 1 / 0.745699872 },
    kw_btuh:    { f: 3412.14163312794 },
    kw_ton:     { f: 1 / 3.51685284206667 },
    nm_lbft:    { f: 1 / 1.3558179483314 },
    kn_lbf:     { f: 1000 / 4.4482216152605 },
    kpa_psi:    { f: 1 / 6.89475729316836 },
    kgm3_lbft3: { f: 1 / 16.0184633739601 },
    ms_fts:     { f: 1 / 0.3048 },
    ms_fpm:     { f: 60 / 0.3048 },
    wm2k_btu:   { f: 1 / 5.678263337 },
    kjkgk_btu:  { f: 1 / 4.1868 },
    kgs_lbmin:  { f: 60 / 0.45359237 },
    temp_c_f:   { toUS: function (c) { return c * 9 / 5 + 32; },
                  toMetric: function (f) { return (f - 32) * 5 / 9; } },
    dtemp_c_f:  { f: 9 / 5 }
  };

  function toUS(type, v) {
    var t = TYPES[type];
    return t.toUS ? t.toUS(v) : v * t.f;
  }
  function toMetric(type, v) {
    var t = TYPES[type];
    return t.toMetric ? t.toMetric(v) : v / t.f;
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { TYPES: TYPES, toUS: toUS, toMetric: toMetric };
  }
  if (typeof document === 'undefined') return;

  var cfg = window.EC_UNIT_TOGGLE;
  if (!cfg || !cfg.fields) return;

  var mode = 'metric';
  try {
    if (localStorage.getItem('ec-units') === 'us') mode = 'us';
  } catch (e) { /* storage unavailable: stay metric */ }

  function fmt(v, dec) {
    if (!isFinite(v)) return '';
    var s = v.toFixed(dec == null ? 3 : dec);
    if (s.indexOf('.') !== -1) s = s.replace(/0+$/, '').replace(/\.$/, '');
    return s;
  }
  function fieldEl(f) { return document.getElementById(f.id); }
  function unitSpan(f) {
    var label = document.querySelector('label[for="' + f.id + '"]');
    return label ? label.querySelector('.unit') : null;
  }

  /* --- outputs: convert metric result text to US for display --- */
  var convertingOutput = false;
  function convertOutput(o) {
    var el = document.getElementById(o.id);
    if (!el || mode !== 'us') return;
    var text = el.textContent.trim();
    if (!text || text === '—' || el.dataset.ecUsText === text) return;
    var count = 0;
    var out;
    if (o.first) {
      /* result shows two metric units, e.g. "12.30 kPa (0.123 bar)":
         convert only the first number and show the US unit alone */
      var m = text.match(/-?[\d,]*\.?\d+/);
      if (!m) return;
      count = 1;
      out = fmt(toUS(o.type, parseFloat(m[0].replace(/,/g, ''))), o.dec) +
            (o.us ? ' ' + o.us : '');
    } else {
      out = text.replace(/-?[\d,]*\.?\d+/g, function (mm) {
        count++;
        var v = parseFloat(mm.replace(/,/g, ''));
        return fmt(toUS(o.type, v), o.dec);
      });
    }
    if (!count) return;
    if (!o.first && o.metric && o.us) out = out.split(o.metric).join(o.us);
    convertingOutput = true;
    el.textContent = out;
    el.dataset.ecUsText = out;
    convertingOutput = false;
  }
  function convertNpshNote(el) { if (!el || mode !== 'us') return; var text = el.textContent; var out = text.replace(/(-?[\d,]*\.?\d+)\s*m\b/g, function (mm, v) { return fmt(toUS('m_ft', parseFloat(v.replace(/,/g, ''))), 2) + ' ft'; }); if (out !== text) { convertingOutput = true; el.textContent = out; convertingOutput = false; } } function watchOutputs() {
    (cfg.outputs || []).forEach(function (o) {
      var el = document.getElementById(o.id);
      if (!el || !window.MutationObserver) return;
      new MutationObserver(function () {
        if (!convertingOutput) convertOutput(o);
      }).observe(el, { childList: true, characterData: true, subtree: true });
    });
  }

  var noteEl = document.getElementById('ppNpshStatus'); if (noteEl && window.MutationObserver) { new MutationObserver(function () { if (!convertingOutput) convertNpshNote(noteEl); }).observe(noteEl, { childList: true, characterData: true, subtree: true }); } /* --- inputs: visitor types US, calculator reads metric --- */
  var fieldById = {};
  cfg.fields.forEach(function (f) { fieldById[f.id] = f; });

  var pendingRestore = null; function restoreUsDisplay() { if (!pendingRestore) return; var saved = pendingRestore; pendingRestore = null; if (mode !== 'us') return; saved.forEach(function (s) { if (s.el.value === s.metric) s.el.value = s.us; }); } function onCapture(e) {
    if (mode !== 'us') return;
    var t = e.target; if (!t || !/^(INPUT|SELECT|TEXTAREA)$/.test(t.tagName || '')) return; if (pendingRestore) restoreUsDisplay();
    var saved = []; cfg.fields.forEach(function (f) { var el = fieldEl(f); if (!el) return; var us = el.value; var v = parseFloat(us); if (!isFinite(v)) return; var metric = String(toMetric(f.type, v)); saved.push({ el: el, us: us, metric: metric }); el.value = metric; if (el === t || !el.dataset.ecMetric) el.dataset.ecMetric = metric; }); if (!saved.length) return; pendingRestore = saved; setTimeout(restoreUsDisplay, 0);
    /* all configured fields converted above; US display restored after the calculator runs */
    /* (old single-field conversion removed) */
    /* (old single-field conversion removed) */
    /* (old single-field conversion removed) */
    /* (old single-field conversion removed) */
    /* (old single-field conversion removed) */
    /* (old single-field conversion removed) */
      /* US display restored by restoreUsDisplay */
    /* (old single-field conversion removed) */
  }
  document.addEventListener('input', onCapture, true);
  document.addEventListener('change', onCapture, true); document.addEventListener('input', restoreUsDisplay, false); document.addEventListener('change', restoreUsDisplay, false);

  function setMode(next, initial) {
    var prev = mode;
    mode = next;
    try { localStorage.setItem('ec-units', next); } catch (e) {}
    document.querySelectorAll('.ec-unit-toggle button').forEach(function (b) {
      var active = b.dataset.mode === next;
      b.classList.toggle('active', active);
      b.setAttribute('aria-pressed', active ? 'true' : 'false');
    });
    if (prev === next && !initial) return;

    cfg.fields.forEach(function (f) {
      var el = fieldEl(f), span = unitSpan(f);
      if (span) span.textContent = next === 'us' ? f.us : f.metric;
      if (!el) return;
      if (next === 'us') {
        var metric = parseFloat(el.value);
        if (isFinite(metric)) {
          el.dataset.ecMetric = String(metric);
          el.value = fmt(toUS(f.type, metric), f.dec);
        }
      } else if (prev === 'us') {
        var typed = parseFloat(el.value);
        if (isFinite(typed)) {
          var back = toMetric(f.type, typed);
          /* untouched field: restore the exact original metric value */
          if (el.dataset.ecMetric &&
              Math.abs(back - parseFloat(el.dataset.ecMetric)) <
                Math.abs(back) * 0.001 + 1e-9 &&
              el.value === fmt(toUS(f.type, parseFloat(el.dataset.ecMetric)), f.dec)) {
            back = parseFloat(el.dataset.ecMetric);
          }
          el.value = fmt(back, 6);
        }
      }
    });

    if (next === 'us') {
      (cfg.outputs || []).forEach(convertOutput); convertNpshNote(document.getElementById('ppNpshStatus'));
    } else if (prev === 'us') {
      /* re-run the calculator so results return to exact metric text */
      var first = cfg.fields.map(fieldEl).filter(Boolean)[0];
      if (first) first.dispatchEvent(new Event('input', { bubbles: true }));
    }
  }

  function buildToggle() {
    var bar = document.createElement('div');
    bar.className = 'ec-unit-toggle';
    bar.setAttribute('role', 'group');
    bar.setAttribute('aria-label', 'Units');
    bar.innerHTML =
      '<span class="ec-unit-toggle-label">Units</span>' +
      '<button type="button" data-mode="metric">Metric</button>' +
      '<button type="button" data-mode="us">US</button>';
    bar.addEventListener('click', function (e) {
      var b = e.target.closest('button[data-mode]');
      if (b) setMode(b.dataset.mode);
    });
    var anchor = document.querySelector('.step') ||
                 document.querySelector('main .intro') ||
                 document.querySelector('main');
    if (anchor && anchor.parentNode) anchor.parentNode.insertBefore(bar, anchor);
    else document.body.appendChild(bar);
  }

  function init() {
    buildToggle();
    watchOutputs();
    setMode(mode, true);
    if (mode === 'us') {
      /* calculator may write results after us; observer covers it,
         but convert whatever is already there */
      (cfg.outputs || []).forEach(convertOutput); convertNpshNote(document.getElementById('ppNpshStatus'));
    }
  }
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
