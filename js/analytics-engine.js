// ============================================================================
// OPERATÍV FELDERÍTÉS 1956? — v3.1 ANALYTICS, TEMPORAL MODEL (4 PHASES),
// HUNGARIAN SERVICES COOPERATION MATRIX, EBI, PARAMETRIC SIMULATOR & FAQ
// ============================================================================

(function () {
  const M = window.INTEL1956_METRICS;
  if (!M) return;

  const SERVICE_SVGS = {
    cia: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><circle cx="12" cy="12" r="9"/><polygon points="12,4 14,10 20,12 14,14 12,20 10,14 4,12 10,10" fill="currentColor" stroke="none"/></svg>`,
    uk: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M12 3l7 3v6c0 4.5-3 7.8-7 9-4-1.2-7-4.5-7-9V6l7-3z"/><path d="M12 8v8M9 11h6"/></svg>`,
    bnd: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M4 7l8-3 8 3-2 7-6 6-6-6-2-7z"/><path d="M12 4v16"/></svg>`,
    fr: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><rect x="4" y="5" width="16" height="14" rx="1"/><path d="M9.3 5v14M14.7 5v14"/></svg>`,
    ussr: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M12 3l7 3.2v5.8c0 4.5-3 7.8-7 9-4-1.2-7-4.5-7-9V6.2L12 3z"/><circle cx="12" cy="11.5" r="2.8"/></svg>`,
    avh: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><polygon points="12,3 20,7 20,17 12,21 4,17 4,7"/><path d="M8 12h8M12 8v8"/></svg>`,
    mnvk2: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M12 3l8 4v5c0 4.8-3.4 8-8 9.2C7.4 20 4 16.8 4 12V7l8-4z"/><path d="M8 14l4-6 4 6H8z"/></svg>`,
    rev: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><rect x="3" y="5" width="18" height="14" rx="1"/><circle cx="12" cy="12" r="3"/></svg>`,
    stb: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><rect x="4" y="4" width="16" height="16" rx="1"/><path d="M4 12h16M12 4v16"/></svg>`,
    sec: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M12 3l8 4v6c0 4.4-3.2 7.5-8 8.8-4.8-1.3-8-4.4-8-8.8V7l8-4z"/><path d="M8 11l4 4 4-4"/></svg>`,
    yu: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><polygon points="12,3 14.8,9.2 21.5,9.8 16.4,14.2 18,20.8 12,17.3 6,20.8 7.6,14.2 2.5,9.8 9.2,9.2"/></svg>`,
    neutral: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="4" y="4" width="16" height="16" rx="1"/><path d="M12 8v8M8 12h8"/></svg>`,
    press: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><rect x="3" y="5" width="18" height="14" rx="1"/><path d="M7 9h6M7 13h10M7 16h7"/></svg>`,
    rail: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M6 19l3-14h6l3 14M8.5 10h7M7.5 14.5h9M4 19h16"/></svg>`
  };

  const simState = {
    phaseId: "all", // 'all' | 'p1' | 'p2' | 'p3' | 'p4'
    presetId: "balanced",
    weights: { ...M.weightPresets[0].weights },
    disputed: {
      rfeAttribution: 45,
      mi6T54Bonus: 12,
      avhPeriodSplit: 40,
      preNetworkMultiplier: 1.25,
      eastBlocPppFactor: 1.0,
      civilMandateNeutral: 0
    },
    standingBlocFilter: "ALL",
    coopPhase: "p1",
    faqCat: "all",
    faqQuery: "",
    sepCompLeft: "avh",
    sepCompRight: "kgb",
    costViewMode: "1956"
  };

  function clamp(v, lo, hi) {
    return Math.max(lo, Math.min(hi, v));
  }

  function fmtNum(n) {
    return Math.round(n).toLocaleString("hu-HU");
  }

  // --------------------------------------------------------------------------
  // CORE MATHEMATICAL ENGINE (SUPPORTS ALL 15 SERVICES + 4 TIME PHASES!)
  // --------------------------------------------------------------------------
  function evaluateService(svc, overridePhaseId) {
    const phase = overridePhaseId || simState.phaseId;
    const base = phase !== "all" && svc.phaseOverrides && svc.phaseOverrides[phase]
      ? { ...svc.scores, ...svc.phaseOverrides[phase] }
      : { ...svc.scores };
    const s = { ...base };
    const d = simState.disputed;
    let costMid = svc.resources.cost1956UsdK.mid;

    if (svc.id === "cia") {
      const delta = (d.rfeAttribution - 45) / 55;
      s.sigint = clamp(Math.round(s.sigint + delta * 18), 25, 88);
      s.border = clamp(Math.round(s.border + delta * 12), 20, 88);
      s.lang = clamp(Math.round(s.lang + delta * 16), 8, 44);
      costMid = Math.round(svc.resources.cost1956UsdK.mid + (d.rfeAttribution / 100) * 380);
    }

    if (svc.id === "mi6") {
      const diff = d.mi6T54Bonus - 12;
      s.sigint = clamp(Math.round(s.sigint + diff * 1.1), 15, 76);
      s.accuracy = clamp(Math.round(s.accuracy + diff * 0.7), 45, 88);
    }

    if ((svc.id === "avh" || svc.id === "mnvk2") && phase === "all") {
      const shift = (d.avhPeriodSplit - 40) / 60;
      s.humint = clamp(Math.round(s.humint + shift * 28), 10, 82);
      s.mobility = clamp(Math.round(s.mobility + shift * 30), 6, 78);
      s.mandate = clamp(Math.round(s.mandate + shift * 26), 15, 95);
      s.embeddedness = clamp(Math.round(s.embeddedness + shift * 12), 45, 88);
    }

    if (svc.bloc === "EAST" || svc.id === "avh" || svc.id === "mnvk2") {
      costMid = Math.round(costMid * d.eastBlocPppFactor);
    }

    // Dynamic Cost-Efficiency
    const infoYield = (s.humint + s.embeddedness + s.sigint + s.speed + s.accuracy) / 5;
    if (infoYield <= 1) {
      s.efficiency = 0;
    } else {
      const rawEff = (infoYield / Math.log(1 + Math.max(2, costMid))) * 3.15;
      s.efficiency = clamp(Math.round(rawEff), 10, 99);
    }

    let wSum = 0;
    let total = 0;
    M.dimensions.forEach((dim) => {
      let w = simState.weights[dim.id] || 0;
      if (dim.id === "mandate" && d.civilMandateNeutral === 1) w = 0;
      wSum += w;
      total += w * s[dim.id];
    });
    let oei = wSum > 0 ? total / wSum : 0;

    // Pre-existing network threshold curve
    const mult = d.preNetworkMultiplier;
    if (s.embeddedness > 0 && s.embeddedness < 35) {
      const gap = (35 - s.embeddedness) / 35;
      oei = oei * (1 - gap * (mult - 1.0) * 0.45);
    } else if (s.embeddedness >= 55) {
      const surplus = (s.embeddedness - 55) / 45;
      oei = oei * (1 + surplus * (mult - 1.0) * 0.14);
    }
    oei = clamp(Math.round(oei * 10) / 10, 0, 100);

    const pureInfo = Math.round(
      (s.humint * 0.2 + s.embeddedness * 0.25 + s.sigint * 0.15 + s.speed * 0.2 + s.accuracy * 0.2) * 10
    ) / 10;

    return {
      svc,
      scores: s,
      oei,
      pureInfo,
      costMid,
      cost2026Mid: Math.round(costMid * M.meta.cpiFactor1956To2026)
    };
  }

  function evaluateAll(overridePhaseId) {
    return M.services.map((s) => evaluateService(s, overridePhaseId)).sort((a, b) => b.oei - a.oei);
  }

  // --------------------------------------------------------------------------
  // RENDER 1: 10-DIMENSION METRICS CODEX + 4-COMPONENT EBI VISUALIZER
  // --------------------------------------------------------------------------
  function renderMetricsCodex() {
    const codexGrid = document.getElementById("metrics-codex-grid");
    if (codexGrid) {
      codexGrid.innerHTML = M.dimensions
        .map(
          (dim) => `
          <article class="codex-card">
            <div class="codex-card__top">
              <span class="codex-code">${dim.code} · SÚLY: ${dim.defaultWeight}%</span>
              <span class="codex-cat codex-cat--${dim.category}">${dim.category.toUpperCase()}</span>
            </div>
            <h3 class="codex-title">${dim.name}</h3>
            <p class="codex-def pretty">${dim.definition}</p>
            <div class="codex-formula"><code>${dim.formula}</code></div>
            <div class="codex-rubric">
              <div><span class="rubric-dot rubric-dot--low"></span><strong>0–25:</strong> ${dim.rubric.r0}</div>
              <div><span class="rubric-dot rubric-dot--mid"></span><strong>40–65:</strong> ${dim.rubric.r50}</div>
              <div><span class="rubric-dot rubric-dot--high"></span><strong>80–100:</strong> ${dim.rubric.r100}</div>
            </div>
            <div class="codex-cite">${dim.sourceBasis}</div>
          </article>`
        )
        .join("");
    }

    const ebiWrap = document.getElementById("ebi-stacked-chart");
    if (ebiWrap) {
      const sorted = [...M.services].sort((a, b) => b.scores.embeddedness - a.scores.embeddedness);
      ebiWrap.innerHTML = sorted
        .map((svc) => {
          const e = svc.ebi;
          const total = e.preNet + e.access + e.cultureLang + e.shockResilience;
          const above = total >= 55;
          return `
            <div class="ebi-row ${above ? "ebi-row--viable" : "ebi-row--blind"}">
              <div class="ebi-row__label">
                <span class="ebi-emblem">${SERVICE_SVGS[svc.logoKey] || SERVICE_SVGS.cia}</span>
                <div>
                  <strong>${svc.short}</strong>
                  <span class="bloc-chip bloc-chip--${svc.bloc}" style="margin-left:6px; font-size:9.5px;">${svc.blocLabel}</span>
                </div>
              </div>
              <div class="ebi-bar-wrap" title="Előzetes hálózat: ${e.preNet}/30 · Hozzáférés: ${e.access}/25 · Nyelv/Kultúra: ${e.cultureLang}/25 · Sokkállóság: ${e.shockResilience}/20">
                <div class="ebi-threshold-line" style="left:55%;" title="55 pontos Előzetes Hálózati Küszöb"></div>
                <span class="ebi-seg ebi-seg--pre" style="width:${e.preNet}%;"></span>
                <span class="ebi-seg ebi-seg--acc" style="width:${e.access}%;"></span>
                <span class="ebi-seg ebi-seg--lang" style="width:${e.cultureLang}%;"></span>
                <span class="ebi-seg ebi-seg--res" style="width:${e.shockResilience}%;"></span>
              </div>
              <div class="ebi-row__score">
                <span class="ebi-total">${total}</span>
                <span class="ebi-status">${above ? "MŰKÖDŐ KÜSZÖB FELETT" : "VAKFOLT-ZÓNA (<55)"}</span>
              </div>
            </div>`;
        })
        .join("");
    }
  }

  // --------------------------------------------------------------------------
  // RENDER 1B: TEMPORAL TRAJECTORY MODEL (4 PHASES) + HUNGARIAN COOPERATION MATRIX
  // --------------------------------------------------------------------------
  function renderTemporalAndHungarianSection() {
    // 1. SVG 4-Phase Temporal Trajectory Line Chart (Key Services + ALL 3 Hungarian Services!)
    const trajSvg = document.getElementById("temporal-trajectory-svg");
    if (trajSvg) {
      const trackedIds = ["kgb", "avh", "mnvk2", "nemzetorseg", "mav_radio", "intl_press", "udba", "cia"];
      const phases = ["p1", "p2", "p3", "p4"];
      const phaseLabels = [
        "I. Fázis (Okt. 18–22)",
        "II. Fázis (Okt. 23–29)",
        "III. Fázis (Okt. 30–Nov. 3)",
        "IV. Fázis (Nov. 4–28)"
      ];

      const W = 920;
      const H = 370;
      const padL = 56;
      const padR = 175;
      const padT = 26;
      const padB = 46;
      const plotW = W - padL - padR;
      const plotH = H - padT - padB;
      const xOf = (idx) => padL + (idx / (phases.length - 1)) * plotW;
      const yOf = (val) => padT + plotH - (val / 100) * plotH;

      let grid = "";
      [0, 25, 50, 75, 100].forEach((v) => {
        const y = yOf(v);
        grid += `<line x1="${padL}" y1="${y}" x2="${W - padR}" y2="${y}" stroke="rgba(255,255,255,0.1)" stroke-dasharray="3 4"/>`;
        grid += `<text x="${padL - 10}" y="${y + 4}" text-anchor="end" fill="#8e9291" font-family="IBM Plex Mono" font-size="10">${v}</text>`;
      });

      phases.forEach((pid, idx) => {
        const x = xOf(idx);
        const activeBand = simState.phaseId === pid;
        grid += `<line x1="${x}" y1="${padT}" x2="${x}" y2="${H - padB}" stroke="${activeBand ? "#ffc83c" : "rgba(255,255,255,0.14)"}" stroke-width="${activeBand ? 2 : 1}"/>`;
        grid += `<text x="${x}" y="${H - padB + 18}" text-anchor="middle" fill="${activeBand ? "#ffc83c" : "#d8d8d4"}" font-family="IBM Plex Mono" font-size="10.5" font-weight="${activeBand ? "600" : "400"}">${phaseLabels[idx]}</text>`;
      });

      // Highlight Oct 28–Nov 3 Hungarian revolution peak window
      grid += `<rect x="${xOf(1)}" y="${padT}" width="${xOf(2) - xOf(1)}" height="${plotH}" fill="rgba(255,200,60,0.05)"/>`;

      let linesHtml = "";
      let legendHtml = "";
      trackedIds.forEach((id, sIdx) => {
        const svc = M.services.find((x) => x.id === id);
        if (!svc) return;
        const pts = phases.map((pid, idx) => {
          const ev = evaluateService(svc, pid);
          return { x: xOf(idx), y: yOf(ev.oei), val: ev.oei };
        });
        const pathD = pts.map((p, i) => `${i === 0 ? "M" : "L"}${p.x.toFixed(1)},${p.y.toFixed(1)}`).join(" ");
        const isHu = svc.bloc === "HU_SVC";
        linesHtml += `<path d="${pathD}" fill="none" stroke="${svc.color}" stroke-width="${isHu ? 3 : 2.1}" stroke-dasharray="${id === "cia" ? "5 4" : "none"}" opacity="0.95"/>`;
        pts.forEach((p) => {
          linesHtml += `<circle cx="${p.x}" cy="${p.y}" r="${isHu ? 4.5 : 3.5}" fill="${svc.color}" stroke="#09090b" stroke-width="1.2"><title>${svc.name}: OEI ${p.val}</title></circle>`;
        });

        const ly = padT + 14 + sIdx * 24;
        legendHtml += `
          <g transform="translate(${W - padR + 14}, ${ly})">
            <rect width="12" height="10" rx="1" fill="${svc.color}" />
            <text x="18" y="9" fill="${isHu ? "#ffffff" : "#d8d8d4"}" font-family="IBM Plex Mono" font-size="10.5" font-weight="${isHu ? "600" : "400"}">${svc.short}</text>
          </g>`;
      });

      trajSvg.innerHTML = `
        <rect width="${W}" height="${H}" fill="#0a0a0c" />
        ${grid}
        ${linesHtml}
        ${legendHtml}
        <text x="16" y="${padT + plotH / 2}" text-anchor="middle" fill="#d8d8d4" font-family="IBM Plex Mono" font-size="10.5" transform="rotate(-90 16 ${padT + plotH / 2})">OPERATÍV HATÉKONYSÁG (OEI, 0–100) →</text>
      `;
    }

    // 2. Hungarian Services Cooperation Matrix across 4 Phases
    const coopGrid = document.getElementById("hu-coop-matrix");
    if (coopGrid) {
      const p = simState.coopPhase;
      const badgeStyle = (sc) => {
        if (sc >= 80) return "background:rgba(184,41,61,0.28); color:#ffd0d6; border-color:rgba(184,41,61,0.65);";
        if (sc >= 45) return "background:rgba(255,200,60,0.2); color:#ffe499; border-color:rgba(255,200,60,0.55);";
        if (sc > 0) return "background:rgba(142,146,145,0.22); color:#e2e4e3; border-color:rgba(255,255,255,0.22);";
        return "background:rgba(255,255,255,0.06); color:#9ea2a1; border-color:rgba(255,255,255,0.12);";
      };

      coopGrid.innerHTML = M.hungarianCooperations
        .map((row) => {
          const st = row.phases[p];
          return `
            <article class="coop-card">
              <div class="coop-card__head">
                <div>
                  <span class="mono-label" style="color:var(--color-marker); font-size:10px;">${row.huService}</span>
                  <div class="coop-arrow">↔ ${row.partner}</div>
                </div>
                <span class="coop-level" style="${badgeStyle(st.score)}">${st.level} (${st.score}%)</span>
              </div>
              <div class="coop-bar-shell"><span style="width:${st.score}%; background:${st.score >= 80 ? "#b8293d" : st.score >= 45 ? "#ffc83c" : "#8e9291"};"></span></div>
              <p class="coop-desc pretty">${st.desc}</p>
            </article>`;
        })
        .join("");
    }
  }

  // --------------------------------------------------------------------------
  // RENDER 2: 15 SEPARATED SERVICES — COMPARABLE PERSONNEL & RESOURCE TABLE
  // --------------------------------------------------------------------------
  function renderResourceEstimationTable() {
    const tbody = document.getElementById("res-est-tbody");
    if (!tbody) return;
    const results = evaluateAll();
    const is2026 = simState.costViewMode === "2026";
    const cpi = is2026 ? M.meta.cpiFactor1956To2026 : 1;
    const maxCost = Math.max(...results.map((r) => r.costMid * cpi));

    const headerCostEl = document.getElementById("th-cost-unit");
    if (headerCostEl) {
      headerCostEl.textContent = is2026
        ? "42 napos becsült költség (2026 USD eq., PPP)"
        : "42 napos becsült költség (1956 USD eq., PPP)";
    }

    tbody.innerHTML = results
      .map((r) => {
        const s = r.svc;
        const res = s.resources;
        const isEastPpp = s.bloc === "EAST" || s.id === "avh" || s.id === "mnvk2";
        const ppp = isEastPpp ? simState.disputed.eastBlocPppFactor : 1;
        const cLow = Math.round(res.cost1956UsdK.low * ppp * cpi);
        const cMid = Math.round(r.costMid * cpi);
        const cHigh = Math.round(res.cost1956UsdK.high * ppp * cpi);
        const barPct = Math.max(3, Math.round((cMid / Math.max(1, maxCost)) * 100));

        return `
          <tr>
            <td>
              <div class="svc-cell-head">
                <span class="ebi-emblem">${SERVICE_SVGS[s.logoKey] || SERVICE_SVGS.cia}</span>
                <div>
                  <strong>${s.name}</strong>
                  <div style="margin-top:3px;">
                    <span class="bloc-chip bloc-chip--${s.bloc}">${s.blocLabel}</span>
                    <span class="conf-badge conf-badge--${s.confidence}" title="${s.confidenceLabel}">Megbízhatóság: ${s.confidence}</span>
                  </div>
                </div>
              </div>
            </td>
            <td>
              <div class="fte-main">${fmtNum(res.inCountryFte.mid)} FTE</div>
              <div class="fte-range">[${fmtNum(res.inCountryFte.low)} – ${fmtNum(res.inCountryFte.high)}]</div>
              <div class="fte-note">${res.inCountryFte.note}</div>
            </td>
            <td>
              <div class="fte-main">${fmtNum(res.externalFte.mid)} FTE</div>
              <div class="fte-range">[${fmtNum(res.externalFte.low)} – ${fmtNum(res.externalFte.high)}]</div>
              <div class="fte-note">${res.externalFte.note}</div>
            </td>
            <td>
              <div class="fte-main">\$${fmtNum(cMid)}k</div>
              <div class="fte-range">[\$${fmtNum(cLow)}k – \$${fmtNum(cHigh)}k]</div>
              <div class="cost-bar"><span style="width:${barPct}%; background:${s.color};"></span></div>
              <div class="fte-note">${res.cost1956UsdK.basis}</div>
            </td>
            <td class="num-col">
              <div class="metric-pill" style="border-color:${s.color}; color:${s.color};">${r.scores.embeddedness}</div>
              <div class="fte-range">EBI / 100</div>
            </td>
            <td class="num-col">
              <div class="metric-pill">${r.scores.efficiency}</div>
              <div class="fte-range">ROI / 100</div>
            </td>
            <td class="num-col">
              <div class="metric-pill metric-pill--oei">${r.oei.toFixed(1)}</div>
              <div class="fte-range">OEI / 100</div>
            </td>
          </tr>`;
      })
      .join("");
  }

  // --------------------------------------------------------------------------
  // RENDER 3: INTERACTIVE PARAMETRIC EFFECTIVENESS & DEBATE SIMULATOR
  // --------------------------------------------------------------------------
  function renderSimulatorControls() {
    // Time Phase Selector inside Simulator!
    const phaseRow = document.getElementById("sim-phase-row");
    if (phaseRow) {
      phaseRow.innerHTML = M.timePhases
        .map(
          (tp) => `
          <button type="button" class="preset-btn ${simState.phaseId === tp.id ? "is-active" : ""}" data-sim-phase="${tp.id}" title="${tp.summary}">
            <strong>${tp.code}</strong> · ${tp.range}
          </button>`
        )
        .join("");
      phaseRow.querySelectorAll("[data-sim-phase]").forEach((btn) => {
        btn.addEventListener("click", () => {
          simState.phaseId = btn.dataset.simPhase;
          if (simState.phaseId !== "all") simState.coopPhase = simState.phaseId;
          renderSimulatorControls();
          renderSimulatorOutputs();
          renderTemporalAndHungarianSection();
          renderResourceEstimationTable();
          syncCoopTabs();
        });
      });
    }

    const phaseBanner = document.getElementById("sim-phase-banner");
    if (phaseBanner) {
      const curPhase = M.timePhases.find((t) => t.id === simState.phaseId) || M.timePhases[0];
      phaseBanner.innerHTML = `<strong>${curPhase.code} (${curPhase.range}) — ${curPhase.title}:</strong> ${curPhase.summary}`;
    }

    const presetRow = document.getElementById("sim-preset-row");
    if (presetRow) {
      presetRow.innerHTML = M.weightPresets
        .map(
          (p) => `
          <button type="button" class="preset-btn ${simState.presetId === p.id ? "is-active" : ""}" data-sim-preset="${p.id}" title="${p.desc}">
            ${p.label}
          </button>`
        )
        .join("");
      presetRow.querySelectorAll("[data-sim-preset]").forEach((btn) => {
        btn.addEventListener("click", () => {
          const pr = M.weightPresets.find((x) => x.id === btn.dataset.simPreset);
          if (!pr) return;
          simState.presetId = pr.id;
          simState.weights = { ...pr.weights };
          simState.disputed.civilMandateNeutral = pr.id === "pure_info" || pr.id === "roi_efficiency" ? 1 : 0;
          renderSimulatorControls();
          renderSimulatorOutputs();
          renderTemporalAndHungarianSection();
          renderResourceEstimationTable();
        });
      });
    }

    const weightsBox = document.getElementById("sim-weights-grid");
    if (weightsBox) {
      weightsBox.innerHTML = M.dimensions
        .map((dim) => {
          const val = simState.weights[dim.id];
          return `
            <label class="sim-slider-row">
              <div class="sim-slider-head">
                <span><strong>${dim.code}</strong> ${dim.short}</span>
                <span class="sim-val" id="w-val-${dim.id}">${val}%</span>
              </div>
              <input type="range" min="0" max="35" step="1" value="${val}" data-weight-dim="${dim.id}" />
            </label>`;
        })
        .join("");

      weightsBox.querySelectorAll("[data-weight-dim]").forEach((inp) => {
        inp.addEventListener("input", () => {
          const k = inp.dataset.weightDim;
          simState.weights[k] = Number(inp.value);
          simState.presetId = "custom";
          const valEl = document.getElementById(`w-val-${k}`);
          if (valEl) valEl.textContent = `${inp.value}%`;
          renderSimulatorOutputs();
          renderTemporalAndHungarianSection();
          renderResourceEstimationTable();
        });
      });
    }

    const dispBox = document.getElementById("sim-disputed-grid");
    if (dispBox) {
      dispBox.innerHTML = M.disputedParams
        .map((p) => {
          const cur = simState.disputed[p.id];
          if (p.isToggle) {
            return `
              <div class="disputed-card">
                <div class="disputed-card__head">
                  <strong>${p.label}</strong>
                  <label class="toggle-pill">
                    <input type="checkbox" ${cur === 1 ? "checked" : ""} data-disputed-toggle="${p.id}" />
                    <span>${cur === 1 ? "AKTÍV (Mandátum = 0)" : "KIKAPCSOLVA"}</span>
                  </label>
                </div>
                <p class="disputed-card__desc">${p.description}</p>
              </div>`;
          }
          return `
            <div class="disputed-card">
              <div class="disputed-card__head">
                <strong>${p.label}</strong>
                <span class="sim-val" id="d-val-${p.id}">${cur}${p.unit}</span>
              </div>
              <input type="range" min="${p.min}" max="${p.max}" step="${p.step || 1}" value="${cur}" data-disputed-slider="${p.id}" />
              <p class="disputed-card__desc">${p.description}</p>
            </div>`;
        })
        .join("");

      dispBox.querySelectorAll("[data-disputed-slider]").forEach((inp) => {
        inp.addEventListener("input", () => {
          const id = inp.dataset.disputedSlider;
          const param = M.disputedParams.find((x) => x.id === id);
          simState.disputed[id] = Number(inp.value);
          const lbl = document.getElementById(`d-val-${id}`);
          if (lbl && param) lbl.textContent = `${inp.value}${param.unit}`;
          renderSimulatorOutputs();
          renderTemporalAndHungarianSection();
          renderResourceEstimationTable();
        });
      });

      dispBox.querySelectorAll("[data-disputed-toggle]").forEach((chk) => {
        chk.addEventListener("change", () => {
          const id = chk.dataset.disputedToggle;
          simState.disputed[id] = chk.checked ? 1 : 0;
          renderSimulatorControls();
          renderSimulatorOutputs();
          renderTemporalAndHungarianSection();
          renderResourceEstimationTable();
        });
      });
    }
  }

  function renderSimulatorOutputs() {
    const results = evaluateAll();

    const rankEl = document.getElementById("sim-ranking-list");
    if (rankEl) {
      rankEl.innerHTML = results
        .map((r, idx) => {
          const s = r.svc;
          return `
            <div class="sim-rank-row">
              <div class="sim-rank-pos">#${String(idx + 1).padStart(2, "0")}</div>
              <div class="sim-rank-name">
                <strong>${s.short}</strong>
                <span class="bloc-chip bloc-chip--${s.bloc}" style="font-size:9px; margin-left:6px;">${s.blocLabel}</span>
              </div>
              <div class="sim-rank-bar-shell">
                <div class="sim-rank-bar" style="width:${r.oei}%; background:${s.color};"></div>
              </div>
              <div class="sim-rank-metrics">
                <span class="sim-oei-badge">${r.oei.toFixed(1)}</span>
                <span class="sim-sub-stat" title="Beágyazottsági Index">EBI ${r.scores.embeddedness}</span>
                <span class="sim-sub-stat" title="Tiszta Információs Érték">INFO ${r.pureInfo.toFixed(0)}</span>
              </div>
            </div>`;
        })
        .join("");
    }

    const svgEl = document.getElementById("sim-scatter-svg");
    if (svgEl) {
      const W = 640;
      const H = 370;
      const padL = 52;
      const padR = 26;
      const padT = 22;
      const padB = 46;
      const plotW = W - padL - padR;
      const plotH = H - padT - padB;
      const xOf = (ebi) => padL + (ebi / 100) * plotW;
      const yOf = (oei) => padT + plotH - (oei / 100) * plotH;

      let gridLines = "";
      [0, 25, 50, 75, 100].forEach((v) => {
        const y = yOf(v);
        const x = xOf(v);
        gridLines += `<line x1="${padL}" y1="${y}" x2="${W - padR}" y2="${y}" stroke="rgba(255,255,255,0.1)" stroke-dasharray="3 4"/>`;
        gridLines += `<text x="${padL - 10}" y="${y + 4}" text-anchor="end" fill="#8e9291" font-family="IBM Plex Mono" font-size="10">${v}</text>`;
        gridLines += `<line x1="${x}" y1="${padT}" x2="${x}" y2="${H - padB}" stroke="rgba(255,255,255,0.08)" stroke-dasharray="3 4"/>`;
        gridLines += `<text x="${x}" y="${H - padB + 16}" text-anchor="middle" fill="#8e9291" font-family="IBM Plex Mono" font-size="10">${v}</text>`;
      });

      const tx = xOf(55);
      const thresholdOverlay = `
        <rect x="${padL}" y="${padT}" width="${tx - padL}" height="${plotH}" fill="rgba(184,41,61,0.08)" />
        <line x1="${tx}" y1="${padT}" x2="${tx}" y2="${H - padB}" stroke="#ffc83c" stroke-width="1.5" stroke-dasharray="5 4" />
        <text x="${tx + 6}" y="${padT + 14}" fill="#ffc83c" font-family="IBM Plex Mono" font-size="10">EBI ≥ 55 KÜSZÖB (ELŐZETES HÁLÓZAT)</text>
        <text x="${padL + 8}" y="${padT + 14}" fill="#e97585" font-family="IBM Plex Mono" font-size="10">VAKFOLT-ZÓNA</text>
      `;

      const placedLabels = [];
      const points = results
        .map((r) => {
          const cx = xOf(r.scores.embeddedness);
          const cy = yOf(r.oei);
          const radius = clamp(5 + Math.log10(Math.max(10, r.costMid)) * 3.0, 6, 15);
          const lx = r.scores.embeddedness > 72 ? cx - radius - 5 : cx + radius + 5;
          const anchor = r.scores.embeddedness > 72 ? "end" : "start";
          let ly = cy + 3.5;
          // Simple vertical de-collision for dense clusters
          for (let tries = 0; tries < 6; tries++) {
            const clash = placedLabels.some((pl) => Math.abs(pl.x - lx) < 88 && Math.abs(pl.y - ly) < 12);
            if (!clash) break;
            ly += tries % 2 === 0 ? 12 : -24;
          }
          ly = clamp(ly, padT + 26, H - padB - 6);
          placedLabels.push({ x: lx, y: ly });
          return `
            <g class="scatter-pt">
              <circle cx="${cx}" cy="${cy}" r="${radius}" fill="${r.svc.color}" fill-opacity="0.76" stroke="#ffffff" stroke-width="1.2">
                <title>${r.svc.name}: OEI=${r.oei}, EBI=${r.scores.embeddedness}, 42n költség=\$${r.costMid}k (1956 USD)</title>
              </circle>
              <text x="${lx}" y="${ly}" text-anchor="${anchor}" fill="#f1f0ea" font-family="IBM Plex Mono" font-size="9.5" font-weight="500">${r.svc.short}</text>
            </g>`;
        })
        .join("");

      svgEl.innerHTML = `
        <rect width="${W}" height="${H}" fill="#0a0a0c" />
        ${gridLines}
        ${thresholdOverlay}
        ${points}
        <text x="${padL + plotW / 2}" y="${H - 8}" text-anchor="middle" fill="#d8d8d4" font-family="IBM Plex Mono" font-size="11">BEÁGYAZOTTSÁGI INDEX (EBI, 0–100) →</text>
        <text x="16" y="${padT + plotH / 2}" text-anchor="middle" fill="#d8d8d4" font-family="IBM Plex Mono" font-size="11" transform="rotate(-90 16 ${padT + plotH / 2})">OPERATÍV HATÉKONYSÁG (OEI) →</text>
      `;
    }

    const insightEl = document.getElementById("sim-dynamic-insight");
    if (insightEl && results.length >= 3) {
      const top1 = results[0];
      const top2 = results[1];
      const bestRoi = [...results].filter((x) => x.scores.efficiency > 0).sort((a, b) => b.scores.efficiency - a.scores.efficiency)[0] || top1;
      const avh = results.find((r) => r.svc.id === "avh");
      const nem = results.find((r) => r.svc.id === "nemzetorseg");
      insightEl.innerHTML = `
        <div class="insight-kpi">
          <span class="mono-label">1. HELYEZETT (${simState.phaseId.toUpperCase()})</span>
          <strong>${top1.svc.short} · ${top1.oei.toFixed(1)}</strong>
          <small>2. hely: ${top2.svc.short} (${top2.oei.toFixed(1)})</small>
        </div>
        <div class="insight-kpi">
          <span class="mono-label">LEGJOBB ERŐFORRÁS-ROI</span>
          <strong>${bestRoi.svc.short} · ${bestRoi.scores.efficiency}/100</strong>
          <small>42 napos becsült költség: \$${fmtNum(bestRoi.costMid)}k (1956)</small>
        </div>
        <div class="insight-kpi">
          <span class="mono-label">MAGYAR SZOLGÁLATOK (${simState.phaseId.toUpperCase()})</span>
          <strong>ÁVH/BM ${avh ? avh.oei.toFixed(1) : "—"} · Nemzetőrség ${nem ? nem.oei.toFixed(1) : "—"}</strong>
          <small>Időfázisváltással élőben követhető a hatalmi fordulat</small>
        </div>
      `;
    }

    renderSeparated15Comparator(results);
  }

  // --------------------------------------------------------------------------
  // RENDER 4: SEPARATED 15-SERVICE HEAD-TO-HEAD 10D COMPARATOR
  // --------------------------------------------------------------------------
  function renderSeparated15Comparator(results) {
    const selA = document.getElementById("sep13-select-a");
    const selB = document.getElementById("sep13-select-b");
    const barsEl = document.getElementById("sep13-bars");
    const cardsEl = document.getElementById("sep13-cards");
    if (!selA || !selB || !barsEl || !cardsEl) return;

    if (!selA.options.length) {
      const opts = M.services.map((s) => `<option value="${s.id}">${s.name}</option>`).join("");
      selA.innerHTML = opts;
      selB.innerHTML = opts;
      selA.value = simState.sepCompLeft;
      selB.value = simState.sepCompRight;
      selA.addEventListener("change", () => {
        simState.sepCompLeft = selA.value;
        renderSeparated15Comparator(evaluateAll());
      });
      selB.addEventListener("change", () => {
        simState.sepCompRight = selB.value;
        renderSeparated15Comparator(evaluateAll());
      });
    }

    const rA = results.find((x) => x.svc.id === simState.sepCompLeft) || results[0];
    const rB = results.find((x) => x.svc.id === simState.sepCompRight) || results[1];

    barsEl.innerHTML = M.dimensions
      .map((dim) => {
        const vA = rA.scores[dim.id];
        const vB = rB.scores[dim.id];
        return `
          <div class="mirror-row">
            <div class="mirror-track-left">
              <span class="mirror-val" style="color:var(--color-marker);">${vA}</span>
              <div class="mirror-bar-shell"><span class="mirror-fill-a" style="width:${vA}%;"></span></div>
            </div>
            <div class="mirror-metric-name" title="${dim.definition}">${dim.code} · ${dim.short}</div>
            <div class="mirror-track-right">
              <div class="mirror-bar-shell"><span class="mirror-fill-b" style="width:${vB}%;"></span></div>
              <span class="mirror-val" style="color:#e97585;">${vB}</span>
            </div>
          </div>`;
      })
      .join("");

    const renderSide = (r, sideClass) => {
      const s = r.svc;
      return `
        <article class="comp-card comp-card--${sideClass}">
          <div style="display:flex; justify-content:space-between; align-items:center; gap:10px; margin-bottom:10px;">
            <div style="display:flex; align-items:center; gap:10px;">
              <span class="ebi-emblem">${SERVICE_SVGS[s.logoKey] || SERVICE_SVGS.cia}</span>
              <h4 class="comp-card__title">${s.name}</h4>
            </div>
            <span class="sim-oei-badge">OEI ${r.oei.toFixed(1)}</span>
          </div>
          <div class="comp-dl-item"><span class="comp-dl-label">Belföldi / Külső állomány (FTE)</span><p class="comp-dl-val"><strong>${fmtNum(s.resources.inCountryFte.mid)} belföldi</strong> + <strong>${fmtNum(s.resources.externalFte.mid)} külső</strong> (${s.resources.inCountryFte.note})</p></div>
          <div class="comp-dl-item"><span class="comp-dl-label">Becsült 42 napos ráfordítás</span><p class="comp-dl-val"><strong>\$${fmtNum(r.costMid)}k</strong> (1956 USD PPP) ≈ <strong>\$${fmtNum(r.cost2026Mid)}k</strong> (2026 USD)</p></div>
          <div class="comp-dl-item"><span class="comp-dl-label">Beágyazottság (EBI = ${r.scores.embeddedness}/100)</span><p class="comp-dl-val">Előzetes hálózat: ${s.ebi.preNet}/30 · Hozzáférés: ${s.ebi.access}/25 · Nyelv/Kultúra: ${s.ebi.cultureLang}/25 · Sokkállóság: ${s.ebi.shockResilience}/20</p></div>
          <div class="comp-dl-item"><span class="comp-dl-label">Miért érdekelte állandóan Magyarország?</span><p class="comp-dl-val">${s.standingInterest.whyPermanent}</p></div>
          <div class="comp-dl-item"><span class="comp-dl-label">Előzetes hálózat &amp; időbeli bizonyíték</span><p class="comp-dl-val">${s.standingInterest.preExistingProof}</p></div>
          <div class="comp-dl-item"><span class="comp-dl-label">Forrás &amp; Megbízhatóság</span><p class="comp-dl-val" style="font-family:var(--font-mono); font-size:11px; color:#e07b89;">[${s.confidence}] ${s.standingInterest.citations}</p></div>
        </article>`;
    };

    cardsEl.innerHTML = renderSide(rA, "a") + renderSide(rB, "b");
  }

  // --------------------------------------------------------------------------
  // RENDER 5: STANDING GEOPOLITICAL INTEREST & PRE-EXISTING NETWORK LAW
  // --------------------------------------------------------------------------
  function renderStandingInterestSection() {
    const pillarsEl = document.getElementById("pre-existing-pillars");
    if (pillarsEl) {
      pillarsEl.innerHTML = M.preExistingLaw.pillars
        .map(
          (p) => `
          <article class="law-pillar-card">
            <span class="mono-label" style="color:var(--color-marker);">${p.code}</span>
            <h4 class="law-pillar-title">${p.title}</h4>
            <p class="law-pillar-body pretty">${p.body}</p>
          </article>`
        )
        .join("");
    }

    const cardsEl = document.getElementById("standing-interest-grid");
    if (!cardsEl) return;
    const filtered = M.services.filter(
      (s) => simState.standingBlocFilter === "ALL" || s.bloc === simState.standingBlocFilter
    );
    cardsEl.innerHTML = filtered
      .map(
        (s) => `
        <article class="interest-card">
          <div class="interest-card__top">
            <div style="display:flex; align-items:center; gap:9px;">
              <span class="ebi-emblem">${SERVICE_SVGS[s.logoKey] || SERVICE_SVGS.cia}</span>
              <div>
                <h4 class="interest-card__name">${s.name}</h4>
                <span class="interest-card__prio">${s.standingInterest.priorityLevel}</span>
              </div>
            </div>
            <span class="ebi-pill ${s.scores.embeddedness >= 55 ? "ebi-pill--ok" : "ebi-pill--low"}">EBI ${s.scores.embeddedness}</span>
          </div>
          <p class="interest-card__why pretty"><strong>Állandó geopolitikai érdek (1945–1956):</strong> ${s.standingInterest.whyPermanent}</p>
          <div class="interest-card__proof">
            <span class="mono-label" style="color:var(--color-wine);">ELŐZETES HÁLÓZATI TESZT</span>
            <p class="pretty">${s.standingInterest.preExistingProof}</p>
          </div>
          <div class="interest-card__cite">${s.standingInterest.citations}</div>
        </article>`
      )
      .join("");
  }

  // --------------------------------------------------------------------------
  // RENDER 6: BALANCED, EVIDENCE-BASED FAQ ACCORDION (18 QUESTIONS)
  // --------------------------------------------------------------------------
  function renderFaq() {
    const listEl = document.getElementById("faq-list");
    const countEl = document.getElementById("faq-count");
    if (!listEl) return;

    const q = (simState.faqQuery || "").trim().toLowerCase();
    const items = M.faq.filter((item) => {
      const catOk = simState.faqCat === "all" || item.cat === simState.faqCat;
      if (!catOk) return false;
      if (!q) return true;
      return `${item.q} ${item.a} ${item.catLabel}`.toLowerCase().includes(q);
    });

    if (countEl) countEl.textContent = `${items.length} / ${M.faq.length} kérdés`;

    listEl.innerHTML = items
      .map(
        (item, idx) => `
        <details class="faq-item" ${idx === 0 && !q ? "open" : ""}>
          <summary class="faq-summary">
            <span class="faq-num">${String(M.faq.indexOf(item) + 1).padStart(2, "0")}</span>
            <span class="faq-cat-pill">${item.catLabel}</span>
            <span class="faq-q">${item.q}</span>
            <span class="faq-plus" aria-hidden="true">+</span>
          </summary>
          <div class="faq-answer pretty">${item.a}</div>
        </details>`
      )
      .join("");
  }

  function syncCoopTabs() {
    document.querySelectorAll("[data-coop-phase]").forEach((b) => {
      b.classList.toggle("is-active", b.dataset.coopPhase === simState.coopPhase);
    });
  }

  function init() {
    renderMetricsCodex();
    renderSimulatorControls();
    renderSimulatorOutputs();
    renderTemporalAndHungarianSection();
    renderResourceEstimationTable();
    renderStandingInterestSection();
    renderFaq();

    document.querySelectorAll("[data-coop-phase]").forEach((btn) => {
      btn.addEventListener("click", () => {
        simState.coopPhase = btn.dataset.coopPhase;
        syncCoopTabs();
        renderTemporalAndHungarianSection();
      });
    });

    document.querySelectorAll("[data-cost-mode]").forEach((btn) => {
      btn.addEventListener("click", () => {
        simState.costViewMode = btn.dataset.costMode;
        document.querySelectorAll("[data-cost-mode]").forEach((b) => b.classList.toggle("is-active", b === btn));
        renderResourceEstimationTable();
      });
    });

    const resetBtn = document.getElementById("btn-sim-reset");
    if (resetBtn) {
      resetBtn.addEventListener("click", () => {
        simState.phaseId = "all";
        simState.presetId = "balanced";
        simState.weights = { ...M.weightPresets[0].weights };
        simState.disputed = {
          rfeAttribution: 45,
          mi6T54Bonus: 12,
          avhPeriodSplit: 40,
          preNetworkMultiplier: 1.25,
          eastBlocPppFactor: 1.0,
          civilMandateNeutral: 0
        };
        renderSimulatorControls();
        renderSimulatorOutputs();
        renderTemporalAndHungarianSection();
        renderResourceEstimationTable();
      });
    }

    document.querySelectorAll("[data-interest-bloc]").forEach((btn) => {
      btn.addEventListener("click", () => {
        simState.standingBlocFilter = btn.dataset.interestBloc;
        document.querySelectorAll("[data-interest-bloc]").forEach((b) => b.classList.toggle("is-active", b === btn));
        renderStandingInterestSection();
      });
    });

    document.querySelectorAll("[data-sep13-pair]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const [a, b] = btn.dataset.sep13Pair.split(":");
        simState.sepCompLeft = a;
        simState.sepCompRight = b;
        const selA = document.getElementById("sep13-select-a");
        const selB = document.getElementById("sep13-select-b");
        if (selA) selA.value = a;
        if (selB) selB.value = b;
        renderSeparated15Comparator(evaluateAll());
      });
    });

    document.querySelectorAll("[data-faq-cat]").forEach((btn) => {
      btn.addEventListener("click", () => {
        simState.faqCat = btn.dataset.faqCat;
        document.querySelectorAll("[data-faq-cat]").forEach((b) => b.classList.toggle("is-active", b === btn));
        renderFaq();
      });
    });

    const faqSearch = document.getElementById("faq-search");
    if (faqSearch) {
      faqSearch.addEventListener("input", () => {
        simState.faqQuery = faqSearch.value;
        renderFaq();
      });
    }
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
