/* نبض — محرّك الحركة: زوم بطيء + طبقات (مطر، ورق كرز، شرار، نجوم، ضباب، أشعة، بخار، توهج) */
(function () {
  'use strict';
  var dataEl = document.getElementById('nabd-data');
  if (!dataEl) return;

  var items = JSON.parse(dataEl.textContent);
  var grid = document.getElementById('nabdGrid');
  var chips = document.getElementById('nabdChips');
  var countEl = document.getElementById('nabdCount');
  var viewer = document.getElementById('nabdViewer');
  var stage = document.getElementById('nabdStage');
  var img = document.getElementById('nabdImg');
  var canvas = document.getElementById('nabdCanvas');
  var ctx = canvas.getContext('2d');
  var glow = document.getElementById('nabdGlow');
  var shimmer = document.getElementById('nabdShimmer');
  var flashEl = document.getElementById('nabdFlash');
  var grain = document.getElementById('nabdGrain');
  var titleEl = document.getElementById('nabdTitle');
  var metaEl = document.getElementById('nabdMeta');
  var prevBtn = document.getElementById('nabdPrev');
  var nextBtn = document.getElementById('nabdNext');
  var closeBtn = document.getElementById('nabdClose');
  var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  var CAT_COLOR = {
    'رومانسي': '#F7A8C4', 'أكشن': '#F97316', 'دارك': '#8B5CF6',
    'فانتازيا': '#38BDF8', 'فضاء': '#818CF8', 'كوزي': '#FBBF24',
    'نوستالجيا': '#F59E0B', 'ريترو': '#EC4899'
  };

  var idx = -1, raf = 0, lastTs = 0, clock = 0, paused = false;
  var W = 0, H = 0, dpr = 1, P = null, parts = [], mist = [];
  var flashNext = 2.5, flashT = -1, shootNext = 3;

  function rand(a, b) { return a + Math.random() * (b - a); }
  function clamp(v, a, b) { return v < a ? a : (v > b ? b : v); }

  /* ---------- خطة الحركة من وصف المانيفست ---------- */
  function planOf(m) {
    m = (m || '').toLowerCase();
    var p = { cam: 'none', rain: 0, petals: 0, embers: 0, stars: 0, dust: 0, mist: 0,
              rays: 0, bokeh: 0, glow: 0, flash: false, shoot: false, speed: false,
              shimmer: false, grain: false, lanterns: 0 };
    if (m.indexOf('rain') > -1) p.rain = m.indexOf('glass') > -1 ? 1.3 : 1;
    if (m.indexOf('petal') > -1) p.petals = 1;
    if (m.indexOf('ember') > -1 || m.indexOf('spark') > -1) p.embers = 1;
    if (m.indexOf('star') > -1) p.stars = 1;
    if (m.indexOf('dust') > -1 || m.indexOf('debris') > -1) p.dust = 1;
    if (m.indexOf('mist') > -1 || m.indexOf('fog') > -1 || m.indexOf('steam') > -1 || m.indexOf('smoke') > -1) p.mist = 1;
    if (m.indexOf('ray') > -1 || m.indexOf('beam') > -1) p.rays = 1;
    if (m.indexOf('bokeh') > -1) p.bokeh = 1;
    if (m.indexOf('glow') > -1 || m.indexOf('pulse') > -1 || m.indexOf('flicker') > -1 || m.indexOf('neon') > -1) p.glow = 1;
    if (m.indexOf('lightning') > -1) p.flash = true;
    if (m.indexOf('shooting') > -1) p.shoot = true;
    if (m.indexOf('speed') > -1) p.speed = true;
    if (m.indexOf('shimmer') > -1 || m.indexOf('sparkle') > -1 || m.indexOf('reflection') > -1 || m.indexOf('ripple') > -1) p.shimmer = true;
    if (m.indexOf('grain') > -1) p.grain = true;
    if (m.indexOf('lantern') > -1) p.lanterns = 1;
    if (m.indexOf('push') > -1) p.cam = 'push';
    else if (m.indexOf('pan') > -1) p.cam = 'pan';
    else if (m.indexOf('drift') > -1 || m.indexOf('wind') > -1 || m.indexOf('sweep') > -1) p.cam = 'drift';
    return p;
  }

  /* ---------- الجزيئات ---------- */
  function spawn(p) {
    parts = []; mist = [];
    var area = clamp((W * H) / (1280 * 720), 0.55, 1.8);
    var i, n;

    n = Math.round(150 * p.rain * area);
    for (i = 0; i < n; i++) parts.push({ k: 'rain', x: rand(-0.15, 1.05) * W, y: rand(-1, 1) * H,
      v: rand(760, 1180), len: rand(13, 32), a: rand(0.10, 0.26), w: rand(0.8, 1.6) });

    if (p.petals) { n = Math.round(34 * area);
      for (i = 0; i < n; i++) parts.push({ k: 'petal', x: rand(0, W), y: rand(-1, 1) * H,
        v: rand(24, 52), sw: rand(0.5, 1.3), ph: rand(0, 6.28), r: rand(3.5, 7.5),
        rot: rand(0, 6.28), vr: rand(-1.4, 1.4), a: rand(0.45, 0.85) }); }

    if (p.embers) { n = Math.round(60 * area);
      for (i = 0; i < n; i++) parts.push({ k: 'ember', x: rand(0, W), y: rand(0, H),
        v: rand(18, 62), sw: rand(0.4, 1.1), ph: rand(0, 6.28), r: rand(0.9, 2.4), a: rand(0.35, 0.9) }); }

    if (p.lanterns) { n = Math.round(16 * area);
      for (i = 0; i < n; i++) parts.push({ k: 'lantern', x: rand(0, W), y: rand(0, H),
        v: rand(10, 26), sw: rand(0.3, 0.8), ph: rand(0, 6.28), r: rand(2.2, 4.4), a: rand(0.5, 0.95) }); }

    if (p.stars) { n = Math.round(95 * area);
      for (i = 0; i < n; i++) parts.push({ k: 'star', x: rand(0, W), y: rand(0, H * 0.82),
        r: rand(0.5, 1.5), ph: rand(0, 6.28), sp: rand(0.6, 2.2), a: rand(0.25, 0.9) }); }

    if (p.dust) { n = Math.round(55 * area);
      for (i = 0; i < n; i++) parts.push({ k: 'dust', x: rand(0, W), y: rand(0, H),
        vx: rand(-9, 9), vy: rand(-14, -2), r: rand(0.6, 2), a: rand(0.12, 0.4), ph: rand(0, 6.28) }); }

    if (p.bokeh) { n = Math.round(18 * area);
      for (i = 0; i < n; i++) parts.push({ k: 'bokeh', x: rand(0, W), y: rand(0, H),
        vx: rand(-6, 6), vy: rand(-8, 4), r: rand(8, 26), a: rand(0.06, 0.16), ph: rand(0, 6.28) }); }

    if (p.speed) { n = Math.round(26 * area);
      for (i = 0; i < n; i++) parts.push({ k: 'speed', x: rand(0, W), y: rand(0, H),
        v: rand(900, 1700), len: rand(60, 190), a: rand(0.05, 0.14) }); }

    if (p.mist) for (i = 0; i < 5; i++) mist.push({ x: rand(0, W), y: rand(H * 0.25, H),
      r: rand(0.22, 0.5) * W, vx: rand(-7, 7), vy: rand(-3, 1), a: rand(0.05, 0.11), ph: rand(0, 6.28) });
  }

  function resize() {
    var r = stage.getBoundingClientRect();
    W = Math.max(1, r.width); H = Math.max(1, r.height);
    dpr = Math.min(2, window.devicePixelRatio || 1);
    canvas.width = Math.round(W * dpr); canvas.height = Math.round(H * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    if (P) spawn(P);
  }

  /* ---------- الرسم ---------- */
  function drawMist(t, dt) {
    for (var i = 0; i < mist.length; i++) {
      var b = mist[i];
      b.x += b.vx * dt; b.y += b.vy * dt;
      if (b.x < -b.r) b.x = W + b.r;
      if (b.x > W + b.r) b.x = -b.r;
      if (b.y < H * 0.1) b.y = H + b.r;
      if (b.y > H + b.r) b.y = H * 0.2;
      var a = b.a * (0.7 + 0.3 * Math.sin(t * 0.4 + b.ph));
      var g = ctx.createRadialGradient(b.x, b.y, 0, b.x, b.y, b.r);
      g.addColorStop(0, 'rgba(228,232,244,' + a.toFixed(3) + ')');
      g.addColorStop(1, 'rgba(228,232,244,0)');
      ctx.fillStyle = g;
      ctx.beginPath(); ctx.arc(b.x, b.y, b.r, 0, 6.2832); ctx.fill();
    }
  }

  function drawRays(t) {
    ctx.save();
    ctx.globalCompositeOperation = 'screen';
    for (var i = 0; i < 4; i++) {
      var cx = W * (0.18 + i * 0.22) + Math.sin(t * 0.25 + i) * W * 0.03;
      var wdt = W * (0.05 + (i % 2) * 0.03);
      var g = ctx.createLinearGradient(cx, 0, cx + wdt * 0.6, H);
      g.addColorStop(0, 'rgba(255,240,214,0.16)');
      g.addColorStop(0.6, 'rgba(255,240,214,0.05)');
      g.addColorStop(1, 'rgba(255,240,214,0)');
      ctx.fillStyle = g;
      ctx.beginPath();
      ctx.moveTo(cx - wdt * 0.25, -10);
      ctx.lineTo(cx + wdt * 0.25, -10);
      ctx.lineTo(cx + wdt * 1.1, H + 10);
      ctx.lineTo(cx + wdt * 0.1, H + 10);
      ctx.closePath(); ctx.fill();
    }
    ctx.restore();
  }

  function step(ts) {
    raf = requestAnimationFrame(step);
    if (!lastTs) lastTs = ts;
    var dt = Math.min(0.05, (ts - lastTs) / 1000);
    lastTs = ts;
    if (paused) return;
    clock += dt;
    var t = clock;

    ctx.clearRect(0, 0, W, H);

    if (P.mist) drawMist(t, dt);
    if (P.rays) drawRays(t);

    for (var i = 0; i < parts.length; i++) {
      var q = parts[i];
      if (q.k === 'rain') {
        q.y += q.v * dt; q.x += q.v * 0.16 * dt;
        if (q.y > H + q.len) { q.y = -q.len; q.x = rand(-0.15, 1.05) * W; }
        if (q.x > W * 1.1) q.x = -10;
        ctx.strokeStyle = 'rgba(214,228,255,' + q.a.toFixed(3) + ')';
        ctx.lineWidth = q.w;
        ctx.beginPath(); ctx.moveTo(q.x, q.y); ctx.lineTo(q.x - q.len * 0.16, q.y - q.len); ctx.stroke();
      } else if (q.k === 'petal') {
        q.y += q.v * dt;
        q.x += Math.sin(t * q.sw + q.ph) * 22 * dt;
        q.rot += q.vr * dt;
        if (q.y > H + 10) { q.y = -10; q.x = rand(0, W); }
        ctx.save(); ctx.translate(q.x, q.y); ctx.rotate(q.rot);
        ctx.fillStyle = 'rgba(247,183,200,' + q.a.toFixed(3) + ')';
        ctx.beginPath(); ctx.ellipse(0, 0, q.r, q.r * 0.55, 0, 0, 6.2832); ctx.fill();
        ctx.restore();
      } else if (q.k === 'ember') {
        q.y -= q.v * dt; q.x += Math.sin(t * q.sw + q.ph) * 14 * dt;
        if (q.y < -6) { q.y = H + 6; q.x = rand(0, W); }
        var ea = q.a * (0.55 + 0.45 * Math.sin(t * 3 + q.ph));
        ctx.fillStyle = 'rgba(255,176,96,' + ea.toFixed(3) + ')';
        ctx.beginPath(); ctx.arc(q.x, q.y, q.r, 0, 6.2832); ctx.fill();
      } else if (q.k === 'lantern') {
        q.y -= q.v * dt; q.x += Math.sin(t * q.sw + q.ph) * 10 * dt;
        if (q.y < -10) { q.y = H + 10; q.x = rand(0, W); }
        var lg = ctx.createRadialGradient(q.x, q.y, 0, q.x, q.y, q.r * 4);
        lg.addColorStop(0, 'rgba(255,198,120,' + (q.a * 0.85).toFixed(3) + ')');
        lg.addColorStop(1, 'rgba(255,198,120,0)');
        ctx.fillStyle = lg;
        ctx.beginPath(); ctx.arc(q.x, q.y, q.r * 4, 0, 6.2832); ctx.fill();
      } else if (q.k === 'star') {
        var sa = q.a * (0.35 + 0.65 * Math.abs(Math.sin(t * q.sp + q.ph)));
        ctx.fillStyle = 'rgba(255,255,255,' + sa.toFixed(3) + ')';
        ctx.beginPath(); ctx.arc(q.x, q.y, q.r, 0, 6.2832); ctx.fill();
      } else if (q.k === 'dust') {
        q.x += q.vx * dt; q.y += q.vy * dt;
        if (q.y < -8) { q.y = H + 8; q.x = rand(0, W); }
        if (q.x < -8) q.x = W + 8;
        if (q.x > W + 8) q.x = -8;
        ctx.fillStyle = 'rgba(255,246,226,' + q.a.toFixed(3) + ')';
        ctx.beginPath(); ctx.arc(q.x, q.y, q.r, 0, 6.2832); ctx.fill();
      } else if (q.k === 'bokeh') {
        q.x += q.vx * dt; q.y += q.vy * dt;
        if (q.y < -q.r) { q.y = H + q.r; q.x = rand(0, W); }
        if (q.x < -q.r) q.x = W + q.r;
        if (q.x > W + q.r) q.x = -q.r;
        var ba = q.a * (0.7 + 0.3 * Math.sin(t * 0.9 + q.ph));
        var bg = ctx.createRadialGradient(q.x, q.y, 0, q.x, q.y, q.r);
        bg.addColorStop(0, 'rgba(255,238,206,' + ba.toFixed(3) + ')');
        bg.addColorStop(0.7, 'rgba(255,238,206,' + (ba * 0.45).toFixed(3) + ')');
        bg.addColorStop(1, 'rgba(255,238,206,0)');
        ctx.fillStyle = bg;
        ctx.beginPath(); ctx.arc(q.x, q.y, q.r, 0, 6.2832); ctx.fill();
      } else if (q.k === 'speed') {
        q.x -= q.v * dt;
        if (q.x < -q.len) { q.x = W + q.len; q.y = rand(0, H); }
        ctx.strokeStyle = 'rgba(255,255,255,' + q.a.toFixed(3) + ')';
        ctx.lineWidth = 1.4;
        ctx.beginPath(); ctx.moveTo(q.x, q.y); ctx.lineTo(q.x + q.len, q.y); ctx.stroke();
      } else if (q.k === 'shoot') {
        q.x += q.vx * dt; q.y += q.vy * dt;
        var fade = clamp(1 - (t - q.born) / 1.4, 0, 1);
        var sg = ctx.createLinearGradient(q.x, q.y, q.x - q.vx * 0.08, q.y - q.vy * 0.08);
        sg.addColorStop(0, 'rgba(255,255,255,' + (0.85 * fade).toFixed(3) + ')');
        sg.addColorStop(1, 'rgba(255,255,255,0)');
        ctx.strokeStyle = sg; ctx.lineWidth = 2;
        ctx.beginPath(); ctx.moveTo(q.x, q.y);
        ctx.lineTo(q.x - q.vx * 0.08, q.y - q.vy * 0.08); ctx.stroke();
        if (fade <= 0 || q.x > W + 80 || q.y > H + 80) q.dead = true;
      }
    }
    for (var z = parts.length - 1; z >= 0; z--) if (parts[z].dead) parts.splice(z, 1);

    if (P.shoot) {
      shootNext -= dt;
      if (shootNext <= 0) {
        shootNext = rand(5, 11);
        parts.push({ k: 'shoot', x: rand(W * 0.15, W * 0.85), y: rand(0, H * 0.25),
          vx: rand(420, 760), vy: rand(140, 300), born: t });
      }
    }

    /* الكاميرا */
    var k = 0.5 - 0.5 * Math.cos((t / 26) * 6.2832);
    var sx = 1.01, tx = 0, ty = 0;
    if (P.cam === 'push') { sx = 1.02 + 0.10 * k; }
    else if (P.cam === 'pan') { sx = 1.08; tx = (k * 2 - 1) * 2.4; }
    else if (P.cam === 'drift') { sx = 1.06; tx = Math.sin(t * 0.12) * 1.5; ty = Math.cos(t * 0.09) * 1.1; }
    img.style.transform = 'translate3d(' + tx.toFixed(2) + '%,' + ty.toFixed(2) + '%,0) scale(' + sx.toFixed(4) + ')';

    /* التوهج */
    if (P.glow) {
      var gA = 0.30 + 0.22 * Math.sin(t * 1.7) + 0.06 * Math.sin(t * 5.3);
      glow.style.opacity = clamp(gA, 0.05, 0.62).toFixed(3);
    }

    /* البرق */
    if (P.flash) {
      flashNext -= dt;
      if (flashNext <= 0) { flashNext = rand(4.5, 9.5); flashT = 0; }
      if (flashT >= 0) {
        flashT += dt;
        var fa = flashT < 0.06 ? 0.85 : (flashT < 0.14 ? 0.12 : (flashT < 0.2 ? 0.55 : Math.max(0, 0.55 - (flashT - 0.2) * 4)));
        flashEl.style.opacity = fa.toFixed(3);
        if (flashT > 0.5) { flashT = -1; flashEl.style.opacity = 0; }
      }
    }
  }

  function start() {
    cancelAnimationFrame(raf);
    lastTs = 0; clock = 0; paused = false;
    raf = requestAnimationFrame(step);
  }
  function stop() { cancelAnimationFrame(raf); raf = 0; }

  /* ---------- الفتح والإغلاق ---------- */
  function paintFx(it) {
    var col = CAT_COLOR[it.c] || '#E8A45C';
    glow.style.background = 'radial-gradient(circle at 50% 46%, ' + col + 'cc, ' + col + '33 42%, transparent 68%)';
    glow.style.opacity = 0;
    shimmer.style.opacity = P.shimmer ? 0.85 : 0;
    grain.style.opacity = P.grain ? 0.07 : 0;
    flashEl.style.opacity = 0;
    flashNext = rand(1.5, 4); flashT = -1;
    shootNext = rand(2, 5);
  }

  function open(i) {
    if (i < 0 || i >= items.length) return;
    idx = i;
    var it = items[i];
    P = planOf(it.m);
    img.src = it.f;
    img.alt = it.t + ' — خلفية من نبض';
    titleEl.textContent = it.t;
    metaEl.textContent = it.c + ' · ' + it.n + ' من 25';
    viewer.classList.add('is-open');
    viewer.setAttribute('aria-hidden', 'false');
    document.body.classList.add('nabd-lock');
    resize();
    paintFx(it);
    if (reduce) { img.style.transform = 'scale(1.01)'; }
    else start();
  }

  function close() {
    stop();
    viewer.classList.remove('is-open');
    viewer.setAttribute('aria-hidden', 'true');
    document.body.classList.remove('nabd-lock');
    img.removeAttribute('src');
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    idx = -1;
  }

  function go(dir) {
    if (idx < 0) return;
    open((idx + dir + items.length) % items.length);
  }

  /* ---------- الشبكة والفلاتر ---------- */
  if (grid) {
    grid.addEventListener('click', function (e) {
      var btn = e.target.closest ? e.target.closest('.nabd-open') : null;
      if (!btn) return;
      open(parseInt(btn.parentNode.getAttribute('data-n'), 10) - 1);
    });
  }
  if (chips) {
    chips.addEventListener('click', function (e) {
      var b = e.target.closest ? e.target.closest('.chip') : null;
      if (!b) return;
      var cat = b.getAttribute('data-cat');
      var all = chips.querySelectorAll('.chip');
      for (var i = 0; i < all.length; i++) all[i].classList.toggle('is-on', all[i] === b);
      var cards = grid.querySelectorAll('.nabd-card');
      var shown = 0;
      for (var j = 0; j < cards.length; j++) {
        var on = cat === 'all' || cards[j].getAttribute('data-cat') === cat;
        cards[j].hidden = !on;
        if (on) shown++;
      }
      if (countEl) countEl.textContent = shown + ' خلفية';
    });
  }

  if (prevBtn) prevBtn.addEventListener('click', function (e) { e.stopPropagation(); go(-1); });
  if (nextBtn) nextBtn.addEventListener('click', function (e) { e.stopPropagation(); go(1); });
  if (closeBtn) closeBtn.addEventListener('click', function (e) { e.stopPropagation(); close(); });
  if (viewer) viewer.addEventListener('click', function (e) { if (e.target === viewer) close(); });
  if (stage) stage.addEventListener('click', function () {
    paused = !paused;
    if (!paused) lastTs = 0;
  });
  document.addEventListener('keydown', function (e) {
    if (!viewer.classList.contains('is-open')) return;
    if (e.key === 'Escape') close();
    else if (e.key === 'ArrowLeft') go(1);
    else if (e.key === 'ArrowRight') go(-1);
  });
  window.addEventListener('resize', function () { if (idx >= 0) resize(); });
  document.addEventListener('visibilitychange', function () {
    if (document.hidden) stop();
    else if (idx >= 0 && !reduce) { lastTs = 0; start(); }
  });

  /* فتح خلفية معيّنة من اللينك: nabd.html?w=7 */
  var m = /[?&]w=(\d+)/.exec(window.location.search);
  if (m) {
    var n = parseInt(m[1], 10);
    if (n >= 1 && n <= items.length) setTimeout(function () { open(n - 1); }, 60);
  }
})();
