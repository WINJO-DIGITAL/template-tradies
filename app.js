/* =====================================================================
   WINJO DIGITAL — Trades & Builders template · app.js
   Renders content from window.SITE_CONFIG. You shouldn't need to edit this.
   ===================================================================== */
(function () {
  "use strict";
  var C = window.SITE_CONFIG || {};
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };

  function esc(v) {
    return String(v == null ? "" : v).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }
  function get(path) {
    return path.split(".").reduce(function (o, k) { return o == null ? undefined : o[k]; }, C);
  }

  /* ---------------- Icons ---------------- */
  var ICONS = {
    extension: '<path d="M3 20V9l6-5 6 5v11"/><path d="M15 12h6v8H3"/><path d="M7 20v-5h4v5"/>',
    loft: '<path d="M3 12 12 4l9 8"/><path d="M5 12v8h14v-8"/><rect x="9" y="7" width="6" height="5"/>',
    kitchen: '<rect x="3" y="4" width="18" height="6"/><rect x="3" y="13" width="18" height="7"/><path d="M12 13v7M6 7h2M16 7h2"/>',
    bath: '<path d="M4 12h16v3a4 4 0 0 1-4 4H8a4 4 0 0 1-4-4z"/><path d="M6 12V6a2 2 0 0 1 4 0"/><path d="M7 19l-1 2M17 19l1 2"/>',
    tools: '<path d="M14.7 6.3a4 4 0 0 0-5.4 5.4L4 17l3 3 5.3-5.3a4 4 0 0 0 5.4-5.4l-2.6 2.6-2-2z"/>',
    joinery: '<rect x="4" y="3" width="16" height="18" rx="1"/><path d="M12 3v18"/><circle cx="10" cy="12" r=".6"/><circle cx="14" cy="12" r=".6"/>',
    shield: '<path d="M12 3l7 3v6c0 4.5-3 7.5-7 9-4-1.5-7-4.5-7-9V6z"/><path d="M9 12l2 2 4-4"/>',
    doc: '<path d="M7 3h7l4 4v14H7z"/><path d="M14 3v4h4M9.5 12h5M9.5 16h5"/>',
    award: '<circle cx="12" cy="9" r="5"/><path d="M9 13.5 8 21l4-2 4 2-1-7.5"/>'
  };
  function icon(name, size) {
    size = size || 26;
    return '<svg viewBox="0 0 24 24" width="' + size + '" height="' + size + '" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + (ICONS[name] || ICONS.tools) + "</svg>";
  }

  /* ---------------- Architectural SVG visuals ---------------- */
  var TONES = {
    brick: { sky: "#E9E3D6", wall: "#B8654A", wall2: "#9E5239", roof: "#3A3F49" },
    slate: { sky: "#E4E6E8", wall: "#D9D2C3", wall2: "#C4BCA9", roof: "#2E343D" },
    oak:   { sky: "#EFE7D8", wall: "#E6DCCB", wall2: "#C9A877", roof: "#4A3A2A" },
    tile:  { sky: "#E3EAE8", wall: "#D5DEDC", wall2: "#9FB6B2", roof: "#34404A" }
  };
  function visual(kind, tone) {
    var t = TONES[tone] || TONES.slate;
    var body = "";
    if (kind === "extension") {
      body = '<rect x="40" y="70" width="150" height="150" fill="' + t.wall + '"/>' +
        '<polygon points="30,72 115,20 200,72" fill="' + t.roof + '"/>' +
        '<rect x="70" y="95" width="34" height="40" fill="#F6F5F1"/><rect x="125" y="95" width="34" height="40" fill="#F6F5F1"/>' +
        '<rect x="190" y="120" width="150" height="100" fill="' + t.wall2 + '"/>' +
        '<polygon points="190,120 340,120 326,104 190,104" fill="' + t.roof + '"/>' +
        '<rect x="215" y="135" width="100" height="85" fill="#CFE0E6" stroke="#14181F" stroke-width="3"/>' +
        '<path d="M265 135v85M215 178h100" stroke="#14181F" stroke-width="3"/>';
    } else if (kind === "loft") {
      body = '<rect x="90" y="100" width="220" height="120" fill="' + t.wall + '"/>' +
        '<polygon points="75,102 200,25 325,102" fill="' + t.roof + '"/>' +
        '<rect x="165" y="52" width="70" height="50" fill="' + t.wall2 + '"/>' +
        '<polygon points="158,54 200,30 242,54" fill="' + t.roof + '"/>' +
        '<rect x="180" y="62" width="40" height="34" fill="#CFE0E6" stroke="#14181F" stroke-width="2.5"/>' +
        '<rect x="115" y="125" width="38" height="42" fill="#CFE0E6"/><rect x="247" y="125" width="38" height="42" fill="#CFE0E6"/>' +
        '<rect x="182" y="160" width="36" height="60" fill="' + t.roof + '"/>';
    } else if (kind === "kitchen") {
      body = '<rect x="30" y="30" width="340" height="190" fill="' + t.wall + '"/>' +
        '<rect x="150" y="50" width="100" height="70" fill="#CFE0E6" stroke="#14181F" stroke-width="3"/>' +
        '<rect x="45" y="55" width="80" height="55" fill="' + t.wall2 + '"/><rect x="275" y="55" width="80" height="55" fill="' + t.wall2 + '"/>' +
        '<rect x="45" y="150" width="310" height="70" fill="#14181F"/>' +
        '<rect x="35" y="140" width="330" height="12" fill="' + t.roof + '"/>' +
        '<path d="M122 152v68M200 152v68M278 152v68" stroke="#3A3F49" stroke-width="3"/>' +
        '<rect x="110" y="120" width="180" height="20" rx="3" fill="' + t.wall2 + '"/>';
    } else if (kind === "bath") {
      body = '<rect x="30" y="30" width="340" height="190" fill="' + t.wall + '"/>' +
        '<path d="M30 30h340M30 70h340M30 110h340M70 30v190M110 30v190M150 30v190M190 30v190M230 30v190M270 30v190M310 30v190M350 30v190" stroke="' + t.wall2 + '" stroke-width="2" opacity=".7"/>' +
        '<rect x="70" y="140" width="200" height="55" rx="10" fill="#fff" stroke="#14181F" stroke-width="3"/>' +
        '<path d="M90 195l-4 12M250 195l4 12" stroke="#14181F" stroke-width="3"/>' +
        '<rect x="300" y="120" width="50" height="70" rx="6" fill="#fff" stroke="#14181F" stroke-width="3"/>' +
        '<rect x="305" y="60" width="40" height="50" fill="#CFE0E6" stroke="#14181F" stroke-width="3"/>';
    } else if (kind === "wardrobe") {
      body = '<rect x="30" y="30" width="340" height="190" fill="' + t.wall + '"/>' +
        '<rect x="90" y="40" width="220" height="180" fill="' + t.wall2 + '" stroke="#4A3A2A" stroke-width="4"/>' +
        '<path d="M163 40v180M237 40v180M90 95h220" stroke="#4A3A2A" stroke-width="3"/>' +
        '<rect x="150" y="130" width="6" height="26" rx="3" fill="#14181F"/><rect x="170" y="130" width="6" height="26" rx="3" fill="#14181F"/>' +
        '<rect x="224" y="130" width="6" height="26" rx="3" fill="#14181F"/><rect x="244" y="130" width="6" height="26" rx="3" fill="#14181F"/>' +
        '<rect x="60" y="150" width="22" height="70" fill="#9FB6B2"/><circle cx="71" cy="140" r="16" fill="#5F7F6A"/>';
    } else {
      body = '<rect x="30" y="30" width="340" height="190" fill="' + t.wall + '"/>' +
        '<polygon points="120,40 330,40 330,220 120,220" fill="#EFE7D8" opacity=".0"/>' +
        '<path d="M60 220h50v-25h50v-25h50v-25h50v-25h50v-25h60" fill="none" stroke="' + t.wall2 + '" stroke-width="16" stroke-linejoin="round"/>' +
        '<path d="M60 200 310 75" stroke="#4A3A2A" stroke-width="5"/>' +
        '<path d="M90 192v-20M140 167v-20M190 142v-20M240 117v-20M290 92v-20" stroke="#4A3A2A" stroke-width="4"/>' +
        '<rect x="40" y="50" width="40" height="55" fill="#CFE0E6" stroke="#14181F" stroke-width="3"/>';
    }
    return '<svg viewBox="0 0 400 300" role="img" aria-label="Illustration of an example project" preserveAspectRatio="xMidYMid slice">' +
      '<rect width="400" height="300" fill="' + t.sky + '"/>' +
      '<rect y="220" width="400" height="80" fill="#CFC9BB"/>' + body +
      '<rect x="0" y="0" width="400" height="6" fill="#E08A00"/></svg>';
  }
  function heroArt() {
    return '<svg viewBox="0 0 460 420" role="img" aria-label="Architectural illustration of a house extension">' +
      '<rect x="20" y="20" width="420" height="380" rx="18" fill="#1D232C" stroke="#2A313C" stroke-width="2"/>' +
      '<g stroke="#2F3743" stroke-width="1"><path d="M20 110h420M20 200h420M20 290h420M110 20v380M200 20v380M290 20v380M380 20v380"/></g>' +
      '<polygon points="70,200 190,105 310,200" fill="none" stroke="#F6F5F1" stroke-width="4" stroke-linejoin="round"/>' +
      '<rect x="95" y="200" width="190" height="150" fill="#B8654A"/>' +
      '<rect x="285" y="250" width="110" height="100" fill="#9E5239"/>' +
      '<path d="M278 252h124" stroke="#F6F5F1" stroke-width="4"/>' +
      '<rect x="120" y="225" width="45" height="50" fill="#CFE0E6"/><rect x="215" y="225" width="45" height="50" fill="#CFE0E6"/>' +
      '<rect x="170" y="285" width="42" height="65" fill="#14181F"/>' +
      '<rect x="300" y="268" width="80" height="82" fill="#CFE0E6" stroke="#14181F" stroke-width="3"/><path d="M340 268v82" stroke="#14181F" stroke-width="3"/>' +
      '<path d="M50 350h370" stroke="#E08A00" stroke-width="4"/>' +
      '<g stroke="#E08A00" stroke-width="2"><path d="M95 375h190M95 368v14M285 368v14"/><path d="M420 200v150M413 200h14M413 350h14"/></g>' +
      '<text x="190" y="370" text-anchor="middle" fill="#E08A00" font-family="Space Grotesk, sans-serif" font-size="13">6 400</text>' +
      '</svg>';
  }

  /* ---------------- Apply config ---------------- */
  var root = document.documentElement.style;
  var col = C.colours || {};
  if (col.charcoal) root.setProperty("--charcoal", col.charcoal);
  if (col.concrete) root.setProperty("--concrete", col.concrete);
  if (col.amber) root.setProperty("--amber", col.amber);
  if (col.amberDark) root.setProperty("--amber-dark", col.amberDark);

  var B = C.business || {};
  var F = C.features || {};

  $$("[data-cfg]").forEach(function (el) {
    var v = get(el.getAttribute("data-cfg"));
    if (v != null) el.textContent = v;
  });
  $$("[data-tel]").forEach(function (a) { if (B.phoneDial) a.setAttribute("href", "tel:" + B.phoneDial); });
  $$("[data-mail]").forEach(function (a) { if (B.email) a.setAttribute("href", "mailto:" + B.email); });

  function waLink(text) {
    return "https://wa.me/" + encodeURIComponent(B.whatsappIntl || "") + (text ? "?text=" + encodeURIComponent(text) : "");
  }
  var defaultWa = "Hi " + (B.shortName || B.name || "") + ", I'd like a quote for a building project.";
  ["#footer-whatsapp", "#mobile-whatsapp"].forEach(function (s) { var a = $(s); if (a) a.href = waLink(defaultWa); });

  // Feature toggles
  $$("[data-feature]").forEach(function (el) {
    var key = el.getAttribute("data-feature");
    if (F[key] === false) el.hidden = true;
  });
  var bar = $("#mobile-bar");
  if (bar && !bar.hidden) document.body.classList.add("has-mobile-bar");

  // Template notice
  var tn = $("#template-bar");
  if (tn) {
    if (C.templateNotice && C.templateNotice.show) tn.textContent = C.templateNotice.text;
    else tn.hidden = true;
  }

  if (B.name) document.title = B.name + " | Extensions, Lofts, Kitchens & Bathrooms" + (B.region ? " | " + B.region : "");

  // Hero art
  var ha = $("#hero-art");
  if (ha) {
    var H = C.hero || {};
    if (H.image) {
      ha.removeAttribute("aria-hidden");
      ha.innerHTML = '<img class="hero-photo" src="' + esc(H.image) + '" alt="' + esc(H.imageAlt || "") + '" width="1400" height="788" fetchpriority="high" decoding="async">';
    } else {
      ha.innerHTML = heroArt();
    }
  }

  // Trust badges
  var tb = $("#trust-badges");
  if (tb) tb.innerHTML = (C.trustBadges || []).map(function (b) {
    return "<li>" + icon(b.icon, 20) + "<span>" + esc(b.label) + "</span></li>";
  }).join("");

  // Services
  var sg = $("#services-grid");
  if (sg) sg.innerHTML = (C.services || []).map(function (s, i) {
    return '<article class="service"><span class="num" aria-hidden="true">0' + (i + 1) + '</span><div class="service-ico">' + icon(s.icon) + "</div><h3>" + esc(s.title) + "</h3><p>" + esc(s.desc) + "</p></article>";
  }).join("");

  // Process
  var pg = $("#process-grid");
  if (pg) pg.innerHTML = (C.process || []).map(function (p, i) {
    return '<li class="process-step"><span class="step-no">0' + (i + 1) + "</span><h3>" + esc(p.title) + "</h3><p>" + esc(p.desc) + "</p></li>";
  }).join("");

  // Projects + filters
  var projects = C.projects || [];
  var grid = $("#projects-grid");
  var filters = $("#project-filters");
  function renderProjects(cat) {
    var list = projects.filter(function (p) { return cat === "All" || p.category === cat; });
    grid.innerHTML = list.map(function (p) {
      return '<figure class="project" data-category="' + esc(p.category) + '"><div class="project-visual">' + (p.image ? '<img src="' + esc(p.image) + '" alt="' + esc(p.imageAlt || p.title) + '" loading="lazy" decoding="async">' : visual(p.visual, p.tone)) + '</div><figcaption><h3>' + esc(p.title) + '<span class="loc">' + esc(p.location) + ' · Example</span></h3><span class="tag">' + esc(p.category) + "</span></figcaption></figure>";
    }).join("");
    var st = $("#projects-status");
    if (st) st.textContent = list.length + " project" + (list.length === 1 ? "" : "s") + " shown" + (cat === "All" ? "" : " for " + cat);
  }
  if (grid && filters) {
    var cats = ["All"].concat(C.projectCategories || []);
    filters.innerHTML = cats.map(function (c, i) {
      return '<button type="button" class="filter-btn" data-cat="' + esc(c) + '" aria-pressed="' + (i === 0) + '">' + esc(c) + "</button>";
    }).join("");
    filters.addEventListener("click", function (e) {
      var btn = e.target.closest(".filter-btn");
      if (!btn) return;
      $$(".filter-btn", filters).forEach(function (b) { b.setAttribute("aria-pressed", String(b === btn)); });
      renderProjects(btn.getAttribute("data-cat"));
    });
    renderProjects("All");
  }

  // Reviews
  var R = C.reviews || {};
  var rg = $("#reviews-grid");
  if (rg) rg.innerHTML = (R.items || []).map(function (r) {
    var n = Math.max(0, Math.min(5, r.rating || 5));
    return '<article class="review"><div class="stars" aria-label="' + n + ' out of 5 stars">' + "★".repeat(n) + "☆".repeat(5 - n) + "</div><blockquote>“" + esc(r.text) + '”</blockquote><footer><strong>' + esc(r.name) + "</strong><span>" + esc(r.town) + " · Example review</span></footer></article>";
  }).join("");
  var re = $("#reviews-example"); if (re) re.textContent = R.exampleLabel || "Example reviews";
  var rl = $("#reviews-link");
  if (rl) { rl.textContent = R.sourceLabel || ("Read reviews on " + (R.sourceName || "Google")); if (R.sourceUrl) rl.href = R.sourceUrl; else rl.removeAttribute("href"); }

  // Areas
  var A = C.areas || {};
  var ai = $("#areas-intro"); if (ai) ai.textContent = A.intro || "";
  var al = $("#areas-list");
  if (al) al.innerHTML = (A.towns || []).map(function (t) { return "<li>" + esc(t) + "</li>"; }).join("");

  // FAQ
  var faqs = C.faqs || [];
  var fl = $("#faq-list");
  if (fl) {
    fl.innerHTML = faqs.map(function (f, i) {
      return '<div class="faq-item"><h3><button type="button" class="faq-btn" aria-expanded="' + (i === 0) + '" aria-controls="faq-p-' + i + '" id="faq-b-' + i + '"><span>' + esc(f.q) + '</span><span class="plus" aria-hidden="true"></span></button></h3><div class="faq-panel" id="faq-p-' + i + '" role="region" aria-labelledby="faq-b-' + i + '"' + (i === 0 ? "" : " hidden") + "><p>" + esc(f.a) + "</p></div></div>";
    }).join("");
    fl.addEventListener("click", function (e) {
      var btn = e.target.closest(".faq-btn");
      if (!btn) return;
      var open = btn.getAttribute("aria-expanded") === "true";
      btn.setAttribute("aria-expanded", String(!open));
      document.getElementById(btn.getAttribute("aria-controls")).hidden = open;
    });
  }

  // FAQ structured data (kept in sync with config)
  var ldFaq = $("#ld-faq");
  if (ldFaq) {
    ldFaq.textContent = JSON.stringify({
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: faqs.map(function (f) {
        return { "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } };
      })
    });
  }
  // Business structured data kept in sync with config
  var ldBiz = $("#ld-business");
  if (ldBiz && B.name) {
    try {
      var biz = JSON.parse(ldBiz.textContent);
      biz.name = B.name; biz.telephone = B.phoneDial || biz.telephone; biz.email = B.email || biz.email;
      if (B.siteUrl) { biz.url = B.siteUrl; biz["@id"] = B.siteUrl + "#business"; }
      if (B.locality) biz.address.addressLocality = B.locality;
      if (B.postcode) biz.address.postalCode = B.postcode;
      if (A.towns) biz.areaServed = A.towns;
      if (C.services) biz.knowsAbout = C.services.map(function (s) { return s.title; });
      ldBiz.textContent = JSON.stringify(biz, null, 2);
    } catch (e) { /* leave static fallback */ }
  }

  var yr = $("#year"); if (yr) yr.textContent = new Date().getFullYear();

  /* ---------------- Estimator ---------------- */
  var E = C.estimator || {};
  var form = $("#est-form");
  if (form) {
    var state = { project: "", property: "", scope: "", timescale: "" };
    var step = 1;
    var TOTAL = 4;

    function choiceBtn(group, value, inner, cls) {
      return '<button type="button" class="choice ' + (cls || "") + '" role="radio" aria-checked="false" data-group="' + group + '" data-value="' + esc(value) + '">' + inner + "</button>";
    }
    $("#est-project-types").innerHTML = (E.projectTypes || []).map(function (p) {
      return choiceBtn("project", p.label, '<span class="choice-ico">' + icon(p.icon, 22) + "</span><span><strong>" + esc(p.label) + "</strong><small>" + esc(p.desc) + "</small></span>");
    }).join("");
    $("#est-property").innerHTML += (E.propertyTypes || []).map(function (p) { return '<option value="' + esc(p) + '">' + esc(p) + "</option>"; }).join("");
    $("#est-scopes").innerHTML = (E.scopes || []).map(function (s) {
      return choiceBtn("scope", s.label, "<strong>" + esc(s.label) + "</strong><small>" + esc(s.desc) + "</small>");
    }).join("");
    $("#est-timescales").innerHTML = (E.timescales || []).map(function (t) {
      return choiceBtn("timescale", t, "<strong>" + esc(t) + "</strong>");
    }).join("");

    form.addEventListener("click", function (e) {
      var btn = e.target.closest(".choice");
      if (!btn) return;
      var g = btn.getAttribute("data-group");
      state[g] = btn.getAttribute("data-value");
      $$('.choice[data-group="' + g + '"]', form).forEach(function (b) { b.setAttribute("aria-checked", String(b === btn)); });
      hideError(g);
    });
    $("#est-property").addEventListener("change", function () { state.property = this.value; hideError("property"); });

    function showError(k) { var el = $('[data-error-for="' + k + '"]'); if (el) el.hidden = false; }
    function hideError(k) { var el = $('[data-error-for="' + k + '"]'); if (el) el.hidden = true; }

    function validateStep(n) {
      var ok = true;
      if (n === 1 && !state.project) { showError("project"); ok = false; }
      if (n === 2) {
        if (!state.property) { showError("property"); ok = false; }
        if (!state.scope) { showError("scope"); ok = false; }
      }
      if (n === 3 && !state.timescale) { showError("timescale"); ok = false; }
      if (n === 4) {
        var name = $("#est-name").value.trim();
        var phone = $("#est-phone").value.trim();
        var email = $("#est-email").value.trim();
        if (!name) { showError("name"); ok = false; } else hideError("name");
        if (phone.replace(/\D/g, "").length < 10) { showError("phone"); ok = false; } else hideError("phone");
        if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) { showError("email"); ok = false; } else hideError("email");
      }
      return ok;
    }

    function summaryRows() {
      var rows = [
        ["Project", state.project],
        ["Property", state.property],
        ["Scope", state.scope],
        ["Postcode", $("#est-postcode").value.trim().toUpperCase()],
        ["Timescale", state.timescale],
        ["Notes", $("#est-notes").value.trim()],
        ["Name", $("#est-name").value.trim()],
        ["Phone", $("#est-phone").value.trim()],
        ["Email", $("#est-email").value.trim()]
      ].filter(function (r) { return r[1]; });
      return rows;
    }
    function summaryHtml(rows) {
      return "<dl>" + rows.map(function (r) { return "<dt>" + esc(r[0]) + "</dt><dd>" + esc(r[1]) + "</dd>"; }).join("") + "</dl>";
    }

    function go(n) {
      step = n;
      $$(".est-step", form).forEach(function (fs) { fs.hidden = Number(fs.getAttribute("data-step")) !== n; });
      $("#est-step-label").textContent = "Step " + n + " of " + TOTAL;
      $("#est-progress-bar").style.width = (n / TOTAL * 100) + "%";
      $("#est-back").hidden = n === 1;
      $("#est-next").hidden = n === TOTAL;
      $("#est-submit").hidden = n !== TOTAL;
      if (n === 4) $("#est-summary").innerHTML = "<strong>Your project so far</strong>" + summaryHtml(summaryRows());
      var legend = $('.est-step[data-step="' + n + '"] legend');
      if (legend) { legend.setAttribute("tabindex", "-1"); legend.focus({ preventScroll: true }); }
    }

    $("#est-next").addEventListener("click", function () { if (validateStep(step)) go(step + 1); });
    $("#est-back").addEventListener("click", function () { if (step > 1) go(step - 1); });
    form.addEventListener("keydown", function (e) {
      if (e.key === "Enter" && e.target.tagName !== "TEXTAREA" && step < TOTAL) { e.preventDefault(); $("#est-next").click(); }
    });

    form.addEventListener("submit", function (e) {
      e.preventDefault();
      if (!validateStep(4)) return;
      var rows = summaryRows();
      var name = $("#est-name").value.trim().split(/\s+/)[0];
      $("#confirm-name").textContent = name ? ", " + name : "";
      $("#confirm-summary").innerHTML = summaryHtml(rows);
      var msg = "Hi " + (B.shortName || B.name || "") + ", I'd like a quote for my project:\n" +
        rows.map(function (r) { return r[0] + ": " + r[1]; }).join("\n");
      $("#confirm-whatsapp").href = waLink(msg);
      $("#est-disclaimer").textContent = E.disclaimer || "";
      form.hidden = true;
      $("#est-step-label").textContent = "Estimate complete";
      $("#est-progress-bar").style.width = "100%";
      var c = $("#est-confirm");
      c.hidden = false;
      c.focus({ preventScroll: true });
      sendEnquiry();
    });

    // Send the enquiry to the serverless email endpoint (/api/enquiry).
    function sendEnquiry() {
      var status = $("#est-send-status");
      var note = $("#est-template-note");
      if (note) note.hidden = true;
      if (status) { status.classList.remove("is-error"); status.textContent = "Sending your enquiry…"; }
      var payload = {
        project: state.project,
        property: state.property,
        scope: state.scope,
        postcode: $("#est-postcode").value.trim(),
        timescale: state.timescale,
        notes: $("#est-notes").value.trim(),
        name: $("#est-name").value.trim(),
        phone: $("#est-phone").value.trim(),
        email: $("#est-email").value.trim(),
        business: B.name || "",
        _hp: $("#est-hp") ? $("#est-hp").value : ""
      };
      if (!window.fetch) { failSend(); return; }
      fetch("/api/enquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload)
      }).then(function (r) {
        return r.json().catch(function () { return {}; }).then(function (j) { return { ok: r.ok, body: j }; });
      }).then(function (res) {
        if (!status) return;
        if (res.ok && res.body && res.body.ok) {
          if (res.body.mode === "demo") {
            status.textContent = "Thanks — your summary is ready. You can also send it to us on WhatsApp or give us a call.";
            if (note) note.hidden = false;
          } else {
            status.textContent = "Your enquiry has been sent. We'll be in touch soon.";
          }
        } else {
          failSend();
        }
      }).catch(failSend);

      function failSend() {
        if (!status) return;
        status.classList.add("is-error");
        status.textContent = "Sorry, we couldn't send your enquiry automatically. Please use WhatsApp or call us below.";
      }
    }

    $("#est-restart").addEventListener("click", function () {
      form.reset();
      state = { project: "", property: "", scope: "", timescale: "" };
      $$(".choice", form).forEach(function (b) { b.setAttribute("aria-checked", "false"); });
      $$(".est-error").forEach(function (el) { el.hidden = true; });
      $("#est-confirm").hidden = true;
      form.hidden = false;
      go(1);
    });

    go(1);
  }
})();
