// ============================================================================
// OPERATÍV FELDERÍTÉS 1956? — v3.1 QUANTITATIVE METRICS, EMBEDDEDNESS (EBI),
// 15 SEPARATED SERVICES (INCL. ALL 3 HUNGARIAN SERVICES), 4-PHASE TEMPORAL
// MODEL, HUNGARIAN COOPERATION MATRIX, RESOURCES, STANDING INTEREST & FAQ
// ============================================================================
// Every service is taken completely separately (15 distinct actors):
//   WEST (4): CIA, MI6, BND, SDECE
//   EASTERN BLOC EXTERNAL (4): KGB, GRU, StB, Securitate
//   HUNGARIAN STATE & REVOLUTIONARY SERVICES (3): ÁVH→BM, MNVK-2, Nemzetőrség/FHB
//   NEUTRAL & REGIONAL (2): UDBA, Osztrák Staatspolizei & Semlegesek
//   CIVIL / SPONTANEOUS OPEN NETWORKS (2): Nemzetközi Sajtó, MÁV & Szabad Rádiók
// ============================================================================

window.INTEL1956_METRICS = {
  meta: {
    version: "3.1.0",
    windowDays: 42,
    windowLabel: "1956. okt. 18. – nov. 28. (42 nap · 4 időfázis)",
    cpiFactor1956To2026: 11.6,
    authorNote:
      "Minden 0–100 index, 4-fázisú időbeli pálya, magyar szolgálati együttműködési fokozat és erőforrás-becslés explicit definíción és levéltári forrásokon alapul; a vitatható szakirodalmi paraméterek a Parametrikus Szimulátorban valós időben állíthatók."
  },

  // --------------------------------------------------------------------------
  // 0. FOUR HISTORICAL TIME PHASES (FOR DYNAMIC TEMPORAL MODELING)
  // --------------------------------------------------------------------------
  timePhases: [
    {
      id: "all",
      code: "TELJES 42 NAP",
      range: "1956. okt. 18. – nov. 28.",
      title: "Teljes válságablak (súlyozott átlag)",
      summary: "A 42 napos időszak összesített levéltári profilja a forradalom előtti alaphelyzettől a megtorlás kezdetéig."
    },
    {
      id: "p1",
      code: "I. FÁZIS",
      range: "Okt. 18. – Okt. 22.",
      title: "Előzmény: ÁVH–KGB szimbiózis, nyugati vakság",
      summary: "Az ÁVH és az MNVK-2 teljes szovjet (KGB/GRU) tanácsadói irányítás alatt működik; a nyugati szolgálatoknál Magyarország az utolsó előtti prioritáson áll; a MÁV és sajtó békebeli üzemben van."
    },
    {
      id: "p2",
      code: "II. FÁZIS",
      range: "Okt. 23. – Okt. 29.",
      title: "Kitörés és állambiztonsági sokk",
      summary: "Az ÁVH és az MDP összeomlik, a KGB/GRU első bevetése meglepett és koordinálatlan, az MNVK-2 megbénul és kettészakad; a budapesti sajtó és a szabad rádiók átveszik az információs vezető szerepet, okt. 29. 01:23-kor a MÁV jelzi Záhonynál az új szovjet hadsereget."
    },
    {
      id: "p3",
      code: "III. FÁZIS",
      range: "Okt. 30. – Nov. 3.",
      title: "ÁVH-feloszlatás, Nemzetőrség/FHB csúcsa és Tököl",
      summary: "Az ÁVH hivatalosan feloszlik (Köztársaság tér okt. 30.), rövid 5 napra megalakul a Forradalmi Honvédelmi Bizottmány és Nemzetőrség (Maléter, Király, Kopácsi). A CIA ~7 határmenti beszélővel tapogatózik, a MÁV teljes riasztást ad, de nov. 3-án Szerov Tökölön lecsap."
    },
    {
      id: "p4",
      code: "IV. FÁZIS",
      range: "Nov. 4. – Nov. 28.",
      title: "Forgószél, KGB–BM újjáépítés és menekült-kikérdezés",
      summary: "17 szovjet hadosztály elfoglalja az országot. A Nemzetőrség és a MÁV-riasztási lánc megszűnik; a KGB irányításával a BM Politikai Nyomozó Főosztály és az újjászervezett MNVK-2 azonnal szoros együttműködésbe lép a Securitate-val (Snagov) és az StB-vel (határzár). A CIA/BND/Ausztria átáll a 200 000 menekült kikérdezésére."
    }
  ],

  // --------------------------------------------------------------------------
  // 1. 10 EXPLICITLY DEFINED OPERATIONAL DIMENSIONS (WITH RUBRICS & FORMULAS)
  // --------------------------------------------------------------------------
  dimensions: [
    {
      id: "humint",
      code: "D01",
      short: "HUMINT",
      name: "Belföldi HUMINT kapacitás",
      defaultWeight: 15,
      category: "collection",
      formula: "HUMINT = min(100, 100 · ln(1 + N_aktív_forrás) / ln(1 + 500) · minőségi_tényező)",
      definition:
        "Az adott fázisban Magyarország területén ténylegesen működő, tartótiszt által irányított vagy közvetlen helyszíni emberi források (ügynökök, informátorok, rezidens tisztek, helyszíni tudósítók) aktív hálózati kapacitása.",
      rubric: {
        r0: "0–10: 0–1 belföldi tiszt, nulla aktív ügynökhálózat (pl. CIA, MI6, BND, SDECE).",
        r50: "40–65: Részleges politikai/katonai vagy átmenetileg sérült belső hálózat (pl. UDBA, kettészakadt MNVK-2, okt. 30–nov. 3. Nemzetőrség).",
        r100: "80–100: Több száz aktív tiszt és országos/fővárosi emberi jelentőhálózat (pl. KGB, GRU, budapesti sajtó, MÁV, ill. okt. 23. előtti ÁVH)."
      },
      sourceBasis: "CIA CSH Vol. I (MORI 1203072), MORI 1203073, ÁBTL, HM HIM (MNVK-2), KGB Szerov-táviratok."
    },
    {
      id: "embeddedness",
      code: "D02",
      short: "Beágyazottság (EBI)",
      name: "Társadalmi és intézményi beágyazottság (EBI)",
      defaultWeight: 16,
      category: "structural",
      formula: "EBI = E_előzetes(0–30) + E_hozzáférés(0–25) + E_nyelv_kultúra(0–25) + E_sokkállóság(0–20)",
      definition:
        "A szolgálat vagy információs hálózat előzetes, válság előtti beépültsége a magyar társadalomba, államapparátusba vagy infrastruktúrába. Négy additív almutatóból áll össze (0–100), és kvantifikálja az „Előzetes Hálózati Kényszer” törvényét.",
      rubric: {
        r0: "0–15: Külső megfigyelő, válság előtt nincs élő helyi struktúrája; krízisben improvizál.",
        r50: "40–65: Részleges kétnyelvű vagy intézményi beágyazottság (UDBA, StB, Securitate, MNVK-2 katonai hálózata).",
        r100: "80–100: Mély, évek alatt felépített helyi vagy infrastrukturális jelenlét (KGB tanácsadói rendszer, MÁV vasúti törzsállomány)."
      },
      sourceBasis: "Kvantifikált kompozit mutató (lásd EBI-lebontás és publikáció 4. fejezet)."
    },
    {
      id: "lang",
      code: "D03",
      short: "Nyelvi kompetencia",
      name: "Magyar nyelvi és kulturális kompetencia",
      defaultWeight: 9,
      category: "structural",
      formula: "LANG = 100 · (anyanyelvi/folyékony magyar operatív arány × tolmácsmentes feldolgozási sebesség)",
      definition:
        "A közvetlenül magyarul értő, olvasó, lehallgató és kérdező munkatársak aránya. Tolmácsfüggőség esetén a jelentési lánc torzul és lelassul.",
      rubric: {
        r0: "0–20: 0–1 magyarul beszélő operatív tiszt, erős tolmácsfüggőség (SDECE, MI6, CIA okt. 23.).",
        r50: "45–75: Kétnyelvű kisebbségi vagy összekötő állomány elérhető (UDBA, StB, Securitate, KGB kárpátaljai/ÁVH tisztek).",
        r100: "90–100: Anyanyelvi magyar állomány (ÁVH/BM, MNVK-2, Nemzetőrség, MÁV vasutasok)."
      },
      sourceBasis: "CSH Vol. I pp. III-1–3; CNSAS; ABS/ÚPN; ÁBTL; HM HIM."
    },
    {
      id: "sigint",
      code: "D04",
      short: "SIGINT & Tech",
      name: "Technikai felderítés, SIGINT és hírközlés",
      defaultWeight: 10,
      category: "collection",
      formula: "SIGINT = 0.4·Rádiólehallgatás + 0.3·Rejtjeles_összeköttetés + 0.3·Hírközlési_redundancia",
      definition:
        "Rövidhullámú és katonai rádiófigyelés, lehallgatás, távgépíró/TELEX-hozzáférés, rejtjelezett diplomáciai vagy katonai kommunikáció, illetve műszaki felderítés.",
      rubric: {
        r0: "0–25: Akadozó diplomáciai távíró, nincs saját rádiófigyelő vagy redundáns csatorna (SDECE, rögtönzött Nemzetőrség).",
        r50: "45–75: Működő külső rádiófigyelés, katonai lehallgatás vagy távgépíró-hálózat (CIA+RFE, MNVK-2 rádiófelderítés, MÁV, StB).",
        r100: "85–100: Katonai SIGINT, légi/rádió felderítés, dedikált rejtjeles kremli vonalak (GRU, KGB)."
      },
      sourceBasis: "CSH Vol. I pp. III-23–24; GRU/TsAMO; HM HIM; RFE Griffith-jelentés."
    },
    {
      id: "mobility",
      code: "D05",
      short: "Mozgástér",
      name: "Térbeli és budapesti fizikai mozgástér",
      defaultWeight: 10,
      category: "operations",
      formula: "MOB = 0.6·Budapesti_utcai_hozzáférés + 0.4·Vidéki_19_megyei_elérés",
      definition:
        "Képesség arra, hogy a munkatársak harci cselekmények, kijárási tilalom és határzár idején ténylegesen mozogjanak Budapest utcáin és a vidéki csomópontok között.",
      rubric: {
        r0: "0–15: Követségi épületbe szorulva vagy az országhatáron kívül (BND, SDECE, CIA rezidens).",
        r50: "40–65: Korlátozott legális diplomáciai/humanitárius vagy időszakos katonai mozgástér (UDBA, Ausztria, MNVK-2).",
        r100: "85–100: Teljes utcai/frontvonalbeli vagy katonai megszállási mozgásszabadság (Sajtó okt. 23–nov. 4., Nemzetőrség okt. 30–nov. 3., KGB/GRU nov. 4+)."
      },
      sourceBasis: "CSH Vol. I pp. III-6–10, III-26; Fry-táviratok; Horváth M. (2006)."
    },
    {
      id: "border",
      code: "D06",
      short: "Határhálózat",
      name: "Határ menti és külső háttérhálózat",
      defaultWeight: 8,
      category: "operations",
      formula: "BORDER = 0.5·Határszakasz_lefedettség + 0.5·Kikérdező/Határzár_kapacitás",
      definition:
        "Külső megfigyelőállomások, határátkelői kikérdezőpontok, menekültfeldolgozó-rendszerek vagy hermetikus határzár- és elhárító gyűrűk.",
      rubric: {
        r0: "0–25: Gyenge vagy távoli külső határkapcsolat (SDECE, MI6, belső Nemzetőrség).",
        r50: "50–75: Aktív, de egyoldalú vagy szakaszos határ-elérés (CIA Bécs, UDBA, BND, MNVK-2 nyugati/déli határfigyelői).",
        r100: "85–100: Teljes határzár, kordon- vagy menekültkezelő intézményrendszer (KGB, StB, Securitate, Osztrák Gendarmerie)."
      },
      sourceBasis: "CSH Vol. I pp. III-6–10; ÖStA Bécs; ABS/ÚPN; CNSAS."
    },
    {
      id: "mandate",
      code: "D07",
      short: "Mandátum",
      name: "Műveleti és politikai beavatkozási mandátum",
      defaultWeight: 8,
      category: "operations",
      formula: "MANDATE = Politikai_felhatalmazás(0–100) × Kényszerítő/Akció_jogkör",
      definition:
        "A politikai vezetés által adott cselekvési engedély mértéke: információgyűjtésre korlátozott tilalom (0) kontra fegyveres letartóztatási, megtévesztési és intervenciós teljhatalom (100).",
      rubric: {
        r0: "0: Szigorú akciótilalom vagy civil/nem-állami státusz (CIA, MI6, BND, SDECE, Sajtó, MÁV).",
        r50: "20–65: Semleges határrendészeti, átmeneti forradalmi vagy időben hullámzó hazai mandátum (Ausztria, UDBA, ÁVH, MNVK-2, Nemzetőrség).",
        r100: "80–100: Teljes kényszerítő, letartóztatási, határzár- és internálási felhatalmazás (StB, Securitate, KGB, GRU)."
      },
      sourceBasis: "CIA okt. 28. és nov. 1. táviratok; Malin-jegyzetek; Nagy Imre kormányrendeletek."
    },
    {
      id: "speed",
      code: "D08",
      short: "Jelentési sebesség",
      name: "Jelentési sebesség és időbeni frissesség",
      defaultWeight: 8,
      category: "quality",
      formula: "SPEED = max(0, 100 - 18 · ln(1 + átlagos_késleltetés_óra))",
      definition:
        "Mennyi idő alatt jut el egy terepi esemény (pl. a záhonyi szovjet átkelés vagy a budapesti harci fordulat) a döntéshozókhoz vagy a nyilvánossághoz.",
      rubric: {
        r0: "0–30: Többnapos (48–96 órás) késés, megszakadt távíró, többszörös közvetítő lánc.",
        r50: "45–70: Napi vagy 6–24 órás ciklusú jelentés (MI6, UDBA, Ausztria, Nemzetközi Sajtó, MNVK-2).",
        r100: "85–100: Valós idejű (percek–1–3 óra) távgépíró-, katonai rádió- vagy kremli forródrót-jelentés (MÁV, GRU, KGB)."
      },
      sourceBasis: "CSH Vol. I pp. III-4, III-30–31; ÁBTL; HM HIM."
    },
    {
      id: "accuracy",
      code: "D09",
      short: "Pontosság",
      name: "Analitikai pontosság és torzításmentesség",
      defaultWeight: 9,
      category: "quality",
      formula: "ACC = 100 · (igazolt_tények_aránya) × (1 - ideológiai/földrajzi_torzítás)",
      definition:
        "A jelentett adatok utólagos levéltári igazolt pontossága, levonva a földrajzi torzítást, a vágyvezérelt vakságot és az ideológiai propagandatorzítást.",
      rubric: {
        r0: "0–40: Erős ideológiai/propaganda-torzítás vagy súlyos mintavételi vakság (ÁVH Fehér Könyv, SDECE).",
        r50: "45–70: Vegyes pontosság: erős lokális adatok mellett stratégiai félreértések (CIA, KGB okt. 23–28., MNVK-2 belső megosztottsága).",
        r100: "75–95: Tárgyilagos, ellenőrizhető, alacsony torzítású tényadatok (MÁV csapatlétszámok, Semleges/Osztrák jelentések, frontvonalbeli sajtó)."
      },
      sourceBasis: "CSH Vol. I pp. III-8, III-22–26, III-31."
    },
    {
      id: "efficiency",
      code: "D10",
      short: "Erőforrás-hatékonyság",
      name: "Erőforrás-hatékonyság (Hozam / Ráfordítás)",
      defaultWeight: 7,
      category: "efficiency",
      formula: "EFF = min(100, (Információs_Hozam / ln(1 + Költség_1956_kUSD)) · kalibrációs_faktor)",
      definition:
        "Az egységnyi személyi állományra (FTE) és egységnyi 1956-os USD-egyenértékű költségre jutó igazolt, eredeti információs hozam.",
      rubric: {
        r0: "0–30: Magas fenntartási költség alacsony vagy összeomló információs hozammal (SDECE, okt. 23–30. ÁVH).",
        r50: "40–70: Kiegyensúlyozott vagy közepes hozam/költség arány (CIA, BND, MNVK-2, KGB/GRU).",
        r100: "80–100: Minimális ráfordítás mellett kiemelkedő, verifikált valós idejű hírérték (MÁV, Sajtó, Ausztria, Nemzetőrség okt. 30–nov. 3.)."
      },
      sourceBasis: "Számított hatékonysági arányszám az FTE és 1956 USD PPP becslésekből."
    }
  ],

  // --------------------------------------------------------------------------
  // 2. 6 DISPUTED HISTORIOGRAPHICAL PARAMETERS (USER-TUNABLE IN SIMULATOR!)
  // --------------------------------------------------------------------------
  disputedParams: [
    {
      id: "rfeAttribution",
      label: "RFE (Szabad Európa Rádió) beszámítása a CIA kapacitásába",
      description:
        "A CIA által finanszírozott, de műveletileg elkülönített müncheni RFE rádiófigyelést mennyire számítsuk a CIA közvetlen SIGINT/határ-teljesítményéhez (0% = külön, 100% = teljes integráció)?",
      min: 0,
      max: 100,
      defaultVal: 45,
      unit: "%",
      affects: ["cia"]
    },
    {
      id: "mi6T54Bonus",
      label: "MI6 T–54-es harckocsi-bravúr stratégiai súlya",
      description:
        "James Cowley brit katonai attasé T–54-es mérése a NATO L7 lövegéhez vezetett. Mennyire kompenzálja ez az egyedi TECHINT siker a teljes HUMINT-hiányt?",
      min: 0,
      max: 30,
      defaultVal: 12,
      unit: " pont",
      affects: ["mi6"]
    },
    {
      id: "avhPeriodSplit",
      label: "Magyar ÁVH→BM & MNVK-2 újjáépítési súlya (Okt. 23–30. összeomlás vs. Nov. 4–28. konszolidáció)",
      description:
        "Az ÁVH és az MNVK-2 radikális szakadáson ment át: 0% = a forradalmi bénulás dominál, 100% = a nov. 4. utáni KGB/GRU-támogatott újjáépítés és megtorló gépezet dominál.",
      min: 0,
      max: 100,
      defaultVal: 40,
      unit: "%",
      affects: ["avh", "mnvk2"]
    },
    {
      id: "preNetworkMultiplier",
      label: "„Előzetes Hálózati Kényszer” (Pre-Oct-23) büntető/jutalmazó meredeksége",
      description:
        "Mennyire büntesse a modell a válság előtt működő hálózattal nem rendelkező szereplőket (EBI < 35)? 1.0× = semleges lineáris modell, 1.5× = erős történelmi küszöbhatás.",
      min: 0.7,
      max: 1.6,
      step: 0.05,
      defaultVal: 1.25,
      unit: "×",
      affects: ["all"]
    },
    {
      id: "eastBlocPppFactor",
      label: "Keleti Blokk és Magyar Állami költség-konverziós tényező (1956 USD PPP)",
      description:
        "A szovjet rubel, forint, korona és lej belső költségvetéseinek vásárlóerő-paritásos (PPP) szorzója (0.6× = alacsony bérköltségű kényszergazdaság, 1.5× = nyugati pótlási költség).",
      min: 0.6,
      max: 1.5,
      step: 0.05,
      defaultVal: 1.0,
      unit: "×",
      affects: ["kgb", "gru", "avh", "mnvk2", "stb", "securitate"]
    },
    {
      id: "civilMandateNeutral",
      label: "Kényszerítő mandátum kizárása („Tiszta Információs Hatékonyság” mód)",
      description:
        "Bekapcsolva a 0%-os akció-mandátum (D07) nem húzza le a civil vagy kizárólag megfigyelő szereplőket (Sajtó, MÁV, Ausztria, CIA) — tisztán az információs érték mérhető össze.",
      min: 0,
      max: 1,
      step: 1,
      defaultVal: 0,
      unit: "mód",
      isToggle: true,
      affects: ["all"]
    }
  ],

  weightPresets: [
    {
      id: "balanced",
      label: "Kiegyensúlyozott történelmi alapmodell",
      desc: "Mind a 10 dimenziót arányosan súlyozza, kiemelve a HUMINT-ot (15%) és a Beágyazottságot (16%).",
      weights: { humint: 15, embeddedness: 16, lang: 9, sigint: 10, mobility: 10, border: 8, mandate: 8, speed: 8, accuracy: 9, efficiency: 7 }
    },
    {
      id: "pure_info",
      label: "Tiszta Információs Érték (Mandátum = 0%)",
      desc: "Kizárja a fegyveres/kényszerítő mandátumot; csak az számít, ki adott gyors, pontos, beágyazott képet.",
      weights: { humint: 16, embeddedness: 18, lang: 10, sigint: 12, mobility: 10, border: 6, mandate: 0, speed: 12, accuracy: 16, efficiency: 0 }
    },
    {
      id: "kinetic_control",
      label: "Hatalmi & Műveleti Kontroll (Nov. 4. után)",
      desc: "A fizikai mozgásteret, a kényszerítő mandátumot, a határzárat és a tömeges állományt helyezi előtérbe.",
      weights: { humint: 14, embeddedness: 12, lang: 6, sigint: 12, mobility: 14, border: 14, mandate: 20, speed: 4, accuracy: 4, efficiency: 0 }
    },
    {
      id: "roi_efficiency",
      label: "Költség-haszon & Hálózati ROI",
      desc: "Az egységnyi személyi és pénzügyi ráfordításra jutó igazolt hírértéket és pontosságot maximalizálja.",
      weights: { humint: 10, embeddedness: 15, lang: 8, sigint: 8, mobility: 6, border: 5, mandate: 0, speed: 12, accuracy: 16, efficiency: 20 }
    },
    {
      id: "early_warning",
      label: "Záhonyi Korai Előrejelzés (Okt. 29 – Nov. 3)",
      desc: "A sebességet, pontosságot, SIGINT-et és belső infrastrukturális beágyazottságot súlyozza.",
      weights: { humint: 12, embeddedness: 18, lang: 8, sigint: 16, mobility: 8, border: 8, mandate: 0, speed: 18, accuracy: 12, efficiency: 0 }
    }
  ],

  // --------------------------------------------------------------------------
  // 3. ALL 15 SEPARATED SERVICES / ACTORS (INCLUDING ALL 3 HUNGARIAN SERVICES
  //    AND EXPLICIT 4-PHASE TEMPORAL TRAJECTORIES: p1, p2, p3, p4!)
  // --------------------------------------------------------------------------
  services: [
    {
      id: "cia",
      name: "CIA (Egyesült Államok)",
      short: "CIA (USA)",
      country: "USA",
      bloc: "WEST",
      blocLabel: "NYUGATI",
      logoKey: "cia",
      color: "#ffc83c",
      confidence: "A",
      confidenceLabel: "A · Feloldott elsődleges akták (MORI 1203072/1203073)",
      ebi: { preNet: 2, access: 5, cultureLang: 4, shockResilience: 3 },
      scores: { humint: 8, embeddedness: 14, lang: 15, sigint: 62, mobility: 12, border: 58, mandate: 0, speed: 34, accuracy: 48, efficiency: 38 },
      // Temporal multipliers / overrides per phase (p1..p4) -> live 4-phase modeling!
      phaseOverrides: {
        p1: { humint: 5, embeddedness: 10, lang: 8, sigint: 42, mobility: 14, border: 25, mandate: 0, speed: 35, accuracy: 45 },
        p2: { humint: 7, embeddedness: 12, lang: 10, sigint: 55, mobility: 12, border: 44, mandate: 0, speed: 22, accuracy: 42 },
        p3: { humint: 12, embeddedness: 16, lang: 22, sigint: 70, mobility: 16, border: 68, mandate: 0, speed: 40, accuracy: 46 },
        p4: { humint: 6, embeddedness: 15, lang: 26, sigint: 72, mobility: 6, border: 82, mandate: 0, speed: 46, accuracy: 62 }
      },
      resources: {
        inCountryFte: { low: 1, mid: 2, high: 4, note: "1 rezidens (Katona Géza) + nov. 2-án 1 TDY rádiós + 2 rövid idejű szerződéses ügynök." },
        externalFte: { low: 25, mid: 45, high: 80, note: "Bécsi bázis átcsoportosított tisztjei (~7 nem állományi beszélő okt. 31-re) + washingtoni SR/EE desk." },
        cost1956UsdK: { low: 180, mid: 320, high: 650, basis: "42 napos becslés: bécsi konspirációs lakások, TDY, távközlés, ~7 határmenti beszélő + HQ válságstáb (RFE külön állítható)." },
        keyAsset: "Bécsi bázis + müncheni RFE figyelés + Szabadság téri követségi rádió (nov. 2-től)."
      },
      standingInterest: {
        priorityLevel: "Alacsony–közepes („utolsó előtti hely” a bécsi prioritási listán)",
        whyPermanent:
          "Az 1955-ös Osztrák Államszerződés felszámolta az amerikai megszállási infrastruktúrát Ausztriában. Állandó jelleggel csak három ok tartotta fenn a minimális amerikai figyelmet: (1) a szovjet Déli Hadseregcsoport hadrendje (ORBAT), (2) a pécsi/mecseki uránbányászat és a csillebérci atomkutatás, (3) lélektani hadviselés (RFE / Focus léggömb-akció).",
        preExistingProof:
          "A CSH Vol. I (III-1. o.) kimondja: mivel okt. 23-án nem létezett bécsi Magyar Műveleti Részleg, a forradalom 13 napja alatt „egyetlen pillanatban sem rendelkeztünk olyasmivel, amit hírszerzési műveletnek lehetett volna tekinteni”. Egyetlen ismételt találkozót sem sikerült létrehozni.",
        citations: "CSH Vol. I (MORI 1203072), pp. III-1–10; Gati (2006); Granville (2004)."
      },
      networkBlueprint: { nodes: 7, stealth: 68, crypto: 76, counterIntel: 18, intelYieldPerTurn: 22, burnResistance: 32, roleSummary: "Külső bécsi megfigyelő + 1 budapesti követségi pont, akciótilalommal." }
    },

    {
      id: "mi6",
      name: "MI6 / SIS & Katonai Attasé (UK)",
      short: "MI6 (UK)",
      country: "UK",
      bloc: "WEST",
      blocLabel: "NYUGATI",
      logoKey: "uk",
      color: "#e6b84c",
      confidence: "B",
      confidenceLabel: "B · FO 371 / Fry-táviratok + CIA összekötő értékelés",
      ebi: { preNet: 2, access: 6, cultureLang: 3, shockResilience: 4 },
      scores: { humint: 6, embeddedness: 15, lang: 12, sigint: 35, mobility: 18, border: 25, mandate: 0, speed: 44, accuracy: 64, efficiency: 62 },
      phaseOverrides: {
        p1: { humint: 5, embeddedness: 12, lang: 10, sigint: 22, mobility: 18, border: 18, mandate: 0, speed: 40, accuracy: 55 },
        p2: { humint: 6, embeddedness: 14, lang: 12, sigint: 28, mobility: 20, border: 22, mandate: 0, speed: 42, accuracy: 60 },
        p3: { humint: 8, embeddedness: 18, lang: 12, sigint: 54, mobility: 24, border: 28, mandate: 0, speed: 52, accuracy: 76 },
        p4: { humint: 4, embeddedness: 14, lang: 12, sigint: 32, mobility: 10, border: 34, mandate: 0, speed: 40, accuracy: 64 }
      },
      resources: {
        inCountryFte: { low: 2, mid: 3, high: 5, note: "Sir Leslie Fry követ, James Cowley alezredes katonai attasé és 1–2 diplomáciai/helyi tolmács a Harmincad utcában." },
        externalFte: { low: 8, mid: 14, high: 24, note: "Bécsi SIS összekötő és londoni magyar referatúra — erősen elszívva Szuez miatt." },
        cost1956UsdK: { low: 55, mid: 95, high: 160, basis: "Követségi stáb arányos 42 napos működése + bécsi összekötés (brit tartalékok 90%-a a Szuezi-válságba ment)." },
        keyAsset: "Harmincad utcai követség udvara (T–54-es zsákmányolt szovjet harckocsi műszaki bemérése)."
      },
      standingInterest: {
        priorityLevel: "Alacsony (1956 őszén teljesen alárendelve a Szuezi-válságnak)",
        whyPermanent:
          "A II. világháborús SOE-kapcsolatokat az ÁVH/NKVD 1948–50 között felszámolta. Nagy-Britannia állandó érdeklődése a Duna-medence katonai-műszaki megfigyelésére (szovjet páncélos-technika) és a balkáni egyensúlyra korlátozódott.",
        preExistingProof:
          "A CIA a brit lefedettséget „elhanyagolhatónak” minősítette (CSH p. III-25). A T–54-es harckocsi megmérése is csak azért történhetett meg, mert maguk a magyar felkelők hajtottak be vele a követség udvarára.",
        citations: "UK National Archives FO 371; Fry (1978); Aldrich (2001); CSH Vol. I p. III-25."
      },
      networkBlueprint: { nodes: 5, stealth: 72, crypto: 78, counterIntel: 15, intelYieldPerTurn: 24, burnResistance: 42, roleSummary: "Belvárosi diplomáciai-katonai megfigyelés, kivételes TECHINT eséllyel." }
    },

    {
      id: "bnd",
      name: "BND / Gehlen-szervezet (NSZK)",
      short: "BND (NSZK)",
      country: "DE",
      bloc: "WEST",
      blocLabel: "NYUGATI",
      logoKey: "bnd",
      color: "#d4a84f",
      confidence: "B",
      confidenceLabel: "B · BND Független Történész Bizottság + CSH összekötés",
      ebi: { preNet: 4, access: 3, cultureLang: 9, shockResilience: 5 },
      scores: { humint: 4, embeddedness: 21, lang: 30, sigint: 28, mobility: 5, border: 72, mandate: 0, speed: 30, accuracy: 52, efficiency: 44 },
      phaseOverrides: {
        p1: { humint: 4, embeddedness: 18, lang: 26, sigint: 24, mobility: 4, border: 54, mandate: 0, speed: 24, accuracy: 46 },
        p2: { humint: 4, embeddedness: 19, lang: 28, sigint: 26, mobility: 5, border: 64, mandate: 0, speed: 24, accuracy: 46 },
        p3: { humint: 5, embeddedness: 21, lang: 30, sigint: 30, mobility: 6, border: 76, mandate: 0, speed: 30, accuracy: 50 },
        p4: { humint: 4, embeddedness: 25, lang: 36, sigint: 34, mobility: 4, border: 92, mandate: 0, speed: 42, accuracy: 66 }
      },
      resources: {
        inCountryFte: { low: 0, mid: 0, high: 2, note: "0 igazolt belföldi budapesti állományi tiszt." },
        externalFte: { low: 30, mid: 55, high: 95, note: "Pullachi központ kelet-európai részlege, ausztriai/bajorországi kikérdezőpontok és sváb emigráns kartotékozók." },
        cost1956UsdK: { low: 110, mid: 210, high: 360, basis: "1956 áprilisában államosított BND külső kikérdező- és határhálózatának 42 napos arányos költsége." },
        keyAsset: "Ausztriai és nyugatnémet menekült-kikérdező hálózat + dunai sváb emigráns kapcsolati kartoték."
      },
      standingInterest: {
        priorityLevel: "Közepes (NATO déli szárny + dunai sváb emigráns kapcsolatok)",
        whyPermanent:
          "A BND (korábbi Gehlen-szervezet) számára Magyarország a Kárpát-medencei szovjet hadosztályok (Ausztria/Bajorország felé irányuló fenyegetés) és a kitelepített dunai sváb (Donauschwaben) kapcsolatok miatt volt állandó megfigyelési célterület.",
        preExistingProof:
          "Belső hálózat híján okt. 23. és nov. 4. között vak volt Budapesten; adatbázisát csak nov. 4. után, a 200 000 fős menekülthullám ausztriai kikérdezésével tudta feltölteni.",
        citations: "UHK BND (Hechelhammer / Müller); CSH Vol. I p. III-25."
      },
      networkBlueprint: { nodes: 8, stealth: 64, crypto: 66, counterIntel: 20, intelYieldPerTurn: 19, burnResistance: 55, roleSummary: "Erős határ menti és menekült-kikérdező háttér, belföldi vaksággal." }
    },

    {
      id: "sdece",
      name: "SDECE (Franciaország)",
      short: "SDECE (FR)",
      country: "FR",
      bloc: "WEST",
      blocLabel: "NYUGATI",
      logoKey: "fr",
      color: "#b89f6b",
      confidence: "B",
      confidenceLabel: "B · CSH szövetséges értékelés + francia diplomáciai iratok",
      ebi: { preNet: 1, access: 3, cultureLang: 3, shockResilience: 2 },
      scores: { humint: 3, embeddedness: 9, lang: 10, sigint: 18, mobility: 10, border: 18, mandate: 0, speed: 26, accuracy: 42, efficiency: 28 },
      phaseOverrides: {
        p1: { humint: 3, embeddedness: 9, lang: 10, sigint: 16, mobility: 12, border: 14, mandate: 0, speed: 26, accuracy: 42 },
        p2: { humint: 3, embeddedness: 9, lang: 10, sigint: 18, mobility: 10, border: 16, mandate: 0, speed: 24, accuracy: 40 },
        p3: { humint: 4, embeddedness: 10, lang: 10, sigint: 20, mobility: 12, border: 20, mandate: 0, speed: 28, accuracy: 44 },
        p4: { humint: 2, embeddedness: 8, lang: 10, sigint: 18, mobility: 6, border: 22, mandate: 0, speed: 26, accuracy: 44 }
      },
      resources: {
        inCountryFte: { low: 0, mid: 1, high: 3, note: "0 igazolt fedett ügynök; Lendvay utcai francia követség diplomáciai stábja." },
        externalFte: { low: 5, mid: 10, high: 18, note: "Bécsi megfigyelő és párizsi kelet-európai elemző asztal (Algéria és Szuez teljes elszívó hatása alatt)." },
        cost1956UsdK: { low: 35, mid: 65, high: 120, basis: "Minimális diplomáciai és külső figyelő ráfordítás." },
        keyAsset: "Lendvay utcai diplomáciai megfigyelés (a helyszíni francia sajtó messze felülmúlta)."
      },
      standingInterest: {
        priorityLevel: "Nagyon alacsony (Algéria és Szuez teljes prioritása mellett)",
        whyPermanent:
          "A két világháború közötti közép-európai francia jelenlét 1948 után minimálisra zsugorodott; 1956-ban Algéria és a Muskétás hadművelet (Szuez) elszívta az SDECE kapacitásait.",
        preExistingProof:
          "A CSH Vol. I (p. III-25) összegzése szerint „arányosan még kevesebb információval járultak hozzá, mint a mieink”.",
        citations: "CSH Vol. I p. III-25 [100]; MAE 1956 dossziék."
      },
      networkBlueprint: { nodes: 4, stealth: 60, crypto: 62, counterIntel: 12, intelYieldPerTurn: 13, burnResistance: 35, roleSummary: "Minimális diplomáciai lábnyom, szuezi/algériai erőforrás-elvonással." }
    },

    {
      id: "kgb",
      name: "KGB (Szovjetunió)",
      short: "KGB (SZU)",
      country: "USSR",
      bloc: "EAST",
      blocLabel: "KELETI BLOKK",
      logoKey: "ussr",
      color: "#b8293d",
      confidence: "A",
      confidenceLabel: "A · Malin-jegyzetek, Szerov-táviratok, ÁBTL / SBU iratok",
      ebi: { preNet: 27, access: 23, cultureLang: 18, shockResilience: 17 },
      scores: { humint: 95, embeddedness: 85, lang: 78, sigint: 88, mobility: 96, border: 94, mandate: 100, speed: 88, accuracy: 68, efficiency: 64 },
      phaseOverrides: {
        p1: { humint: 92, embeddedness: 90, lang: 82, sigint: 84, mobility: 90, border: 88, mandate: 95, speed: 84, accuracy: 54 },
        p2: { humint: 72, embeddedness: 70, lang: 72, sigint: 80, mobility: 62, border: 85, mandate: 92, speed: 78, accuracy: 48 },
        p3: { humint: 88, embeddedness: 82, lang: 76, sigint: 90, mobility: 84, border: 96, mandate: 100, speed: 92, accuracy: 74 },
        p4: { humint: 98, embeddedness: 94, lang: 84, sigint: 95, mobility: 100, border: 100, mandate: 100, speed: 95, accuracy: 82 }
      },
      resources: {
        inCountryFte: { low: 450, mid: 850, high: 1500, note: "Ivan Szerov KGB-elnök törzse (Tököl), Andropov nagykövetségi rezidentúrája, szovjet tanácsadók + a 17 hadosztály Különleges Osztályai (OO)." },
        externalFte: { low: 600, mid: 1200, high: 2200, note: "Moszkvai operatív törzs, kárpátaljai/ungvári fogadó- és deportálási hálózat, társszolgálati összekötők." },
        cost1956UsdK: { low: 4200, mid: 7800, high: 13500, basis: "PPP-egyenértékű 42 napos KGB operatív, logisztikai, rejtjel-, letartóztatási és deportálási ráfordítás." },
        keyAsset: "KGB-elnök személyes tököli parancsnoksága + Andropov-rezidentúra + OO különleges osztályok + BM-újjászervezés."
      },
      standingInterest: {
        priorityLevel: "Kritikus / Egzisztenciális (1. számú birodalmi biztonsági érdek)",
        whyPermanent:
          "Az 1955-ös Osztrák Államszerződés után Magyarország vált a szovjet védelmi rendszer közép-európai előretolt bástyájává (Déli Hadseregcsoport), a pécsi uránbányák az atomprogram nyersanyagát adták, a magyar semlegesség pedig dominóhatással fenyegette az egész keleti blokkot.",
        preExistingProof:
          "Bár okt. 23–28. között az ideológiai vakság meglepte, az 1945 óta kiépített mély ÁVH-tanácsadói, nagykövetségi és OO-beágyazottsága tette lehetővé, hogy 10 nap alatt lecsapjon Tökölön (nov. 3.), felállítsa a Kádár-kormányt (nov. 4.) és elrabolja Nagy Imrét (nov. 22.).",
        citations: "Malin-jegyzetek (CWIHP); Szerov-táviratok; Baráth (2022, ÁBTL/SBU)."
      },
      networkBlueprint: { nodes: 22, stealth: 58, crypto: 90, counterIntel: 96, intelYieldPerTurn: 74, burnResistance: 90, roleSummary: "Totális belföldi elhárító, megtévesztő és kényszerítő szuperhálózat." }
    },

    {
      id: "gru",
      name: "GRU (Szovjet katonai hírszerzés)",
      short: "GRU (SZU)",
      country: "USSR",
      bloc: "EAST",
      blocLabel: "KELETI BLOKK",
      logoKey: "ussr",
      color: "#d44055",
      confidence: "B",
      confidenceLabel: "B · TsAMO hadműveleti adatok + Kramer (1998) + CSH SIGINT",
      ebi: { preNet: 22, access: 19, cultureLang: 14, shockResilience: 19 },
      scores: { humint: 80, embeddedness: 74, lang: 60, sigint: 92, mobility: 95, border: 90, mandate: 100, speed: 92, accuracy: 72, efficiency: 58 },
      phaseOverrides: {
        p1: { humint: 76, embeddedness: 76, lang: 62, sigint: 88, mobility: 85, border: 82, mandate: 90, speed: 88, accuracy: 66 },
        p2: { humint: 64, embeddedness: 66, lang: 56, sigint: 78, mobility: 70, border: 86, mandate: 95, speed: 82, accuracy: 56 },
        p3: { humint: 82, embeddedness: 76, lang: 60, sigint: 94, mobility: 92, border: 96, mandate: 100, speed: 94, accuracy: 78 },
        p4: { humint: 90, embeddedness: 84, lang: 64, sigint: 98, mobility: 100, border: 98, mandate: 100, speed: 98, accuracy: 86 }
      },
      resources: {
        inCountryFte: { low: 500, mid: 950, high: 1600, note: "Különleges Hadtest és a Forgószél hadművelet 17 hadosztályának felderítő zászlóaljai, légi és rádiófelderítői." },
        externalFte: { low: 400, mid: 800, high: 1400, note: "Kárpáti Katonai Körzet és moszkvai GRU hadműveleti központok." },
        cost1956UsdK: { low: 5500, mid: 10500, high: 18000, basis: "PPP-egyenértékű katonai felderítési, légi fotó-, rádiófelderítési és hadműveleti irányítási ráfordítás." },
        keyAsset: "Katonai légi/rádió-felderítés, MNVK-2 katonai összeköttetés és teljes országos páncélos térképezés."
      },
      standingInterest: {
        priorityLevel: "Kritikus (Varsói Szerződés közép-déli hadműveleti tengelye)",
        whyPermanent:
          "Magyarország volt a fő felvonulási terület Ausztria, Észak-Olaszország (NATO déli szárny) és Jugoszlávia irányába; a szovjet repülőterek és az MNVK-2 fölötti tanácsadói háló folyamatos GRU-jelenlétet igényelt.",
        preExistingProof:
          "Okt. 24-én még rossz városi harcászati felkészültség és nyílt rádiózás jellemezte, de a meglévő katonai bázisok révén nov. 4-ére precíz, 17 hadosztályos bekerítést hajtott végre.",
        citations: "TsAMO; Kramer (1998, CWIHP); CSH Vol. I p. III-23; Horváth Miklós (2006)."
      },
      networkBlueprint: { nodes: 20, stealth: 48, crypto: 82, counterIntel: 85, intelYieldPerTurn: 76, burnResistance: 94, roleSummary: "Katonai SIGINT, légi és harcászati felderítés 17 hadosztály háttérrel." }
    },

    // ---- THREE DISTINCT HUNGARIAN SERVICES / FORMATIONS ----
    {
      id: "avh",
      name: "Magyar ÁVH → BM Politikai Nyomozó Főosztály",
      short: "ÁVH → BM (HU)",
      country: "HU",
      bloc: "HU_SVC",
      blocLabel: "MAGYAR SZOLGÁLAT",
      logoKey: "avh",
      color: "#e06d53",
      confidence: "A",
      confidenceLabel: "A · ÁBTL létszám- és szervezeti iratok (Tabajdi–Ungváry 2008; Müller)",
      ebi: { preNet: 26, access: 14, cultureLang: 25, shockResilience: 4 },
      scores: { humint: 35, embeddedness: 69, lang: 100, sigint: 40, mobility: 28, border: 45, mandate: 60, speed: 42, accuracy: 30, efficiency: 26 },
      // Dramatic U-shaped collapse and KGB-backed rebuild!
      phaseOverrides: {
        p1: { humint: 88, embeddedness: 92, lang: 100, sigint: 72, mobility: 92, border: 88, mandate: 95, speed: 78, accuracy: 34 },
        p2: { humint: 26, embeddedness: 52, lang: 100, sigint: 30, mobility: 18, border: 35, mandate: 35, speed: 28, accuracy: 22 },
        p3: { humint: 8, embeddedness: 32, lang: 100, sigint: 12, mobility: 5, border: 15, mandate: 5, speed: 15, accuracy: 18 },
        p4: { humint: 64, embeddedness: 80, lang: 100, sigint: 58, mobility: 68, border: 72, mandate: 92, speed: 68, accuracy: 46 }
      },
      resources: {
        inCountryFte: { low: 2500, mid: 6500, high: 12000, note: "Okt. 18-án ~20–28 ezer fős tágabb belügyi/határőr/államvédelmi apparátusból több ezer közvetlen politikai rendőrségi tiszt; okt. 28–30-án feloszlik, nov. 4. után KGB-irányítással karhatalomként és BM Politikai Nyomozó Főosztályként újjáépül." },
        externalFte: { low: 20, mid: 45, high: 90, note: "Magyar külképviseleti hírszerző rezidentúrák (BM II/3., emigráció-figyelés)." },
        cost1956UsdK: { low: 1400, mid: 2900, high: 5200, basis: "PPP-egyenértékű 42 napos államvédelmi, iratmentési és nov. 4. utáni karhatalmi-BM újjászervezési költség." },
        keyAsset: "Teljes hazai ügynök-kartotékrendszer és anyanyelvi besúgóhálózat (nov. 4. után a KGB–BM közös megtorlás alapja)."
      },
      standingInterest: {
        priorityLevel: "Totális hazai állambiztonság és rendszervédelem (KGB-szimbiózisban)",
        whyPermanent:
          "A magyar állampárt (MDP, majd MSZMP) belső elhárító, hírszerző és politikai rendőrségi főszolgálata. Minden főosztályán szovjet KGB-tanácsadók ültek; rendszeres adatcserét folytatott a csehszlovák StB-vel és a román Securitate-val, miközben a nyugati hírszerzés (CIA/MI6/BND) és az emigráció elhárítását végezte.",
        preExistingProof:
          "Időbeli görbéje U-alakú: okt. 18–22-én maximális beágyazottságú (92), de legitimációs válsága miatt okt. 28–30-án összeomlik (32). Nov. 4. után épp a megmaradt hazai kartotékok és a KGB-vel való azonnali összefonódás tette lehetővé a villámgyors újjáépülést (80).",
        citations: "ÁBTL (Budapest); Tabajdi–Ungváry (2008); Müller Rolf (ÁBTL); Baráth Magdolna."
      },
      networkBlueprint: { nodes: 16, stealth: 35, crypto: 55, counterIntel: 72, intelYieldPerTurn: 38, burnResistance: 28, roleSummary: "U-görbéjű magyar állambiztonság: okt. 28–30. összeomlás → nov. 4. KGB–BM újjáépítés." }
    },

    {
      id: "mnvk2",
      name: "MNVK-2 — Magyar Katonai Felderítés (Vezérkar 2. Csoportfőnökség)",
      short: "MNVK-2 (HU Kat.)",
      country: "HU",
      bloc: "HU_SVC",
      blocLabel: "MAGYAR SZOLGÁLAT",
      logoKey: "mnvk2",
      color: "#f09c5a",
      confidence: "B",
      confidenceLabel: "B · HM HIM katonai iratok + ÁBTL + Horváth Miklós (2006)",
      ebi: { preNet: 21, access: 15, cultureLang: 25, shockResilience: 8 },
      scores: { humint: 42, embeddedness: 69, lang: 100, sigint: 64, mobility: 44, border: 56, mandate: 38, speed: 58, accuracy: 56, efficiency: 52 },
      phaseOverrides: {
        p1: { humint: 62, embeddedness: 78, lang: 100, sigint: 76, mobility: 70, border: 74, mandate: 72, speed: 74, accuracy: 62 },
        p2: { humint: 34, embeddedness: 64, lang: 100, sigint: 56, mobility: 38, border: 48, mandate: 24, speed: 52, accuracy: 54 },
        p3: { humint: 32, embeddedness: 60, lang: 100, sigint: 58, mobility: 40, border: 44, mandate: 28, speed: 56, accuracy: 62 },
        p4: { humint: 46, embeddedness: 70, lang: 100, sigint: 66, mobility: 34, border: 60, mandate: 42, speed: 54, accuracy: 50 }
      },
      resources: {
        inCountryFte: { low: 450, mid: 750, high: 1100, note: "Magyar Néphadsereg Vezérkar 2. Csoportfőnökség központi elemzői, rádiófelderítő zászlóaljai (pl. nyugati/déli irány) és csapatfelderítő tisztjei — a forradalom alatt kettészakadva." },
        externalFte: { low: 35, mid: 65, high: 110, note: "Külföldi magyar katonai attasé-hivatalok (Bécs, Belgrád, nyugati fővárosok) és katonai ügynökök." },
        cost1956UsdK: { low: 420, mid: 780, high: 1350, basis: "PPP-egyenértékű 42 napos katonai felderítési, rádiólehallgató és attasé-üzemeltetési költség (okt. 23–nov. 4. közötti bénulással)." },
        keyAsset: "Katonai rádiófelderítő (SIGINT) egységek, hadrendi szakértelem és GRU/Varsói Szerződés összeköttetés."
      },
      standingInterest: {
        priorityLevel: "Állandó katonai felderítés (Ausztria, NATO déli szárny, Jugoszlávia — GRU-koordinációban)",
        whyPermanent:
          "Az MNVK-2 az ÁVH-tól elkülönülő, hivatásos magyar katonai hírszerzés volt, amely békeidőben a szovjet GRU-val szoros munkamegosztásban figyelte Ausztriát, Észak-Olaszországot és 1948–55 között Jugoszláviát. 1956-ban a belső politikai válság kettészakította tisztikarát.",
        preExistingProof:
          "Meglévő katonai rádiófelderítő és hírközlő hálózata révén pontosan látta volna a környező csapatmozgásokat, ám a kettős lojalitás (szovjet GRU-tanácsadók vs. Nagy Imre/Maléter magyar vezetés) miatt okt. 23–nov. 3. között bénult maradt; egyes tisztjei a forradalmi honvédelmi bizottmánynak adtak adatot, mások nov. 4. után azonnal visszatértek a GRU-együttműködésbe.",
        citations: "HM Hadtörténelmi Levéltár (HIM); ÁBTL; Horváth Miklós (2006); Okváth Imre."
      },
      networkBlueprint: { nodes: 13, stealth: 60, crypto: 74, counterIntel: 48, intelYieldPerTurn: 48, burnResistance: 56, roleSummary: "Kettészakadt magyar katonai felderítés: GRU-kapcsolat vs. forradalmi honvédségi lojalitás." }
    },

    {
      id: "nemzetorseg",
      name: "Forradalmi Honvédelmi Bizottmány & Nemzetőrség / BP Rendőrség (HU)",
      short: "Nemzetőrség & FHB (HU)",
      country: "HU_REV",
      bloc: "HU_SVC",
      blocLabel: "MAGYAR SZOLGÁLAT",
      logoKey: "rev",
      color: "#c2d48c",
      confidence: "A",
      confidenceLabel: "A · Nagy Imre kormányiratok, Kopácsi/Király/Maléter források, ÁBTL",
      ebi: { preNet: 14, access: 22, cultureLang: 25, shockResilience: 5 },
      scores: { humint: 54, embeddedness: 66, lang: 100, sigint: 34, mobility: 62, border: 26, mandate: 44, speed: 68, accuracy: 70, efficiency: 78 },
      // Exists ONLY intensely during Phases II-III, crushed in Phase IV!
      phaseOverrides: {
        p1: { humint: 0, embeddedness: 0, lang: 100, sigint: 0, mobility: 0, border: 0, mandate: 0, speed: 0, accuracy: 0 },
        p2: { humint: 48, embeddedness: 62, lang: 100, sigint: 28, mobility: 68, border: 20, mandate: 36, speed: 64, accuracy: 66 },
        p3: { humint: 78, embeddedness: 84, lang: 100, sigint: 52, mobility: 92, border: 44, mandate: 78, speed: 84, accuracy: 76 },
        p4: { humint: 12, embeddedness: 30, lang: 100, sigint: 8, mobility: 10, border: 10, mandate: 5, speed: 18, accuracy: 62 }
      },
      resources: {
        inCountryFte: { low: 150, mid: 320, high: 650, note: "Kopácsi Sándor Budapesti Rendőrfőkapitányságának hírszerző/rendészeti tisztjei, Király Béla Nemzetőrség-parancsnokságának felderítői és Maléter Pál Honvédelmi Minisztériumának operatív összekötői (aktív csúcs: okt. 28 – nov. 3.)." },
        externalFte: { low: 0, mid: 5, high: 15, note: "0 külföldi rezidentúra — kizárólag határon átjáró futárok (Győr/Veszprém/Sopron)." },
        cost1956UsdK: { low: 40, mid: 95, high: 180, basis: "Rögtönzött 10 napos honvédelmi és rendőri koordinációs ráfordítás (meglévő rendőrségi/honvédségi épületekben)." },
        keyAsset: "Társadalmi legitimáció, közvetlen együttműködés a MÁV vasutasokkal, munkástanácsokkal és a Budapesti Rendőrséggel."
      },
      standingInterest: {
        priorityLevel: "Válságban született hazai szuverenitásvédelmi és közbiztonsági struktúra (okt. 28 – nov. 3.)",
        whyPermanent:
          "Nem létezett okt. 23. előtt: a feloszlatott ÁVH helyén a Nagy Imre-kormány demokratikus közrend- és felderítő koordinációt próbált kiépíteni Kopácsi Sándor rendőrfőkapitány, Király Béla (Nemzetőrség) és Maléter Pál (Honvédelmi Minisztérium) vezetésével, támaszkodva a hazai rendőrségre, a MÁV-ra és a vidéki forradalmi tanácsokra.",
        preExistingProof:
          "Hihetetlen társadalmi beágyazottsága (okt. 30–nov. 3.: EBI 84!) ellenére mindössze 5–7 napja volt intézményesülni: nem rendelkezett rejtjeles nemzetközi összeköttetéssel, sem elhárító védelemmel a szovjet tárgyalási csapdával szemben (Maléter nov. 3-i tököli letartóztatása lefejezte a parancsnokságot).",
        citations: "Kopácsi Sándor (1989); Király Béla; Horváth Miklós (2006); Rainer M. János (2002)."
      },
      networkBlueprint: { nodes: 14, stealth: 22, crypto: 24, counterIntel: 32, intelYieldPerTurn: 62, burnResistance: 30, roleSummary: "Okt. 28–nov. 3. között villámgyorsan kiépülő, nagy legitimitású hazai felderítő-rendészeti hálózat." }
    },

    {
      id: "stb",
      name: "StB — Státní bezpečnost (Csehszlovákia)",
      short: "StB (CSR)",
      country: "CSR",
      bloc: "EAST",
      blocLabel: "KELETI BLOKK",
      logoKey: "stb",
      color: "#a83848",
      confidence: "B",
      confidenceLabel: "B · ABS Prága / ÚPN Pozsony levéltári kutatások",
      ebi: { preNet: 15, access: 10, cultureLang: 17, shockResilience: 15 },
      scores: { humint: 26, embeddedness: 57, lang: 70, sigint: 52, mobility: 18, border: 92, mandate: 85, speed: 68, accuracy: 58, efficiency: 52 },
      phaseOverrides: {
        p1: { humint: 28, embeddedness: 56, lang: 70, sigint: 46, mobility: 22, border: 78, mandate: 75, speed: 60, accuracy: 54 },
        p2: { humint: 24, embeddedness: 55, lang: 70, sigint: 50, mobility: 14, border: 92, mandate: 85, speed: 68, accuracy: 54 },
        p3: { humint: 25, embeddedness: 57, lang: 70, sigint: 54, mobility: 14, border: 96, mandate: 88, speed: 72, accuracy: 58 },
        p4: { humint: 30, embeddedness: 62, lang: 72, sigint: 58, mobility: 22, border: 98, mandate: 92, speed: 74, accuracy: 66 }
      },
      resources: {
        inCountryFte: { low: 10, mid: 25, high: 60, note: "Diplomáciai fedésű összekötők Budapesten + határmenti operatív felderítők." },
        externalFte: { low: 900, mid: 1800, high: 3200, note: "Pozsonyi, komáromi, kassai StB törzsek, határőrségi elhárítás és felvidéki kétnyelvű hálózat." },
        cost1956UsdK: { low: 950, mid: 1900, high: 3400, basis: "PPP-egyenértékű 42 napos északi határzár-, megelőző letartóztatási és hírszerzési költség." },
        keyAsset: "Hermetikus Komárno–Pozsony–Kassa északi határzár + kétnyelvű felvidéki informátor-hálózat."
      },
      standingInterest: {
        priorityLevel: "Magas (Kisebbségi átterjedés-félelem és rezsim-önvédelem)",
        whyPermanent:
          "A prágai Novotný-vezetés és az StB állandó stratégiai kockázatként kezelte az 500 000+ fős dél-szlovákiai (felvidéki) magyar kisebbséget és a magyar reformok átsugárzását. Szoros együttműködésben állt az ÁVH-val (majd nov. 4. után az újjáépített BM-mel) és a KGB-vel.",
        preExistingProof:
          "A már 1948 óta kiépített kétnyelvű felvidéki hálózat tette lehetővé, hogy az StB órákon belül lezárja az északi határt és megelőző letartóztatásokkal elfojtsa a szlovákiai szolidaritási akciókat.",
        citations: "ABS (Prága) & ÚPN (Pozsony); Janek István (2016); Granville (2004)."
      },
      networkBlueprint: { nodes: 14, stealth: 62, crypto: 74, counterIntel: 84, intelYieldPerTurn: 44, burnResistance: 82, roleSummary: "Hermetikus északi határzár és kétnyelvű átterjedés-elhárító pajzs." }
    },

    {
      id: "securitate",
      name: "Securitate (Románia)",
      short: "Securitate (RO)",
      country: "RO",
      bloc: "EAST",
      blocLabel: "KELETI BLOKK",
      logoKey: "sec",
      color: "#861d2c",
      confidence: "A",
      confidenceLabel: "A · CNSAS Bukarest (~13 155 tiszt + 5 600 polgári alkalmazott 1956-ban)",
      ebi: { preNet: 17, access: 12, cultureLang: 19, shockResilience: 16 },
      scores: { humint: 30, embeddedness: 64, lang: 74, sigint: 50, mobility: 20, border: 94, mandate: 88, speed: 70, accuracy: 56, efficiency: 50 },
      phaseOverrides: {
        p1: { humint: 28, embeddedness: 60, lang: 72, sigint: 44, mobility: 20, border: 82, mandate: 80, speed: 62, accuracy: 52 },
        p2: { humint: 28, embeddedness: 62, lang: 74, sigint: 48, mobility: 16, border: 94, mandate: 86, speed: 68, accuracy: 52 },
        p3: { humint: 30, embeddedness: 64, lang: 74, sigint: 52, mobility: 18, border: 96, mandate: 90, speed: 72, accuracy: 56 },
        p4: { humint: 36, embeddedness: 70, lang: 76, sigint: 56, mobility: 28, border: 98, mandate: 96, speed: 78, accuracy: 64 }
      },
      resources: {
        inCountryFte: { low: 15, mid: 35, high: 70, note: "Budapesti nagykövetségi/Securitate összekötők + nov. 22–23-i Nagy Imre-átszállítási csapat (Valter Roman)." },
        externalFte: { low: 1800, mid: 3500, high: 6000, note: "A ~18 755 fős 1956-os teljes Securitate-állományból az erdélyi, bánsági (Temesvár, Kolozsvár, Nagyvárad) és snagovi magyar vonatkozású riasztott erő." },
        cost1956UsdK: { low: 1300, mid: 2600, high: 4800, basis: "PPP-egyenértékű 42 napos keleti határzár-, erdélyi tömeges letartóztatási és snagovi internálási logisztika." },
        keyAsset: "Erdélyi magyar nyelvű besúgóhálózat + keleti határkordon + Snagov lehallgatott internáló-komplexum."
      },
      standingInterest: {
        priorityLevel: "Magas / Stratégiai (Erdély, temesvári diáklázadás és Moszkva felé bizonyított lojalitás)",
        whyPermanent:
          "Gheorghiu-Dej román pártvezetése az 1,5 milliós erdélyi magyar közösség, az okt. 30-i temesvári diáktüntetés és a szovjet csapatkivonás (1958) kiharcolása érdekében tartott fenn masszív, KGB-vel és ÁVH/BM-mel összehangolt Securitate-kapacitást.",
        preExistingProof:
          "Közel 19 000 fős apparátusával napok alatt elfojtotta az erdélyi megmozdulásokat, lezárta a Nagyvárad–Arad határt, és Snagovban profi lehallgatott fogva tartást biztosított a KGB és a Kádár-kormány számára.",
        citations: "CNSAS (Bukarest); Deletant (1995); Granville (2004); Bottoni (2006)."
      },
      networkBlueprint: { nodes: 15, stealth: 60, crypto: 70, counterIntel: 88, intelYieldPerTurn: 46, burnResistance: 84, roleSummary: "Keleti határzár, erdélyi elhárító hálózat és a snagovi KGB–Securitate fogva tartás." }
    },

    {
      id: "udba",
      name: "UDBA & Jugoszláv Diplomácia",
      short: "UDBA (YU)",
      country: "YU",
      bloc: "NEUTRAL_REG",
      blocLabel: "SEMLEGES / YU",
      logoKey: "yu",
      color: "#d8d8d4",
      confidence: "B",
      confidenceLabel: "B · CWIHP jugoszláv iratok + belgrádi levéltár (Granville 2004)",
      ebi: { preNet: 19, access: 20, cultureLang: 20, shockResilience: 12 },
      scores: { humint: 48, embeddedness: 71, lang: 75, sigint: 32, mobility: 52, border: 64, mandate: 25, speed: 66, accuracy: 70, efficiency: 76 },
      phaseOverrides: {
        p1: { humint: 46, embeddedness: 70, lang: 75, sigint: 30, mobility: 52, border: 60, mandate: 20, speed: 62, accuracy: 68 },
        p2: { humint: 54, embeddedness: 76, lang: 75, sigint: 34, mobility: 62, border: 66, mandate: 25, speed: 70, accuracy: 72 },
        p3: { humint: 60, embeddedness: 80, lang: 75, sigint: 36, mobility: 66, border: 70, mandate: 35, speed: 74, accuracy: 76 },
        p4: { humint: 36, embeddedness: 60, lang: 75, sigint: 28, mobility: 32, border: 62, mandate: 18, speed: 58, accuracy: 64 }
      },
      resources: {
        inCountryFte: { low: 10, mid: 18, high: 30, note: "Dalibor Soldatić nagykövet, Dózsa György úti diplomáciai/UDBA összekötő tisztikar és kétnyelvű attasék." },
        externalFte: { low: 120, mid: 240, high: 420, note: "Vajdasági és belgrádi UDBA déli határfigyelő és elemző egységek." },
        cost1956UsdK: { low: 180, mid: 340, high: 600, basis: "PPP-egyenértékű 42 napos nagykövetségi válságkezelés (Nagy Imre + ~40 fő ellátása nov. 4–22.) és határhírszerzés." },
        keyAsset: "Közvetlen politikai beágyazottság Nagy Imre reformkommunista körébe + Dózsa György úti menedék."
      },
      standingInterest: {
        priorityLevel: "Magas / Egzisztenciális (1948-as Tito–Sztálin szakítás és Vajdaság)",
        whyPermanent:
          "Jugoszlávia 1948–55 között a Kominform-blokád és a Rajk-per idején egzisztenciális okokból épített ki mély magyarországi figyelőhálózatot a vajdasági kétnyelvű állományra építve.",
        preExistingProof:
          "Az 1948 óta élő kétnyelvű hálózata miatt sokkal pontosabban látta a budapesti politikai erőviszonyokat, mint bármely nyugati szolgálat — ugyanakkor Tito brioni paktuma megkötötte a kezét nov. 22-én.",
        citations: "CWIHP jugoszláv iratok; Granville (2004); Békés–Byrne–Rainer (2002)."
      },
      networkBlueprint: { nodes: 11, stealth: 74, crypto: 68, counterIntel: 52, intelYieldPerTurn: 56, burnResistance: 58, roleSummary: "Mély kétnyelvű politikai hozzáférés Nagy Imre köréhez, korlátozott kényszerítő erővel." }
    },

    {
      id: "austria_neutral",
      name: "Osztrák Staatspolizei, Gendarmerie & Semlegesek",
      short: "Ausztria / Semlegesek",
      country: "AT/CH/SE",
      bloc: "NEUTRAL_REG",
      blocLabel: "SEMLEGES / YU",
      logoKey: "neutral",
      color: "#b7c4b1",
      confidence: "B",
      confidenceLabel: "B · ÖStA Bécs + CIA CSH Vol. I (III-22–26. o. dicsérete)",
      ebi: { preNet: 16, access: 13, cultureLang: 16, shockResilience: 17 },
      scores: { humint: 36, embeddedness: 62, lang: 65, sigint: 30, mobility: 58, border: 86, mandate: 20, speed: 74, accuracy: 84, efficiency: 85 },
      phaseOverrides: {
        p1: { humint: 26, embeddedness: 56, lang: 64, sigint: 26, mobility: 48, border: 68, mandate: 15, speed: 64, accuracy: 80 },
        p2: { humint: 36, embeddedness: 60, lang: 65, sigint: 30, mobility: 60, border: 84, mandate: 20, speed: 74, accuracy: 84 },
        p3: { humint: 44, embeddedness: 66, lang: 66, sigint: 32, mobility: 70, border: 92, mandate: 22, speed: 80, accuracy: 88 },
        p4: { humint: 40, embeddedness: 66, lang: 66, sigint: 32, mobility: 54, border: 98, mandate: 24, speed: 78, accuracy: 86 }
      },
      resources: {
        inCountryFte: { low: 15, mid: 35, high: 70, note: "Semleges diplomaták és legális Vöröskereszt segélykonvojok Budapesten és a Dunántúlon." },
        externalFte: { low: 350, mid: 650, high: 1100, note: "Burgenlandi Gendarmerie, Staatspolizei (Stapo), Bundesheer megfigyelők." },
        cost1956UsdK: { low: 220, mid: 420, high: 750, basis: "Határvédelmi megfigyelés, semleges kémelhárítás és humanitárius konvoj-információk 42 napos költsége." },
        keyAsset: "Legális belépés humanitárius konvojokkal + burgenlandi kétnyelvű határőrség + alacsony ideológiai torzítás."
      },
      standingInterest: {
        priorityLevel: "Magas / Alkotmányos (1955-ös Örökös Semlegesség első éles tűzpróbája)",
        whyPermanent:
          "Ausztria 1955. okt. 26-án nyilvánította ki örökös semlegességét; a közvetlen keleti magyar határ megóvása, a külföldi kémek kordában tartása és 200 000 menekült kezelése állandó prioritás volt.",
        preExistingProof:
          "A CIA 1958-as belső története (CSH Vol. I, p. III-24–26) külön elismeri, hogy a semleges államok jelentései „higgadtabbak és kevésbé elfogultak” voltak, mint a nyugati diplomatákéi.",
        citations: "ÖStA Bécs; Rauchensteiner (1993); CSH Vol. I pp. III-22–26."
      },
      networkBlueprint: { nodes: 12, stealth: 50, crypto: 52, counterIntel: 58, intelYieldPerTurn: 54, burnResistance: 80, roleSummary: "Legális humanitárius folyosó és burgenlandi határőrség; kiemelkedő tárgyilagosság." }
    },

    {
      id: "intl_press",
      name: "Nemzetközi Sajtótudósítók (Civil / Nyílt)",
      short: "Nemzetközi Sajtó",
      country: "GLOBAL",
      bloc: "CIVIL",
      blocLabel: "CIVIL / SAJTÓ",
      logoKey: "press",
      color: "#8ea077",
      confidence: "A",
      confidenceLabel: "A · CIA CSH Vol. I p. III-26 + Pulitzer (1957) + Eyewitness.hu",
      ebi: { preNet: 12, access: 22, cultureLang: 14, shockResilience: 14 },
      scores: { humint: 78, embeddedness: 62, lang: 62, sigint: 45, mobility: 90, border: 76, mandate: 0, speed: 78, accuracy: 80, efficiency: 92 },
      phaseOverrides: {
        p1: { humint: 30, embeddedness: 42, lang: 60, sigint: 28, mobility: 45, border: 40, mandate: 0, speed: 52, accuracy: 74 },
        p2: { humint: 86, embeddedness: 68, lang: 64, sigint: 50, mobility: 96, border: 82, mandate: 0, speed: 84, accuracy: 82 },
        p3: { humint: 94, embeddedness: 76, lang: 66, sigint: 56, mobility: 100, border: 92, mandate: 0, speed: 90, accuracy: 86 },
        p4: { humint: 56, embeddedness: 48, lang: 58, sigint: 36, mobility: 54, border: 78, mandate: 0, speed: 66, accuracy: 78 }
      },
      resources: {
        inCountryFte: { low: 45, mid: 80, high: 130, note: "Budapesten lévő magyar tudósítók (Marton Endre AP, Nyilas Ilona UP) + okt. 25–nov. 3. beáramló nyugati tudósítók és fotósok." },
        externalFte: { low: 40, mid: 75, high: 120, note: "Bécsi, londoni, párizsi és New York-i szerkesztőségi távíró-csapatok." },
        cost1956UsdK: { low: 140, mid: 260, high: 450, basis: "Tudósítói napidíjak, bécsi futár- és telex-díjak, 35 mm-es filmek 42 napos költsége." },
        keyAsset: "Frontvonalbeli utcai jelenlét Budapesten (Rádió, Corvin köz, Köztársaság tér) + 35 mm-es képi bizonyíték."
      },
      standingInterest: {
        priorityLevel: "Tartós budapesti hírügynökségi bázis (AP/UP/Reuters) + krízis-beáramlás",
        whyPermanent:
          "A nagy hírügynökségek 1945 óta tartottak fenn helyi magyar tudósítókat (pl. Marton Endre), mert a kelet-európai reformhullám folyamatos világsajtó-téma volt.",
        preExistingProof:
          "A CIA 1958-as értékelése (CSH Vol. I, p. III-26) elismerte, hogy Budapesten a nyugati újságírók „érthető módon elviszik a pálmát” minden kémszolgálat elől.",
        citations: "CIA CSH Vol. I p. III-26; Pulitzer Prize Archive (1957); Fryer (1956)."
      },
      networkBlueprint: { nodes: 14, stealth: 18, crypto: 15, counterIntel: 5, intelYieldPerTurn: 72, burnResistance: 48, roleSummary: "Nyílt, gyors, rendkívül nagy pontosságú budapesti szemtanú-hálózat." }
    },

    {
      id: "mav_radio",
      name: "MÁV Vasúti Távgépíró & Szabad Rádiók (Spontán)",
      short: "MÁV & Szabad Rádiók",
      country: "HU_CIVIL",
      bloc: "CIVIL",
      blocLabel: "CIVIL / SAJTÓ",
      logoKey: "rail",
      color: "#a7bd88",
      confidence: "A",
      confidenceLabel: "A · CIA CSH Vol. I pp. III-23, III-30–31 (szó szerinti méltatás)",
      ebi: { preNet: 30, access: 23, cultureLang: 25, shockResilience: 14 },
      scores: { humint: 86, embeddedness: 92, lang: 100, sigint: 78, mobility: 84, border: 78, mandate: 0, speed: 94, accuracy: 88, efficiency: 99 },
      phaseOverrides: {
        p1: { humint: 20, embeddedness: 90, lang: 100, sigint: 65, mobility: 90, border: 60, mandate: 0, speed: 80, accuracy: 85 },
        p2: { humint: 92, embeddedness: 95, lang: 100, sigint: 84, mobility: 92, border: 82, mandate: 0, speed: 96, accuracy: 90 },
        p3: { humint: 96, embeddedness: 96, lang: 100, sigint: 88, mobility: 94, border: 88, mandate: 0, speed: 98, accuracy: 92 },
        p4: { humint: 28, embeddedness: 60, lang: 100, sigint: 25, mobility: 22, border: 30, mandate: 0, speed: 34, accuracy: 76 }
      },
      resources: {
        inCountryFte: { low: 120, mid: 280, high: 600, note: "Záhony, Nyíregyháza, Miskolc, Szolnok, Győr és Sopron állomásfőnökei és távgépíró-kezelői + a szabad rádiók önkéntes stábja." },
        externalFte: { low: 0, mid: 5, high: 15, note: "Határon átkelő győri/soproni futárok (nulla külső bürokrácia)." },
        cost1956UsdK: { low: 2, mid: 8, high: 20, basis: "Gyakorlatilag ~0 extra hírszerzési költségvetés: a már meglévő MÁV távgépíró-infrastruktúra spontán, polgári felhasználása." },
        keyAsset: "Országos, zárt MÁV távgépíró-hálózat Záhonytól Győrig — az egyetlen szisztematikus katonai megfigyelőrendszer."
      },
      standingInterest: {
        priorityLevel: "Organikus polgári infrastruktúra („akaratlan szisztematikus hálózat”)",
        whyPermanent:
          "Nem hírszerzésre épült, hanem országos vasúti logisztikára — de minden szovjet páncélos-szállító szerelvény a záhonyi átrakón és a fővonalakon haladt át, közvetlenül a magyar állomásfőnökök szeme előtt.",
        preExistingProof:
          "A CIA (CSH Vol. I, p. III-23) elismerte: a vasutasok „minden látható szervezeti irányítás nélkül... akaratlanul is az egész időszak egyetlen szisztematikus hírszerző-megfigyelő és hírközlő hálózatát alkották” — már okt. 29. 01:23-kor pontos csapatlétszámokat távgépírózva.",
        citations: "CIA CSH Vol. I (MORI 1203072), pp. III-23, III-30–31; Eyewitness.hu."
      },
      networkBlueprint: { nodes: 18, stealth: 25, crypto: 20, counterIntel: 8, intelYieldPerTurn: 82, burnResistance: 42, roleSummary: "Maximális beágyazottságú, valós idejű vasúti távgépíró-lánc; fegyveres elfoglalásig verhetetlen." }
    }
  ],

  // --------------------------------------------------------------------------
  // 4. HUNGARIAN INTELLIGENCE & SECURITY SERVICES — TIME-EVOLVING COOPERATION
  //    MATRIX ACROSS ALL 4 PHASES (Okt. 18 – Nov. 28, 1956)
  // --------------------------------------------------------------------------
  hungarianCooperations: [
    {
      huService: "ÁVH → BM Állambiztonság",
      huId: "avh",
      partner: "KGB (Szovjetunió)",
      partnerId: "kgb",
      phases: {
        p1: { level: "ALÁRENDELT SZÖVETSÉG", score: 98, desc: "Szovjet KGB-tanácsadók ülnek minden ÁVH-főosztályon; közös elhárítási és ügynök-adatcsere." },
        p2: { level: "SZAKADOZÓ / MENEKÜLŐ", score: 45, desc: "Az ÁVH központja összeomlik; egyes tisztek szovjet laktanyákba és a nagykövetségre menekülve informálják Szerovot és Andropovot." },
        p3: { level: "FÖLDALATTI KGB-TÁMASZ", score: 38, desc: "Okt. 28-án hivatalosan feloszlatva; a Tökölre és Szolnokra menekült tisztek letartóztatási listákat és helyismeretet adnak a KGB-nek." },
        p4: { level: "TELJES KGB–BM INTEGRÁCIÓ", score: 96, desc: "Nov. 4. után a KGB közvetlenül újjászervezi a BM Politikai Nyomozó Főosztályt és karhatalmat; közös letartóztatások, deportálások és Fehér Könyv-propaganda." }
      }
    },
    {
      huService: "ÁVH → BM Állambiztonság",
      huId: "avh",
      partner: "StB (Csehszlovákia) & Securitate (Románia)",
      partnerId: "stb",
      phases: {
        p1: { level: "BLOKK-ADATCSERE", score: 82, desc: "Rendszeres kétoldalú határ-, emigrációs és kisebbség-figyelési információcsere (Prága, Bukarest)." },
        p2: { level: "MEGSZAKADT KAPCSOLAT", score: 25, desc: "A budapesti kommunikáció szétesik; az StB és Securitate egyoldalúan lezárja a határokat." },
        p3: { level: "MINIMÁLIS / SZOVJET KÖZVETÍTÉS", score: 15, desc: "A magyar államvédelmi központ hiányában a koordináció kizárólag a KGB-n keresztül fut." },
        p4: { level: "SZOROS MEGTORLÁSI KOORDINÁCIÓ", score: 92, desc: "Közös Nagy Imre-internálás (Snagov: KGB–Securitate–MSZMP/BM), menekült-kiadatások az StB-vel és erdélyi/felvidéki aktacsere." }
      }
    },
    {
      huService: "ÁVH → BM Állambiztonság",
      huId: "avh",
      partner: "UDBA (Jugoszlávia)",
      partnerId: "udba",
      phases: {
        p1: { level: "BIZALMATLAN OLVADÁS", score: 30, desc: "Az 1948–55 közötti nyílt ellenségeskedés (Rajk-per) után 1956 nyarától óvatos diplomáciai enyhülés, de kölcsönös megfigyelés." },
        p2: { level: "ELLENTÉTES CÉLOK", score: 10, desc: "Az UDBA Nagy Imre reformkörét figyeli és támogatja, miközben az ÁVH a keményvonalas MDP-t védi." },
        p3: { level: "MEGSZŰNT", score: 5, desc: "Az ÁVH feloszlik; a jugoszláv nagykövetség nyíltan tart kapcsolatot a forradalmi kormánnyal." },
        p4: { level: "NYÍLT KONFLIKTUS (NAGY IMRE)", score: 12, desc: "A KGB és az új BM-apparátus figyeli a jugoszláv nagykövetséget és nov. 22-én megsérti a menlevelet; hideg konfliktus Belgráddal." }
      }
    },
    {
      huService: "ÁVH → BM Állambiztonság",
      huId: "avh",
      partner: "CIA · MI6 · BND · SDECE",
      partnerId: "cia",
      phases: {
        p1: { level: "FŐ ELHÁRÍTÁSI ELLENSÉG", score: 0, desc: "Szigorú követségi megfigyelés (Katona Géza lehallgatása/követése), nyugati kapcsolatok totális elszigetelése." },
        p2: { level: "MEGBÉNULT ELHÁRÍTÁS", score: 0, desc: "A nyugati követségek előtti ÁVH-megfigyelés okt. 24–28. között ideiglenesen megszűnik." },
        p3: { level: "NINCS ELHÁRÍTÁSI ZÁR", score: 0, desc: "Nyitott nyugati határ: a CIA ~7 beszélője, újságírók és a brit T–54-es mérés akadálytalanul zajlik." },
        p4: { level: "ÚJRAINDULÓ KÉMELHÁRÍTÁS", score: 0, desc: "Mindszenty az amerikai követségen; az újjászervezett BM beépül a 200 000 menekült közé a CIA/BND kikérdezések elhárítására." }
      }
    },
    {
      huService: "MNVK-2 (Magyar Katonai Felderítés)",
      huId: "mnvk2",
      partner: "GRU (Szovjet Katonai Hírszerzés)",
      partnerId: "gru",
      phases: {
        p1: { level: "SZOROS VARSÓI SZERZŐDÉS-INTEGRÁCIÓ", score: 92, desc: "Közös NATO/Ausztria/Jugoszlávia katonai felderítés, szovjet GRU-tanácsadók a budapesti központban." },
        p2: { level: "BELSŐ KETTÉSZAKADÁS", score: 40, desc: "A parancsnoki lánc megbénul: a GRU-hoz lojális tisztek jelenteni próbálnak, mások a magyar nemzetvédelem mellé állnak." },
        p3: { level: "SZELEKTÍV TÁVOLSÁGTARTÁS", score: 25, desc: "A Nagy Imre–Maléter vonal alatt a nyílt GRU-alárendeltség felfüggesztődik, de a szovjet tanácsadók informális csatornái élnek." },
        p4: { level: "TISZTOGATÁS & VISSZAINTEGRÁLÁS", score: 88, desc: "Nov. 4. után a megbízhatatlannak minősített tiszteket leszerelik/letartóztatják, az MNVK-2 visszakerül teljes GRU-fennhatóság alá." }
      }
    },
    {
      huService: "Forradalmi Honvédelmi Bizottmány & Nemzetőrség",
      huId: "nemzetorseg",
      partner: "MÁV Vasúti Távgépíró & Vidéki Tanácsok",
      partnerId: "mav_radio",
      phases: {
        p1: { level: "MÉG NEM LÉTEZIK", score: 0, desc: "Okt. 23. előtt nem volt legális nemzeti forradalmi koordinációs szerv." },
        p2: { level: "SPONTÁN ÖSSZEFONÓDÁS", score: 65, desc: "A forradalmi bizottságok, rendőrök és vasutasok helyi szinten azonnal megosztják a harci és csapatmozgási adatokat." },
        p3: { level: "SZOROS OPERATÍV EGYÜTTMŰKÖDÉS", score: 90, desc: "A MÁV állomásfőnökei valós időben jelentik a záhonyi szovjet bevonulást Győrbe és a Honvédelmi Minisztériumnak (Maléter/Király)." },
        p4: { level: "FEGYVERREL SZÉTVERVE", score: 15, desc: "Tököli letartóztatás (nov. 3.) és a vasúti csomópontok szovjet elfoglalása (nov. 4.) megszakítja a láncolatot." }
      }
    },
    {
      huService: "Forradalmi Honvédelmi Bizottmány & Nemzetőrség",
      huId: "nemzetorseg",
      partner: "Nyugati Szolgálatok (CIA / MI6) & Sajtó",
      partnerId: "intl_press",
      phases: {
        p1: { level: "MÉG NEM LÉTEZIK", score: 0, desc: "Nincs kapcsolat." },
        p2: { level: "NYÍLT SAJTÓHOZZÁFÉRÉS", score: 50, desc: "A felkelők szabad bejárást adnak a nyugati újságíróknak, a nyugati titkosszolgálatokkal viszont nincs működő összeköttetés." },
        p3: { level: "EGYOLDALÚ KÉRÉSEK / T–54 ÁTADÁS", score: 58, desc: "Győr/Veszprém/Sopron futárai rádiókat és híradós képzést kérnek a CIA-tól (elutasítva); felkelők behajtanak a T–54-essel a Brit Követségre; teljes sajtószabadság." },
        p4: { level: "MENEKÜLT-BESZÁMOLÓK", score: 30, desc: "Király Béla és több ezer nemzetőr nyugatra menekülve nov. 6. után a CIA/BND/ENSZ elsődleges szemtanúforrásává válik." }
      }
    }
  ],

  // --------------------------------------------------------------------------
  // 5. PRE-EXISTING NETWORK IMPERATIVE — LITERATURE SYNTHESIS POINTS
  // --------------------------------------------------------------------------
  preExistingLaw: {
    title: "Az „Előzetes Hálózati Kényszer” törvénye (1956-os bizonyíték)",
    subtitle: "Miért csak az tudott érdemi, időben hasznosítható információt adni, akinek 1956. október 23. előtt már eleve működő hálózata volt?",
    leadTimeMonths: "18–36 hónap",
    crisisDays: "13 nap (okt. 23. – nov. 4.)",
    pillars: [
      {
        code: "01 // KIÉPÍTÉSI IDŐIGÉNY",
        title: "Egy fedett HUMINT-hálózat átfutási ideje 18–36 hónap, a forradalom 13 napig tartott",
        body: "Egy működő hírszerző hálózat előfeltétele a jelölt-kutatás, háttérellenőrzés (vetting), rejtjelezett rádiótávíró (W/T) kiképzés, postaládák, konspirációs lakások és anyanyelvi tartótisztek megléte. A CIA bécsi bázisa okt. 23. után 8 nap alatt ~7 nem állományi beszélőt szedett össze — és okt. 23. és nov. 4. között egyetlen belső kapcsolattal sem jött létre második találkozó (CSH p. III-7)."
      },
      {
        code: "02 // KÜSZÖBHATÁS (EBI ≥ 55)",
        title: "Mérhető beágyazottsági küszöb választja el a működő és a vak szereplőket",
        body: "A 15 külön vett szolgálat EBI-adatai éles kettészakadást mutatnak: az 55 pont alatti szereplők (CIA: 14, MI6: 15, BND: 21, SDECE: 9) kivétel nélkül vaksággal és 36–72 órás késéssel küzdöttek, míg az 55 pont feletti struktúrák (MÁV: 92, KGB: 85, GRU: 74, UDBA: 71, ÁVH→BM: 69, MNVK-2: 69, Nemzetőrség: 66, Securitate: 64, Ausztria: 62, Sajtó: 62, StB: 57) valódi operatív vagy valós idejű adatot termeltek."
      },
      {
        code: "03 // AZ IDŐBELI DINAMIKA ÉS A MAGYAR SZOLGÁLATOK PARADOXONA",
        title: "Az ÁVH U-görbéje és a Nemzetőrség 5 napos ablaka bizonyítja a szervezeti tehetetlenséget",
        body: "Az időbeli modellezés rávilágít: az ÁVH/BM és az MNVK-2 rendelkezett ugyan a legmagasabb nyelvi-intézményi beágyazottsággal, de politikai legitimációs válságban napok alatt megbénult (Fázis II–III), míg az új Nemzetőrség/FHB 5 nap alatt nem tudott elhárítást és rejtjeles külkapcsolatot építeni Tököl előtt."
      },
      {
        code: "04 // INFRASTRUKTÚRA MINT HÍRSZERZÉS",
        title: "Amikor egy civil infrastruktúra (MÁV) felülírja a szuperhatalmi kémszolgálatokat",
        body: "A MÁV vasutasok azért tudták okt. 29. 01:23-kor Záhonynál azonnal jelenteni a 3. szovjet hadsereg bevonulását pontos egységszámokkal, mert már eleve ott ültek az ország minden stratégiai csomópontján, zárt távgépíró-hálózattal és anyanyelvi bizalmi láncokkal."
      }
    ]
  },

  // --------------------------------------------------------------------------
  // 6. BALANCED, EVIDENCE-BASED FAQ (18 QUESTIONS INCL. HUNGARIAN SERVICES & TIME)
  // --------------------------------------------------------------------------
  faq: [
    {
      id: "faq-01",
      cat: "methodology",
      catLabel: "Módszertan & Mérőszámok",
      q: "Hogyan keletkeztek a 0–100-as mérőszámok? Nem szubjektív becslés-e az egész?",
      a: "Minden egyes 0–100 mutatót explicit, nyilvános definícióhoz és 0 / 50 / 100 levéltári horgonypontokhoz kötöttünk (lásd a Mérőszám-kódexet). Ahol kemény levéltári adat áll rendelkezésre (pl. CIA: 1 rezidens tiszt, 0 bécsi magyar tartótiszt, 0% mandátum; CNSAS: ~18 755 Securitate fő; ÁBTL: ÁVH létszám), ott „A” megbízhatósági fokozatot jelölünk. Ahol értelmezési vita van, ott a Parametrikus Szimulátorban Te magad módosíthatod a súlyokat, az időfázist és a feltételezéseket."
    },
    {
      id: "faq-02",
      cat: "methodology",
      catLabel: "Módszertan & Mérőszámok",
      q: "Mit mér pontosan a Beágyazottsági Index (EBI), és miben más, mint a puszta HUMINT létszám?",
      a: "A HUMINT létszám azt mutatja, hány forrás aktív a krízis idején, a Beágyazottsági Index (EBI = 0–100) viszont a strukturális gyökereket méri négy összetevőből: (1) válság előtti hálózati mélység (0–30), (2) társadalmi/intézményi hozzáférés (0–25), (3) tolmácsmentes nyelvi-kulturális beépültség (0–25) és (4) sokkállóság (0–20). Így látható, miért zuhan az ÁVH sokkállósága (4/20) a magas előzetes hálózat (26/30) ellenére, vagy miért éri el a MÁV a 92/100 EBI-t."
    },
    {
      id: "faq-03",
      cat: "hungarian",
      catLabel: "Magyar Szolgálatok & Időmodell",
      q: "Miért szerepel három külön magyar szolgálat (ÁVH→BM, MNVK-2 és Nemzetőrség/FHB), és hogyan változtak az időben?",
      a: "Mert 1956 őszén a magyar állambiztonsági és katonai felderítő szféra nem volt egységes, és 42 nap alatt drámai átalakuláson ment át: (1) az ÁVH→BM politikai állambiztonság okt. 18–22-én csúcson volt, okt. 28–30-án összeomlott és feloszlatták, majd nov. 4. után KGB-irányítással újjáépült (U-görbe); (2) az MNVK-2 katonai felderítés a GRU-hoz kötődött, a forradalomban kettészakadt és megbénult; (3) a Forradalmi Honvédelmi Bizottmány és Nemzetőrség (Maléter, Király, Kopácsi) okt. 28. és nov. 3. között próbált szuverén hazai rendészeti-felderítő hálózatot építeni, mielőtt a tököli csapda és a szovjet invázió szétverte."
    },
    {
      id: "faq-04",
      cat: "hungarian",
      catLabel: "Magyar Szolgálatok & Időmodell",
      q: "Kikkel és hogyan működtek együtt a magyar szolgálatok 1956 négy időfázisában?",
      a: "Fázis I-ben (okt. 18–22.) az ÁVH a KGB közvetlen tanácsadói alárendeltségében és az StB/Securitate blokk-adatcseréjében, az MNVK-2 pedig a GRU-val szoros munkamegosztásban működött. Fázis II–III-ban (okt. 23–nov. 3.) ezek a csatornák felszakadtak: a forradalmi Nemzetőrség/FHB a MÁV vasutasokkal, a vidéki tanácsokkal és a szabad sajtóval működött együtt, míg a szovjet bázisokra menekült ÁVH-tisztek a KGB-t segítették. Fázis IV-ben (nov. 4–28.) a KGB közvetlenül újjászervezte a BM Politikai Nyomozó Főosztályt, amely azonnal szoros együttműködésbe lépett a Securitate-val (Snagov) és az StB-vel (északi határzár)."
    },
    {
      id: "faq-05",
      cat: "networks",
      catLabel: "Beágyazottság & Hálózatok",
      q: "Valóban igaz, hogy csak az tudott érdemi információt adni 1956-ban, akinek már eleve működő hálózata volt?",
      a: "Igen — egy fedett HUMINT-hálózat biztonságos felépítése békeidőben is 18–36 hónapot vesz igénybe, a magyar forradalom fegyveres szakasza viszont mindössze 13 napig tartott (okt. 23. – nov. 4.). Ezért a CIA, MI6, BND és SDECE nem tudott időben budapesti hálózatot építeni; kizárólag a már eleve helyben lévő vagy beépült struktúrák (KGB, GRU, UDBA, StB/Securitate a határokon, a helyi MÁV távgépíró és a budapesti sajtó) tudtak időben érdemi jelentéseket adni."
    },
    {
      id: "faq-06",
      cat: "networks",
      catLabel: "Beágyazottság & Hálózatok",
      q: "Miért érdekelte (vagy nem érdekelte) állandó jelleggel Magyarország a nagyhatalmi szolgálatokat 1945–1956 között?",
      a: "A Szovjetunió (KGB/GRU) számára Magyarország egzisztenciális fontosságú volt az 1955-ös osztrák kivonulás utáni Déli Hadseregcsoport, a pécsi uránbányák és a blokk-kohézió miatt. A szomszédok (UDBA, StB, Securitate) a kisebbségi kérdések (Vajdaság, Felvidék, Erdély) és a rezsimstabilitás miatt állandóan figyelték. Ezzel szemben az USA, UK és Franciaország számára Magyarország 1955–56-ban másod- vagy harmadrangú célpont volt (a CIA bécsi listáján „utolsó előtti helyen”), mert a fő figyelem a Szovjetunióra, az NDK-ra, Lengyelországra és 1956 őszén a Szuezi-válságra irányult."
    },
    {
      id: "faq-07",
      cat: "resources",
      catLabel: "Erőforrások & Költségek",
      q: "Hogyan lehet összehasonlítani a CIA dollár-költségvetését a KGB, a Securitate vagy az ÁVH rubel/lej/forint kiadásaival?",
      a: "Minden szolgálat 42 napos ráfordítását két lépcsőben szabványosítottuk: (1) Magyarország-specifikus FTE (teljes munkaidős egyenérték) létszámra bontottuk (belföldi + külső), és (2) 1956-os USD vásárlóerő-paritásos (PPP) munkaerő- és technikai pótlási költségre számoltuk át, majd 2026-os USD-re is kivetítettük (×11,6 CPI). A PPP-konverziós szorzó (0,6×–1,5×) szabadon állítható a szimulátorban."
    },
    {
      id: "faq-08",
      cat: "resources",
      catLabel: "Erőforrások & Költségek",
      q: "Miért szerepel külön mind a 15 szolgálat/szereplő összevonás nélkül?",
      a: "Mert minden szervezet teljesen eltérő létszámmal, motivációval, beágyazottsággal, időbeli pályával és költségszerkezettel dolgozott. Külön választva (pl. StB vs. Securitate, ÁVH→BM vs. MNVK-2 vs. Nemzetőrség, Nemzetközi Sajtó vs. MÁV) válik csak átláthatóvá és vitathatatlanná az egyes hálózatok valódi teljesítménye."
    },
    {
      id: "faq-09",
      cat: "myths",
      catLabel: "Szolgálatok & Mítoszok",
      q: "Ha a CIA finanszírozta a Szabad Európa Rádiót (RFE) és a Focus léggömb-akciót, akkor mégis „benne volt” 1956-ban?",
      a: "Fontos elválasztani a lélektani hadviselést (propaganda/rádiózás) a terepi operatív felderítéstől és fegyveres szervezéstől. A CIA finanszírozta a müncheni RFE-t és a Focus röplap-akciót, amelyek hamis reményeket keltettek, de a feloldott iratok (MORI 1203072) cáfolják, hogy a CIA szervezte volna a forradalmat, fegyvert adott volna, vagy működő belföldi ügynökhálózata lett volna. A szimulátorban külön csúszkával tesztelheted az RFE beszámításának hatását."
    },
    {
      id: "faq-10",
      cat: "myths",
      catLabel: "Szolgálatok & Mítoszok",
      q: "Mi történt a hírhedt „Red Sox / Red Cap” CIA emigráns csapatokkal?",
      a: "A Red Sox / Red Cap program valóban létezett az 1950-es évek elején Nyugat-Németországban, de 1956 október–novemberében Eisenhower elnök és Allen Dulles CIA-igazgató NEM engedélyezte a bevetésüket Magyarországon. A Kádár-korszak „Fehér Könyvei” ennek ellenére nyugati kommandók tömeges ledobásáról beszéltek — ezt mind a CIA feloldott iratai, mind az ÁBTL kutatásai cáfolják."
    },
    {
      id: "faq-11",
      cat: "myths",
      catLabel: "Szolgálatok & Mítoszok",
      q: "Tényleg nem tudta a CIA előre a november 4-i szovjet támadást?",
      a: "A nyers tényadatok már október 30–31-én eljutottak Bécsbe a MÁV állomásfőnökeinek távgépíróján és győri futárokon át. A kudarc elemzési kudarc volt: a CIA 1958-ban maga ismerte be (CSH Vol. I, p. III-31), hogy „a vágyvezérelt vakság csúcsa” volt azt feltételezni, hogy az új szovjet hadosztályok csak a kivonulást fedezik."
    },
    {
      id: "faq-12",
      cat: "myths",
      catLabel: "Szolgálatok & Mítoszok",
      q: "Hogyan szerzett az MI6 technikai adatokat a szovjet T–54-es harckocsiról, ha nem volt magyar hálózata?",
      a: "Magyar felkelők zsákmányoltak egy vadonatúj szovjet T–54-es harckocsit, és behajtottak vele a budapesti Harmincad utcai Brit Követség udvarára. James Cowley alezredes katonai attasé megmérte a páncélzatot és a 100 mm-es löveget — ez közvetlenül a 105 mm-es Royal Ordnance L7 NATO-löveg kifejlesztéséhez vezetett."
    },
    {
      id: "faq-13",
      cat: "myths",
      catLabel: "Szolgálatok & Mítoszok",
      q: "Milyen szerepet játszott a jugoszláv UDBA Nagy Imre menedékjogában és elrablásában?",
      a: "Kettős, tragikus szerepet: mély kétnyelvű kapcsolatai révén nov. 4-én befogadta Nagy Imrét és ~40 társát, de Tito a nov. 2–3-i brioni találkozón már beleegyezett a szovjet intervencióba. Amikor Nagy Imre nov. 22-én Kádár menlevelével kilépett a követségről, a KGB elrabolta a buszt és a Securitate segítségével Snagovba szállította."
    },
    {
      id: "faq-14",
      cat: "networks",
      catLabel: "Beágyazottság & Hálózatok",
      q: "Miért múlta felül a MÁV és a nemzetközi sajtó a milliárdos szuperhatalmi hírszerző szolgálatokat?",
      a: "Információs értelemben azért, mert három kulcsdimenzióban verték meg a nyugati titkosszolgálatokat: (1) fizikai jelenlét Budapest utcáin és a vasúti csomópontokon, (2) anyanyelvi vagy közvetlen szemtanúi hozzáférés, (3) 0 bürokratikus határtilalom. A CIA 1958-as belső története elismerte, hogy a sajtó „vitte el a pálmát”, a MÁV pedig az egyetlen szisztematikus megfigyelő hálózat volt."
    },
    {
      id: "faq-15",
      cat: "simulator",
      catLabel: "Szimulátor & Oktatás",
      q: "Mire való a Hálózati Harcoló Inkubátor? Nem játékosítja el egy tragédia emlékét?",
      a: "A Hálózati Harcoló Inkubátor nem harci játék, hanem rendszermodellező és forráskritikai oktatószimulátor. Matematikailag átlátható módon vizsgálja, hogyan hat egymásra 2–4 szembenálló vagy együttműködő hálózat eltérő beágyazottság, elhárítás, rejtjelbiztonság és időbeli sokk (pl. okt. 28. ÁVH-összeomlás, nov. 4. Forgószél) mellett — beleértve a Monte Carlo érzékenységvizsgálatot."
    },
    {
      id: "faq-16",
      cat: "simulator",
      catLabel: "Szimulátor & Oktatás",
      q: "Hogyan használhatják középiskolai történelemtanárok a 12 óratervet és az e-learning felületet?",
      a: "A 12 óraterv 11–12. évfolyamra és emelt érettségi fakultációra készült, 45 perces bontásban, kész tényanyaggal, forrásrészletekkel és egykattintásos nyomtatható nézettel. Az E-learning akadémia önálló tanulásra és vizsgaszimulátoros tudásellenőrzésre szolgál."
    },
    {
      id: "faq-17",
      cat: "methodology",
      catLabel: "Módszertan & Mérőszámok",
      q: "Milyen hiányosságai vagy vakfoltjai vannak ennek az adatbázisnak? Mi az, amit még ma sem tudunk biztosan?",
      a: "Számos moszkvai KGB/FSZB és GRU operatív ügyirat, valamint a brit SIS és francia SDECE operatív dossziéinak többsége ma is zárt; a 42 napos pénzügyi költségbecslések PPP-arányosítások. Ezért minden sornál megadjuk a [min–max] sávot és az A/B/C megbízhatósági fokozatot."
    },
    {
      id: "faq-18",
      cat: "simulator",
      catLabel: "Szimulátor & Oktatás",
      q: "Hogyan hivatkozhatok a projektre, az adatbázisra és a tanulmányra dolgozatban vagy kutatásban?",
      a: "A Publikáció oldalon (publication.html) egy kattintással másolható APA 7 és BibTeX hivatkozás található, a teljes módszertan és adatmodell pedig a Dokumentáció oldalon (documentation.html) és a GitHub-repóban érhető el."
    }
  ]
};
