/* ============================================================
   EncoreCyber — interactions
   ============================================================ */
(function () {
  "use strict";
  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---------- year ---------- */
  var y = document.getElementById("year");
  if (y) y.textContent = new Date().getFullYear();

  /* ---------- duplicate partner logos for seamless loop ---------- */
  var logoTrack = document.querySelector(".logo-marquee-track");
  if (logoTrack) {
    var chips = Array.prototype.slice.call(logoTrack.children);
    chips.forEach(function (chip) {
      var c = chip.cloneNode(true);
      c.setAttribute("aria-hidden", "true");
      logoTrack.appendChild(c);
    });
  }

  /* ---------- scroll progress ---------- */
  var prog = document.querySelector(".scroll-progress");
  if (prog) {
    var updateProg = function () {
      var h = document.documentElement;
      var max = h.scrollHeight - h.clientHeight;
      prog.style.width = (max > 0 ? (h.scrollTop / max) * 100 : 0) + "%";
    };
    updateProg();
    window.addEventListener("scroll", updateProg, { passive: true });
    window.addEventListener("resize", updateProg);
  }

  /* ---------- headline word rotator ---------- */
  var rotWord = document.querySelector(".rotator-word");
  if (rotWord && !reduce) {
    var words = ["your risk.", "your team.", "your reality.", "your budget."];
    var wi = 0;
    setInterval(function () {
      rotWord.classList.add("swap-out");
      setTimeout(function () {
        wi = (wi + 1) % words.length;
        rotWord.textContent = words[wi];
        rotWord.classList.remove("swap-out");
        rotWord.classList.add("swap-in");
        setTimeout(function () { rotWord.classList.remove("swap-in"); }, 500);
      }, 400);
    }, 2600);
  }

  /* ---------- nav scroll state ---------- */
  var nav = document.getElementById("nav");
  var onScroll = function () {
    if (window.scrollY > 24) nav.classList.add("scrolled");
    else nav.classList.remove("scrolled");
  };
  onScroll();
  window.addEventListener("scroll", onScroll, { passive: true });

  /* ---------- mobile menu ---------- */
  var toggle = document.querySelector(".nav-toggle");
  var links = document.querySelector(".nav-links");
  if (toggle) {
    toggle.addEventListener("click", function () {
      var open = links.classList.toggle("open");
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
    });
    links.addEventListener("click", function (e) {
      if (e.target.tagName === "A") {
        links.classList.remove("open");
        toggle.setAttribute("aria-expanded", "false");
      }
    });
  }

  /* ---------- cursor glow ---------- */
  var glow = document.querySelector(".cursor-glow");
  if (glow && window.matchMedia("(hover:hover) and (pointer:fine)").matches) {
    var gx = 0, gy = 0, cx = 0, cy = 0;
    window.addEventListener("mousemove", function (e) { gx = e.clientX; gy = e.clientY; });
    (function loop() {
      cx += (gx - cx) * 0.15; cy += (gy - cy) * 0.15;
      glow.style.transform = "translate(" + cx + "px," + cy + "px) translate(-50%,-50%)";
      requestAnimationFrame(loop);
    })();
  }

  /* ---------- card spotlight ---------- */
  document.querySelectorAll(".card").forEach(function (card) {
    card.addEventListener("pointermove", function (e) {
      var r = card.getBoundingClientRect();
      card.style.setProperty("--mx", (e.clientX - r.left) + "px");
      card.style.setProperty("--my", (e.clientY - r.top) + "px");
    });
  });

  /* ---------- magnetic buttons ---------- */
  if (!reduce && window.matchMedia("(hover:hover) and (pointer:fine)").matches) {
    document.querySelectorAll(".magnetic").forEach(function (el) {
      el.addEventListener("mousemove", function (e) {
        var r = el.getBoundingClientRect();
        var mx = e.clientX - r.left - r.width / 2;
        var my = e.clientY - r.top - r.height / 2;
        el.style.transform = "translate(" + mx * 0.22 + "px," + my * 0.32 + "px)";
      });
      el.addEventListener("mouseleave", function () { el.style.transform = ""; });
    });
  }

  /* ---------- reveal on scroll ---------- */
  var revs = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window && !reduce) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) { en.target.classList.add("in"); io.unobserve(en.target); }
      });
    }, { threshold: 0.16, rootMargin: "0px 0px -8% 0px" });
    revs.forEach(function (r) { io.observe(r); });
  } else {
    revs.forEach(function (r) { r.classList.add("in"); });
  }

  /* ---------- count-up ---------- */
  function animateCount(el) {
    var to = parseFloat(el.getAttribute("data-to")) || 0;
    var prefix = el.getAttribute("data-prefix") || "";
    var suffix = el.getAttribute("data-suffix") || "";
    if (reduce) { el.textContent = prefix + to + suffix; return; }
    var start = performance.now(), dur = 1400;
    function step(now) {
      var p = Math.min((now - start) / dur, 1);
      var eased = 1 - Math.pow(1 - p, 3);
      el.textContent = prefix + Math.round(to * eased) + suffix;
      if (p < 1) requestAnimationFrame(step);
    }
    requestAnimationFrame(step);
  }
  var counts = document.querySelectorAll(".count");
  if ("IntersectionObserver" in window) {
    var co = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) { animateCount(en.target); co.unobserve(en.target); }
      });
    }, { threshold: 0.6 });
    counts.forEach(function (c) { co.observe(c); });
  } else {
    counts.forEach(animateCount);
  }

  /* ---------- terminal typing ---------- */
  var typed = document.getElementById("typed");
  if (typed) {
    var lines = [
      { t: "$ encore assess --target acme-corp", c: "b" },
      { t: "→ scanning cloud posture ......... ", c: "m" },
      { t: "  AWS · Azure · M365 configured  ✓", c: "g" },
      { t: "→ identity & access review ....... ", c: "m" },
      { t: "  ! 3 accounts without MFA", c: "y" },
      { t: "→ endpoint coverage .............. ", c: "m" },
      { t: "  212 / 212 protected  ✓", c: "g" },
      { t: "→ prioritizing by business risk .. ", c: "m" },
      { t: "  report ready → top 3 fixes queued", c: "g" },
      { t: "$ _", c: "b" }
    ];
    var terminalStarted = false;
    function runTerminal() {
      if (terminalStarted) return; terminalStarted = true;
      if (reduce) { typed.innerHTML = lines.map(function (l) { return l.c ? '<span class="' + l.c + '">' + l.t + "</span>" : l.t; }).join("\n"); return; }
      var li = 0, ci = 0;
      function tick() {
        if (li >= lines.length) return;
        var line = lines[li];
        if (ci === 0 && li > 0) typed.innerHTML += "\n";
        if (ci < line.t.length) {
          var chunk = line.t.slice(0, ci + 1);
          var prev = typed.innerHTML.split("\n");
          prev[prev.length - 1] = line.c ? '<span class="' + line.c + '">' + chunk + "</span>" : chunk;
          typed.innerHTML = prev.join("\n");
          ci++;
          setTimeout(tick, 18 + Math.random() * 30);
        } else {
          li++; ci = 0;
          setTimeout(tick, 260);
        }
      }
      tick();
    }
    var term = document.querySelector(".terminal");
    if ("IntersectionObserver" in window) {
      var to2 = new IntersectionObserver(function (e) {
        if (e[0].isIntersecting) { runTerminal(); to2.disconnect(); }
      }, { threshold: 0.4 });
      to2.observe(term);
    } else { runTerminal(); }
  }

  /* ---------- contact form (demo, no backend) ---------- */
  var form = document.querySelector(".contact-form");
  if (form) {
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var note = form.querySelector(".form-note");
      var email = form.querySelector('[name="email"]');
      if (!email.value || !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email.value)) {
        note.style.color = "#febc2e";
        note.textContent = "Please enter a valid work email.";
        email.focus();
        return;
      }
      note.style.color = "";
      note.textContent = "Thanks — this is a demo form. Wire it to your inbox or CRM to go live.";
      form.reset();
    });
  }

  /* ---------- defense visualization (threat graph + live feed) ---------- */
  var dcanvas = document.querySelector(".defense-canvas");
  var feedList = document.getElementById("feedList");
  var feedCount = document.getElementById("feedCount");
  if (dcanvas) {
    var dctx = dcanvas.getContext("2d");
    var dw, dh, ddpr, nodes = [], center = { x: 0, y: 0 }, threats = [], pulses = [], tick = 0;
    var events = [
      { k: "block", t: "Brute-force login blocked", m: "src 194.31.x.x · endpoint DE-4471" },
      { k: "block", t: "Ransomware behavior isolated", m: "process encrypt.exe · WKS-1183" },
      { k: "warn", t: "Impossible-travel sign-in", m: "user j.reyes · flagged for review" },
      { k: "block", t: "Malicious attachment quarantined", m: "invoice.zip · mailbox finance@" },
      { k: "block", t: "Suspicious PowerShell contained", m: "SRV-02 · encoded command" },
      { k: "info", t: "New admin grant detected", m: "Azure AD · change verified" },
      { k: "block", t: "C2 callback denied", m: "outbound 45.9.x.x · firewall rule" },
      { k: "warn", t: "MFA fatigue attempt", m: "user m.tan · 14 prompts in 2m" },
      { k: "block", t: "Credential stuffing stopped", m: "1,204 attempts · rate-limited" },
      { k: "info", t: "Endpoint agent updated", m: "212/212 hosts · policy v4.7" }
    ];
    var ei = 0;

    function dsize() {
      ddpr = Math.min(window.devicePixelRatio || 1, 2);
      dw = dcanvas.clientWidth; dh = dcanvas.clientHeight;
      dcanvas.width = dw * ddpr; dcanvas.height = dh * ddpr;
      dctx.setTransform(ddpr, 0, 0, ddpr, 0, 0);
      center = { x: dw / 2, y: dh / 2 };
      nodes = [];
      var count = Math.max(7, Math.min(12, Math.floor(dw / 70)));
      for (var i = 0; i < count; i++) {
        var ang = (i / count) * Math.PI * 2 + 0.3;
        var rad = Math.min(dw, dh) * (0.30 + Math.random() * 0.12);
        nodes.push({ x: center.x + Math.cos(ang) * rad, y: center.y + Math.sin(ang) * rad * 0.82, ang: ang, phase: Math.random() * Math.PI * 2 });
      }
    }

    function pushFeed(ev) {
      if (!feedList) return;
      var li = document.createElement("li");
      li.className = "feed-item fi-" + ev.k;
      var ico = ev.k === "block" ? "✓" : (ev.k === "warn" ? "!" : "i");
      var now = new Date();
      var hh = String(now.getHours()).padStart(2, "0"), mm = String(now.getMinutes()).padStart(2, "0"), ss = String(now.getSeconds()).padStart(2, "0");
      li.innerHTML = '<span class="fi-ico">' + ico + '</span><span class="fi-body"><span class="fi-title">' + ev.t + '</span><span class="fi-meta">' + hh + ':' + mm + ':' + ss + ' · ' + ev.m + '</span></span>';
      feedList.insertBefore(li, feedList.firstChild);
      while (feedList.children.length > 6) feedList.removeChild(feedList.lastChild);
      if (feedCount) feedCount.textContent = Math.min(999, (parseInt(feedCount.textContent, 10) || 0) + 1);
    }

    function spawnThreat() {
      if (!nodes.length) return;
      var n = nodes[Math.floor(Math.random() * nodes.length)];
      threats.push({ node: n, p: 0, ev: events[ei % events.length] });
      ei++;
    }

    function ddraw() {
      tick++;
      dctx.clearRect(0, 0, dw, dh);
      // links
      for (var i = 0; i < nodes.length; i++) {
        var n = nodes[i];
        var pulse = 0.5 + 0.5 * Math.sin(tick * 0.03 + n.phase);
        dctx.beginPath(); dctx.moveTo(center.x, center.y); dctx.lineTo(n.x, n.y);
        dctx.strokeStyle = "rgba(30,144,255," + (0.10 + pulse * 0.10) + ")"; dctx.lineWidth = 1; dctx.stroke();
      }
      // perimeter nodes
      for (i = 0; i < nodes.length; i++) {
        n = nodes[i];
        var pl = 0.5 + 0.5 * Math.sin(tick * 0.05 + n.phase);
        dctx.beginPath(); dctx.arc(n.x, n.y, 4.5, 0, Math.PI * 2);
        dctx.fillStyle = "rgba(58,168,255," + (0.5 + pl * 0.5) + ")"; dctx.fill();
        dctx.beginPath(); dctx.arc(n.x, n.y, 9, 0, Math.PI * 2);
        dctx.strokeStyle = "rgba(58,168,255,.18)"; dctx.lineWidth = 1; dctx.stroke();
      }
      // threats travelling inward
      for (i = threats.length - 1; i >= 0; i--) {
        var th = threats[i];
        th.p += 0.012;
        var x = n_lerp(th.node.x, center.x, th.p), y = n_lerp(th.node.y, center.y, th.p);
        var col = th.p < 0.82 ? "255,95,87" : "55,230,208";
        dctx.beginPath(); dctx.arc(x, y, 5, 0, Math.PI * 2);
        dctx.fillStyle = "rgba(" + col + ",1)"; dctx.shadowColor = "rgba(" + col + ",.9)"; dctx.shadowBlur = 14; dctx.fill(); dctx.shadowBlur = 0;
        if (th.p >= 1) { pulses.push({ r: 8, a: 1 }); pushFeed(th.ev); threats.splice(i, 1); }
      }
      // center node
      var cp = 0.5 + 0.5 * Math.sin(tick * 0.04);
      dctx.beginPath(); dctx.arc(center.x, center.y, 26, 0, Math.PI * 2);
      dctx.fillStyle = "rgba(30,144,255,.06)"; dctx.fill();
      dctx.beginPath(); dctx.arc(center.x, center.y, 15 + cp * 2, 0, Math.PI * 2);
      dctx.fillStyle = "rgba(30,144,255,.9)"; dctx.shadowColor = "rgba(30,144,255,.9)"; dctx.shadowBlur = 20; dctx.fill(); dctx.shadowBlur = 0;
      dctx.fillStyle = "#04121a"; dctx.font = "700 13px 'Space Grotesk',sans-serif"; dctx.textAlign = "center"; dctx.textBaseline = "middle";
      dctx.fillText("SOC", center.x, center.y + 1);
      // block pulses
      for (i = pulses.length - 1; i >= 0; i--) {
        var pu = pulses[i]; pu.r += 2.4; pu.a -= 0.03;
        dctx.beginPath(); dctx.arc(center.x, center.y, pu.r, 0, Math.PI * 2);
        dctx.strokeStyle = "rgba(55,230,208," + Math.max(0, pu.a) + ")"; dctx.lineWidth = 2; dctx.stroke();
        if (pu.a <= 0) pulses.splice(i, 1);
      }
      requestAnimationFrame(ddraw);
    }
    function n_lerp(a, b, t) { return a + (b - a) * t; }

    var dio = ("IntersectionObserver" in window) ? new IntersectionObserver(function (e) {
      if (e[0].isIntersecting) { startDefense(); dio.disconnect(); }
    }, { threshold: 0.25 }) : null;
    var defStarted = false;
    function startDefense() {
      if (defStarted) return; defStarted = true;
      dsize();
      if (reduce) {
        // static: draw one frame + seed feed
        ddrawStatic();
        events.slice(0, 5).forEach(pushFeed);
        return;
      }
      ddraw();
      spawnThreat();
      setInterval(spawnThreat, 2600);
      setTimeout(spawnThreat, 1200);
    }
    function ddrawStatic() {
      dctx.clearRect(0, 0, dw, dh);
      nodes.forEach(function (n) {
        dctx.beginPath(); dctx.moveTo(center.x, center.y); dctx.lineTo(n.x, n.y);
        dctx.strokeStyle = "rgba(30,144,255,.16)"; dctx.stroke();
        dctx.beginPath(); dctx.arc(n.x, n.y, 4.5, 0, Math.PI * 2); dctx.fillStyle = "#3aa8ff"; dctx.fill();
      });
      dctx.beginPath(); dctx.arc(center.x, center.y, 16, 0, Math.PI * 2); dctx.fillStyle = "#1e90ff"; dctx.fill();
      dctx.fillStyle = "#04121a"; dctx.font = "700 13px sans-serif"; dctx.textAlign = "center"; dctx.textBaseline = "middle"; dctx.fillText("SOC", center.x, center.y);
    }
    window.addEventListener("resize", function () { if (defStarted) dsize(); });
    if (dio) dio.observe(dcanvas); else startDefense();
  }

  /* ---------- hero particle network ---------- */
  var canvas = document.querySelector(".hero-canvas");
  if (canvas && !reduce) {
    var ctx = canvas.getContext("2d");
    var w, h, dpr, particles, mouse = { x: -999, y: -999 };
    function size() {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = canvas.clientWidth; h = canvas.clientHeight;
      canvas.width = w * dpr; canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      var count = Math.min(90, Math.floor((w * h) / 16000));
      particles = [];
      for (var i = 0; i < count; i++) {
        particles.push({
          x: Math.random() * w, y: Math.random() * h,
          vx: (Math.random() - 0.5) * 0.4, vy: (Math.random() - 0.5) * 0.4,
          r: Math.random() * 1.6 + 0.6
        });
      }
    }
    function draw() {
      ctx.clearRect(0, 0, w, h);
      for (var i = 0; i < particles.length; i++) {
        var p = particles[i];
        p.x += p.vx; p.y += p.vy;
        if (p.x < 0 || p.x > w) p.vx *= -1;
        if (p.y < 0 || p.y > h) p.vy *= -1;
        // mouse repel
        var mdx = p.x - mouse.x, mdy = p.y - mouse.y;
        var md = Math.sqrt(mdx * mdx + mdy * mdy);
        if (md < 120) { p.x += (mdx / md) * 1.2; p.y += (mdy / md) * 1.2; }
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = "rgba(55,230,208,.55)";
        ctx.fill();
        for (var j = i + 1; j < particles.length; j++) {
          var q = particles[j];
          var dx = p.x - q.x, dy = p.y - q.y;
          var d = Math.sqrt(dx * dx + dy * dy);
          if (d < 128) {
            ctx.beginPath();
            ctx.moveTo(p.x, p.y); ctx.lineTo(q.x, q.y);
            ctx.strokeStyle = "rgba(55,230,208," + (0.14 * (1 - d / 128)) + ")";
            ctx.lineWidth = 1;
            ctx.stroke();
          }
        }
      }
      requestAnimationFrame(draw);
    }
    window.addEventListener("resize", size);
    canvas.addEventListener("pointermove", function (e) {
      var r = canvas.getBoundingClientRect();
      mouse.x = e.clientX - r.left; mouse.y = e.clientY - r.top;
    });
    canvas.addEventListener("pointerleave", function () { mouse.x = -999; mouse.y = -999; });
    size(); draw();
  }
})();
