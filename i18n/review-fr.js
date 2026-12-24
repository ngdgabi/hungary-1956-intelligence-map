// French (FR) Literature Review & Myth-Debunking Audit
window.DOSSIER_REVIEW_LOCALES = window.DOSSIER_REVIEW_LOCALES || {};
window.DOSSIER_REVIEW_LOCALES.fr = {
  navMyths: "Mythes & Littérature",
  footerMyths: "Audit des mythes",
  footerLit: "Revue de littérature",

  mythsSection: {
    eyebrow: "[06 // AUDIT DE DÉCONSTRUCTION DES MYTHES]",
    meta: "PROPAGANDE DE LA GUERRE FROIDE VS ARCHIVES DÉCLASSIFIÉES",
    heading: "Huit mythes tenaces sur le renseignement étranger en Hongrie (1956) — déconstruits",
    intro:
      "Tant la propagande d'État soviéto-kádárienne que le folklore occidental de la guerre froide ont forgé de puissants mythes autour de l'espionnage en 1956. Le recoupement des Histoires des services clandestins de la CIA (MORI DocIDs 1203072 et 1203073) avec les notes du Présidium soviétique, les audits des bandes de RFE et les archives européennes les démonte tous les huit.",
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
          "Des audits indépendants des bandes — depuis l'enquête interne de décembre 1956 du conseiller politique de RFE William E. Griffith jusqu'à l'étude archivistique d'A. Ross Johnson (2010) — ont confirmé qu'aucune directive politique ni émission n'avait explicitement promis l'envoi de troupes américaines. Les historiens attestent toutefois d'un douloureux fond de vérité psychologique : des commentaires enflammés d'émigrés hongrois mal encadrés (incluant de vives attaques contre Imre Nagy et des conseils tactiques de combat de rue) violèrent les consignes et amenèrent des auditeurs désespérés à croire à un secours occidental imminent.",
        evidence: "CSH Vol. I, p. III-24 [99] ; Griffith Review (1956) ; Johnson (2010) ; Borhi (2004)"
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
        evidence: "CSH Vol. I, p. III-25 [100] ; Aldrich (2001) ; Fry (1978) ; Commission historique du BND"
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
        evidence: "CSH Vol. I (MORI 1203072), p. III-23, III-30–31 [98, 105–106] ; Kramer ; Borhi (2004)"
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
        evidence: "Notes de Maline / CWIHP ; Kramer ; Granville (2004) ; Andrew & Mitrokhin (1999)"
      }
    ]
  },

  litSection: {
    eyebrow: "[07 // REVUE DE LITTÉRATURE COMPLÈTE]",
    meta: "HISTORIOGRAPHIE DES OPÉRATIONS DE RENSEIGNEMENT EN HONGRIE (1945–1957)",
    heading: "Sept décennies de recherche : des polémiques de la guerre froide aux histoires clandestines déclassifiées",
    intro:
      "La recherche sur les opérations de renseignement étrangères et intérieures dans la Hongrie de 1956 s'est développée en quatre vagues historiographiques distinctes à mesure que s'ouvraient successivement les archives fermées de Budapest, Moscou, Washington, Londres et Pullach.",
    wavesTitle: "Quatre vagues historiographiques",
    waves: [
      {
        id: "w1",
        period: "VAGUE I · 1957–1988",
        title: "Polémiques de la guerre froide, Livres blancs et premiers mémoires d'initiés",
        summary:
          "Pendant trois décennies, la fermeture des archives a divisé le champ entre propagande d'État et mémoires fragmentaires. Le régime de János Kádár publia plusieurs volumes de « Livres blancs » présentant 1956 comme un complot fasciste monté par la CIA et RFE. À l'Ouest, de premiers initiés tels que James McCargar (« Christopher Felix », 1963) documentèrent les réseaux clandestins de Budapest en 1946–1947, tandis que le ministre britannique Sir Leslie Fry (1978) relata le siège depuis Harmincad utca. Fait crucial, les auto-examens contemporains les plus rigoureux — l'audit RFE de William E. Griffith (décembre 1956) et la Clandestine Services History de la CIA (janvier 1958) — demeurèrent enfermés dans des coffres classifiés."
      },
      {
        id: "w2",
        period: "VAGUE II · 1989–2004",
        title: "Ouverture des archives post-communistes et synthèse multinationale",
        summary:
          "L'effondrement du bloc de l'Est ouvrit les archives de Budapest, les « notes de Maline » du Présidium du PCUS à Moscou et les dépêches du chef du KGB Serov. Menés par l'Institut 1956 de Hongrie (Csaba Békés, János M. Rainer), le National Security Archive (Malcolm Byrne), Mark Kramer (Harvard), Johanna Granville et László Borhi, les historiens reconstituèrent la prise de décision au Kremlin et démontrèrent la spontanéité intérieure du soulèvement. Parallèlement, les historiens du renseignement britannique (Richard Aldrich, Christopher Andrew et Vassili Mitrokhine) exposèrent les limites de la stratégie anglo-américaine du « rollback » et documentèrent les résidentures du KGB en Europe centrale."
      },
      {
        id: "w3",
        period: "VAGUE III · 2005–2015",
        title: "Le tournant FOIA de la CIA en 2005 et le révisionnisme de « Failed Illusions »",
        summary:
          "Un tournant décisif survint en mars 2005 lorsque les requêtes FOIA portées par Charles Gati contraignirent la CIA à déclassifier ses Clandestine Services Histories de 1958 et 1972 (MORI DocIDs 1203072 et 1203073), publiées par le National Security Archive sous le titre Electronic Briefing Book No. 206. L'ouvrage majeur de Gati, Failed Illusions (2006), et l'étude archivistique d'A. Ross Johnson sur RFE/RL (2010) démantelèrent les mythes persistants des deux camps : prouvant que la CIA n'avait qu'un seul officier hungarophone (Géza Katona) à Budapest, zéro officier traitant hungarophone à Vienne et des ordres stricts de non-intervention — tout en critiquant l'imprudence rhétorique et la faiblesse du renseignement politique de Washington."
      },
      {
        id: "w4",
        period: "VAGUE IV · 2016–AUJOURD'HUI",
        title: "Intégration des archives régionales, techniques et de la sûreté d'État",
        summary:
          "L'historiographie récente intègre les acteurs du renseignement hors superpuissances ainsi que la collecte technique. Les commissions indépendantes étudiant le BND ouest-allemand (Bodo Hechelhammer, Rolf-Dieter Müller) ont éclairé la transition Gehlen–BND d'avril 1956 et l'exploitation des réfugiés à la frontière autrichienne. Les historiens hongrois travaillant aux Archives historiques des services de sûreté d'État (ÁBTL — ex. Krisztián Ungváry) ont cartographié l'effondrement du contre-espionnage de l'ÁVH et la répression kádárienne, tandis que de nouvelles études mettent en relief la liaison yougoslave UDBA, les rapports neutres autrichiens et de la Croix-Rouge, le coup technique du T-54 du lieutenant-colonel Cowley et le triomphe accidentel du réseau de téléscripteurs ferroviaires MÁV."
      }
    ],
    bibTitle: "Bibliographie critique sélective (12 sources majeures)",
    bibTabs: {
      all: "Toutes les sources (12)",
      primary: "Archives primaires déclassifiées",
      us_rfe: "Études États-Unis, CIA & RFE",
      soviet_hu: "Archives KGB URSS & Hongrie",
      europe: "Royaume-Uni, BND & renseignement régional"
    },
    bibLabels: {
      contribution: "Apport historiographique majeur",
      viewSource: "Référence / Archive"
    },
    works: [
      {
        id: "b1",
        track: "primary",
        year: "1958 / 2005",
        author: "CIA Clandestine Services (déclassifié via NSAEBB 206)",
        title: "The Hungarian Revolution and Planning for the Future, 23 October – 4 November 1956 (Vol. I of II, MORI DocID 1203072) & Budapest Base History (MORI 1203073)",
        publisher: "Central Intelligence Agency / National Security Archive (GWU), déclassification FOIA mars 2005",
        contribution:
          "Source primaire fondamentale documentant l'absence d'officier traitant hungarophone à Vienne le 23 oct., l'unique résident Géza Katona à Budapest, les ~7 hungarophones frontaliers, 2 agents contractuels, les ordres stricts de non-intervention des 28 oct. et 1er nov., ainsi que la chaîne d'alerte par téléscripteur ferroviaire MÁV.",
        url: "https://nsarchive2.gwu.edu/NSAEBB/NSAEBB206/CSH_Hungarian_Revolution_Vol1.pdf"
      },
      {
        id: "b2",
        track: "primary",
        year: "2002",
        author: "Csaba Békés, Malcolm Byrne & János M. Rainer (dir.)",
        title: "The 1956 Hungarian Revolution: A History in Documents",
        publisher: "Central European University Press (Budapest et New York), préface de Charles Gati",
        contribution:
          "Recueil documentaire multinational de référence croisant archives hongroises, soviétiques (notes de Maline, câbles KGB de Serov), yougoslaves et américaines, montrant comment la désinformation et la distraction des superpuissances façonnèrent la crise.",
        url: "https://nsarchive2.gwu.edu/NSAEBB/NSAEBB206/"
      },
      {
        id: "b3",
        track: "us_rfe",
        year: "2006",
        author: "Charles Gati",
        title: "Failed Illusions: Moscow, Washington, Budapest, and the 1956 Hungarian Revolt",
        publisher: "Woodrow Wilson Center Press / Stanford University Press",
        contribution:
          "Synthèse pionnière exploitant les histoires récemment déclassifiées de la CIA pour révéler le fossé entre la rhétorique de « libération » d'Eisenhower et l'absence totale de capacité opérationnelle clandestine américaine en Hongrie.",
        url: "https://www.wilsoncenter.org/"
      },
      {
        id: "b4",
        track: "us_rfe",
        year: "2004 / 2016",
        author: "László Borhi",
        title: "Hungary in the Cold War, 1945–1956: Between the United States and the Soviet Union (2004) & Dealmaking in the Cold War (2016)",
        publisher: "Central European University Press / Lexington Books",
        contribution:
          "Analyse la politique diplomatique et clandestine américano-hongroise de 1945 à 1956, expliquant pourquoi Washington relégua la Hongrie au bas de ses priorités de renseignement et accepta la sphère d'influence soviétique durant la crise.",
        url: "https://ceupress.com/"
      },
      {
        id: "b5",
        track: "soviet_hu",
        year: "2004",
        author: "Johanna Granville",
        title: "The First Domino: International Decision Making During the Hungarian Crisis of 1956",
        publisher: "Texas A&M University Press",
        contribution:
          "Dissection archivistique de la gestion de crise soviétique, polonaise et yougoslave, mettant en lumière les rapports alarmistes de l'ambassadeur Iouri Andropov, les calculs complexes de Tito sur l'asile à l'ambassade et la coercition du KGB.",
        url: "https://digitalarchive.wilsoncenter.org/"
      },
      {
        id: "b6",
        track: "soviet_hu",
        year: "1996–2006",
        author: "Mark Kramer",
        title: "The Soviet Union and the 1956 Crises in Hungary and Poland: Reassessments and New Archival Evidence",
        publisher: "Cold War International History Project (CWIHP) Bulletin / Harvard Cold War Studies",
        contribution:
          "Traduction et analyse de référence des délibérations du Présidium du PCUS (notes de Maline) et des câbles opérationnels militaires et du KGB établissant la décision de Moscou de lancer l'opération Tourbillon.",
        url: "https://digitalarchive.wilsoncenter.org/"
      },
      {
        id: "b7",
        track: "us_rfe",
        year: "2010",
        author: "A. Ross Johnson",
        title: "Radio Free Europe and Radio Liberty: The CIA Years and Beyond",
        publisher: "Woodrow Wilson Center Press / Stanford University Press",
        contribution:
          "Audit archivistique exhaustif des émissions et du bureau d'écoute de RFE à Munich en octobre–novembre 1956, réfutant les accusations de promesses explicites de troupes américaines tout en documentant des entorses éditoriales précises.",
        url: "https://www.rferl.org/"
      },
      {
        id: "b8",
        track: "europe",
        year: "2001",
        author: "Richard J. Aldrich",
        title: "The Hidden Hand: Britain, America and the Cold War Secret Intelligence",
        publisher: "Allen Lane / Penguin (Londres)",
        contribution:
          "Replace la doctrine d'action clandestine de la CIA et du MI6 en Europe de l'Est dans son contexte, expliquant comment les illusions du « rollback » du début des années 1950 laissèrent place à une stricte non-intervention occidentale à l'automne 1956.",
        url: "https://www.nationalarchives.gov.uk/"
      },
      {
        id: "b9",
        track: "soviet_hu",
        year: "1999",
        author: "Christopher Andrew & Vasili Mitrokhin",
        title: "The Mitrokhin Archive: The KGB in Europe and the West",
        publisher: "Allen Lane / Basic Books",
        contribution:
          "S'appuie sur les notes d'archives exfiltrées du KGB pour retracer les résidentures soviétiques, le traumatisme fondateur d'Andropov à Budapest en 1956 et les tactiques anti-subversion du KGB au sein du Pacte de Varsovie.",
        url: "https://digitalarchive.wilsoncenter.org/"
      },
      {
        id: "b10",
        track: "europe",
        year: "1978",
        author: "Sir Leslie Fry",
        title: "As Luck Would Have It: A Memoir",
        publisher: "Phillimore (Londres)",
        contribution:
          "Témoignage de première main du ministre britannique à Budapest (1955–1959) relatant l'observation depuis la légation sous le feu, l'accueil de journalistes et de réfugiés, ainsi que le contexte diplomatique de l'inspection du T-54.",
        url: "https://www.nationalarchives.gov.uk/"
      },
      {
        id: "b11",
        track: "us_rfe",
        year: "1963",
        author: "Christopher Felix [James McCargar]",
        title: "A Short Course in the Secret War",
        publisher: "E.P. Dutton (New York)",
        contribution:
          "Récit classique d'un initié sur les premières opérations clandestines américaines à Budapest (1946–1947), illustrant comment les filières d'exfiltration d'après-guerre avaient disparu bien des années avant 1956.",
        url: "https://www.cia.gov/readingroom/"
      },
      {
        id: "b12",
        track: "europe",
        year: "2010–2024",
        author: "Bodo Hechelhammer, Rolf-Dieter Müller (Commission BND) & Krisztián Ungváry (ÁBTL)",
        title: "Early BND Archival Studies (Gehlen Transition 1956) & Hungarian State Security Historical Archives (ÁBTL) Research",
        publisher: "Commission historique indépendante du BND / ÁBTL (Budapest)",
        contribution:
          "Éclaire le suivi par le jeune BND ouest-allemand de l'exode des réfugiés de 1956 parallèlement aux dossiers de contre-espionnage de la sûreté d'État hongroise documentant l'effondrement puis la reconstruction, appuyée par le KGB, de la police secrète de Budapest.",
        url: "https://www.abtl.hu/"
      }
    ]
  }
};
