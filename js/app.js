/**
 * Main Application Logic & Page Renderers
 * Bilingual (English & Hindi), Accessible, Mobile-First, Honest & Verified
 */
(function () {
  var LANG_STORAGE_KEY = "abinash_sharma_lang_v1";

  function escapeHtml(str) {
    if (str === null || str === undefined) return "";
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function getUrlParam(name) {
    try {
      var params = new URLSearchParams(window.location.search);
      return params.get(name);
    } catch (e) {
      return null;
    }
  }

  function getInitialLang() {
    var paramLang = getUrlParam("lang");
    if (paramLang === "en" || paramLang === "hi") {
      try { localStorage.setItem(LANG_STORAGE_KEY, paramLang); } catch (e) {}
      return paramLang;
    }
    try {
      var saved = localStorage.getItem(LANG_STORAGE_KEY);
      if (saved === "en" || saved === "hi") return saved;
    } catch (e) {}
    return (window.ASTRO_CONFIG && window.ASTRO_CONFIG.defaultLanguage) || "en";
  }

  var currentLang = getInitialLang();

  function t() {
    return window.ASTRO_I18N[currentLang] || window.ASTRO_I18N.en;
  }

  function buildPageHref(page, extraQuery) {
    var queryParts = [];
    if (extraQuery) queryParts.push(extraQuery);
    queryParts.push("lang=" + currentLang);
    return page + "?" + queryParts.join("&");
  }

  function captureRequestFormDraft() {
    var form = document.getElementById("consultation-request-form");
    if (!form || form.hidden) return null;
    var langRadio = form.querySelector('input[name="preferredLanguage"]:checked');
    return {
      name: (document.getElementById("req-name") || {}).value || "",
      mobile: (document.getElementById("req-mobile") || {}).value || "",
      email: (document.getElementById("req-email") || {}).value || "",
      serviceId: (document.getElementById("req-service") || {}).value || "",
      preferredLanguage: langRadio ? langRadio.value : "",
      dob: (document.getElementById("req-dob") || {}).value || "",
      birthTime: (document.getElementById("req-birthtime") || {}).value || "",
      birthPlace: (document.getElementById("req-birthplace") || {}).value || "",
      query: (document.getElementById("req-query") || {}).value || ""
    };
  }

  function restoreRequestFormDraft(draft) {
    if (!draft) return;
    if (document.getElementById("req-name")) document.getElementById("req-name").value = draft.name;
    if (document.getElementById("req-mobile")) document.getElementById("req-mobile").value = draft.mobile;
    if (document.getElementById("req-email")) document.getElementById("req-email").value = draft.email || "";
    if (document.getElementById("req-service") && draft.serviceId) {
      document.getElementById("req-service").value = draft.serviceId;
      document.getElementById("req-service").dispatchEvent(new Event("change"));
    }
    if (draft.preferredLanguage) {
      var radio = document.querySelector('input[name="preferredLanguage"][value="' + draft.preferredLanguage + '"]');
      if (radio) radio.checked = true;
    }
    if (document.getElementById("req-dob")) document.getElementById("req-dob").value = draft.dob;
    if (document.getElementById("req-birthtime")) document.getElementById("req-birthtime").value = draft.birthTime;
    if (document.getElementById("req-birthplace")) document.getElementById("req-birthplace").value = draft.birthPlace;
    if (document.getElementById("req-query")) document.getElementById("req-query").value = draft.query;
  }

  function setLanguage(lang) {
    if (lang !== "en" && lang !== "hi") return;
    var draft = captureRequestFormDraft();
    currentLang = lang;
    try { localStorage.setItem(LANG_STORAGE_KEY, lang); } catch (e) {}
    document.documentElement.lang = lang;

    // Keep URL ?lang= synced without reloading
    try {
      var url = new URL(window.location.href);
      url.searchParams.set("lang", lang);
      window.history.replaceState({}, "", url.toString());
    } catch (e) {}

    renderCurrentPage();
    restoreRequestFormDraft(draft);
  }

  function getContactDetails() {
    var c = (window.ASTRO_CONFIG && window.ASTRO_CONFIG.contact) || {};
    var phoneDisplay = (c.phoneDisplay || "").trim();
    var phoneHref = (c.phoneHref || phoneDisplay.replace(/[^+\d]/g, "")).trim();
    var whatsappDigits = (c.whatsappNumber || "").replace(/\D/g, "");
    var email = (c.email || "").trim();
    var location = currentLang === "hi"
      ? (c.locationHi || c.locationEn || "").trim()
      : (c.locationEn || c.locationHi || "").trim();

    var hasWhatsapp = whatsappDigits.length >= 10 && whatsappDigits.length <= 15;
    var hasAny = Boolean(phoneDisplay || hasWhatsapp || email || location);

    return {
      phoneDisplay: phoneDisplay,
      phoneHref: phoneHref,
      whatsappDigits: whatsappDigits,
      hasWhatsapp: hasWhatsapp,
      email: email,
      location: location,
      hasAny: hasAny
    };
  }

  function renderContactPanelHtml(includeRequestCta) {
    var dict = t().contactPage;
    var c = getContactDetails();

    if (!c.hasAny) {
      return `
        <div class="contact-card">
          <h3>${escapeHtml(dict.directHeading)}</h3>
          <div class="status-banner status-banner--warning" role="status">
            <h4>${escapeHtml(dict.notConfiguredTitle)}</h4>
            <p>${escapeHtml(dict.notConfiguredBody)}</p>
          </div>
          ${includeRequestCta ? `<a class="btn btn-primary" href="${escapeHtml(buildPageHref("request.html"))}">${escapeHtml(dict.requestCta)}</a>` : ""}
        </div>
      `;
    }

    var itemsHtml = "";
    if (c.phoneDisplay) {
      itemsHtml += `
        <li class="contact-item">
          <strong>${escapeHtml(dict.phoneLabel)}:</strong>
          <div><a href="tel:${escapeHtml(c.phoneHref)}">${escapeHtml(c.phoneDisplay)}</a></div>
        </li>
      `;
    }
    if (c.email) {
      itemsHtml += `
        <li class="contact-item">
          <strong>${escapeHtml(dict.emailLabel)}:</strong>
          <div><a href="mailto:${escapeHtml(c.email)}">${escapeHtml(c.email)}</a></div>
        </li>
      `;
    }
    if (c.location) {
      itemsHtml += `
        <li class="contact-item">
          <strong>${escapeHtml(dict.locationLabel)}:</strong>
          <div>${escapeHtml(c.location)}</div>
        </li>
      `;
    }
    if (c.hasWhatsapp) {
      itemsHtml += `
        <li class="contact-item">
          <strong>${escapeHtml(dict.whatsappLabel)}:</strong>
          <div style="margin-top:0.45rem;">
            <a class="btn btn-primary" target="_blank" rel="noopener noreferrer" href="https://wa.me/${escapeHtml(c.whatsappDigits)}">
              ${escapeHtml(dict.whatsappCta)}
            </a>
          </div>
        </li>
      `;
    }

    return `
      <div class="contact-card">
        <h3>${escapeHtml(dict.directHeading)}</h3>
        <ul class="contact-list">${itemsHtml}</ul>
        ${includeRequestCta ? `<div style="margin-top:1.25rem;"><a class="btn btn-secondary" href="${escapeHtml(buildPageHref("request.html"))}">${escapeHtml(dict.requestCta)}</a></div>` : ""}
      </div>
    `;
  }

  function renderHeader(activePage) {
    var dict = t();
    var navItems = [
      { id: "home", href: buildPageHref("index.html"), label: dict.nav.home },
      { id: "about", href: buildPageHref("about.html"), label: dict.nav.about },
      { id: "services", href: buildPageHref("services.html"), label: dict.nav.services },
      { id: "request", href: buildPageHref("request.html"), label: dict.nav.request },
      { id: "contact", href: buildPageHref("contact.html"), label: dict.nav.contact }
    ];

    var navLinksHtml = navItems.map(function (item) {
      var activeClass = item.id === activePage ? " is-active" : "";
      var ariaCurrent = item.id === activePage ? ' aria-current="page"' : "";
      return `<li><a class="nav-link${activeClass}" href="${escapeHtml(item.href)}"${ariaCurrent}>${escapeHtml(item.label)}</a></li>`;
    }).join("");

    var headerEl = document.getElementById("site-header");
    if (!headerEl) return;

    headerEl.innerHTML = `
      <div class="container header-inner">
        <a class="brand-link" href="${escapeHtml(buildPageHref("index.html"))}">
          <span class="brand-logo-slot">${window.ASTRO_SVG.brandLogo("brand-emblem-svg")}</span>
          <span class="brand-text">
            <span class="brand-title">${escapeHtml(dict.brandName)}</span>
            <span class="brand-byline">${escapeHtml(dict.brandByline)}</span>
          </span>
        </a>

        <nav class="nav-desktop" aria-label="Main navigation">
          <ul class="nav-list">${navLinksHtml}</ul>
        </nav>

        <div class="header-actions">
          <div class="lang-toggle" role="group" aria-label="${escapeHtml(dict.langToggleLabel)}">
            <button type="button" class="lang-btn" data-set-lang="en" aria-pressed="${currentLang === "en" ? "true" : "false"}">${escapeHtml(dict.langEnShort)}</button>
            <button type="button" class="lang-btn" data-set-lang="hi" aria-pressed="${currentLang === "hi" ? "true" : "false"}">${escapeHtml(dict.langHiShort)}</button>
          </div>
          <button type="button" class="mobile-menu-btn" id="mobile-menu-toggle" aria-expanded="false" aria-controls="mobile-nav-drawer" aria-label="Menu">
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true">
              <line x1="3" y1="6" x2="21" y2="6"></line>
              <line x1="3" y1="12" x2="21" y2="12"></line>
              <line x1="3" y1="18" x2="21" y2="18"></line>
            </svg>
          </button>
        </div>
      </div>

      <nav id="mobile-nav-drawer" class="nav-mobile-drawer" aria-label="Mobile navigation">
        <ul class="nav-mobile-list">${navLinksHtml}</ul>
      </nav>
    `;

    var langBtns = headerEl.querySelectorAll("[data-set-lang]");
    langBtns.forEach(function (btn) {
      btn.addEventListener("click", function () {
        setLanguage(btn.getAttribute("data-set-lang"));
      });
    });

    var menuBtn = document.getElementById("mobile-menu-toggle");
    var drawer = document.getElementById("mobile-nav-drawer");
    if (menuBtn && drawer) {
      menuBtn.addEventListener("click", function () {
        var isOpen = drawer.classList.toggle("is-open");
        menuBtn.setAttribute("aria-expanded", isOpen ? "true" : "false");
      });
    }
  }

  function renderFooter() {
    var dict = t();
    var footerEl = document.getElementById("site-footer");
    if (!footerEl) return;

    var serviceLinks = window.ASTRO_SERVICES.map(function (svc) {
      return `<li><a href="${escapeHtml(buildPageHref("services.html"))}#${escapeHtml(svc.slug)}">${escapeHtml(svc.title[currentLang])}</a></li>`;
    }).join("");

    footerEl.innerHTML = `
      <div class="container">
        <div class="footer-grid">
          <div>
            <div style="display:flex; align-items:center; gap:0.7rem; margin-bottom:0.8rem;">
              <span class="brand-logo-slot">${window.ASTRO_SVG.brandLogo("brand-emblem-svg", true)}</span>
              <div>
                <h2 class="footer-heading" style="margin:0;">${escapeHtml(dict.brandName)}</h2>
                <div class="brand-byline">${escapeHtml(dict.brandByline)}</div>
              </div>
            </div>
            <p>${escapeHtml(dict.footer.tagline)}</p>
            <p style="font-size:0.9rem;">${escapeHtml(dict.footer.qualificationLine)}</p>
          </div>
          <div>
            <h3 class="footer-heading">${escapeHtml(dict.footer.quickLinks)}</h3>
            <ul class="footer-links">
              <li><a href="${escapeHtml(buildPageHref("index.html"))}">${escapeHtml(dict.nav.home)}</a></li>
              <li><a href="${escapeHtml(buildPageHref("about.html"))}">${escapeHtml(dict.nav.about)}</a></li>
              <li><a href="${escapeHtml(buildPageHref("services.html"))}">${escapeHtml(dict.nav.services)}</a></li>
              <li><a href="${escapeHtml(buildPageHref("request.html"))}">${escapeHtml(dict.nav.request)}</a></li>
              <li><a href="${escapeHtml(buildPageHref("contact.html"))}">${escapeHtml(dict.nav.contact)}</a></li>
              <li><a href="${escapeHtml(buildPageHref("admin.html"))}">${escapeHtml(dict.nav.admin)}</a></li>
            </ul>
          </div>
          <div>
            <h3 class="footer-heading">${escapeHtml(dict.footer.servicesTitle)}</h3>
            <ul class="footer-links">${serviceLinks}</ul>
          </div>
          <div>
            <h3 class="footer-heading">${escapeHtml(dict.footer.consultationNoteTitle)}</h3>
            <p style="font-size:0.92rem;">${escapeHtml(dict.footer.consultationNote)}</p>
            <a class="btn btn-primary" href="${escapeHtml(buildPageHref("request.html"))}">${escapeHtml(dict.hero.primaryCta)}</a>
          </div>
        </div>
        <div class="footer-bottom">
          <span>${escapeHtml(dict.footer.copyright)}</span>
          <span>${escapeHtml(dict.footer.qualificationLine)}</span>
        </div>
      </div>
    `;
  }

  /* ========================================================================
     Page Renderers
     ======================================================================== */
  function renderHomePage() {
    var dict = t();
    var cfg = window.ASTRO_CONFIG.astrologer;
    var brandCfg = window.ASTRO_CONFIG.brand || {};
    var fullBrand = currentLang === "hi"
      ? (brandCfg.fullNameHi || (dict.brandName + " — " + dict.brandByline))
      : (brandCfg.fullNameEn || (dict.brandName + " " + dict.brandByline));
    var qualification = currentLang === "hi" ? cfg.qualificationHi : cfg.qualificationEn;
    var expText = currentLang === "hi" ? "3 वर्ष का अनुभव" : "3 Years Experience";

    document.title = dict.siteTitleSuffix;

    var serviceCardsHtml = window.ASTRO_SERVICES.map(function (svc) {
      return `
        <article class="service-card">
          <div class="service-card-top">
            <div class="service-art-box">${window.ASTRO_SVG.serviceIllustration(svc.iconId)}</div>
            <div>
              <h3>${escapeHtml(svc.title[currentLang])}</h3>
              <p>${escapeHtml(svc.shortDesc[currentLang])}</p>
            </div>
          </div>
          <div class="service-card-actions">
            <a class="btn btn-ghost" href="${escapeHtml(buildPageHref("services.html"))}#${escapeHtml(svc.slug)}">${escapeHtml(dict.homeServices.viewDetails)}</a>
            <a class="btn btn-primary" href="${escapeHtml(buildPageHref("request.html", "service=" + svc.id))}">${escapeHtml(dict.homeServices.requestThis)}</a>
          </div>
        </article>
      `;
    }).join("");

    var pricingCardsHtml = (window.ASTRO_PACKAGES || []).map(function (pkg) {
      var cardCls = pkg.isPopular ? "pricing-card pricing-card--popular" : "pricing-card";
      var badgeHtml = pkg.badge
        ? `<span class="pricing-badge">${escapeHtml(pkg.badge[currentLang])}</span>`
        : "";
      var featuresHtml = (pkg.features && pkg.features[currentLang] || []).map(function (feat) {
        return `<li>${escapeHtml(feat)}</li>`;
      }).join("");
      var btnCls = pkg.isPopular ? "btn btn-primary pricing-cta" : "btn btn-secondary pricing-cta";

      return `
        <article class="${cardCls}">
          <div>
            ${badgeHtml}
            <h3>${escapeHtml(pkg.title[currentLang])}</h3>
            <div class="pricing-subtitle">${escapeHtml(pkg.subtitle[currentLang])}</div>
            <div class="pricing-price">${escapeHtml(pkg.priceDisplay)}</div>
            <p class="pricing-desc">${escapeHtml(pkg.desc[currentLang])}</p>
            <ul class="check-list">${featuresHtml}</ul>
          </div>
          <button type="button" class="${btnCls}" data-select-package="${escapeHtml(pkg.id)}">
            ${escapeHtml(pkg.cta[currentLang])}
          </button>
        </article>
      `;
    }).join("");

    var faqItemsHtml = ((dict.faq && dict.faq.items) || []).map(function (item, idx) {
      var openAttr = idx === 0 ? " open" : "";
      return `
        <details class="faq-item"${openAttr}>
          <summary class="faq-question">${escapeHtml(item.q)}</summary>
          <div class="faq-answer"><p>${escapeHtml(item.a)}</p></div>
        </details>
      `;
    }).join("");

    var whyPointsHtml = dict.whyConsult.points.map(function (pt) {
      return `
        <div class="point-card">
          <h3>${escapeHtml(pt.title)}</h3>
          <p>${escapeHtml(pt.desc)}</p>
        </div>
      `;
    }).join("");

    var processHtml = dict.process.steps.map(function (step) {
      return `
        <div class="process-card">
          <div class="process-number" aria-hidden="true">${escapeHtml(step.number)}</div>
          <h3>${escapeHtml(step.title)}</h3>
          <p>${escapeHtml(step.desc)}</p>
        </div>
      `;
    }).join("");

    var mainEl = document.getElementById("main-content");
    mainEl.innerHTML = `
      <section class="hero-section" aria-labelledby="hero-heading">
        <div class="container">
          <div class="hero-card">
            <div class="hero-content">
              <div class="hero-brand-lockup">
                <div class="hero-logo-slot">${window.ASTRO_SVG.brandLogo("brand-emblem-svg")}</div>
                <div>
                  <div class="hero-brand-name">${escapeHtml(dict.brandName)}</div>
                  <div class="hero-brand-byline">${escapeHtml(dict.brandByline)}</div>
                </div>
              </div>
              <span class="eyebrow-pill">${escapeHtml(dict.hero.badge)}</span>
              <h1 id="hero-heading">${escapeHtml(dict.hero.headline)}</h1>
              <p class="hero-intro">${escapeHtml(dict.hero.intro)}</p>
              <div class="hero-cta-row">
                <a class="btn btn-primary" href="${escapeHtml(buildPageHref("request.html"))}">${escapeHtml(dict.hero.primaryCta)}</a>
                <a class="btn btn-secondary" href="${escapeHtml(buildPageHref("services.html"))}">${escapeHtml(dict.hero.secondaryCta)}</a>
              </div>
              <p class="hero-note">${escapeHtml(dict.hero.note)}</p>
            </div>
            <div class="hero-visual-panel">
              <div class="hero-mandala-wrap">${window.ASTRO_SVG.heroMandala()}</div>
              <div class="hero-identity-pill">
                <div class="hero-identity-name">${escapeHtml(fullBrand)}</div>
                <div class="hero-identity-meta">${escapeHtml(qualification)} • ${escapeHtml(expText)}</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section class="section-pad" aria-labelledby="home-services-heading">
        <div class="container">
          <div class="section-header centered">
            <span class="eyebrow-pill">${escapeHtml(dict.homeServices.eyebrow)}</span>
            <h2 id="home-services-heading">${escapeHtml(dict.homeServices.heading)}</h2>
            <p>${escapeHtml(dict.homeServices.subheading)}</p>
          </div>
          <div class="services-grid">${serviceCardsHtml}</div>
          <div style="text-align:center; margin-top:2rem;">
            <a class="btn btn-secondary" href="${escapeHtml(buildPageHref("services.html"))}">${escapeHtml(dict.homeServices.viewAll)}</a>
          </div>
        </div>
      </section>

      <section class="section-pad section-surface" id="home-pricing-section" aria-labelledby="home-pricing-heading">
        <div class="container">
          <div class="section-header centered">
            <span class="eyebrow-pill">${escapeHtml(dict.pricing.eyebrow)}</span>
            <h2 id="home-pricing-heading">${escapeHtml(dict.pricing.heading)}</h2>
            <p>${escapeHtml(dict.pricing.subheading)}</p>
          </div>
          <div class="pricing-grid">${pricingCardsHtml}</div>
        </div>
      </section>

      <section class="section-pad" aria-labelledby="why-heading">
        <div class="container">
          <div class="split-layout">
            <div>
              <div class="section-header">
                <span class="eyebrow-pill">${escapeHtml(dict.whyConsult.eyebrow)}</span>
                <h2 id="why-heading">${escapeHtml(dict.whyConsult.heading)}</h2>
                <p>${escapeHtml(dict.whyConsult.lead)}</p>
              </div>
              <div class="points-grid">${whyPointsHtml}</div>
            </div>
            <div class="wheel-wrap">
              ${window.ASTRO_SVG.celestialWheel()}
            </div>
          </div>
        </div>
      </section>

      <section class="section-pad section-surface" aria-labelledby="process-heading">
        <div class="container">
          <div class="section-header centered">
            <span class="eyebrow-pill">${escapeHtml(dict.process.eyebrow)}</span>
            <h2 id="process-heading">${escapeHtml(dict.process.heading)}</h2>
            <p>${escapeHtml(dict.process.subheading)}</p>
          </div>
          <div class="process-grid">${processHtml}</div>
        </div>
      </section>

      <section class="section-pad" id="home-faq-section" aria-labelledby="faq-heading">
        <div class="container">
          <div class="section-header centered">
            <span class="eyebrow-pill">${escapeHtml(dict.faq.eyebrow)}</span>
            <h2 id="faq-heading">${escapeHtml(dict.faq.heading)}</h2>
            <p>${escapeHtml(dict.faq.subheading)}</p>
          </div>
          <div class="faq-list">${faqItemsHtml}</div>
        </div>
      </section>

      <section class="section-pad section-surface" aria-labelledby="home-request-heading">
        <div class="container">
          <div class="section-header">
            <span class="eyebrow-pill">${escapeHtml(t().requestPage.eyebrow)}</span>
            <h2 id="home-request-heading">${escapeHtml(t().requestPage.heading)}</h2>
            <p>${escapeHtml(t().requestPage.intro)}</p>
          </div>
          <div class="form-layout">
            ${buildConsultationFormCardHtml("Complete Janam Kundli Reading - ₹499")}
            <aside aria-label="Contact & process summary">
              <div style="margin-bottom:1.25rem;">
                ${renderContactPanelHtml(false)}
              </div>
              <div class="contact-card">
                <h3>${escapeHtml(dict.contactPage.processReminderTitle)}</h3>
                <p style="margin-bottom:0;">${escapeHtml(dict.contactPage.processReminderBody)}</p>
              </div>
            </aside>
          </div>
        </div>
      </section>
    `;

    initConsultationFormHandlers();

    mainEl.querySelectorAll("[data-select-package]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        var pkgId = btn.getAttribute("data-select-package");
        var form = document.getElementById("consultation-request-form");
        var resultRegion = document.getElementById("request-result-region");
        if (form && form.hidden && resultRegion) {
          resultRegion.innerHTML = "";
          form.hidden = false;
        }
        var selectEl = document.getElementById("req-service");
        if (selectEl && pkgId) {
          selectEl.value = pkgId;
          selectEl.dispatchEvent(new Event("change"));
        }
        var target = document.getElementById("home-request-heading") || selectEl;
        if (target && typeof target.scrollIntoView === "function") {
          target.scrollIntoView({ behavior: "smooth", block: "start" });
        }
        if (selectEl) {
          setTimeout(function () { selectEl.focus({ preventScroll: true }); }, 250);
        }
      });
    });
  }

  function renderAboutPage() {
    var dict = t().about;
    document.title = dict.pageTitle;

    var credsHtml = dict.credentials.map(function (item) {
      return `
        <div class="credential-item">
          <span class="credential-label">${escapeHtml(item.label)}</span>
          <span class="credential-value">${escapeHtml(item.value)}</span>
        </div>
      `;
    }).join("");

    var principlesHtml = dict.principles.map(function (p) {
      return `<li>${escapeHtml(p)}</li>`;
    }).join("");

    document.getElementById("main-content").innerHTML = `
      <section class="page-banner">
        <div class="container">
          <span class="eyebrow-pill">${escapeHtml(dict.eyebrow)}</span>
          <h1>${escapeHtml(dict.heading)}</h1>
          <p style="font-size:1.1rem; color:var(--accent-hover); font-weight:600; margin-bottom:0;">${escapeHtml(dict.subtitle)}</p>
        </div>
      </section>

      <section class="section-pad">
        <div class="container">
          <div class="split-layout">
            <div>
              <p style="font-size:1.05rem;">${escapeHtml(dict.bioParagraph1)}</p>
              <p style="font-size:1.05rem;">${escapeHtml(dict.bioParagraph2)}</p>

              <h2 style="margin-top:2rem;">${escapeHtml(dict.credentialsHeading)}</h2>
              <div class="credentials-grid">${credsHtml}</div>

              <h2>${escapeHtml(dict.principlesHeading)}</h2>
              <ul class="check-list">${principlesHtml}</ul>

              <a class="btn btn-primary" href="${escapeHtml(buildPageHref("request.html"))}">${escapeHtml(dict.ctaButton)}</a>
            </div>
            <div class="wheel-wrap">
              ${window.ASTRO_SVG.celestialWheel()}
            </div>
          </div>
        </div>
      </section>
    `;
  }

  function renderServicesPage() {
    var dict = t().servicesPage;
    document.title = dict.pageTitle;

    var detailsHtml = window.ASTRO_SERVICES.map(function (svc) {
      var highlightsHtml = svc.highlights[currentLang].map(function (item) {
        return `<li>${escapeHtml(item)}</li>`;
      }).join("");

      return `
        <article id="${escapeHtml(svc.slug)}" class="service-detail-card">
          <div class="service-detail-media">
            ${window.ASTRO_SVG.serviceIllustration(svc.iconId)}
          </div>
          <div>
            <h2>${escapeHtml(svc.title[currentLang])}</h2>
            <p>${escapeHtml(svc.detailDesc[currentLang])}</p>
            <h3>${escapeHtml(dict.highlightsLabel)}</h3>
            <ul class="check-list">${highlightsHtml}</ul>
            <div class="info-callout">
              <strong>${escapeHtml(dict.birthNoteLabel)}</strong>
              <span>${escapeHtml(svc.preparationNote[currentLang])}</span>
            </div>
            <a class="btn btn-primary" href="${escapeHtml(buildPageHref("request.html", "service=" + svc.id))}">
              ${escapeHtml(dict.requestThis)}
            </a>
          </div>
        </article>
      `;
    }).join("");

    document.getElementById("main-content").innerHTML = `
      <section class="page-banner">
        <div class="container">
          <span class="eyebrow-pill">${escapeHtml(dict.eyebrow)}</span>
          <h1>${escapeHtml(dict.heading)}</h1>
          <p style="max-width:65ch; margin-bottom:0;">${escapeHtml(dict.subheading)}</p>
        </div>
      </section>

      <section class="section-pad">
        <div class="container">
          <div class="service-detail-list">${detailsHtml}</div>
        </div>
      </section>
    `;
  }

  function findPackageOrService(id) {
    var pkg = (window.ASTRO_PACKAGES || []).find(function (p) { return p.id === id || p.slug === id; });
    if (pkg) return pkg;
    return (window.ASTRO_SERVICES || []).find(function (s) { return s.id === id || s.slug === id; }) || null;
  }

  function buildConsultationFormCardHtml(preselectedPackage) {
    var dict = t().requestPage;
    var packageList = window.ASTRO_PACKAGES || [];
    var serviceOptionsHtml = packageList.map(function (pkg) {
      var selected = pkg.id === preselectedPackage ? " selected" : "";
      var label = (pkg.optionLabel && pkg.optionLabel[currentLang]) || pkg.id;
      return `<option value="${escapeHtml(pkg.id)}"${selected}>${escapeHtml(label)}</option>`;
    }).join("");

    var backendConfigured = window.ASTRO_STORAGE.isBackendConfigured();
    var setupNoticeHtml = backendConfigured ? "" : `
      <div class="status-banner status-banner--warning" role="note">
        <h3>${escapeHtml(dict.setupBanner.title)}</h3>
        <p>${escapeHtml(dict.setupBanner.body)}</p>
      </div>
    `;

    return `
      <div class="form-card">
        ${setupNoticeHtml}
        <div id="request-result-region" aria-live="polite"></div>

        <form id="consultation-request-form" novalidate>
          <h2 style="margin-bottom:1.25rem;">${escapeHtml(dict.formTitle)}</h2>

          <div class="form-grid">
            <div class="form-grid form-grid-2col">
              <div class="field-group">
                <div class="field-label-row">
                  <label for="req-name">${escapeHtml(dict.labels.name)}</label>
                  <span class="tag-required">${escapeHtml(dict.requiredTag)}</span>
                </div>
                <input type="text" id="req-name" name="name" autocomplete="name" required placeholder="${escapeHtml(dict.placeholders.name)}" />
                <div class="field-error" id="err-name" role="alert"></div>
              </div>

              <div class="field-group">
                <div class="field-label-row">
                  <label for="req-mobile">${escapeHtml(dict.labels.mobile)}</label>
                  <span class="tag-required">${escapeHtml(dict.requiredTag)}</span>
                </div>
                <input type="tel" id="req-mobile" name="mobile" autocomplete="tel" inputmode="tel" required placeholder="${escapeHtml(dict.placeholders.mobile)}" />
                <div class="field-error" id="err-mobile" role="alert"></div>
              </div>
            </div>

            <div class="form-grid form-grid-2col">
              <div class="field-group">
                <div class="field-label-row">
                  <label for="req-email">${escapeHtml(dict.labels.email)}</label>
                  <span class="tag-optional">${escapeHtml(dict.optionalTag)}</span>
                </div>
                <input type="email" id="req-email" name="email" autocomplete="email" placeholder="${escapeHtml(dict.placeholders.email)}" />
                <div class="field-error" id="err-email" role="alert"></div>
              </div>

              <div class="field-group">
                <div class="field-label-row">
                  <label for="req-service">${escapeHtml(dict.labels.service)}</label>
                  <span class="tag-required">${escapeHtml(dict.requiredTag)}</span>
                </div>
                <select id="req-service" name="serviceId" required>
                  <option value="">${escapeHtml(dict.placeholders.serviceSelect)}</option>
                  ${serviceOptionsHtml}
                </select>
                <div class="field-error" id="err-service" role="alert"></div>
              </div>
            </div>

            <fieldset class="field-group" style="border:none; padding:0; margin:0;">
              <div class="field-label-row">
                <legend>${escapeHtml(dict.labels.preferredLanguage)}</legend>
                <span class="tag-required">${escapeHtml(dict.requiredTag)}</span>
              </div>
              <div class="radio-group">
                <label class="radio-card">
                  <input type="radio" name="preferredLanguage" value="en" ${currentLang === "en" ? "checked" : ""} />
                  <span>${escapeHtml(dict.langOptions.en)}</span>
                </label>
                <label class="radio-card">
                  <input type="radio" name="preferredLanguage" value="hi" ${currentLang === "hi" ? "checked" : ""} />
                  <span>${escapeHtml(dict.langOptions.hi)}</span>
                </label>
              </div>
              <div class="field-error" id="err-lang" role="alert"></div>
            </fieldset>

            <div id="birth-details-container" class="birth-details-box" hidden>
              <h3 style="font-size:1.15rem; margin-bottom:0.4rem;">${escapeHtml(dict.birthSection.heading)}</h3>
              <p class="birth-why-text">${escapeHtml(dict.birthSection.whyUseful)}</p>
              <div class="form-grid form-grid-3col">
                <div class="field-group">
                  <div class="field-label-row">
                    <label for="req-dob">${escapeHtml(dict.labels.dob)}</label>
                    <span class="tag-optional">${escapeHtml(dict.optionalTag)}</span>
                  </div>
                  <input type="date" id="req-dob" name="dob" />
                </div>
                <div class="field-group">
                  <div class="field-label-row">
                    <label for="req-birthtime">${escapeHtml(dict.labels.birthTime)}</label>
                    <span class="tag-optional">${escapeHtml(dict.optionalTag)}</span>
                  </div>
                  <input type="time" id="req-birthtime" name="birthTime" />
                </div>
                <div class="field-group">
                  <div class="field-label-row">
                    <label for="req-birthplace">${escapeHtml(dict.labels.birthPlace)}</label>
                    <span class="tag-optional">${escapeHtml(dict.optionalTag)}</span>
                  </div>
                  <input type="text" id="req-birthplace" name="birthPlace" placeholder="${escapeHtml(dict.placeholders.birthPlace)}" />
                </div>
              </div>
            </div>

            <div id="birth-not-needed-container" class="info-callout" hidden>
              <span>${escapeHtml(dict.birthNotNeededNotice)}</span>
            </div>

            <div class="field-group">
              <div class="field-label-row">
                <label for="req-query">${escapeHtml(dict.labels.query)}</label>
                <span class="tag-optional">${escapeHtml(dict.optionalTag)}</span>
              </div>
              <textarea id="req-query" name="query" placeholder="${escapeHtml(dict.placeholders.query)}"></textarea>
            </div>

            <div>
              <button type="submit" id="req-submit-btn" class="btn btn-primary" style="width:100%;">
                ${escapeHtml(dict.submitBtn)}
              </button>
            </div>
          </div>
        </form>
      </div>
    `;
  }

  function initConsultationFormHandlers() {
    var dict = t().requestPage;
    var form = document.getElementById("consultation-request-form");
    if (!form) return;

    var serviceSelect = document.getElementById("req-service");
    var birthBox = document.getElementById("birth-details-container");
    var birthNotNeededBox = document.getElementById("birth-not-needed-container");

    function updateBirthFieldsVisibility() {
      var val = serviceSelect.value;
      var item = findPackageOrService(val);
      if (!item) {
        birthBox.hidden = true;
        birthNotNeededBox.hidden = true;
        return;
      }
      if (item.needsBirthDetails) {
        birthBox.hidden = false;
        birthNotNeededBox.hidden = true;
      } else {
        birthBox.hidden = true;
        birthNotNeededBox.hidden = false;
        document.getElementById("req-dob").value = "";
        document.getElementById("req-birthtime").value = "";
        document.getElementById("req-birthplace").value = "";
      }
    }

    serviceSelect.addEventListener("change", updateBirthFieldsVisibility);
    updateBirthFieldsVisibility();

    form.addEventListener("submit", async function (evt) {
      evt.preventDefault();

      var nameInput = document.getElementById("req-name");
      var mobileInput = document.getElementById("req-mobile");
      var emailInput = document.getElementById("req-email");
      var langChecked = form.querySelector('input[name="preferredLanguage"]:checked');

      var errName = document.getElementById("err-name");
      var errMobile = document.getElementById("err-mobile");
      var errEmail = document.getElementById("err-email");
      var errService = document.getElementById("err-service");
      var errLang = document.getElementById("err-lang");
      var resultRegion = document.getElementById("request-result-region");

      errName.textContent = "";
      errMobile.textContent = "";
      errEmail.textContent = "";
      errService.textContent = "";
      errLang.textContent = "";
      resultRegion.innerHTML = "";
      nameInput.setAttribute("aria-invalid", "false");
      mobileInput.setAttribute("aria-invalid", "false");
      emailInput.setAttribute("aria-invalid", "false");
      serviceSelect.setAttribute("aria-invalid", "false");

      var nameVal = nameInput.value.trim();
      var mobileRaw = mobileInput.value.trim();
      var mobileDigits = mobileRaw.replace(/\D/g, "");
      var emailVal = emailInput.value.trim();
      var serviceVal = serviceSelect.value;
      var langVal = langChecked ? langChecked.value : "";

      var hasError = false;
      if (nameVal.length < 2) {
        errName.textContent = dict.errors.nameRequired;
        nameInput.setAttribute("aria-invalid", "true");
        hasError = true;
      }
      if (!mobileRaw) {
        errMobile.textContent = dict.errors.mobileRequired;
        mobileInput.setAttribute("aria-invalid", "true");
        hasError = true;
      } else if (mobileDigits.length < 10 || mobileDigits.length > 15) {
        errMobile.textContent = dict.errors.mobileInvalid;
        mobileInput.setAttribute("aria-invalid", "true");
        hasError = true;
      }
      if (emailVal && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailVal)) {
        errEmail.textContent = dict.errors.emailInvalid;
        emailInput.setAttribute("aria-invalid", "true");
        hasError = true;
      }
      if (!serviceVal) {
        errService.textContent = dict.errors.serviceRequired;
        serviceSelect.setAttribute("aria-invalid", "true");
        hasError = true;
      }
      if (!langVal) {
        errLang.textContent = dict.errors.langRequired;
        hasError = true;
      }

      if (hasError) {
        var firstInvalid = form.querySelector('[aria-invalid="true"]');
        if (firstInvalid) firstInvalid.focus();
        return;
      }

      var svcObj = findPackageOrService(serviceVal);
      var includeBirth = Boolean(svcObj && svcObj.needsBirthDetails);

      var submitBtn = document.getElementById("req-submit-btn");
      submitBtn.disabled = true;
      submitBtn.textContent = dict.submittingBtn;

      try {
        var result = await window.ASTRO_STORAGE.submitRequest({
          name: nameVal,
          mobile: mobileRaw,
          email: emailVal,
          serviceId: serviceVal,
          preferredLanguage: langVal,
          query: document.getElementById("req-query").value.trim(),
          dob: includeBirth ? document.getElementById("req-dob").value : "",
          birthTime: includeBirth ? document.getElementById("req-birthtime").value : "",
          birthPlace: includeBirth ? document.getElementById("req-birthplace").value.trim() : ""
        });

        renderSubmissionResult(result, svcObj);
        form.hidden = true;
      } catch (err) {
        resultRegion.innerHTML = `
          <div class="status-banner status-banner--error" role="alert">
            <h3>${escapeHtml(dict.errors.submitFailed)}</h3>
            <p>${escapeHtml((err && err.message) || "")}</p>
          </div>
        `;
      } finally {
        submitBtn.disabled = false;
        submitBtn.textContent = dict.submitBtn;
      }
    });

    function renderSubmissionResult(result, svcObj) {
      var region = document.getElementById("request-result-region");
      var bannerClass = result.persistedToServer ? "status-banner--success" : "status-banner--warning";
      var title = result.persistedToServer ? dict.confirmation.savedTitle : dict.confirmation.previewTitle;
      var body = result.persistedToServer ? dict.confirmation.savedBody : dict.confirmation.previewBody;

      var serviceName = svcObj
        ? ((svcObj.optionLabel && svcObj.optionLabel[currentLang]) || (svcObj.title && svcObj.title[currentLang]) || result.record.service_type)
        : result.record.service_type;
      var prefLangLabel = result.record.preferred_language === "hi" ? dict.langOptions.hi : dict.langOptions.en;

      var summaryLines = [
        { k: dict.confirmation.referenceLabel, v: result.referenceId },
        { k: dict.labels.name, v: result.record.full_name },
        { k: dict.labels.mobile, v: result.record.phone }
      ];
      if (result.record.email) summaryLines.push({ k: dict.labels.email, v: result.record.email });
      summaryLines.push({ k: dict.labels.service, v: serviceName });
      summaryLines.push({ k: dict.labels.preferredLanguage, v: prefLangLabel });
      if (result.record.birth_date) summaryLines.push({ k: dict.labels.dob, v: result.record.birth_date });
      if (result.record.birth_time) summaryLines.push({ k: dict.labels.birthTime, v: result.record.birth_time });
      if (result.record.birth_place) summaryLines.push({ k: dict.labels.birthPlace, v: result.record.birth_place });
      if (result.record.notes) summaryLines.push({ k: dict.labels.query, v: result.record.notes });

      var c = getContactDetails();
      var plainSummaryText = summaryLines.map(function (item) {
        return item.k + ": " + item.v;
      }).join("\n");

      var whatsappBtnHtml = "";
      if (c.hasWhatsapp) {
        whatsappBtnHtml = `
          <a class="btn btn-primary" target="_blank" rel="noopener noreferrer" href="https://wa.me/${escapeHtml(c.whatsappDigits)}?text=${encodeURIComponent(plainSummaryText)}">
            ${escapeHtml(dict.confirmation.whatsappAction)}
          </a>
        `;
      }

      region.innerHTML = `
        <div class="status-banner ${bannerClass}" role="status">
          <h3>${escapeHtml(title)}</h3>
          <p>${escapeHtml(body)}</p>
        </div>
        <div>
          <h3>${escapeHtml(dict.confirmation.summaryHeading)}</h3>
          <ul class="summary-list">
            ${summaryLines.map(function (item) {
              return `<li><strong>${escapeHtml(item.k)}</strong><span>${escapeHtml(item.v)}</span></li>`;
            }).join("")}
          </ul>
          <div class="summary-actions">
            ${whatsappBtnHtml}
            <button type="button" id="copy-summary-btn" class="btn btn-secondary">${escapeHtml(dict.confirmation.copyAction)}</button>
            <button type="button" id="new-request-btn" class="btn btn-ghost">${escapeHtml(dict.resetBtn)}</button>
          </div>
        </div>
      `;

      var copyBtn = document.getElementById("copy-summary-btn");
      if (copyBtn && navigator.clipboard) {
        copyBtn.addEventListener("click", function () {
          navigator.clipboard.writeText(plainSummaryText).then(function () {
            copyBtn.textContent = dict.confirmation.copiedAction;
          });
        });
      }

      var newBtn = document.getElementById("new-request-btn");
      if (newBtn) {
        newBtn.addEventListener("click", function () {
          region.innerHTML = "";
          form.reset();
          form.hidden = false;
          updateBirthFieldsVisibility();
        });
      }
    }
  }

  function renderRequestPage() {
    var dict = t().requestPage;
    var rootDict = t();
    document.title = dict.pageTitle;

    var preselectedPackage = getUrlParam("package") || "";
    var matchedPkg = (window.ASTRO_PACKAGES || []).find(function (p) {
      return p.id === preselectedPackage || p.slug === preselectedPackage;
    });
    var preselectedValue = matchedPkg ? matchedPkg.id : "";

    var preselectedService = getUrlParam("service") || "";
    var matchedService = window.ASTRO_SERVICES.find(function (s) { return s.id === preselectedService; });
    if (!preselectedValue && matchedService) {
      preselectedValue = matchedService.id === "kundali"
        ? "Complete Janam Kundli Reading - ₹499"
        : "Single Service Consultation - ₹299";
    }

    var mainEl = document.getElementById("main-content");
    mainEl.innerHTML = `
      <section class="page-banner">
        <div class="container">
          <span class="eyebrow-pill">${escapeHtml(dict.eyebrow)}</span>
          <h1>${escapeHtml(dict.heading)}</h1>
          <p style="max-width:68ch; margin-bottom:0;">${escapeHtml(dict.intro)}</p>
        </div>
      </section>

      <section class="section-pad">
        <div class="container">
          <div class="form-layout">
            ${buildConsultationFormCardHtml(preselectedValue)}

            <aside aria-label="Consultation process summary">
              <div class="contact-card" style="margin-bottom:1.25rem;">
                <h3>${escapeHtml(rootDict.process.heading)}</h3>
                <ul class="check-list" style="margin-bottom:0;">
                  ${rootDict.process.steps.map(function (s) {
                    return `<li><strong>${escapeHtml(s.title)}:</strong> ${escapeHtml(s.desc)}</li>`;
                  }).join("")}
                </ul>
              </div>
              ${renderContactPanelHtml(false)}
            </aside>
          </div>
        </div>
      </section>
    `;

    initConsultationFormHandlers();
    if (matchedService && matchedService.id !== "kundali") {
      var queryEl = document.getElementById("req-query");
      if (queryEl && !queryEl.value.trim()) {
        queryEl.value = (currentLang === "hi" ? "चयनित सेवा: " : "Selected service: ") + matchedService.title[currentLang];
      }
    }
  }

  function renderContactPage() {
    var dict = t().contactPage;
    document.title = dict.pageTitle;

    document.getElementById("main-content").innerHTML = `
      <section class="page-banner">
        <div class="container">
          <span class="eyebrow-pill">${escapeHtml(dict.eyebrow)}</span>
          <h1>${escapeHtml(dict.heading)}</h1>
          <p style="max-width:64ch; margin-bottom:0;">${escapeHtml(dict.intro)}</p>
        </div>
      </section>

      <section class="section-pad">
        <div class="container">
          <div class="contact-grid">
            ${renderContactPanelHtml(true)}
            <div class="contact-card">
              <h3>${escapeHtml(dict.processReminderTitle)}</h3>
              <p>${escapeHtml(dict.processReminderBody)}</p>
              <a class="btn btn-primary" href="${escapeHtml(buildPageHref("request.html"))}">${escapeHtml(t().hero.primaryCta)}</a>
            </div>
          </div>
        </div>
      </section>
    `;
  }

  function renderAdminPage() {
    var dict = t().adminPage;
    document.title = dict.pageTitle;

    var backendConfigured = window.ASTRO_STORAGE.isBackendConfigured();
    var session = window.ASTRO_STORAGE.getSavedSession();
    var previewUnlocked = false;
    var activeFilter = "All";
    var activeServiceFilter = "All";
    var searchTerm = "";
    var cachedRows = [];
    var isAdminAuthorized = true;

    function getStatusLabel(status) {
      var map = {
        Pending: dict.statusPending,
        Confirmed: dict.statusConfirmed,
        Completed: dict.statusCompleted,
        Cancelled: dict.statusCancelled
      };
      return map[status] || status;
    }

    function showFeedback(type, message) {
      var region = document.getElementById("admin-feedback-region");
      if (!region) return;
      if (!message) {
        region.innerHTML = "";
        return;
      }
      var cls = type === "error" ? "status-banner--error" : "status-banner--success";
      region.innerHTML = `<div class="status-banner ${cls}" role="status"><p>${escapeHtml(message)}</p></div>`;
    }

    function renderAdminBody() {
      var mainEl = document.getElementById("main-content");
      var isAuthenticated = backendConfigured ? Boolean(session) : previewUnlocked;

      if (!isAuthenticated) {
        mainEl.innerHTML = `
          <section class="page-banner">
            <div class="container">
              <span class="eyebrow-pill">${escapeHtml(dict.eyebrow)}</span>
              <h1>${escapeHtml(dict.heading)}</h1>
              <p style="margin-bottom:0;">${escapeHtml(dict.subtitle)}</p>
            </div>
          </section>
          <section class="section-pad">
            <div class="container" style="max-width:560px;">
              <div class="form-card">
                ${!backendConfigured ? `
                  <div class="status-banner status-banner--warning" role="note">
                    <p>${escapeHtml(dict.configStatusUnconfigured)}</p>
                  </div>
                ` : ""}
                <h2>${escapeHtml(dict.loginHeading)}</h2>
                <div id="admin-login-error"></div>
                ${backendConfigured ? `
                  <form id="admin-login-form" class="form-grid">
                    <div class="field-group">
                      <label for="admin-email">${escapeHtml(dict.loginEmail)}</label>
                      <input type="email" id="admin-email" autocomplete="email" required />
                    </div>
                    <div class="field-group">
                      <label for="admin-password">${escapeHtml(dict.loginPassword)}</label>
                      <input type="password" id="admin-password" autocomplete="current-password" required />
                    </div>
                    <button type="submit" id="admin-login-btn" class="btn btn-primary">${escapeHtml(dict.loginBtn)}</button>
                  </form>
                ` : `
                  <button type="button" id="preview-unlock-btn" class="btn btn-secondary" style="width:100%;">
                    ${escapeHtml(dict.previewUnlockBtn)}
                  </button>
                `}
              </div>
            </div>
          </section>
        `;

        var loginForm = document.getElementById("admin-login-form");
        if (loginForm) {
          loginForm.addEventListener("submit", async function (e) {
            e.preventDefault();
            var email = document.getElementById("admin-email").value.trim();
            var pass = document.getElementById("admin-password").value;
            var btn = document.getElementById("admin-login-btn");
            var errBox = document.getElementById("admin-login-error");
            errBox.innerHTML = "";
            btn.disabled = true;
            btn.textContent = dict.signingInBtn;
            try {
              var signInRes = await window.ASTRO_STORAGE.adminSignIn(email, pass);
              session = window.ASTRO_STORAGE.getSavedSession();
              isAdminAuthorized = Boolean(signInRes && signInRes.isAdmin);
              renderAdminBody();
            } catch (err) {
              errBox.innerHTML = `
                <div class="status-banner status-banner--error"><p>${escapeHtml(err.message)}</p></div>
              `;
              btn.disabled = false;
              btn.textContent = dict.loginBtn;
            }
          });
        }

        var unlockBtn = document.getElementById("preview-unlock-btn");
        if (unlockBtn) {
          unlockBtn.addEventListener("click", function () {
            previewUnlocked = true;
            renderAdminBody();
          });
        }
        return;
      }

      var filterChoices = (window.ASTRO_PACKAGES || []).concat(window.ASTRO_SERVICES || []);
      var serviceFilterOptions = filterChoices.map(function (item) {
        var sel = activeServiceFilter === item.id ? " selected" : "";
        var label = (item.optionLabel && item.optionLabel[currentLang]) || (item.title && item.title[currentLang]) || item.id;
        return `<option value="${escapeHtml(item.id)}"${sel}>${escapeHtml(label)}</option>`;
      }).join("");

      mainEl.innerHTML = `
        <section class="page-banner">
          <div class="container">
            <span class="eyebrow-pill">${escapeHtml(dict.eyebrow)}</span>
            <h1>${escapeHtml(dict.heading)}</h1>
            <p style="margin-bottom:0;">${escapeHtml(dict.subtitle)}</p>
          </div>
        </section>
        <section class="section-pad">
          <div class="container">
            ${!backendConfigured ? `
              <div class="status-banner status-banner--warning" role="status">
                <p>${escapeHtml(dict.previewWarning)}</p>
              </div>
            ` : ""}
            <div id="admin-authz-warning"></div>
            <div id="admin-feedback-region" aria-live="polite"></div>
            <div id="admin-stats-region" class="admin-stats-grid"></div>

            <div class="admin-toolbar">
              <div class="filter-pills" role="group" aria-label="Status filter">
                ${["All", "Pending", "Confirmed", "Completed", "Cancelled"].map(function (st) {
                  var label = st === "All" ? dict.filterAll : getStatusLabel(st);
                  var cls = activeFilter === st ? "filter-pill is-active" : "filter-pill";
                  return `<button type="button" class="${cls}" data-filter="${st}">${escapeHtml(label)}</button>`;
                }).join("")}
              </div>
              <div class="admin-toolbar-actions">
                <button type="button" id="admin-refresh-btn" class="btn btn-secondary btn-sm">${escapeHtml(dict.refreshBtn)}</button>
                <button type="button" id="admin-logout-btn" class="btn btn-ghost btn-sm">${escapeHtml(dict.logoutBtn)}</button>
              </div>
            </div>

            <div class="admin-filters-bar">
              <input
                type="search"
                id="admin-search-input"
                value="${escapeHtml(searchTerm)}"
                placeholder="${escapeHtml(dict.searchPlaceholder)}"
                aria-label="${escapeHtml(dict.searchPlaceholder)}"
              />
              <select id="admin-service-filter" aria-label="${escapeHtml(dict.serviceFilterAll)}">
                <option value="All">${escapeHtml(dict.serviceFilterAll)}</option>
                ${serviceFilterOptions}
              </select>
            </div>

            <div id="admin-table-region"></div>
          </div>
        </section>
      `;

      document.getElementById("admin-logout-btn").addEventListener("click", function () {
        window.ASTRO_STORAGE.adminSignOut();
        session = null;
        previewUnlocked = false;
        cachedRows = [];
        renderAdminBody();
      });

      document.getElementById("admin-refresh-btn").addEventListener("click", function () {
        loadFromServer();
      });

      mainEl.querySelectorAll("[data-filter]").forEach(function (btn) {
        btn.addEventListener("click", function () {
          activeFilter = btn.getAttribute("data-filter");
          mainEl.querySelectorAll("[data-filter]").forEach(function (el) {
            el.classList.toggle("is-active", el.getAttribute("data-filter") === activeFilter);
          });
          renderFilteredTable();
        });
      });

      document.getElementById("admin-search-input").addEventListener("input", function (e) {
        searchTerm = e.target.value;
        renderFilteredTable();
      });

      document.getElementById("admin-service-filter").addEventListener("change", function (e) {
        activeServiceFilter = e.target.value;
        renderFilteredTable();
      });

      loadFromServer();
    }

    function renderStats() {
      var statsEl = document.getElementById("admin-stats-region");
      if (!statsEl) return;

      var counts = { total: cachedRows.length, Pending: 0, Confirmed: 0, Completed: 0, Cancelled: 0 };
      cachedRows.forEach(function (r) {
        var st = r.status || "Pending";
        if (counts[st] !== undefined) counts[st] += 1;
      });

      statsEl.innerHTML = `
        <div class="admin-stat-card"><span class="admin-stat-label">${escapeHtml(dict.statTotal)}</span><span class="admin-stat-value">${counts.total}</span></div>
        <div class="admin-stat-card"><span class="admin-stat-label">${escapeHtml(dict.statPending)}</span><span class="admin-stat-value">${counts.Pending}</span></div>
        <div class="admin-stat-card"><span class="admin-stat-label">${escapeHtml(dict.statConfirmed)}</span><span class="admin-stat-value">${counts.Confirmed}</span></div>
        <div class="admin-stat-card"><span class="admin-stat-label">${escapeHtml(dict.statCompleted)}</span><span class="admin-stat-value">${counts.Completed}</span></div>
        <div class="admin-stat-card"><span class="admin-stat-label">${escapeHtml(dict.statCancelled)}</span><span class="admin-stat-value">${counts.Cancelled}</span></div>
      `;
    }

    function renderFilteredTable() {
      var region = document.getElementById("admin-table-region");
      if (!region) return;

      renderStats();

      var needle = searchTerm.trim().toLowerCase();
      var filtered = cachedRows.filter(function (r) {
        if (activeFilter !== "All" && (r.status || "Pending") !== activeFilter) {
          return false;
        }
        if (activeServiceFilter !== "All" && r.service_type !== activeServiceFilter) {
          return false;
        }
        if (needle) {
          var haystack = [
            r.reference_id,
            r.full_name,
            r.phone,
            r.email,
            r.service_type,
            r.birth_place,
            r.notes,
            r.admin_notes
          ].filter(Boolean).join(" ").toLowerCase();
          if (haystack.indexOf(needle) === -1) return false;
        }
        return true;
      });

      if (!filtered.length) {
        region.innerHTML = `<div class="contact-card"><p style="margin:0;">${escapeHtml(dict.emptyState)}</p></div>`;
        return;
      }

      var rowsHtml = filtered.map(function (r) {
        var rowKey = r.id || r.reference_id;
        var svc = findPackageOrService(r.service_type);
        var svcTitle = svc
          ? ((svc.optionLabel && svc.optionLabel[currentLang]) || (svc.title && svc.title[currentLang]) || r.service_type)
          : r.service_type;
        var dateStr = r.created_at ? new Date(r.created_at).toLocaleString() : "";
        var statusVal = r.status || "Pending";
        var statusSlug = statusVal.toLowerCase();

        var detailsParts = [];
        if (r.notes) detailsParts.push(r.notes);
        if (r.birth_date || r.birth_time || r.birth_place) {
          detailsParts.push([r.birth_date, r.birth_time, r.birth_place].filter(Boolean).join(" • "));
        }

        var emailHtml = r.email
          ? `<div><a href="mailto:${escapeHtml(r.email)}">${escapeHtml(r.email)}</a></div>`
          : "";

        return `
          <tr data-row-id="${escapeHtml(rowKey)}">
            <td>
              <div>${escapeHtml(dateStr)}</div>
              <small>${escapeHtml(r.reference_id || "")}</small>
            </td>
            <td><strong>${escapeHtml(r.full_name)}</strong></td>
            <td>
              <div><a href="tel:${escapeHtml(r.phone)}">${escapeHtml(r.phone)}</a></div>
              ${emailHtml}
            </td>
            <td>
              <div>${escapeHtml(svcTitle)}</div>
              <small>${escapeHtml((r.preferred_language || "en").toUpperCase())}</small>
            </td>
            <td>
              <div>${escapeHtml(detailsParts.join(" | ") || "—")}</div>
              <div class="admin-notes-wrap">
                <textarea class="admin-notes-input" data-notes-for="${escapeHtml(rowKey)}" placeholder="${escapeHtml(dict.notesPlaceholder)}">${escapeHtml(r.admin_notes || "")}</textarea>
                <div>
                  <button type="button" class="btn btn-secondary btn-sm" data-save-notes="${escapeHtml(rowKey)}">${escapeHtml(dict.saveNotesBtn)}</button>
                </div>
              </div>
            </td>
            <td>
              <span class="status-badge status-badge--${escapeHtml(statusSlug)}">${escapeHtml(getStatusLabel(statusVal))}</span>
              <select class="status-select" data-status-for="${escapeHtml(rowKey)}" aria-label="Status">
                <option value="Pending" ${statusVal === "Pending" ? "selected" : ""}>${escapeHtml(dict.statusPending)}</option>
                <option value="Confirmed" ${statusVal === "Confirmed" ? "selected" : ""}>${escapeHtml(dict.statusConfirmed)}</option>
                <option value="Completed" ${statusVal === "Completed" ? "selected" : ""}>${escapeHtml(dict.statusCompleted)}</option>
                <option value="Cancelled" ${statusVal === "Cancelled" ? "selected" : ""}>${escapeHtml(dict.statusCancelled)}</option>
              </select>
            </td>
            <td>
              <button type="button" class="btn btn-danger btn-sm" data-delete-id="${escapeHtml(rowKey)}">${escapeHtml(dict.deleteBtn)}</button>
            </td>
          </tr>
        `;
      }).join("");

      region.innerHTML = `
        <div class="requests-table-wrap">
          <table class="requests-table">
            <thead>
              <tr>
                <th>${escapeHtml(dict.tableHeaders.date)}</th>
                <th>${escapeHtml(dict.tableHeaders.name)}</th>
                <th>${escapeHtml(dict.tableHeaders.contact)}</th>
                <th>${escapeHtml(dict.tableHeaders.service)}</th>
                <th>${escapeHtml(dict.tableHeaders.details)}</th>
                <th>${escapeHtml(dict.tableHeaders.status)}</th>
                <th>${escapeHtml(dict.tableHeaders.actions)}</th>
              </tr>
            </thead>
            <tbody>${rowsHtml}</tbody>
          </table>
        </div>
      `;

      region.querySelectorAll("[data-status-for]").forEach(function (sel) {
        sel.addEventListener("change", async function () {
          var rowId = sel.getAttribute("data-status-for");
          var nextStatus = sel.value;
          sel.disabled = true;
          showFeedback("", "");
          try {
            await window.ASTRO_STORAGE.updateRequest(rowId, { status: nextStatus }, previewUnlocked);
            cachedRows = cachedRows.map(function (item) {
              if ((item.id || item.reference_id) === rowId) {
                return Object.assign({}, item, { status: nextStatus });
              }
              return item;
            });
            showFeedback("success", dict.statusUpdated);
            renderFilteredTable();
          } catch (err) {
            showFeedback("error", err.message);
            sel.disabled = false;
            renderFilteredTable();
          }
        });
      });

      region.querySelectorAll("[data-save-notes]").forEach(function (btn) {
        btn.addEventListener("click", async function () {
          var rowId = btn.getAttribute("data-save-notes");
          var textarea = region.querySelector('[data-notes-for="' + rowId + '"]');
          var nextNotes = textarea ? textarea.value.trim() : "";
          btn.disabled = true;
          btn.textContent = dict.savingNotesBtn;
          showFeedback("", "");
          try {
            await window.ASTRO_STORAGE.updateRequest(rowId, { admin_notes: nextNotes }, previewUnlocked);
            cachedRows = cachedRows.map(function (item) {
              if ((item.id || item.reference_id) === rowId) {
                return Object.assign({}, item, { admin_notes: nextNotes });
              }
              return item;
            });
            showFeedback("success", dict.notesSaved);
          } catch (err) {
            showFeedback("error", err.message);
          } finally {
            btn.disabled = false;
            btn.textContent = dict.saveNotesBtn;
          }
        });
      });

      region.querySelectorAll("[data-delete-id]").forEach(function (btn) {
        btn.addEventListener("click", async function () {
          var rowId = btn.getAttribute("data-delete-id");
          if (!window.confirm(dict.deleteConfirm)) return;
          btn.disabled = true;
          btn.textContent = dict.deletingBtn;
          showFeedback("", "");
          try {
            await window.ASTRO_STORAGE.deleteRequest(rowId, previewUnlocked);
            cachedRows = cachedRows.filter(function (item) {
              return (item.id || item.reference_id) !== rowId;
            });
            showFeedback("success", dict.recordDeleted);
            renderFilteredTable();
          } catch (err) {
            showFeedback("error", err.message);
            btn.disabled = false;
            btn.textContent = dict.deleteBtn;
          }
        });
      });
    }

    async function loadFromServer() {
      var region = document.getElementById("admin-table-region");
      var refreshBtn = document.getElementById("admin-refresh-btn");
      var authzEl = document.getElementById("admin-authz-warning");
      if (region) {
        region.innerHTML = `<div class="contact-card"><p style="margin:0;">${escapeHtml(dict.loadingText)}</p></div>`;
      }
      if (refreshBtn) {
        refreshBtn.disabled = true;
        refreshBtn.textContent = dict.refreshingBtn;
      }

      try {
        if (backendConfigured && typeof window.ASTRO_STORAGE.verifyAdminStatus === "function") {
          var check = await window.ASTRO_STORAGE.verifyAdminStatus();
          isAdminAuthorized = Boolean(check && check.isAdmin);
          if (authzEl) {
            authzEl.innerHTML = isAdminAuthorized ? "" : `
              <div class="status-banner status-banner--warning" role="alert">
                <p>${escapeHtml(dict.notAdminWarning)}</p>
              </div>
            `;
          }
        }

        cachedRows = await window.ASTRO_STORAGE.fetchAdminRequests(previewUnlocked);
        renderFilteredTable();
      } catch (err) {
        if (err && err.status === 401) {
          session = null;
          renderAdminBody();
          return;
        }
        if (region) {
          region.innerHTML = `<div class="status-banner status-banner--error"><p>${escapeHtml(err.message)}</p></div>`;
        }
      } finally {
        if (refreshBtn) {
          refreshBtn.disabled = false;
          refreshBtn.textContent = dict.refreshBtn;
        }
      }
    }

    renderAdminBody();
  }

  function renderCurrentPage() {
    var page = document.body.getAttribute("data-page") || "home";
    document.documentElement.lang = currentLang;

    var skipLink = document.getElementById("skip-link");
    if (skipLink) skipLink.textContent = t().skipToContent;

    renderHeader(page);
    renderFooter();

    if (page === "home") renderHomePage();
    else if (page === "about") renderAboutPage();
    else if (page === "services") renderServicesPage();
    else if (page === "request") renderRequestPage();
    else if (page === "contact") renderContactPage();
    else if (page === "admin") renderAdminPage();
  }

  document.addEventListener("DOMContentLoaded", renderCurrentPage);
})();
