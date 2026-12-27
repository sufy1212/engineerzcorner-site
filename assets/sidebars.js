(function(){var ICONS={bolt:'<svg viewBox="0 0 24 24" fill="none" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M13 2 3 14h7l-1 8 10-12h-7l1-8z"/></svg>',cog:'<svg viewBox="0 0 24 24" fill="none" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"/></svg>',snow:'<svg viewBox="0 0 24 24" fill="none" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="12" y1="2" x2="12" y2="22"/><line x1="4" y1="7" x2="20" y2="17"/><line x1="4" y1="17" x2="20" y2="7"/></svg>',cpu:'<svg viewBox="0 0 24 24" fill="none" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="6" y="6" width="12" height="12" rx="1"/><line x1="9" y1="2" x2="9" y2="6"/><line x1="15" y1="2" x2="15" y2="6"/><line x1="9" y1="18" x2="9" y2="22"/><line x1="15" y1="18" x2="15" y2="22"/><line x1="2" y1="9" x2="6" y2="9"/><line x1="2" y1="15" x2="6" y2="15"/><line x1="18" y1="9" x2="22" y2="9"/><line x1="18" y1="15" x2="22" y2="15"/></svg>',building:'<svg viewBox="0 0 24 24" fill="none" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="4" y="2" width="16" height="20" rx="1"/><line x1="9" y1="6" x2="9" y2="6"/><line x1="9" y1="10" x2="9" y2="10"/><line x1="9" y1="14" x2="9" y2="14"/><line x1="15" y1="6" x2="15" y2="6"/><line x1="15" y1="10" x2="15" y2="10"/><line x1="15" y1="14" x2="15" y2="14"/><line x1="9" y1="22" x2="9" y2="18"/><line x1="15" y1="22" x2="15" y2="18"/></svg>',wrench:'<svg viewBox="0 0 24 24" fill="none" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M14.7 6.3a4 4 0 1 0-5.4 5.4L2 19l3 3 7.3-7.3a4 4 0 0 0 5.4-5.4l-3.14 3.14-2.83-2.83z"/></svg>',clipboard:'<svg viewBox="0 0 24 24" fill="none" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="5" y="4" width="14" height="17" rx="1.5"/><path d="M9 4V2h6v2"/><line x1="8" y1="10" x2="16" y2="10"/><line x1="8" y1="14" x2="16" y2="14"/></svg>',doc:'<svg viewBox="0 0 24 24" fill="none" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/></svg>',book:'<svg viewBox="0 0 24 24" fill="none" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/></svg>',cards:'<svg viewBox="0 0 24 24" fill="none" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="6" width="14" height="12" rx="1.5"/><path d="M8 6V4.5A1.5 1.5 0 0 1 9.5 3H20a1.5 1.5 0 0 1 1.5 1.5V15a1.5 1.5 0 0 1-1.5 1.5H18"/></svg>',info:'<svg viewBox="0 0 24 24" fill="none" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><line x1="12" y1="16" x2="12" y2="12"/><line x1="12" y1="8" x2="12" y2="8"/></svg>'},exploreLinks=[["Electrical","/electrical/","bolt"],["Mechanical","/mechanical/","cog"],["HVAC","/hvac/","snow"],["Automation","/automation/","cpu"],["Civil","/civil/","building"],["General Tools","/general/","wrench"],["Project Management","/pm/","clipboard"]],popularLinks=[["Latest Posts","/posts/","doc"],["Notes & Study Guides","/notes/","book"],["Flashcards","/flashcards","cards"],["Quickfire (game)","/quickfire","cards"],["Technical Games","/games","cards"],["About Engineerz Corner","/about","info"]],tips=["1 HP equals roughly 746 watts \u2014 handy when sizing motors from nameplate kW.","A 3% voltage drop is the common design limit for branch circuits, 5% for the full feeder-to-load run.","NPSH available must exceed NPSH required with margin \u2014 running too close invites pump cavitation.","Copper's resistance rises about 0.4% per \xB0C \u2014 derate ampacity for hot enclosures.","For ducted air, doubling velocity roughly quadruples the friction loss \u2014 keep runs generously sized.","Bolt preload, not thread friction, does most of the work resisting joint separation.","PID derivative action reacts to rate of change \u2014 it's the term most often disabled on noisy signals."],DAILY_QUIZ=[{q:"A motor's nameplate says 1 HP. Roughly how many watts is that?",opts:["100 W","350 W","746 W","1500 W"],a:2,note:"1 HP \u2248 746 W \u2014 the classic conversion for sizing motors from nameplate ratings."},{q:"What's the typical max voltage drop limit for a branch circuit?",opts:["1%","3%","10%","15%"],a:1,note:"3% is the common limit for branch circuits (5% for the full feeder-to-load run)."},{q:"Running a pump with too little NPSH margin risks what?",opts:["Overheating","Cavitation","Overvoltage","Corrosion"],a:1,note:"NPSH available must exceed NPSH required with margin, or you invite cavitation."},{q:"In a control loop, what does the derivative term respond to?",opts:["Steady-state error","Rate of change","Total accumulated error","Setpoint value"],a:1,note:"Derivative action reacts to rate of change \u2014 often disabled on noisy signals."},{q:"Doubling air velocity in a duct roughly does what to friction loss?",opts:["Doubles it","Halves it","Quadruples it","No effect"],a:2,note:"Friction loss scales with velocity squared \u2014 doubling velocity roughly quadruples it."},{q:"What mainly resists a bolted joint from separating under load?",opts:["Thread friction","Bolt preload","Nut hardness","Washer size"],a:1,note:"Preload \u2014 the clamping tension in the bolt \u2014 does most of the work, not thread friction."},{q:"Copper's electrical resistance as temperature rises does what?",opts:["Decreases","Stays flat","Increases \u2248 0.4%/\xB0C","Increases \u2248 4%/\xB0C"],a:2,note:"Roughly 0.4% per \xB0C \u2014 a reason to derate ampacity in hot enclosures."},{q:"Which unit is a measure of reactive power?",opts:["kW","kVA","kVAR","kWh"],a:2,note:"kVAR is reactive power; kW is real power, kVA is apparent power."}],FLASH_TERMS=[{t:"NPSH",d:"Net Positive Suction Head \u2014 the pressure margin available above a fluid's vapor pressure at the pump suction, preventing cavitation."},{t:"THD",d:"Total Harmonic Distortion \u2014 a measure of how much a waveform deviates from a pure sine due to harmonic content."},{t:"Cv",d:"Flow coefficient of a control valve \u2014 the flow rate (US gpm of water) that produces a 1 psi pressure drop across the valve."},{t:"RACI",d:"Responsible, Accountable, Consulted, Informed \u2014 a matrix used to clarify roles on project tasks."},{t:"EVM",d:"Earned Value Management \u2014 a project control method comparing planned, earned, and actual cost/schedule performance."},{t:"ANSI 50/51",d:"Protective relay device numbers for instantaneous (50) and time-delayed (51) overcurrent protection."},{t:"Cavitation",d:"Formation and collapse of vapor bubbles in a liquid due to local pressure dropping below vapor pressure \u2014 damages pump impellers."},{t:"Nut Factor (K)",d:"An empirical constant relating applied bolt torque to achieved clamping preload, accounting for friction."},{t:"COP",d:"Coefficient of Performance \u2014 ratio of useful heating/cooling output to work input for a heat pump or chiller."},{t:"Busbar Withstand",d:"A busbar's ability to survive the thermal and electrodynamic (mechanical) stresses of a short-circuit fault current."}];function todayKey(){return new Date().toISOString().slice(0,10)}function seededIndex(len){var day=Math.floor(Date.now()/864e5);return day%len}function buildQuizCard(){var c=cardShell("Daily Challenge","60-Second Quiz"),item=DAILY_QUIZ[seededIndex(DAILY_QUIZ.length)],answeredKey="ec_quiz_"+todayKey(),qEl=el("p","ec-quiz-q",item.q),optWrap=el("div","ec-quiz-opts"),noteEl=el("p","ec-quiz-note",item.note);noteEl.style.display="none";var streakEl=el("div","ec-quiz-streak");function renderStreak(){var streak=0;try{streak=parseInt(localStorage.getItem("ec_quiz_streak")||"0",10)}catch{}streakEl.textContent=streak>0?"\u{1F525} "+streak+"-day streak":"Answer today to start a streak"}function lockIn(pickedIdx,btns2){btns2.forEach(function(b,i){b.disabled=!0,i===item.a?b.classList.add("ec-quiz-opt--correct"):i===pickedIdx&&b.classList.add("ec-quiz-opt--wrong")}),noteEl.style.display="block";try{var lastDate=localStorage.getItem("ec_quiz_last"),streak=parseInt(localStorage.getItem("ec_quiz_streak")||"0",10),yesterday=new Date(Date.now()-864e5).toISOString().slice(0,10);streak=lastDate===yesterday?streak+1:1,localStorage.setItem("ec_quiz_streak",String(streak)),localStorage.setItem("ec_quiz_last",todayKey()),localStorage.setItem(answeredKey,String(pickedIdx))}catch{}renderStreak()}var already=null;try{already=localStorage.getItem(answeredKey)}catch{}var btns=item.opts.map(function(optText,i){var b=el("button","ec-quiz-opt",optText);return b.type="button",b.addEventListener("click",function(){lockIn(i,btns)}),optWrap.appendChild(b),b});return already!==null?lockIn(parseInt(already,10),btns):renderStreak(),c.body.appendChild(qEl),c.body.appendChild(optWrap),c.body.appendChild(noteEl),c.body.appendChild(streakEl),c.card}function buildFlashcardCard(){var c=cardShell("Around The Site","Flashcard Flip"),idx=Math.floor(Math.random()*FLASH_TERMS.length),flipped=!1,face=el("div","ec-flip-face"),termEl=el("div","ec-flip-term"),hintEl=el("div","ec-flip-hint","Tap to reveal");face.appendChild(termEl),face.appendChild(hintEl);var actions=el("div","ec-flip-actions"),shuffleBtn=el("button","ec-flip-btn","Shuffle");shuffleBtn.type="button";var moreLink=el("a","ec-flip-btn ec-flip-btn--link","All flashcards \u2192");moreLink.href="/flashcards";function render(){var item=FLASH_TERMS[idx];flipped?(termEl.textContent=item.d,termEl.className="ec-flip-def",hintEl.textContent="Tap for term"):(termEl.textContent=item.t,termEl.className="ec-flip-term",hintEl.textContent="Tap to reveal")}return face.addEventListener("click",function(){flipped=!flipped,render()}),shuffleBtn.addEventListener("click",function(e){e.stopPropagation();for(var next=idx;next===idx;)next=Math.floor(Math.random()*FLASH_TERMS.length);idx=next,flipped=!1,render()}),actions.appendChild(shuffleBtn),actions.appendChild(moreLink),render(),c.body.appendChild(face),c.body.appendChild(actions),c.card}function el(tag,className,text){var e=document.createElement(tag);return className&&(e.className=className),text!==void 0&&(e.textContent=text),e}function cardShell(eyebrow,title){var card=el("div","ec-card"),head=el("div","ec-card__head");head.appendChild(el("div","ec-card__eyebrow",eyebrow)),head.appendChild(el("div","ec-card__title",title)),card.appendChild(head);var body=el("div","ec-card__body");return card.appendChild(body),{card,body}}function buildLinkList(items){var ul=el("ul","ec-list");return items.forEach(function(item){var li=document.createElement("li"),a=el("a",null);a.href=item[1];var iconSpan=document.createElement("span");iconSpan.innerHTML=ICONS[item[2]]||"",a.appendChild(iconSpan),a.appendChild(document.createTextNode(item[0])),li.appendChild(a),ul.appendChild(li)}),ul}function buildNavCard(){var c=cardShell("Site Map","Explore Disciplines");return c.body.appendChild(buildLinkList(exploreLinks)),c.card}function buildPopularCard(){var c=cardShell("Around The Site","Popular");return c.body.appendChild(buildLinkList(popularLinks)),c.card}function buildTipCard(){var c=cardShell("Daily Tip","Engineering Fact"),p=el("p","ec-tip",tips[Math.floor(Math.random()*tips.length)]);return c.body.appendChild(p),c.card}var units={Length:{mm:1,cm:10,m:1e3,in:25.4,ft:304.8},Pressure:{kPa:1,bar:100,psi:6.89476,MPa:1e3},Torque:{"N\xB7m":1,"lb\xB7ft":1.35582,"kg\xB7cm":.0980665}};function buildConvertCard(){var c=cardShell("Quick Convert","Unit Converter"),catSelect=el("select","ec-convert-cat");Object.keys(units).forEach(function(cat){var o=el("option",null,cat);o.value=cat,catSelect.appendChild(o)});var row1=el("div","ec-convert-row"),input=el("input");input.type="number",input.value="1";var fromSelect=el("select");row1.appendChild(input),row1.appendChild(fromSelect);var row2=el("div","ec-convert-row"),arrow=el("div",null,"\u2193");arrow.style.cssText="flex:1;text-align:center;color:var(--ink-faint,#8D91AA);font-size:12px;";var toSelect=el("select");row2.appendChild(arrow),row2.appendChild(toSelect);var out=el("div","ec-convert-out","\u2014");function populateUnitSelects(){var cat=catSelect.value;[fromSelect,toSelect].forEach(function(sel,idx){sel.innerHTML="",Object.keys(units[cat]).forEach(function(u){var o=el("option",null,u);o.value=u,sel.appendChild(o)}),sel.selectedIndex=idx===1?1:0}),calc()}function calc(){var cat=catSelect.value,val=parseFloat(input.value);if(isNaN(val)){out.textContent="\u2014";return}var base=val*units[cat][fromSelect.value],result=base/units[cat][toSelect.value];out.textContent=Math.round(result*1e4)/1e4+" "+toSelect.value}catSelect.addEventListener("change",populateUnitSelects),[input,fromSelect,toSelect].forEach(function(elm){elm.addEventListener("input",calc),elm.addEventListener("change",calc)}),c.body.appendChild(catSelect),c.body.appendChild(row1),c.body.appendChild(row2);var spacer=el("div");return spacer.style.height="8px",c.body.appendChild(spacer),c.body.appendChild(out),populateUnitSelects(),c.card}var HEADER_SELECTORS=["nav",".topbar",".masthead",".masthead-inner","[class*='hero']"],GAP=24,MIN_TOP=16;function computeHeaderBottom(){var maxBottom=0;return HEADER_SELECTORS.forEach(function(sel){document.querySelectorAll(sel).forEach(function(elm){var r=elm.getBoundingClientRect();r.top<400&&r.bottom>maxBottom&&(maxBottom=r.bottom)})}),maxBottom}var leftSide,rightSide,rafQueued=!1;function updatePosition(){var topBound=Math.max(MIN_TOP,computeHeaderBottom()+GAP),footerEl=document.querySelector(".site-footer"),footerTop=footerEl?footerEl.getBoundingClientRect().top:Infinity,viewportBottom=window.innerHeight-MIN_TOP;[leftSide,rightSide].forEach(function(side){if(!side)return;var top=Math.max(MIN_TOP,topBound),bottomLimit=Math.min(viewportBottom,footerTop-GAP),maxH=Math.max(120,bottomLimit-top);side.style.top=top+"px",side.style.maxHeight=maxH+"px"})}function queuePositionUpdate(){rafQueued||(rafQueued=!0,requestAnimationFrame(function(){rafQueued=!1,updatePosition()}))}document.addEventListener("DOMContentLoaded",function(){if(/^\/games(\.html)?\/?$/.test(location.pathname))return;if(!document.querySelector(".ec-side"))if(leftSide=el("aside","ec-side ec-side--left"),leftSide.appendChild(buildNavCard()),leftSide.appendChild(buildFlashcardCard()),leftSide.appendChild(buildTipCard()),rightSide=el("aside","ec-side ec-side--right"),rightSide.appendChild(buildQuizCard()),rightSide.appendChild(buildConvertCard()),rightSide.appendChild(buildPopularCard()),document.body.appendChild(leftSide),document.body.appendChild(rightSide),updatePosition(),window.addEventListener("load",updatePosition),window.addEventListener("resize",queuePositionUpdate),window.addEventListener("scroll",queuePositionUpdate,{passive:!0}),window.ResizeObserver){var ro=new ResizeObserver(queuePositionUpdate),watched=[leftSide,rightSide];HEADER_SELECTORS.forEach(function(sel){document.querySelectorAll(sel).forEach(function(elm){watched.push(elm)})}),document.querySelectorAll("[class*='ad-slot']").forEach(function(elm){watched.push(elm)}),watched.forEach(function(elm){ro.observe(elm)})}else[400,1e3,2e3,3500].forEach(function(t){setTimeout(updatePosition,t)})})})();

