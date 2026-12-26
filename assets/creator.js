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
      var sec = el("section", { class: "ec-about-creator" },
        (CREATOR.photo ? '<img src="' + esc(CREATOR.photo) + '" alt="' + esc(CREATOR.name) + '" width="96" height="96">' : '') +
        '<div><h2>About the creator</h2><p><strong>' + esc(CREATOR.name) + '</strong>' + (CREATOR.jobTitle ? ' &mdash; ' + esc(CREATOR.jobTitle) : '') + '</p><p>' + esc(CREATOR.bio) + '</p>' +
        (links.length ? '<p>' + links.join(' &middot; ') + '</p>' : '') + '</div>');
      var h2 = document.querySelector("main h2, article h2, h2");
      // Insert before the whole first section, not inside its flex
      // .step-head header row (that squeezed the card beside the heading).
      var anchor = h2 && h2.closest ? (h2.closest(".step") || h2.parentNode) : null;
      if (anchor && anchor.parentNode) anchor.parentNode.insertBefore(sec, anchor);
      else if (h2) h2.parentNode.insertBefore(sec, h2);
      else document.body.appendChild(sec);
    }


    // 6) EC mascots know the full site: page-aware guide.
    // Homepage: upgrade the hero guide. Inner pages: compact in-flow
    // card under the top bar (pushes content down, never floats, so it
    // cannot overlap menus or floating buttons on mobile).
    try { ecGuide(); } catch (e) {}
    function ecGuide() {
      if (/^\/(admin|404)/.test(path)) return;
      var title = (document.title || "").replace(/\s*[—|-]\s*Engineerz.*$/i, "").trim();
      var seg = path.replace(/\.html$/, "").split("/").filter(Boolean);
      var last = seg.length ? seg[seg.length - 1] : "";
      var disc = { electrical:"Electrical", mechanical:"Mechanical", hvac:"HVAC", civil:"Civil", automation:"Automation", process:"Process", solar:"Solar", pm:"Project Management", general:"General", "study-abroad":"Study Abroad", interview:"Interview" };
      var sym = { electrical:"/electrical/symbol-library", mechanical:"/mechanical/symbols", hvac:"/hvac/symbols", civil:"/civil/symbols", automation:"/automation/symbols", process:"/process/symbols", solar:"/solar/symbols" };
      var games = ["games","fault-finder","defect-finder","escape-room","coordination-puzzle","hvac-doctor","panel-doctor","machine-fixer","megger-call","load-stack","lux-planner","purge-run","signal-chain","symbol-match","tune-the-tank","quickfire"];
      var calcWords = /(calculator|sizing|estimator|converter|checker|selector|planner|generator|finder|scaling|conversion|capacity|pressure-drop|voltage-drop|short-circuit|cable|duct|beam|column|footing|slab|staircase|grade-slope|trench|rebar|evm|rfi|task-tracker|team-directory|meeting|change-order|permit|glossary|incoterms|notes|guides|comparisons|symbols|symbol-library)$/;
      var G;
      if (isHome) G = { name:"Your EC guides — full site", tips:[
        "Welcome! We know the full site: posts, calculators, formulas, quiz, 3D Lab, games and learning paths.",
        "Start with a calculator, then read the matching post to understand the result.",
        "Daily habit: 5-question quiz, flashcards and one formula. Small daily, strong engineer.",
        "Try the 3D Lab — operate panels, transformer, motor and more, safely for learning.",
        "Symbols confusing? Every discipline has a symbol library. We will point you there."],
        links:[["Posts","/posts/"],["Calculators","/calculators"],["Formulas","/formulas"],["3D Lab","/3d-lab/"],["Quiz","/quiz"],["Games","/games"],["Learning","/learning-paths"]] };
      else if (seg[0] === "3d-lab") G = { name:"EC guides — 3D Lab", tips:[
        "You are in the 3D Lab" + (title ? ": " + title + "." : ".") + " Drag to rotate, scroll or pinch to zoom.",
        "Use Learn mode first, then Operate mode. Watch the interlocks — wrong sequence will block, like real equipment.",
        "Learning only: never operate real equipment from this model. Follow site procedure and a qualified engineer.",
        "After the model, test yourself in the Daily Quiz or read the matching post."],
        links:[["All 3D models","/3d-lab/"],["Posts","/posts/"],["Quiz","/quiz"],["Calculators","/calculators"]] };
      else if (seg[0] === "posts" && seg.length > 1) G = { name:"EC guides — Post", tips:[
        "Reading: " + (title || "this post") + ". Check the worked example and the common mistakes section.",
        "Want numbers? Open the matching calculator and try your own values.",
        "Formula used here? Find it fast in Formula Finder, then save it in My Tools.",
        "Finish with the Daily Quiz to make it stick."],
        links:[["All posts","/posts/"],["Calculators","/calculators"],["Formulas","/formulas"],["Quiz","/quiz"]] };
      else if (path === "/posts/" || path === "/posts") G = { name:"EC guides — Posts", tips:[
        "All engineering posts are here. Search by topic, or start from your discipline hub.",
        "Read one post, then do its calculator. Reading plus practice stays in memory.",
        "New here? Learning Paths give a step-by-step order."],
        links:[["Calculators","/calculators"],["Learning Paths","/learning-paths"],["Quiz","/quiz"],["3D Lab","/3d-lab/"]] };
      else if (last === "formulas") G = { name:"EC guides — Formula Finder", tips:[
        "Search a formula by name or symbol. Then open its calculator to practice with numbers.",
        "Learn what each letter means before memorizing. Units tell the story.",
        "Daily: pick one formula and one quiz question."],
        links:[["Calculators","/calculators"],["Quiz","/quiz"],["Flashcards","/flashcards"],["Posts","/posts/"]] };
      else if (last === "quiz" || last === "flashcards" || last === "quickfire") G = { name:"EC guides — Daily practice", tips:[
        "Daily practice: quiz, flashcards and quickfire keep your streak alive.",
        "Wrong answer? Read the explanation, then open the matching post.",
        "Five questions daily beats fifty once a month."],
        links:[["Daily Quiz","/quiz"],["Flashcards","/flashcards"],["Quickfire","/quickfire"],["Learning Paths","/learning-paths"]] };
      else if (games.indexOf(last) > -1) G = { name:"EC guides — Games", tips:[
        "Games train fault-finding. Think like a site engineer: symptom, cause, check, fix.",
        "Stuck? The matching post and symbol library usually hold the clue.",
        "After playing, try the same equipment in the 3D Lab."],
        links:[["All games","/games"],["3D Lab","/3d-lab/"],["Posts","/posts/"],["Quiz","/quiz"]] };
      else if (last === "learning-paths" || seg[0] === "notes" || seg[0] === "interview") G = { name:"EC guides — Learning", tips:[
        "Follow the path in order: read, calculate, then test. Do not skip the practice step.",
        "Interview pages: answer aloud in your own words, like a real interview.",
        "Track progress daily with the quiz and flashcards."],
        links:[["Learning Paths","/learning-paths"],["Notes","/notes/"],["Interview","/interview/"],["Quiz","/quiz"]] };
      else if (/symbol/.test(last)) G = { name:"EC guides — Symbols", tips:[
        "Symbols page: search the symbol, learn its name, then find it in a real drawing.",
        "Try Symbol Match game to memorize faster.",
        "Each discipline has its own library — electrical, HVAC, process and more."],
        links:[["Symbol Match","/symbol-match"],["Games","/games"],["Posts","/posts/"],["Formulas","/formulas"]] };
      else if (last === "calculators" || calcWords.test(last) || document.querySelector('input[type="number"]')) G = { name:"EC guides — Calculator / Tool", tips:[
        last === "calculators" ? "All calculators are here. Pick your discipline, check units first — most wrong answers are unit mistakes." : "You are on a calculator" + (title ? ": " + title + "." : ".") + " Check units first — most wrong answers are unit mistakes.",
        "Change one input at a time and watch the result. That is how you learn the formula.",
        "Quick reference only: verify final design with standards, manufacturer data and a qualified engineer.",
        "Save tools you use often in My Tools."],
        links:[["All calculators","/calculators"],["Formulas","/formulas"],["My Tools","/my-tools"],["Posts","/posts/"]] };
      else if (disc[seg[0]] && seg.length === 1) G = { name:"EC guides — " + disc[seg[0]], tips:[
        "Welcome to " + disc[seg[0]] + ". Here you get posts, calculators, symbols and guides for this discipline.",
        "Best order: read a post, try a calculator, check symbols, then quiz.",
        "Save your daily tools in My Tools."],
        links:[["Calculators","/calculators"],["Posts","/posts/"]].concat(sym[seg[0]] ? [["Symbols", sym[seg[0]]]] : []).concat([["Quiz","/quiz"]]) };
      else if (disc[seg[0]]) G = { name:"EC guides — " + disc[seg[0]], tips:[
        "You are in " + disc[seg[0]] + (title ? ": " + title + "." : "."),
        "Cross-check with the discipline symbols and formulas before using any value.",
        "Related learning: posts, calculators and the Daily Quiz."],
        links:[["Calculators","/calculators"],["Formulas","/formulas"]].concat(sym[seg[0]] ? [["Symbols", sym[seg[0]]]] : []).concat([["Posts","/posts/"]]) };
      else if (/^\/(about|contact|privacy-policy|terms)/.test(path)) G = { name:"EC guides — About this site", tips:[
        "This site is for learning and quick reference. Always verify with official standards before real project use.",
        "Found a mistake? Contact page — corrections make the site better for everyone.",
        "Start exploring: calculators, posts, 3D Lab and daily quiz."],
        links:[["Contact","/contact"],["Calculators","/calculators"],["3D Lab","/3d-lab/"],["Posts","/posts/"]] };
      else G = { name:"Your EC guides", tips:[
        "We know the full site: posts, calculators, formulas, quiz, 3D Lab, games, symbols and learning paths.",
        "Tell us where you are by opening a section — our tip changes with the page.",
        "Daily habit: one quiz, one formula, one post."],
        links:[["Posts","/posts/"],["Calculators","/calculators"],["Formulas","/formulas"],["3D Lab","/3d-lab/"],["Quiz","/quiz"]] };

      function wire(tipEl, linksEl, nextBtn) {
        var i = 0;
        tipEl.textContent = G.tips[0];
        if (linksEl) {
          linksEl.innerHTML = G.links.map(function (l) { return '<a href="' + l[1] + '">' + l[0] + "</a>"; }).join("") +
            '<button type="button" class="ec-guide-next">Next tip</button>';
          nextBtn = linksEl.querySelector(".ec-guide-next");
        }
        if (nextBtn) nextBtn.addEventListener("click", function () { i = (i + 1) % G.tips.length; tipEl.textContent = G.tips[i]; });
      }
      var home = document.querySelector(".ec-guide");
      if (isHome && home) {
        var nm = home.querySelector(".ec-guide-name"); if (nm) nm.textContent = G.name;
        wire(home.querySelector(".ec-guide-bubble"), home.querySelector(".ec-guide-links"), null);
        return;
      }
      if (isHome || document.querySelector(".ec-mini-guide")) return;
      try { if (sessionStorage.getItem("ecGuideClosed") === "1") return; } catch (e) {}
      var card = el("section", { class: "ec-mini-guide", "aria-label": "EC mascots guide" },
        '<img src="/assets/ec-mascots.webp" alt="EC mascots — boy and girl engineers" width="520" height="594" loading="lazy" decoding="async">' +
        '<div class="ec-mini-body"><div class="ec-mini-name">' + esc(G.name) + "</div>" +
        '<div class="ec-mini-bubble" aria-live="polite"></div>' +
        '<div class="ec-mini-links"></div></div>' +
        '<button type="button" class="ec-mini-close" aria-label="Hide EC guide">×</button>');
      var bar = document.querySelector(".ec-topbar");
      if (bar && bar.parentNode) bar.parentNode.insertBefore(card, bar.nextSibling);
      else document.body.insertBefore(card, document.body.firstChild);
      wire(card.querySelector(".ec-mini-bubble"), card.querySelector(".ec-mini-links"), null);
      card.querySelector(".ec-mini-close").addEventListener("click", function () {
        card.remove();
        try { sessionStorage.setItem("ecGuideClosed", "1"); } catch (e) {}
      });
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
      ".ec-about-creator{display:flex;gap:18px;align-items:flex-start;margin:20px 0;padding:18px;border:1px solid var(--line,#ccc);border-radius:12px}.ec-about-creator img{border-radius:50%;object-fit:cover;flex:none}.ec-about-creator h2{margin:0 0 6px}.ec-about-creator p{margin:4px 0}" +
      ".ec-creator-credit{margin-top:8px;font-size:.85rem;color:var(--ink-dim,#666);text-align:center}" +
      ".ec-owner-card{box-sizing:border-box;max-width:880px;margin:28px auto;padding:22px;border-radius:16px;background:#0d2f45;color:#eef6fb;border:1px solid rgba(63,232,232,.35);box-shadow:0 8px 24px rgba(0,0,0,.18)}" +
      ".ec-owner-card *{box-sizing:border-box}.ec-owner-eyebrow{display:flex;align-items:center;gap:10px;font-size:.72rem;letter-spacing:.18em;text-transform:uppercase;color:#8fd8e8;font-weight:700}" +
      ".ec-owner-card h2{margin:6px 0 2px;font-size:1.35rem;line-height:1.25;color:#fff}.ec-owner-role{margin:0 0 10px;color:#b9d4e4;font-weight:600}" +
      ".ec-owner-card p{line-height:1.55;color:#d7e7f0}.ec-owner-actions{display:flex;gap:10px;flex-wrap:wrap;margin-top:16px}" +
      ".ec-owner-actions a{display:inline-block;padding:10px 16px;border-radius:999px;font-weight:700;text-decoration:none}" +
      ".ec-owner-linkedin{background:#0a66c2;color:#fff}.ec-owner-linkedin:hover{background:#0958a6;color:#fff}" +
      ".ec-owner-about{border:1px solid rgba(255,255,255,.55);color:#fff}.ec-owner-about:hover{background:rgba(255,255,255,.12);color:#fff}" +
      "@media(max-width:640px){.ec-owner-card{margin:22px 14px;padding:18px}.ec-owner-card h2{font-size:1.2rem}}" +

      ".ec-mini-guide{box-sizing:border-box;display:flex;gap:12px;align-items:center;max-width:880px;margin:12px auto;padding:10px 14px;background:#0d2f45;color:#eef6fb;border:1px solid rgba(63,232,232,.4);border-radius:16px;position:relative}" +
      ".ec-mini-guide *{box-sizing:border-box}.ec-mini-guide img{width:58px;height:auto;flex:none;border-radius:10px;display:block}" +
      ".ec-mini-body{min-width:0;flex:1}.ec-mini-name{font:800 .68rem/1.2 system-ui,sans-serif;letter-spacing:.14em;text-transform:uppercase;color:#3fe8e8;margin-bottom:5px}" +
      ".ec-mini-bubble{background:#fff;color:#003d4c;border-radius:12px;padding:8px 11px;font:600 .88rem/1.45 system-ui,sans-serif}" +
      ".ec-mini-links{display:flex;flex-wrap:wrap;gap:7px;margin-top:9px}.ec-mini-links a,.ec-mini-links .ec-guide-next{display:inline-flex;align-items:center;min-height:34px;padding:6px 12px;border-radius:999px;font:800 .78rem system-ui,sans-serif;text-decoration:none;border:1px solid rgba(63,232,232,.55);color:#dffafa;background:rgba(63,232,232,.12);cursor:pointer}" +
      ".ec-mini-links a:hover,.ec-mini-links .ec-guide-next:hover{background:#3fe8e8;color:#003d4c}" +
      ".ec-mini-close{flex:none;align-self:flex-start;width:30px;height:30px;border-radius:50%;border:1px solid rgba(255,255,255,.4);background:transparent;color:#fff;font-size:18px;line-height:1;cursor:pointer}" +
      "@media(max-width:640px){.ec-mini-guide{margin:10px 12px;padding:10px}.ec-mini-guide img{width:48px}.ec-mini-bubble{font-size:.83rem}}" +
      "@media(max-width:360px){.ec-mini-guide img{width:42px}.ec-mini-links a,.ec-mini-links .ec-guide-next{padding:6px 9px}}" +
      "@media print{.ec-mini-guide{display:none}}" +
      "";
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
