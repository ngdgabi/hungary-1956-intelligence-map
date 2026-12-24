// French (FR) — Service-Antagonistic Module ("Reconnaissance opérationnelle 1956 ?")
window.DOSSIER_ANTAG_LOCALES = window.DOSSIER_ANTAG_LOCALES || {};
window.DOSSIER_ANTAG_LOCALES.fr = {
  pageTitle: "Reconnaissance opérationnelle 1956 ? — Carte antagoniste des services, ressources & critique des sources",
  metaDescription:
    "Reconnaissance opérationnelle 1956 ? — Dossier géospatial antagoniste comparant les ressources réelles de 1956, les angles morts et les archives de la CIA, du MI6, du BND, du SDECE, du KGB, du GRU, de l'ÁVH, de la StB, de la Securitate, de l'UDBA et de la presse de terrain (18 oct. – 28 nov. 1956).",

  navBrand: "[RECON. OPÉRATIONNELLE 1956 ?]",
  navLinks: {
    map: "Carte (22)",
    resources: "Choc des moyens",
    countries: "Par pays",
    myths: "Mythes & Presse",
    literature: "Bibliographie",
    archives: "Sources"
  },

  hero: {
    badgeLeft: "DOSSIER ANTAGONISTE DES SERVICES · 10 SERVICES · 22 SITES",
    badgeRight: "FENÊTRE : 18 OCT. – 28 NOV. 1956",
    titleLine1: "Reconnaissance opérationnelle",
    titleLine2: "1956 ?",
    sub1: "CIA · MI6 · BND · SDECE  VS.  KGB · GRU · ÁVH · StB · SECURITATE  VS.  UDBA · PRESSE · MÁV",
    sub2: "RESSOURCES, ANGLES MORTS & RÉALITÉ DÉCLASSIFIÉE",
    sub3: "MORI 1203072 · NOTES MALINE · ÁBTL",
    leadHtml:
      "Y a-t-il réellement eu une reconnaissance opérationnelle occidentale à l'intérieur de la Hongrie à l'automne 1956 ? La confrontation des archives déclassifiées américaines, soviétiques, hongroises et européennes révèle une asymétrie saisissante : les agences occidentales observaient depuis l'extérieur avec <strong>zéro réseau clandestin, de graves déficits linguistiques et des ordres stricts de non-intervention</strong>, tandis que le <strong>KGB/GRU soviétique et les services du Pacte de Varsovie</strong> exerçaient un contrôle coercitif écrasant — et que <strong>les journalistes de première ligne ainsi que les cheminots des MÁV</strong> fournissaient le renseignement en temps réel le plus précis.",
    ctaMap: "Ouvrir la carte antagoniste",
    ctaResources: "Comparateur service contre service"
  },

  mapBlocs: {
    title: "Filtre par bloc antagoniste",
    ALL: "Tous les blocs (22 sites)",
    WEST: "Renseignement occidental (CIA · MI6 · BND · SDECE)",
    EAST: "Bloc soviétique et de l'Est (KGB · GRU · ÁVH · StB · Securitate)",
    NEUTRAL_REG: "Neutres & Yougoslavie (UDBA · Autriche)",
    CIVIL: "Presse civile · Chemins de fer MÁV · Radios libres"
  },

  extraCountryOption: {
    EAST_BLOC: "Services partenaires du Bloc de l'Est (StB · Securitate)"
  },

  extraRoutes: {
    "snagov-deportation-arc": "Itinéraire d'enlèvement KGB / Securitate (Budapest → Snagov, 22–23 nov.)",
    "warsaw-cordon": "Cordon frontalier extérieur du Pacte de Varsovie / StB–KGB–Securitate"
  },

  extraRouteLegend: {
    "snagov-deportation-arc": "KGB/Securitate → Enlèvement vers Snagov",
    "warsaw-cordon": "Cordon frontalier StB–KGB–Securitate"
  },

  extraLocations: {
    "koztarsasag-ter-avh": {
      name: "Köztársaság tér — Effondrement de l'ÁVH & presse de terrain",
      city: "Budapest VIIIe (Siège du Parti de Budapest)",
      countryName: "Hongrie (ÁVH / Presse internationale)",
      service: "Garnison ÁVH en déroute · Photojournalistes internationaux",
      undercoverCount: "Garnison ÁVH submergée · 0 agent clandestin occidental · Presse de terrain",
      languageStatus: "Hongrois natif + photojournalistes internationaux",
      coverageRating: "Effondrement sécuritaire interne & projecteurs de la presse mondiale",
      dateActive: "30 oct. 1956",
      citation: "Archives ÁBTL ; Tabajdi & Ungváry (2008) ; LIFE / Paris Match",
      quote:
        "Le siège de la place Köztársaság le 30 octobre marqua l'effondrement visible de la police politique hongroise (ÁVH) — documenté pour le monde entier non par des espions étrangers, mais par des photojournalistes en première ligne (dont Jean-Pierre Pedrazzini, mortellement blessé).",
      details:
        "À la suite du siège du 30 octobre, le commandement central de l'ÁVH se désintégra et des dossiers furent détruits, incitant les conseillers du KGB soviétique à planifier une police politique restructurée au sein du ministère de l'Intérieur (BM) sous János Kádár. Le photographe franco-suisse de Paris Match Jean-Pierre Pedrazzini y fut mortellement blessé par balles."
    },
    "komarno-stb-border": {
      name: "Komárno / Bratislava — Cordon frontalier de la StB tchécoslovaque",
      city: "Frontière nord tchécoslovaco-hongroise",
      countryName: "Tchécoslovaquie (Bloc de l'Est)",
      service: "StB (Státní bezpečnost) · Gardes-frontières (PS) · Liaison KGB",
      undercoverCount: "Des centaines d'officiers de contre-espionnage de la StB et de sécurité frontalière",
      languageStatus: "Slovaque / tchèque + officiers et informateurs bilingues de minorité hongroise",
      coverageRating: "Verrouillage hermétique au nord & police anti-contagion",
      dateActive: "24 oct. – 28 nov. 1956",
      citation: "Archives de la Sécurité d'État tchèques/slovaques (ABS/ÚPN) ; Rapports du Pacte de Varsovie",
      quote:
        "Prague et la StB bouclèrent hermétiquement la frontière hongroise et lancèrent des arrestations préventives pour écraser les mouvements de solidarité parmi les Hongrois de Slovaquie et les étudiants universitaires.",
      details:
        "Tandis que les agences occidentales improvisaient le long de la frontière autrichienne, la StB tchécoslovaque se coordonna étroitement avec les conseillers du KGB pour ériger un cordon militaire et de renseignement au nord, interceptant les réfugiés et empêchant toute contagion révolutionnaire."
    },
    "oradea-securitate-border": {
      name: "Oradea / Arad — Surveillance frontalière de la Securitate roumaine",
      city: "Frontière orientale roumano-hongroise",
      countryName: "Roumanie (Bloc de l'Est)",
      service: "Securitate · Troupes intérieures roumaines · Liaison KGB",
      undercoverCount: "Vaste réseau de la Securitate en Transylvanie et sur la frontière",
      languageStatus: "Roumain + important réseau d'informateurs hungarophones",
      coverageRating: "Isolement complet à l'est & répression en Transylvanie",
      dateActive: "24 oct. – 28 nov. 1956",
      citation: "Études d'archives du CNSAS (Bucarest) ; Granville (2004)",
      quote:
        "Le régime de Gheorghiu-Dej et la Securitate servirent d'arrière-base politique et sécuritaire à l'intervention soviétique — bouclant la frontière, écrasant les manifestations étudiantes à Timișoara et Cluj, et préparant la détention secrète d'Imre Nagy.",
      details:
        "La Securitate roumaine ferma la frontière orientale, arrêta des milliers d'étudiants et d'intellectuels manifestant leur solidarité en Transylvanie et dans le Banat, et fournit au KGB une base logistique directe."
    },
    "snagov-internment": {
      name: "Snagov — Internement d'Imre Nagy par le KGB / la Securitate",
      city: "Snagov (Nord de Bucarest, Roumanie)",
      countryName: "Roumanie / Opération conjointe avec le KGB soviétique",
      service: "KGB soviétique (Serov) · Garde et interrogatoire de la Securitate roumaine",
      undercoverCount: "Appareil conjoint KGB–Securitate de détention et de surveillance",
      languageStatus: "Interprètes et interrogateurs russophones, roumanophones et hungarophones",
      coverageRating: "Détention hermétique & écoutes clandestines (dès le 23 nov. 1956)",
      dateActive: "23 nov. 1956 – avr. 1957",
      citation: "Notes de Snagov d'Imre Nagy ; Békés, Byrne & Rainer (2002) ; CNSAS",
      quote:
        "Immédiatement après l'enlèvement du 22 novembre par le KGB à Budapest, Imre Nagy et ses compagnons furent secrètement transférés par avion en Roumanie et détenus sous stricte garde conjointe KGB–Securitate dans une villa à Snagov.",
      details:
        "La déportation à Snagov illustra l'intégration sécuritaire du Bloc de l'Est : pendant que les services occidentaux organisaient à peine des débriefings de réfugiés en Autriche, le KGB et la Securitate exécutaient une exfiltration clandestine transfrontalière isolant le Premier ministre légitime de Hongrie avant son exécution en 1958."
    }
  },

  resourcesSection: {
    eyebrow: "[03 // COMPARATEUR ANTAGONISTE DES RESSOURCES & CAPACITÉS]",
    meta: "10 SERVICES · 6 DIMENSIONS DE RESSOURCES · CONFRONTATION FACE À FACE",
    heading: "Asymétrie des moyens : qui contrôlait réellement quoi entre le 18 octobre et le 28 novembre 1956 ?",
    intro:
      "La mythologie de la guerre froide imaginait une « guerre d'espions » symétrique à Budapest. Ce tableau de bord antagoniste confronte les acteurs occidentaux, du Bloc de l'Est, neutres/régionaux et civils d'information à travers six indicateurs archivistiques de ressources.",
    visualCaption: "[TABLE D'OPÉRATIONS // NOVEMBRE 1956 · RAPPORT DE FORCES]",

    blocsSummary: [
      {
        bloc: "BLOC A · RENSEIGNEMENT OCCIDENTAL",
        agencies: "CIA · MI6 (SIS) · BND · SDECE · RFE",
        stat: "1 résident à Budapest · 0 réseau clandestin",
        verdict: "Stricte interdiction d'intervention de Washington (mandat 0 %), diversion de Suez et déficit linguistique aigu à Vienne. Les capacités réelles se limitaient à l'écoute radio extérieure (RFE) et au débriefing des réfugiés après le 6 novembre."
      },
      {
        bloc: "BLOC B · BLOC SOVIÉTIQUE & DE L'EST",
        agencies: "KGB · GRU · ÁVH→BM · StB · Securitate",
        stat: "Des centaines d'officiers · 17 divisions · Mandat 100 %",
        verdict: "Après le choc initial des 23–28 octobre et l'effondrement de l'ÁVH, seul appareil opérationnel et coercitif de masse dans le pays : guet-apens de Tököl (3 nov.), opération Tourbillon (4 nov.), bouclage frontalier StB/Securitate et enlèvement vers Snagov (22–23 nov.)."
      },
      {
        bloc: "BLOC C · NEUTRES & YOUGOSLAVIE",
        agencies: "UDBA (Yougoslavie) · Autriche · Suisse · Croix-Rouge",
        stat: "Accès légal · Rapports bilingues",
        verdict: "L'UDBA yougoslave bénéficia d'une visibilité politique intime sur le cercle d'Imre Nagy (asile du 4 au 22 nov.), tandis que les convois autrichiens et neutres livrèrent des comptes rendus de terrain plus pondérés et moins biaisés que les diplomates occidentaux (CSH Vol. I, p. III-25)."
      },
      {
        bloc: "BLOC D · PRESSE CIVILE & CHEMINS DE FER MÁV",
        agencies: "Correspondants étrangers · Téléscripteurs MÁV · Radios libres",
        stat: "Meilleure précision de terrain en temps réel",
        verdict: "De l'aveu même de la CIA en 1958, les journalistes présents à Budapest « remportèrent la palme » pour le reportage de rue, tandis que les chefs de gare spontanés des MÁV constituèrent le seul réseau systématique d'alerte militaire en Hongrie."
      }
    ],

    comparatorTitle: "Comparateur interactif antagoniste service contre service",
    selectLeftLabel: "Camp A (Service 1)",
    selectRightLabel: "Camp B (Service 2)",
    presetsLabel: "Duels rapides :",
    presets: [
      { left: "cia", right: "kgb", label: "CIA vs. KGB" },
      { left: "mi6", right: "gru", label: "MI6 vs. GRU" },
      { left: "bnd", right: "stb_sec", label: "BND vs. StB / Securitate" },
      { left: "udba", right: "kgb", label: "UDBA vs. KGB" },
      { left: "cia", right: "press_mav", label: "CIA vs. Presse & MÁV" }
    ],

    metricLabels: {
      humint: "HUMINT interne / Réseau de résidents",
      lang: "Capacité linguistique hongroise",
      sigint: "Technique / Radio / SIGINT",
      mobility: "Mobilité & accès dans les rues de Budapest",
      border: "Réseau transfrontalier / Cordon",
      mandate: "Mandat d'intervention opérationnelle"
    },

    detailLabels: {
      personnel: "Personnel confirmé",
      tech: "Moyens techniques & transmissions",
      mandate: "Mandat politique & contraintes",
      blindspot: "Angle mort opérationnel majeur",
      clash: "Point d'affrontement antagoniste direct",
      source: "Source archivistique primaire"
    },

    matrixTitle: "Matrice complète des ressources des 10 services (indice archivistique relatif 0–100)",
    matrixCols: ["Service", "Bloc", "HUMINT", "Langue", "SIGINT", "Mobilité", "Frontière", "Mandat"],

    blocTags: {
      WEST: "OCCIDENTAL",
      EAST: "BLOC DE L'EST",
      NEUTRAL_REG: "NEUTRE / YU",
      CIVIL: "CIVIL / PRESSE"
    },

    profiles: {
      cia: {
        name: "CIA (États-Unis)",
        short: "CIA (É.-U.)",
        personnel: "1 résident hungarophone à Budapest (Géza Katona) + 1 opérateur radio détaché (TDY, 2 nov.) ; 0 officier traitant hungarophone à Vienne le 23 oct. → ~7 hungarophones improvisés à la frontière au 31 oct. + 2 agents contractuels.",
        tech: "Télex de Budapest coupé, émetteur de secours tardif le 2 nov. ; écoute ondes courtes de RFE à Munich non intégrée aux opérations de Vienne ; zéro poste radio clandestin prépositionné chez les insurgés.",
        mandate: "Mandat d'action 0 % : les directives du siège des 28 oct. et 1er nov. interdisaient strictement tout transfert d'armes ou tout acte pouvant justifier une accusation d'intervention.",
        blindspot: "Budapest (« le centre de la tempête ») et toute la Hongrie orientale ; n'apprit le franchissement soviétique à Záhony que de quatrième main.",
        clash: "Érigée par la propagande du KGB et de Kádár en cerveau ennemi alors qu'elle était dans les faits aveugle et strictement cantonnée à l'observation frontalière.",
        source: "CIA CSH Vol. I (MORI 1203072), p. III-1–31 ; MORI 1203073"
      },
      kgb: {
        name: "KGB (Union soviétique)",
        short: "KGB (URSS)",
        personnel: "Le président du KGB, le général Ivan Serov, personnellement présent à Tököl + la résidenture de l'ambassadeur Iouri Andropov + des dizaines à des centaines d'officiers de contre-espionnage militaire (OO) et de liaisons bilingues ÁVH/Subcarpatie.",
        tech: "Liaisons chiffrées directes avec le Kremlin, réseaux radio militaires, surveillance de masse, logistique d'arrestation et de déportation transfrontalière (Záhony–Snagov).",
        mandate: "Autorité politique et coercitive à 100 % du Présidium du PCUS (piège de Tököl le 3 nov., purges massives, enlèvement d'Imre Nagy le 22 nov.).",
        blindspot: "Sous-estimation du 23 au 28 octobre de la fureur populaire spontanée et de la désintégration soudaine de l'ÁVH hongroise.",
        clash: "Frappes directes par ruse contre la délégation militaire hongroise (Maléter) et l'asile de l'ambassade de Yougoslavie (enlèvement de Nagy).",
        source: "Notes Maline (CWIHP) ; Télégrammes de Serov ; SBU/ÁBTL (Baráth 2022)"
      },
      gru: {
        name: "GRU (Renseignement militaire soviétique)",
        short: "GRU (URSS)",
        personnel: "Corps spécial et directions de reconnaissance au sein des 17 divisions soviétiques d'invasion (Záhony, Szolnok, Tököl, Transdanubie).",
        tech: "SIGINT tactique militaire, reconnaissance aérienne, cartographie opérationnelle, renseignement logistique blindé (opération Tourbillon).",
        mandate: "Autorité opérationnelle militaire à 100 % pour l'encerclement total de Budapest et le contrôle des nœuds de transport nationaux.",
        blindspot: "Impréparation au combat urbain lors de la première intervention du 24 octobre et trafic radio précipité en clair ensuite intercepté par le SIGINT occidental (CSH p. III-23).",
        clash: "Domination écrasante en reconnaissance militaire face aux insurgés — mais un char T-54 capturé offrit aux Britanniques (Cowley) un coup de maître en renseignement technique.",
        source: "TsAMO / Kramer (1998) ; CSH Vol. I, p. III-23 [98]"
      },
      mi6: {
        name: "MI6 / SIS (Royaume-Uni)",
        short: "MI6 (R.-U.)",
        personnel: "0 réseau clandestin actif confirmé à Budapest ; 1–2 officiers diplomatiques/attachés au 6, Harmincad utca (Sir Leslie Fry, Lt-Col. James Cowley).",
        tech: "Télégrammes chiffrés de la légation, valise diplomatique, relevés techniques directs sur blindé (glacis et canon de 100 mm du T-54).",
        mandate: "Mandat paramilitaire 0 % ; l'attention militaire et de renseignement de Londres était massivement absorbée par la crise de Suez (29 oct. – 7 nov.).",
        blindspot: "Absence totale de réseaux d'agents internes ; le bilan de la CIA de 1958 qualifia la couverture des liaisons alliées de « négligeable ».",
        clash: "Victoire de renseignement technique contre les blindés soviétiques grâce à l'inspection du T-54 (catalysant directement le canon OTAN Royal Ordnance L7 de 105 mm).",
        source: "CSH Vol. I, p. III-25 ; FO 371 / Fry (1978) ; Aldrich (2001)"
      },
      bnd: {
        name: "BND / Organisation Gehlen (Allemagne de l'Ouest)",
        short: "BND (RFA)",
        personnel: "0 officier clandestin confirmé à Budapest ; QG de Pullach ainsi que d'importantes équipes de débriefing à la frontière autrichienne et auprès des émigrés.",
        tech: "Fichiers d'émigrés, postes de débriefing en Autriche, écoute radio extérieure (en pleine transition officielle d'avril 1956 de l'Organisation Gehlen vers le BND).",
        mandate: "Mandat d'action intérieure 0 % ; strictement concentré sur la collecte externe et l'interrogatoire systématique des ~200 000 réfugiés après le 4 novembre.",
        blindspot: "Combats de rue en temps réel et basculements politiques à Budapest entre le 23 octobre et le 4 novembre.",
        clash: "Lutte indirecte de renseignement avec le contre-espionnage du Bloc de l'Est (StB/KGB) autour de l'exploitation de la vague de réfugiés en Autriche.",
        source: "Commission historique indépendante du BND (Hechelhammer / Müller) ; CSH p. III-25"
      },
      sdece: {
        name: "SDECE (France)",
        short: "SDECE (FR)",
        personnel: "0 agent clandestin confirmé à Budapest ; personnel diplomatique de la rue Lendvay et poste d'écoute à Vienne.",
        tech: "Canaux diplomatiques chiffrés et veille limitée sur l'Europe centrale.",
        mandate: "Mandat d'action 0 % ; Paris était entièrement engagé dans l'opération Mousquetaire en Égypte (Suez).",
        blindspot: "Absence complète d'infrastructure de terrain hungarophone prépositionnée.",
        clash: "Les photojournalistes français de première ligne (ex. Jean-Pierre Pedrazzini, Paris Match) surclassèrent largement le renseignement d'État français sur le terrain.",
        source: "CSH Vol. I, p. III-25 [100] ; Consensus archivistique sur la guerre froide"
      },
      udba: {
        name: "UDBA & Ambassade de Yougoslavie",
        short: "UDBA (YU)",
        personnel: "L'ambassadeur Dalibor Soldatić ainsi que des diplomates bilingues et des officiers de liaison de l'UDBA au 92/b, Dózsa György út et via les canaux de Belgrade.",
        tech: "Liaisons chiffrées directes avec Belgrade, surveillance de la frontière sud et accès politique intime au premier cercle d'Imre Nagy.",
        mandate: "Marge diplomatico-sécuritaire contrainte : louvoiement après l'acquiescement de Tito à Brioni entre les pressions de Moscou et les engagements d'asile.",
        blindspot: "Incapacité d'empêcher l'enlèvement effronté de Nagy par le KGB le 22 novembre juste devant la grille de l'ambassade.",
        clash: "Vive confrontation diplomatique et de renseignement avec le KGB soviétique autour de l'asile accordé du 4 au 22 novembre à Imre Nagy et à ~40 proches.",
        source: "Granville (2004) ; Békés, Byrne & Rainer (2002) ; Archives yougoslaves du CWIHP"
      },
      avh: {
        name: "ÁVH → Sécurité d'État du BM (Hongrie)",
        short: "ÁVH / BM",
        personnel: "Vaste appareil de sécurité intérieure avant le 23 octobre, effondré du 23 au 30 octobre puis reconstruit après le 4 novembre sous supervision du KGB au sein du ministère de l'Intérieur (BM).",
        tech: "Écoutes téléphoniques intérieures, registres d'informateurs et dossiers (en partie détruits pendant le soulèvement, reconstitués à partir de la mi-novembre).",
        mandate: "Formellement dissoute par Imre Nagy le 28 octobre ; rétablie avec un vaste mandat répressif sous János Kádár après le 4 novembre.",
        blindspot: "Échec catastrophique à anticiper le soulèvement populaire massif et son propre effondrement interne.",
        clash: "Combats de rue directs contre les insurgés (Maison de la Radio, Köztársaság tér), suivis de la fabrication du mythe propagandiste des « Livres blancs ».",
        source: "ÁBTL (Budapest) ; Tabajdi & Ungváry (2008) ; Müller (ÁBTL)"
      },
      stb_sec: {
        name: "StB (Tchécoslovaquie) & Securitate (Roumanie)",
        short: "StB & Securitate",
        personnel: "Des milliers d'officiers de sécurité frontalière et de police secrète verrouillant les frontières nord (Komárno–Bratislava) et est (Oradea–Arad), plus la garde de Snagov.",
        tech: "Cordons frontaliers hermétiques, vastes réseaux d'informateurs au sein des minorités hungarophones, coordination avec le KGB et villa de détention sur écoute à Snagov.",
        mandate: "Forte autorité (85 %) de contre-espionnage et de détention à l'échelle du bloc pour empêcher la contagion révolutionnaire.",
        blindspot: "Aucune prise sur la frontière occidentale autrichienne par laquelle ~200 000 Hongrois s'enfuirent.",
        clash: "Contrepoids direct du Bloc de l'Est aux sondages frontaliers occidentaux ; exécuta l'isolement d'Imre Nagy à Snagov dès le 23 novembre.",
        source: "CNSAS / ABS / ÚPN ; Granville (2004) ; Notes de Snagov"
      },
      press_mav: {
        name: "Presse internationale & Cheminots des MÁV (Civil)",
        short: "Presse & MÁV",
        personnel: "Des dizaines de correspondants occidentaux et hongrois à Budapest (Russell Jones, Endre Marton, Peter Fryer, MacCormac, Barber, Pedrazzini) ainsi que les chefs de gare des MÁV dans tout le pays.",
        tech: "Réseau national de téléscripteurs ferroviaires MÁV, liaisons courrier/télex vers Vienne, photojournalisme 35 mm, stations de radio libres de province.",
        mandate: "Mandat de renseignement ou militaire 0 % — information purement civile, spontanée et ouverte.",
        blindspot: "Délais de transmission vers Vienne ; aucune visibilité sur les réunions à huis clos du Présidium du Kremlin ou du NSC à Washington.",
        clash: "Surclassa à la fois les fabrications des Livres blancs de Kádár et l'aveuglement de la CIA à Budapest (« les journalistes remportent naturellement la palme » — CSH p. III-26).",
        source: "CIA CSH Vol. I, p. III-23–26 ; Pulitzer (1957) ; Fryer (1956) ; Eyewitness.hu"
      }
    }
  }
};
