/* Renders the site from content.js. You normally don't need to edit this file. */
(function () {
  "use strict";
  var C = window.PORTFOLIO;
  if (!C) { document.body.innerHTML = "<p style='padding:2rem'>content.js is missing or has a syntax error.</p>"; return; }

  var $ = function (id) { return document.getElementById(id); };
  function esc(s) {
    return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }
  // Flags placeholder text with a dashed outline so it's easy to spot what still needs editing.
  function ph(s) { return /\[PLACEHOLDER\]|\(guess/.test(s) ? " placeholder" : ""; }
  function t(s) { return esc(String(s || "").replace(/\s*\[PLACEHOLDER\]\s*/g, "").replace(/\s*\(guess\)\s*/g, "")); }
  function link(href, label, cls) {
    if (!href) return "";
    var ext = /^https?:/.test(href);
    return '<a class="btn ' + (cls || "") + '" href="' + esc(href) + '"' + (ext ? ' target="_blank" rel="noopener"' : "") + ">" + esc(label) + "</a>";
  }
  function show(id, on) { var el = $(id); if (el && on === false) el.hidden = true; return on !== false; }

  var P = C.profile, S = C.site || {};

  // Site meta
  document.title = S.title || P.name;
  var md = document.querySelector('meta[name="description"]'); if (md && S.description) md.content = S.description;
  if (S.accent) document.documentElement.style.setProperty("--accent", S.accent);

  // Navigation
  var sections = [
    ["about", "Intro", C.about], ["projects", "Projects", C.projects], ["cv", "CV", C.experience],
    ["credentials", "Credentials", C.credentials], ["pitch", "Pitch deck", C.pitch],
    ["affiliations", "Affiliations", C.affiliations], ["testimonials", "", C.testimonials], ["contact", "Contact", {}]
  ];
  $("brand").textContent = t(P.name);
  $("nav").innerHTML = sections.filter(function (s) { return s[1] && (!s[2] || s[2].show !== false); })
    .map(function (s) { return '<a href="#' + s[0] + '">' + s[1] + "</a>"; }).join("");
  sections.forEach(function (s) { if (s[2] && s[2].show === false) show(s[0], false); });

  // Hero
  $("availability").textContent = P.availability || "";
  if (!P.availability) $("availability").hidden = true;
  $("name").innerHTML = t(P.name) + (P.postNominals ? ' <span class="postnominals">' + esc(P.postNominals) + "</span>" : ""); $("name").className = ph(P.name);
  $("headline").innerHTML = t(P.headline); $("headline").className = "headline" + ph(P.headline);
  $("tagline").innerHTML = t(P.tagline); $("tagline").className = "tagline" + ph(P.tagline);
  $("photo").src = P.photo || ""; $("photo").alt = "Photo of " + t(P.name);
  var L = P.links || {};
  $("hero-cta").innerHTML = link(P.cvPdf, "Download CV") + link("#contact", "Contact me", "ghost") +
    link(L.linkedin, "LinkedIn", "ghost") + link(L.github, "GitHub", "ghost");
  $("hero-meta").innerHTML = [P.location ? "📍 " + t(P.location) : "", (P.workModes || []).length ? "💼 " + esc(P.workModes.join(" · ")) : ""]
    .filter(Boolean).map(function (x) { return "<li>" + x + "</li>"; }).join("");
  $("highlights").innerHTML = (P.highlights || []).map(function (h) {
    return "<div><dt>" + esc(h.value) + "</dt><dd>" + esc(h.label) + "</dd></div>";
  }).join("");

  // About
  if (show("about", C.about && C.about.show)) {
    $("about-text").innerHTML = C.about.paragraphs.map(function (p) { return '<p class="' + ph(p) + '">' + t(p) + "</p>"; }).join("");
    $("target-roles").innerHTML = (C.about.targetRoles || []).map(function (r) { return '<li class="' + ph(r) + '">' + t(r) + "</li>"; }).join("");
    var sk = C.about.skills || {};
    $("skills").innerHTML = Object.keys(sk).map(function (k) {
      return '<div class="card"><h3>' + esc(k) + '</h3><ul class="chips">' + sk[k].map(function (s) { return "<li>" + esc(s) + "</li>"; }).join("") + "</ul></div>";
    }).join("");
  }

  // Projects with filters
  if (show("projects", C.projects && C.projects.show)) {
    var items = C.projects.items || [];
    var cats = ["All"].concat(items.map(function (p) { return p.category; }).filter(function (c, i, a) { return c && a.indexOf(c) === i; }));
    var renderProjects = function (cat) {
      $("project-list").innerHTML = items.filter(function (p) { return cat === "All" || p.category === cat; }).map(function (p) {
        var l = p.links || {};
        return '<article class="card project">' +
          (p.image ? '<img src="' + esc(p.image) + '" alt="" loading="lazy">' : "") +
          '<span class="kicker">' + esc(p.category) + (p.year ? " · " + esc(p.year) : "") + "</span>" +
          '<h3 class="' + ph(p.title) + '">' + t(p.title) + "</h3><p>" + t(p.summary) + "</p>" +
          '<ul class="par">' +
          (p.problem ? "<li><b>Problem</b> " + t(p.problem) + "</li>" : "") +
          (p.action ? "<li><b>Action</b> " + t(p.action) + "</li>" : "") +
          (p.result ? "<li><b>Result</b> <strong>" + t(p.result) + "</strong></li>" : "") + "</ul>" +
          '<ul class="chips">' + (p.tags || []).map(function (x) { return "<li>" + esc(x) + "</li>"; }).join("") + "</ul>" +
          '<div class="cta">' + link(l.details, /doi\.org/.test(l.details) ? "Paper" : "Case study", "small") + link(l.demo, "Demo", "small ghost") + link(l.repo, "Code", "small ghost") + "</div>" +
          "</article>";
      }).join("");
    };
    $("filters").innerHTML = cats.map(function (c, i) { return '<button type="button" aria-pressed="' + (i === 0) + '" data-cat="' + esc(c) + '">' + esc(c) + "</button>"; }).join("");
    $("filters").addEventListener("click", function (e) {
      var b = e.target.closest("button"); if (!b) return;
      [].forEach.call(this.children, function (x) { x.setAttribute("aria-pressed", x === b); });
      renderProjects(b.dataset.cat);
    });
    renderProjects("All");
  }

  // CV
  if (show("cv", C.experience && C.experience.show)) {
    $("cv-actions").innerHTML = link(P.cvPdf, "Download CV (PDF)") + '<button class="btn ghost" type="button" onclick="window.print()">Print this page</button>';
    $("experience").innerHTML = C.experience.items.map(function (x) {
      return '<li><span class="when">' + esc(x.start) + " – " + esc(x.end) + (x.location ? " · " + t(x.location) : "") + "</span>" +
        '<h4 class="' + ph(x.role) + '">' + t(x.role) + "</h4><div>" + t(x.company) + "</div>" +
        "<ul>" + (x.bullets || []).map(function (b) { return "<li>" + t(b) + "</li>"; }).join("") + "</ul></li>";
    }).join("");
    var ed = C.education && C.education.show !== false ? C.education.items : [];
    $("education").innerHTML = ed.map(function (e) {
      return '<li class="' + ph(e.degree) + '"><strong>' + t(e.degree) + "</strong><br>" + t(e.school) + '<br><span class="when">' + esc(e.year) + (e.note ? " · " + t(e.note) : "") + "</span></li>";
    }).join("");
  }

  // Credentials
  if (show("credentials", C.credentials && C.credentials.show)) {
    $("credential-list").innerHTML = C.credentials.items.map(function (c) {
      var initials = t(c.name).split(/\s+/).filter(function (w) { return /^[A-Z]/.test(w); }).slice(0, 2).map(function (w) { return w[0]; }).join("");
      return '<div class="card cred"><div class="badge">' + (c.badge ? '<img src="' + esc(c.badge) + '" alt="">' : esc(initials || "✓")) + "</div>" +
        '<div><h3 class="' + ph(c.name) + '">' + t(c.name) + "</h3><p>" + t(c.issuer) + (c.year ? " · " + esc(c.year) : "") + "</p>" +
        (c.id ? "<p>ID: " + esc(c.id) + "</p>" : "") +
        (c.verifyUrl ? '<p><a href="' + esc(c.verifyUrl) + '" target="_blank" rel="noopener">' + (/\.pdf$/i.test(c.verifyUrl) ? "View certificate" : "Verify") + ' ↗</a></p>' : "") + "</div></div>";
    }).join("");
  }

  // Pitch deck
  if (show("pitch", C.pitch && C.pitch.show)) {
    var slides = C.pitch.slides || [], i = 0;
    $("pitch-actions").innerHTML = link(C.pitch.pdf, "Download deck (PDF)");
    var draw = function () {
      var s = slides[i];
      $("slide").innerHTML = '<div class="num">' + (i + 1) + " / " + slides.length + "</div><h3>" + t(s.title) + "</h3><ul>" +
        s.points.map(function (p) { return '<li class="' + ph(p) + '">' + t(p) + "</li>"; }).join("") + "</ul>";
      $("slide-count").textContent = "Slide " + (i + 1) + " of " + slides.length;
    };
    var go = function (d) { i = (i + d + slides.length) % slides.length; draw(); };
    $("prev").onclick = function () { go(-1); };
    $("next").onclick = function () { go(1); };
    $("deck").addEventListener("keydown", function (e) { if (e.key === "ArrowLeft") go(-1); if (e.key === "ArrowRight") go(1); });
    if (slides.length) draw();
  }

  // Affiliations
  if (show("affiliations", C.affiliations && C.affiliations.show)) {
    $("affiliation-list").innerHTML = C.affiliations.items.map(function (a) {
      var name = a.url ? '<a href="' + esc(a.url) + '" target="_blank" rel="noopener">' + t(a.name) + "</a>" : t(a.name);
      return '<div class="card affil">' + (a.logo ? '<img src="' + esc(a.logo) + '" alt="">' : "") +
        '<h3 class="' + ph(a.name) + '">' + name + "</h3><p>" + esc(a.role) + (a.since ? " · since " + esc(a.since) : "") + "</p></div>";
    }).join("");
  }

  // Testimonials
  if (show("testimonials", C.testimonials && C.testimonials.show)) {
    $("testimonial-list").innerHTML = C.testimonials.items.map(function (q) {
      return '<figure class="card quote"><blockquote class="' + ph(q.quote) + '">“' + t(q.quote) + "”</blockquote><figcaption><strong>" + esc(q.name) + "</strong>, " + esc(q.title) + "</figcaption></figure>";
    }).join("");
  }

  // Contact
  $("contact-lead").textContent = "Hiring for a role that fits? I reply within one business day.";
  $("contact-cta").innerHTML = link(P.email ? "mailto:" + P.email : "", "Email me") + link(L.calendly, "Book a call", "ghost") +
    link(L.linkedin, "LinkedIn", "ghost") + link(P.phone ? "tel:" + P.phone.replace(/\s/g, "") : "", "Call", "ghost");
  $("footer").innerHTML = "<span>© " + new Date().getFullYear() + " " + t(P.name) + "</span><span>" +
    (L.github ? '<a href="' + esc(L.github) + '" target="_blank" rel="noopener">Source on GitHub</a>' : "") + "</span>";

  // Theme
  var root = document.documentElement, saved = localStorage.getItem("theme");
  if (saved) root.dataset.theme = saved;
  else if (window.matchMedia("(prefers-color-scheme: dark)").matches) root.dataset.theme = "dark";
  $("theme-toggle").onclick = function () {
    root.dataset.theme = root.dataset.theme === "dark" ? "light" : "dark";
    localStorage.setItem("theme", root.dataset.theme);
  };

  // Mobile menu
  $("menu-toggle").onclick = function () {
    var open = $("nav").classList.toggle("open"); this.setAttribute("aria-expanded", open);
  };
  $("nav").addEventListener("click", function () { this.classList.remove("open"); $("menu-toggle").setAttribute("aria-expanded", false); });

  // Highlight current section in nav
  if ("IntersectionObserver" in window) {
    var navLinks = [].slice.call(document.querySelectorAll(".nav a"));
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) navLinks.forEach(function (a) { a.classList.toggle("active", a.getAttribute("href") === "#" + en.target.id); });
      });
    }, { rootMargin: "-45% 0px -50% 0px" });
    document.querySelectorAll("main section[id]").forEach(function (sec) { io.observe(sec); });
  }
})();
