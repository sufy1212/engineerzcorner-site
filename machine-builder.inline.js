"use strict";
/* Machine Builder mini — build a machine from blocks, wheels, motor,
   battery and piston, then power it over real terrain physics.
   Learning game only: simplified physics, not engineering design data. */

var MB_COLS = 8, MB_ROWS = 5, MB_CELL = 34;
var MB_PARTS = {
  block:   { name: "Block",   mass: 10, icon: "▦" },
  wheel:   { name: "Wheel",   mass: 6,  icon: "◉" },
  motor:   { name: "Motor",   mass: 14, icon: "⚙" },
  battery: { name: "Battery", mass: 12, icon: "▤" },
  piston:  { name: "Piston",  mass: 10, icon: "⇪" }
};

/* Terrain: ground height (px above base) as a function of world x.
   A return of -9999 means a pit (no ground). */
var MB_LEVELS = [
  { name: "1 · First Roll", goal: 900, crate: 0,
    tip: "Build a frame, add wheels underneath, one motor and one battery. Then press Power.",
    inv: { block: 8, wheel: 4, motor: 1, battery: 1, piston: 0 },
    ground: function (x) { return 0; } },
  { name: "2 · The Hill", goal: 1100, crate: 0,
    tip: "A hill needs torque. A lighter machine climbs better — or add a second motor.",
    inv: { block: 8, wheel: 4, motor: 2, battery: 2, piston: 0 },
    ground: function (x) {
      if (x < 350) return 0;
      if (x < 700) return (x - 350) * 0.42;
      if (x < 900) return 147;
      return Math.max(0, 147 - (x - 900) * 0.42);
    } },
  { name: "3 · The Gap", goal: 1150, crate: 0,
    tip: "There is a pit in the road. Build speed, then fire the piston at the edge to jump.",
    inv: { block: 8, wheel: 4, motor: 2, battery: 1, piston: 1 },
    ground: function (x) {
      if (x > 620 && x < 800) return -9999;
      return 0;
    } },
  { name: "4 · Heavy Delivery", goal: 1100, crate: 55,
    tip: "You are carrying a heavy crate. More motors and more wheels spread the load.",
    inv: { block: 10, wheel: 6, motor: 3, battery: 2, piston: 0 },
    ground: function (x) {
      if (x < 300) return 0;
      if (x < 650) return (x - 300) * 0.30;
      if (x < 850) return 105;
      return Math.max(0, 105 - (x - 850) * 0.30);
    } },
  { name: "5 · Engineer Test", goal: 1400, crate: 30,
    tip: "Hill, pit and a crate. Everything you learned, in one run. Good luck, engineer.",
    inv: { block: 10, wheel: 6, motor: 3, battery: 2, piston: 2 },
    ground: function (x) {
      if (x > 980 && x < 1140) return -9999;
      if (x < 300) return 0;
      if (x < 650) return (x - 300) * 0.38;
      if (x < 850) return 133;
      return Math.max(0, 133 - (x - 850) * 0.38);
    } }
];

function mbKey(c, r) { return c + "," + r; }
function mbParse(k) { var p = k.split(","); return { c: +p[0], r: +p[1] }; }

/* A part only works if it touches the frame (a block), like real bolts. */
function mbAnalyse(build, level) {
  var counts = { block: 0, wheel: 0, motor: 0, battery: 0, piston: 0 };
  var mass = 0, loose = [], cells = Object.keys(build);
  cells.forEach(function (k) {
    counts[build[k]]++;
    mass += MB_PARTS[build[k]].mass;
  });
  function touchesBlock(k) {
    var p = mbParse(k);
    return [[1,0],[-1,0],[0,1],[0,-1]].some(function (d) {
      return build[mbKey(p.c + d[0], p.r + d[1])] === "block";
    });
  }
  var working = { wheel: 0, motor: 0, battery: 0, piston: 0 };
  cells.forEach(function (k) {
    var t = build[k];
    if (t === "block") return;
    if (touchesBlock(k)) working[t]++;
    else loose.push(k);
  });
  var problems = [];
  if (counts.block === 0) problems.push("Add some blocks first — that is your frame.");
  if (working.wheel === 0) problems.push("No working wheel. Wheels must touch a block, ideally underneath.");
  if (working.motor === 0) problems.push("No working motor. Bolt a motor onto a block.");
  if (working.battery === 0) problems.push("No working battery. A motor without a battery does nothing.");
  if (loose.length) problems.push(loose.length + " part(s) are floating — they must touch a block to work.");
  return {
    counts: counts, working: working, loose: loose,
    mass: mass + (level ? level.crate : 0),
    parts: cells.length, problems: problems,
    canRun: working.wheel > 0 && working.motor > 0 && working.battery > 0
  };
}

