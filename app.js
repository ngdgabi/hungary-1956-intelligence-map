// ============================================================================
// OPERATÍV FELDERÍTÉS 1956? — MULTILINGUAL SERVICE-ANTAGONISTIC ENGINE (v2.0)
// 22 Confirmed Sites · 7 Operational Vectors · 10 Services Head-to-Head · 9 Languages
// ============================================================================

(function () {
  const DATA = window.DOSSIER_DATA;
  if (!DATA) return;

  const SUPPORTED_LANGS = [
    { code: "hu", label: "HU", native: "Magyar" },
    { code: "en", label: "EN", native: "English" },
    { code: "ro", label: "RO", native: "Română" },
    { code: "cz", label: "CZ", native: "Čeština" },
    { code: "srb", label: "SRB", native: "Srpski" },
    { code: "ru", label: "RU", native: "Русский" },
    { code: "fr", label: "FR", native: "Français" },
    { code: "zh", label: "ZH", native: "中文" },
    { code: "de", label: "DE", native: "Deutsch" }
  ];
  const VALID_CODES = new Set(SUPPORTED_LANGS.map((l) => l.code));
  const ASSET_BASE = window.__ASSET_BASE__ || "";

  const AGENCY_SVGS = {
    cia: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><circle cx="12" cy="12" r="9"/><polygon points="12,4 14,10 20,12 14,14 12,20 10,14 4,12 10,10" fill="currentColor" stroke="none"/></svg>`,
    uk: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><path d="M12 3l7 3v6c0 4.5-3 7.8-7 9-4-1.2-7-4.5-7-9V6l7-3z"/><path d="M12 8v8M9 11h6"/></svg>`,
    bnd: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><path d="M4 7l8-3 8 3-2 7-6 6-6-6-2-7z"/><path d="M12 4v16"/></svg>`,
    fr: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><rect x="4" y="5" width="16" height="14" rx="1"/><path d="M9.3 5v14M14.7 5v14"/></svg>`,
    neutral: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><rect x="4" y="4" width="16" height="16" rx="1"/><path d="M12 8v8M8 12h8"/></svg>`,
    yu: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><polygon points="12,3 14.8,9.2 21.5,9.8 16.4,14.2 18,20.8 12,17.3 6,20.8 7.6,14.2 2.5,9.8 9.2,9.2"/></svg>`,
    ussr: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><path d="M12 3l7 3.2v5.8c0 4.5-3 7.8-7 9-4-1.2-7-4.5-7-9V6.2L12 3z"/><circle cx="12" cy="11.5" r="2.8"/></svg>`,
    rail: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><path d="M6 19l3-14h6l3 14M8.5 10h7M7.5 14.5h9M4 19h16"/></svg>`
  };

  function detectInitialLang() {
    const params = new URLSearchParams(window.location.search);
    const q = (params.get("lang") || "").toLowerCase();
    if (VALID_CODES.has(q)) return q;
    if (window.__DOSSIER_LANG__ && VALID_CODES.has(window.__DOSSIER_LANG__)) {
      return window.__DOSSIER_LANG__;
    }
    return "hu";
  }

  function langHref(code) {
    if (ASSET_BASE === "../") {
      return code === "hu" ? "../" : `../${code}/`;
    }
    return code === "hu" ? "./" : `./${code}/`;
  }

  function getLocale(code) {
    const m = window.DOSSIER_LOCALES || {};
    return m[code] || m.hu || m.en;
  }

  function getReviewLocale(code) {
    const m = window.DOSSIER_REVIEW_LOCALES || {};
    return m[code] || m.hu || m.en;
  }

  function getAntagLocale(code) {
    const m = window.DOSSIER_ANTAG_LOCALES || {};
    return m[code] || m.hu || m.en;
  }

  function loadScriptOnce(src, checkFn) {
    return new Promise((resolve) => {
      if (checkFn()) {
        resolve(true);
        return;
      }
      const script = document.createElement("script");
      script.src = src;
      script.onload = () => resolve(true);
      script.onerror = () => resolve(false);
      document.head.appendChild(script);
    });
  }

  async function loadLocaleBundle(code) {
    await Promise.all([
      loadScriptOnce(`${ASSET_BASE}i18n/${code}.js`, () => Boolean(window.DOSSIER_LOCALES && window.DOSSIER_LOCALES[code])),
      loadScriptOnce(`${ASSET_BASE}i18n/review-${code}.js`, () =>
        Boolean(window.DOSSIER_REVIEW_LOCALES && window.DOSSIER_REVIEW_LOCALES[code])
      ),
      loadScriptOnce(`${ASSET_BASE}i18n/antag-${code}.js`, () =>
        Boolean(window.DOSSIER_ANTAG_LOCALES && window.DOSSIER_ANTAG_LOCALES[code])
      )
    ]);
    return { L10N: getLocale(code), REV: getReviewLocale(code), ANT: getAntagLocale(code) };
  }

  const state = {
    lang: detectInitialLang(),
    phase: "all",
    blocFilter: "ALL",
    activeCategories: new Set(Object.keys(DATA.categories)),
    countryFilter: "ALL",
    selectedLocationId: "us-legation-budapest",
    basemap: "dark",
    timelineFilter: "all",
    mythFilter: "all",
    bibFilter: "all",
    bibQuery: "",
    compLeft: "cia",
    compRight: "kgb"
  };

  // --------------------------------------------------------------------------
  // 1. INITIALIZE LEAFLET MAP
  // --------------------------------------------------------------------------
  const map = L.map("tactical-map", {
    center: [47.35, 19.35],
    zoom: 6,
    minZoom: 5,
    maxZoom: 16,
    zoomControl: true
  });

  const tileLayers = {
    dark: L.layerGroup([
      L.tileLayer(
        "https://server.arcgisonline.com/ArcGIS/rest/services/Canvas/World_Dark_Gray_Base/MapServer/tile/{z}/{y}/{x}",
        { attribution: "Tiles &copy; Esri &mdash; Esri, DeLorme, NAVTEQ", maxZoom: 16 }
      ),
      L.tileLayer(
        "https://server.arcgisonline.com/ArcGIS/rest/services/Canvas/World_Dark_Gray_Reference/MapServer/tile/{z}/{y}/{x}",
        { attribution: "", maxZoom: 16, opacity: 0.85 }
      )
    ]),
    paper: L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", {
      attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors',
      maxZoom: 18,
      className: "archival-osm-tiles"
    })
  };

  tileLayers.dark.addTo(map);

  const markerLayerGroup = L.layerGroup().addTo(map);
  const routeLayerGroup = L.layerGroup().addTo(map);
  const markerById = new Map();

  // DOM refs
  const phaseBarEl = document.querySelector(".phase-bar");
  const phaseSummaryEl = document.getElementById("phase-summary-text");
  const visibleCountEl = document.getElementById("visible-count");
  const catFiltersEl = document.getElementById("category-filters");
  const countrySelectEl = document.getElementById("country-filter");
  const drawerEl = document.getElementById("dossier-drawer");
  const locationStripEl = document.getElementById("location-strip");
  const timelineListEl = document.getElementById("timeline-list");
  const langSelectEl = document.getElementById("lang-switcher");

  function setText(id, text) {
    const el = document.getElementById(id);
    if (el && text !== undefined) el.textContent = text;
  }

  function setHtml(id, html) {
    const el = document.getElementById(id);
    if (el && html !== undefined) el.innerHTML = html;
  }

  function renderLanguageControls() {
    if (langSelectEl) {
      langSelectEl.innerHTML = SUPPORTED_LANGS.map(
        (l) => `<option value="${l.code}" ${l.code === state.lang ? "selected" : ""}>${l.label} · ${l.native}</option>`
      ).join("");
    }

    const pillsHtml = SUPPORTED_LANGS.map(
      (l) => `
      <a
        href="${langHref(l.code)}"
        class="lang-pill ${l.code === state.lang ? "is-active" : ""}"
        data-lang="${l.code}"
        title="${l.native}"
        hreflang="${l.code === "cz" ? "cs" : l.code === "srb" ? "sr" : l.code === "zh" ? "zh-Hans" : l.code}"
      >${l.label}</a>`
    ).join("");

    const heroStrip = document.getElementById("hero-lang-strip");
    const footerStrip = document.getElementById("footer-lang-strip");
    if (heroStrip) heroStrip.innerHTML = pillsHtml;
    if (footerStrip) footerStrip.innerHTML = pillsHtml;

    document.querySelectorAll(".lang-pill[data-lang]").forEach((anchor) => {
      anchor.addEventListener("click", (e) => {
        if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
        e.preventDefault();
        switchLanguage(anchor.dataset.lang);
      });
    });
  }

  function applyStaticLocale(L10N, REV, ANT) {
    document.documentElement.lang = L10N.htmlLang || state.lang;
    document.title = (ANT && ANT.pageTitle) || L10N.pageTitle;
    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) metaDesc.setAttribute("content", (ANT && ANT.metaDescription) || L10N.metaDescription);

    // Nav (Antagonistic concise labels)
    setText("t-nav-brand", (ANT && ANT.navBrand) || L10N.nav.brand);
    setText("t-nav-map", (ANT && ANT.navLinks.map) || L10N.nav.map);
    setText("t-nav-resources", (ANT && ANT.navLinks.resources) || "Resources");
    setText("t-nav-countries", (ANT && ANT.navLinks.countries) || L10N.nav.countries);
    setText("t-nav-myths", (ANT && ANT.navLinks.myths) || (REV && REV.navMyths));
    setText("t-nav-lit", (ANT && ANT.navLinks.literature) || "Literature");
    setText("t-nav-archives", (ANT && ANT.navLinks.archives) || L10N.nav.archives);
    setText("t-nav-pdf", L10N.nav.pdfBtn);

    // Hero ("Operatív felderítés 1956?")
    const h = (ANT && ANT.hero) || L10N.hero;
    setText("t-hero-badge-left", h.badgeLeft);
    setText("t-hero-badge-right", h.badgeRight);
    setHtml("t-hero-title", `${h.titleLine1}<br />${h.titleLine2}`);
    setText("t-hero-sub1", h.sub1);
    setText("t-hero-sub2", h.sub2);
    setText("t-hero-sub3", h.sub3);
    setHtml("t-hero-lead", h.leadHtml);
    setText("t-hero-cta-map", h.ctaMap);
    setText("t-hero-cta-res", h.ctaResources || "Service vs. Service");
    setText("t-hero-cta-pdf", L10N.hero.ctaPdf);

    // Proof Section
    setText("t-proof-eyebrow", L10N.proof.eyebrow);
    setText("t-proof-meta", L10N.proof.meta);
    setText("proof-heading", L10N.proof.thesis);
    const ledgerEl = document.getElementById("proof-ledger");
    if (ledgerEl) {
      ledgerEl.innerHTML = L10N.proof.rows
        .map(
          (row) => `
          <article class="proof-row">
            <div class="proof-row__metric">
              <div class="proof-number">${row.num}</div>
              <span class="proof-unit">${row.unit}</span>
            </div>
            <div class="proof-row__detail">
              <p class="proof-copy pretty">${row.copyHtml}</p>
              <span class="proof-cite">${row.cite}</span>
            </div>
          </article>`
        )
        .join("");
    }

    // Map Section Chrome + Bloc Filter labels
    setText("t-map-eyebrow", L10N.mapSection.eyebrow.replace("18", "22"));
    setText("map-heading", L10N.mapSection.heading);
    setText("t-btn-reset", L10N.mapSection.btnReset);
    setText("t-btn-budapest", L10N.mapSection.btnBudapest);
    setText("t-cat-title", L10N.mapSection.catTitle);
    setText("t-country-filter-title", L10N.mapSection.countryTitle);
    setText("t-surface-title", L10N.mapSection.surfaceTitle);
    setText("t-surface-dark", L10N.mapSection.surfaceDark);
    setText("t-surface-paper", L10N.mapSection.surfacePaper);
    setText("t-routes-title", L10N.mapSection.routesTitle);
    setText("t-map-tip", L10N.mapSection.overlayTip);

    if (ANT && ANT.mapBlocs) {
      setText("t-bloc-filter-title", `${ANT.mapBlocs.title}:`);
      ["ALL", "WEST", "EAST", "NEUTRAL_REG", "CIVIL"].forEach((k) => {
        setText(`t-bloc-${k}`, ANT.mapBlocs[k]);
      });
    }

    if (countrySelectEl) {
      const prevVal = state.countryFilter;
      const mergedOpts = {
        ...L10N.mapSection.countryOptions,
        ALL: L10N.mapSection.countryOptions.ALL.replace("18", "22"),
        ...((ANT && ANT.extraCountryOption) || {})
      };
      countrySelectEl.innerHTML = Object.entries(mergedOpts)
        .map(([val, label]) => `<option value="${val}">${label}</option>`)
        .join("");
      countrySelectEl.value = prevVal;
    }

    const mergedRouteLegend = {
      ...L10N.mapSection.routeLegend,
      ...((ANT && ANT.extraRouteLegend) || {})
    };
    Object.entries(mergedRouteLegend).forEach(([id, label]) => {
      setText(`t-route-${id}`, label);
    });

    // Countries Section
    setText("t-countries-eyebrow", L10N.countriesSection.eyebrow);
    setText("t-countries-meta", L10N.countriesSection.meta);
    setText("countries-heading", L10N.countriesSection.thesis);

    // Analysis Section
    setText("t-analysis-eyebrow", L10N.analysis.eyebrow);
    setText("t-analysis-meta", L10N.analysis.meta);
    setText("analysis-heading", L10N.analysis.thesis);
    const chaptersEl = document.getElementById("doc-chapters");
    const chapterImgs = [
      { src: `${ASSET_BASE}assets/vienna-station.jpg`, rev: false },
      { src: `${ASSET_BASE}assets/border-corridor.jpg`, rev: true },
      { src: `${ASSET_BASE}assets/danube-nov4.jpg`, rev: false }
    ];
    if (chaptersEl) {
      chaptersEl.innerHTML = L10N.analysis.chapters
        .map((ch, idx) => {
          const meta = chapterImgs[idx] || chapterImgs[0];
          return `
          <article class="doc-chapter ${meta.rev ? "doc-chapter--reverse" : ""}">
            <div class="doc-chapter__media">
              <img src="${meta.src}" alt="${ch.title}" />
              <span class="doc-chapter__caption">${ch.caption}</span>
            </div>
            <div class="doc-chapter__body">
              <span class="mono-label" style="color: var(--color-marker);">${ch.tag}</span>
              <h3 class="doc-chapter__title">${ch.title}</h3>
              <p class="doc-chapter__text pretty">${ch.textHtml}</p>
              <blockquote class="doc-chapter__quote">${ch.quoteHtml}</blockquote>
            </div>
          </article>`;
        })
        .join("");
    }

    setText("t-decl-eyebrow", L10N.analysis.declarationEyebrow);
    setText("t-decl-quote", L10N.analysis.declarationQuote);
    setText("t-decl-sub", L10N.analysis.declarationSub);

    // Chronology
    setText("t-chron-eyebrow", L10N.chronologySection.eyebrow);
    setText("t-chron-meta", L10N.chronologySection.meta);
    setText("chronology-heading", L10N.chronologySection.thesis);
    document.querySelectorAll(".timeline-tab:not(.bib-tab)").forEach((btn) => {
      const f = btn.dataset.filter;
      if (L10N.chronologySection.tabs[f]) btn.textContent = L10N.chronologySection.tabs[f];
    });

    // Archives
    setText("t-arch-left-title", L10N.archives.leftTitle);
    setText("t-arch-left-link", L10N.archives.leftLink);
    setHtml("t-arch-left-body", L10N.archives.leftBodyHtml);
    setText("t-arch-right-title", L10N.archives.rightTitle);
    setText("t-arch-right-link", L10N.archives.rightLink);
    setText("t-arch-right-body", L10N.archives.rightBody);
    setText("t-card-nsa-name", L10N.archives.cards.nsaName);
    setText("t-card-nsa-meta", L10N.archives.cards.nsaMeta);
    setText("t-card-cia-name", L10N.archives.cards.ciaName);
    setText("t-card-cia-meta", L10N.archives.cards.ciaMeta);
    setText("t-card-wilson-name", L10N.archives.cards.wilsonName);
    setText("t-card-wilson-meta", L10N.archives.cards.wilsonMeta);
    setText("t-card-rfe-name", L10N.archives.cards.rfeName);
    setText("t-card-rfe-meta", L10N.archives.cards.rfeMeta);
    setText("t-card-uk-name", L10N.archives.cards.ukName);
    setText("t-card-uk-meta", L10N.archives.cards.ukMeta);
    setText("t-card-gh-name", L10N.archives.cards.ghName);
    setText("t-card-gh-meta", L10N.archives.cards.ghMeta);

    // Footer
    setText("t-footer-brand", (ANT && `${ANT.hero.titleLine1} ${ANT.hero.titleLine2}`) || L10N.footer.brand);
    setText("t-footer-desc", L10N.footer.desc);
    setText("t-footer-c1-head", L10N.footer.col1Head);
    setText("t-footer-c1-0", L10N.footer.col1Links[0]);
    setText("t-footer-c1-1", L10N.footer.col1Links[1]);
    setText("t-footer-res", (ANT && ANT.navLinks.resources) || "Resources");
    setText("t-footer-c1-2", L10N.footer.col1Links[2]);
    setText("t-footer-c2-head", L10N.footer.col2Head);
    setText("t-footer-c3-head", L10N.footer.col3Head);
    setText("t-footer-c3-body", L10N.footer.col3Body);
    setText("t-footer-bottom-left", L10N.footer.bottomLeft);
    setText("t-footer-bottom-right", L10N.footer.bottomRight);
  }

  // --------------------------------------------------------------------------
  // 2. MAP & 22-SITE ANTAGONISTIC LAYER ENGINE
  // --------------------------------------------------------------------------
  function getLocalizedLocation(baseLoc, L10N, ANT) {
    const tr =
      (L10N.locations && L10N.locations[baseLoc.id]) ||
      (ANT && ANT.extraLocations && ANT.extraLocations[baseLoc.id]) ||
      {};
    return { ...baseLoc, ...tr };
  }

  function renderPhaseBar() {
    const L10N = getLocale(state.lang);
    phaseBarEl.innerHTML = DATA.phases
      .map((p) => {
        const tp = (L10N.phases && L10N.phases[p.id]) || p;
        return `
        <button type="button" class="phase-btn ${state.phase === p.id ? "is-active" : ""}" data-phase="${p.id}" role="tab" aria-selected="${state.phase === p.id}">
          <span class="phase-btn__code">${tp.code}</span>
          <span class="phase-btn__dates">${tp.range}</span>
        </button>`;
      })
      .join("");

    phaseBarEl.querySelectorAll(".phase-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.phase = btn.dataset.phase;
        renderPhaseBar();
        syncMapAndControls();
      });
    });

    const baseCur = DATA.phases.find((p) => p.id === state.phase) || DATA.phases[0];
    const current = (L10N.phases && L10N.phases[baseCur.id]) || baseCur;
    phaseSummaryEl.innerHTML = `<strong>${current.title}:</strong> ${current.summary}`;
  }

  function renderCategoryFilters() {
    const L10N = getLocale(state.lang);
    catFiltersEl.innerHTML = Object.entries(DATA.categories)
      .map(([key, cfg]) => {
        const label = (L10N.categories && L10N.categories[key] && L10N.categories[key].label) || cfg.label;
        return `
        <label class="filter-check">
          <input type="checkbox" value="${key}" ${state.activeCategories.has(key) ? "checked" : ""} />
          <span class="legend-dot" style="background: ${cfg.color}; border-color: ${cfg.stroke};"></span>
          <span>${label}</span>
        </label>`;
      })
      .join("");

    catFiltersEl.querySelectorAll("input[type='checkbox']").forEach((input) => {
      input.addEventListener("change", () => {
        if (input.checked) state.activeCategories.add(input.value);
        else state.activeCategories.delete(input.value);
        syncMapAndControls();
      });
    });
  }

  function getFilteredLocations() {
    const L10N = getLocale(state.lang);
    const ANT = getAntagLocale(state.lang);
    return DATA.locations
      .filter((loc) => {
        const phaseMatch = state.phase === "all" || loc.phases.includes(state.phase);
        const blocMatch = state.blocFilter === "ALL" || loc.bloc === state.blocFilter;
        const catMatch = state.activeCategories.has(loc.category);
        const countryMatch = state.countryFilter === "ALL" || loc.country === state.countryFilter;
        return phaseMatch && blocMatch && catMatch && countryMatch;
      })
      .map((loc) => getLocalizedLocation(loc, L10N, ANT));
  }

  function formatCoords(coords) {
    const lat = `${Math.abs(coords[0]).toFixed(4)}° ${coords[0] >= 0 ? "N" : "S"}`;
    const lng = `${Math.abs(coords[1]).toFixed(4)}° ${coords[1] >= 0 ? "E" : "W"}`;
    return `${lat}, ${lng}`;
  }

  function renderDossierDrawer(loc) {
    const L10N = getLocale(state.lang);
    const dr = L10N.mapSection.drawer;

    if (!loc) {
      drawerEl.innerHTML = `
        <div class="drawer-header">
          <span class="drawer-coords">${dr.emptyCoords}</span>
          <h3 class="drawer-title">${dr.emptyTitle}</h3>
        </div>
        <p class="drawer-body">${dr.emptyBody}</p>`;
      return;
    }

    const cat = DATA.categories[loc.category];
    const catShort = (L10N.categories && L10N.categories[loc.category] && L10N.categories[loc.category].short) || cat.short;

    drawerEl.innerHTML = `
      <div class="drawer-header">
        <div style="display:flex; align-items:center; justify-content:space-between; gap:8px;">
          <span class="drawer-coords">${formatCoords(loc.coords)}</span>
          <span class="mono-label" style="color:${cat.color};">[${catShort}]</span>
        </div>
        <h3 class="drawer-title">${loc.name}</h3>
        <span class="drawer-city">${loc.city} · ${loc.countryName}</span>
      </div>
      <div class="drawer-kv-grid">
        <div class="drawer-kv">
          <span class="drawer-kv__label">${dr.serviceLabel}</span>
          <span class="drawer-kv__val">${loc.service}</span>
        </div>
        <div class="drawer-kv">
          <span class="drawer-kv__label">${dr.personnelLabel}</span>
          <span class="drawer-kv__val">${loc.undercoverCount}</span>
        </div>
        <div class="drawer-kv">
          <span class="drawer-kv__label">${dr.languageLabel}</span>
          <span class="drawer-kv__val">${loc.languageStatus}</span>
        </div>
        <div class="drawer-kv">
          <span class="drawer-kv__label">${dr.coverageLabel} (${loc.dateActive})</span>
          <span class="drawer-kv__val">${loc.coverageRating}</span>
        </div>
      </div>
      <blockquote class="drawer-quote">“${loc.quote}”</blockquote>
      <p class="drawer-body pretty">${loc.details}</p>
      <div class="drawer-cite">${dr.citationPrefix} ${loc.citation}</div>`;
  }

  function selectLocation(locId, fly = false) {
    const L10N = getLocale(state.lang);
    const ANT = getAntagLocale(state.lang);
    const base = DATA.locations.find((item) => item.id === locId);
    if (!base) return;
    const loc = getLocalizedLocation(base, L10N, ANT);
    state.selectedLocationId = locId;
    renderDossierDrawer(loc);
    updateMarkerStyles();
    updateLocationStripActive();

    if (fly) {
      const targetZoom = base.city.includes("Budapest") ? 13 : 8;
      map.flyTo(base.coords, Math.max(map.getZoom(), targetZoom), { duration: 0.75 });
    }
  }

  function updateMarkerStyles() {
    markerById.forEach((marker, id) => {
      const loc = DATA.locations.find((item) => item.id === id);
      const cat = DATA.categories[loc.category];
      const isSelected = id === state.selectedLocationId;
      marker.setStyle({
        radius: isSelected ? 10 : loc.category === "official_cover" ? 8 : 7,
        fillColor: cat.color,
        color: isSelected ? "#ffffff" : cat.stroke,
        weight: isSelected ? 3 : 1.5,
        fillOpacity: loc.category === "blind_spot" ? 0.55 : 0.92,
        dashArray: loc.category === "blind_spot" ? "3 3" : null
      });
      if (isSelected) marker.bringToFront();
    });
  }

  function updateLocationStripActive() {
    locationStripEl.querySelectorAll(".loc-chip").forEach((chip) => {
      chip.classList.toggle("is-selected", chip.dataset.id === state.selectedLocationId);
    });
  }

  function syncMapAndControls() {
    const L10N = getLocale(state.lang);
    const ANT = getAntagLocale(state.lang);
    const filtered = getFilteredLocations();
    visibleCountEl.textContent = L10N.mapSection.sitesActiveFmt
      .replace("{n}", filtered.length)
      .replace("{total}", DATA.locations.length);

    markerLayerGroup.clearLayers();
    markerById.clear();

    filtered.forEach((loc) => {
      const cat = DATA.categories[loc.category];
      const isSelected = loc.id === state.selectedLocationId;
      const marker = L.circleMarker(loc.coords, {
        radius: isSelected ? 10 : 7.5,
        fillColor: cat.color,
        color: isSelected ? "#ffffff" : cat.stroke,
        weight: isSelected ? 3 : 1.5,
        fillOpacity: loc.category === "blind_spot" ? 0.55 : 0.92,
        dashArray: loc.category === "blind_spot" ? "3 3" : null
      });

      marker.bindTooltip(`${loc.name} · ${loc.countryName}`, {
        direction: "top",
        offset: [0, -8],
        className: "tactical-tooltip"
      });
      marker.on("click", () => selectLocation(loc.id, false));
      marker.addTo(markerLayerGroup);
      markerById.set(loc.id, marker);
    });

    routeLayerGroup.clearLayers();
    DATA.routes.forEach((route) => {
      const phaseOk = state.phase === "all" || route.phases.includes(state.phase);
      const blocOk = state.blocFilter === "ALL" || route.bloc === state.blocFilter;
      if (phaseOk && blocOk) {
        const rName =
          (L10N.routes && L10N.routes[route.id]) ||
          (ANT && ANT.extraRoutes && ANT.extraRoutes[route.id]) ||
          route.id;
        const line = L.polyline(route.coords, {
          color: route.color,
          weight: 2,
          opacity: 0.76,
          dashArray: route.dashArray
        });
        line.bindTooltip(rName, { sticky: true, className: "tactical-tooltip" });
        line.addTo(routeLayerGroup);
      }
    });

    locationStripEl.innerHTML = filtered
      .map((loc) => {
        const cat = DATA.categories[loc.category];
        return `
          <button type="button" class="loc-chip ${loc.id === state.selectedLocationId ? "is-selected" : ""}" data-id="${loc.id}">
            <span class="legend-dot" style="background:${cat.color}; width:8px; height:8px;"></span>
            <span>${loc.name}</span>
          </button>`;
      })
      .join("");

    locationStripEl.querySelectorAll(".loc-chip").forEach((chip) => {
      chip.addEventListener("click", () => selectLocation(chip.dataset.id, true));
    });

    const activeStillVisible = filtered.find((l) => l.id === state.selectedLocationId);
    if (activeStillVisible) {
      renderDossierDrawer(activeStillVisible);
    } else if (filtered.length > 0) {
      state.selectedLocationId = filtered[0].id;
      renderDossierDrawer(filtered[0]);
      updateMarkerStyles();
      updateLocationStripActive();
    } else {
      renderDossierDrawer(null);
    }
  }

  // --------------------------------------------------------------------------
  // 3. SERVICE-ANTAGONISTIC RESOURCE DASHBOARD & HEAD-TO-HEAD COMPARATOR
  // --------------------------------------------------------------------------
  function renderResourcesDashboard() {
    const ANT = getAntagLocale(state.lang);
    if (!ANT || !ANT.resourcesSection) return;
    const rs = ANT.resourcesSection;

    setText("t-res-eyebrow", rs.eyebrow);
    setText("t-res-meta", rs.meta);
    setText("resources-heading", rs.heading);
    setText("t-res-intro", rs.intro);
    setText("t-res-visual-caption", rs.visualCaption);
    setText("t-comp-title", rs.comparatorTitle);
    setText("t-comp-label-a", rs.selectLeftLabel);
    setText("t-comp-label-b", rs.selectRightLabel);
    setText("t-res-matrix-title", rs.matrixTitle);

    // 4 Antagonistic Blocs Asymmetry Cards
    const blocsEl = document.getElementById("res-blocs-grid");
    const blocMods = ["west", "east", "neutral", "civil"];
    if (blocsEl) {
      blocsEl.innerHTML = rs.blocsSummary
        .map(
          (b, i) => `
          <article class="bloc-summary-card bloc-summary-card--${blocMods[i] || "west"}">
            <span class="bloc-summary-card__head">${b.bloc}</span>
            <div class="bloc-summary-card__stat">${b.stat}</div>
            <span class="bloc-summary-card__agencies">${b.agencies}</span>
            <p class="bloc-summary-card__verdict pretty">${b.verdict}</p>
          </article>`
        )
        .join("");
    }

    // Presets
    const presetsEl = document.getElementById("comp-presets");
    if (presetsEl) {
      presetsEl.innerHTML =
        `<span class="mono-label" style="color:var(--color-steel);">${rs.presetsLabel}</span>` +
        rs.presets
          .map(
            (pr) => `
            <button type="button" class="preset-btn ${state.compLeft === pr.left && state.compRight === pr.right ? "is-active" : ""}" data-left="${pr.left}" data-right="${pr.right}">
              ${pr.label}
            </button>`
          )
          .join("");

      presetsEl.querySelectorAll(".preset-btn").forEach((btn) => {
        btn.addEventListener("click", () => {
          state.compLeft = btn.dataset.left;
          state.compRight = btn.dataset.right;
          renderResourcesDashboard();
        });
      });
    }

    // Populate Left/Right Selectors
    const selA = document.getElementById("comp-select-a");
    const selB = document.getElementById("comp-select-b");
    const optsHtml = DATA.services
      .map((s) => {
        const p = rs.profiles[s.id];
        return `<option value="${s.id}">${p ? p.name : s.id.toUpperCase()}</option>`;
      })
      .join("");
    if (selA) {
      selA.innerHTML = optsHtml;
      selA.value = state.compLeft;
    }
    if (selB) {
      selB.innerHTML = optsHtml;
      selB.value = state.compRight;
    }

    // Mirror 6-Dimension Bar Chart
    const svcA = DATA.services.find((s) => s.id === state.compLeft) || DATA.services[0];
    const svcB = DATA.services.find((s) => s.id === state.compRight) || DATA.services[1];
    const profA = rs.profiles[svcA.id];
    const profB = rs.profiles[svcB.id];

    const barsEl = document.getElementById("comp-mirror-bars");
    if (barsEl) {
      const dims = ["humint", "lang", "sigint", "mobility", "border", "mandate"];
      barsEl.innerHTML = dims
        .map((d) => {
          const vA = svcA.scores[d];
          const vB = svcB.scores[d];
          return `
            <div class="mirror-row">
              <div class="mirror-track-left">
                <span class="mirror-val" style="color:var(--color-marker);">${vA}</span>
                <div class="mirror-bar-shell"><span class="mirror-fill-a" style="width:${vA}%;"></span></div>
              </div>
              <div class="mirror-metric-name">${rs.metricLabels[d]}</div>
              <div class="mirror-track-right">
                <div class="mirror-bar-shell"><span class="mirror-fill-b" style="width:${vB}%;"></span></div>
                <span class="mirror-val" style="color:#e97585;">${vB}</span>
              </div>
            </div>`;
        })
        .join("");
    }

    // Detailed Profile Cards A vs B
    const cardsEl = document.getElementById("comp-cards");
    if (cardsEl && profA && profB) {
      const renderSide = (svc, prof, mod) => `
        <article class="comp-card comp-card--${mod}">
          <div style="display:flex; justify-content:space-between; align-items:center; gap:10px;">
            <h4 class="comp-card__title">${prof.name}</h4>
            <span class="bloc-chip bloc-chip--${svc.bloc}">${rs.blocTags[svc.bloc]}</span>
          </div>
          <div class="comp-dl-item"><span class="comp-dl-label">${rs.detailLabels.personnel}</span><p class="comp-dl-val">${prof.personnel}</p></div>
          <div class="comp-dl-item"><span class="comp-dl-label">${rs.detailLabels.tech}</span><p class="comp-dl-val">${prof.tech}</p></div>
          <div class="comp-dl-item"><span class="comp-dl-label">${rs.detailLabels.mandate}</span><p class="comp-dl-val">${prof.mandate}</p></div>
          <div class="comp-dl-item"><span class="comp-dl-label">${rs.detailLabels.blindspot}</span><p class="comp-dl-val">${prof.blindspot}</p></div>
          <div class="comp-dl-item"><span class="comp-dl-label">${rs.detailLabels.clash}</span><p class="comp-dl-val">${prof.clash}</p></div>
          <div class="comp-dl-item"><span class="comp-dl-label">${rs.detailLabels.source}</span><p class="comp-dl-val" style="font-family:var(--font-mono); font-size:11.5px; color:#e07b89;">${prof.source}</p></div>
        </article>`;

      cardsEl.innerHTML = renderSide(svcA, profA, "a") + renderSide(svcB, profB, "b");
    }

    // Full 10-Service Heatmap Table
    const tableEl = document.getElementById("res-matrix-table");
    if (tableEl) {
      const barColor = (bloc) =>
        bloc === "EAST" ? "#b8293d" : bloc === "WEST" ? "#ffc83c" : bloc === "CIVIL" ? "#8ea077" : "#d8d8d4";
      const cell = (v, bloc) =>
        `<td class="heat-cell">${v}<div class="heat-bar"><span style="width:${v}%; background:${barColor(bloc)};"></span></div></td>`;

      tableEl.innerHTML = `
        <thead>
          <tr>${rs.matrixCols.map((c) => `<th>${c}</th>`).join("")}</tr>
        </thead>
        <tbody>
          ${DATA.services
            .map((s) => {
              const p = rs.profiles[s.id];
              return `
                <tr>
                  <td><strong>${p ? p.short : s.id}</strong></td>
                  <td><span class="bloc-chip bloc-chip--${s.bloc}">${rs.blocTags[s.bloc]}</span></td>
                  ${cell(s.scores.humint, s.bloc)}
                  ${cell(s.scores.lang, s.bloc)}
                  ${cell(s.scores.sigint, s.bloc)}
                  ${cell(s.scores.mobility, s.bloc)}
                  ${cell(s.scores.border, s.bloc)}
                  ${cell(s.scores.mandate, s.bloc)}
                </tr>`;
            })
            .join("")}
        </tbody>`;
    }
  }

  // --------------------------------------------------------------------------
  // 4. COUNTRY MATRIX, CHRONOLOGY, MYTHS, PRESS & LITERATURE
  // --------------------------------------------------------------------------
  function renderCountryMatrix() {
    const L10N = getLocale(state.lang);
    const cs = L10N.countriesSection;
    const matrixEl = document.getElementById("country-matrix");
    const headHtml = `<div class="country-row country-row--head" aria-hidden="true">${cs.headers.map((h) => `<div>${h}</div>`).join("")}</div>`;

    const rowsHtml = DATA.countries
      .map((base) => {
        const tr = (cs.items && cs.items[base.id]) || base;
        const isSoviet = base.id === "ussr";
        const statusText = isSoviet
          ? cs.reachStatus.soviet
          : base.coveragePct < 25
            ? cs.reachStatus.low
            : cs.reachStatus.selective;
        return `
          <article class="country-row">
            <div class="country-identity">
              <span class="agency-emblem">${AGENCY_SVGS[base.logoKey] || AGENCY_SVGS.cia}</span>
              <div>
                <h3 class="country-name">${tr.country}</h3>
                <div class="country-agencies">${tr.agencies}</div>
              </div>
            </div>
            <div>
              <span class="stat-pill ${isSoviet ? "stat-pill--alert" : ""}">${tr.undercoverInCountry}</span>
              <p class="cell-text" style="font-size:12.5px; opacity:0.8;">${cs.langPrefix} ${tr.language}</p>
            </div>
            <div class="cell-text">${tr.externalBorder}</div>
            <div class="cell-text pretty">
              <strong>${cs.coveragePrefix}</strong> ${tr.coverage}<br />
              <span style="display:inline-block; margin-top:6px;">${tr.verdict}</span>
              <span class="cell-cite">${tr.citation}</span>
            </div>
            <div class="coverage-meter">
              <div class="coverage-pct">${base.coveragePct}${cs.reachSuffix}</div>
              <div class="coverage-bar-track" role="progressbar" aria-valuenow="${base.coveragePct}" aria-valuemin="0" aria-valuemax="100">
                <div class="coverage-bar-fill ${isSoviet ? "coverage-bar-fill--soviet" : ""}" style="width: ${base.coveragePct}%;"></div>
              </div>
              <span class="mono-label" style="font-size:10.5px; opacity:0.72;">${statusText}</span>
            </div>
          </article>`;
      })
      .join("");

    matrixEl.innerHTML = headHtml + rowsHtml;
  }

  function renderTimeline() {
    const L10N = getLocale(state.lang);
    const localizedEntries = DATA.chronology.map((base, idx) => {
      const tr = (L10N.chronologySection.entries && L10N.chronologySection.entries[idx]) || base;
      return { ...base, ...tr };
    });

    const items =
      state.timelineFilter === "all"
        ? localizedEntries
        : localizedEntries.filter((item) => item.type === state.timelineFilter);

    timelineListEl.innerHTML = items
      .map(
        (item) => `
        <article class="timeline-row">
          <div class="timeline-date">${item.date}</div>
          <div><span class="timeline-tag">${item.tag}</span></div>
          <div>
            <h3 class="timeline-title">${item.title}</h3>
            <p class="timeline-body pretty">${item.body}</p>
          </div>
          <div class="timeline-ref">${item.ref}</div>
        </article>`
      )
      .join("");
  }

  function renderMythsAndLiterature() {
    const REV = getReviewLocale(state.lang);
    if (!REV) return;

    setText("t-footer-myths", REV.footerMyths);
    setText("t-footer-lit", REV.footerLit);

    // Myths
    const ms = REV.mythsSection;
    setText("t-myths-eyebrow", ms.eyebrow);
    setText("t-myths-meta", ms.meta);
    setText("myths-heading", ms.heading);
    setText("t-myths-intro", ms.intro);
    document.querySelectorAll(".myth-tab").forEach((btn) => {
      const k = btn.dataset.mythFilter;
      if (ms.tabs[k]) btn.textContent = ms.tabs[k];
    });

    const mythGridEl = document.getElementById("myth-grid");
    if (mythGridEl) {
      const items =
        state.mythFilter === "all"
          ? ms.items
          : ms.items.filter((m) => m.category === state.mythFilter);

      mythGridEl.innerHTML = items
        .map((m) => {
          const num = String(ms.items.indexOf(m) + 1).padStart(2, "0");
          const badgeClass =
            m.verdictType === "nuanced" ? "verdict-badge--nuanced" : "verdict-badge--debunked";
          return `
            <article class="myth-card">
              <div class="myth-card__top">
                <span class="myth-index">[MYTH ${num} / 08]</span>
                <span class="verdict-badge ${badgeClass}">${m.verdict}</span>
              </div>
              <div class="myth-claim-box">
                <span class="myth-micro-label">${ms.labels.claim}</span>
                <h3 class="myth-claim">“${m.claim}”</h3>
                <p class="myth-origin"><strong>${ms.labels.origin}:</strong> ${m.origin}</p>
              </div>
              <div class="myth-reality-box">
                <span class="myth-micro-label" style="color: var(--color-marker);">${ms.labels.reality}</span>
                <p class="myth-reality pretty">${m.reality}</p>
              </div>
              <div class="myth-evidence">${ms.labels.evidence}: ${m.evidence}</div>
            </article>`;
        })
        .join("");
    }

    // Press & Eyewitness Audit
    const ps = REV.pressSection;
    if (ps) {
      setText("t-press-eyebrow", ps.eyebrow);
      setText("t-press-meta", ps.meta);
      setText("press-heading", ps.heading);
      setText("t-press-badge", ps.verdictBadge);
      setText("t-press-copy", ps.verdictCopy);
      setText("t-press-quote", ps.ciaQuote);

      const pillarsEl = document.getElementById("press-pillars-grid");
      if (pillarsEl) {
        pillarsEl.innerHTML = ps.pillars
          .map(
            (p) => `
            <article class="press-pillar-card">
              <span class="press-pillar-rank">${p.rank}</span>
              <h3 class="press-pillar-title">${p.title}</h3>
              <p class="press-pillar-text pretty">${p.strength}</p>
              <div class="bib-crit-box">
                <span class="bib-crit-label">${REV.litSection.bibLabels.criticism}</span>
                <p class="bib-crit-text pretty">${p.criticism}</p>
              </div>
            </article>`
          )
          .join("");
      }
    }

    // Literature Review & Source Criticism
    const ls = REV.litSection;
    setText("t-lit-eyebrow", ls.eyebrow);
    setText("t-lit-meta", ls.meta);
    setText("lit-heading", ls.heading);
    setText("t-lit-intro", ls.intro);
    setText("t-lit-waves-title", ls.wavesTitle);
    setText("t-lit-crit-title", ls.critTitle);
    setText("t-lit-bib-title", ls.bibTitle);

    const searchInput = document.getElementById("bib-search");
    if (searchInput && ls.searchPlaceholder) searchInput.placeholder = ls.searchPlaceholder;

    const wavesEl = document.getElementById("waves-grid");
    if (wavesEl) {
      wavesEl.innerHTML = ls.waves
        .map(
          (w) => `
          <article class="wave-card">
            <span class="wave-period">${w.period}</span>
            <h4 class="wave-title">${w.title}</h4>
            <p class="wave-summary pretty">${w.summary}</p>
          </article>`
        )
        .join("");
    }

    const critEl = document.getElementById("crit-grid");
    if (critEl && ls.critPillars) {
      critEl.innerHTML = ls.critPillars
        .map(
          (p) => `
          <article class="crit-card">
            <span class="crit-card__code">${p.code}</span>
            <h4 class="crit-card__title">${p.title}</h4>
            <p class="crit-card__body pretty">${p.body}</p>
          </article>`
        )
        .join("");
    }

    document.querySelectorAll(".bib-tab").forEach((btn) => {
      const k = btn.dataset.bibFilter;
      if (ls.bibTabs[k]) btn.textContent = ls.bibTabs[k];
    });

    const bibEl = document.getElementById("bib-list");
    if (bibEl) {
      const q = (state.bibQuery || "").trim().toLowerCase();
      const works = ls.works.filter((w) => {
        const trackOk = state.bibFilter === "all" || w.track === state.bibFilter;
        if (!trackOk) return false;
        if (!q) return true;
        const blob = `${w.year} ${w.author} ${w.title} ${w.publisher} ${w.archivalBasis || ""} ${w.contribution} ${w.criticism || ""}`.toLowerCase();
        return blob.includes(q);
      });

      const countEl = document.getElementById("bib-count");
      if (countEl && ls.bibLabels.showingFmt) {
        countEl.textContent = ls.bibLabels.showingFmt
          .replace("{n}", works.length)
          .replace("{total}", ls.works.length);
      }

      bibEl.innerHTML = works
        .map((w) => {
          const typeLabel = (ls.typeLabels && ls.typeLabels[w.type]) || w.type || "";
          const gradeLabel = (ls.gradeLabels && ls.gradeLabels[w.grade]) || "";
          return `
          <article class="bib-row">
            <div class="bib-year-col">
              <div class="bib-year">${w.year}</div>
              ${typeLabel ? `<span class="bib-type-tag">${typeLabel}</span>` : ""}
              ${gradeLabel ? `<span class="bib-grade bib-grade--${w.grade}">${gradeLabel}</span>` : ""}
            </div>
            <div>
              <div class="bib-author">${w.author}</div>
              <span class="bib-pub">${w.publisher}</span>
              ${w.archivalBasis ? `<p class="bib-basis"><strong>${ls.bibLabels.archivalBasis}:</strong> ${w.archivalBasis}</p>` : ""}
            </div>
            <div>
              <h4 class="bib-title">${w.title}</h4>
              <p class="bib-contrib pretty"><strong>${ls.bibLabels.contribution}:</strong> ${w.contribution}</p>
              ${
                w.criticism
                  ? `<div class="bib-crit-box">
                      <span class="bib-crit-label">${ls.bibLabels.criticism}</span>
                      <p class="bib-crit-text pretty">${w.criticism}</p>
                    </div>`
                  : ""
              }
            </div>
            <div class="bib-link-cell">
              <a href="${w.url}" target="_blank" rel="noopener noreferrer" class="arrow-link">
                <span>${ls.bibLabels.viewSource}</span>
                <span aria-hidden="true">↗</span>
              </a>
            </div>
          </article>`;
        })
        .join("");
    }
  }

  // --------------------------------------------------------------------------
  // 5. LANGUAGE SWITCHER ORCHESTRATOR & EVENTS
  // --------------------------------------------------------------------------
  async function switchLanguage(nextCode) {
    if (!VALID_CODES.has(nextCode)) return;
    const { L10N, REV, ANT } = await loadLocaleBundle(nextCode);
    state.lang = nextCode;

    try {
      const url = new URL(window.location.href);
      if (ASSET_BASE === "../") {
        const resolved = new URL(langHref(nextCode), window.location.href);
        window.history.replaceState({}, "", resolved.pathname + url.hash);
      } else {
        if (nextCode === "hu") url.searchParams.delete("lang");
        else url.searchParams.set("lang", nextCode);
        window.history.replaceState({}, "", url.pathname + url.search + url.hash);
      }
    } catch (_) {
      // ignore on file://
    }

    renderLanguageControls();
    applyStaticLocale(L10N, REV, ANT);
    renderPhaseBar();
    renderCategoryFilters();
    syncMapAndControls();
    renderResourcesDashboard();
    renderCountryMatrix();
    renderTimeline();
    renderMythsAndLiterature();
  }

  if (langSelectEl) {
    langSelectEl.addEventListener("change", () => switchLanguage(langSelectEl.value));
  }

  document.querySelectorAll(".bloc-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      state.blocFilter = btn.dataset.bloc;
      document.querySelectorAll(".bloc-btn").forEach((b) => b.classList.toggle("is-active", b === btn));
      syncMapAndControls();
    });
  });

  countrySelectEl.addEventListener("change", () => {
    state.countryFilter = countrySelectEl.value;
    syncMapAndControls();
  });

  document.querySelectorAll(".basemap-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      const next = btn.dataset.basemap;
      if (next === state.basemap) return;
      map.removeLayer(tileLayers[state.basemap]);
      tileLayers[next].addTo(map);
      state.basemap = next;
      document.querySelectorAll(".basemap-btn").forEach((b) => {
        b.classList.toggle("is-active", b.dataset.basemap === next);
      });
    });
  });

  document.getElementById("btn-fit-all").addEventListener("click", () => {
    map.flyTo([47.35, 19.35], 6, { duration: 0.7 });
  });

  document.getElementById("btn-focus-budapest").addEventListener("click", () => {
    map.flyTo([47.506, 19.064], 13, { duration: 0.8 });
    selectLocation("us-legation-budapest", false);
  });

  const selAEl = document.getElementById("comp-select-a");
  const selBEl = document.getElementById("comp-select-b");
  if (selAEl) {
    selAEl.addEventListener("change", () => {
      state.compLeft = selAEl.value;
      renderResourcesDashboard();
    });
  }
  if (selBEl) {
    selBEl.addEventListener("change", () => {
      state.compRight = selBEl.value;
      renderResourcesDashboard();
    });
  }

  document.querySelectorAll(".timeline-tab:not(.bib-tab)").forEach((tab) => {
    tab.addEventListener("click", () => {
      state.timelineFilter = tab.dataset.filter;
      document.querySelectorAll(".timeline-tab:not(.bib-tab)").forEach((t) => t.classList.toggle("is-active", t === tab));
      renderTimeline();
    });
  });

  document.querySelectorAll(".myth-tab").forEach((tab) => {
    tab.addEventListener("click", () => {
      state.mythFilter = tab.dataset.mythFilter;
      document.querySelectorAll(".myth-tab").forEach((t) => t.classList.toggle("is-active", t === tab));
      renderMythsAndLiterature();
    });
  });

  document.querySelectorAll(".bib-tab").forEach((tab) => {
    tab.addEventListener("click", () => {
      state.bibFilter = tab.dataset.bibFilter;
      document.querySelectorAll(".bib-tab").forEach((t) => t.classList.toggle("is-active", t === tab));
      renderMythsAndLiterature();
    });
  });

  const bibSearchEl = document.getElementById("bib-search");
  if (bibSearchEl) {
    bibSearchEl.addEventListener("input", () => {
      state.bibQuery = bibSearchEl.value;
      renderMythsAndLiterature();
    });
  }

  // Boot
  switchLanguage(state.lang);
})();
