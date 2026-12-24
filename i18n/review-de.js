// German (DE) Literature Review & Myth-Debunking Audit
window.DOSSIER_REVIEW_LOCALES = window.DOSSIER_REVIEW_LOCALES || {};
window.DOSSIER_REVIEW_LOCALES.de = {
  navMyths: "Mythen & Literatur",
  footerMyths: "Mythenprüfung",
  footerLit: "Forschungsstand",

  mythsSection: {
    eyebrow: "[06 // MYTHENPRÜFUNG]",
    meta: "KALTE-KRIEGS-PROPAGANDA VS. FREIGEGEBENE AKTEN",
    heading: "Acht hartnäckige Mythen über ausländische Nachrichtendienste in Ungarn (1956) — widerlegt",
    intro:
      "Sowohl die sowjetische und Kádár-Staatspropaganda als auch westliche Folklore des Kalten Krieges schufen wirkmächtige Spionagemythen rund um das Jahr 1956. Der Abgleich der CIA Clandestine Services Histories (MORI DocIDs 1203072 & 1203073) mit sowjetischen Präsidiumsprotokollen, RFE-Tonbandprüfungen und europäischen Archiven widerlegt alle acht.",
    tabs: {
      all: "Alle Mythen (8)",
      soviet_myth: "Sowjet. / Kádár-Propaganda",
      west_myth: "Westliche / Emigranten-Folklore",
      ops_myth: "Operative & technische Mythen"
    },
    labels: {
      claim: "DER MYTHOS",
      origin: "URSPRUNG / VERBREITER",
      reality: "FREIGEGEBENE AKTENLAGE",
      evidence: "SCHLÜSSELQUELLEN"
    },
    items: [
      {
        id: "m1",
        category: "soviet_myth",
        verdictType: "debunked",
        verdict: "DURCH FREIGEGEBENE AKTEN WIDERLEGT",
        claim: "Die CIA und westliche Spionagenetze hätten den Oktoberaufstand 1956 geplant, finanziert und gesteuert.",
        origin: "„Weißbücher“ des Kádár-Regimes (Die konterrevolutionären Kräfte in den Oktoberereignissen in Ungarn, 1956–57) & sowjetische Prawda.",
        reality:
          "Die freigegebene CIA Clandestine Services History Vol. I (MORI 1203072) belegt das Gegenteil: Am 23. Oktober verfügte die CIA Vienna Base über keine Ungarn-Operationsabteilung und null ungarischsprachige Führungsoffiziere, während der einzige Budapester Offizier Géza Katona vor der Krise rund 95 % seiner Zeit mit diplomatischen Routinetarnaufgaben verbrachte. Vom 24. bis 26. Oktober blieben drei Telegramme der Zentrale unbeantwortet, weil Wien keine über Zeitungen hinausgehenden Erkenntnisse besaß. Washington wie Moskau wurden von einem eigenständigen innerungarischen Studenten- und Arbeiteraufstand völlig überrascht.",
        evidence: "CSH Vol. I (MORI 1203072), S. III-1, III-15, III-20; Gati (2006); Békés, Byrne & Rainer (2002)"
      },
      {
        id: "m2",
        category: "soviet_myth",
        verdictType: "debunked",
        verdict: "DURCH FREIGEGEBENE AKTEN WIDERLEGT",
        claim: "Ausgebildete CIA-Emigranten-Guerillaverbände („Operation Red Sox / Red Cap“) seien zur verdeckten Kriegsführung nach Ungarn eingesickert.",
        origin: "Anklageschriften der ungarischen Staatssicherheit (ÁVH / Innenministerium) für Schauprozesse nach 1956 sowie spätere Verschwörungsliteratur des Kalten Krieges.",
        reality:
          "Zwar rekrutierten und trainierten OPC-/CIA-Programme der frühen 1950er-Jahre („Red Sox“ / „Red Cap“) osteuropäische Flüchtlinge in Bayern für hypothetische Kriegsfälle, doch bestätigen freigegebene Dienstgeschichten, dass diese Einheiten 1956 nie nach Ungarn entsandt wurden. Zwischen dem 26. Oktober und dem 4. November reisten genau zwei CIA-Vertragsagenten nach Ungarn ein – einer mit begrenzten Ungarischkenntnissen auf einer Rundfahrt ohne operativen Auftrag, der andere zum Besuch seiner Mutter und zur Beobachtung von Studentenräten.",
        evidence: "CSH Vol. I (MORI 1203072), S. III-10 [85]; NSAEBB 206; Borhi (2004)"
      },
      {
        id: "m3",
        category: "west_myth",
        verdictType: "nuanced",
        verdict: "ÜBERSPITZT / POLITIKWEISUNG WIDERLEGT",
        claim: "Radio Free Europe habe auf Weisung Washingtons ausdrücklich eine US-Militärintervention („Amerikanische Panzer kommen“) versprochen.",
        origin: "Trauma der niedergeworfenen ungarischen Aufständischen, verstärkt durch sowjetische Schuldzuweisungen und hitzige westliche Presseuntersuchungen.",
        reality:
          "Unabhängige Prüfungen der Sendebänder – von der internen Untersuchung des politischen RFE-Beraters William E. Griffith im Dezember 1956 bis zur Archivstudie von A. Ross Johnson (2010) – bestätigten, dass keine politische Direktive und keine Sendung ausdrücklich US-Truppen zusagte. Zugleich belegen Historiker einen schmerzhaften psychologischen Kern: unzureichend kontrollierte, aufgeheizte Kommentare ungarischer Emigranten (einschließlich scharfer Angriffe auf Imre Nagy und taktischer Hinweise zum Straßenkampf) verstießen gegen Richtlinien und ließen verzweifelte Hörer auf baldige westliche Rettung schließen.",
        evidence: "CSH Vol. I, S. III-24 [99]; Griffith Review (1956); Johnson (2010); Borhi (2004)"
      },
      {
        id: "m4",
        category: "west_myth",
        verdictType: "debunked",
        verdict: "DURCH TELEGRAMMAKTE WIDERLEGT",
        claim: "Die Vereinigten Staaten hätten heimlich Waffen und Munition über die österreichische Grenze an Freiheitskämpfer geschmuggelt.",
        origin: "Grenzgerüchte in Győr, Sopron und österreichischen Flüchtlingslagern – genährt durch echte Waffenbitten lokaler Revolutionsräte.",
        reality:
          "Als Wien am 27. Oktober per Telegramm um politische Weisungen zu Waffenlieferungen bat, antwortete die CIA-Zentrale am 28. und 29. Oktober mit dem ausdrücklichen Verbot von US-Waffen und beschränkte alle Aktivitäten strikt auf Informationsbeschaffung. Verblüffend enthüllt CSH Vol. I (S. III-17), dass am 29. Oktober „niemand genau den exakten Standort und die Art der US- oder sonstigen Waffen festgelegt hatte, die der CIA zur Verfügung standen. Dies geschah erst Anfang Dezember“ – einen vollen Monat, nachdem sowjetische Panzer den Aufstand zerschlagen hatten.",
        evidence: "CSH Vol. I (MORI 1203072), S. III-16–17, III-20 [91–92, 95]"
      },
      {
        id: "m5",
        category: "soviet_myth",
        verdictType: "debunked",
        verdict: "DURCH ARCHIV-CHRONOLOGIE WIDERLEGT",
        claim: "Die Ballon-Flugblattaktion „Operation Focus“ der CIA sei der operative Bauplan von 1956 zur Auslösung einer gewaltsamen Konterrevolution gewesen.",
        origin: "Kádár-Weißbücher und Propaganda des Warschauer Pakts, die Free Europe Press der Steuerung des 23. Oktober bezichtigten.",
        reality:
          "Operation Focus lief von Oktober 1954 bis Anfang 1955 – und endete somit mehr als 18 Monate vor dem Oktoberaufstand 1956. Die Archivprüfung der Flugblätter zeigt, dass sie legale, schrittweise bürgerliche und wirtschaftliche Reformen innerhalb bestehender ungarischer Institutionen statt bewaffneten Aufstands propagierten; zudem wurde die Kampagne vorzeitig eingestellt, weil Planer ihre Wirkung als nachlassend beurteilten.",
        evidence: "Wilson Center CWIHP; Johnson (2010); Békés, Byrne & Rainer (2002)"
      },
      {
        id: "m6",
        category: "ops_myth",
        verdictType: "debunked",
        verdict: "DURCH MULTINATIONALE ARCHIVE WIDERLEGT",
        claim: "Der britische MI6, der französische SDECE und der westdeutsche BND hätten tief verankerte Stay-behind-Untergrundnetze in Budapest betrieben.",
        origin: "Rückblickende Spionagememoiren des Kalten Krieges, die Stay-behind-Depots der frühen 1950er-Jahre und Emigrantenkarteien der Organisation Gehlen mit aktiven Operationen 1956 vermengen.",
        reality:
          "CSH Vol. I (S. III-25) hält nüchtern fest, die Abdeckung alliierter Partnerdienste sei „vernachlässigbar“ gewesen, weil sie denselben Mangel an Krisenvorplanung wie die CIA teilten. Großbritanniens MI6 und Frankreichs SDECE waren durch die zeitgleiche Suezkrise (29. Okt. – 7. Nov.) gelähmt, während der westdeutsche BND (erst im April 1956 aus der Organisation Gehlen hervorgegangen) Erkenntnisse extern über Grenzbefragungen und Flüchtlinge nach dem 4. November gewann. Der einzige echte britische Aufklärungserfolg – Lt. Col. Cowleys Vermessung eines erbeuteten sowjetischen T-54-Panzers – fiel ihnen direkt am Tor der Budapester Gesandtschaft in den Schoß.",
        evidence: "CSH Vol. I, S. III-25 [100]; Aldrich (2001); Fry (1978); Unabhängige Historikerkommission BND"
      },
      {
        id: "m7",
        category: "ops_myth",
        verdictType: "nuanced",
        verdict: "BEIDE EXTREMPOSITIONEN WIDERLEGT",
        claim: "Entweder habe Washington keinerlei Vorwarnung vor der sowjetischen Invasion am 4. November besessen – oder insgeheim Bescheid gewusst und einen „Verrat“ mit Moskau abgestimmt.",
        origin: "Polarisierte Polemik des Kalten Krieges – sowohl von Verschwörungstheoretikern als auch von Apologeten, die nachrichtendienstliches Versagen entschuldigen wollten.",
        reality:
          "Rohwarnungen lagen tatsächlich vor: Spontan handelnde ungarische MÁV-Bahnhofsvorsteher in Záhony und Nyíregyháza fernschrieben ab dem 29. Oktober um 01:23 Uhr exakte sowjetische Truppenzahlen, die am 30.–31. Oktober über Kuriere aus Győr die CIA erreichten. Doch fehlte der CIA ein landesweites Gesamtbild, und sie verfiel dem, was ihr eigener Historiker 1958 als „Extrem wunschgeleiteter Blindheit“ bezeichnete – man nahm an, sowjetische Kolonnen deckten bloß einen Rückzug, während Wien über künftige Koalitionskabinette debattierte. Eisenhower signalisierte seinerseits über diplomatische Kanäle Nichteinmischung zur Vermeidung nuklearer Eskalation, nicht als verdeckte Absprache.",
        evidence: "CSH Vol. I (MORI 1203072), S. III-23, III-30–31 [98, 105–106]; Kramer; Borhi (2004)"
      },
      {
        id: "m8",
        category: "soviet_myth",
        verdictType: "debunked",
        verdict: "DURCH SOWJETISCHE ARCHIVE WIDERLEGT",
        claim: "Der sowjetische KGB und die Militäraufklärung hätten rein defensiv eingegriffen, um eine unmittelbar bevorstehende verdeckte NATO-Übernahme abzuwenden.",
        origin: "Kommuniqués des Kreml-Präsidiums und alarmistische Telegramme des sowjetischen Botschafters Juri Andropow aus Budapest.",
        reality:
          "Freigegebene Sitzungsnotizen des KPdSU-Präsidiums (Malin-Notizen) und Feldberichte von KGB-Chef Iwan Serow belegen, dass Moskau bereits Ende Oktober wusste, dass Washington ein militärisches Eingreifen ablehnte. KGB und GRU stellten den einzigen ausländischen Geheimdienstapparat dar, der in Ungarn im Massenmaßstab operierte – und persönlich die Verhaftungsfalle von Tököl gegen Verteidigungsminister Pál Maléter am 3. November während vorgetäuschter Abzugsverhandlungen, die Massenverhaftungen nach dem 4. November sowie die Entführung Imre Nagys vor der jugoslawischen Botschaft am 22. November trotz schriftlicher Geleitgarantien inszenierte.",
        evidence: "Malin-Notizen / CWIHP; Kramer; Granville (2004); Andrew & Mitrokhin (1999)"
      }
    ]
  },

  litSection: {
    eyebrow: "[07 // UMFASSENDER FORSCHUNGSBERICHT]",
    meta: "HISTORIOGRAFIE DER NACHRICHTENDIENSTOPERATIONEN IN UNGARN (1945–1957)",
    heading: "Sieben Jahrzehnte Forschung: Von der Kalte-Kriegs-Polemik zu freigegebenen Dienstgeschichten",
    intro:
      "Die Forschung zu ausländischen und inländischen Nachrichtendienstoperationen im Ungarn des Jahres 1956 entwickelte sich in vier klar unterscheidbaren historiografischen Wellen, als sich verschlossene Archive in Budapest, Moskau, Washington, London und Pullach schrittweise öffneten.",
    wavesTitle: "Vier historiografische Wellen",
    waves: [
      {
        id: "w1",
        period: "WELLE I · 1957–1988",
        title: "Kalte-Kriegs-Polemik, Weißbücher & frühe Insider-Memoiren",
        summary:
          "Drei Jahrzehnte lang spalteten verschlossene Archive das Feld in staatlich gelenkte Propaganda und fragmentarische Erinnerungen. Das Regime János Kádárs veröffentlichte mehrbändige „Weißbücher“, die 1956 als von CIA und RFE gesteuerte faschistische Verschwörung darstellten. Im Westen dokumentierten frühe Insider wie James McCargar („Christopher Felix“, 1963) verdeckte Budapester Netze der Jahre 1946–47, während der britische Gesandte Sir Leslie Fry (1978) die Belagerung aus der Harmincad utca schilderte. Entscheidend blieb, dass die gründlichsten zeitgenössischen Selbstprüfungen – William E. Griffiths RFE-Prüfung vom Dezember 1956 und die CIA Clandestine Services History vom Januar 1958 – unter Verschluss blieben."
      },
      {
        id: "w2",
        period: "WELLE II · 1989–2004",
        title: "Postkommunistische Archivöffnung & multinationale Synthese",
        summary:
          "Der Zusammenbruch des Ostblocks öffnete Budapests Archive, Moskaus „Malin-Notizen“ des KPdSU-Präsidiums und die Depeschen von KGB-Chef Serow. Angeführt vom Ungarischen Institut für die Geschichte der Revolution von 1956 (Csaba Békés, János M. Rainer), dem National Security Archive (Malcolm Byrne), Mark Kramer (Harvard), Johanna Granville und László Borhi rekonstruierte die Forschung die Kreml-Entscheidungsprozesse und wies die innerungarische Spontaneität des Aufstands nach. Zugleich legten britische Geheimdiensthistoriker (Richard Aldrich, Christopher Andrew & Wassili Mitrochin) die Grenzen angloamerikanischer „Rollback“-Strategien offen und dokumentierten KGB-Residenturen in Mitteleuropa."
      },
      {
        id: "w3",
        period: "WELLE III · 2005–2015",
        title: "Die CIA-FOIA-Zäsur 2005 & die „Failed Illusions“-Revision",
        summary:
          "Eine entscheidende Wende trat im März 2005 ein, als von Charles Gati maßgeblich vorangetriebene FOIA-Anträge die CIA zur Freigabe ihrer Clandestine Services Histories von 1958 und 1972 (MORI DocIDs 1203072 & 1203073) bewegten, veröffentlicht vom National Security Archive als Electronic Briefing Book No. 206. Gatis wegweisendes Werk „Failed Illusions“ (2006) und A. Ross Johnsons Archivstudie zu RFE/RL (2010) entkräfteten verbliebene Mythen beider Seiten: Sie bewiesen, dass die CIA in Budapest nur einen ungarischsprachigen Offizier (Géza Katona), in Wien null ungarischsprachige Führungsoffiziere und strikte Nichteinmischungsbefehle hatte – bei gleichzeitiger Kritik an Washingtons rhetorischer Unvorsichtigkeit und schwacher politischer Aufklärung."
      },
      {
        id: "w4",
        period: "WELLE IV · 2016–HEUTE",
        title: "Regionale, technische & staatssicherheitsgeschichtliche Integration",
        summary:
          "Die jüngste Forschung integriert nicht-supermachtliche Nachrichtendienste und technische Aufklärung. Unabhängige Historikerkommissionen zum westdeutschen BND (Bodo Hechelhammer, Rolf-Dieter Müller) beleuchteten den Übergang von der Organisation Gehlen zum BND im April 1956 sowie die Flüchtlingsbefragung an der österreichischen Grenze. Ungarische Historiker im Historischen Archiv der Staatssicherheitsdienste (ÁBTL – etwa Krisztián Ungváry) kartierten den Zusammenbruch der ÁVH-Abwehr und die Repressalien der Kádár-Ära, während neuere Studien die jugoslawische UDBA-Verbindung, neutrale österreichische/Rotkreuz-Berichte, Lt. Col. Cowleys technischen T-54-Coup und den zufälligen Aufklärungserfolg des ungarischen MÁV-Bahnfernschreibnetzes hervorheben."
      }
    ],
    bibTitle: "Kommentierte Kernbibliografie (12 Schlüsselwerke)",
    bibTabs: {
      all: "Alle Quellen (12)",
      primary: "Freigegebene Primärarchive",
      us_rfe: "USA, CIA & RFE-Forschung",
      soviet_hu: "Sowjet. KGB & Ungarn-Archive",
      europe: "UK, BND & Regionaldienste"
    },
    bibLabels: {
      contribution: "Zentraler historiografischer Beitrag",
      viewSource: "Nachweis / Archiv"
    },
    works: [
      {
        id: "b1",
        track: "primary",
        year: "1958 / 2005",
        author: "CIA Clandestine Services (freigegeben über NSAEBB 206)",
        title: "The Hungarian Revolution and Planning for the Future, 23 October – 4 November 1956 (Vol. I of II, MORI DocID 1203072) & Budapest Base History (MORI 1203073)",
        publisher: "Central Intelligence Agency / National Security Archive (GWU), FOIA-Freigabe März 2005",
        contribution:
          "Grundlegende Primärquelle: dokumentiert null ungarischsprachige Führungsoffiziere in Wien am 23. Okt., den einzigen Residenten Géza Katona in Budapest, die ~7 Grenzsprecher, 2 Vertragsagenten, die strikten Nichteinmischungsbefehle vom 28. Okt. / 1. Nov. sowie die MÁV-Bahnfernschreiber-Warnkette.",
        url: "https://nsarchive2.gwu.edu/NSAEBB/NSAEBB206/CSH_Hungarian_Revolution_Vol1.pdf"
      },
      {
        id: "b2",
        track: "primary",
        year: "2002",
        author: "Csaba Békés, Malcolm Byrne & János M. Rainer (Hrsg.)",
        title: "The 1956 Hungarian Revolution: A History in Documents",
        publisher: "Central European University Press (Budapest & New York), Vorwort von Charles Gati",
        contribution:
          "Maßgebliches multinationales Dokumentenkompendium, das ungarische, sowjetische (Malin-Notizen, Serow-KGB-Telegramme), jugoslawische und US-Geheimdienstakten zusammenführt und zeigt, wie Fehlinformationen und Ablenkung der Supermächte die Krise prägten.",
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
          "Bahnbrechende Synthese auf Basis der neu freigegebenen CIA-Dienstgeschichten, die die Kluft zwischen Eisenhowers „Befreiungs“-Rhetorik und dem völligen Fehlen verdeckter US-Einsatzkapazitäten in Ungarn offenlegt.",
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
          "Analysiert die amerikanisch-ungarische Diplomatie- und Geheimdienstpolitik 1945–1956 und zeigt detailliert, warum Washington Ungarn nachrichtendienstlich herabstufte und die sowjetische Einflusssphäre in der Krise hinnahm.",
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
          "Archivgestützte Analyse des sowjetischen, polnischen und jugoslawischen Krisenmanagements mit Fokus auf Botschafter Juri Andropows Alarmberichte, Titos komplexes Asylkalkül und KGB-Zwangsmaßnahmen.",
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
          "Maßgebliche Übersetzung und Auswertung der KPdSU-Präsidiumsberatungen (Malin-Notizen) sowie sowjetischer Militär- und KGB-Operationstelegramme, die Moskaus Beschluss zur Operation Wirbelsturm belegen.",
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
          "Erschöpfende Archivprüfung der Münchner Sende- und Abhörredaktion von RFE im Oktober–November 1956; widerlegt Behauptungen expliziter US-Truppenzusagen und dokumentiert konkrete redaktionelle Richtlinienverstöße.",
        url: "https://www.rferl.org/"
      },
      {
        id: "b8",
        track: "europe",
        year: "2001",
        author: "Richard J. Aldrich",
        title: "The Hidden Hand: Britain, America and the Cold War Secret Intelligence",
        publisher: "Allen Lane / Penguin (London)",
        contribution:
          "Kontextualisiert die verdeckten Einsatzdoktrinen von CIA und MI6 in Osteuropa und erklärt, weshalb die Rollback-Illusionen der frühen 1950er-Jahre bis Herbst 1956 in strikte westliche Nichteinmischung mündeten.",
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
          "Stützt sich auf herausgeschmuggelte KGB-Archivnotizen zur Rekonstruktion sowjetischer Residenturen, Andropows prägenden Budapester Krisenerfahrungen 1956 und der KGB-Subversionsabwehr im Warschauer Pakt.",
        url: "https://digitalarchive.wilsoncenter.org/"
      },
      {
        id: "b10",
        track: "europe",
        year: "1978",
        author: "Sir Leslie Fry",
        title: "As Luck Would Have It: A Memoir",
        publisher: "Phillimore (London)",
        contribution:
          "Augenzeugenbericht des britischen Gesandten in Budapest (1955–1959) über Beobachtungen unter Beschuss, die Aufnahme von Journalisten und Flüchtlingen sowie das diplomatische Umfeld der T-54-Vermessung.",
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
          "Klassischer Insiderbericht über frühe US-Geheimdienstoperationen im Budapest der Jahre 1946–1947, der verdeutlicht, dass Nachkriegs-Fluchtlinien bereits Jahre vor 1956 verschwunden waren.",
        url: "https://www.cia.gov/readingroom/"
      },
      {
        id: "b12",
        track: "europe",
        year: "2010–2024",
        author: "Bodo Hechelhammer, Rolf-Dieter Müller (BND-Kommission) & Krisztián Ungváry (ÁBTL)",
        title: "Frühe BND-Archivstudien (Gehlen-Übergang 1956) & Forschungen im Historischen Archiv der Ungarischen Staatssicherheitsdienste (ÁBTL)",
        publisher: "Unabhängige Historikerkommission zur Erforschung der Geschichte des BND / ÁBTL (Budapest)",
        contribution:
          "Beleuchtet die Beobachtung der ungarischen Flüchtlingswelle von 1956 durch den jungen westdeutschen BND neben ungarischen Abwehrakten, die den Zusammenbruch und den KGB-gestützten Neuaufbau der Budapester Geheimpolizei dokumentieren.",
        url: "https://www.abtl.hu/"
      }
    ]
  }
};
