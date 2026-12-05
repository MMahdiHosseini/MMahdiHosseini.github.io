/* ==========================================================================
   Background animation: a slow "neural network".
   Nodes drift, link to close neighbours, and small gold signals travel along
   the links and light up the nodes they reach. The cursor gently pushes nodes
   away and draws faint links to them.

   Light on purpose: ~35 fps, at most ~90 nodes, pauses in background tabs,
   a single static frame when the visitor prefers reduced motion.
   Tune the look with the SETTINGS below, colours come from CSS (--net, --net-g, --net-a).
   ========================================================================== */
(function () {
  'use strict';
  var canvas = document.getElementById('net');
  if (!canvas || !canvas.getContext) return;

  /* SETTINGS ------------------------------------------------------------- */
  var SETTINGS = {
    maxNodes: 90,          // upper limit of nodes on large screens
    density: 17000,        // screen pixels per node (bigger = fewer nodes)
    speed: 0.22,           // drift speed
    link: 170,             // max link distance in px
    signals: 12,           // max travelling signals at once
    signalEvery: 520       // ms between new signals
  };

  var ctx = canvas.getContext('2d');
  var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var dpr = 1, w = 0, h = 0, linkDist = SETTINGS.link;
  var nodes = [], edges = [], pulses = [];
  var mouse = { x: -9999, y: -9999, on: false };
  var raf = 0, last = 0, nextSignal = 0;
  var col = { net: '120,225,205', gold: '217,183,110', a: 1 };

  function readColors() {
    var cs = getComputedStyle(document.documentElement);
    col.net = (cs.getPropertyValue('--net') || col.net).trim();
    col.gold = (cs.getPropertyValue('--net-g') || col.gold).trim();
    var a = parseFloat(cs.getPropertyValue('--net-a'));
    col.a = isNaN(a) ? 1 : a;
    if (reduce) draw(0);
  }

  function rand(a, b) { return a + Math.random() * (b - a); }

  function build() {
    var n = Math.round(Math.min(SETTINGS.maxNodes, Math.max(26, (w * h) / SETTINGS.density)));
    if (w < 700) n = Math.round(n * 0.7);
    linkDist = Math.min(SETTINGS.link, Math.max(105, w * 0.13));
    nodes = [];
    for (var i = 0; i < n; i++) {
      nodes.push({ x: rand(0, w), y: rand(0, h), vx: rand(-1, 1) * SETTINGS.speed, vy: rand(-1, 1) * SETTINGS.speed, r: rand(1.1, 2.3), f: 0 });
    }
    pulses = [];
  }

  function resize() {
    dpr = Math.min(window.devicePixelRatio || 1, 1.5);
    w = window.innerWidth; h = window.innerHeight;
    canvas.width = Math.round(w * dpr); canvas.height = Math.round(h * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    build();
    if (reduce) draw(0);
  }

  function spawn(from) {
    if (pulses.length >= SETTINGS.signals) return;
    var cand = [], i, e;
    for (i = 0; i < edges.length; i++) {
      e = edges[i];
      if (from === undefined || e[0] === from || e[1] === from) cand.push(e);
    }
    if (!cand.length) return;
    e = cand[(Math.random() * cand.length) | 0];
    var rev = from !== undefined ? e[1] === from : Math.random() < 0.5;
    pulses.push({ a: rev ? e[1] : e[0], b: rev ? e[0] : e[1], t: 0, s: 1 / rand(700, 1300) });
  }

  function draw(dt) {
    var i, j, a, b, dx, dy, d, al, n = nodes.length, netP = 'rgba(' + col.net + ',', goldP = 'rgba(' + col.gold + ',';
    ctx.clearRect(0, 0, w, h);

    /* move nodes */
    if (dt) {
      var k = dt / 16.7;
      for (i = 0; i < n; i++) {
        a = nodes[i];
        a.x += a.vx * k; a.y += a.vy * k;
        if (a.x < -20) a.x = w + 20; else if (a.x > w + 20) a.x = -20;
        if (a.y < -20) a.y = h + 20; else if (a.y > h + 20) a.y = -20;
        if (mouse.on) {
          dx = a.x - mouse.x; dy = a.y - mouse.y; d = dx * dx + dy * dy;
          if (d < 19600 && d > 1) { d = Math.sqrt(d); a.x += (dx / d) * (140 - d) * 0.012 * k; a.y += (dy / d) * (140 - d) * 0.012 * k; }
        }
        if (a.f > 0.01) a.f *= Math.pow(0.94, k); else a.f = 0;
      }
    }

    /* links */
    edges.length = 0;
    ctx.lineWidth = 1;
    var ld2 = linkDist * linkDist;
    for (i = 0; i < n; i++) {
      a = nodes[i];
      for (j = i + 1; j < n; j++) {
        b = nodes[j]; dx = a.x - b.x; dy = a.y - b.y; d = dx * dx + dy * dy;
        if (d < ld2) {
          d = Math.sqrt(d); al = (1 - d / linkDist) * 0.42 * col.a;
          ctx.strokeStyle = netP + al.toFixed(3) + ')';
          ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(b.x, b.y); ctx.stroke();
          edges.push([i, j]);
        }
      }
      if (mouse.on) {
        dx = a.x - mouse.x; dy = a.y - mouse.y; d = Math.sqrt(dx * dx + dy * dy);
        if (d < 170) { ctx.strokeStyle = goldP + ((1 - d / 170) * 0.5 * Math.max(col.a, 0.7)).toFixed(3) + ')'; ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(mouse.x, mouse.y); ctx.stroke(); }
      }
    }

    /* nodes */
    for (i = 0; i < n; i++) {
      a = nodes[i];
      ctx.fillStyle = netP + ((0.6 + a.f * 0.3) * col.a).toFixed(3) + ')';
      ctx.beginPath(); ctx.arc(a.x, a.y, a.r + a.f * 2.2, 0, 6.2832); ctx.fill();
      if (a.f > 0.05) {
        ctx.fillStyle = goldP + (a.f * 0.35).toFixed(3) + ')';
        ctx.beginPath(); ctx.arc(a.x, a.y, a.r + 5 + a.f * 7, 0, 6.2832); ctx.fill();
      }
    }

    /* signals */
    if (dt) {
      for (i = pulses.length - 1; i >= 0; i--) {
        var p = pulses[i], A = nodes[p.a], B = nodes[p.b];
        p.t += dt * p.s;
        if (p.t >= 1) {
          B.f = 1; pulses.splice(i, 1);
          if (Math.random() < 0.6) spawn(p.b);          // the signal moves on through the network
          continue;
        }
        var hx = A.x + (B.x - A.x) * p.t, hy = A.y + (B.y - A.y) * p.t, tt = Math.max(0, p.t - 0.22);
        var tx = A.x + (B.x - A.x) * tt, ty = A.y + (B.y - A.y) * tt;
        var g = ctx.createLinearGradient(tx, ty, hx, hy);
        g.addColorStop(0, goldP + '0)'); g.addColorStop(1, goldP + (0.9 * Math.max(col.a, 0.8)).toFixed(3) + ')');
        ctx.strokeStyle = g; ctx.lineWidth = 1.6; ctx.beginPath(); ctx.moveTo(tx, ty); ctx.lineTo(hx, hy); ctx.stroke();
        ctx.fillStyle = goldP + '0.22)'; ctx.beginPath(); ctx.arc(hx, hy, 5, 0, 6.2832); ctx.fill();
        ctx.fillStyle = goldP + '1)'; ctx.beginPath(); ctx.arc(hx, hy, 2, 0, 6.2832); ctx.fill();
      }
    }
  }

  function frame(now) {
    raf = requestAnimationFrame(frame);
    if (now - last < 28) return;                          // ~35 fps is plenty for a background
    var dt = Math.min(now - last, 60); last = now;
    if (now > nextSignal) { spawn(); nextSignal = now + SETTINGS.signalEvery * rand(0.7, 1.5); }
    draw(dt);
  }
  function start() { if (!raf && !reduce) { last = performance.now(); raf = requestAnimationFrame(frame); } }
  function stop() { if (raf) { cancelAnimationFrame(raf); raf = 0; } }

  /* events */
  var rt = 0;
  window.addEventListener('resize', function () { clearTimeout(rt); rt = setTimeout(resize, 150); });
  document.addEventListener('visibilitychange', function () { if (document.hidden) stop(); else start(); });
  window.addEventListener('pointermove', function (e) {
    if (e.pointerType === 'touch') return;
    mouse.x = e.clientX; mouse.y = e.clientY; mouse.on = true;
  }, { passive: true });
  document.documentElement.addEventListener('pointerleave', function () { mouse.on = false; });
  window.addEventListener('blur', function () { mouse.on = false; });

  /* re-read colours whenever the theme changes */
  if (window.MutationObserver) {
    new MutationObserver(readColors).observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });
  }

  readColors();
  resize();
  if (reduce) draw(0); else { draw(16); start(); }
  requestAnimationFrame(function () { canvas.classList.add('on'); });
})();
