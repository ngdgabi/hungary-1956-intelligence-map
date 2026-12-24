// ============================================================================
// INTERACTIVE MAP, COUNTRY MATRIX & CHRONOLOGY ENGINE
// ============================================================================

(function () {
  const DATA = window.DOSSIER_DATA;
  if (!DATA) return;

  // Institutional monochrome SVG emblems (consistent 20x20 crisp geometry)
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

  // Application state
  const state = {
    phase: "all",
    activeCategories: new Set(Object.keys(DATA.categories)),
    countryFilter: "ALL",
    selectedLocationId: "us-legation-budapest",
    basemap: "dark",
    timelineFilter: "all"
  };

  // --------------------------------------------------------------------------
  // 1. INITIALIZE LEAFLET MAP
  // --------------------------------------------------------------------------
  const map = L.map("tactical-map", {
    center: [47.62, 18.25],
    zoom: 7,
    minZoom: 5,
    maxZoom: 16,
    zoomControl: true
  });

  const tileLayers = {
    dark: L.layerGroup([
      L.tileLayer(
        "https://server.arcgisonline.com/ArcGIS/rest/services/Canvas/World_Dark_Gray_Base/MapServer/tile/{z}/{y}/{x}",
        {
          attribution: "Tiles &copy; Esri &mdash; Esri, DeLorme, NAVTEQ",
          maxZoom: 16
        }
      ),
      L.tileLayer(
        "https://server.arcgisonline.com/ArcGIS/rest/services/Canvas/World_Dark_Gray_Reference/MapServer/tile/{z}/{y}/{x}",
        {
          attribution: "",
          maxZoom: 16,
          opacity: 0.85
        }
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

  // --------------------------------------------------------------------------
  // 2. RENDER PHASE BAR & CATEGORY FILTERS
  // --------------------------------------------------------------------------
  const phaseBarEl = document.querySelector(".phase-bar");
  const phaseSummaryEl = document.getElementById("phase-summary-text");
  const visibleCountEl = document.getElementById("visible-count");
  const catFiltersEl = document.getElementById("category-filters");
  const countrySelectEl = document.getElementById("country-filter");
  const drawerEl = document.getElementById("dossier-drawer");
  const locationStripEl = document.getElementById("location-strip");

  function renderPhaseBar() {
    phaseBarEl.innerHTML = DATA.phases
      .map(
        (p) => `
        <button
          type="button"
          class="phase-btn ${state.phase === p.id ? "is-active" : ""}"
          data-phase="${p.id}"
          role="tab"
          aria-selected="${state.phase === p.id}"
        >
          <span class="phase-btn__code">${p.code}</span>
          <span class="phase-btn__dates">${p.range}</span>
        </button>`
      )
      .join("");

    phaseBarEl.querySelectorAll(".phase-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.phase = btn.dataset.phase;
        renderPhaseBar();
        syncMapAndControls();
      });
    });

    const current = DATA.phases.find((p) => p.id === state.phase) || DATA.phases[0];
    phaseSummaryEl.innerHTML = `<strong>${current.title}:</strong> ${current.summary}`;
  }

  function renderCategoryFilters() {
    catFiltersEl.innerHTML = Object.entries(DATA.categories)
      .map(
        ([key, cfg]) => `
        <label class="filter-check">
          <input type="checkbox" value="${key}" ${state.activeCategories.has(key) ? "checked" : ""} />
          <span class="legend-dot" style="background: ${cfg.color}; border-color: ${cfg.stroke};"></span>
          <span>${cfg.label}</span>
        </label>`
      )
      .join("");

    catFiltersEl.querySelectorAll("input[type='checkbox']").forEach((input) => {
      input.addEventListener("change", () => {
        if (input.checked) {
          state.activeCategories.add(input.value);
        } else {
          state.activeCategories.delete(input.value);
        }
        syncMapAndControls();
      });
    });
  }

  // --------------------------------------------------------------------------
  // 3. FILTERING & MAP RENDERING
  // --------------------------------------------------------------------------
  function getFilteredLocations() {
    return DATA.locations.filter((loc) => {
      const phaseMatch = state.phase === "all" || loc.phases.includes(state.phase);
      const catMatch = state.activeCategories.has(loc.category);
      const countryMatch = state.countryFilter === "ALL" || loc.country === state.countryFilter;
      return phaseMatch && catMatch && countryMatch;
    });
  }

  function formatCoords(coords) {
    const lat = `${Math.abs(coords[0]).toFixed(4)}° ${coords[0] >= 0 ? "N" : "S"}`;
    const lng = `${Math.abs(coords[1]).toFixed(4)}° ${coords[1] >= 0 ? "E" : "W"}`;
    return `${lat}, ${lng}`;
  }

  function renderDossierDrawer(loc) {
    if (!loc) {
      drawerEl.innerHTML = `
        <div class="drawer-header">
          <span class="drawer-coords">NO MATCHING LOCATIONS</span>
          <h3 class="drawer-title">Adjust Filters</h3>
        </div>
        <p class="drawer-body">Re-enable one or more operational categories or switch the time phase to inspect confirmed 1956 locations.</p>
      `;
      return;
    }

    const cat = DATA.categories[loc.category];
    drawerEl.innerHTML = `
      <div class="drawer-header">
        <div style="display:flex; align-items:center; justify-content:space-between; gap:8px;">
          <span class="drawer-coords">${formatCoords(loc.coords)}</span>
          <span class="mono-label" style="color:${cat.color};">[${cat.short}]</span>
        </div>
        <h3 class="drawer-title">${loc.name}</h3>
        <span class="drawer-city">${loc.city} · ${loc.countryName}</span>
      </div>

      <div class="drawer-kv-grid">
        <div class="drawer-kv">
          <span class="drawer-kv__label">Service / Actor</span>
          <span class="drawer-kv__val">${loc.service}</span>
        </div>
        <div class="drawer-kv">
          <span class="drawer-kv__label">Confirmed Personnel</span>
          <span class="drawer-kv__val">${loc.undercoverCount}</span>
        </div>
        <div class="drawer-kv">
          <span class="drawer-kv__label">Hungarian Language Capability</span>
          <span class="drawer-kv__val">${loc.languageStatus}</span>
        </div>
        <div class="drawer-kv">
          <span class="drawer-kv__label">Coverage Assessment (${loc.dateActive})</span>
          <span class="drawer-kv__val">${loc.coverageRating}</span>
        </div>
      </div>

      <blockquote class="drawer-quote">“${loc.quote}”</blockquote>

      <p class="drawer-body pretty">${loc.details}</p>

      <div class="drawer-cite">
        PRIMARY CITATION: ${loc.citation}
      </div>
    `;
  }

  function selectLocation(locId, fly = false) {
    const loc = DATA.locations.find((item) => item.id === locId);
    if (!loc) return;
    state.selectedLocationId = locId;
    renderDossierDrawer(loc);
    updateMarkerStyles();
    updateLocationStripActive();

    if (fly) {
      const targetZoom = loc.city.includes("Budapest") ? 13 : 9;
      map.flyTo(loc.coords, Math.max(map.getZoom(), targetZoom), {
        duration: 0.75
      });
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
      if (isSelected) {
        marker.bringToFront();
      }
    });
  }

  function updateLocationStripActive() {
    locationStripEl.querySelectorAll(".loc-chip").forEach((chip) => {
      chip.classList.toggle("is-selected", chip.dataset.id === state.selectedLocationId);
    });
  }

  function syncMapAndControls() {
    const filtered = getFilteredLocations();
    visibleCountEl.textContent = `${filtered.length} / ${DATA.locations.length} SITES ACTIVE`;

    // Rebuild markers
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

    // Rebuild operational polylines
    routeLayerGroup.clearLayers();
    DATA.routes.forEach((route) => {
      if (state.phase === "all" || route.phases.includes(state.phase)) {
        const line = L.polyline(route.coords, {
          color: route.color,
          weight: 2,
          opacity: 0.72,
          dashArray: route.dashArray
        });
        line.bindTooltip(route.name, {
          sticky: true,
          className: "tactical-tooltip"
        });
        line.addTo(routeLayerGroup);
      }
    });

    // Render quick-jump strip
    locationStripEl.innerHTML = filtered
      .map((loc) => {
        const cat = DATA.categories[loc.category];
        return `
          <button type="button" class="loc-chip ${loc.id === state.selectedLocationId ? "is-selected" : ""}" data-id="${loc.id}">
            <span class="legend-dot" style="background:${cat.color}; width:8px; height:8px;"></span>
            <span>${loc.name}</span>
          </button>
        `;
      })
      .join("");

    locationStripEl.querySelectorAll(".loc-chip").forEach((chip) => {
      chip.addEventListener("click", () => selectLocation(chip.dataset.id, true));
    });

    // Ensure drawer shows a valid active location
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

  // Controls event listeners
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
    map.flyTo([47.62, 18.25], 7, { duration: 0.7 });
  });

  document.getElementById("btn-focus-budapest").addEventListener("click", () => {
    map.flyTo([47.506, 19.064], 13, { duration: 0.8 });
    selectLocation("us-legation-budapest", false);
  });

  // --------------------------------------------------------------------------
  // 4. RENDER COUNTRY-BY-COUNTRY MATRIX
  // --------------------------------------------------------------------------
  function renderCountryMatrix() {
    const matrixEl = document.getElementById("country-matrix");
    const rowsHtml = DATA.countries
      .map((c) => {
        const isSoviet = c.id === "ussr";
        return `
          <article class="country-row">
            <div class="country-identity">
              <span class="agency-emblem">${AGENCY_SVGS[c.logoKey] || AGENCY_SVGS.cia}</span>
              <div>
                <h3 class="country-name">${c.country}</h3>
                <div class="country-agencies">${c.agencies}</div>
              </div>
            </div>

            <div>
              <span class="stat-pill ${isSoviet ? "stat-pill--alert" : ""}">${c.undercoverInCountry}</span>
              <p class="cell-text" style="font-size:12.5px; opacity:0.8;">Language: ${c.language}</p>
            </div>

            <div class="cell-text">${c.externalBorder}</div>

            <div class="cell-text pretty">
              <strong>Coverage:</strong> ${c.coverage}<br />
              <span style="display:inline-block; margin-top:6px;">${c.verdict}</span>
              <span class="cell-cite">${c.citation}</span>
            </div>

            <div class="coverage-meter">
              <div class="coverage-pct">${c.coveragePct}% RELATIVE REACH</div>
              <div class="coverage-bar-track" role="progressbar" aria-valuenow="${c.coveragePct}" aria-valuemin="0" aria-valuemax="100">
                <div class="coverage-bar-fill ${isSoviet ? "coverage-bar-fill--soviet" : ""}" style="width: ${c.coveragePct}%;"></div>
              </div>
              <span class="mono-label" style="font-size:10.5px; opacity:0.72;">
                ${isSoviet ? "FULL OCCUPATION SATURATION" : c.coveragePct < 25 ? "FRAGMENTARY / BLIND" : "SELECTIVE ACCESS"}
              </span>
            </div>
          </article>
        `;
      })
      .join("");

    matrixEl.insertAdjacentHTML("beforeend", rowsHtml);
  }

  // --------------------------------------------------------------------------
  // 5. RENDER DAY-BY-DAY CHRONOLOGY
  // --------------------------------------------------------------------------
  const timelineListEl = document.getElementById("timeline-list");

  function renderTimeline() {
    const items =
      state.timelineFilter === "all"
        ? DATA.chronology
        : DATA.chronology.filter((item) => item.type === state.timelineFilter);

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
        </article>
      `
      )
      .join("");
  }

  document.querySelectorAll(".timeline-tab").forEach((tab) => {
    tab.addEventListener("click", () => {
      state.timelineFilter = tab.dataset.filter;
      document.querySelectorAll(".timeline-tab").forEach((t) => {
        t.classList.toggle("is-active", t === tab);
      });
      renderTimeline();
    });
  });

  // Boot everything
  renderPhaseBar();
  renderCategoryFilters();
  syncMapAndControls();
  renderCountryMatrix();
  renderTimeline();
})();
