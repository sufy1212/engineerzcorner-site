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

  /* Explicit colours in both themes: page variables differ by section
     (--surface/--border are undefined on most pages, which left dark text
     on the dark night background). Do not rely on inherited page colours. */
  var css = [
    'body .ec-comments{max-width:880px;margin:28px auto;padding:0 16px;color:#172033}',
    'body .ec-comments .ecc-card{border:1px solid #b8c4d6;border-radius:16px;padding:20px;background:linear-gradient(165deg,#ffffff,#F4F7FC);color:#172033;box-shadow:0 10px 30px rgba(15,23,42,.12);border-top:4px solid #6C5CE7}',
    'body .ec-comments h2{margin:0 0 6px;font-size:22px;color:#101827}',
    'body .ec-comments .ecc-sub{margin:0 0 16px;font-size:14px;line-height:1.5;color:#3f4c63}',
    'body .ec-comments label{display:block;font-size:13px;font-weight:600;margin:12px 0 6px;color:#25324a}',
    'body .ec-comments input[type=text],body .ec-comments textarea{width:100%;box-sizing:border-box;border:1px solid #8fa1ba;border-radius:10px;padding:12px;font-size:16px;font-family:inherit;background:#f8fafc;color:#101827;caret-color:#0369a1}',
    'body .ec-comments input[type=text]::placeholder,body .ec-comments textarea::placeholder{color:#5b6b82;opacity:1}',
    'body .ec-comments input[type=text]:focus,body .ec-comments textarea:focus{outline:3px solid rgba(2,132,199,.35);border-color:#0284c7;background:#ffffff}',
    'body .ec-comments textarea{min-height:96px;resize:vertical}',
    'body .ec-comments button{background:linear-gradient(135deg,#6C5CE7,#0D9488);color:#ffffff;border:0;border-radius:999px;padding:12px 22px;font-size:15px;font-weight:700;cursor:pointer;min-height:44px;margin-top:14px}',
    'body .ec-comments button:hover,body .ec-comments button:focus-visible{background:linear-gradient(135deg,#4C3FC7,#0B7A6E);color:#ffffff}',
    'body .ec-comments .ecc-msg{font-size:14px;margin-left:12px;color:#25324a}',
    'body .ec-comments .ecc-list{margin-top:18px;display:grid;gap:12px;color:#172033}',
    'body .ec-comments .ecc-item{border:1px solid #c3cedd;border-radius:12px;padding:12px 14px;background:#f8fafc;color:#172033}',
    'body .ec-comments .ecc-meta{display:flex;justify-content:space-between;gap:10px;flex-wrap:wrap;font-size:13px;color:#52627a;margin-bottom:6px}',
    'body .ec-comments .ecc-meta strong{color:#172033}',
    'body .ec-comments .ecc-text{white-space:pre-wrap;word-break:break-word;line-height:1.55;color:#172033}',
    'body .ec-comments .ecc-hp{position:absolute;left:-9999px;height:0;overflow:hidden}',
    'body .ec-comments .ecc-tools{display:flex;align-items:center;gap:10px;flex-wrap:wrap;margin-top:8px}',
    'body .ec-comments button.ecc-emoji-btn{background:#eef4fb;color:#25324a;border:1px solid #8fa1ba;padding:8px 14px;font-size:14px;margin-top:0;min-height:40px}',
    'body .ec-comments button.ecc-emoji-btn:hover,body .ec-comments button.ecc-emoji-btn:focus-visible{background:#dbeafe;color:#172033}',
    'body .ec-comments .ecc-emoji-panel{display:none;grid-template-columns:repeat(8,1fr);gap:2px;margin-top:8px;padding:10px;border:1px solid #b8c4d6;border-radius:12px;background:#f8fafc;max-width:420px}',
    'body .ec-comments .ecc-emoji-panel.open{display:grid}',
    'body .ec-comments .ecc-emoji-panel button{background:transparent;color:inherit;border:0;border-radius:8px;padding:6px 0;font-size:22px;line-height:1.2;cursor:pointer;min-height:40px;margin-top:0}',
    'body .ec-comments .ecc-emoji-panel button:hover,body .ec-comments .ecc-emoji-panel button:focus-visible{background:#dbeafe}',
    'html[data-theme="dark"] body .ec-comments{color:#eef4ff}',
    'html[data-theme="dark"] body .ec-comments .ecc-card{border-color:#3d5a80;background:#111c2e;color:#eef4ff;box-shadow:0 8px 28px rgba(0,0,0,.38)}',
    'html[data-theme="dark"] body .ec-comments h2{color:#ffffff}',
    'html[data-theme="dark"] body .ec-comments .ecc-sub{color:#c7d5ea}',
    'html[data-theme="dark"] body .ec-comments label{color:#e3edfb}',
    'html[data-theme="dark"] body .ec-comments input[type=text],html[data-theme="dark"] body .ec-comments textarea{border-color:#5b7aa6;background:#0b1524;color:#f4f8ff;caret-color:#38bdf8}',
    'html[data-theme="dark"] body .ec-comments input[type=text]::placeholder,html[data-theme="dark"] body .ec-comments textarea::placeholder{color:#a9bdd6;opacity:1}',
    'html[data-theme="dark"] body .ec-comments input[type=text]:focus,html[data-theme="dark"] body .ec-comments textarea:focus{outline:3px solid rgba(56,189,248,.45);border-color:#38bdf8;background:#0d1a2d}',
    'html[data-theme="dark"] body .ec-comments button{background:linear-gradient(135deg,#6C5CE7,#0D9488);color:#ffffff}',
    'html[data-theme="dark"] body .ec-comments button:hover,html[data-theme="dark"] body .ec-comments button:focus-visible{background:#075985;color:#ffffff}',
    'html[data-theme="dark"] body .ec-comments .ecc-msg{color:#dbeafe}',
    'html[data-theme="dark"] body .ec-comments .ecc-list{color:#eef4ff}',
    'html[data-theme="dark"] body .ec-comments .ecc-item{border-color:#365272;background:#16263d;color:#eef4ff}',
    'html[data-theme="dark"] body .ec-comments .ecc-meta{color:#b9cbe2}',
    'html[data-theme="dark"] body .ec-comments .ecc-meta strong,html[data-theme="dark"] body .ec-comments .ecc-text{color:#f4f8ff}',
    'html[data-theme="dark"] body .ec-comments button.ecc-emoji-btn{background:#16263d;color:#e3edfb;border-color:#5b7aa6}',
    'html[data-theme="dark"] body .ec-comments button.ecc-emoji-btn:hover,html[data-theme="dark"] body .ec-comments button.ecc-emoji-btn:focus-visible{background:#1d3352;color:#ffffff}',
    'html[data-theme="dark"] body .ec-comments .ecc-emoji-panel{border-color:#365272;background:#0b1524}',
    'html[data-theme="dark"] body .ec-comments .ecc-emoji-panel button:hover,html[data-theme="dark"] body .ec-comments .ecc-emoji-panel button:focus-visible{background:#1d3352}',
    '@media(max-width:560px){body .ec-comments button[type=submit]{width:100%}body .ec-comments .ecc-msg{display:block;margin:10px 0 0}body .ec-comments .ecc-emoji-panel{grid-template-columns:repeat(6,1fr);max-width:none}}'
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
      '<div class="ecc-tools"><button type="button" class="ecc-emoji-btn" aria-expanded="false" aria-haspopup="true">😊 Add emoji</button></div>' +
      '<div class="ecc-emoji-panel" role="group" aria-label="Emoji picker"></div>' +
      '<div class="ecc-hp" aria-hidden="true"><label>Leave empty<input type="text" class="ecc-website" tabindex="-1" autocomplete="off"></label></div>' +
      '<button type="submit">Send comment</button><span class="ecc-msg" role="status" aria-live="polite"></span>' +
      '</form><div class="ecc-list"></div></div>';
    var footer = document.querySelector('footer.site-footer') || document.querySelector('footer');
    if (footer && footer.parentNode) footer.parentNode.insertBefore(sec, footer);
    else document.body.appendChild(sec);

    var listEl = sec.querySelector('.ecc-list'), msgEl = sec.querySelector('.ecc-msg');

    /* created_at may arrive as ms number, numeric string (D1 TEXT column
       stores Date.now() as text, and new Date("1766...") is Invalid Date),
       seconds, or a "YYYY-MM-DD HH:MM:SS" UTC string. Handle all, and
       show nothing rather than "Invalid Date" if it still cannot parse. */
    function formatDate(v) {
      var d;
      if (typeof v === 'number' || (typeof v === 'string' && /^\d+$/.test(v.trim()))) {
        var n = Number(v);
        if (n > 0 && n < 1e12) n *= 1000; // seconds -> ms
        d = new Date(n);
      } else if (typeof v === 'string') {
        d = new Date(v.replace(' ', 'T') + (/Z$|[+-]\d\d:?\d\d$/.test(v) ? '' : 'Z'));
      }
      return d && !isNaN(d) ? d.toLocaleDateString() : '';
    }

    /* Emoji picker: inserts at the cursor in the comment box. */
    var EMOJIS = ['😊','😀','😂','🙂','😍','🤔','👍','👏','🙏','❤️','🔥','⭐','✅','❌','⚠️','💡','🔧','⚙️','⚡','🏗️','📐','🧮','📚','🎓','💪','🤝','👷','🏭','🔩','🛠️','📈','🎉','😅','😮','👌','💯','🚀','🌍','☀️','💧'];
    var textIn = sec.querySelector('.ecc-text-in');
    var emojiBtn = sec.querySelector('.ecc-emoji-btn');
    var emojiPanel = sec.querySelector('.ecc-emoji-panel');
    EMOJIS.forEach(function (em) {
      var b = document.createElement('button');
      b.type = 'button'; b.textContent = em; b.setAttribute('aria-label', 'Insert emoji ' + em);
      b.addEventListener('click', function () {
        var start = textIn.selectionStart == null ? textIn.value.length : textIn.selectionStart;
        var end = textIn.selectionEnd == null ? start : textIn.selectionEnd;
        textIn.value = (textIn.value.slice(0, start) + em + textIn.value.slice(end)).slice(0, 1000);
        var pos = start + em.length;
        textIn.focus();
        try { textIn.setSelectionRange(pos, pos); } catch (e) {}
      });
      emojiPanel.appendChild(b);
    });
    emojiBtn.addEventListener('click', function () {
      var open = emojiPanel.classList.toggle('open');
      emojiBtn.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
    document.addEventListener('click', function (e) {
      if (!sec.contains(e.target)) {
        emojiPanel.classList.remove('open');
        emojiBtn.setAttribute('aria-expanded', 'false');
      }
    });
    sec.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') {
        emojiPanel.classList.remove('open');
        emojiBtn.setAttribute('aria-expanded', 'false');
      }
    });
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
        var when = document.createElement('span'); when.textContent = formatDate(c.created_at);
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
