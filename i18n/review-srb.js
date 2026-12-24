// Serbian Latin (SRB) Literature Review & Myth-Debunking Audit
window.DOSSIER_REVIEW_LOCALES = window.DOSSIER_REVIEW_LOCALES || {};
window.DOSSIER_REVIEW_LOCALES.srb = {
  navMyths: "Mitovi i literatura",
  footerMyths: "Revizija mitova",
  footerLit: "Pregled literature",

  mythsSection: {
    eyebrow: "[06 // REVIZIJA I RAZOBLIČAVANJE MITOVA]",
    meta: "HLADNORATOVSKA PROPAGANDA VS. DEKLASIFIKOVANI ZAPISI",
    heading: "Osam trajnih mitova o stranim obaveštajnim službama u Mađarskoj (1956) — razobličeno",
    intro:
      "I sovjetsko-kadarovska državna propaganda i zapadni hladnoratovski folklor stvorili su snažne mitove o špijunaži 1956. godine. Unakrsna provera Istorija tajnih službi CIA (CIA Clandestine Services Histories, MORI DocID 1203072 i 1203073) sa beleškama sovjetskog Prezidijuma, revizijama snimaka RFE i evropskim arhivima razobličava svih osam.",
    tabs: {
      all: "Svi mitovi (8)",
      soviet_myth: "Sovjetska / Kadarova propaganda",
      west_myth: "Zapadni / Emigrantski folklor",
      ops_myth: "Operativni i tehnički mitovi"
    },
    labels: {
      claim: "MIT",
      origin: "POREKLO / ŠIRITELJ",
      reality: "DEKLASIFIKOVANA STVARNOST",
      evidence: "KLJUČNI IZVORI"
    },
    items: [
      {
        id: "m1",
        category: "soviet_myth",
        verdictType: "debunked",
        verdict: "RAZOBLIČENO DEKLASIFIKOVANIM ZAPISIMA",
        claim: "CIA i zapadne špijunske mreže osmislile su, finansirale i vodile oktobarski ustanak 1956. godine.",
        origin: "„Bele knjige“ Kadarovog režima (Kontrarevolucionarne snage u oktobarskim događajima u Mađarskoj, 1956–1957) i sovjetska Pravda.",
        reality:
          "Deklasifikovana CIA Clandestine Services History Vol. I (MORI 1203072) dokazuje suprotno: 23. oktobra bečka baza CIA nije imala nijedan odsek za mađarske operacije i imala je nula operativnih oficira koji govore mađarski, dok je jedini oficir u Budimpešti Geza Katona (Géza Katona) pre krize provodio ~95% vremena na rutinskim poslovima diplomatskog pokrića. Centrala je 24–26. oktobra poslala tri neodgovorena telegrama jer Beč nije imao nikakve podatke mimo novina. I Vašington i Moskvu zatekao je autentični domaći ustanak studenata i radnika.",
        evidence: "CSH Vol. I (MORI 1203072), str. III-1, III-15, III-20; Gati (2006); Békés, Byrne & Rainer (2002)"
      },
      {
        id: "m2",
        category: "soviet_myth",
        verdictType: "debunked",
        verdict: "RAZOBLIČENO DEKLASIFIKOVANIM ZAPISIMA",
        claim: "Obučene emigrantske gerilske formacije CIA iz operacija „Red Sox / Red Cap“ ubacile su se u Mađarsku da vode tajni rat.",
        origin: "Podnesci mađarske državne bezbednosti (ÁVH / Ministarstvo unutrašnjih poslova) za montirane procese posle 1956. i kasnija hladnoratovska zaverenička literatura.",
        reality:
          "Iako su programi OPC/CIA sa početka 1950-ih („Red Sox“ / „Red Cap“) regrutovali i obučavali istočnoevropske izbeglice u Bavarskoj za hipotetičke ratne okolnosti, deklasifikovane istorije potvrđuju da te jedinice nikada nisu upućene u Mađarsku 1956. godine. Između 26. oktobra i 4. novembra u Mađarsku su prešla tačno dva ugovorna agenta CIA — jedan sa delimičnim znanjem mađarskog na nebrifovani obilazak, i drugi da poseti majku i posmatra studentske savete.",
        evidence: "CSH Vol. I (MORI 1203072), str. III-10 [85]; NSAEBB 206; Borhi (2004)"
      },
      {
        id: "m3",
        category: "west_myth",
        verdictType: "nuanced",
        verdict: "PREUVELIČANO / POLITIČKA NAMERA RAZOBLIČENA",
        claim: "Radio Slobodna Evropa (RFE) po naređenju Vašingtona izričito je obećao američku vojnu intervenciju („stižu američki tenkovi“).",
        origin: "Trauma poraženih mađarskih ustanika, pojačana sovjetskim prebacivanjem krivice i žučnim istragama zapadne štampe.",
        reality:
          "Nezavisne revizije traka — od interne analize političkog savetnika RFE Vilijama E. Grifita iz decembra 1956. do arhivske studije A. Rosa Džonsona (2010) — potvrdile su da nijedna politička direktiva ni emisija nisu izričito obećale američke trupe. Međutim, istoričari potvrđuju bolno zrno psihološke istine: nedovoljno nadzirani, vatreni komentari mađarskih emigranata (uključujući oštre napade na Imrea Nađa i taktičke savete za ulične borbe) kršili su smernice i naveli očajne slušaoce da zaključe da sledi skora zapadna pomoć.",
        evidence: "CSH Vol. I, str. III-24 [99]; Griffith Review (1956); Johnson (2010); Borhi (2004)"
      },
      {
        id: "m4",
        category: "west_myth",
        verdictType: "debunked",
        verdict: "RAZOBLIČENO TELEGRAFSKIM ZAPISIMA",
        claim: "Sjedinjene Države tajno su krijumčarile oružje i municiju preko austrijske granice borcima za slobodu.",
        origin: "Pogranične glasine u Đeru, Šopronu i austrijskim izbegličkim logorima — podstaknute stvarnim zahtevima lokalnih revolucionarnih saveta za oružjem.",
        reality:
          "Kada je Beč 27. oktobra telegrafisao centrali tražeći političke smernice za slanje oružja, centrala CIA je 28. i 29. oktobra odgovorila izričitom zabranom američkog oružja i ograničavanjem aktivnosti strogo na prikupljanje informacija. Zapanjujuće, CSH Vol. I (str. III-17) otkriva da 29. oktobra „niko nije tačno utvrdio lokaciju i vrstu američkog ili drugog oružja dostupnog CIA. To je učinjeno tek početkom decembra“ — pun mesec nakon što su sovjetski tenkovi slomili ustanak.",
        evidence: "CSH Vol. I (MORI 1203072), str. III-16–17, III-20 [91–92, 95]"
      },
      {
        id: "m5",
        category: "soviet_myth",
        verdictType: "debunked",
        verdict: "RAZOBLIČENO ARHIVSKOM HRONOLOGIJOM",
        claim: "Balonska kampanja sa lecima CIA „Operacija Focus“ bila je operativni nacrt iz 1956. koji je pokrenuo nasilnu kontrarevoluciju.",
        origin: "Kadarove Bele knjige i propaganda Varšavskog pakta koje su optuživale Free Europe Press za organizovanje 23. oktobra.",
        reality:
          "Operacija Focus trajala je od oktobra 1954. do početka 1955. — okončana je više od 18 meseci pre oktobarskog ustanka 1956. godine. Arhivska analiza letaka pokazuje da su oni pozivali na zakonite, postepene građanske i ekonomske reforme unutar postojećih mađarskih institucija, a ne na oružani ustanak, te je kampanja prevremeno obustavljena jer su planeri procenili da njen učinak opada.",
        evidence: "Wilson Center CWIHP; Johnson (2010); Békés, Byrne & Rainer (2002)"
      },
      {
        id: "m6",
        category: "ops_myth",
        verdictType: "debunked",
        verdict: "RAZOBLIČENO MEĐUNARODNIM ARHIVIMA",
        claim: "Britanski MI6, francuski SDECE i zapadnonemački BND vodili su duboke podzemne „stay-behind“ mreže unutar Budimpešte.",
        origin: "Retrospektivni hladnoratovski špijunski memoari koji mešaju „stay-behind“ skladišta sa početka 1950-ih i Gelenove emigrantske dosijee sa aktivnim operacijama iz 1956.",
        reality:
          "CSH Vol. I (str. III-25) otvoreno beleži da je pokrivenost savezničkih veza bila „zanemarljiva“ jer su partnerske službe delile potpuni nedostatak predkriznog planiranja CIA. Britanski MI6 i francuski SDECE bili su paralisani istovremenom Sueckom krizom (29. okt – 7. nov), dok je zapadnonemački BND (tek transformisan iz Organizacije Gelen u aprilu 1956) prikupljao podatke spolja, preko graničnih saslušanja i izbeglica posle 4. novembra. Jedini stvarni britanski obaveštajni podvig — pregled zarobljenog sovjetskog tenka T-54 od strane potpukovnika Kaulija — pao im je u krilo na kapiji budimpeštanskog poslanstva.",
        evidence: "CSH Vol. I, str. III-25 [100]; Aldrich (2001); Fry (1978); Istorijska komisija BND"
      },
      {
        id: "m7",
        category: "ops_myth",
        verdictType: "nuanced",
        verdict: "OBE KRAJNOSTI RAZOBLIČENE",
        claim: "Ili Vašington nije imao nikakvo upozorenje na sovjetsku invaziju 4. novembra — ili je tajno znao i sa Moskvom koordinisao „izdaju“.",
        origin: "Polarizovane hladnoratovske polemike kako teoretičara zavere tako i apologeta koji pravdaju obaveštajni neuspeh.",
        reality:
          "Sirovo upozorenje je postojalo: spontani šefovi mađarskih železničkih stanica MÁV u Zahonju i Njiređhazi slali su teleprinterom tačne brojeve sovjetskih trupa počev od 01:23 dana 29. oktobra, što je 30–31. oktobra stiglo do CIA preko kurira iz Đera. Ipak, CIA nije imala objedinjenu sliku za celu zemlju i podlegla je onome što je njen sopstveni istoričar iz 1958. nazvao „krajnošću željenog slepila“ — pretpostavljajući da sovjetske kolone samo štite evakuaciju dok je Beč raspravljao o budućim koalicionim vladama. U međuvremenu, Ajzenhauer je odvojeno diplomatskim kanalima signalizirao neintervenciju radi sprečavanja nuklearne eskalacije, a ne putem tajnog dosluha.",
        evidence: "CSH Vol. I (MORI 1203072), str. III-23, III-30–31 [98, 105–106]; Kramer; Borhi (2004)"
      },
      {
        id: "m8",
        category: "soviet_myth",
        verdictType: "debunked",
        verdict: "RAZOBLIČENO SOVJETSKIM ARHIVIMA",
        claim: "Sovjetski KGB i vojna obaveštajna služba intervenisali su čisto odbrambeno kako bi zaustavili neposredno tajno preuzimanje od strane NATO-a.",
        origin: "Saopštenja kremaljskog Prezidijuma i alarmantni telegrami sovjetskog ambasadora Jurija Andropova iz Budimpešte.",
        reality:
          "Deklasifikovani zapisnici Prezidijuma CK KPSS (Malinove beleške) i terenski izveštaji predsednika KGB Ivana Serova dokazuju da je Moskva već krajem oktobra znala da Vašington odbija vojno mešanje. Sovjetski KGB/GRU bio je jedini strani obaveštajni aparat koji je masovno delovao unutar Mađarske — lično je organizovao zamku za hapšenje ministra odbrane Pala Maletera u Tekelju 3. novembra tokom lažnih pregovora o povlačenju, masovna hapšenja posle 4. novembra i otmicu Imrea Nađa 22. novembra ispred jugoslovenske ambasade uprkos pisanim garancijama bezbednog prolaza.",
        evidence: "Malinove beleške / CWIHP; Kramer; Granville (2004); Andrew & Mitrokhin (1999)"
      }
    ]
  },

  litSection: {
    eyebrow: "[07 // CELOVIT PREGLED LITERATURE]",
    meta: "ISTORIOGRAFIJA OBAVEŠTAJNIH OPERACIJA U MAĐARSKOJ (1945–1957)",
    heading: "Sedam decenija naučnog rada: od hladnoratovskih polemika do deklasifikovanih tajnih istorija",
    intro:
      "Naučna literatura o stranim i domaćim obaveštajnim operacijama u Mađarskoj 1956. razvijala se kroz četiri jasno odvojena istoriografska talasa kako su se zatvoreni arhivi u Budimpešti, Moskvi, Vašingtonu, Londonu i Pulahu postepeno otvarali.",
    wavesTitle: "Četiri istoriografska talasa",
    waves: [
      {
        id: "w1",
        period: "TALAS I · 1957–1988",
        title: "Hladnoratovske polemike, Bele knjige i rani memoari insajdera",
        summary:
          "Tri decenije zatvoreni arhivi delili su ovo polje na državno sponzorisanu propagandu i fragmentarne memoare. Režim Janoša Kadara objavio je višetomne „Bele knjige“ koje su 1956. prikazivale kao fašističku zaveru u režiji CIA i RFE. Na Zapadu su rani učesnici poput Džejmsa Makkargara („Christopher Felix“, 1963) dokumentovali tajne mreže u Budimpešti 1946–1947, dok je britanski poslanik ser Lesli Fraj (1978) opisao opsadu iz ulice Harmincad utca. Presudno je to što su najrigoroznije savremene samoprocene — revizija RFE Vilijama E. Grifita iz decembra 1956. i Istorija tajnih službi CIA iz januara 1958. — ostale zaključane u tajnim sefovima."
      },
      {
        id: "w2",
        period: "TALAS II · 1989–2004",
        title: "Postkomunističko otvaranje arhiva i multinacionalna sinteza",
        summary:
          "Slom Istočnog bloka otvorio je budimpeštanske arhive, moskovske „Malinove beleške“ Prezidijuma CK KPSS i izveštaje predsednika KGB Serova. Predvođeni mađarskim Institutom za 1956. (Čaba Bekeš, Janoš M. Rajner), Nacionalnim bezbednosnim arhivom (Malkolm Bern), harvardskim istoričarem Markom Kramerom, Džoanom Granvil i Laslom Borhijem, istraživači su rekonstruisali donošenje odluka u Kremlju i dokazali domaću spontanost ustanka. Istovremeno su britanski istoričari obaveštajnih službi (Ričard Oldrič, Kristofer Endru i Vasilij Mitrohin) razotkrili ograničenja anglo-američke strategije „potiskivanja“ (rollback) i dokumentovali delovanje rezidentura KGB širom srednje Evrope."
      },
      {
        id: "w3",
        period: "TALAS III · 2005–2015",
        title: "Prekretnica CIA FOIA iz 2005. i revizionizam „Failed Illusions“",
        summary:
          "Odlučujuća prekretnica nastupila je u martu 2005, kada su zahtevi po zakonu FOIA koje je predvodio Čarls Gati primorali CIA da deklasifikuje svoje Istorije tajnih službi iz 1958. i 1972. (MORI DocID 1203072 i 1203073), koje je National Security Archive objavio kao Electronic Briefing Book br. 206. Gatijeva prelomna knjiga „Failed Illusions“ (2006) i arhivska studija A. Rosa Džonsona o RFE/RL (2010) srušile su dugotrajne mitove na obe strane: dokazale su da je CIA u Budimpešti imala samo jednog oficira sa znanjem mađarskog (Gezu Katonu), nula mađarskih operativnih oficira u Beču i stroga naređenja o neintervenciji — uz kritiku retoričke nepromišljenosti Vašingtona i slabih političkih obaveštajnih podataka."
      },
      {
        id: "w4",
        period: "TALAS IV · 2016–DANAS",
        title: "Regionalna, tehnička i bezbednosno-arhivska integracija",
        summary:
          "Savremena istoriografija integriše obaveštajne aktere van supersila i tehničko prikupljanje podataka. Nezavisne komisije koje istražuju zapadnonemački BND (Bodo Hehelhamer, Rolf-Diter Miler) rasvetlile su prelazak Gelenove organizacije u BND aprila 1956. i ispitivanje izbeglica na austrijskoj granici. Mađarski istoričari u Istorijskom arhivu službi državne bezbednosti (ÁBTL — npr. Kristijan Ungvari) mapirali su raspad kontraobaveštajne službe ÁVH i kadarovske represalije, dok novije studije ističu vezu jugoslovenske UDBA, izveštavanje neutralne Austrije i Crvenog krsta, tehnički podvig potpukovnika Kaulija sa tenkom T-54 i nenamerni obaveštajni trijumf mađarske železničke teleprinterske mreže MÁV."
      }
    ],
    bibTitle: "Anotirana osnovna bibliografija (12 ključnih izvora)",
    bibTabs: {
      all: "Svi izvori (12)",
      primary: "Deklasifikovani primarni arhivi",
      us_rfe: "Studije o SAD, CIA i RFE",
      soviet_hu: "Sovjetski KGB i mađarski arhivi",
      europe: "UK, BND i regionalne službe"
    },
    bibLabels: {
      contribution: "Ključni istoriografski doprinos",
      viewSource: "Referenca / Arhiv"
    },
    works: [
      {
        id: "b1",
        track: "primary",
        year: "1958 / 2005",
        author: "CIA Clandestine Services (deklasifikovano putem NSAEBB 206)",
        title: "The Hungarian Revolution and Planning for the Future, 23 October – 4 November 1956 (Vol. I of II, MORI DocID 1203072) & Budapest Base History (MORI 1203073)",
        publisher: "Central Intelligence Agency / National Security Archive (GWU), FOIA objava mart 2005.",
        contribution:
          "Temeljni primarni izvor koji dokumentuje nula operativnih oficira sa znanjem mađarskog u Beču 23. oktobra, jedinog rezidentnog oficira Gezu Katonu u Budimpešti, ~7 graničnih govornika, 2 ugovorna agenta, stroge naredbe o neintervenciji od 28. oktobra i 1. novembra i železnički teleprinterski lanac upozorenja MÁV.",
        url: "https://nsarchive2.gwu.edu/NSAEBB/NSAEBB206/CSH_Hungarian_Revolution_Vol1.pdf"
      },
      {
        id: "b2",
        track: "primary",
        year: "2002",
        author: "Csaba Békés, Malcolm Byrne & János M. Rainer (eds.)",
        title: "The 1956 Hungarian Revolution: A History in Documents",
        publisher: "Central European University Press (Budimpešta i Njujork), predgovor Charles Gati",
        contribution:
          "Vodeća multinacionalna zbirka dokumenata koja objedinjuje mađarske, sovjetske (Malinove beleške, KGB telegrame Serova), jugoslovenske i američke obaveštajne zapise, pokazujući kako su dezinformacije i rasejanost supersila oblikovale krizu.",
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
          "Pionirska sinteza zasnovana na tek deklasifikovanim istorijama CIA koja razotkriva jaz između Ajzenhauerove retorike „oslobođenja“ i potpunog odsustva tajnih operativnih kapaciteta Amerike u Mađarskoj.",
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
          "Ispituje američko-mađarsku diplomatsku i tajnu politiku tokom 1945–1956, detaljno objašnjavajući zašto je Vašington spustio Mađarsku na nizak obaveštajni prioritet i tokom krize prihvatio sovjetsku sferu uticaja.",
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
          "Arhivska analiza sovjetskog, poljskog i jugoslovenskog upravljanja krizom, sa naglaskom na alarmantne izveštaje ambasadora Jurija Andropova, složenu Titovu računicu oko azila u ambasadi i prinudne mere KGB.",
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
          "Merodavan prevod i analiza zasedanja Prezidijuma CK KPSS (Malinove beleške) i sovjetskih vojnih i KGB operativnih telegrama koji dokazuju odluku Moskve da pokrene operaciju Vihor.",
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
          "Iscrpna arhivska revizija minhenskog emitovanja i službe za praćenje RFE tokom oktobra i novembra 1956, koja pobija tvrdnje o izričitim obećanjima američkih trupa dok dokumentuje konkretna kršenja uređivačke politike.",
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
          "Kontekstualizuje doktrinu tajnih operacija CIA i MI6 u Istočnoj Evropi, objašnjavajući zašto su se iluzije „potiskivanja“ (rollback) sa početka 1950-ih do jeseni 1956. urušile u strogu zapadnu neintervenciju.",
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
          "Oslanja se na prokrijumčarene arhivske beleške KGB kako bi pratila sovjetske obaveštajne rezidenture, formativnu budimpeštansku traumu Jurija Andropova iz 1956. i protivsubverzivne taktike KGB širom Varšavskog pakta.",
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
          "Svedočenje iz prve ruke britanskog poslanika u Budimpešti (1955–1959) sa detaljima o osmatranju iz poslanstva pod vatrom, pružanju utočišta novinarima i izbeglicama i diplomatskim okolnostima pregleda tenka T-54.",
        url: "https://www.nationalarchives.gov.uk/"
      },
      {
        id: "b11",
        track: "us_rfe",
        year: "1963",
        author: "Christopher Felix [James McCargar]",
        title: "A Short Course in the Secret War",
        publisher: "E.P. Dutton (Njujork)",
        contribution:
          "Klasična insajderska ispovest o ranim hladnoratovskim obaveštajnim operacijama SAD u Budimpešti (1946–1947), koja pokazuje kako su rane posleratne rute za bekstvo nestale godinama pre 1956.",
        url: "https://www.cia.gov/readingroom/"
      },
      {
        id: "b12",
        track: "europe",
        year: "2010–2024",
        author: "Bodo Hechelhammer, Rolf-Dieter Müller (Komisija BND) & Krisztián Ungváry (ÁBTL)",
        title: "Rane arhivske studije BND (tranzicija Organizacije Gelen 1956) i istraživanja Istorijskog arhiva mađarskih službi državne bezbednosti (ÁBTL)",
        publisher: "Nezavisna istorijska komisija BND / ÁBTL (Budimpešta)",
        contribution:
          "Rasvetljava praćenje izbegličkog egzodusa 1956. od strane novoosnovanog zapadnonemačkog BND uporedo sa kontraobaveštajnim spisima mađarske državne bezbednosti koji dokumentuju raspad i uz podršku KGB sprovedenu obnovu budimpeštanske tajne policije.",
        url: "https://www.abtl.hu/"
      }
    ]
  }
};