/* One physics step. state: {x,y,vx,vy,angle,grounded,wheelSpin}
   y is height of the wheel contact patch above base ground (px). */
function mbStep(state, build, level, dt, pistonFire) {
  var a = mbAnalyse(build, level);
  var g = 620; /* px/s^2, tuned for game feel */
  var groundHere = level.ground(state.x);
  var groundAhead = level.ground(state.x + 26);
  var slope = 0;
  if (groundHere > -9000 && groundAhead > -9000) slope = Math.atan2(groundAhead - groundHere, 26);
  state.angle = slope;
  var onGround = groundHere > -9000 && state.y <= groundHere + 1 && state.vy <= 0;
  state.grounded = onGround;

  if (onGround) {
    state.y = groundHere;
    state.vy = 0;
    /* Motor force: each motor pushes, battery limits total power. */
    var power = Math.min(a.working.motor, a.working.battery * 2);
    var force = power * 9500;
    /* Extra wheels share load: less rolling loss, better grip on slopes. */
    var grip = Math.min(1, 0.55 + a.working.wheel * 0.18);
    var drive = (force / a.mass) * grip;
    var gravityPull = g * Math.sin(slope) * 0.34;
    var rolling = 10 + a.mass * 0.05;
    var accel = drive - gravityPull - (state.vx > 4 ? rolling : 0);
    if (state.vx <= 4 && accel < 0) accel = 0; /* brakes hold on a slope start */
    state.vx += accel * dt;
    if (state.vx < 0) state.vx = Math.max(state.vx, -40);
    state.vx *= Math.pow(0.72, dt); /* gentle drag, top speed settles */
    if (pistonFire && a.working.piston > 0) {
      state.vy = 300 + a.working.piston * 90;
      state.vx += 60;
      state.grounded = false;
    }
  } else {
    state.vy -= g * dt;
    state.vx *= Math.pow(0.92, dt);
    if (pistonFire && a.working.piston > 0 && !state.pistonUsedAir) {
      state.vy = Math.max(state.vy, 240);
      state.pistonUsedAir = true;
    }
  }
  state.x += state.vx * dt;
  state.y += state.vy * dt;
  var gNow = level.ground(state.x);
  if (gNow > -9000 && state.y < gNow) {
    state.y = gNow; state.vy = 0; state.pistonUsedAir = false;
  }
  state.wheelSpin += (state.vx * dt) / 15;
  return state;
}

function mbEncode(build, levelIdx) {
  var s = Object.keys(build).sort().map(function (k) {
    return k + ":" + {block:"b",wheel:"w",motor:"m",battery:"a",piston:"p"}[build[k]];
  }).join(";");
  return levelIdx + "|" + s;
}
function mbDecode(str) {
  var out = { level: 0, build: {} };
  if (!str) return out;
  var parts = String(str).split("|");
  out.level = Math.min(MB_LEVELS.length - 1, Math.max(0, parseInt(parts[0], 10) || 0));
  var map = { b: "block", w: "wheel", m: "motor", a: "battery", p: "piston" };
  (parts[1] || "").split(";").forEach(function (tok) {
    var m = tok.match(/^(\d),(\d):([bwmap])$/);
    if (m && +m[1] < MB_COLS && +m[2] < MB_ROWS) out.build[mbKey(+m[1], +m[2])] = map[m[3]];
  });
  return out;
}

if (typeof module !== "undefined" && module.exports) {
  module.exports = { MB_LEVELS: MB_LEVELS, MB_PARTS: MB_PARTS, mbAnalyse: mbAnalyse,
    mbStep: mbStep, mbEncode: mbEncode, mbDecode: mbDecode };
}

