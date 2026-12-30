/* ============================================================
   Candidate 1 — Elegant Academic — render + interactions
   ============================================================ */
(function () {
  "use strict";
  var S = window.SITE;
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var el = function (tag, cls, html) {
    var e = document.createElement(tag);
    if (cls) e.className = cls;
    if (html != null) e.innerHTML = html;
    return e;
  };

  /* ---- small inline icons (no icon-font dependency) ---- */
  var ICON = {
    mail: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/></svg>',
    scholar: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 2 1 8l11 6 9-4.9V17h2V8L12 2zM5 13.2V17c0 1.7 3.1 3 7 3s7-1.3 7-3v-3.8l-7 3.8-7-3.6z"/></svg>',
    github: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 1.7a10.3 10.3 0 0 0-3.26 20.1c.52.1.71-.22.71-.5v-1.9c-2.9.63-3.5-1.24-3.5-1.24-.47-1.2-1.15-1.52-1.15-1.52-.94-.64.07-.63.07-.63 1.04.08 1.59 1.07 1.59 1.07.93 1.59 2.44 1.13 3.03.86.09-.67.36-1.13.66-1.39-2.32-.26-4.76-1.16-4.76-5.16 0-1.14.41-2.07 1.07-2.8-.11-.26-.46-1.32.1-2.75 0 0 .87-.28 2.85 1.07a9.9 9.9 0 0 1 5.19 0c1.98-1.35 2.85-1.07 2.85-1.07.56 1.43.21 2.49.1 2.75.67.73 1.07 1.66 1.07 2.8 0 4.01-2.44 4.9-4.77 5.16.37.32.7.95.7 1.92v2.85c0 .28.19.61.72.5A10.3 10.3 0 0 0 12 1.7z"/></svg>',
    orcid: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20zM8.2 7.6a.94.94 0 1 1 0 1.88.94.94 0 0 1 0-1.88zM7.3 10.6h1.8v6.8H7.3v-6.8zm3.3 0h3.3c2.1 0 3.6 1.5 3.6 3.4 0 1.9-1.5 3.4-3.7 3.4h-3.2v-6.8zm1.8 1.6v3.6h1.3c1.3 0 2.1-.8 2.1-1.8 0-1.1-.7-1.8-2.1-1.8h-1.3z"/></svg>',
    linkedin: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M4.98 3.5A2.5 2.5 0 1 1 5 8.5a2.5 2.5 0 0 1-.02-5zM3 9h4v12H3V9zm6 0h3.8v1.6h.05c.53-1 1.83-2.05 3.76-2.05C20.6 8.55 22 10.2 22 13.4V21h-4v-6.7c0-1.6-.03-3.66-2.23-3.66-2.23 0-2.57 1.74-2.57 3.54V21H9V9z"/></svg>',
    doc: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><path d="M14 2v6h6M8 13h8M8 17h6"/></svg>',
  };

  /* ---- author list with self highlight ---- */
  function authors(list) {
    return list
      .map(function (a) {
        var bare = a.replace(/[†*#]/g, "").trim();
        return bare === "Kang J." ? '<span class="me">' + a + "</span>" : a;
      })
      .join(", ");
  }

  function link(href, label, icon, primary) {
    return (
      '<a class="btn' + (primary ? " btn-primary" : "") + '" href="' + href + '"' +
      (href.indexOf("mailto:") === 0 ? "" : ' target="_blank" rel="noopener"') + ">" +
      (icon ? '<span class="ico">' + icon + "</span>" : "") + label + "</a>"
    );
  }

  /* ---- HERO ---- */
  $("#hero-role").textContent = S.role + " · " + S.affiliation;
  $("#hero-name").textContent = S.name;
  var actions =
    link("mailto:" + S.email, "Email", ICON.mail, true) +
    link(S.cv, "CV", ICON.doc) +
    link(S.links.scholar, "Scholar", ICON.scholar) +
    link(S.links.github, "GitHub", ICON.github) +
    link(S.links.orcid, "ORCID", ICON.orcid);
  $("#hero-actions").innerHTML = actions;
  $("#hero-img").src = S.portrait;

  /* ---- ABOUT ---- */
  $("#about-bio").innerHTML = S.bio.map(function (p) { return "<p>" + p + "</p>"; }).join("");
  $("#about-interests").innerHTML = S.interests.map(function (i) { return "<li>" + i + "</li>"; }).join("");

  /* ---- RESEARCH ---- */
  $("#research-list").innerHTML = S.research
    .map(function (r) {
      return (
        '<article class="research-item reveal"><div class="research-content"><h3>' + r.title + '</h3>' +
         '<ul class="research-bullets">' + r.bullets.map(function (b) { return "<li>" + b + "</li>"; }).join("") + '</ul>' +
         '<div class="research-tags">' + r.tags.map(function (t) { return "<span>" + t + "</span>"; }).join("") + '</div></div>' +
         (r.figure ? '<figure class="research-figure"><img src="' + r.figure.src + '" alt="' + r.figure.alt + '"><figcaption><a href="' + r.figure.href + '" target="_blank" rel="noopener">' + r.figure.caption + '</a></figcaption></figure>' : "") +
         '</article>'
      );
    })
    .join("");

  /* ---- PUBLICATIONS ---- */
  $("#scholar-link").href = S.links.scholar;
  function pubItem(p) {
    var links = Object.keys(p.links || {})
      .map(function (k) { return '<a href="' + p.links[k] + '" target="_blank" rel="noopener">' + k + "</a>"; })
      .join("");
    return (
      '<div class="pub' + (p.selected ? " is-selected" : "") + '">' +
      '<div class="pub-year">' + p.year + "</div><div>" +
      '<p class="pub-title">' + p.title + (p.note ? '<span class="pub-note">' + p.note + "</span>" : "") + "</p>" +
      '<p class="pub-authors">' + authors(p.authors) + "</p>" +
      '<p class="pub-venue"><em>' + p.venue + "</em></p>" +
      (p.abstract ? '<p class="pub-abstract">' + p.abstract + "</p>" : "") +
      (links ? '<p class="pub-links">' + links + "</p>" : "") +
      "</div></div>"
    );
  }
  var groups = [
    ["Peer-reviewed", S.publications.peerReviewed],
     ["In revision", S.publications.inRevision],
    ["Under review", S.publications.underReview],
     ["Preprints", S.publications.preprints],
    ["In preparation", S.publications.inPreparation],
  ];
  $("#pub-groups").innerHTML = groups
    .map(function (g) {
      if (!g[1] || !g[1].length) return "";
      return '<div class="reveal"><p class="pub-group-title">' + g[0] + "</p>" + g[1].map(pubItem).join("") + "</div>";
    })
    .join("");

  $("#pres-list").innerHTML = S.presentations
    .map(function (p) {
      return (
        '<li class="reveal"><span class="pres-title">' + p.title + "</span><br>" +
        '<span class="pres-meta">' + authors(p.authors) + " · <em>" + p.venue + "</em>, " + p.year +
        (p.note ? " · " + p.note : "") + "</span></li>"
      );
    })
    .join("");

  /* ---- NEWS ---- */
  function fmtDate(d) {
    var months = ["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"];
    var parts = d.split("-");
     if (parts.length === 1) return parts[0];
     if (parts.length === 2) return months[parseInt(parts[1], 10) - 1] + " " + parts[0];
     
    return months[parseInt(parts[1], 10) - 1] + " " + parseInt(parts[2], 10) + ", " + parts[0];
  }
  $("#news-list").innerHTML = S.news
    .map(function (n) {
      return '<li class="reveal"><span class="news-date">' + fmtDate(n.date) + '</span><span class="news-body">' + n.html + "</span></li>";
    })
    .join("");

  /* ---- CV ---- */
  $("#cv-link").href = S.cv;
  $("#cv-education").innerHTML = S.education
    .map(function (e) {
      return (
        '<div class="cv-row"><div class="cv-main">' +
        (e.logo ? '<img class="cv-logo" src="' + e.logo + '" alt="">' : "") +
        '<div><div class="cv-role">' + e.degree + '</div><div class="cv-sub">' + e.school + (e.detail ? " — " + e.detail : "") + "</div></div></div>" +
        '<div class="cv-date">' + e.date + "</div></div>"
      );
    })
    .join("");

  $("#cv-experience").innerHTML = S.experience
    .map(function (x) {
      var links = Object.keys(x.links || {})
        .map(function (k) { return '<a href="' + x.links[k] + '" target="_blank" rel="noopener">' + k + "</a>"; })
        .join("");
      return (
        '<div class="cv-row"><div style="width:100%">' +
        '<div class="cv-exp-head"><div class="cv-role">' + x.role + " · " + x.org + '</div><div class="cv-date">' + x.date + "</div></div>" +
        (x.mentors ? '<div class="cv-mentors">Mentored by ' + x.mentors + "</div>" : "") +
        '<ul class="cv-points">' + x.points.map(function (p) { return "<li>" + p + "</li>"; }).join("") + "</ul>" +
        (links ? '<div class="cv-inline-links">' + links + "</div>" : "") +
        "</div></div>"
      );
    })
    .join("");

  $("#cv-teaching").innerHTML = S.teaching
    .map(function (t) {
      return '<div class="cv-row"><div class="cv-main"><div><div class="cv-role">' + t.role + '</div><div class="cv-sub">' + t.org + "</div></div></div><div class=\"cv-date\">" + t.date + "</div></div>";
    })
    .join("");

  $("#cv-mentoring").innerHTML = S.mentoring
    .map(function (m) {
      return '<div class="cv-row"><div class="cv-main"><div><div class="cv-role">' + m.name + '</div><div class="cv-sub">' + m.detail + "</div></div></div><div class=\"cv-date\">" + m.date + "</div></div>";
    })
    .join("");

  $("#cv-awards").innerHTML = S.awards
    .map(function (a) {
      return '<div class="cv-row"><div class="cv-main"><div><div class="cv-role">' + a.name + '</div><div class="cv-sub">' + a.org + "</div></div></div><div class=\"cv-date\">" + a.date + "</div></div>";
    })
    .join("");

  $("#cv-skills").innerHTML = S.skills
    .map(function (s) {
      return '<div class="skill-group"><h4>' + s.group + '</h4><div class="skill-tags">' + s.items.map(function (i) { return "<span>" + i + "</span>"; }).join("") + "</div></div>";
    })
    .join("");

  /* ---- CONTACT ---- */
  $("#contact-lead").innerHTML =
    "I’m always glad to talk about brain dynamics, neuroimaging, and affective neuroscience — or potential collaborations. Reach me at <a href='mailto:" +
    S.email + "'>" + S.email + "</a>.";
  $("#contact-actions").innerHTML =
    link("mailto:" + S.email, "Email", ICON.mail, true) +
    link(S.links.linkedin, "LinkedIn", ICON.linkedin) +
    link(S.links.github, "GitHub", ICON.github) +
    link(S.links.scholar, "Scholar", ICON.scholar);

  $("#footer-name").textContent = "© " + new Date().getFullYear() + " " + S.name;

  /* ---- Hero connectome — subtle, interactive (light theme) ----
     Faint indigo nodes drift and link by proximity; near the cursor they
     brighten and thread toward it. Kept low-contrast so the heading stays
     the clear focus. Static single frame under reduced-motion; pauses when
     the tab is hidden. */
  (function connectome() {
    var canvas = $("#net");
    if (!canvas) return;
    var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    var host = canvas.parentElement;
    var ctx = canvas.getContext("2d");
    var dpr = Math.min(window.devicePixelRatio || 1, 2);
    var W = 0, H = 0, nodes = [], LINK = 150, INK = "61,63,143";
    var mouse = { x: -1e4, y: -1e4, on: false };

    function resize() {
      W = host.clientWidth; H = host.clientHeight;
      canvas.width = W * dpr; canvas.height = H * dpr;
      canvas.style.width = W + "px"; canvas.style.height = H + "px";
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      var target = Math.min(48, Math.round((W * H) / 22000));
      nodes = [];
      for (var i = 0; i < target; i++) {
        nodes.push({
          x: Math.random() * W, y: Math.random() * H,
          vx: (Math.random() - 0.5) * 0.22, vy: (Math.random() - 0.5) * 0.22,
          r: 1.3 + Math.random() * 1.8,
        });
      }
    }

    function draw() {
      ctx.clearRect(0, 0, W, H);
      for (var i = 0; i < nodes.length; i++) {
        var n = nodes[i];
        n.x += n.vx; n.y += n.vy;
        if (n.x < 0 || n.x > W) n.vx *= -1;
        if (n.y < 0 || n.y > H) n.vy *= -1;
        if (mouse.on) {
          var mx = n.x - mouse.x, my = n.y - mouse.y, md = Math.hypot(mx, my);
          if (md < 110 && md > 0.01) { n.x += (mx / md) * (110 - md) * 0.012; n.y += (my / md) * (110 - md) * 0.012; }
        }
      }
      // proximity edges
      ctx.lineWidth = 0.7;
      for (var a = 0; a < nodes.length; a++) {
        for (var b = a + 1; b < nodes.length; b++) {
          var dx = nodes[a].x - nodes[b].x, dy = nodes[a].y - nodes[b].y;
          var d = Math.sqrt(dx * dx + dy * dy);
          if (d < LINK) {
            ctx.strokeStyle = "rgba(" + INK + "," + (0.10 * (1 - d / LINK)).toFixed(3) + ")";
            ctx.beginPath(); ctx.moveTo(nodes[a].x, nodes[a].y); ctx.lineTo(nodes[b].x, nodes[b].y); ctx.stroke();
          }
        }
      }
      // threads reaching to the cursor + brighten nearby nodes
      for (var k = 0; k < nodes.length; k++) {
        var nd = nodes[k], near = 0;
        if (mouse.on) {
          var cd = Math.hypot(nd.x - mouse.x, nd.y - mouse.y);
          if (cd < 150) {
            near = 1 - cd / 150;
            ctx.strokeStyle = "rgba(" + INK + "," + (0.28 * near).toFixed(3) + ")";
            ctx.lineWidth = 0.9;
            ctx.beginPath(); ctx.moveTo(nd.x, nd.y); ctx.lineTo(mouse.x, mouse.y); ctx.stroke();
          }
        }
        ctx.beginPath();
        ctx.arc(nd.x, nd.y, nd.r + near * 1.2, 0, Math.PI * 2);
        ctx.fillStyle = "rgba(" + INK + "," + (0.16 + 0.5 * near).toFixed(3) + ")";
        ctx.fill();
      }
      raf = requestAnimationFrame(draw);
    }

    var raf = null;
    function start() { if (!raf) raf = requestAnimationFrame(draw); }
    function stop() { if (raf) { cancelAnimationFrame(raf); raf = null; } }

    resize();
    window.addEventListener("resize", resize, { passive: true });
    host.addEventListener("mousemove", function (e) {
      var rect = canvas.getBoundingClientRect();
      mouse.x = e.clientX - rect.left; mouse.y = e.clientY - rect.top; mouse.on = true;
    });
    host.addEventListener("mouseleave", function () { mouse.on = false; mouse.x = mouse.y = -1e4; });
    document.addEventListener("visibilitychange", function () { document.hidden ? stop() : start(); });

    if (reduce) { draw(); stop(); } else { start(); }
  })();

  /* ---- Reveal on scroll ---- */
  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (!reduce && "IntersectionObserver" in window) {
    var io = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (en) {
          if (en.isIntersecting) { en.target.classList.add("in"); io.unobserve(en.target); }
        });
      },
      { threshold: 0.12 }
    );
    document.querySelectorAll(".reveal").forEach(function (n) { io.observe(n); });
  } else {
    document.querySelectorAll(".reveal").forEach(function (n) { n.classList.add("in"); });
  }

  /* ---- Nav: scrolled state, active link, mobile toggle ---- */
  var nav = $("#nav");
  var onScroll = function () { nav.classList.toggle("scrolled", window.scrollY > 8); };
  onScroll();
  window.addEventListener("scroll", onScroll, { passive: true });

  var toggle = $(".nav-toggle"), links = $(".nav-links");
  toggle.addEventListener("click", function () {
    var open = links.classList.toggle("open");
    toggle.setAttribute("aria-expanded", open ? "true" : "false");
  });
  links.addEventListener("click", function (e) {
    if (e.target.tagName === "A") { links.classList.remove("open"); toggle.setAttribute("aria-expanded", "false"); }
  });

  var navMap = {};
  document.querySelectorAll(".nav-links a").forEach(function (a) {
    navMap[a.getAttribute("href").slice(1)] = a;
  });
  if ("IntersectionObserver" in window) {
    var spy = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (en) {
          var a = navMap[en.target.id];
          if (a && en.isIntersecting) {
            document.querySelectorAll(".nav-links a").forEach(function (x) { x.classList.remove("active"); });
            a.classList.add("active");
          }
        });
      },
      { rootMargin: "-45% 0px -50% 0px" }
    );
    ["about","research","publications","news","cv","contact"].forEach(function (id) {
      var s = document.getElementById(id); if (s) spy.observe(s);
    });
  }
})();