(function(){
  var scriptEl = document.currentScript || (function(){
    var s = document.querySelectorAll('script[src*="sidebars.js"]');
    return s[s.length - 1];
  })();
  var basePath = scriptEl ? scriptEl.src.replace(/sidebars\.js.*$/, '') : '/assets/';
  var rootPath = basePath.replace(/assets\/$/, '');
  var indexUrl = basePath + 'search-index.json';

  var searchData = null, fetchPromise = null;
  function loadIndex(){
    if (!fetchPromise) {
      fetchPromise = fetch(indexUrl).then(function(r){ return r.json(); }).then(function(data){
        searchData = data;
        return data;
      }).catch(function(){ searchData = []; return []; });
    }
    return fetchPromise;
  }

  function svgIcon(name){
    if (name === 'search') return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="7"></circle><line x1="21" y1="21" x2="16.65" y2="16.65"></line></svg>';
    return '';
  }

  var overlay, input, resultsEl, activeIndex = -1, currentResults = [];

  function buildModal(){
    overlay = document.createElement('div');
    overlay.className = 'ec-search-overlay';
    overlay.hidden = true;
    overlay.innerHTML =
      '<div class="ec-search-modal" role="dialog" aria-modal="true" aria-label="Search site">' +
        '<div class="ec-search-input-row">' + svgIcon('search') +
          '<input type="text" id="ecSearchInput" placeholder="Search calculators, notes, posts\u2026" autocomplete="off" aria-label="Search"/>' +
          '<button type="button" class="ec-search-close" aria-label="Close search">\u00D7</button>' +
        '</div>' +
        '<div class="ec-search-results" id="ecSearchResults"></div>' +
        '<div class="ec-search-hint">\u2191\u2193 navigate \u00B7 Enter open \u00B7 Esc close</div>' +
      '</div>';
    document.body.appendChild(overlay);
    input = overlay.querySelector('#ecSearchInput');
    resultsEl = overlay.querySelector('#ecSearchResults');
    bindResultsDelegation();

    overlay.addEventListener('click', function(e){ if (e.target === overlay) closeModal(); });
    overlay.querySelector('.ec-search-close').addEventListener('click', closeModal);
    input.addEventListener('input', function(){ runSearch(input.value); });
    input.addEventListener('keydown', function(e){
      if (e.key === 'ArrowDown') { e.preventDefault(); moveActive(1); }
      else if (e.key === 'ArrowUp') { e.preventDefault(); moveActive(-1); }
      else if (e.key === 'Enter') { e.preventDefault(); openActive(); }
      else if (e.key === 'Escape') { closeModal(); }
    });
  }

  function moveActive(dir){
    if (!currentResults.length) return;
    activeIndex = (activeIndex + dir + currentResults.length) % currentResults.length;
    highlightActive();
  }

  function highlightActive(){
    var items = resultsEl.querySelectorAll('.ec-search-item');
    Array.prototype.forEach.call(items, function(el, i){
      var isActive = i === activeIndex;
      el.classList.toggle('active', isActive);
      if (isActive) el.scrollIntoView({ block: 'nearest' });
    });
  }

  function openActive(){
    if (activeIndex >= 0 && currentResults[activeIndex]) {
      window.location.href = rootPath + currentResults[activeIndex].u;
    } else if (currentResults.length) {
      window.location.href = rootPath + currentResults[0].u;
    }
  }

  function escapeHtml(s){
    return String(s).replace(/[&<>"']/g, function(c){
      return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c];
    });
  }

  function renderResults(items, active){
    if (!items.length) {
      resultsEl.innerHTML = '<div class="ec-search-empty">No matches. Try a different term.</div>';
      return;
    }
    resultsEl.innerHTML = items.map(function(item, i){
      var href = rootPath + item.u;
      var cls = 'ec-search-item' + (i === active ? ' active' : '');
      var catBadge = item.c ? '<span class="ec-search-item-cat">' + escapeHtml(item.c) + '</span>' : '';
      return '<a class="' + cls + '" href="' + href + '" data-idx="' + i + '">' +
        '<div class="ec-search-item-title">' + escapeHtml(item.t) + catBadge + '</div>' +
        (item.d ? '<div class="ec-search-item-desc">' + escapeHtml(item.d) + '</div>' : '') +
      '</a>';
    }).join('');
  }

  // Event delegation for hover highlighting: only toggles a class on the
  // existing elements, never rebuilds the list markup. Rebuilding on
  // mouseenter/hover would replace the very link a user just tapped a
  // moment before their tap's navigation fires, silently cancelling the
  // click on touch devices (and occasionally on desktop too).
  function bindResultsDelegation(){
    resultsEl.addEventListener('mouseover', function(e){
      var a = e.target.closest('.ec-search-item');
      if (!a || !resultsEl.contains(a)) return;
      var idx = parseInt(a.getAttribute('data-idx'), 10);
      if (idx === activeIndex) return;
      activeIndex = idx;
      Array.prototype.forEach.call(resultsEl.querySelectorAll('.ec-search-item'), function(el){
        el.classList.toggle('active', el === a);
      });
    });
  }

  function runSearch(query){
    query = (query || '').trim().toLowerCase();
    activeIndex = -1;
    if (!query) {
      currentResults = [];
      resultsEl.innerHTML = '<div class="ec-search-empty">Start typing to search 460+ pages — calculators, notes and posts.</div>';
      return;
    }
    if (!searchData) { currentResults = []; resultsEl.innerHTML = '<div class="ec-search-empty">Loading\u2026</div>'; return; }
    var tokens = query.split(/\s+/).filter(Boolean);
    var scored = [];
    for (var i = 0; i < searchData.length; i++) {
      var item = searchData[i];
      var t = item.t.toLowerCase(), d = (item.d || '').toLowerCase(), c = (item.c || '').toLowerCase();
      var combined = t + ' ' + c + ' ' + d;
      var allMatch = true;
      for (var j = 0; j < tokens.length; j++) {
        if (combined.indexOf(tokens[j]) === -1) { allMatch = false; break; }
      }
      if (!allMatch) continue;
      var score;
      var firstTok = tokens[0];
      if (t.indexOf(firstTok) === 0) score = 0;
      else if (t.indexOf(firstTok) !== -1) score = 1;
      else if (c.indexOf(firstTok) !== -1) score = 2;
      else score = 3;
      scored.push({ item: item, score: score });
    }
    scored.sort(function(a, b){
      if (a.score !== b.score) return a.score - b.score;
      return a.item.t.localeCompare(b.item.t);
    });
    currentResults = scored.slice(0, 30).map(function(s){ return s.item; });
    renderResults(currentResults, activeIndex);
  }

  function openModal(){
    if (!overlay) buildModal();
    overlay.hidden = false;
    document.body.style.overflow = 'hidden';
    loadIndex().then(function(){ if (input.value) runSearch(input.value); });
    setTimeout(function(){ input.focus(); }, 30);
    if (!input.value) resultsEl.innerHTML = '<div class="ec-search-empty">Start typing to search 460+ pages — calculators, notes and posts.</div>';
  }

  function closeModal(){
    if (!overlay) return;
    overlay.hidden = true;
    document.body.style.overflow = '';
  }

  function buildFab(){
    var fab = document.createElement('button');
    fab.type = 'button';
    fab.className = 'ec-search-fab';
    fab.setAttribute('aria-label', 'Search site');
    fab.innerHTML = svgIcon('search');
    fab.addEventListener('click', openModal);
    document.body.appendChild(fab);
  }

  document.addEventListener('DOMContentLoaded', function(){
    buildFab();
    loadIndex();
  });

  document.addEventListener('keydown', function(e){
    var tag = (document.activeElement && document.activeElement.tagName || '').toLowerCase();
    var isEditable = tag === 'input' || tag === 'textarea' || tag === 'select' || (document.activeElement && document.activeElement.isContentEditable);
    if ((e.key === '/' && !isEditable) || ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k')) {
      e.preventDefault();
      openModal();
    } else if (e.key === 'Escape' && overlay && !overlay.hidden) {
      closeModal();
    }
  });
})();