/* ---------------- Browser UI ---------------- */
if (typeof document !== "undefined") (function () {
  var canvas = document.getElementById("mbCanvas");
  var ctx = canvas.getContext("2d");
  var levelIdx = 0, build = {}, tool = "block", mode = "build";
  var state = null, runTime = 0, stuckTime = 0, pistonQueued = false, raf = null, lastTs = 0;
  var progress = {};
  try { progress = JSON.parse(localStorage.getItem("mbProgress") || "{}"); } catch (e) { progress = {}; }

  var els = {};
  ["levelName","levelTip","palette","msg","powerBtn","resetBtn","clearBtn","pistonBtn",
   "shareBtn","stars","levelBtns"].forEach(function (id) { els[id] = document.getElementById(id); });

  /* Shared build in the URL wins. */
  var q = new URLSearchParams(location.search).get("b");
  if (q) { var d = mbDecode(q); levelIdx = d.level; build = d.build; }

  function level() { return MB_LEVELS[levelIdx]; }
  function usedCount(t) {
    return Object.keys(build).filter(function (k) { return build[k] === t; }).length;
  }

  function renderPalette() {
    els.palette.innerHTML = "";
    Object.keys(MB_PARTS).forEach(function (t) {
      var left = level().inv[t] - usedCount(t);
      var b = document.createElement("button");
      b.type = "button";
      b.className = "mb-tool" + (tool === t ? " sel" : "") + (left <= 0 ? " out" : "");
      b.innerHTML = "<span class='mb-tool-icon'>" + MB_PARTS[t].icon + "</span>" +
        MB_PARTS[t].name + "<small>×" + left + "</small>";
      b.setAttribute("aria-label", "Place " + MB_PARTS[t].name + ", " + left + " left");
      b.onclick = function () { tool = t; renderPalette(); };
      els.palette.appendChild(b);
    });
    var e = document.createElement("button");
    e.type = "button";
    e.className = "mb-tool" + (tool === "erase" ? " sel" : "");
    e.innerHTML = "<span class='mb-tool-icon'>⌫</span>Remove<small>&nbsp;</small>";
    e.onclick = function () { tool = "erase"; renderPalette(); };
    els.palette.appendChild(e);
  }

  function renderLevels() {
    els.levelBtns.innerHTML = "";
    MB_LEVELS.forEach(function (lv, i) {
      var b = document.createElement("button");
      b.type = "button";
      var stars = progress[i] || 0;
      b.className = "mb-lvl" + (i === levelIdx ? " sel" : "");
      b.textContent = (i + 1) + (stars ? " " + "★".repeat(stars) : "");
      b.setAttribute("aria-label", lv.name);
      b.onclick = function () { levelIdx = i; stopRun(); sync(); };
      els.levelBtns.appendChild(b);
    });
  }

  function sync() {
    els.levelName.textContent = level().name;
    els.levelTip.textContent = level().tip;
    renderPalette(); renderLevels(); updateMsg(); draw();
  }

  function updateMsg() {
    if (mode === "run") return;
    var a = mbAnalyse(build, level());
    els.msg.textContent = a.problems.length
      ? a.problems[0]
      : "Looks good — " + a.parts + " parts, " + a.mass + " kg" +
        (level().crate ? " including the crate" : "") + ". Press Power!";
    els.msg.className = "mb-msg" + (a.canRun ? " ok" : "");
    els.powerBtn.disabled = !a.canRun;
  }

  /* ---- drawing ---- */
  function resize() {
    var w = canvas.clientWidth;
    canvas.width = w * (window.devicePixelRatio || 1);
    canvas.height = Math.round(w * 0.56) * (window.devicePixelRatio || 1);
    draw();
  }
  function view() {
    var dpr = window.devicePixelRatio || 1;
    return { w: canvas.width / dpr, h: canvas.height / dpr, dpr: dpr };
  }

  function drawPart(t, x, y, s, spin, loose) {
    ctx.save();
    ctx.translate(x, y);
    if (loose) ctx.globalAlpha = 0.45;
    if (t === "block") {
      ctx.fillStyle = "#f59e0b"; ctx.strokeStyle = "#92400e"; ctx.lineWidth = 2;
      roundRect(-s/2, -s/2, s, s, 5); ctx.fill(); ctx.stroke();
      ctx.strokeStyle = "rgba(146,64,14,.55)";
      ctx.beginPath(); ctx.moveTo(-s/2, 0); ctx.lineTo(s/2, 0);
      ctx.moveTo(0, -s/2); ctx.lineTo(0, s/2); ctx.stroke();
    } else if (t === "wheel") {
      ctx.rotate(spin || 0);
      ctx.fillStyle = "#1f2937"; ctx.beginPath(); ctx.arc(0, 0, s*0.46, 0, 7); ctx.fill();
      ctx.fillStyle = "#e5e7eb"; ctx.beginPath(); ctx.arc(0, 0, s*0.20, 0, 7); ctx.fill();
      ctx.strokeStyle = "#9ca3af"; ctx.lineWidth = 3;
      for (var i = 0; i < 4; i++) {
        ctx.beginPath(); ctx.moveTo(0, 0);
        ctx.lineTo(Math.cos(i * Math.PI/2) * s*0.42, Math.sin(i * Math.PI/2) * s*0.42); ctx.stroke();
      }
    } else if (t === "motor") {
      ctx.fillStyle = "#0ea5e9"; ctx.strokeStyle = "#075985"; ctx.lineWidth = 2;
      roundRect(-s/2, -s/2, s, s, 7); ctx.fill(); ctx.stroke();
      ctx.fillStyle = "#fff"; ctx.font = "bold " + s*0.55 + "px sans-serif";
      ctx.textAlign = "center"; ctx.textBaseline = "middle"; ctx.fillText("⚙", 0, 1);
    } else if (t === "battery") {
      ctx.fillStyle = "#22c55e"; ctx.strokeStyle = "#14532d"; ctx.lineWidth = 2;
      roundRect(-s/2, -s*0.38, s, s*0.76, 5); ctx.fill(); ctx.stroke();
      ctx.fillStyle = "#14532d"; ctx.fillRect(s/2 - 2, -s*0.16, 5, s*0.32);
      ctx.fillStyle = "#fff"; ctx.font = "bold " + s*0.5 + "px sans-serif";
      ctx.textAlign = "center"; ctx.textBaseline = "middle"; ctx.fillText("⚡", -2, 1);
    } else if (t === "piston") {
      ctx.fillStyle = "#a855f7"; ctx.strokeStyle = "#581c87"; ctx.lineWidth = 2;
      roundRect(-s*0.30, -s/2, s*0.6, s, 5); ctx.fill(); ctx.stroke();
      ctx.fillStyle = "#e9d5ff"; ctx.fillRect(-s*0.12, -s/2, s*0.24, s*0.55);
      ctx.fillStyle = "#fff"; ctx.font = "bold " + s*0.42 + "px sans-serif";
      ctx.textAlign = "center"; ctx.textBaseline = "middle"; ctx.fillText("⇪", 0, s*0.22);
    }
    ctx.restore();
  }
  function roundRect(x, y, w, h, r) {
    ctx.beginPath();
    ctx.moveTo(x + r, y);
    ctx.arcTo(x + w, y, x + w, y + h, r); ctx.arcTo(x + w, y + h, x, y + h, r);
    ctx.arcTo(x, y + h, x, y, r); ctx.arcTo(x, y, x + w, y, r);
    ctx.closePath();
  }

  function drawSky(v) {
    var grad = ctx.createLinearGradient(0, 0, 0, v.h);
    grad.addColorStop(0, "#0b2440"); grad.addColorStop(0.7, "#155e75"); grad.addColorStop(1, "#164e63");
    ctx.fillStyle = grad; ctx.fillRect(0, 0, v.w, v.h);
    ctx.strokeStyle = "rgba(103,232,249,.10)"; ctx.lineWidth = 1;
    for (var x = 0; x < v.w; x += 34) { ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, v.h); ctx.stroke(); }
    for (var y = 0; y < v.h; y += 34) { ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(v.w, y); ctx.stroke(); }
  }

  function gridOrigin(v) {
    var s = Math.min(MB_CELL, (v.w - 24) / MB_COLS, (v.h - 70) / MB_ROWS);
    return { s: s, x: (v.w - s * MB_COLS) / 2, y: v.h - 46 - s * MB_ROWS };
  }

  function drawBuild(v) {
    drawSky(v);
    var g = gridOrigin(v);
    var a = mbAnalyse(build, level());
    /* ground strip */
    ctx.fillStyle = "#14532d"; ctx.fillRect(0, v.h - 46, v.w, 46);
    ctx.fillStyle = "#22c55e"; ctx.fillRect(0, v.h - 46, v.w, 5);
    for (var c = 0; c < MB_COLS; c++) for (var r = 0; r < MB_ROWS; r++) {
      var x = g.x + c * g.s, y = g.y + r * g.s;
      ctx.strokeStyle = "rgba(165,243,252,.35)"; ctx.setLineDash([4, 4]);
      ctx.strokeRect(x + 1, y + 1, g.s - 2, g.s - 2); ctx.setLineDash([]);
      var t = build[mbKey(c, r)];
      if (t) drawPart(t, x + g.s/2, y + g.s/2, g.s - 4, 0, a.loose.indexOf(mbKey(c, r)) >= 0);
    }
    ctx.fillStyle = "#cffafe"; ctx.font = "600 13px sans-serif"; ctx.textAlign = "center";
    ctx.fillText("Tap a part, then tap a square to place it", v.w / 2, 20);
  }

  function drawRun(v) {
    drawSky(v);
    var camX = Math.max(0, state.x - v.w * 0.32);
    var baseY = v.h - 52;
    /* terrain */
    ctx.beginPath();
    var started = false;
    for (var sx = 0; sx <= v.w; sx += 8) {
      var wx = camX + sx, gh = level().ground(wx);
      if (gh < -9000) { started = false; continue; }
      var sy = baseY - gh;
      if (!started) { ctx.moveTo(sx, sy); started = true; } else ctx.lineTo(sx, sy);
    }
    ctx.strokeStyle = "#22c55e"; ctx.lineWidth = 5; ctx.stroke();
    ctx.lineTo(v.w, v.h); ctx.lineTo(0, v.h); ctx.closePath();
    ctx.fillStyle = "rgba(20,83,45,.85)"; ctx.fill();
    /* goal flag */
    var fx = level().goal - camX;
    if (fx > -40 && fx < v.w + 40) {
      var fy = baseY - Math.max(0, level().ground(level().goal));
      ctx.strokeStyle = "#f8fafc"; ctx.lineWidth = 3;
      ctx.beginPath(); ctx.moveTo(fx, fy); ctx.lineTo(fx, fy - 74); ctx.stroke();
      ctx.fillStyle = "#ef4444";
      ctx.beginPath(); ctx.moveTo(fx, fy - 74); ctx.lineTo(fx + 34, fy - 62); ctx.lineTo(fx, fy - 50); ctx.fill();
    }
    /* machine: build bbox, wheels at bottom row of build */
    var cells = Object.keys(build);
    if (!cells.length) return;
    var minC = 99, maxC = -1, maxR = -1;
    cells.forEach(function (k) { var p = mbParse(k);
      minC = Math.min(minC, p.c); maxC = Math.max(maxC, p.c); maxR = Math.max(maxR, p.r); });
    var s = 30;
    var mx = state.x - camX, my = baseY - state.y;
    ctx.save();
    ctx.translate(mx, my - s * 0.5);
    ctx.rotate(-state.angle * 0.85);
    cells.forEach(function (k) {
      var p = mbParse(k);
      var px = (p.c - (minC + maxC) / 2) * s;
      var py = (p.r - maxR) * s;
      drawPart(build[k], px, py, s - 3, state.wheelSpin, false);
    });
    if (level().crate) {
      ctx.fillStyle = "#b45309"; ctx.strokeStyle = "#78350f"; ctx.lineWidth = 2;
      var cy = (0 - maxR) * s - s * 0.9;
      roundRect(-s * 0.7, cy, s * 1.4, s * 0.9, 4); ctx.fill(); ctx.stroke();
      ctx.fillStyle = "#fff7ed"; ctx.font = "bold 11px sans-serif"; ctx.textAlign = "center";
      ctx.fillText(level().crate + " kg", 0, cy + s * 0.55);
    }
    ctx.restore();
    /* HUD */
    ctx.fillStyle = "rgba(2,6,23,.65)"; roundRect(10, 10, 196, 30, 8); ctx.fill();
    ctx.fillStyle = "#e0f2fe"; ctx.font = "600 13px sans-serif"; ctx.textAlign = "left";
    var dist = Math.max(0, Math.round((level().goal - state.x) / 10));
    ctx.fillText("🏁 " + dist + " m   ⏱ " + runTime.toFixed(1) + "s   " +
      Math.round(Math.abs(state.vx) / 10) + " km/h", 18, 29);
  }

  function draw() {
    var v = view();
    ctx.setTransform(v.dpr, 0, 0, v.dpr, 0, 0);
    if (mode === "run" && state) drawRun(v); else drawBuild(v);
  }

  /* ---- interaction ---- */
  canvas.addEventListener("pointerdown", function (ev) {
    if (mode !== "build") return;
    var rect = canvas.getBoundingClientRect();
    var v = view(), g = gridOrigin(v);
    var c = Math.floor((ev.clientX - rect.left - g.x) / g.s);
    var r = Math.floor((ev.clientY - rect.top - g.y) / g.s);
    if (c < 0 || c >= MB_COLS || r < 0 || r >= MB_ROWS) return;
    var k = mbKey(c, r);
    if (tool === "erase" || build[k] === tool) delete build[k];
    else if (usedCount(tool) < level().inv[tool]) build[k] = tool;
    else { els.msg.textContent = "No " + MB_PARTS[tool].name + " left in this level."; return; }
    renderPalette(); updateMsg(); draw();
  });

  function startRun() {
    var a = mbAnalyse(build, level());
    if (!a.canRun) { updateMsg(); return; }
    mode = "run"; runTime = 0; stuckTime = 0; pistonQueued = false;
    state = { x: 60, y: Math.max(0, level().ground(60)), vx: 0, vy: 0,
      angle: 0, grounded: true, wheelSpin: 0, pistonUsedAir: false };
    els.powerBtn.textContent = "■ Stop";
    els.pistonBtn.disabled = a.working.piston === 0;
    els.msg.textContent = a.working.piston
      ? "Rolling! Press PISTON at the right moment."
      : "Rolling! Watch it climb.";
    els.msg.className = "mb-msg ok";
    lastTs = performance.now();
    cancelAnimationFrame(raf);
    raf = requestAnimationFrame(tick);
  }
  function stopRun() {
    mode = "build"; state = null;
    cancelAnimationFrame(raf);
    els.powerBtn.textContent = "⚡ Power";
    els.pistonBtn.disabled = true;
    updateMsg(); draw();
  }
  function finish(win, text) {
    cancelAnimationFrame(raf);
    mode = "build";
    els.powerBtn.textContent = "⚡ Power";
    els.pistonBtn.disabled = true;
    if (win) {
      var a = mbAnalyse(build, level());
      var stars = runTime < 8 && a.parts <= 9 ? 3 : (runTime < 14 ? 2 : 1);
      if (stars > (progress[levelIdx] || 0)) {
        progress[levelIdx] = stars;
        try { localStorage.setItem("mbProgress", JSON.stringify(progress)); } catch (e) {}
      }
      els.stars.textContent = "★".repeat(stars) + "☆".repeat(3 - stars);
      els.msg.textContent = text + " " + runTime.toFixed(1) + "s with " + a.parts +
        " parts. Share your machine below!";
      renderLevels();
    } else {
      els.stars.textContent = "";
      els.msg.textContent = text;
    }
    els.msg.className = "mb-msg" + (win ? " ok" : "");
    draw();
  }
  function tick(ts) {
    if (mode !== "run") return;
    var dt = Math.min(0.033, (ts - lastTs) / 1000);
    lastTs = ts; runTime += dt;
    mbStep(state, build, level(), dt, pistonQueued);
    pistonQueued = false;
    draw();
    if (state.x >= level().goal) return finish(true, "🏁 Finished!");
    if (state.y < -160) return finish(false, "💥 Into the pit! More speed, or fire the piston earlier.");
    if (Math.abs(state.vx) < 6 && state.grounded && runTime > 2) stuckTime += dt; else stuckTime = 0;
    if (stuckTime > 3) return finish(false, "🛑 Stuck. Lighter frame, more motors, or more wheels for grip.");
    if (runTime > 45) return finish(false, "⏱ Time up. A stronger, lighter machine will get there.");
    raf = requestAnimationFrame(tick);
  }

  els.powerBtn.onclick = function () { mode === "run" ? stopRun() : startRun(); };
  els.resetBtn.onclick = function () { stopRun(); };
  els.clearBtn.onclick = function () { build = {}; stopRun(); renderPalette(); };
  els.pistonBtn.onclick = function () { pistonQueued = true; };
  document.addEventListener("keydown", function (ev) {
    if (ev.code === "Space" && mode === "run") { pistonQueued = true; ev.preventDefault(); }
  });

  els.shareBtn.onclick = function () {
    var url = location.origin + location.pathname + "?b=" + encodeURIComponent(mbEncode(build, levelIdx));
    var text = "I built a machine in Machine Builder ⚙ Can yours beat " + level().name + "?";
    if (navigator.share) {
      navigator.share({ title: "Machine Builder", text: text, url: url }).catch(function () {});
    } else if (navigator.clipboard) {
      navigator.clipboard.writeText(text + " " + url).then(function () {
        els.msg.textContent = "🔗 Link copied — your exact machine is inside it. Send it to a friend!";
        els.msg.className = "mb-msg ok";
      });
    }
  };

  window.addEventListener("resize", resize);
  sync(); resize();
})();
