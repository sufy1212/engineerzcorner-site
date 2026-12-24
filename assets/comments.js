/* Site-wide visitor comments with owner approval.
   Loaded on every page via assets/creator.js (already on all 493 pages).
   Comments are saved as "pending" and show only after the owner approves
   them at /admin/comments. Plain-text rendering only: no HTML, no links. */
(function () {
  'use strict';
  if (/^\/404/.test(location.pathname) || document.querySelector('.ec-comments')) return;
  var oldLab = document.querySelector('.lab-comments');
  if (oldLab) oldLab.remove();
  var page = location.pathname.replace(/index\.html$/, '').replace(/\.html$/, '');
  if (page.length > 1) page = page.replace(/\/$/, '');
  var started = Date.now();

  var css = [
    '.ec-comments{max-width:880px;margin:28px auto;padding:0 16px}',
    '.ec-comments .ecc-card{border:1px solid var(--border,#cbd5e1);border-radius:16px;padding:20px;background:var(--surface,transparent);color:var(--ink,inherit)}',
    '.ec-comments h2{margin:0 0 6px;font-size:22px}',
    '.ec-comments .ecc-sub{margin:0 0 16px;font-size:14px;line-height:1.5;opacity:.85}',
    '.ec-comments label{display:block;font-size:13px;margin:12px 0 6px}',
    '.ec-comments input[type=text],.ec-comments textarea{width:100%;box-sizing:border-box;border:1px solid var(--border,#94a3b8);border-radius:10px;padding:12px;font-size:16px;font-family:inherit;background:transparent;color:inherit}',
    '.ec-comments textarea{min-height:96px;resize:vertical}',
    '.ec-comments button{background:#0891b2;color:#fff;border:0;border-radius:999px;padding:12px 22px;font-size:15px;font-weight:700;cursor:pointer;min-height:44px;margin-top:14px}',
    '.ec-comments .ecc-msg{font-size:14px;margin-left:12px}',
    '.ec-comments .ecc-list{margin-top:18px;display:grid;gap:12px}',
    '.ec-comments .ecc-item{border:1px solid var(--border,#cbd5e1);border-radius:12px;padding:12px 14px}',
    '.ec-comments .ecc-meta{display:flex;justify-content:space-between;gap:10px;flex-wrap:wrap;font-size:13px;opacity:.8;margin-bottom:6px}',
    '.ec-comments .ecc-text{white-space:pre-wrap;word-break:break-word;line-height:1.55}',
    '.ec-comments .ecc-hp{position:absolute;left:-9999px;height:0;overflow:hidden}',
    '@media(max-width:560px){.ec-comments button{width:100%}.ec-comments .ecc-msg{display:block;margin:10px 0 0}}'
  ].join('');

  function build() {
    var style = document.createElement('style'); style.textContent = css; document.head.appendChild(style);
    var sec = document.createElement('section');
    sec.className = 'ec-comments'; sec.setAttribute('aria-label', 'Visitor comments');
    sec.innerHTML =
      '<div class="ecc-card"><h2>💬 Comments</h2>' +
      '<p class="ecc-sub">Write anything — a question, a correction, or what you want next. ' +
      'Comments appear after approval. Please keep it respectful and do not post personal details or spam links.</p>' +
      '<form novalidate>' +
      '<label>Your name (optional)<input type="text" class="ecc-name" maxlength="40" autocomplete="name" placeholder="e.g. Ahmed"></label>' +
      '<label>Your comment<textarea class="ecc-text-in" maxlength="1000" placeholder="Write your comment here..." required></textarea></label>' +
      '<div class="ecc-hp" aria-hidden="true"><label>Leave empty<input type="text" class="ecc-website" tabindex="-1" autocomplete="off"></label></div>' +
      '<button type="submit">Send comment</button><span class="ecc-msg" role="status" aria-live="polite"></span>' +
      '</form><div class="ecc-list"></div></div>';
    var footer = document.querySelector('footer.site-footer') || document.querySelector('footer');
    if (footer && footer.parentNode) footer.parentNode.insertBefore(sec, footer);
    else document.body.appendChild(sec);

    var listEl = sec.querySelector('.ecc-list'), msgEl = sec.querySelector('.ecc-msg');
    function render(comments) {
      listEl.innerHTML = '';
      if (!comments.length) {
        var p = document.createElement('p'); p.textContent = 'No approved comments yet. Be the first to write one.';
        listEl.appendChild(p); return;
      }
      comments.forEach(function (c) {
        var item = document.createElement('div'); item.className = 'ecc-item';
        var meta = document.createElement('div'); meta.className = 'ecc-meta';
        var who = document.createElement('strong'); who.textContent = c.name || 'Visitor';
        var when = document.createElement('span'); when.textContent = new Date(c.created_at).toLocaleDateString();
        var text = document.createElement('div'); text.className = 'ecc-text'; text.textContent = c.text;
        meta.append(who, when); item.append(meta, text); listEl.appendChild(item);
      });
    }
    fetch('/api/comments?page=' + encodeURIComponent(page))
      .then(function (r) { return r.json(); })
      .then(function (d) { render(d.comments || []); })
      .catch(function () { listEl.textContent = 'Comments could not load right now.'; });

    sec.querySelector('form').addEventListener('submit', function (e) {
      e.preventDefault();
      var text = sec.querySelector('.ecc-text-in').value.trim();
      if (text.length < 2) { msgEl.textContent = 'Please write a comment first.'; return; }
      msgEl.textContent = 'Sending...';
      fetch('/api/comments', {
        method: 'POST', headers: { 'content-type': 'application/json' },
        body: JSON.stringify({
          page: page, name: sec.querySelector('.ecc-name').value.trim(), text: text,
          website: sec.querySelector('.ecc-website').value, elapsed: Date.now() - started
        })
      }).then(function (r) { return r.json().then(function (d) { return { ok: r.ok, d: d }; }); })
        .then(function (r) {
          msgEl.textContent = r.ok ? 'Thank you. Your comment will appear after approval.'
                                   : (r.d.error || 'Could not send. Please try again.');
          if (r.ok) sec.querySelector('.ecc-text-in').value = '';
        }).catch(function () { msgEl.textContent = 'Could not send. Please try again.'; });
    });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', build);
  else build();
})();