/* ===== Post share (WhatsApp/Telegram/copy) + table swipe hint =====
   Existing posts already carry a .post-share block (X/LinkedIn/Reddit/
   Email) and .tbl-scroll table wrappers, so enhance those in place via
   this shared script instead of editing every post file. */
(function(){
  function shareUrl(){
    var canonical = document.querySelector('link[rel="canonical"]');
    var url = (canonical && canonical.href) || window.location.href;
    return url.split('#')[0];
  }
  function shareTitle(){
    var og = document.querySelector('meta[property="og:title"]');
    var title = (og && og.getAttribute('content')) || document.title || '';
    return title.replace(/\s*\|\s*Engineerz CorneR\s*$/i, '').trim();
  }
  function makeLink(href, label, className){
    var a = document.createElement('a');
    a.href = href;
    a.target = '_blank';
    a.rel = 'noopener';
    a.className = className;
    a.textContent = label;
    a.setAttribute('aria-label', 'Share this post on ' + label);
    return a;
  }
  function copyText(text){
    if (navigator.clipboard && navigator.clipboard.writeText) {
      return navigator.clipboard.writeText(text);
    }
    return new Promise(function(resolve, reject){
      var ta = document.createElement('textarea');
      ta.value = text;
      ta.setAttribute('readonly', '');
      ta.style.position = 'fixed';
      ta.style.opacity = '0';
      document.body.appendChild(ta);
      ta.select();
      try {
        if (document.execCommand('copy')) resolve();
        else reject(new Error('copy failed'));
      } catch (e) { reject(e); }
      document.body.removeChild(ta);
    });
  }
  function enhanceShare(){
    var links = document.querySelector('.post-share-links');
    if (!links || links.getAttribute('data-ec-enhanced')) return;
    links.setAttribute('data-ec-enhanced', '1');
    var url = shareUrl();
    var title = shareTitle();
    var wa = makeLink('https://wa.me/?text=' + encodeURIComponent(title + '\n' + url),
      'WhatsApp', 'ec-share-wa');
    var tg = makeLink('https://t.me/share/url?url=' + encodeURIComponent(url) +
      '&text=' + encodeURIComponent(title), 'Telegram', 'ec-share-tg');
    var copy = document.createElement('button');
    copy.type = 'button';
    copy.className = 'ec-share-copy';
    copy.textContent = 'Copy link';
    copy.setAttribute('aria-label', 'Copy link to this post');
    copy.addEventListener('click', function(){
      copyText(url).then(function(){
        copy.textContent = 'Copied ✓';
        copy.setAttribute('aria-label', 'Link copied');
        setTimeout(function(){
          copy.textContent = 'Copy link';
          copy.setAttribute('aria-label', 'Copy link to this post');
        }, 2000);
      }).catch(function(){
        copy.textContent = 'Copy failed';
        setTimeout(function(){ copy.textContent = 'Copy link'; }, 2000);
      });
    });
    /* WhatsApp/Telegram first: engineers share in groups. Existing
       X/LinkedIn/Reddit/Email links stay untouched after them. */
    links.insertBefore(copy, links.firstChild);
    links.insertBefore(tg, links.firstChild);
    links.insertBefore(wa, links.firstChild);
  }
  function enhanceTables(){
    var scrollers = document.querySelectorAll('.tbl-scroll');
    Array.prototype.forEach.call(scrollers, function(scroller){
      if (scroller.getAttribute('data-ec-hint')) return;
      scroller.setAttribute('data-ec-hint', '1');
      var wrap = document.createElement('div');
      wrap.className = 'ec-tbl-wrap';
      scroller.parentNode.insertBefore(wrap, scroller);
      wrap.appendChild(scroller);
      var hint = document.createElement('span');
      hint.className = 'ec-swipe-hint';
      hint.setAttribute('aria-hidden', 'true');
      hint.textContent = 'Swipe →';
      wrap.appendChild(hint);
      function update(){
        var canScroll = scroller.scrollWidth > scroller.clientWidth + 4;
        var atEnd = scroller.scrollLeft >= scroller.scrollWidth - scroller.clientWidth - 4;
        wrap.classList.toggle('ec-can-swipe', canScroll && !atEnd);
      }
      scroller.addEventListener('scroll', update, { passive: true });
      window.addEventListener('resize', update);
      update();
    });
  }
  function enhanceScrollRows(){
    var sel='.site-nav-inner,.ec-crumb-inner,.disc-pills,.topnav-tabs,'+
      '.filter-bar,.calc-pills,.formula-pills,.mech-tabs,.reftable-jump,'+
      '.chip-row,.app-chips,.chips';
    Array.prototype.forEach.call(document.querySelectorAll(sel),function(row){
      if(row.getAttribute('data-ec-scroll'))return;
      row.setAttribute('data-ec-scroll','1');
      var host=row.parentNode;
      if(!host)return;
      host.classList.add('ec-scroll-host');
      var hint=document.createElement('button');
      hint.type='button';hint.className='ec-scroll-hint';
      hint.setAttribute('aria-label','Scroll right');
      hint.textContent='\u203A';
      host.appendChild(hint);
      function update(){
        var can=row.scrollWidth>row.clientWidth+4;
        var atEnd=row.scrollLeft>=row.scrollWidth-row.clientWidth-4;
        host.classList.toggle('ec-can-scroll',can&&!atEnd);
      }
      hint.addEventListener('click',function(){
        row.scrollBy({left:Math.max(120,row.clientWidth*0.7),behavior:'smooth'});
      });
      row.addEventListener('scroll',update,{passive:true});
      window.addEventListener('resize',update);
      var cur=row.querySelector('.current,.active,[aria-current="page"]');
      if(cur&&row.scrollWidth>row.clientWidth){
        row.scrollLeft=Math.max(0,cur.offsetLeft-(row.clientWidth-cur.offsetWidth)/2);
      }
      update();
    });
  }
  function init(){ enhanceShare(); enhanceTables(); enhanceScrollRows(); }
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();

/* ===== Winter snow effect =====
   Layered canvas snowfall injected sitewide from this shared script.
   Three depth layers (far/mid/near) with parallax speeds, pre-rendered
   soft-round and 6-arm crystal sprites (no per-frame shadowBlur), a
   slowly gusting global wind, sway, rotation, twinkle, and a soft snow
   drift settled along the bottom edge. Default ON for the season,
   except prefers-reduced-motion (off unless explicitly turned on).
   The ❄ button toggles it; the choice is saved in localStorage.
   Canvas is pointer-events:none (see common-blocks.css), density is
   capped (~90 desktop / ~55 mobile), pauses when the tab is hidden. */
(function(){
  var KEY = 'ec-snow';
  function stored(){
    try { return window.localStorage.getItem(KEY); } catch (e) { return null; }
  }
  function save(v){
    try { window.localStorage.setItem(KEY, v); } catch (e) {}
  }
  function reducedMotion(){
    return !!(window.matchMedia &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches);
  }
  function defaultOn(){
    var s = stored();
    if (s === 'on') return true;
    if (s === 'off') return false;
    return !reducedMotion();
  }

  var canvas = null, ctx = null, btn = null, flakes = [], sparkles = [];
  var raf = 0, running = false, lastT = 0, W = 0, H = 0, dark = false;
  var sprites = null;

  function isDark(){
    return document.documentElement.getAttribute('data-theme') === 'dark';
  }

  /* ---- Pre-rendered sprites (built once, drawn cheaply each frame) ---- */
  function makeCanvas(size){
    var c = document.createElement('canvas');
    c.width = size; c.height = size;
    return c;
  }
  /* Soft round flake: bright core fading to a transparent halo, so big
     near flakes read as out-of-focus. Light variant carries a pale
     blue rim so flakes stay visible on white backgrounds. */
  function roundSprite(light){
    var s = 64, c = makeCanvas(s), g = c.getContext('2d');
    var grad = g.createRadialGradient(s/2, s/2, 0, s/2, s/2, s/2);
    if (light){
      grad.addColorStop(0, 'rgba(255,255,255,1)');
      grad.addColorStop(0.35, 'rgba(235,244,255,0.95)');
      grad.addColorStop(0.62, 'rgba(165,195,232,0.55)');
      grad.addColorStop(1, 'rgba(140,175,220,0)');
    } else {
      grad.addColorStop(0, 'rgba(255,255,255,1)');
      grad.addColorStop(0.4, 'rgba(255,255,255,0.85)');
      grad.addColorStop(0.75, 'rgba(230,240,255,0.28)');
      grad.addColorStop(1, 'rgba(230,240,255,0)');
    }
    g.fillStyle = grad;
    g.fillRect(0, 0, s, s);
    return c;
  }
  /* Delicate 6-arm crystal. Three branch patterns for variety. */
  function crystalSprite(light, variant){
    var s = 96, c = makeCanvas(s), g = c.getContext('2d');
    var cx = s / 2, cy = s / 2, R = s * 0.46;
    g.strokeStyle = light ? 'rgba(150,185,228,0.95)' : 'rgba(255,255,255,0.95)';
    g.lineCap = 'round';
    g.shadowColor = light ? 'rgba(120,160,215,0.6)' : 'transparent';
    g.shadowBlur = light ? 3 : 0;
    for (var arm = 0; arm < 6; arm++){
      var a = arm * Math.PI / 3;
      var dx = Math.cos(a), dy = Math.sin(a);
      g.lineWidth = 3.2;
      g.beginPath();
      g.moveTo(cx, cy);
      g.lineTo(cx + dx * R, cy + dy * R);
      g.stroke();
      /* side branches, angled back toward the centre like a fern */
      var branches = variant === 0 ? [0.45, 0.7] :
                     variant === 1 ? [0.35, 0.6, 0.82] : [0.55, 0.8];
      for (var b = 0; b < branches.length; b++){
        var t = branches[b], bl = R * (0.42 - t * 0.28);
        var bx = cx + dx * R * t, by = cy + dy * R * t;
        for (var side = -1; side <= 1; side += 2){
          var ba = a + side * 0.85;
          g.lineWidth = 2.2;
          g.beginPath();
          g.moveTo(bx, by);
          g.lineTo(bx + Math.cos(ba) * bl, by + Math.sin(ba) * bl);
          g.stroke();
        }
      }
      /* small diamond tip */
      g.fillStyle = g.strokeStyle;
      g.beginPath();
      g.arc(cx + dx * R, cy + dy * R, 2.6, 0, Math.PI * 2);
      g.fill();
    }
    g.beginPath();
    g.arc(cx, cy, 3.4, 0, Math.PI * 2);
    g.fill();
    return c;
  }
  function buildSprites(){
    sprites = {
      roundLight: roundSprite(true),
      roundDark: roundSprite(false),
      crystalLight: [crystalSprite(true,0), crystalSprite(true,1), crystalSprite(true,2)],
      crystalDark: [crystalSprite(false,0), crystalSprite(false,1), crystalSprite(false,2)]
    };
  }

  /* ---- Flakes: three depth layers ---- */
  function flakeCount(){
    if (W < 760) return Math.min(55, Math.round(34 + W / 18));
    return Math.min(90, Math.round(50 + W / 24));
  }
  function makeFlake(anywhere){
    var roll = Math.random();
    var layer = roll < 0.45 ? 0 : (roll < 0.85 ? 1 : 2); /* far/mid/near */
    var f = {
      layer: layer,
      x: Math.random() * (W + 80) - 40,
      y: anywhere ? Math.random() * H : -14,
      phase: Math.random() * Math.PI * 2,
      rot: Math.random() * Math.PI * 2,
      crystal: layer > 0 && Math.random() < 0.2,
      variant: (Math.random() * 3) | 0
    };
    if (layer === 0){          /* far: tiny, slow, faint */
      f.r = 0.7 + Math.random() * 0.8;
      f.speed = 14 + Math.random() * 16;
      f.opacity = 0.25 + Math.random() * 0.3;
      f.sway = 6 + Math.random() * 10;
      f.windFactor = 0.35;
    } else if (layer === 1){   /* mid: the main snowfall */
      f.r = 1.4 + Math.random() * 1.3;
      f.speed = 32 + Math.random() * 26;
      f.opacity = 0.55 + Math.random() * 0.35;
      f.sway = 10 + Math.random() * 16;
      f.windFactor = 0.7;
    } else {                   /* near: big, soft, faster, translucent */
      f.r = 2.9 + Math.random() * 2.2;
      f.speed = 58 + Math.random() * 40;
      f.opacity = 0.32 + Math.random() * 0.28;
      f.sway = 14 + Math.random() * 22;
      f.windFactor = 1.15;
    }
    f.swaySpeed = 0.5 + Math.random() * 0.9;
    f.rotSpeed = (Math.random() - 0.5) * 0.7;      /* rad/s, crystals */
    f.twinkleSpeed = 0.8 + Math.random() * 1.8;
    if (f.crystal) f.r *= 2.4;                     /* crystal diameter */
    return f;
  }
  function seedSparkles(){
    sparkles = [];
    var n = Math.round(W / 26);
    for (var i = 0; i < n; i++){
      sparkles.push({
        x: Math.random() * W,
        lift: Math.random() * 16,
        phase: Math.random() * Math.PI * 2,
        speed: 0.6 + Math.random() * 1.6
      });
    }
  }
  function resize(){
    var dpr = Math.min(window.devicePixelRatio || 1, 1.5);
    W = window.innerWidth; H = window.innerHeight;
    canvas.width = Math.round(W * dpr);
    canvas.height = Math.round(H * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    var want = flakeCount();
    while (flakes.length < want) flakes.push(makeFlake(true));
    flakes.length = want;
    seedSparkles();
  }

  /* Gentle global wind: layered sines plus an occasional gust that
     swells and fades, so the whole snowfall breathes sideways. */
  function windAt(t){
    var base = 16 * Math.sin(t * 0.13) + 10 * Math.sin(t * 0.041 + 1.7);
    var gustWave = Math.sin(t * 0.07 + 0.6);
    var gust = gustWave > 0 ? Math.pow(gustWave, 3) * 38 : 0;
    return base + gust * (Math.sin(t * 0.021) >= 0 ? 1 : -1);
  }

  /* Settled snow along the bottom edge: two soft overlapping drifts
     with a frosty gradient, plus faint frost in the top corners.
     Purely decorative, pointer-events none, buttons sit above it. */
  function drawDrifts(t){
    var driftH = Math.min(30, 16 + H * 0.012);
    var layers = [
      { amp: 7,  len: 0.0042, phase: 1.3, lift: 0.55,
        fill: dark ? 'rgba(226,238,255,0.20)' : 'rgba(196,218,246,0.35)' },
      { amp: 5,  len: 0.0068, phase: 4.1, lift: 0.30,
        fill: dark ? 'rgba(240,248,255,0.34)' : 'rgba(214,231,252,0.55)' }
    ];
    for (var L = 0; L < layers.length; L++){
      var d = layers[L];
      var grad = ctx.createLinearGradient(0, H - driftH * 1.6, 0, H);
      grad.addColorStop(0, 'rgba(255,255,255,0)');
      grad.addColorStop(1, d.fill);
      ctx.fillStyle = grad;
      ctx.beginPath();
      ctx.moveTo(-4, H + 4);
      for (var x = -4; x <= W + 4; x += 14){
        var y = H - driftH * d.lift
          - Math.sin(x * d.len + d.phase) * d.amp
          - Math.sin(x * d.len * 2.7 + d.phase * 2) * d.amp * 0.35;
        ctx.lineTo(x, y);
      }
      ctx.lineTo(W + 4, H + 4);
      ctx.closePath();
      ctx.fill();
    }
    /* sparkle glints resting on the drift */
    for (var i = 0; i < sparkles.length; i++){
      var s = sparkles[i];
      var tw = Math.sin(t * s.speed + s.phase);
      if (tw < 0.86) continue;
      var a = (tw - 0.86) / 0.14;
      var sy = H - 4 - s.lift;
      ctx.strokeStyle = 'rgba(255,255,255,' + (a * 0.9).toFixed(2) + ')';
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(s.x - 3.5, sy); ctx.lineTo(s.x + 3.5, sy);
      ctx.moveTo(s.x, sy - 3.5); ctx.lineTo(s.x, sy + 3.5);
      ctx.stroke();
    }
    /* whisper of frost in the top corners */
    var frost = dark ? 'rgba(200,225,255,0.10)' : 'rgba(170,200,240,0.14)';
    var corners = [[0, 0], [W, 0]];
    for (var ci = 0; ci < corners.length; ci++){
      var fg = ctx.createRadialGradient(
        corners[ci][0], corners[ci][1], 0,
        corners[ci][0], corners[ci][1], Math.min(W, H) * 0.42);
      fg.addColorStop(0, frost);
      fg.addColorStop(1, 'rgba(255,255,255,0)');
      ctx.fillStyle = fg;
      ctx.fillRect(0, 0, W, Math.min(H, W) * 0.45);
    }
  }

  function frame(tms){
    if (!running) return;
    var dt = Math.min(0.05, lastT ? (tms - lastT) / 1000 : 0.016);
    lastT = tms;
    var t = tms / 1000;
    dark = isDark();
    var wind = windAt(t);
    ctx.clearRect(0, 0, W, H);
    drawDrifts(t);
    var round = dark ? sprites.roundDark : sprites.roundLight;
    var crystals = dark ? sprites.crystalDark : sprites.crystalLight;
    for (var i = 0; i < flakes.length; i++){
      var f = flakes[i];
      f.phase += f.swaySpeed * dt;
      f.rot += f.rotSpeed * dt;
      f.y += f.speed * dt;
      f.x += wind * f.windFactor * dt;
      if (f.x > W + 30) f.x = -30;
      if (f.x < -30) f.x = W + 30;
      if (f.y > H + 16){ flakes[i] = makeFlake(false); continue; }
      var x = f.x + Math.sin(f.phase) * f.sway * 0.4;
      /* opacity breathing + twinkle */
      var breathe = 0.82 + 0.18 * Math.sin(t * f.twinkleSpeed + f.phase * 2);
      ctx.globalAlpha = Math.min(1, f.opacity * breathe);
      if (f.crystal){
        var size = f.r * 2;
        ctx.save();
        ctx.translate(x, f.y);
        ctx.rotate(f.rot);
        ctx.drawImage(crystals[f.variant], -size / 2, -size / 2, size, size);
        ctx.restore();
      } else {
        var d = f.r * 4;   /* sprite halo extends beyond the core */
        ctx.drawImage(round, x - d / 2, f.y - d / 2, d, d);
      }
      /* rare bright sparkle on mid/near flakes */
      if (f.layer > 0 && Math.sin(t * 2.3 + f.phase * 5) > 0.992){
        ctx.globalAlpha = 0.9;
        ctx.strokeStyle = 'rgba(255,255,255,0.9)';
        ctx.lineWidth = 1;
        var sr = f.r * 2.2;
        ctx.beginPath();
        ctx.moveTo(x - sr, f.y); ctx.lineTo(x + sr, f.y);
        ctx.moveTo(x, f.y - sr); ctx.lineTo(x, f.y + sr);
        ctx.stroke();
      }
    }
    ctx.globalAlpha = 1;
    raf = window.requestAnimationFrame(frame);
  }
  function start(){
    if (running || document.hidden) return;
    running = true; lastT = 0;
    raf = window.requestAnimationFrame(frame);
  }
  function stop(){
    running = false;
    if (raf) window.cancelAnimationFrame(raf);
    raf = 0;
    if (ctx) ctx.clearRect(0, 0, W, H);
  }
  var on = false;
  function apply(next, persist){
    on = next;
    if (persist) save(on ? 'on' : 'off');
    canvas.style.display = on ? '' : 'none';
    btn.setAttribute('aria-pressed', on ? 'true' : 'false');
    btn.setAttribute('aria-label', on ? 'Turn snow off' : 'Turn snow on');
    btn.title = on ? 'Snow: on' : 'Snow: off';
    if (on){ resize(); start(); } else { stop(); }
  }
  function init(){
    if (document.querySelector('.ec-snow-canvas')) return;
    canvas = document.createElement('canvas');
    canvas.className = 'ec-snow-canvas';
    canvas.setAttribute('aria-hidden', 'true');
    document.body.appendChild(canvas);
    ctx = canvas.getContext('2d');
    if (!ctx) return;
    buildSprites();
    btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'ec-snow-toggle';
    btn.textContent = '\u2744';
    btn.addEventListener('click', function(){ apply(!on, true); });
    document.body.appendChild(btn);
    var resizeTimer = 0;
    window.addEventListener('resize', function(){
      window.clearTimeout(resizeTimer);
      resizeTimer = window.setTimeout(function(){ if (on) resize(); }, 150);
    });
    document.addEventListener('visibilitychange', function(){
      if (document.hidden) stop();
      else if (on) start();
    });
    apply(defaultOn(), false);
  }
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();

/* My Tools: record recently opened calculator/post pages and offer a
   Save button under the page title. Data stays in localStorage on the
   visitor's device; the dashboard is /my-tools. */
(function () {
  var SAVED_KEY = 'ec-mytools-saved';
  var RECENT_KEY = 'ec-mytools-recent';
  var KINDS = {
    electrical: 'Electrical', mechanical: 'Mechanical', hvac: 'HVAC',
    civil: 'Civil', automation: 'Automation', process: 'Process',
    solar: 'Solar', pm: 'Project Management', general: 'General Tools',
    'study-abroad': 'Study Abroad', interview: 'Interview Prep',
    notes: 'Notes', posts: 'Post'
  };
  function read(key) {
    try {
      var v = JSON.parse(localStorage.getItem(key) || '[]');
      return Array.isArray(v) ? v : [];
    } catch (e) { return []; }
  }
  function write(key, list) {
    try { localStorage.setItem(key, JSON.stringify(list)); } catch (e) {}
  }
  function init() {
    var parts = location.pathname.replace(/\/+$/, '').split('/').filter(Boolean);
    if (parts.length !== 2 || !KINDS[parts[0]]) return;
    var h1 = document.querySelector('h1');
    if (!h1) return;
    var item = {
      url: '/' + parts.join('/'),
      title: h1.textContent.trim().replace(/\s+/g, ' '),
      kind: KINDS[parts[0]] + (parts[0] === 'posts' ? '' : ' · Tool')
    };
    if (!item.title) return;
    var recent = read(RECENT_KEY).filter(function (i) { return i.url !== item.url; });
    recent.unshift(item);
    write(RECENT_KEY, recent.slice(0, 12));
    if (document.querySelector('.ec-save-row')) return;
    var row = document.createElement('div');
    row.className = 'ec-save-row';
    var btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'ec-save-btn';
    function isSaved() {
      return read(SAVED_KEY).some(function (i) { return i.url === item.url; });
    }
    function paint() {
      var on = isSaved();
      btn.textContent = on ? '★ Saved' : '☆ Save';
      btn.setAttribute('aria-pressed', on ? 'true' : 'false');
      btn.classList.toggle('is-saved', on);
    }
    btn.addEventListener('click', function () {
      var saved = read(SAVED_KEY);
      if (isSaved()) {
        saved = saved.filter(function (i) { return i.url !== item.url; });
      } else {
        saved.unshift(item);
      }
      write(SAVED_KEY, saved.slice(0, 60));
      paint();
    });
    paint();
    var link = document.createElement('a');
    link.className = 'ec-save-link';
    link.href = '/my-tools';
    link.textContent = 'My Tools →';
    row.appendChild(btn);
    row.appendChild(link);
    h1.parentNode.insertBefore(row, h1.nextSibling);
  }
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
