// ============================================================================
// HÁLÓZATI HARCOLÓ INKUBÁTOR — 1956 INTELLIGENCE NETWORK COMBAT SIMULATOR
// Supports all 15 separated services (incl. ÁVH→BM, MNVK-2, Nemzetőrség/FHB),
// 42-day temporal phase shocks, cooperation bonuses, animated Canvas graph,
// 100-run Monte Carlo statistics, and JSON report export.
// ============================================================================

(function () {
  const M = window.INTEL1956_METRICS;
  if (!M) return;

  const canvas = document.getElementById("incubator-canvas");
  const ctx = canvas ? canvas.getContext("2d") : null;

  // Alliances (cooperating pairs get synergy when envCoop > 0)
  const ALLIANCE_GROUPS = {
    soviet_bloc: new Set(["kgb", "gru", "avh", "mnvk2", "stb", "securitate"]),
    hungarian_rev: new Set(["nemzetorseg", "mav_radio", "intl_press"]),
    west_liaison: new Set(["cia", "mi6", "bnd", "sdece"]),
    neutral_bridge: new Set(["udba", "austria_neutral"])
  };

  function areAllies(idA, idB, day) {
    if (idA === idB) return true;
    // During revolution peak (Days 6..17, Oct 23–Nov 3), ÁVH/MNVK-2 cooperation with Soviet bloc is fractured!
    if ((idA === "avh" || idB === "avh") && day >= 11 && day <= 17) return false;
    if ((idA === "mnvk2" || idB === "mnvk2") && day >= 6 && day <= 17) return false;
    for (const grp of Object.values(ALLIANCE_GROUPS)) {
      if (grp.has(idA) && grp.has(idB)) return true;
    }
    return false;
  }

  // 6 Rich Historical & Counterfactual Scenarios
  const SCENARIOS = [
    {
      id: "hist_1956",
      label: "1. Budapest 1956 Alaphelyzet (CIA vs. KGB vs. ÁVH→BM vs. MÁV)",
      desc: "A történelmi alapállapot négyes ütköztetése: megmutatja a CIA vakságát, a MÁV okt. 29–nov. 3. közötti szárnyalását, az ÁVH U-görbéjét és a KGB nov. 4. utáni totális fölényét.",
      shocks: true,
      slots: [
        { id: "cia", nodesMod: 0, ebiMod: 0, mandateMod: 0 },
        { id: "kgb", nodesMod: 0, ebiMod: 0, mandateMod: 0 },
        { id: "avh", nodesMod: 0, ebiMod: 0, mandateMod: 0 },
        { id: "mav_radio", nodesMod: 0, ebiMod: 0, mandateMod: 0 }
      ]
    },
    {
      id: "hu_internal",
      label: "2. Magyar Szolgálatok Törésvonala (ÁVH→BM vs. MNVK-2 vs. Nemzetőrség vs. KGB)",
      desc: "A három hazai szolgálat és a KGB 42 napos drámája: hogyan bénul meg az MNVK-2, hogyan emelkedik fel 5 napra a Nemzetőrség/FHB, és hogyan csap le a KGB Tökölön.",
      shocks: true,
      slots: [
        { id: "avh", nodesMod: 0, ebiMod: 0, mandateMod: 0 },
        { id: "mnvk2", nodesMod: 0, ebiMod: 0, mandateMod: 0 },
        { id: "nemzetorseg", nodesMod: 0, ebiMod: 0, mandateMod: 0 },
        { id: "kgb", nodesMod: 0, ebiMod: 0, mandateMod: 0 }
      ]
    },
    {
      id: "counterfactual_cia",
      label: "3. Kontrafaktuális: Ha a CIA 1954-től kiépített volna egy 25 fős hálózatot!",
      desc: "Mi történik, ha a CIA előzetes beágyazottságát +50 ponttal, csomópontjait +12-vel, és korlátozott akció-mandátumát +35-tel megnöveljük a KGB ellen?",
      shocks: true,
      slots: [
        { id: "cia", nodesMod: 12, ebiMod: 50, mandateMod: 35 },
        { id: "kgb", nodesMod: 0, ebiMod: 0, mandateMod: 0 },
        { id: "avh", nodesMod: 0, ebiMod: 0, mandateMod: 0 }
      ]
    },
    {
      id: "zahony_warning",
      label: "4. Záhonyi Korai Előrejelzési Verseny (MÁV vs. Sajtó vs. CIA vs. GRU)",
      desc: "Információs gyorsasági és pontossági verseny: ki látja előbb és pontosabban a szovjet csapatmozgásokat október 29. és november 4. között?",
      shocks: true,
      slots: [
        { id: "mav_radio", nodesMod: 0, ebiMod: 0, mandateMod: 0 },
        { id: "intl_press", nodesMod: 0, ebiMod: 0, mandateMod: 0 },
        { id: "cia", nodesMod: 0, ebiMod: 0, mandateMod: 0 },
        { id: "gru", nodesMod: 0, ebiMod: 0, mandateMod: 0 }
      ]
    },
    {
      id: "border_cordon",
      label: "5. Határzár-háború (BND & Ausztria vs. StB & Securitate)",
      desc: "A nyugati menekült- és kikérdező-hálózatok összemérése a csehszlovák StB és a román Securitate hermetikus északi-keleti határzárával.",
      shocks: true,
      slots: [
        { id: "bnd", nodesMod: 0, ebiMod: 0, mandateMod: 0 },
        { id: "austria_neutral", nodesMod: 0, ebiMod: 0, mandateMod: 0 },
        { id: "stb", nodesMod: 0, ebiMod: 0, mandateMod: 0 },
        { id: "securitate", nodesMod: 0, ebiMod: 0, mandateMod: 0 }
      ]
    },
    {
      id: "embassy_drama",
      label: "6. Nagykövetségi & Menedékjogi Dráma (UDBA vs. KGB vs. Securitate vs. MI6)",
      desc: "A Dózsa György úti jugoszláv nagykövetség, a T–54-es brit attasé-bravúr és a snagovi KGB–Securitate művelet hálózati szimulációja.",
      shocks: true,
      slots: [
        { id: "udba", nodesMod: 0, ebiMod: 0, mandateMod: 0 },
        { id: "kgb", nodesMod: 0, ebiMod: 0, mandateMod: 0 },
        { id: "securitate", nodesMod: 0, ebiMod: 0, mandateMod: 0 },
        { id: "mi6", nodesMod: 0, ebiMod: 0, mandateMod: 0 }
      ]
    }
  ];

  // Start date: Oct 18, 1956 (Day 1..42 -> Nov 28, 1956)
  function dayToDateStr(day) {
    if (day <= 0) return "1956. okt. 18. (Rajt)";
    if (day <= 14) return `1956. okt. ${17 + day}.`;
    return `1956. nov. ${day - 14}.`;
  }

  function dayToPhase(day) {
    if (day <= 5) return { id: "p1", label: "I. FÁZIS · ALAPÁLLAPOT (OKT. 18–22)" };
    if (day <= 12) return { id: "p2", label: "II. FÁZIS · FORRADALOM & SOKK (OKT. 23–29)" };
    if (day <= 17) return { id: "p3", label: "III. FÁZIS · ÁVH-FELOSZLATÁS & TÖKÖL (OKT. 30–NOV. 3)" };
    return { id: "p4", label: "IV. FÁZIS · FORGÓSZÉL & KGB–BM ÚJJÁÉPÍTÉS (NOV. 4–28)" };
  }

  function clamp(v, lo, hi) {
    return Math.max(lo, Math.min(hi, v));
  }

  const state = {
    scenarioId: SCENARIOS[0].id,
    slots: JSON.parse(JSON.stringify(SCENARIOS[0].slots)),
    shocks: true,
    coopPct: 100,
    speed: 1,
    day: 0,
    running: false,
    timerId: null,
    agents: [],
    packets: [],
    eventsLog: []
  };

  function getService(id) {
    return M.services.find((s) => s.id === id) || M.services[0];
  }

  // Build spatial nodes on Canvas for each active slot
  function buildArenaEntities() {
    const W = canvas.width;
    const H = canvas.height;
    const nSlots = state.slots.length;
    const centers =
      nSlots === 2
        ? [{ x: W * 0.27, y: H * 0.5 }, { x: W * 0.73, y: H * 0.5 }]
        : nSlots === 3
          ? [{ x: W * 0.24, y: H * 0.36 }, { x: W * 0.76, y: H * 0.36 }, { x: W * 0.5, y: H * 0.75 }]
          : [
              { x: W * 0.24, y: H * 0.30 },
              { x: W * 0.76, y: H * 0.30 },
              { x: W * 0.24, y: H * 0.73 },
              { x: W * 0.76, y: H * 0.73 }
            ];

    state.agents = state.slots.map((slot, idx) => {
      const svc = getService(slot.id);
      const bp = svc.networkBlueprint;
      const totalNodes = clamp(bp.nodes + (slot.nodesMod || 0), 3, 28);
      const center = centers[idx];
      const nodes = [];
      for (let i = 0; i < totalNodes; i++) {
        const angle = (i / totalNodes) * Math.PI * 2 + idx * 0.7;
        const r = i === 0 ? 0 : 48 + (i % 3) * 30 + (Math.sin(i * 2.1) * 10);
        nodes.push({
          x: clamp(center.x + Math.cos(angle) * r, 34, W - 34),
          y: clamp(center.y + Math.sin(angle) * r, 36, H - 36),
          alive: true,
          isHub: i === 0,
          pulse: Math.random() * Math.PI * 2
        });
      }
      return {
        slotIdx: idx,
        id: svc.id,
        svc,
        slot,
        center,
        nodes,
        intelPoints: 0,
        intercepts: 0,
        rollupsScored: 0,
        nodesLost: 0,
        activeNodes: totalNodes
      };
    });
    state.packets = [];
    state.day = 0;
    state.eventsLog = [];
    logEvent(0, `Aréna inicializálva: ${state.agents.map((a) => a.svc.short).join(" vs. ")}.`, false);
    updateHud();
    renderScoreboard();
    drawCanvas();
  }

  function logEvent(day, text, isAlert) {
    state.eventsLog.unshift({ day, text, isAlert });
    if (state.eventsLog.length > 80) state.eventsLog.pop();
    const logEl = document.getElementById("inc-log");
    if (logEl) {
      logEl.innerHTML = state.eventsLog
        .map(
          (e) =>
            `<div class="inc-log-entry ${e.isAlert ? "inc-log-alert" : ""}"><span class="inc-log-day">[${dayToDateStr(e.day)}]</span>${e.text}</div>`
        )
        .join("");
    }
  }

  // Deterministic/Stochastic 1-day simulation step (shared by UI & Monte Carlo!)
  function simulateOneDay(agents, day, shocks, coopPct, recordEvents) {
    const phase = dayToPhase(day).id;
    const events = [];

    // 1. Apply Historical Shocks if enabled
    if (shocks) {
      if (day === 6) {
        events.push({ text: "OKT. 23. — Kitört a budapesti forradalom! Az ÁVH sokkot kap, a Sajtó és MÁV aktiválódik.", alert: true });
      }
      if (day === 11) {
        agents.forEach((ag) => {
          if (ag.id === "avh") {
            let lost = 0;
            ag.nodes.forEach((n, idx) => {
              if (idx > 2 && n.alive && Math.random() < 0.65) {
                n.alive = false;
                lost++;
              }
            });
            ag.nodesLost += lost;
            events.push({ text: `OKT. 28. — Nagy Imre feloszlatja az ÁVH-t! (${lost} csomópont kiesett / elrejtőzött).`, alert: true });
          }
          if (ag.id === "nemzetorseg") {
            ag.nodes.forEach((n) => (n.alive = true));
            events.push({ text: "OKT. 28. — Megalakul a Forradalmi Honvédelmi Bizottmány és Nemzetőrség — teljes társadalmi aktiválás!", alert: false });
          }
        });
      }
      if (day === 12) {
        events.push({ text: "OKT. 29. 01:23 — A 3. szovjet hadsereg átlépi a záhonyi határt; a MÁV távgépíró azonnali riasztást küld!", alert: true });
      }
      if (day === 17) {
        agents.forEach((ag) => {
          if (ag.id === "nemzetorseg") {
            let lost = 0;
            ag.nodes.forEach((n, idx) => {
              if (idx > 0 && n.alive && Math.random() < 0.5) {
                n.alive = false;
                lost++;
              }
            });
            ag.nodesLost += lost;
            events.push({ text: `NOV. 3. — Tököli KGB-csapda (Szerov letartóztatja Malétert)! A Nemzetőrség vezetése meginog (-${lost} csomópont).`, alert: true });
          }
        });
      }
      if (day === 18) {
        agents.forEach((ag) => {
          if (ag.id === "avh") {
            // KGB-backed rebuild of BM Politikai Nyomozó Főosztály
            let restored = 0;
            ag.nodes.forEach((n) => {
              if (!n.alive && Math.random() < 0.72) {
                n.alive = true;
                restored++;
              }
            });
            events.push({ text: `NOV. 4. — Forgószél hadművelet! KGB-támogatással újjáépül a BM állambiztonság (+${restored} csomópont).`, alert: true });
          }
          if (ag.id === "mav_radio" || ag.id === "nemzetorseg") {
            let lost = 0;
            ag.nodes.forEach((n) => {
              if (n.alive && Math.random() < 0.68) {
                n.alive = false;
                lost++;
              }
            });
            ag.nodesLost += lost;
            events.push({ text: `NOV. 4. — Szovjet páncélosok elfoglalják a csomópontokat: ${ag.svc.short} súlyos veszteséget szenved (-${lost}).`, alert: true });
          }
        });
      }
      if (day === 36) {
        events.push({ text: "NOV. 22. — A KGB a jugoszláv nagykövetség kapuja előtt elrabolja Nagy Imrét; Snagovba szállítás a Securitate segítségével.", alert: true });
      }
    }

    // 2. Daily Intelligence Yield, Counter-Intel Rollups & SIGINT Interceptions
    const packets = [];
    agents.forEach((ag) => {
      const phScores = (ag.svc.phaseOverrides && ag.svc.phaseOverrides[phase]) || ag.svc.scores;
      const ebi = clamp((phScores.embeddedness ?? ag.svc.scores.embeddedness) + (ag.slot.ebiMod || 0), 0, 100);
      const sigint = phScores.sigint ?? ag.svc.scores.sigint;
      const mob = phScores.mobility ?? ag.svc.scores.mobility;
      const mandate = clamp((phScores.mandate ?? ag.svc.scores.mandate) + (ag.slot.mandateMod || 0), 0, 100);

      // Nemzetőrség does not exist before Day 6 (Oct 23)
      if (shocks && ag.id === "nemzetorseg" && day < 6) {
        ag.activeNodes = 0;
        return;
      }

      const aliveNodes = ag.nodes.filter((n) => n.alive);
      ag.activeNodes = aliveNodes.length;
      if (aliveNodes.length === 0) return;

      // Cooperation bonus if an ally is present in the arena
      let coopMult = 1.0;
      if (coopPct > 0) {
        const hasAlly = agents.some((other) => other !== ag && other.activeNodes > 0 && areAllies(ag.id, other.id, day));
        if (hasAlly) coopMult += 0.16 * (coopPct / 100);
      }

      // Equation 1: Daily Verified Intel Yield
      const dailyYield =
        aliveNodes.length * ((0.45 * ebi + 0.3 * sigint + 0.25 * mob) / 100) * coopMult * (0.85 + Math.random() * 0.3);
      ag.intelPoints += dailyYield;

      // Visual signal pulse inside own network
      if (recordEvents && aliveNodes.length > 1) {
        const src = aliveNodes[Math.floor(Math.random() * aliveNodes.length)];
        packets.push({ x1: src.x, y1: src.y, x2: ag.nodes[0].x, y2: ag.nodes[0].y, color: ag.svc.color, type: "intel" });
      }

      // Interactions against rival (non-allied) networks
      agents.forEach((target) => {
        if (target === ag || areAllies(ag.id, target.id, day)) return;
        const tAlive = target.nodes.filter((n) => n.alive);
        if (tAlive.length === 0) return;
        const tPh = (target.svc.phaseOverrides && target.svc.phaseOverrides[phase]) || target.svc.scores;
        const tEbi = clamp((tPh.embeddedness ?? target.svc.scores.embeddedness) + (target.slot.ebiMod || 0), 0, 100);

        // Equation 2: Counter-Intel Rollup (requires mandate > 10)
        if (mandate > 10) {
          const ciPower = ag.svc.networkBlueprint.counterIntel * (mandate / 100);
          const defense = target.svc.networkBlueprint.stealth + target.svc.networkBlueprint.burnResistance + 0.6 * tEbi;
          const pRollup = clamp(0.015 * (ciPower / Math.max(25, defense / 18)), 0, 0.28);
          if (Math.random() < pRollup && tAlive.length > 1) {
            const victimNode = tAlive[tAlive.length - 1];
            victimNode.alive = false;
            target.nodesLost++;
            ag.rollupsScored++;
            if (recordEvents) {
              events.push({ text: `${ag.svc.short} elhárítása felgöngyölített egy ${target.svc.short} csomópontot!`, alert: true });
              packets.push({ x1: ag.center.x, y1: ag.center.y, x2: victimNode.x, y2: victimNode.y, color: "#ff4d6a", type: "attack" });
            }
          }
        }

        // Equation 3: SIGINT Interception
        const pIntercept = 0.22 * Math.max(0, sigint - target.svc.networkBlueprint.crypto) / 100;
        if (Math.random() < pIntercept) {
          ag.intercepts++;
          ag.intelPoints += 3.5;
          if (recordEvents) {
            packets.push({ x1: target.center.x, y1: target.center.y, x2: ag.center.x, y2: ag.center.y, color: "#ffc83c", type: "sigint" });
          }
        }
      });

      // Slight organic recruitment / refugee recovery for high-border networks in Phase IV
      if (day >= 20 && ag.svc.scores.border >= 70 && ag.activeNodes < ag.nodes.length && Math.random() < 0.14) {
        const dead = ag.nodes.find((n) => !n.alive);
        if (dead) dead.alive = true;
      }
    });

    return { events, packets };
  }

  function stepDay() {
    if (state.day >= 42) {
      stopSim();
      logEvent(42, "42 napos ciklus lezárult (nov. 28.). Futtass 100× Monte Carlo elemzést vagy exportálj JSON jelentést!", false);
      return;
    }
    state.day++;
    const { events, packets } = simulateOneDay(state.agents, state.day, state.shocks, state.coopPct, true);
    state.packets = packets;
    events.forEach((e) => logEvent(state.day, e.text, e.alert));
    updateHud();
    renderScoreboard();
    drawCanvas();
    if (state.day >= 42) {
      stopSim();
      const winner = [...state.agents].sort((a, b) => b.intelPoints - a.intelPoints)[0];
      logEvent(42, `VÉGEREDMÉNY: Legmagasabb igazolt hírhozam → ${winner.svc.name} (${winner.intelPoints.toFixed(0)} pont)!`, false);
    }
  }

  function startSim() {
    if (state.running) {
      stopSim();
      return;
    }
    if (state.day >= 42) buildArenaEntities();
    state.running = true;
    const btn = document.getElementById("btn-sim-play");
    if (btn) btn.textContent = "⏸ Szünet";
    const statusEl = document.getElementById("hud-status");
    if (statusEl) statusEl.textContent = "FUTÁS ALATT...";
    const ms = Math.round(420 / state.speed);
    state.timerId = setInterval(stepDay, ms);
  }

  function stopSim() {
    state.running = false;
    if (state.timerId) clearInterval(state.timerId);
    state.timerId = null;
    const btn = document.getElementById("btn-sim-play");
    if (btn) btn.textContent = state.day >= 42 ? "▶ Újraindítás" : "▶ Folytatás";
    const statusEl = document.getElementById("hud-status");
    if (statusEl) statusEl.textContent = state.day >= 42 ? "BEFEJEZVE" : "SZÜNETELTETVE";
  }

  function updateHud() {
    const dayEl = document.getElementById("hud-day");
    const dateEl = document.getElementById("hud-date");
    const phEl = document.getElementById("hud-phase-pill");
    if (dayEl) dayEl.textContent = `${state.day} / 42`;
    if (dateEl) dateEl.textContent = dayToDateStr(state.day);
    if (phEl) phEl.textContent = dayToPhase(state.day).label;
  }

  function renderScoreboard() {
    const el = document.getElementById("inc-scoreboard");
    if (!el) return;
    const sorted = [...state.agents].sort((a, b) => b.intelPoints - a.intelPoints);
    el.innerHTML = sorted
      .map((ag, idx) => {
        const survPct = Math.round((ag.nodes.filter((n) => n.alive).length / ag.nodes.length) * 100);
        return `
          <article class="inc-score-card" style="border-top-color:${ag.svc.color};">
            <div style="display:flex; justify-content:space-between; align-items:center;">
              <span class="mono-label" style="color:var(--color-steel);">#${idx + 1} · ${ag.svc.blocLabel}</span>
              <span class="mono-label" style="color:${ag.svc.color};">TÚLÉLÉS ${survPct}%</span>
            </div>
            <h4 style="font-size:16px; margin:6px 0 10px; color:#fff;">${ag.svc.short}</h4>
            <div style="display:grid; grid-template-columns:1fr 1fr; gap:8px; font-family:var(--font-mono); font-size:11.5px;">
              <div><span style="color:var(--color-steel);">Hírhozam:</span><br/><strong style="font-size:15px; color:#ffc83c;">${ag.intelPoints.toFixed(0)}</strong></div>
              <div><span style="color:var(--color-steel);">Aktív csomópont:</span><br/><strong style="font-size:15px;">${ag.nodes.filter((n) => n.alive).length}/${ag.nodes.length}</strong></div>
              <div><span style="color:var(--color-steel);">Lehallgatás:</span> <strong>${ag.intercepts}</strong></div>
              <div><span style="color:var(--color-steel);">Felgöngyölítés:</span> <strong style="color:#f499a7;">${ag.rollupsScored}</strong></div>
            </div>
          </article>`;
      })
      .join("");
  }

  function drawCanvas() {
    if (!ctx) return;
    const W = canvas.width;
    const H = canvas.height;
    ctx.clearRect(0, 0, W, H);

    // Background tactical grid
    ctx.fillStyle = "#070709";
    ctx.fillRect(0, 0, W, H);
    ctx.strokeStyle = "rgba(255,255,255,0.05)";
    ctx.lineWidth = 1;
    for (let x = 0; x < W; x += 45) {
      ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, H); ctx.stroke();
    }
    for (let y = 0; y < H; y += 45) {
      ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(W, y); ctx.stroke();
    }

    // Draw alliance lines between allied hubs
    for (let i = 0; i < state.agents.length; i++) {
      for (let j = i + 1; j < state.agents.length; j++) {
        const a = state.agents[i];
        const b = state.agents[j];
        if (areAllies(a.id, b.id, state.day) && state.coopPct > 0) {
          ctx.save();
          ctx.setLineDash([6, 5]);
          ctx.strokeStyle = "rgba(142, 160, 119, 0.45)";
          ctx.lineWidth = 2;
          ctx.beginPath();
          ctx.moveTo(a.center.x, a.center.y);
          ctx.lineTo(b.center.x, b.center.y);
          ctx.stroke();
          ctx.restore();
        }
      }
    }

    // Draw each network's internal mesh + nodes
    state.agents.forEach((ag) => {
      const hub = ag.nodes[0];
      // Zone halo
      ctx.beginPath();
      ctx.arc(ag.center.x, ag.center.y, 116, 0, Math.PI * 2);
      ctx.strokeStyle = `${ag.svc.color}33`;
      ctx.lineWidth = 1;
      ctx.stroke();

      // Edges
      ag.nodes.forEach((n, idx) => {
        if (idx === 0) return;
        ctx.beginPath();
        ctx.moveTo(hub.x, hub.y);
        ctx.lineTo(n.x, n.y);
        ctx.strokeStyle = n.alive ? `${ag.svc.color}55` : "rgba(255,255,255,0.06)";
        ctx.lineWidth = n.alive ? 1.2 : 0.7;
        ctx.stroke();
      });

      // Nodes
      ag.nodes.forEach((n) => {
        ctx.beginPath();
        ctx.arc(n.x, n.y, n.isHub ? 9 : 4.5, 0, Math.PI * 2);
        if (n.alive) {
          ctx.fillStyle = ag.svc.color;
          ctx.fill();
          ctx.strokeStyle = "#ffffff";
          ctx.lineWidth = n.isHub ? 2 : 0.9;
          ctx.stroke();
        } else {
          ctx.fillStyle = "#24161a";
          ctx.fill();
          ctx.strokeStyle = "#861d2c";
          ctx.lineWidth = 1;
          ctx.stroke();
        }
      });

      // Network Label
      ctx.font = "600 12px 'IBM Plex Mono', monospace";
      ctx.fillStyle = "#ffffff";
      ctx.textAlign = "center";
      ctx.fillText(`${ag.svc.short} (${ag.nodes.filter((n) => n.alive).length}/${ag.nodes.length})`, ag.center.x, ag.center.y - 122);
    });

    // Draw active daily packets (attacks / intercepts / intel pulses)
    state.packets.forEach((pk) => {
      ctx.save();
      ctx.strokeStyle = pk.color;
      ctx.lineWidth = pk.type === "attack" ? 2.4 : 1.5;
      if (pk.type === "sigint") ctx.setLineDash([3, 3]);
      ctx.beginPath();
      ctx.moveTo(pk.x1, pk.y1);
      ctx.lineTo(pk.x2, pk.y2);
      ctx.stroke();
      ctx.restore();
    });
  }

  // --------------------------------------------------------------------------
  // 100-ITERATION MONTE CARLO ENGINE
  // --------------------------------------------------------------------------
  function runMonteCarlo() {
    const N = 100;
    const stats = state.slots.map((slot) => ({
      svc: getService(slot.id),
      wins: 0,
      yields: [],
      survivals: [],
      rollups: []
    }));

    for (let iter = 0; iter < N; iter++) {
      const simAgents = state.slots.map((slot, idx) => {
        const svc = getService(slot.id);
        const total = clamp(svc.networkBlueprint.nodes + (slot.nodesMod || 0), 3, 28);
        return {
          slotIdx: idx,
          id: svc.id,
          svc,
          slot,
          center: { x: 0, y: 0 },
          nodes: Array.from({ length: total }, (_, i) => ({ alive: true, isHub: i === 0, x: 0, y: 0 })),
          intelPoints: 0,
          intercepts: 0,
          rollupsScored: 0,
          nodesLost: 0,
          activeNodes: total
        };
      });

      for (let d = 1; d <= 42; d++) {
        simulateOneDay(simAgents, d, state.shocks, state.coopPct, false);
      }

      let bestIdx = 0;
      simAgents.forEach((ag, idx) => {
        if (ag.intelPoints > simAgents[bestIdx].intelPoints) bestIdx = idx;
        stats[idx].yields.push(ag.intelPoints);
        stats[idx].survivals.push((ag.nodes.filter((n) => n.alive).length / ag.nodes.length) * 100);
        stats[idx].rollups.push(ag.rollupsScored);
      });
      stats[bestIdx].wins++;
    }

    const mcEl = document.getElementById("mc-results");
    if (!mcEl) return;
    mcEl.innerHTML = stats
      .sort((a, b) => b.wins - a.wins)
      .map((st) => {
        const sortedY = [...st.yields].sort((a, b) => a - b);
        const meanY = sortedY.reduce((a, b) => a + b, 0) / N;
        const p10 = sortedY[Math.floor(N * 0.1)];
        const p90 = sortedY[Math.floor(N * 0.9)];
        const meanSurv = st.survivals.reduce((a, b) => a + b, 0) / N;
        const meanRoll = st.rollups.reduce((a, b) => a + b, 0) / N;
        return `
          <article class="inc-score-card" style="border-top-color:${st.svc.color};">
            <span class="mono-label" style="color:${st.svc.color};">${st.svc.blocLabel}</span>
            <h4 style="font-size:17px; margin:6px 0 10px;">${st.svc.name}</h4>
            <div style="font-family:var(--font-mono); font-size:12px; display:flex; flex-direction:column; gap:6px;">
              <div>Dominancia-arány: <strong style="color:#ffc83c; font-size:15px;">${st.wins}%</strong> (${st.wins}/100)</div>
              <div>Átlagos 42n hírhozam: <strong>${meanY.toFixed(0)} pt</strong></div>
              <div style="color:var(--color-steel); font-size:11px;">80%-os sáv: [${p10.toFixed(0)} – ${p90.toFixed(0)}]</div>
              <div>Átlagos túlélés (nov. 28.): <strong>${meanSurv.toFixed(1)}%</strong></div>
              <div>Átlagos felgöngyölítés: <strong style="color:#f499a7;">${meanRoll.toFixed(1)}</strong></div>
            </div>
          </article>`;
      })
      .join("");
  }

  // --------------------------------------------------------------------------
  // UI CONTROLS RENDERING
  // --------------------------------------------------------------------------
  function renderScenarioBar() {
    const row = document.getElementById("inc-scenario-row");
    const desc = document.getElementById("inc-scenario-desc");
    if (!row) return;
    row.innerHTML = SCENARIOS.map(
      (sc) => `<button type="button" class="preset-btn ${state.scenarioId === sc.id ? "is-active" : ""}" data-sc-id="${sc.id}">${sc.label}</button>`
    ).join("");
    const active = SCENARIOS.find((s) => s.id === state.scenarioId) || SCENARIOS[0];
    if (desc) desc.textContent = active.desc;

    row.querySelectorAll("[data-sc-id]").forEach((btn) => {
      btn.addEventListener("click", () => {
        stopSim();
        const sc = SCENARIOS.find((x) => x.id === btn.dataset.scId);
        if (!sc) return;
        state.scenarioId = sc.id;
        state.slots = JSON.parse(JSON.stringify(sc.slots));
        state.shocks = sc.shocks;
        const chk = document.getElementById("env-shocks");
        if (chk) chk.checked = sc.shocks;
        renderScenarioBar();
        renderSlots();
        buildArenaEntities();
      });
    });
  }

  function renderSlots() {
    const container = document.getElementById("inc-slots-container");
    if (!container) return;
    container.innerHTML = state.slots
      .map((slot, idx) => {
        const svc = getService(slot.id);
        const opts = M.services.map((s) => `<option value="${s.id}" ${s.id === slot.id ? "selected" : ""}>${s.name}</option>`).join("");
        return `
          <div class="inc-slot-card" style="border-left:3px solid ${svc.color};">
            <div class="inc-slot-head">
              <span class="mono-label" style="color:${svc.color};">HÁLÓZAT #${idx + 1}</span>
              ${state.slots.length > 2 ? `<button type="button" class="inc-btn" data-remove-slot="${idx}" style="padding:2px 7px; font-size:10px;">✕</button>` : ""}
            </div>
            <select class="comp-select" style="width:100%; margin-bottom:10px; font-size:12.5px;" data-slot-select="${idx}">${opts}</select>
            <label class="sim-slider-row" style="margin-bottom:6px;">
              <div class="sim-slider-head"><span>Csomópont módosító</span><span class="sim-val">${slot.nodesMod >= 0 ? "+" : ""}${slot.nodesMod}</span></div>
              <input type="range" min="-8" max="15" step="1" value="${slot.nodesMod}" data-slot-mod="${idx}:nodesMod" />
            </label>
            <label class="sim-slider-row" style="margin-bottom:6px;">
              <div class="sim-slider-head"><span>Beágyazottság (EBI) módosító</span><span class="sim-val">${slot.ebiMod >= 0 ? "+" : ""}${slot.ebiMod}</span></div>
              <input type="range" min="-30" max="60" step="5" value="${slot.ebiMod}" data-slot-mod="${idx}:ebiMod" />
            </label>
            <label class="sim-slider-row">
              <div class="sim-slider-head"><span>Mandátum módosító</span><span class="sim-val">${slot.mandateMod >= 0 ? "+" : ""}${slot.mandateMod}</span></div>
              <input type="range" min="-40" max="60" step="5" value="${slot.mandateMod}" data-slot-mod="${idx}:mandateMod" />
            </label>
          </div>`;
      })
      .join("");

    container.querySelectorAll("[data-slot-select]").forEach((sel) => {
      sel.addEventListener("change", () => {
        stopSim();
        state.slots[Number(sel.dataset.slotSelect)].id = sel.value;
        renderSlots();
        buildArenaEntities();
      });
    });

    container.querySelectorAll("[data-slot-mod]").forEach((inp) => {
      inp.addEventListener("input", () => {
        stopSim();
        const [idxStr, key] = inp.dataset.slotMod.split(":");
        state.slots[Number(idxStr)][key] = Number(inp.value);
        renderSlots();
        buildArenaEntities();
      });
    });

    container.querySelectorAll("[data-remove-slot]").forEach((btn) => {
      btn.addEventListener("click", () => {
        stopSim();
        state.slots.splice(Number(btn.dataset.removeSlot), 1);
        renderSlots();
        buildArenaEntities();
      });
    });
  }

  function exportJsonReport() {
    const payload = {
      exportedAt: new Date().toISOString(),
      scenario: state.scenarioId,
      dayReached: state.day,
      historicalShocks: state.shocks,
      cooperationBonusPct: state.coopPct,
      networks: state.agents.map((a) => ({
        id: a.id,
        name: a.svc.name,
        bloc: a.svc.bloc,
        intelYield: Number(a.intelPoints.toFixed(2)),
        activeNodes: a.nodes.filter((n) => n.alive).length,
        totalNodes: a.nodes.length,
        intercepts: a.intercepts,
        rollupsScored: a.rollupsScored,
        nodesLost: a.nodesLost
      })),
      recentEvents: state.eventsLog.slice(0, 30)
    };
    const blob = new Blob([JSON.stringify(payload, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `1956-incubator-report-${state.scenarioId}-day${state.day}.json`;
    a.click();
    URL.revokeObjectURL(url);
  }

  function init() {
    renderScenarioBar();
    renderSlots();
    buildArenaEntities();

    document.getElementById("btn-sim-play")?.addEventListener("click", startSim);
    document.getElementById("btn-sim-step")?.addEventListener("click", () => { stopSim(); stepDay(); });
    document.getElementById("btn-sim-reset-arena")?.addEventListener("click", () => { stopSim(); buildArenaEntities(); });
    document.getElementById("btn-mc-run")?.addEventListener("click", runMonteCarlo);
    document.getElementById("btn-export-json")?.addEventListener("click", exportJsonReport);

    document.getElementById("btn-add-slot")?.addEventListener("click", () => {
      if (state.slots.length >= 4) return;
      stopSim();
      const used = new Set(state.slots.map((s) => s.id));
      const next = M.services.find((s) => !used.has(s.id)) || M.services[0];
      state.slots.push({ id: next.id, nodesMod: 0, ebiMod: 0, mandateMod: 0 });
      renderSlots();
      buildArenaEntities();
    });

    document.getElementById("env-shocks")?.addEventListener("change", (e) => {
      state.shocks = e.target.checked;
      const lbl = document.getElementById("env-shocks-lbl");
      if (lbl) lbl.textContent = state.shocks ? "BEKAPCSOLVA" : "KIKAPCSOLVA (Tiszta modell)";
    });

    document.getElementById("env-coop")?.addEventListener("input", (e) => {
      state.coopPct = Number(e.target.value);
      const lbl = document.getElementById("env-coop-lbl");
      if (lbl) lbl.textContent = `${state.coopPct}%`;
      drawCanvas();
    });

    document.getElementById("env-speed")?.addEventListener("input", (e) => {
      state.speed = Number(e.target.value);
      const lbl = document.getElementById("env-speed-lbl");
      if (lbl) lbl.textContent = `${state.speed.toFixed(1)}×`;
      if (state.running) { stopSim(); startSim(); }
    });
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
  else init();
})();
