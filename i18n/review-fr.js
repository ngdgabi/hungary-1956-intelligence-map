// French (FR) Literature Review, Press Analysis, Source Criticism (Quellenkritik) & Myth Audit
window.DOSSIER_REVIEW_LOCALES = window.DOSSIER_REVIEW_LOCALES || {};
window.DOSSIER_REVIEW_LOCALES.fr = {
  navMyths: "Mythes, Presse & Littérature",
  footerMyths: "Audit des mythes",
  footerLit: "Presse, littérature & critique des sources",

  mythsSection: {
    eyebrow: "[06 // AUDIT DE DÉCONSTRUCTION DES MYTHES]",
    meta: "PROPAGANDE DE LA GUERRE FROIDE VS ARCHIVES DÉCLASSIFIÉES",
    heading: "Huit mythes tenaces sur le renseignement étranger en Hongrie (1956) — déconstruits",
    intro:
      "Tant la propagande d'État soviéto-kádárienne que le folklore occidental de la guerre froide ont forgé de puissants mythes autour de l'espionnage en 1956. Le recoupement des Histoires des services clandestins de la CIA (MORI DocIDs 1203072 et 1203073) avec les notes du Présidium soviétique, les audits des bandes de RFE, les dépêches de la presse étrangère et les archives européennes les démonte tous les huit.",
    tabs: {
      all: "Tous les mythes (8)",
      soviet_myth: "Propagande URSS / Kádár",
      west_myth: "Folklore occidental / émigré",
      ops_myth: "Mythes opérationnels et techniques"
    },
    labels: {
      claim: "LE MYTHE",
      origin: "ORIGINE / DIFFUSEUR",
      reality: "RÉALITÉ DÉCLASSIFIÉE",
      evidence: "SOURCES CLÉS"
    },
    items: [
      {
        id: "m1",
        category: "soviet_myth",
        verdictType: "debunked",
        verdict: "RÉFUTÉ PAR LES ARCHIVES DÉCLASSIFIÉES",
        claim: "La CIA et les réseaux d'espionnage occidentaux ont conçu, financé et dirigé le soulèvement d'octobre 1956.",
        origin: "« Livres blancs » du régime Kádár (Les forces contre-révolutionnaires dans les événements d'octobre en Hongrie, 1956–1957) et la Pravda soviétique.",
        reality:
          "Le volume I de la CIA Clandestine Services History (MORI 1203072) prouve l'exact contraire : le 23 octobre, la base CIA de Vienne ne possédait ni section d'opérations hongroises ni officier traitant hungarophone, tandis que l'unique officier à Budapest, Géza Katona, consacrait avant la crise ~95 % de son temps à sa couverture diplomatique routinière. Le QG envoya trois câbles sans réponse du 24 au 26 octobre parce que Vienne n'avait rien de plus que la presse. Washington comme Moscou furent pris de court par un soulèvement intérieur spontané d'étudiants et d'ouvriers.",
        evidence: "CSH Vol. I (MORI 1203072), p. III-1, III-15, III-20 ; Gati (2006) ; Békés, Byrne & Rainer (2002)"
      },
      {
        id: "m2",
        category: "soviet_myth",
        verdictType: "debunked",
        verdict: "RÉFUTÉ PAR LES ARCHIVES DÉCLASSIFIÉES",
        claim: "Des guérillas d'émigrés entraînées par la CIA dans le cadre de l'opération « Red Sox / Red Cap » ont infiltré la Hongrie pour mener une guerre secrète.",
        origin: "Dossiers des procès politiques d'après-1956 de la Sûreté d'État hongroise (ÁVH / ministère de l'Intérieur) et littérature conspirationniste ultérieure de la guerre froide.",
        reality:
          "Si des programmes OPC/CIA du début des années 1950 (« Red Sox » / « Red Cap ») ont bien recruté et entraîné des réfugiés d'Europe de l'Est en Bavière pour d'hypothétiques scénarios de guerre ouverte, les histoires déclassifiées confirment que ces unités ne furent jamais déployées en Hongrie en 1956. Entre le 26 octobre et le 4 novembre, exactement deux agents contractuels de la CIA franchirent la frontière — l'un parlant partiellement le hongrois pour une tournée sans briefing, l'autre pour rendre visite à sa mère et observer les conseils étudiants.",
        evidence: "CSH Vol. I (MORI 1203072), p. III-10 [85] ; NSAEBB 206 ; Borhi (2004)"
      },
      {
        id: "m3",
        category: "west_myth",
        verdictType: "nuanced",
        verdict: "EXAGÉRÉ / DIRECTIVE RÉFUTÉE",
        claim: "Radio Free Europe a explicitement promis une intervention militaire américaine (« les chars américains arrivent ») sur ordre de Washington.",
        origin: "Traumatisme des insurgés hongrois vaincus, amplifié par le rejet de responsabilité soviétique et de vives enquêtes de la presse occidentale.",
        reality:
          "Des audits indépendants des bandes — depuis l'enquête interne de décembre 1956 du conseiller politique de RFE William E. Griffith jusqu'aux études de Johanna Granville (2005) et d'A. Ross Johnson (2010) — ont confirmé qu'aucune directive politique ni émission n'avait explicitement promis l'envoi de troupes américaines. Les historiens attestent toutefois d'un douloureux fond de vérité psychologique : des commentaires enflammés d'émigrés hongrois mal encadrés (incluant de vives attaques contre Imre Nagy et des conseils tactiques de combat de rue) violèrent les consignes et amenèrent des auditeurs désespérés à croire à un secours occidental imminent.",
        evidence: "CSH Vol. I, p. III-24 [99] ; Granville (2005) ; Johnson (2010) ; Borhi (2004)"
      },
      {
        id: "m4",
        category: "west_myth",
        verdictType: "debunked",
        verdict: "RÉFUTÉ PAR LES ARCHIVES CÂBLÉES",
        claim: "Les États-Unis ont secrètement fait passer des armes et des munitions aux combattants de la liberté par la frontière autrichienne.",
        origin: "Rumeurs frontalières à Győr, Sopron et dans les camps de réfugiés autrichiens — alimentées par les demandes réelles d'armement émanant des conseils révolutionnaires locaux.",
        reality:
          "Lorsque Vienne câbla au QG le 27 octobre pour demander des instructions sur l'envoi d'armes, le quartier général de la CIA répondit les 28 et 29 octobre en interdisant explicitement toute arme américaine et en cantonnant l'activité à la seule collecte de renseignements. Fait stupéfiant, CSH Vol. I (p. III-17) révèle qu'au 29 octobre « personne n'avait encore établi avec précision l'emplacement exact ni la nature des armes américaines ou autres disponibles pour la CIA. Cela ne fut fait qu'au début décembre » — un mois entier après l'écrasement du soulèvement par les blindés soviétiques.",
        evidence: "CSH Vol. I (MORI 1203072), p. III-16–17, III-20 [91–92, 95]"
      },
      {
        id: "m5",
        category: "soviet_myth",
        verdictType: "debunked",
        verdict: "RÉFUTÉ PAR LA CHRONOLOGIE D'ARCHIVES",
        claim: "La campagne de ballons-tracts « Operation Focus » de la CIA constitua le plan opérationnel de 1956 déclenchant une contre-révolution violente.",
        origin: "Livres blancs de Kádár et propagande du Pacte de Varsovie accusant Free Europe Press d'avoir orchestré le 23 octobre.",
        reality:
          "L'opération Focus s'est déroulée d'octobre 1954 au début de 1955 — s'achevant plus de 18 mois avant le soulèvement d'octobre 1956. L'examen archivistique des tracts montre qu'ils préconisaient des réformes civiques et économiques légales et progressives au sein des institutions hongroises existantes plutôt qu'une insurrection armée, et la campagne fut interrompue prématurément car ses responsables jugeaient son impact en déclin.",
        evidence: "Wilson Center CWIHP ; Johnson (2010) ; Békés, Byrne & Rainer (2002)"
      },
      {
        id: "m6",
        category: "ops_myth",
        verdictType: "debunked",
        verdict: "RÉFUTÉ PAR LES ARCHIVES MULTINATIONALES",
        claim: "Le MI6 britannique, le SDECE français et le BND ouest-allemand exploitaient de profonds réseaux clandestins « stay-behind » à l'intérieur de Budapest.",
        origin: "Mémoires d'espionnage rétrospectifs de la guerre froide confondant les caches « stay-behind » du début des années 1950 et les fichiers d'émigrés de Gehlen avec des opérations actives en 1956.",
        reality:
          "CSH Vol. I (p. III-25) consigne sans détour que la couverture des services alliés fut « négligeable », les agences partenaires partageant l'absence totale de planification préalable de la CIA. Le MI6 britannique et le SDECE français étaient paralysés par la crise de Suez simultanée (29 oct. – 7 nov.), tandis que le BND ouest-allemand (tout juste issu de l'Organisation Gehlen en avril 1956) recueillait du renseignement depuis l'extérieur via des débriefings frontaliers et les réfugiés d'après le 4 novembre. L'unique véritable coup de renseignement britannique — l'inspection d'un char soviétique T-54 capturé par le lieutenant-colonel Cowley — leur tomba littéralement dans les bras devant la grille de la légation à Budapest.",
        evidence: "CSH Vol. I, p. III-25 [100] ; Aldrich (2001) ; Dorril (2000) ; Fry (1978) ; Commission BND"
      },
      {
        id: "m7",
        category: "ops_myth",
        verdictType: "nuanced",
        verdict: "LES DEUX EXTRÊMES SONT RÉFUTÉS",
        claim: "Soit Washington n'eut aucun avertissement de l'invasion soviétique du 4 novembre — soit il le savait secrètement et coordonna une « trahison » avec Moscou.",
        origin: "Polémiques polarisées de la guerre froide émanant à la fois de théoriciens du complot et d'apologistes excusant l'échec du renseignement.",
        reality:
          "Des alertes brutes existaient bel et bien : des chefs de gare hongrois spontanés de la MÁV à Záhony et Nyíregyháza transmirent par téléscripteur les effectifs exacts des troupes soviétiques dès 01 h 23 le 29 octobre, parvenant à la CIA via des coursiers de Győr les 30 et 31 octobre. Mais la CIA manquait d'une vision synthétique nationale et succomba à ce que son propre historien de 1958 appela « l'extrême aveuglement complaisant » — supposant que les colonnes soviétiques ne faisaient que couvrir un retrait pendant que Vienne débattait de futurs cabinets de coalition. Parallèlement, Eisenhower signala séparément la non-intervention par voie diplomatique pour éviter une escalade nucléaire, non dans le cadre d'une collusion secrète.",
        evidence: "CSH Vol. I (MORI 1203072), p. III-23, III-30–31 [98, 105–106] ; Kramer (1996/98) ; Borhi (1999, 2004)"
      },
      {
        id: "m8",
        category: "soviet_myth",
        verdictType: "debunked",
        verdict: "RÉFUTÉ PAR LES ARCHIVES SOVIÉTIQUES",
        claim: "Le KGB et le renseignement militaire soviétiques ne sont intervenus que défensivement pour empêcher une prise de pouvoir secrète imminente de l'OTAN.",
        origin: "Communiqués du Présidium du Kremlin et câbles alarmistes de l'ambassadeur soviétique Iouri Andropov à Budapest.",
        reality:
          "Les procès-verbaux déclassifiés du Présidium du PCUS (notes de Maline) et les rapports de terrain du chef du KGB Ivan Serov prouvent que Moscou savait dès fin octobre que Washington refusait toute implication militaire. Le KGB/GRU soviétique était le seul appareil de renseignement étranger opérant à grande échelle en Hongrie — orchestrant personnellement le piège du 3 novembre à Tököl lors de faux pourparlers de retrait pour arrêter le ministre de la Défense Pál Maléter, les arrestations massives après le 4 novembre, et l'enlèvement d'Imre Nagy le 22 novembre devant l'Ambassade de Yougoslavie malgré des garanties écrites de sauf-conduit.",
        evidence: "Notes de Maline / CWIHP ; Kramer (1996/98) ; Granville (2004) ; Andrew & Mitrokhin (1999)"
      }
    ]
  },

  pressSection: {
    eyebrow: "[07 // AUDIT DE LA PRESSE ET DES TÉMOINS OCULAIRES]",
    meta: "LA PRESSE ÉTAIT-ELLE L'UNIQUE SOURCE D'INFORMATION FIABLE ? · CIA CSH VOL. I, P. III-22–26",
    heading: "La presse « remporta la palme » à Budapest — mais elle n'était qu'un pilier parmi quatre sources non clandestines",
    verdictBadge: "VERDICT DE CRITIQUE DES SOURCES : N° 1 À BUDAPEST, PAS L'UNIQUE SOURCE",
    verdictCopy:
      "Dans son propre bilan de 1958, la CIA admit que les correspondants occidentaux affluant à Budapest surpassèrent aussi bien la CIA que la Légation américaine pour saisir la réalité de la rue. Toutefois, une critique rigoureuse des sources montre que la presse n'était PAS l'unique canal fiable — et qu'elle souffrait de délais de transmission, d'angles morts d'accès et de biais éditoriaux. Trois autres piliers non clandestins comblèrent des lacunes vitales : les chefs de gare MÁV (mouvements militaires), l'écoute radio de RFE à Munich (conseils provinciaux) et les témoignages neutres et oculaires (aujourd'hui préservés numériquement via des archives telles qu'Eyewitness.hu).",
    ciaQuote:
      "« Entre la Légation américaine et les journalistes, ces derniers remportent à juste titre la palme, bien que dans de nombreux cas la réception de leurs dépêches ait été retardée. Alors que le personnel de la Légation comme les journalistes bravèrent les combats urbains pour savoir ce qui se passait, ces derniers firent et purent faire quelque chose d'une grande importance qui était refusé aux premiers : voir et interroger toutes sortes de personnes prenant part à la révolution, des combattants de la liberté dans la rue jusqu'aux chefs rebelles et aux hommes politiques. » — CIA CSH Vol. I (MORI 1203072), p. III-26 [101]",
    pillars: [
      {
        rank: "PILIER 01 · RUES DE BUDAPEST",
        title: "Correspondants étrangers et hongrois (AP, UP, NYT, Daily Worker, Paris Match)",
        strength:
          "Mobilité inégalée et entretiens directs avec les combattants, les conseils ouvriers et le cercle d'Imre Nagy. Figures clés : Russell Jones (UP, prix Pulitzer 1957 — resté après le 4 novembre), Endre Marton et Ilona Nyilas (AP/UP, initiés hongrois), Peter Fryer (Daily Worker, dont les dépêches censurées devinrent Hungarian Tragedy), John MacCormac (NYT), Noel Barber (Daily Mail, blessé à Budapest) et le photographe de Paris Match Jean-Pierre Pedrazzini (mortellement blessé le 30 octobre à Köztársaság tér).",
        criticism:
          "Délais sévères d'acheminement par télex ou coursiers vers Vienne ; la CIA avoua que la base de Vienne n'avait « presque aucun contact avec les journalistes » (p. III-23) et prévint que la presse occidentale pouvait se montrer plus « hystérique » que les observateurs neutres (p. III-25). Les rédactions de la guerre froide projetaient parfois aussi des étiquettes idéologiques occidentales sur des conseils ouvriers socialistes-démocrates."
      },
      {
        rank: "PILIER 02 · ALERTE MILITAIRE",
        title: "Chefs de gare hongrois MÁV (réseau spontané de téléscripteurs)",
        strength:
          "Sans direction d'aucune agence d'espionnage, les cheminots de Záhony, Nyíregyháza, Miskolc et Győr transmirent en chaîne par téléscripteur à travers la Hongrie les effectifs exacts et les directions des colonnes blindées soviétiques — fournissant l'alerte tactique la plus claire de l'invasion du 29 octobre au 4 novembre (CSH Vol. I, p. III-23, III-30–31).",
        criticism:
          "Ne parvint au renseignement occidental qu'indirectement (de troisième ou quatrième main) via des coursiers de Győr passant la frontière autrichienne les 30 et 31 octobre, et manqua d'une synthèse analytique centrale à Washington."
      },
      {
        rank: "PILIER 03 · RADIOS PROVINCIALES",
        title: "Écoute ondes courtes RFE Munich et convois humanitaires neutres",
        strength:
          "Le bureau d'écoute de RFE à Munich capta, enregistra et transcrivit en temps réel les Radios Libres de Miskolc, Győr et Nyíregyháza (p. III-24). Parallèlement, les diplomates autrichiens, suisses et suédois ainsi que les équipes de la Croix-Rouge bénéficiaient d'une mobilité légale respectée par les deux camps (p. III-24–25).",
        criticism:
          "L'écoute radio de RFE était organiquement coupée des bureaux opérationnels de la CIA à Vienne (p. III-24), tandis que les rapports des neutres arrivaient spontanément et sporadiquement au milieu du chaos."
      },
      {
        rank: "PILIER 04 · HISTOIRE ORALE ET MICRO-HISTOIRE",
        title: "Eyewitness.hu (Archives d'histoire orale MTA–SZTE) et témoignages civiques",
        strength:
          "Des initiatives numériques d'histoire orale telles qu'Eyewitness.hu (Groupe de recherche MTA–SZTE pour l'histoire orale et l'enseignement de l'histoire, Université de Szeged et Académie hongroise des sciences) préservent des entretiens filmés et des récits de première main de témoins oculaires (szemtanúk) de 1956, de l'ère Rákosi et de la répression kádárienne — saisissant une réalité populaire totalement absente des câbles d'espionnage.",
        criticism:
          "Les témoignages oraux recueillis des décennies plus tard exigent une critique rigoureuse de la mémoire : le cadrage rétrospectif, le discours politique post-1989 et les limites du point de vue individuel imposent de toujours croiser ces entretiens avec les dépêches de presse contemporaines de 1956, les registres MÁV et les archives d'État."
      }
    ]
  },

  litSection: {
    eyebrow: "[08 // REVUE DE LITTÉRATURE COMPLÈTE ET CRITIQUE DES SOURCES]",
    meta: "HISTORIOGRAPHIE & QUELLENKRITIK · 25 LIVRES, ARTICLES À COMITÉ DE LECTURE, PRESSE & ARCHIVES ORALES",
    heading: "Sept décennies de recherche : livres, articles, chroniques de presse et audit critique des sources",
    intro:
      "Chaque livre, article scientifique, dépêche de presse, témoignage oral, mémoire et dossier déclassifié sur le renseignement en 1956 comporte des limites structurelles — des caviardages FOIA de la CIA et angles morts antérieurs à 2005 aux délais de presse, biais mémoriels et falsifications de l'ère Kádár. Voici la synthèse complète en quatre vagues historiographiques accompagnée d'une critique rigoureuse des sources (Quellenkritik) portant sur 25 ouvrages de référence.",

    wavesTitle: "Partie A — Quatre vagues historiographiques (1957–aujourd'hui)",
    waves: [
      {
        id: "w1",
        period: "VAGUE I · 1956–1988",
        title: "Livres de correspondants de front, Livres blancs et premiers mémoires d'initiés",
        summary:
          "Les archives d'État restant scellées pendant trois décennies, la première compréhension fut façonnée par les correspondants de terrain (Hungarian Tragedy de Peter Fryer en 1956, les dépêches Pulitzer de Russell Jones), les « Livres blancs » fabriqués de Kádár alléguant un complot fasciste CIA/RFE, et des mémoires occidentaux rétrospectifs (James McCargar / « Christopher Felix » 1963 ; le ministre britannique Sir Leslie Fry 1978). Pendant ce temps, les audits internes les plus incisifs — l'enquête RFE de William E. Griffith (déc. 1956) et la Clandestine Services History de la CIA (janv. 1958) — demeuraient enfermés dans des coffres classifiés."
      },
      {
        id: "w2",
        period: "VAGUE II · 1989–2004",
        title: "Ouverture des archives post-communistes et synthèse multinationale",
        summary:
          "L'effondrement du bloc de l'Est ouvrit les archives de Budapest, les « notes de Maline » du Présidium du PCUS à Moscou et les rapports de terrain du chef du KGB Serov. Menés par l'Institut 1956 de Hongrie (Csaba Békés, János M. Rainer), le National Security Archive (Malcolm Byrne), Mark Kramer (Harvard), Johanna Granville et László Borhi, les chercheurs reconstituèrent la prise de décision du Kremlin et démontrèrent la spontanéité intérieure du soulèvement. Parallèlement, les historiens du renseignement britannique et américain (Richard Aldrich, Stephen Dorril, Peter Grose, Gregory Mitrovich, Christopher Andrew et Vassili Mitrokhine) exposèrent l'écart entre la rhétorique occidentale du « rollback » et la réalité clandestine — mais toujours sans l'histoire interne de la CIA de 1958."
      },
      {
        id: "w3",
        period: "VAGUE III · 2005–2015",
        title: "Le tournant FOIA de la CIA en 2005 et le révisionnisme de « Failed Illusions »",
        summary:
          "Une rupture historiographique décisive intervint en mars 2005 lorsque les procédures FOIA menées par Charles Gati contraignirent la CIA à publier ses Clandestine Services Histories de 1958 et 1972 (MORI DocIDs 1203072 et 1203073), diffusées via NSAEBB No. 206. Failed Illusions de Gati (2006), l'audit de RFE par Johanna Granville dans Diplomatic History (2005), la synthèse de Victor Sebestyen (2006) et l'histoire de référence de RFE/RL par A. Ross Johnson (2010) mirent fin aux mythes des deux camps : prouvant que la CIA n'avait qu'un seul officier hungarophone (Géza Katona) à Budapest, zéro officier traitant hungarophone à Vienne et des ordres stricts de non-intervention."
      },
      {
        id: "w4",
        period: "VAGUE IV · 2016–AUJOURD'HUI",
        title: "Intégration des archives régionales, de la sûreté d'État et de l'histoire orale numérique",
        summary:
          "La recherche contemporaine intègre les archives européennes des services hors superpuissances, la micro-histoire de la sûreté d'État et la préservation numérique des témoignages oculaires. La Commission historique indépendante du BND (Bodo Hechelhammer, Rolf-Dieter Müller) a éclairé la transition Gehlen–BND d'avril 1956 ; Erwin A. Schmidl a analysé la neutralité autrichienne et le renseignement frontalier ; les chercheurs hongrois de l'ÁBTL (Gábor Tabajdi, Krisztián Ungváry, Magdolna Baráth, Rolf Müller) ont cartographié l'effondrement de l'ÁVH et les dossiers frontaliers ukrainiens/soviétiques du KGB ; et des portails numériques d'histoire orale tels qu'Eyewitness.hu (MTA–SZTE) ont intégré les témoignages civils directs à l'enseignement historique structuré."
      }
    ],

    critTitle: "Partie B — Quatre piliers de la critique des sources (Quellenkritik)",
    critPillars: [
      {
        code: "CRITÈRE I",
        title: "Caviardages FOIA et lacunes de cryptonymes",
        body: "Le document CIA MORI DocID 1203072 demeure fortement expurgé : noms de stations, services alliés (p. III-25) et identités d'agents (p. III-10) sont blanchis. Les historiens doivent recouper ces blancs avec les archives du Département d'État, du Foreign Office britannique (FO 371) et de la Hongrie plutôt que d'interpréter les caviardages comme la preuve d'armées cachées."
      },
      {
        code: "CRITÈRE II",
        title: "Ligne de partage archivistique avant / après 2005",
        body: "Les grandes études parues avant mars 2005 (Mitrovich 2000, Grose 2000, Dorril 2000, Puddington 2000, Borhi 2004, Granville 2004) ne disposaient pas du bilan interne de la CIA de 1958. Leurs conclusions opérationnelles sur Budapest et Vienne doivent être actualisées à la lumière de MORI 1203072/1203073."
      },
      {
        code: "CRITÈRE III",
        title: "Délais de presse, mémoires et biais mémoriels",
        body: "Les dépêches de presse contemporaines subirent des retards d'acheminement et des cadres éditoriaux de guerre froide ; les mémoires (Fry 1978, McCargar 1963) reflètent une discrétion rétrospective ; et les histoires orales modernes (Eyewitness.hu) exigent une triangulation par critique mémorielle avec les sources primaires de 1956."
      },
      {
        code: "CRITÈRE IV",
        title: "Témoignages extorqués et fabrications d'État",
        body: "Les « Livres blancs » de Kádár (1956–1957) et les procès-verbaux d'interrogatoires de l'ÁVH/BM après le 4 novembre furent produits sous contrainte politique pour forger des prétextes juridiques à l'intervention soviétique et aux exécutions. Ils documentent la stratégie de propagande du régime, jamais des preuves fiables d'espionnage occidental."
      }
    ],

    bibTitle: "Partie C — Bibliographie critique exhaustive (25 livres, articles, presse et archives orales)",
    searchPlaceholder: "Rechercher un auteur, titre, revue, agence, presse, témoin ou critique de source...",
    bibTabs: {
      all: "Toutes les œuvres (25)",
      primary: "Archives primaires & propagande (4)",
      articles: "Articles & études à comité de lecture (4)",
      press_oral: "Presse & histoire orale (3)",
      us_rfe: "Livres États-Unis, CIA & RFE (7)",
      soviet_hu: "Livres KGB URSS & Hongrie (4)",
      europe: "Royaume-Uni, Autriche, BND & mémoires (3)"
    },
    bibLabels: {
      contribution: "Apport principal",
      criticism: "Critique des sources (Quellenkritik)",
      archivalBasis: "Base archivistique",
      viewSource: "Référence / Archive",
      showingFmt: "AFFICHAGE DE {n} SUR {total} ŒUVRES VÉRIFIÉES"
    },
    typeLabels: {
      primary: "SOURCE PRIMAIRE DÉCLASSIFIÉE",
      propaganda: "ARTEFACT DE PROPAGANDE",
      article: "ARTICLE À COMITÉ DE LECTURE",
      paper: "DOCUMENT DE TRAVAIL",
      press: "ARCHIVE DE PRESSE DE TERRAIN",
      oral: "ARCHIVE D'HISTOIRE ORALE",
      monograph: "MONOGRAPHIE ACADÉMIQUE",
      memoir: "MÉMOIRES D'INITIÉ"
    },
    gradeLabels: {
      high_primary: "ARCHIVE PRIMAIRE · EXPURGÉE",
      high_peer: "ÉLEVÉE · RECHERCHE ARCHIVISTIQUE",
      high_press: "ÉLEVÉE · TÉMOINS CONTEMPORAINS",
      oral_archive: "SOURCE ORALE · CRITIQUE MÉMORIELLE",
      pre_2005: "SOLIDE · AVANT FOIA CIA 2005",
      caution_memoir: "PRUDENCE · OPTIQUE DES MÉMOIRES",
      unreliable: "NON FIABLE · PROPAGANDE D'ÉTAT"
    },
    works: [
      {
        id: "b1",
        track: "primary",
        type: "primary",
        grade: "high_primary",
        year: "1958 / 2005",
        author: "CIA Clandestine Services (NSAEBB No. 206)",
        title: "The Hungarian Revolution and Planning for the Future, 23 October – 4 November 1956 (Vol. I of II, MORI DocID 1203072) & Budapest Base History (MORI 1203073)",
        publisher: "Central Intelligence Agency / National Security Archive (GWU), déclassifié en mars 2005",
        archivalBasis: "Trafic câblé interne de la CIA (24 oct. – 6 nov. 1956), journaux de la base de Vienne, dossiers administratifs de la base de Budapest.",
        contribution:
          "Document primaire fondamental établissant que la CIA comptait zéro officier traitant hungarophone à Vienne le 23 oct., un seul officier sous couverture officielle à Budapest (Géza Katona), ~7 hungarophones improvisés à la frontière au 31 oct., 2 agents contractuels en Hongrie, de strictes directives de non-intervention les 28 oct. / 1er nov. et des alertes ferroviaires MÁV de quatrième main.",
        criticism:
          "Lourdement expurgé au titre de l'EO 12958 (masquant noms de stations, services alliés p. III-25 et identités d'agents p. III-10). Rédigé 14 mois après la crise par un historien interne des Clandestine Services ayant un intérêt institutionnel à blâmer les restrictions frontalières du Département d'État et la timidité diplomatique plutôt que la haute direction de la CIA. Le volume I s'arrête au 4 novembre et exige des dossiers complémentaires pour la période du 5 au 28 novembre.",
        url: "https://nsarchive2.gwu.edu/NSAEBB/NSAEBB206/CSH_Hungarian_Revolution_Vol1.pdf"
      },
      {
        id: "b2",
        track: "primary",
        type: "propaganda",
        grade: "unreliable",
        year: "1956–1957",
        author: "Bureau d'information du Conseil des ministres de la République populaire de Hongrie",
        title: "The Counter-Revolutionary Forces in the October Events in Hungary (« Livres blancs », vol. I–IV)",
        publisher: "Éditions d'État (Budapest) ; diffusé mondialement en anglais, russe, français et allemand",
        archivalBasis: "Photographies policières sélectives, interrogatoires extorqués après le 4 novembre et allégations non vérifiées compilées par l'appareil de propagande de Kádár.",
        contribution:
          "Artefact primaire indispensable pour étudier comment le régime d'après-1956 construisit le mythe fondateur d'un complot fasciste CIA/MI6/RFE afin de justifier l'intervention militaire soviétique et les exécutions de masse.",
        criticism:
          "Factuellement non fiable comme source sur le renseignement. Amalgame contacts diplomatiques pacifiques, tracts de l'opération Focus de 1954–1955 et insurgés spontanés en une armée clandestine occidentale fictive. Doit être lu strictement comme un outil de désinformation d'État et de propagande légitimatrice, jamais comme une preuve corroborée d'espionnage.",
        url: "https://digitalarchive.wilsoncenter.org/"
      },
      {
        id: "b3",
        track: "primary",
        type: "primary",
        grade: "high_peer",
        year: "2002",
        author: "Csaba Békés, Malcolm Byrne & János M. Rainer (dir.)",
        title: "The 1956 Hungarian Revolution: A History in Documents",
        publisher: "Central European University Press (Budapest & New York) ; préface de Charles Gati",
        archivalBasis: "Plus de 120 documents primaires traduits issus d'archives hongroises (MOL / Institut 1956), soviétiques (APRF/RGANI), yougoslaves, polonaises et américaines (NSC / Département d'État / CIA NIE).",
        contribution:
          "Recueil documentaire multinational de référence mettant en regard les délibérations du Présidium soviétique, les câbles opérationnels du chef du KGB Serov, les notes yougoslaves sur l'asile et les estimations du NSC américain.",
        criticism:
          "Publié trois ans avant la déclassification FOIA de mars 2005 (MORI 1203072/1203073) ; si sa couverture diplomatique, soviétique (KGB) et du NSC reste inégalée, son volet clandestin sur la CIA est moins granulaire que les travaux post-2005 et gagne à être lu en tandem avec NSAEBB 206.",
        url: "https://nsarchive2.gwu.edu/NSAEBB/NSAEBB206/"
      },
      {
        id: "b4",
        track: "primary",
        type: "primary",
        grade: "high_peer",
        year: "1996 / 1997",
        author: "Mark Kramer (trad. et annotations)",
        title: "The 'Malin Notes' on the Crises in Hungary and Poland, 1956 & New Evidence on Soviet Decision-Making",
        publisher: "Cold War International History Project (CWIHP) Bulletin, nos 8–9 (hiver 1996/1997), Woodrow Wilson Center",
        archivalBasis: "Notes manuscrites de travail de Vladimir N. Maline (chef du département général du Comité central du PCUS) lors des séances à huis clos du Présidium soviétique, oct.–nov. 1956.",
        contribution:
          "A révolutionné l'historiographie de 1956 en révélant en temps réel les débats internes du Kremlin — prouvant que Moscou renversa le 31 octobre sa déclaration de non-intervention du 30 octobre en raison de Suez, du tournant multipartite de Nagy et de la peur d'un effondrement du bloc, non d'une invasion terrestre de la CIA.",
        criticism:
          "Les notes de Maline sont des résumés télégraphiques et non des sténographies intégrales ; les détails tactiques opérationnels du KGB/GRU étaient traités hors procès-verbaux du Présidium et doivent être complétés par les câbles distincts de Serov et les ordres militaires.",
        url: "https://digitalarchive.wilsoncenter.org/"
      },
      {
        id: "b5",
        track: "articles",
        type: "article",
        grade: "pre_2005",
        year: "1999",
        author: "László Borhi",
        title: "Rollback, Liberation, Containment, or Inaction? U.S. Policy and Eastern Europe in the 1950s",
        publisher: "Journal of Cold War Studies, vol. 1, n° 3 (automne 1999), p. 67–110",
        archivalBasis: "Archives nationales américaines (NARA), Bibliothèque présidentielle Eisenhower, directives NSC 174 / NSC 5608, volumes FRUS.",
        contribution:
          "Article à comité de lecture fondateur disséquant la contradiction structurelle entre le slogan public de « libération » d'Eisenhower et la doctrine réelle d'endiguement prudent du Conseil de sécurité nationale qui paralysa l'action du renseignement américain en 1956.",
        criticism:
          "Fondé principalement sur des dossiers politiques et diplomatiques de haut niveau à Washington antérieurs à la déclassification CIA de 2005 ; très solide sur les intentions stratégiques et la doctrine du NSC, moins centré sur la mécanique opérationnelle de terrain à Vienne et Budapest.",
        url: "https://direct.mit.edu/jcws"
      },
      {
        id: "b6",
        track: "articles",
        type: "article",
        grade: "high_peer",
        year: "2005",
        author: "Johanna Granville",
        title: "'Caught with Jam on Our Fingers': Radio Free Europe and the Hungarian Revolution of 1956",
        publisher: "Diplomatic History, vol. 29, n° 5 (novembre 2005), p. 811–839",
        archivalBasis: "Open Society Archives (OSA Budapest), scripts et transcriptions de bandes RFE/RL Munich, revue interne de William E. Griffith, dossiers du Département d'État américain.",
        contribution:
          "Audit à comité de lecture majeur démontrant que RFE n'avait reçu aucun ordre de promettre des troupes américaines, tout en établissant sur transcriptions comment des présentateurs émigrés mal supervisés attisèrent l'hostilité envers Nagy et diffusèrent des commentaires tactiques imprudents.",
        criticism:
          "Très centré sur les dérapages éditoriaux de RFE et leur impact psychologique ; certains chercheurs (notamment A. Ross Johnson, 2010) estiment que Granville surpondère parfois un petit sous-ensemble d'émissions déviantes par rapport à la production globale de RFE et sous-estime l'autoprojection des auditeurs.",
        url: "https://academic.oup.com/dh"
      },
      {
        id: "b7",
        track: "articles",
        type: "paper",
        grade: "high_peer",
        year: "1996",
        author: "Csaba Békés",
        title: "The 1956 Hungarian Revolution and World Politics",
        publisher: "Cold War International History Project (CWIHP) Working Paper No. 16 (septembre 1996), Wilson Center",
        archivalBasis: "Archives du ministère hongrois des Affaires étrangères, Foreign Office britannique (FO 371), Département d'État américain et premières ouvertures russes post-1991.",
        contribution:
          "Démontre avec une grande rigueur documentaire que ni les États-Unis ni les puissances d'Europe occidentale n'envisagèrent jamais d'intervention militaire ou paramilitaire clandestine, le réalisme des sphères d'influence hérité de Yalta et la crise de Suez ayant verrouillé la passivité occidentale.",
        criticism:
          "Synthèse précoce d'après-guerre froide rédigée avant l'historiographie complète du renseignement britannique (Aldrich 2001) et avant la publication FOIA de la CIA en 2005 ; ses conclusions géopolitiques ont remarquablement tenu, bien que les effectifs précis de la CIA à Vienne et Budapest n'aient émergé qu'une décennie plus tard.",
        url: "https://www.wilsoncenter.org/"
      },
      {
        id: "b8",
        track: "articles",
        type: "article",
        grade: "high_peer",
        year: "1998",
        author: "Mark Kramer",
        title: "The Soviet Union and the 1956 Crises in Hungary and Poland: Reassessments and New Findings",
        publisher: "Journal of Contemporary History, vol. 33, n° 2 (1998), p. 163–214",
        archivalBasis: "Archives présidentielles russes (APRF), RGANI, dossiers du ministère soviétique de la Défense (TsAMO), télégrammes du chef du KGB Serov.",
        contribution:
          "Croise les archives politiques du Kremlin avec les dépêches opérationnelles militaires et du KGB, détaillant l'action des détachements de sécurité d'Ivan Serov en Hongrie et la façon dont l'ambassadeur Iouri Andropov alimentait Moscou en alertes du pire scénario.",
        criticism:
          "Inégalé du côté soviétique, mais l'accès aux fichiers nominatifs bruts d'agents opérationnels du KGB/FSB à Moscou demeura strictement fermé même dans les années 1990 — rendant nécessairement estimatif plutôt qu'énumératif le décompte exact des officiers bilingues KGB/GRU subalternes dans les comitats hongrois.",
        url: "https://digitalarchive.wilsoncenter.org/"
      },
      {
        id: "b23",
        track: "press_oral",
        type: "press",
        grade: "high_press",
        year: "1956",
        author: "Peter Fryer",
        title: "Hungarian Tragedy",
        publisher: "Dobson Books (Londres, décembre 1956) — dépêches censurées par le Daily Worker britannique",
        archivalBasis: "Reportages contemporains sur le terrain à Magyaróvár, Győr et Budapest (26 oct. – 11 nov. 1956), rédigés par un correspondant communiste britannique en rupture avec la ligne du parti.",
        contribution:
          "Réfutation oculaire extraordinaire du mythe soviétique de la « contre-révolution fasciste » par un journaliste marxiste envoyé précisément pour valider le récit de Moscou — documentant les conseils ouvriers, les survivants du massacre de Magyaróvár et la solidarité populaire spontanée.",
        criticism:
          "Rédigé rapidement dans une vive colère politique juste après son exclusion du Parti communiste ; dépourvu d'accès aux câbles diplomatiques fermés du Kremlin ou de la CIA, il interprète les événements à travers un prisme socialiste de gauche antistalinien plutôt qu'une analyse neutre du renseignement.",
        url: "https://www.marxists.org/archive/fryer/1956/dec/index.htm"
      },
      {
        id: "b24",
        track: "press_oral",
        type: "press",
        grade: "high_press",
        year: "1956–1957",
        author: "Corps de presse étranger à Budapest (Russell Jones, Endre Marton, Ilona Nyilas, John MacCormac, Noel Barber, Jean-Pierre Pedrazzini)",
        title: "Contemporaneous Wire Dispatches & Photojournalism from Budapest (UP, AP, NYT, Daily Mail, Paris Match)",
        publisher: "United Press (prix Pulitzer 1957), Associated Press (prix George Polk), The New York Times, Paris Match",
        archivalBasis: "Reportages oculaires en direct des rues de Budapest, des hôpitaux, du Parlement et de Köztársaság tér (23 oct. – 28 nov. 1956), acheminés par télex défaillants, coursiers automobiles vers Vienne et valises diplomatiques.",
        contribution:
          "Explicitement couronnés par CIA CSH Vol. I (p. III-26) comme supérieurs aux rapports de la CIA et de la Légation américaine à Budapest — saisissant en temps réel les combats urbains, les pertes civiles, l'évolution politique de Nagy et les déploiements de chars soviétiques (au prix de la vie de Pedrazzini et de graves blessures pour Barber).",
        criticism:
          "Exposés à de sévères retards de transmission, à une vision fragmentaire au ras de la rue (aveugle aux décisions du Présidium du Kremlin et à la logistique soviétique du Nord-Est) ainsi qu'à un sensationnalisme ponctuel ou à un recadrage éditorial de guerre froide dans les rédactions de Londres, Paris et New York (noté dans CSH Vol. I, p. III-25).",
        url: "https://www.pulitzer.org/winners/russell-jones"
      },
      {
        id: "b25",
        track: "press_oral",
        type: "oral",
        grade: "oral_archive",
        year: "2016–Present",
        author: "Eyewitness.hu — Groupe de recherche MTA–SZTE pour l'histoire orale et l'enseignement de l'histoire",
        title: "Eyewitness.hu: Digital Oral History & Eyewitness Testimony Archive (1956 Revolution, Rákosi & Kádár Eras)",
        publisher: "Académie hongroise des sciences (MTA) et Université de Szeged (SZTE), Szeged, Hongrie",
        archivalBasis: "Entretiens audiovisuels d'histoire orale sélectionnés, témoignages personnels (szemtanúk), modules micro-historiques et dispositifs pédagogiques couvrant les traumatismes hongrois du XXe siècle et 1956.",
        contribution:
          "Contrepoids civique essentiel aux dossiers d'espionnage vus d'en haut : documente la manière dont les étudiants, ouvriers et familles ordinaires vécurent octobre–novembre 1956, les rumeurs d'aide occidentale, les émissions de RFE et l'intimidation policière après le 4 novembre.",
        criticism:
          "Les archives d'histoire orale relèvent de la critique mémorielle classique — des témoignages enregistrés des décennies après 1956 peuvent absorber des récits publics ultérieurs, le vocabulaire post-1989 ou une mémoire sélective du traumatisme. Elles excellent pour restituer le vécu subjectif et l'écosystème des rumeurs, mais doivent être croisées avec les câbles contemporains de 1956, la presse et les fonds de l'ÁBTL pour la chronologie tactique.",
        url: "https://eyewitness.hu/"
      },
      {
        id: "b9",
        track: "us_rfe",
        type: "monograph",
        grade: "high_peer",
        year: "2006",
        author: "Charles Gati",
        title: "Failed Illusions: Moscow, Washington, Budapest, and the 1956 Hungarian Revolt",
        publisher: "Woodrow Wilson Center Press / Stanford University Press",
        archivalBasis: "Histoires des services clandestins de la CIA obtenues directement par FOIA (MORI 1203072/1203073), dossiers du NSC, archives hongroises, entretiens avec d'anciens officiers de la CIA.",
        contribution:
          "Monographie charnière qui révéla au monde l'histoire de « l'unique officier de la CIA à Budapest » (Géza Katona), prouvant que Washington n'avait ni réseau clandestin, ni plan opérationnel, et nourrissait des illusions contradictoires tant sur le « rollback » que sur Imre Nagy.",
        criticism:
          "La thèse contrefactuelle de Gati — selon laquelle Washington aurait pu pousser Moscou vers un compromis « à la polonaise » si le renseignement américain avait compris Nagy plus tôt — demeure vivement débattue par des historiens (ex. Békés et Kramer) qui estiment que les lignes rouges impériales soviétiques ne laissaient presque aucune marge diplomatique quels qu'aient été les rapports de la CIA.",
        url: "https://www.wilsoncenter.org/"
      },
      {
        id: "b10",
        track: "us_rfe",
        type: "monograph",
        grade: "high_peer",
        year: "2010",
        author: "A. Ross Johnson",
        title: "Radio Free Europe and Radio Liberty: The CIA Years and Beyond",
        publisher: "Woodrow Wilson Center Press / Stanford University Press",
        archivalBasis: "Archives institutionnelles RFE/RL de la Hoover Institution, mémos déclassifiés de supervision CIA sur RFE, bandes des émissions de Munich de 1956 et audit intégral de Griffith.",
        contribution:
          "L'étude archivistique la plus exhaustive sur le financement clandestin et le contrôle politique de RFE par la CIA, établissant précisément comment le service d'écoute radio de Munich surpassa les propres stations clandestines de la CIA dans le suivi des radios rebelles provinciales tout en réfutant les mythes d'incitation délibérée.",
        criticism:
          "Johnson fut ancien directeur et analyste senior de RFE ; bien que sa méthodologie archivistique soit exceptionnellement rigoureuse et transparente, les critiques relèvent un cadrage plus institutionnel et favorable à la mission globale de RFE que chez Granville (2005) ou Borhi (2004).",
        url: "https://www.rferl.org/"
      },
      {
        id: "b11",
        track: "us_rfe",
        type: "monograph",
        grade: "high_peer",
        year: "2004 / 2016",
        author: "László Borhi",
        title: "Hungary in the Cold War, 1945–1956 (2004) & Dealmaking in the Cold War (2016)",
        publisher: "Central European University Press (2004) / Lexington Books (2016)",
        archivalBasis: "Synthèse multi-archivistique croisant NARA, Bibliothèque Eisenhower, déclassifications FOIA de la CIA (dans le volume de 2016) et archives diplomatiques hongroises.",
        contribution:
          "Retrace l'arc complet de onze ans allant de l'engagement américain d'après-guerre au désengagement stratégique de 1956, montrant pourquoi la CIA relégua la Hongrie à l'avant-dernière priorité et comment le marchandage tacite entre superpuissances scella le sort du pays.",
        criticism:
          "La monographie de 2004 précède la publication CSH de la CIA de 2005 (lacune comblée dans sa suite de 2016). Fortement axée sur le réalisme diplomatico-stratégique, elle envisage l'action clandestine avant tout comme un appendice du grand marchandage américano-soviétique.",
        url: "https://ceupress.com/"
      },
      {
        id: "b12",
        track: "us_rfe",
        type: "monograph",
        grade: "pre_2005",
        year: "2000",
        author: "Gregory Mitrovich",
        title: "Undermining the Kremlin: America's Strategy to Subvert the Soviet Bloc, 1947–1956",
        publisher: "Cornell University Press",
        archivalBasis: "Directives déclassifiées du Psychological Strategy Board (PSB), de l'Operations Coordinating Board (OCB) du NSC et directives CIA/OPC du début de la guerre froide.",
        contribution:
          "Histoire institutionnelle indispensable de la guerre psychologique américaine et de la doctrine du « rollback » (de NSC 68 au projet Solarium), montrant pourquoi les premiers programmes de subversion clandestine (dont le recrutement d'émigrés) étaient déjà vidés de leur substance avant octobre 1956.",
        criticism:
          "Publiée cinq ans avant la déclassification FOIA de 2005 sur la révolution hongroise ; excelle dans l'analyse de la stratégie bureaucratique à Washington mais s'appuie sur des documents de macro-politique plutôt que sur les câbles de terrain de Vienne et Budapest.",
        url: "https://www.cornellpress.cornell.edu/"
      },
      {
        id: "b13",
        track: "us_rfe",
        type: "monograph",
        grade: "pre_2005",
        year: "2000",
        author: "Peter Grose",
        title: "Operation Rollback: America's Secret War Behind the Iron Curtain",
        publisher: "Houghton Mifflin (Boston)",
        archivalBasis: "Premières publications FOIA, dossiers de Frank Wisner / Office of Policy Coordination (OPC) et entretiens avec des vétérans retraités de la CIA et du Département d'État.",
        contribution:
          "Explique la genèse des programmes clandestins de l'OPC de Frank Wisner (tels que les cadres émigrés « Red Sox / Red Cap » et les premières infiltrations derrière le rideau de fer) et documente le désarroi personnel de Wisner face à 1956 sous l'interdiction d'intervenir imposée par Washington.",
        criticism:
          "Style journalistique et narratif s'appuyant largement sur des témoignages oraux de vétérans recueillis des décennies plus tard et sur des dossiers FOIA antérieurs à 2005 ; utile pour le contexte de l'OPC et le rôle de Wisner, mais doit être vérifié à l'aune de MORI 1203072 pour les chiffres opérationnels exacts de 1956.",
        url: "https://www.cia.gov/readingroom/"
      },
      {
        id: "b14",
        track: "us_rfe",
        type: "monograph",
        grade: "pre_2005",
        year: "2000",
        author: "Arch Puddington",
        title: "Broadcasting Freedom: The Cold War Triumph of Radio Free Europe and Radio Liberty",
        publisher: "University Press of Kentucky",
        archivalBasis: "Archives institutionnelles de RFE, auditions des commissions de contrôle du Congrès et entretiens avec d'anciens journalistes de Munich.",
        contribution:
          "Offre un récit accessible de la rédaction hongroise de RFE en 1956 et contextualise comment la crise déclencha d'importantes réformes éditoriales séparant les commentaires de RFE de la guerre politique clandestine.",
        criticism:
          "Rédigé par un ancien cadre dirigeant de RFE/RL avant la vague critique de 2005–2010 ; ton sensiblement apologétique envers la direction de RFE et analyse moins rigoureuse des transcriptions primaires que chez Granville (2005) ou Johnson (2010).",
        url: "https://www.rferl.org/"
      },
      {
        id: "b15",
        track: "us_rfe",
        type: "monograph",
        grade: "high_peer",
        year: "2006",
        author: "Victor Sebestyen",
        title: "Twelve Days: The Story of the 1956 Hungarian Revolution",
        publisher: "Pantheon Books (États-Unis) / Weidenfeld & Nicolson (Royaume-Uni)",
        archivalBasis: "Synthétise le recueil documentaire Békés–Byrne–Rainer (2002), les dossiers CIA fraîchement déclassifiés en 2005, les dépêches britanniques FO 371 et des entretiens de témoins.",
        contribution:
          "Récit vivant et largement lu reliant les combats de rue à Budapest à la paralysie diplomatique et de renseignement entre la Légation américaine, la Légation britannique (Fry et Cowley), CIA Vienne et l'Ambassade soviétique d'Andropov.",
        criticism:
          "Histoire narrative grand public plutôt qu'étude spécialisée du renseignement ; simplifie parfois des débats archivistiques complexes pour le rythme dramatique et comporte un appareil de notes de vérification plus léger que Gati (2006) ou Borhi (2004).",
        url: "https://nsarchive2.gwu.edu/NSAEBB/NSAEBB206/"
      },
      {
        id: "b16",
        track: "soviet_hu",
        type: "monograph",
        grade: "high_peer",
        year: "2004",
        author: "Johanna Granville",
        title: "The First Domino: International Decision Making During the Hungarian Crisis of 1956",
        publisher: "Texas A&M University Press",
        archivalBasis: "Archives russes, hongroises, polonaises et yougoslaves (Belgrade), incluant les dépêches d'ambassade d'Andropov et les entretiens Tito–Khrouchtchev de Brioni.",
        contribution:
          "Étude multinationale essentielle sur le renseignement et la diplomatie du bloc communiste, documentant la connaissance intime du cercle d'Imre Nagy par l'UDBA yougoslave, le sommet de Brioni où Tito consentit à l'intervention soviétique et le piège diplomatique entourant l'asile de Nagy à l'ambassade.",
        criticism:
          "Remarquablement solide sur la triangulation archivistique soviéto-yougoslavo-polonaise ; ses sections sur l'action clandestine occidentale précèdent la publication FOIA de la CIA de 2005 et se lisent idéalement en complément de Gati (2006).",
        url: "https://digitalarchive.wilsoncenter.org/"
      },
      {
        id: "b17",
        track: "soviet_hu",
        type: "monograph",
        grade: "high_peer",
        year: "1999",
        author: "Christopher Andrew & Vasili Mitrokhin",
        title: "The Mitrokhin Archive: The KGB in Europe and the West",
        publisher: "Allen Lane (Royaume-Uni) / Basic Books (États-Unis)",
        archivalBasis: "Notes manuscrites copiées et exfiltrées des archives de la Première direction générale du KGB par l'archiviste senior Vassili Mitrokhine (1972–1984), contextualisées par l'historien de Cambridge Christopher Andrew.",
        contribution:
          "Documente les opérations anti-subversion du KGB dans le bloc de l'Est et souligne comment le traumatisme de Iouri Andropov à Budapest en 1956 façonna directement sa doctrine ultérieure comme président du KGB (1967–1982).",
        criticism:
          "Parce que les notes manuscrites de Mitrokhine ne peuvent être vérifiées indépendamment sur les originaux du SVR/FSB toujours fermés à Moscou, les historiens traitent chaque anecdote opérationnelle avec prudence lorsqu'elle n'est pas corroborée par des archives russes ou hongroises publiées (notes de Maline ou dossiers ÁBTL).",
        url: "https://digitalarchive.wilsoncenter.org/"
      },
      {
        id: "b18",
        track: "soviet_hu",
        type: "monograph",
        grade: "high_peer",
        year: "2008",
        author: "Gábor Tabajdi & Krisztián Ungváry",
        title: "Elhallgatott múlt — A pártállam és a belügy (A politikai rendőrség működése Magyarországon 1956–1990)",
        publisher: "Corvina Kiadó / 1956-os Intézet (Budapest)",
        archivalBasis: "Archives historiques des services de sûreté d'État hongrois (ÁBTL), directives organisationnelles du ministère de l'Intérieur (BM), dossiers du personnel.",
        contribution:
          "Histoire institutionnelle de référence en langue hongroise de l'effondrement de l'ÁVH stalinienne en octobre 1956 et de la reconstruction, guidée par le KGB, de la police politique et des directions de contre-espionnage hongroises sous János Kádár.",
        criticism:
          "L'exhaustivité archivistique de l'ÁBTL est limitée par les destructions délibérées de dossiers fin octobre 1956 puis de nouveau en 1989–1990 ; l'ouvrage n'en représente pas moins le plus haut standard de l'historiographie critique de la sûreté d'État hongroise.",
        url: "https://www.abtl.hu/"
      },
      {
        id: "b19",
        track: "soviet_hu",
        type: "monograph",
        grade: "high_peer",
        year: "2022",
        author: "Magdolna Baráth et al. (avec les études ÁBTL de Rolf Müller)",
        title: "Visszhang: Az 1956-os magyar forradalom és az ukrán társadalom a KGB dokumentumainak tükrében (Echo: 1956 and Ukrainian Society in KGB Documents)",
        publisher: "ÁBTL / HUN-REN (Budapest) ; aux côtés des études de technologie opérationnelle ÁBTL de Rolf Müller",
        archivalBasis: "Archives ouvertes de l'ex-KGB conservées par le Service de sécurité d'Ukraine (SBU) à Kyiv — l'un des rares dépôts régionaux du KGB soviétique pleinement accessibles — croisées avec les fonds ÁBTL de Budapest.",
        contribution:
          "Brise le blocus archivistique de Moscou en exploitant les rapports frontaliers, de censure et de contre-espionnage militaire du KGB de la RSS d'Ukraine (couvrant le couloir stratégique d'invasion Záhony–Transcarpathie) pour documenter en temps réel la mobilisation du renseignement soviétique.",
        criticism:
          "Les dossiers du KGB ukrainien apportent une preuve granulaire exceptionnelle sur la sécurité frontalière soviétique et l'alerte transfrontalière, bien que les décisions politiques centrales du Collège du KGB à Moscou nécessitent toujours un recoupement avec les fonds RGANI et APRF.",
        url: "https://www.abtl.hu/"
      },
      {
        id: "b20",
        track: "europe",
        type: "monograph",
        grade: "pre_2005",
        year: "2000 / 2001",
        author: "Richard J. Aldrich (2001) & Stephen Dorril (2000)",
        title: "The Hidden Hand: Britain, America and the Cold War Secret Intelligence (Aldrich) & MI6: Inside the Covert World of Her Majesty's Secret Intelligence Service (Dorril)",
        publisher: "Allen Lane / Penguin (Aldrich, 2001) ; Fourth Estate / Simon & Schuster (Dorril, 2000)",
        archivalBasis: "UK National Archives (PRO/Kew), dossiers du Joint Intelligence Committee (JIC), NARA américain et mémoires secondaires du renseignement.",
        contribution:
          "Clarifie la posture du renseignement secret britannique en 1956 : démontre comment le MI6 avait été échaudé par les opérations compromises du début des années 1950 en Europe de l'Est, manquait de réseaux actifs en Hongrie et était massivement absorbé par l'aventure d'Eden à Suez.",
        criticism:
          "Les dossiers opérationnels du MI6 (SIS) restant officiellement fermés au Royaume-Uni, les deux ouvrages recourent à la triangulation JIC/Foreign Office et aux entretiens. Aldrich (2001) est méthodologiquement rigoureux et académique ; Dorril (2000) est encyclopédique mais reprend fréquemment des affirmations journalistiques non corroborées et doit être croisé avec des archives primaires.",
        url: "https://www.nationalarchives.gov.uk/"
      },
      {
        id: "b21",
        track: "europe",
        type: "monograph",
        grade: "high_peer",
        year: "2003 / 2016",
        author: "Erwin A. Schmidl (2003) & Commission historique indépendante du BND (Bodo Hechelhammer, Rolf-Dieter Müller)",
        title: "Die Ungarnkrise 1956 und Österreich (Schmidl) & BND Historical Commission Studies on the 1956 Gehlen-to-BND Transition",
        publisher: "Böhlau Verlag (Vienne, 2003) & Ch. Links Verlag / BND Forschungsstelle (Berlin)",
        archivalBasis: "Archives d'État autrichiennes (ÖStA), journaux de la Bundesheer et de la police frontalière, ainsi que les archives ouest-allemandes nouvellement déclassifiées du BND à Pullach.",
        contribution:
          "Documente le couloir vital de la neutralité autrichienne — expliquant pourquoi les autorités frontalières autrichiennes et les convois humanitaires disposaient d'une bien meilleure visibilité sur le terrain que la CIA, et montrant comment le BND ouest-allemand nouvellement officialisé (avril 1956) se concentra sur le débriefing des réfugiés plutôt que sur des opérations clandestines à Budapest.",
        criticism:
          "Les déclassifications du BND restent partielles (protégeant les sources de liaison étrangères et les identités humaines), tandis que les archives autrichiennes de la neutralité mettent l'accent sur la retenue diplomatique et militaire plutôt que sur les visites discrètes de liaison occidentale le long de la frontière du Burgenland.",
        url: "https://www.bnd.bund.de/"
      },
      {
        id: "b22",
        track: "europe",
        type: "memoir",
        grade: "caution_memoir",
        year: "1963 / 1978",
        author: "Christopher Felix [James McCargar] (1963) & Sir Leslie Fry (1978)",
        title: "A Short Course in the Secret War (McCargar) & As Luck Would Have It: A Memoir (Fry)",
        publisher: "E.P. Dutton (New York, 1963) ; Phillimore (Londres, 1978)",
        archivalBasis: "Souvenirs personnels du travail de renseignement américain à Budapest (1946–1947, McCargar) et de la direction de la Légation britannique durant la révolution de 1956 (Fry, ministre 1955–1959).",
        contribution:
          "Apportent une texture humaine irremplaçable : McCargar explique comment fonctionnaient les premières filières américaines d'exfiltration d'après-guerre à Budapest (et pourquoi elles avaient disparu une décennie avant 1956), tandis que Fry livre un témoignage saisissant depuis Harmincad utca pendant l'assaut soviétique.",
        criticism:
          "Les écueils classiques du genre mémoriel s'appliquent aux deux : rédigés des années après les faits sans accès aux câbles classifiés, façonnés par la fierté personnelle, la discrétion de guerre froide et la mémoire sélective. Les opérations de McCargar de 1946–1947 sont souvent citées à tort par des non-spécialistes comme actives en 1956, tandis que les mémoires de Fry passent sous silence les protocoles sensibles de liaison avec le SIS/MI6.",
        url: "https://www.nationalarchives.gov.uk/"
      }
    ]
  }
};
