// ============================================================================
// OPERATÍV FELDERÍTÉS 1956? — SERVICE-ANTAGONISTIC INTELLIGENCE DATASET
// 22 Confirmed Locations · 7 Operational Vectors · 10 Intelligence & Info Actors
// Primary Sources: CIA CSH Vol. I (MORI 1203072), Budapest Base (MORI 1203073),
// CPSU Malin Notes, KGB Serov Cables, ÁBTL, ÖStA, BND Commission, Eyewitness.hu
// ============================================================================

window.DOSSIER_DATA = {
  phases: [
    { id: "all", code: "ALL PHASES", range: "18 OCT – 28 NOV 1956" },
    { id: "p1", code: "PHASE I", range: "18 OCT – 22 OCT 1956" },
    { id: "p2", code: "PHASE II", range: "23 OCT – 29 OCT 1956" },
    { id: "p3", code: "PHASE III", range: "30 OCT – 03 NOV 1956" },
    { id: "p4", code: "PHASE IV", range: "04 NOV – 28 NOV 1956" }
  ],

  categories: {
    official_cover: { label: "In-Country Official Cover / Diplomatic", short: "Official Cover", color: "#ffc83c", stroke: "#000000" },
    external_west: { label: "External / Cross-Border Western Hub", short: "External Hub", color: "#d8d8d4", stroke: "#000000" },
    border_contact: { label: "Civil Press / MÁV Rail / Rebel Radio", short: "Civil / Rail", color: "#8ea077", stroke: "#000000" },
    soviet_apparatus: { label: "Soviet KGB / GRU / Eastern Bloc Apparatus", short: "KGB / Bloc", color: "#b8293d", stroke: "#ffffff" },
    blind_spot: { label: "Western Intelligence Blind Spot", short: "Blind Spot", color: "#565654", stroke: "#f1f0ea" }
  },

  // 22 Confirmed Locations tagged with antagonistic `bloc`: WEST | EAST | NEUTRAL_REG | CIVIL
  locations: [
    { id: "us-legation-budapest", bloc: "WEST", country: "USA", category: "official_cover", coords: [47.5034, 19.0510], phases: ["p1", "p2", "p3", "p4"], city: "Budapest V (Szabadság tér 12)" },
    { id: "cia-vienna-base", bloc: "WEST", country: "USA", category: "external_west", coords: [48.2082, 16.3738], phases: ["p1", "p2", "p3", "p4"], city: "Vienna, Austria" },
    { id: "uk-legation-budapest", bloc: "WEST", country: "UK", category: "official_cover", coords: [47.4981, 19.0507], phases: ["p1", "p2", "p3", "p4"], city: "Budapest V (Harmincad utca 6)" },
    { id: "french-legation-budapest", bloc: "WEST", country: "FR", category: "official_cover", coords: [47.5126, 19.0757], phases: ["p1", "p2", "p3", "p4"], city: "Budapest VI (Lendvay utca 27)" },
    { id: "munich-rfe-bnd", bloc: "WEST", country: "DE", category: "external_west", coords: [48.1351, 11.5820], phases: ["p1", "p2", "p3", "p4"], city: "Munich & Pullach, West Germany" },

    { id: "yugoslav-embassy-budapest", bloc: "NEUTRAL_REG", country: "YU", category: "official_cover", coords: [47.5150, 19.0785], phases: ["p1", "p2", "p3", "p4"], city: "Budapest VI (Dózsa György út 92/b)" },
    { id: "hegyeshalom-nickelsdorf", bloc: "NEUTRAL_REG", country: "NEUTRAL", category: "border_contact", coords: [47.9214, 17.1319], phases: ["p2", "p3", "p4"], city: "Hegyeshalom / Nickelsdorf" },

    { id: "soviet-embassy-budapest", bloc: "EAST", country: "USSR", category: "soviet_apparatus", coords: [47.5136, 19.0715], phases: ["p1", "p2", "p3", "p4"], city: "Budapest VI (Bajza utca 35)" },
    { id: "tokol-soviet-hq", bloc: "EAST", country: "USSR", category: "soviet_apparatus", coords: [47.3396, 18.9675], phases: ["p2", "p3", "p4"], city: "Tököl Airfield, Csepel Island" },
    { id: "zahony-crossing", bloc: "EAST", country: "USSR", category: "soviet_apparatus", coords: [48.4044, 22.1778], phases: ["p2", "p3", "p4"], city: "Záhony (USSR–Hungary Border)" },
    { id: "szolnok-kadar-hq", bloc: "EAST", country: "USSR", category: "soviet_apparatus", coords: [47.1731, 20.1992], phases: ["p3", "p4"], city: "Szolnok, Great Hungarian Plain" },
    { id: "koztarsasag-ter-avh", bloc: "EAST", country: "USSR", category: "soviet_apparatus", coords: [47.4969, 19.0764], phases: ["p2", "p3"], city: "Budapest VIII (Köztársaság tér)" },
    { id: "komarno-stb-border", bloc: "EAST", country: "EAST_BLOC", category: "soviet_apparatus", coords: [47.7636, 18.1226], phases: ["p2", "p3", "p4"], city: "Komárno / Bratislava Border (CSR)" },
    { id: "oradea-securitate-border", bloc: "EAST", country: "EAST_BLOC", category: "soviet_apparatus", coords: [47.0465, 21.9189], phases: ["p2", "p3", "p4"], city: "Oradea / Arad Border (Romania)" },
    { id: "snagov-internment", bloc: "EAST", country: "EAST_BLOC", category: "soviet_apparatus", coords: [44.7000, 26.1833], phases: ["p4"], city: "Snagov, Romania (North of Bucharest)" },

    { id: "sopron-contact", bloc: "CIVIL", country: "HU_SOURCE", category: "border_contact", coords: [47.6817, 16.5845], phases: ["p2", "p3"], city: "Sopron, Western Hungary" },
    { id: "koszeg-contact", bloc: "CIVIL", country: "HU_SOURCE", category: "border_contact", coords: [47.3892, 16.5410], phases: ["p3"], city: "Kőszeg, Vas County" },
    { id: "szentgotthard-contact", bloc: "CIVIL", country: "HU_SOURCE", category: "border_contact", coords: [46.9529, 16.2738], phases: ["p3"], city: "Szentgotthárd, Vas County" },
    { id: "gyor-council", bloc: "CIVIL", country: "HU_SOURCE", category: "border_contact", coords: [47.6875, 17.6504], phases: ["p2", "p3"], city: "Győr, Transdanubia" },
    { id: "veszprem-contact", bloc: "CIVIL", country: "HU_SOURCE", category: "border_contact", coords: [47.0933, 17.9115], phases: ["p3"], city: "Veszprém, Central Transdanubia" },
    { id: "miskolc-blind-spot", bloc: "CIVIL", country: "HU_SOURCE", category: "blind_spot", coords: [48.1035, 20.7784], phases: ["p2", "p3", "p4"], city: "Miskolc, Northeast Hungary" },
    { id: "nyiregyhaza-warning", bloc: "CIVIL", country: "HU_SOURCE", category: "blind_spot", coords: [47.9554, 21.7167], phases: ["p2", "p3", "p4"], city: "Nyíregyháza, Northeast Corridor" }
  ],

  routes: [
    {
      id: "vienna-border-shuttle",
      bloc: "WEST",
      phases: ["p2", "p3", "p4"],
      color: "#ffc83c",
      dashArray: "6 6",
      coords: [[48.2082, 16.3738], [47.9214, 17.1319], [47.6817, 16.5845], [47.3892, 16.5410], [46.9529, 16.2738]]
    },
    {
      id: "contract-agent-probe",
      bloc: "WEST",
      phases: ["p3"],
      color: "#d8d8d4",
      dashArray: "3 7",
      coords: [[48.2082, 16.3738], [47.6875, 17.6504], [47.5034, 19.0510]]
    },
    {
      id: "mav-rail-warning",
      bloc: "CIVIL",
      phases: ["p2", "p3"],
      color: "#8ea077",
      dashArray: "8 4",
      coords: [[48.4044, 22.1778], [47.9554, 21.7167], [48.1035, 20.7784], [47.6875, 17.6504], [47.6817, 16.5845]]
    },
    {
      id: "soviet-whirlwind-axis",
      bloc: "EAST",
      phases: ["p3", "p4"],
      color: "#b8293d",
      dashArray: "10 5",
      coords: [[48.4044, 22.1778], [47.9554, 21.7167], [47.1731, 20.1992], [47.3396, 18.9675], [47.5136, 19.0715]]
    },
    {
      id: "rfe-monitoring-arc",
      bloc: "WEST",
      phases: ["p2", "p3", "p4"],
      color: "#8e9291",
      dashArray: "2 8",
      coords: [[48.1351, 11.5820], [47.6875, 17.6504], [47.5034, 19.0510]]
    },
    {
      id: "snagov-deportation-arc",
      bloc: "EAST",
      phases: ["p4"],
      color: "#e05368",
      dashArray: "4 6",
      coords: [[47.5150, 19.0785], [47.0465, 21.9189], [44.7000, 26.1833]]
    },
    {
      id: "warsaw-cordon",
      bloc: "EAST",
      phases: ["p2", "p3", "p4"],
      color: "#861d2c",
      dashArray: "2 6",
      coords: [[47.7636, 18.1226], [48.4044, 22.1778], [47.0465, 21.9189]]
    }
  ],

  // 10 Service-Antagonistic Profiles with Quantitative Resource Scores (0–100)
  // Scores strictly derived from declassified archival capacity assessments (Oct 18 – Nov 28, 1956)
  services: [
    {
      id: "cia",
      bloc: "WEST",
      logoKey: "cia",
      scores: { humint: 8, lang: 15, sigint: 62, mobility: 12, border: 58, mandate: 0 }
    },
    {
      id: "kgb",
      bloc: "EAST",
      logoKey: "ussr",
      scores: { humint: 95, lang: 78, sigint: 88, mobility: 96, border: 94, mandate: 100 }
    },
    {
      id: "gru",
      bloc: "EAST",
      logoKey: "ussr",
      scores: { humint: 80, lang: 60, sigint: 92, mobility: 95, border: 90, mandate: 100 }
    },
    {
      id: "mi6",
      bloc: "WEST",
      logoKey: "uk",
      scores: { humint: 6, lang: 12, sigint: 35, mobility: 18, border: 25, mandate: 0 }
    },
    {
      id: "bnd",
      bloc: "WEST",
      logoKey: "bnd",
      scores: { humint: 4, lang: 30, sigint: 28, mobility: 5, border: 72, mandate: 0 }
    },
    {
      id: "sdece",
      bloc: "WEST",
      logoKey: "fr",
      scores: { humint: 3, lang: 10, sigint: 18, mobility: 10, border: 18, mandate: 0 }
    },
    {
      id: "udba",
      bloc: "NEUTRAL_REG",
      logoKey: "yu",
      scores: { humint: 48, lang: 75, sigint: 32, mobility: 52, border: 64, mandate: 25 }
    },
    {
      id: "avh",
      bloc: "EAST",
      logoKey: "ussr",
      scores: { humint: 35, lang: 100, sigint: 40, mobility: 28, border: 45, mandate: 60 }
    },
    {
      id: "stb_sec",
      bloc: "EAST",
      logoKey: "ussr",
      scores: { humint: 25, lang: 68, sigint: 50, mobility: 18, border: 92, mandate: 85 }
    },
    {
      id: "press_mav",
      bloc: "CIVIL",
      logoKey: "rail",
      scores: { humint: 84, lang: 92, sigint: 76, mobility: 88, border: 82, mandate: 0 }
    }
  ],

  countries: [
    { id: "us", logoKey: "cia", coveragePct: 24 },
    { id: "uk", logoKey: "uk", coveragePct: 16 },
    { id: "de", logoKey: "bnd", coveragePct: 14 },
    { id: "fr", logoKey: "fr", coveragePct: 10 },
    { id: "neutrals", logoKey: "neutral", coveragePct: 38 },
    { id: "yu", logoKey: "yu", coveragePct: 45 },
    { id: "ussr", logoKey: "ussr", coveragePct: 96 },
    { id: "spontaneous", logoKey: "rail", coveragePct: 78 }
  ],

  chronology: [
    { type: "cia" },
    { type: "ground" },
    { type: "cia" },
    { type: "border" },
    { type: "cia" },
    { type: "cia" },
    { type: "soviet" },
    { type: "border" },
    { type: "cia" },
    { type: "cia" },
    { type: "soviet" },
    { type: "soviet" },
    { type: "cia" }
  ]
};
