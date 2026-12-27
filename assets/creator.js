/* Creator credit: byline, footer credit, Person schema, Share/Cite button.
   EDIT ONLY THE CONFIG BELOW. While `name` is empty this script does nothing. */
(function () {
  var CREATOR = {
    name: "Syed Sufyanuddin",                 // e.g. "Your Full Name"
    jobTitle: "Senior Electrical Engineer",             // e.g. "Electrical Engineer"
    bio: "I love learning every part of engineering and helping other engineers, which is why I created Engineerz CorneR: free, practical tools and notes for engineers and students.",                  // 2-3 sentences: your background and why you built the site
    photo: "",                // optional, e.g. "/assets/me.jpg"
    linkedin: "https://www.linkedin.com/in/syed-sufyanuddin-b106a762",             // e.g. "https://www.linkedin.com/in/yourname"
    github: "",               // optional
    youtube: "",              // optional
    extraProfiles: []         // optional extra URLs
  };
  if (!CREATOR.name) return;

  var SITE = "Engineerz CorneR";
  var ORIGIN = "https://www.engineerzcorner.com";
  var path = location.pathname.replace(/index\.html$/, "");
  var isHome = path === "/" || path === "";
  var aboutUrl = ORIGIN + "/about";

  function el(tag, attrs, html) {
    var e = document.createElement(tag);
    for (var k in (attrs || {})) e.setAttribute(k, attrs[k]);
    if (html) e.innerHTML = html;
    return e;
  }
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return {"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]; }); }

  var sameAs = [CREATOR.linkedin, CREATOR.github, CREATOR.youtube].concat(CREATOR.extraProfiles).filter(Boolean);

  function init() {
    // 0a) EC logo favicon on every page (replaces old bolt icon)
    try {
      var icons = document.querySelectorAll('link[rel~="icon"]');
      if (icons.length) Array.prototype.forEach.call(icons, function (l) { l.setAttribute("type", "image/png"); l.setAttribute("href", "/assets/favicon-32.png"); });
      else document.head.appendChild(el("link", { rel: "icon", type: "image/png", sizes: "32x32", href: "/assets/favicon-32.png" }));
      var touch = document.querySelector('link[rel="apple-touch-icon"]');
      if (touch) touch.setAttribute("href", "/apple-touch-icon.png");
      else document.head.appendChild(el("link", { rel: "apple-touch-icon", sizes: "180x180", href: "/apple-touch-icon.png" }));
    } catch (e) {}
    // 0) Top home bar on inner pages only. The homepage already has its
    // own clean branding header, so adding this bar there duplicates
    // the logo and site name (seen in sir's mobile screenshot).
    // In normal page flow (not fixed), so it pushes content down and
    // can never overlap menus, headings or floating buttons.
    if (!isHome && !document.querySelector(".ec-topbar")) {
      var topbar = el("div", { class: "ec-topbar" },
        '<a class="ec-topbar-home" href="/" aria-label="Go to homepage">' +
        '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 11l9-8 9 8"/><path d="M5 10v10h14V10"/></svg>' +
        '<span>Home</span></a>' +
        '<a class="ec-topbar-name" href="/" aria-label="Engineerz CorneR — home"><img class="ec-logo ec-logo-ring" src="/assets/logo-ec.webp" alt="" width="34" height="34">Engineerz<span>CorneR</span></a>');
      document.body.insertBefore(topbar, document.body.firstChild);
    }
    // Existing site-name words in page headers also go home when pressed.
    var nameEls = document.querySelectorAll('[class*="-nav-word"], .brand, .sf-brand-name, .site-name, .logo-text');
    Array.prototype.forEach.call(nameEls, function (n) {
      if (n.closest && (n.closest("a") || n.closest(".ec-topbar"))) return;
      var txt = (n.textContent || "").replace(/\s+/g, "").toLowerCase();
      if (txt !== "engineerzcorner") return;
      var a = el("a", { href: "/", class: "ec-name-home", "aria-label": "Engineerz CorneR — home" });
      while (n.firstChild) a.appendChild(n.firstChild);
      n.appendChild(a);
    });

    // 1) Person schema (sitewide) so search engines tie the site to the creator's name
    var person = { "@context": "https://schema.org", "@type": "Person", "name": CREATOR.name, "url": aboutUrl, "sameAs": sameAs };
    if (CREATOR.jobTitle) person.jobTitle = CREATOR.jobTitle;
    person.owns = { "@type": "WebSite", "name": SITE, "url": ORIGIN + "/" };
    var ld = el("script", { type: "application/ld+json" });
    ld.textContent = JSON.stringify(person);
    document.head.appendChild(ld);

    // 2) Footer credit
    var links = [];
    if (CREATOR.linkedin) links.push('<a href="' + esc(CREATOR.linkedin) + '" rel="me noopener" target="_blank">LinkedIn</a>');
    if (CREATOR.github) links.push('<a href="' + esc(CREATOR.github) + '" rel="me noopener" target="_blank">GitHub</a>');
    var credit = el("div", { class: "ec-creator-credit" },
      '<img class="ec-logo ec-logo-sm" src="/assets/logo-ec.webp" alt="Engineerz Corner logo" width="22" height="22"> Built by <a href="' + aboutUrl + '" rel="author">' + esc(CREATOR.name) + '</a>' +
      (links.length ? ' &middot; ' + links.join(' &middot; ') : ''));
    var footer = document.querySelector("footer.site-footer") || document.querySelector("footer");
    if (footer) footer.appendChild(credit); else document.body.appendChild(credit);

    // 2b) Owner card before footer (not homepage/about): clear ownership + safe disclaimer
    if (!isHome && !/^\/about\/?$|^\/about\.html$/.test(location.pathname) && !document.querySelector(".ec-owner-card")) {
      var card = el("section", { class: "ec-owner-card", "aria-label": "Website owner" },
        '<div class="ec-owner-eyebrow"><img class="ec-logo" src="/assets/logo-ec.webp" alt="" width="40" height="40"> Engineerz CorneR</div>' +
        '<h2>Created and maintained by ' + esc(CREATOR.name) + '</h2>' +
        '<p class="ec-owner-role">Electrical Engineer</p>' +
        '<p>This website is for learning and quick reference only. Content is collected from general engineering practice and may contain errors. Always verify calculations and designs with official standards, manufacturer data and a qualified engineer before using on real projects. The owner is not responsible for any loss from using this information.</p>' +
        '<div class="ec-owner-actions"><a class="ec-owner-linkedin" href="' + esc(CREATOR.linkedin) + '" rel="me noopener" target="_blank">Connect on LinkedIn</a>' +
        '<a class="ec-owner-about" href="' + aboutUrl + '">About Me</a></div>');
      if (footer && footer.parentNode) footer.parentNode.insertBefore(card, footer);
      else document.body.appendChild(card);
    }

    // 3) Byline + 4) Share/Cite button under the page title (not on the homepage)
    if (!isHome) {
      var h1 = document.querySelector("main h1, article h1, h1");
      if (h1 && !document.querySelector(".ec-byline")) {
        var bar = el("div", { class: "ec-byline" },
          '<span>By <a href="' + aboutUrl + '" rel="author">' + esc(CREATOR.name) + '</a></span>' +
          '<button type="button" class="ec-share" aria-label="Share or cite this page">Share / Cite</button>');
        h1.insertAdjacentElement("afterend", bar);
        var btn = bar.querySelector(".ec-share");
        btn.addEventListener("click", function () {
          var title = document.title.replace(/\s*[—|-]\s*Engineerz.*$/i, "");
          var url = location.origin + location.pathname;
          var cite = title + " — " + SITE + ", by " + CREATOR.name + ". " + url;
          if (navigator.share) {
            navigator.share({ title: title, text: title + " — by " + CREATOR.name, url: url }).catch(function () {});
            return;
          }
          var done = function () { btn.textContent = "Copied!"; setTimeout(function () { btn.textContent = "Share / Cite"; }, 1800); };
          if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(cite).then(done, function () { window.prompt("Copy this citation:", cite); });
          else window.prompt("Copy this citation:", cite);
        });
      }
    }


    // 5) "About the creator" section on the About page
    if (/^\/about\/?$|^\/about\.html$/.test(location.pathname) && CREATOR.bio && !document.querySelector(".ec-about-creator")) {
      var sec = el("section", { class: "ec-about-creator", "aria-label": "About the creator" },
        '<div class="ec-creator-badge"><img class="ec-logo ec-logo-ring" src="/assets/logo-ec.webp" alt="Engineerz CorneR logo" width="84" height="84"><span>Engineerz<span>CorneR</span></span></div>' +
        '<div class="ec-creator-body"><p class="ec-creator-eyebrow">About the creator</p><h2>' + esc(CREATOR.name) + '</h2>' +
        (CREATOR.jobTitle ? '<p class="ec-creator-role">' + esc(CREATOR.jobTitle) + '</p>' : '') +
        '<p class="ec-creator-bio">' + esc(CREATOR.bio) + '</p>' +
        '<div class="ec-creator-actions">' +
        (CREATOR.linkedin ? '<a class="ec-creator-linkedin" href="' + esc(CREATOR.linkedin) + '" rel="me noopener" target="_blank"><svg width="17" height="17" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M4.98 3.5C4.98 4.88 3.87 6 2.5 6S0 4.88 0 3.5 1.12 1 2.5 1s2.48 1.12 2.48 2.5zM.24 8.16h4.52V23H.24zM8.34 8.16h4.33v2.03h.06c.6-1.14 2.08-2.34 4.28-2.34 4.58 0 5.42 3.01 5.42 6.92V23h-4.52v-7.23c0-1.72-.03-3.94-2.4-3.94-2.41 0-2.78 1.88-2.78 3.82V23H8.34z"/></svg>Connect on LinkedIn</a>' : '') +
        '<a class="ec-creator-contact" href="/contact">Contact</a></div></div>');
      var h2 = document.querySelector("main h2, article h2, h2");
      // Insert before the whole first section, not inside its flex
      // .step-head header row (that squeezed the card beside the heading).
      var anchor = h2 && h2.closest ? (h2.closest(".step") || h2.parentNode) : null;
      if (anchor && anchor.parentNode) anchor.parentNode.insertBefore(sec, anchor);
      else if (h2) h2.parentNode.insertBefore(sec, h2);
      else document.body.appendChild(sec);
    }

    // Minimal styles using the site's CSS variables (with fallbacks)
    var st = el("style");
    st.textContent =
      ".ec-topbar{box-sizing:border-box;display:flex;align-items:center;gap:14px;width:100%;min-height:46px;padding:6px 14px;background:#0d2f45;color:#fff;position:relative;z-index:60}" +
      ".ec-topbar *{box-sizing:border-box}" +
      ".ec-topbar-home{display:inline-flex;align-items:center;gap:7px;flex:none;min-height:34px;padding:6px 14px;border-radius:999px;background:#123f5c;border:1px solid rgba(143,216,232,.55);color:#fff;font:700 .86rem/1 system-ui,sans-serif;text-decoration:none}" +
      ".ec-topbar-home:hover{background:#1b5273;color:#fff}" +
      ".ec-topbar-home:focus-visible,.ec-topbar-name:focus-visible,.ec-name-home:focus-visible{outline:2px solid #3fe8e8;outline-offset:2px}" +
      ".ec-logo{border-radius:8px;vertical-align:middle;object-fit:cover;flex:none}.ec-logo-sm{border-radius:5px}.ec-topbar-name{display:inline-flex;align-items:center;gap:9px;color:#fff;font:800 1.02rem/1.2 system-ui,sans-serif;letter-spacing:.01em;text-decoration:none;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}" +
      ".ec-logo-ring{animation:ecLogoRing 2.4s ease-in-out infinite}@keyframes ecLogoRing{0%,100%{box-shadow:0 0 0 0 rgba(34,211,238,0)}50%{box-shadow:0 0 0 4px rgba(34,211,238,.18),0 0 16px rgba(34,211,238,.55)}}@media(prefers-reduced-motion:reduce){.ec-logo-ring{animation:none}}" +
      ".ec-topbar-name span{color:#3fe8e8}" +
      ".ec-topbar-name:hover{color:#fff;text-decoration:underline}" +
      ".ec-name-home{color:inherit;text-decoration:none;cursor:pointer}" +
      "@media(max-width:420px){.ec-topbar{gap:10px;padding:6px 10px}.ec-topbar-home{padding:6px 11px}.ec-topbar-name{font-size:.95rem}}" +
      "@media print{.ec-topbar{display:none}}" +
      ".ec-byline{display:flex;align-items:center;gap:12px;flex-wrap:wrap;margin:6px 0 16px;font-size:.9rem;color:#e8f1f8;background:#123a52;padding:6px 12px;border-radius:999px;width:fit-content;max-width:100%}" +
      ".ec-byline a{color:inherit;text-decoration:underline}.ec-creator-credit a{color:var(--blue,#2b6cb0);text-decoration:none}" +
      ".ec-byline a:hover,.ec-creator-credit a:hover{text-decoration:underline}" +
      ".ec-share{font:inherit;font-size:.82rem;cursor:pointer;padding:4px 12px;border-radius:999px;border:1px solid var(--line,#ccc);background:#123a52;color:#fff;border-color:rgba(255,255,255,.35)}" +
      ".ec-share:hover{background:#1b5273;color:#fff}" +
      ".ec-about-creator{box-sizing:border-box;position:relative;overflow:hidden;display:flex;gap:22px;align-items:center;margin:24px 0;padding:28px;border-radius:20px;color:#eef6fb;background:radial-gradient(420px 220px at 8% 0%,rgba(63,232,232,.28),transparent 60%),radial-gradient(380px 240px at 100% 110%,rgba(108,92,231,.42),transparent 60%),linear-gradient(150deg,#0d2f45,#12142a 72%);border:1px solid rgba(63,232,232,.4);box-shadow:0 16px 38px rgba(13,47,69,.32)}" +
      ".ec-about-creator *{box-sizing:border-box}.ec-creator-badge{flex:none;text-align:center}.ec-creator-badge img{width:84px;height:84px;border-radius:20px;object-fit:cover;display:block;margin:0 auto 10px;border:1px solid rgba(143,216,232,.5)}.ec-creator-badge>span{font:800 .92rem/1.2 system-ui,sans-serif;color:#fff}.ec-creator-badge>span span{color:#3fe8e8}" +
      ".ec-creator-body{min-width:0}.ec-creator-eyebrow{margin:0 0 6px;font:700 .7rem/1.3 system-ui,sans-serif;letter-spacing:.2em;text-transform:uppercase;color:#8fd8e8}.ec-about-creator h2{margin:0;font-size:1.65rem;line-height:1.15;color:#fff}.ec-creator-role{display:inline-block;margin:10px 0 0;padding:5px 12px;border-radius:999px;background:rgba(63,232,232,.14);border:1px solid rgba(63,232,232,.45);color:#bff3f3;font:700 .8rem/1.3 system-ui,sans-serif}.ec-creator-bio{margin:14px 0 0;line-height:1.65;color:#d7e7f0}" +
      ".ec-creator-actions{display:flex;gap:10px;flex-wrap:wrap;margin-top:18px}.ec-creator-actions a{display:inline-flex;align-items:center;gap:8px;min-height:44px;padding:10px 18px;border-radius:999px;font:700 .92rem/1 system-ui,sans-serif;text-decoration:none}.ec-creator-linkedin{background:#0a66c2;color:#fff;box-shadow:0 8px 20px rgba(10,102,194,.4)}.ec-creator-linkedin:hover{background:#0958a6;color:#fff}.ec-creator-contact{border:1px solid rgba(255,255,255,.55);color:#fff}.ec-creator-contact:hover{background:rgba(255,255,255,.12);color:#fff}.ec-creator-actions a:focus-visible{outline:2px solid #3fe8e8;outline-offset:2px}" +
      "@media(max-width:560px){.ec-about-creator{flex-direction:column;align-items:flex-start;gap:16px;padding:22px}.ec-creator-badge{display:flex;align-items:center;gap:12px;text-align:left}.ec-creator-badge img{width:60px;height:60px;margin:0;border-radius:15px}.ec-about-creator h2{font-size:1.4rem}.ec-creator-actions a{flex:1;justify-content:center}}" +
      ".ec-creator-credit{margin-top:8px;font-size:.85rem;color:var(--ink-dim,#666);text-align:center}" +
      ".ec-owner-card{box-sizing:border-box;max-width:880px;margin:28px auto;padding:22px;border-radius:16px;background:radial-gradient(420px 220px at 8% 0%,rgba(63,232,232,.25),transparent 60%),linear-gradient(150deg,#0d2f45,#12142a 75%);color:#eef6fb;border:1px solid rgba(63,232,232,.4);box-shadow:0 14px 34px rgba(13,47,69,.3)}" +
      ".ec-owner-card *{box-sizing:border-box}.ec-owner-eyebrow{display:flex;align-items:center;gap:10px;font-size:.72rem;letter-spacing:.18em;text-transform:uppercase;color:#8fd8e8;font-weight:700}" +
      ".ec-owner-card h2{margin:6px 0 2px;font-size:1.35rem;line-height:1.25;color:#fff}.ec-owner-role{margin:0 0 10px;color:#b9d4e4;font-weight:600}" +
      ".ec-owner-card p{line-height:1.55;color:#d7e7f0}.ec-owner-actions{display:flex;gap:10px;flex-wrap:wrap;margin-top:16px}" +
      ".ec-owner-actions a{display:inline-block;padding:10px 16px;border-radius:999px;font-weight:700;text-decoration:none}" +
      ".ec-owner-linkedin{background:#0a66c2;color:#fff}.ec-owner-linkedin:hover{background:#0958a6;color:#fff}" +
      ".ec-owner-about{border:1px solid rgba(255,255,255,.55);color:#fff}.ec-owner-about:hover{background:rgba(255,255,255,.12);color:#fff}" +
      "@media(max-width:640px){.ec-owner-card{margin:22px 14px;padding:18px}.ec-owner-card h2{font-size:1.2rem}}";
    document.head.appendChild(st);
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init); else init();

  // Site-wide visitor comments (owner approval before anything shows).
  if (!/^\/404/.test(location.pathname) && !document.querySelector('script[src="/assets/comments.js"]')) {
    var cs = document.createElement("script");
    cs.src = "/assets/comments.js";
    cs.defer = true;
    document.head.appendChild(cs);
  }
})();

/* Cookie consent banner (AdSense/GA): accept or reject, choice remembered. */
(function () {
  try {
    if (localStorage.getItem("ec-cookie-consent")) return;
  } catch (e) { return; }
  function show() {
    if (document.getElementById("ec-cookie-bar")) return;
    var bar = document.createElement("div");
    bar.id = "ec-cookie-bar";
    bar.setAttribute("role", "region");
    bar.setAttribute("aria-label", "Cookie consent");
    bar.style.cssText = "position:fixed;left:12px;right:12px;bottom:12px;z-index:99990;max-width:640px;margin:0 auto;background:#0b2e3d;color:#eaf6f8;border:1px solid #1b6f82;border-radius:14px;padding:14px 16px;font:14px/1.5 system-ui,sans-serif;box-shadow:0 8px 30px rgba(0,0,0,.35)";
    bar.innerHTML = '<p style="margin:0 0 10px">We use cookies for analytics and ads. Accept or reject non-essential cookies. See our <a href="/privacy-policy" style="color:#5eead4;text-decoration:underline">Privacy Policy</a>.</p>' +
      '<div style="display:flex;gap:10px;flex-wrap:wrap">' +
      '<button id="ec-cookie-accept" style="flex:1;min-height:44px;border:0;border-radius:10px;background:#14b8a6;color:#04202b;font-weight:700;cursor:pointer">Accept</button>' +
      '<button id="ec-cookie-reject" style="flex:1;min-height:44px;border:1px solid #5eead4;border-radius:10px;background:transparent;color:#eaf6f8;font-weight:700;cursor:pointer">Reject</button></div>';
    document.body.appendChild(bar);
    function choose(v) {
      try { localStorage.setItem("ec-cookie-consent", v); } catch (e) {}
      if (typeof gtag === "function") gtag("consent", "update", {
        ad_storage: v === "accepted" ? "granted" : "denied",
        ad_user_data: v === "accepted" ? "granted" : "denied",
        ad_personalization: v === "accepted" ? "granted" : "denied",
        analytics_storage: v === "accepted" ? "granted" : "denied"
      });
      if (v === "rejected") window["ga-disable-G-XD2HFL7ZME"] = true;
      bar.remove();
    }
    document.getElementById("ec-cookie-accept").onclick = function () { choose("accepted"); };
    document.getElementById("ec-cookie-reject").onclick = function () { choose("rejected"); };
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", show);
  else show();
})();
