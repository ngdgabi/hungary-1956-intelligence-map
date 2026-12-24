// Analiză de literatură de specialitate și audit al miturilor — Română (RO)
window.DOSSIER_REVIEW_LOCALES = window.DOSSIER_REVIEW_LOCALES || {};
window.DOSSIER_REVIEW_LOCALES.ro = {
  navMyths: "Mituri și literatură",
  footerMyths: "Auditul miturilor",
  footerLit: "Literatură de specialitate",

  mythsSection: {
    eyebrow: "[06 // AUDIT DE DEMONTARE A MITURILOR]",
    meta: "PROPAGANDA RĂZBOIULUI RECE VS. ARHIVELE DECLASIFICATE",
    heading: "Opt mituri persistente despre serviciile străine de informații în Ungaria (1956) — demontate",
    intro:
      "Atât propaganda de stat sovietică/kádáristă, cât și folclorul occidental al Războiului Rece au construit mituri puternice în jurul spionajului din 1956. Verificarea încrucișată a CIA Clandestine Services Histories (MORI DocID 1203072 și 1203073) cu notele Prezidiului Sovietic, auditurile benzilor RFE și arhivele europene le demontează pe toate opt.",
    tabs: {
      all: "Toate miturile (8)",
      soviet_myth: "Propagandă sovietică / Kádár",
      west_myth: "Folclor occidental / al emigrației",
      ops_myth: "Mituri operative și tehnice"
    },
    labels: {
      claim: "MITUL",
      origin: "ORIGINE / PROPAGATOR",
      reality: "REALITATEA DECLASIFICATĂ",
      evidence: "SURSE CHEIE"
    },
    items: [
      {
        id: "m1",
        category: "soviet_myth",
        verdictType: "debunked",
        verdict: "INFIRMAT DE ARHIVELE DECLASIFICATE",
        claim: "CIA și rețelele occidentale de spionaj au pus la cale, finanțat și dirijat revolta din octombrie 1956.",
        origin: "„Cărțile Albe” ale regimului Kádár (Forțele contrarevoluționare în evenimentele din octombrie din Ungaria, 1956–57) și ziarul sovietic Pravda.",
        reality:
          "Documentul declasificat CIA Clandestine Services History Vol. I (MORI 1203072) dovedește contrariul: la 23 octombrie, Baza CIA din Viena nu avea nicio Secție de Operațiuni Ungare și zero ofițeri de caz vorbitori de maghiară, iar unicul ofițer din Budapesta, Géza Katona, își petrecea ~95% din timpul pre-criză cu sarcini rutiniere de acoperire diplomatică. Sediul central a trimis trei telegrame rămase fără răspuns între 24 și 26 octombrie deoarece Viena nu deținea informații dincolo de ziare. Atât Washingtonul, cât și Moscova au fost luate prin surprindere de o revoltă internă organică a studenților și muncitorilor.",
        evidence: "CSH Vol. I (MORI 1203072), pp. III-1, III-15, III-20; Gati (2006); Békés, Byrne & Rainer (2002)"
      },
      {
        id: "m2",
        category: "soviet_myth",
        verdictType: "debunked",
        verdict: "INFIRMAT DE ARHIVELE DECLASIFICATE",
        claim: "Armate de gherilă ale emigranților instruite de CIA în „Operațiunea Red Sox / Red Cap” s-au infiltrat în Ungaria pentru un război clandestin.",
        origin: "Dosarele proceselor-spectacol de după 1956 ale securității de stat ungare (ÁVH / Ministerul de Interne) și literatura conspiraționistă ulterioară a Războiului Rece.",
        reality:
          "Deși programele OPC/CIA de la începutul anilor 1950 („Red Sox” / „Red Cap”) au recrutat și instruit refugiați est-europeni în Bavaria pentru eventuale scenarii ipotetice de război, istoricele declasificate confirmă că aceste unități nu au fost niciodată desfășurate în Ungaria în 1956. Între 26 octombrie și 4 noiembrie, exact doi agenți contractuali ai CIA au trecut în Ungaria — unul cu cunoștințe parțiale de maghiară într-un tur fără instructaj, iar celălalt pentru a-și vizita mama și a observa consiliile studențești.",
        evidence: "CSH Vol. I (MORI 1203072), p. III-10 [85]; NSAEBB 206; Borhi (2004)"
      },
      {
        id: "m3",
        category: "west_myth",
        verdictType: "nuanced",
        verdict: "EXAGERAT / POLITIC INFIRMAT",
        claim: "Radio Europa Liberă (RFE) a promis explicit intervenția militară a SUA („vin tancurile americane”) la ordinul Washingtonului.",
        origin: "Trauma insurgenților maghiari înfrânți, amplificată de transferul de vină al sovieticilor și de investigații aprinse ale presei occidentale.",
        reality:
          "Auditurile independente ale benzilor audio — de la analiza internă din decembrie 1956 a consilierului politic al RFE, William E. Griffith, până la studiul de arhivă al lui A. Ross Johnson (2010) — au confirmat că nicio directivă politică și nicio emisiune nu au promis explicit trupe americane. Totuși, istoricii confirmă un sâmbure dureros de adevăr psihologic: comentariile înflăcărate și insuficient supravegheate ale emigranților maghiari (inclusiv atacuri dure la adresa lui Imre Nagy și sfaturi tactice de luptă de stradă) au încălcat liniile directoare și i-au făcut pe ascultătorii disperați să deducă o salvare occidentală iminentă.",
        evidence: "CSH Vol. I, p. III-24 [99]; Raportul Griffith (1956); Johnson (2010); Borhi (2004)"
      },
      {
        id: "m4",
        category: "west_myth",
        verdictType: "debunked",
        verdict: "INFIRMAT DE TELEGRAMELE OFICIALE",
        claim: "Statele Unite au introdus clandestin arme și muniție peste frontiera austriacă pentru luptătorii pentru libertate.",
        origin: "Zvonuri la frontieră din Győr, Sopron și taberele de refugiați din Austria — alimentate de solicitările reale de armament ale consiliilor revoluționare locale.",
        reality:
          "Când Viena a telegrafiat la sediul central pe 27 octombrie cerând instrucțiuni politice privind livrarea de arme, Cartierul General CIA a răspuns pe 28 și 29 octombrie interzicând explicit armele americane și limitând activitatea strict la culegerea de informații. În mod uluitor, CSH Vol. I (p. III-17) dezvăluie că la 29 octombrie „nimeni nu stabilise cu precizie locația exactă și natura armelor americane sau de altă proveniență aflate la dispoziția CIA. Acest lucru s-a făcut în cele din urmă la începutul lunii decembrie” — la o lună întreagă după ce blindatele sovietice zdrobiseră revolta.",
        evidence: "CSH Vol. I (MORI 1203072), pp. III-16–17, III-20 [91–92, 95]"
      },
      {
        id: "m5",
        category: "soviet_myth",
        verdictType: "debunked",
        verdict: "INFIRMAT DE CRONOLOGIA ARHIVISTICĂ",
        claim: "Campania CIA cu baloane cu manifeste „Operațiunea Focus” a fost planul operativ din 1956 care a declanșat contrarevoluția violentă.",
        origin: "Cărțile Albe ale lui Kádár și propaganda Pactului de la Varșovia care acuza Free Europe Press de orchestrarea zilei de 23 octombrie.",
        reality:
          "Operațiunea Focus s-a desfășurat din octombrie 1954 până la începutul lui 1955 — încheindu-se cu peste 18 luni înainte de revolta din octombrie 1956. Examinarea arhivistică a manifestelor arată că acestea promovau reforme civice și economice legale, graduale, în cadrul instituțiilor ungare existente, nu insurecție armată, iar campania a fost oprită prematur deoarece planificatorii au apreciat că impactul ei era în scădere.",
        evidence: "Wilson Center CWIHP; Johnson (2010); Békés, Byrne & Rainer (2002)"
      },
      {
        id: "m6",
        category: "ops_myth",
        verdictType: "debunked",
        verdict: "INFIRMAT DE ARHIVELE MULTINAȚIONALE",
        claim: "Serviciul britanic MI6, francezul SDECE și vest-germanul BND operau rețele clandestine stay-behind profunde în interiorul Budapestei.",
        origin: "Memorii retrospective de spionaj ale Războiului Rece care confundă depozitele stay-behind de la începutul anilor 1950 și dosarele de emigrație ale lui Gehlen cu operațiuni active în 1956.",
        reality:
          "CSH Vol. I (p. III-25) consemnează tranșant că acoperirea serviciilor aliate de legătură a fost „neglijabilă” deoarece agențiile partenere împărtășeau lipsa totală de planificare pre-criză a CIA. Serviciul britanic MI6 și cel francez SDECE au fost paralizate de Criza Suezului desfășurată simultan (29 oct. – 7 nov.), în timp ce BND-ul vest-german (transformat oficial din Organizația Gehlen abia în aprilie 1956) a strâns informații din exterior, din interogări la frontieră și de la refugiații de după 4 noiembrie. Singura lovitură reală a spionajului britanic — inspectarea unui tanc sovietic T-54 capturat de către lt. col. Cowley — le-a picat în poală chiar la poarta Legației din Budapesta.",
        evidence: "CSH Vol. I, p. III-25 [100]; Aldrich (2001); Fry (1978); Comisia Istorică BND"
      },
      {
        id: "m7",
        category: "ops_myth",
        verdictType: "nuanced",
        verdict: "AMBELE EXTREME INFIRMATE",
        claim: "Fie Washingtonul nu a avut niciun avertisment privind invazia sovietică din 4 noiembrie — fie a știut în secret și a coordonat o „trădare” cu Moscova.",
        origin: "Polemici polarizate ale Războiului Rece provenite atât de la adepții teoriilor conspirației, cât și de la apologeți care scuzau eșecul informativ.",
        reality:
          "Avertismente brute au existat: șefii de gară maghiari MÁV din Záhony și Nyíregyháza, acționând spontan, au transmis prin teletip efectivele exacte ale trupelor sovietice începând cu ora 01:23 la 29 octombrie, informații ajunse la CIA prin curieri din Győr pe 30–31 octombrie. Totuși, CIA nu avea o imagine compozită la scară națională și a cedat la ceea ce propriul său istoric din 1958 a numit „culmea orbirii dorite” — presupunând că coloanele sovietice doar acopereau o evacuare în timp ce Viena dezbătea viitoare guverne de coaliție. Între timp, Eisenhower a semnalat separat neintervenția pe canale diplomatice pentru a preveni escaladarea nucleară, nu printr-o înțelegere secretă.",
        evidence: "CSH Vol. I (MORI 1203072), pp. III-23, III-30–31 [98, 105–106]; Kramer; Borhi (2004)"
      },
      {
        id: "m8",
        category: "soviet_myth",
        verdictType: "debunked",
        verdict: "INFIRMAT DE ARHIVELE SOVIETICE",
        claim: "KGB-ul sovietic și informațiile militare au intervenit pur defensiv pentru a opri o preluare clandestină iminentă de către NATO.",
        origin: "Comunicatele Prezidiului Kremlinului și telegramele alarmiste ale ambasadorului sovietic Iuri Andropov din Budapesta.",
        reality:
          "Stenogramele declasificate ale Prezidiului PCUS (Notele Malin) și rapoartele de teren ale președintelui KGB Ivan Serov dovedesc că Moscova știa până la sfârșitul lui octombrie că Washingtonul refuza implicarea militară. KGB/GRU sovietic a fost singurul aparat străin de informații care a operat la scară de masă în Ungaria — orchestrând personal capcana arestării ministrului Apărării Pál Maléter din 3 noiembrie la Tököl în timpul unor negocieri false de retragere, arestările în masă de după 4 noiembrie și răpirea lui Imre Nagy din 22 noiembrie în fața Ambasadei Iugoslaviei, în pofida garanțiilor scrise de liberă trecere.",
        evidence: "Notele Malin / CWIHP; Kramer; Granville (2004); Andrew & Mitrokhin (1999)"
      }
    ]
  },

  litSection: {
    eyebrow: "[07 // ANALIZĂ INTEGRALĂ A LITERATURII DE SPECIALITATE]",
    meta: "ISTORIOGRAFIA OPERAȚIUNILOR DE INFORMAȚII ÎN UNGARIA (1945–1957)",
    heading: "Șapte decenii de cercetare: de la polemicile Războiului Rece la istoricele clandestine declasificate",
    intro:
      "Cercetarea științifică privind operațiunile străine și interne de informații în Ungaria anului 1956 a evoluat în patru valuri istoriografice distincte, pe măsură ce arhivele închise din Budapesta, Moscova, Washington, Londra și Pullach s-au deschis succesiv.",
    wavesTitle: "Patru valuri istoriografice",
    waves: [
      {
        id: "w1",
        period: "VALUL I · 1957–1988",
        title: "Polemicile Războiului Rece, Cărțile Albe și primele memorii din interior",
        summary:
          "Timp de trei decenii, arhivele închise au lăsat domeniul divizat între propaganda sponsorizată de stat și memorii fragmentare. Regimul lui János Kádár a publicat „Cărți Albe” în mai multe volume care prezentau anul 1956 drept un complot fascist pus la cale de CIA și RFE. În Occident, primii martori din interior, precum James McCargar („Christopher Felix”, 1963), au documentat rețelele clandestine din Budapesta din 1946–47, în timp ce ministrul britanic Sir Leslie Fry (1978) a relatat asediul de pe strada Harmincad. Esențial, cele mai riguroase autoexaminări contemporane — auditul RFE din decembrie 1956 al lui William E. Griffith și Clandestine Services History a CIA din ianuarie 1958 — au rămas încuiate în seifuri clasificate."
      },
      {
        id: "w2",
        period: "VALUL II · 1989–2004",
        title: "Deschiderea arhivelor post-comuniste și sinteza multinațională",
        summary:
          "Prăbușirea Blocului Estic a deschis arhivele din Budapesta, „Notele Malin” ale Prezidiului PCUS de la Moscova și depeșele președintelui KGB Serov. Conduși de Institutul 1956 din Ungaria (Csaba Békés, János M. Rainer), National Security Archive (Malcolm Byrne), Mark Kramer de la Harvard, Johanna Granville și László Borhi, istoricii au reconstituit procesul decizional de la Kremlin și au demonstrat spontaneitatea internă a revoltei. Simultan, istoricii britanici ai spionajului (Richard Aldrich, Christopher Andrew și Vasili Mitrohin) au expus limitele strategiei anglo-americane de „rollback” și au documentat operațiunile rezidențelor KGB în Europa Centrală."
      },
      {
        id: "w3",
        period: "VALUL III · 2005–2015",
        title: "Momentul de cotitură FOIA al CIA din 2005 și revizionismul «Iluziilor eșuate»",
        summary:
          "Un punct de cotitură decisiv a sosit în martie 2005, când cererile FOIA inițiate de Charles Gati au determinat CIA să declasifice istoricele sale Clandestine Services Histories din 1958 și 1972 (MORI DocID 1203072 și 1203073), publicate de National Security Archive ca Electronic Briefing Book nr. 206. Lucrarea de referință a lui Gati, „Failed Illusions” (2006), și studiul arhivistic al lui A. Ross Johnson despre RFE/RL (2010) au demontat miturile persistente de ambele părți: dovedind că CIA avea un singur ofițer vorbitor de maghiară (Géza Katona) la Budapesta, zero ofițeri de caz ungari la Viena și ordine stricte de neintervenție — criticând totodată imprudența retorică a Washingtonului și slaba calitate a informațiilor politice."
      },
      {
        id: "w4",
        period: "VALUL IV · 2016–PREZENT",
        title: "Integrarea arhivelor regionale, tehnice și ale securității de stat",
        summary:
          "Cercetările recente integrează actori de informații din afara superputerilor și colectarea tehnică. Comisiile independente care investighează BND-ul vest-german (Bodo Hechelhammer, Rolf-Dieter Müller) au clarificat tranziția Gehlen–BND din aprilie 1956 și exploatarea refugiaților la frontiera austriacă. Istoricii maghiari care cercetează în Arhivele Istorice ale Serviciilor Securității de Stat (ÁBTL — de ex., Krisztián Ungváry) au cartografiat prăbușirea contrainformațiilor ÁVH și represaliile erei Kádár, în timp ce studii mai noi evidențiază legăturile UDBA iugoslave, rapoartele neutrilor austrieci și ale Crucii Roșii, lovitura tehnică T-54 a lt. col. Cowley și triumful informativ accidental al rețelei de teletip feroviar MÁV din Ungaria."
      }
    ],
    bibTitle: "Bibliografie de bază adnotată (12 surse de referință)",
    bibTabs: {
      all: "Toate sursele (12)",
      primary: "Arhive primare declasificate",
      us_rfe: "Studii SUA, CIA și RFE",
      soviet_hu: "Arhive KGB sovietice și ungare",
      europe: "Marea Britanie, BND și informații regionale"
    },
    bibLabels: {
      contribution: "Contribuție istoriografică esențială",
      viewSource: "Referință / Arhivă"
    },
    works: [
      {
        id: "b1",
        track: "primary",
        year: "1958 / 2005",
        author: "CIA Clandestine Services (Declasificat prin NSAEBB 206)",
        title: "The Hungarian Revolution and Planning for the Future, 23 October – 4 November 1956 (Vol. I of II, MORI DocID 1203072) & Budapest Base History (MORI 1203073)",
        publisher: "Central Intelligence Agency / National Security Archive (GWU), declasificare FOIA martie 2005",
        contribution:
          "Sursă primară fundamentală care documentează lipsa totală a ofițerilor de caz vorbitori de maghiară la Viena pe 23 oct., unicul ofițer rezident Géza Katona la Budapesta, cei ~7 vorbitori de la frontieră, cei 2 agenți contractuali, ordinele stricte de neintervenție din 28 oct. / 1 nov. și lanțul de avertizare al teletipului feroviar MÁV.",
        url: "https://nsarchive2.gwu.edu/NSAEBB/NSAEBB206/CSH_Hungarian_Revolution_Vol1.pdf"
      },
      {
        id: "b2",
        track: "primary",
        year: "2002",
        author: "Csaba Békés, Malcolm Byrne & János M. Rainer (coord.)",
        title: "The 1956 Hungarian Revolution: A History in Documents",
        publisher: "Central European University Press (Budapesta & New York), prefață de Charles Gati",
        contribution:
          "Compendiu documentar multinațional de referință care reunește arhive ungare, sovietice (Notele Malin, telegramele KGB ale lui Serov), iugoslave și americane, demonstrând cum dezinformarea și distragerea superputerilor au modelat criza.",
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
          "Sinteză de pionierat ce valorifică istoricele CIA recent declasificate pentru a expune prăpastia dintre retorica „eliberării” a lui Eisenhower și absența totală a capacității operative clandestine a Americii în Ungaria.",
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
          "Analizează politica diplomatică și clandestină americano-ungară între 1945 și 1956, detaliind de ce Washingtonul a retrogradat Ungaria la prioritate informativă scăzută și a acceptat sfera de influență sovietică în timpul crizei.",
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
          "Disecție arhivistică a gestionării crizei de către sovietici, polonezi și iugoslavi, subliniind raportările alarmiste ale ambasadorului Iuri Andropov, calculele complexe ale lui Tito privind azilul în ambasadă și coerciția KGB.",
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
          "Traducere și analiză autoritativă a deliberărilor Prezidiului PCUS (Notele Malin) și a telegramelor operative militare/KGB sovietice care dovedesc decizia Moscovei de a declanșa Operațiunea Vârtejul.",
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
          "Audit arhivistic exhaustiv al redacției de emisie și al serviciului de monitorizare RFE din München în octombrie–noiembrie 1956, demontând afirmațiile privind promisiuni explicite de trupe americane și documentând încălcările concrete ale politicii editoriale.",
        url: "https://www.rferl.org/"
      },
      {
        id: "b8",
        track: "europe",
        year: "2001",
        author: "Richard J. Aldrich",
        title: "The Hidden Hand: Britain, America and the Cold War Secret Intelligence",
        publisher: "Allen Lane / Penguin (Londra)",
        contribution:
          "Contextualizează doctrina operațiunilor clandestine ale CIA și MI6 în Europa de Est, explicând de ce iluziile de „rollback” de la începutul anilor 1950 s-au prăbușit într-o neintervenție occidentală strictă până în toamna lui 1956.",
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
          "Bazat pe note scoase clandestin din arhivele KGB, urmărește rezidențele sovietice de informații, trauma formativă a lui Andropov la Budapesta în 1956 și tacticile KGB de contracarare a subversiunii în Pactul de la Varșovia.",
        url: "https://digitalarchive.wilsoncenter.org/"
      },
      {
        id: "b10",
        track: "europe",
        year: "1978",
        author: "Sir Leslie Fry",
        title: "As Luck Would Have It: A Memoir",
        publisher: "Phillimore (Londra)",
        contribution:
          "Relatare la prima mână a ministrului britanic la Budapesta (1955–1959) care detaliază observarea din legație sub foc, adăpostirea jurnaliștilor și refugiaților, precum și contextul diplomatic al inspectării tancului T-54.",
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
          "Relatare clasică din interior despre primele operațiuni americane de informații ale Războiului Rece la Budapesta (1946–1947), ilustrând modul în care rețelele postbelice de evadare dispăruseră cu ani înainte de 1956.",
        url: "https://www.cia.gov/readingroom/"
      },
      {
        id: "b12",
        track: "europe",
        year: "2010–2024",
        author: "Bodo Hechelhammer, Rolf-Dieter Müller (Comisia BND) & Krisztián Ungváry (ÁBTL)",
        title: "Studii timpurii din arhivele BND (Tranziția Gehlen 1956) și cercetări ale Arhivelor Istorice ale Serviciilor Securității de Stat din Ungaria (ÁBTL)",
        publisher: "Independent Historical Commission of the BND / ÁBTL (Budapesta)",
        contribution:
          "Scoate la lumină monitorizarea exodului de refugiați din 1956 de către tânărul BND vest-german, alături de dosarele ungare de contrainformații ale securității de stat ce documentează prăbușirea și reconstrucția sprijinită de KGB a poliției secrete din Budapesta.",
        url: "https://www.abtl.hu/"
      }
    ]
  }
};
