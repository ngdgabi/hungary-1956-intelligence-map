// Magyar (HU) szakirodalmi áttekintés és mítoszcáfoló vizsgálat
window.DOSSIER_REVIEW_LOCALES = window.DOSSIER_REVIEW_LOCALES || {};
window.DOSSIER_REVIEW_LOCALES.hu = {
  navMyths: "Mítoszok és szakirodalom",
  footerMyths: "Mítoszvizsgálat",
  footerLit: "Szakirodalmi áttekintés",

  mythsSection: {
    eyebrow: "[06 // MÍTOSZCÁFOLÓ VIZSGÁLAT]",
    meta: "HIDEGHÁBORÚS PROPAGANDA VS. FELOLDOTT LEVÉLTÁRI TÉNYEK",
    heading: "Nyolc makacs mítosz a magyarországi külföldi hírszerzésről (1956) — megcáfolva",
    intro:
      "Mind a szovjet/kádári állami propaganda, mind a nyugati hidegháborús folklór erős mítoszokat épített az 1956-os kémkedés köré. A CIA Clandestine Services Histories (MORI DocID 1203072 és 1203073) összevetése a szovjet elnökségi feljegyzésekkel, az RFE hangszalag-vizsgálataival és az európai levéltárakkal mind a nyolcat megdönti.",
    tabs: {
      all: "Minden mítosz (8)",
      soviet_myth: "Szovjet / kádári propaganda",
      west_myth: "Nyugati / emigráns folklór",
      ops_myth: "Műveleti és technikai mítoszok"
    },
    labels: {
      claim: "A MÍTOSZ",
      origin: "EREDET / TERJESZTŐ",
      reality: "FELOLDOTT VALÓSÁG",
      evidence: "FŐBB FORRÁSOK"
    },
    items: [
      {
        id: "m1",
        category: "soviet_myth",
        verdictType: "debunked",
        verdict: "FELOLDOTT IRATOK ÁLTAL CÁFOLVA",
        claim: "A CIA és a nyugati kémhálózatok szervezték meg, finanszírozták és irányították az 1956. októberi felkelést.",
        origin: "A Kádár-rendszer „Fehér Könyvei” (Ellenforradalmi erők a magyar októberi eseményekben, 1956–57) és a szovjet Pravda.",
        reality:
          "A feloldott CIA Clandestine Services History Vol. I (MORI 1203072) pontosan az ellenkezőjét bizonyítja: október 23-án a CIA bécsi bázisának nem volt magyar műveleti részlege és nulla magyarul beszélő tartótisztje volt, míg az egyetlen budapesti tiszt, Katona Géza a válság előtt ideje ~95%-át rutinszerű diplomáciai fedőfeladatokra fordította. A központ okt. 24–26. között három megválaszolatlan táviratot küldött, mert Bécsnek az újságokon túl semmilyen hírszerzési adata nem volt. Washingtont és Moszkvát egyaránt váratlanul érte a spontán belföldi diák- és munkásfelkelés.",
        evidence: "CSH Vol. I (MORI 1203072), III-1., III-15., III-20. o.; Gati (2006); Békés, Byrne & Rainer (2002)"
      },
      {
        id: "m2",
        category: "soviet_myth",
        verdictType: "debunked",
        verdict: "FELOLDOTT IRATOK ÁLTAL CÁFOLVA",
        claim: "Kiképzett CIA „Red Sox / Red Cap hadművelet” emigráns gerillaseregek szivárogtak be Magyarországra titkos hadviselésre.",
        origin: "Magyar állambiztonsági (ÁVH / Belügyminisztérium) 1956 utáni koncepciós periratok és későbbi hidegháborús összeesküvés-irodalom.",
        reality:
          "Bár az 1950-es évek eleji OPC/CIA-programok („Red Sox” / „Red Cap”) valóban toboroztak és képeztek ki kelet-európai menekülteket Bajorországban feltételezett háborús eshetőségekre, a feloldott történeti iratok igazolják, hogy ezeket az egységeket 1956-ban soha nem vetették be Magyarországon. Október 26. és november 4. között pontosan két CIA szerződéses ügynök lépett be Magyarországra — az egyik részleges magyar nyelvtudással, eligazítás nélküli körútra, a másik pedig édesanyja meglátogatására és az egyetemi diáktanácsok megfigyelésére.",
        evidence: "CSH Vol. I (MORI 1203072), III-10. o. [85]; NSAEBB 206; Borhi (2004)"
      },
      {
        id: "m3",
        category: "west_myth",
        verdictType: "nuanced",
        verdict: "ELTÚLZOTT / POLITIKAI SZINTEN CÁFOLVA",
        claim: "A Szabad Európa Rádió (RFE) Washington parancsára kifejezetten amerikai katonai beavatkozást ígért („jönnek az amerikai tankok”).",
        origin: "A levert magyar felkelők traumája, amelyet felerősített a szovjet felelősséghárítás és a heves nyugati sajtóvizsgálatok.",
        reality:
          "Független hangszalag-vizsgálatok — az RFE politikai tanácsadója, William E. Griffith 1956. decemberi belső jelentésétől A. Ross Johnson levéltári kutatásáig (2010) — megerősítették, hogy sem politikai irányelv, sem adás nem ígért kifejezetten amerikai csapatokat. A történészek ugyanakkor fájdalmas pszichológiai igazságmagot azonosítottak: a nem megfelelően felügyelt, harcias magyar emigráns kommentárok (köztük Nagy Imre éles támadása és utcai harci taktikai tanácsok) megsértették az irányelveket, és a kétségbeesett hallgatókat küszöbönálló nyugati felmentésre engedték következtetni.",
        evidence: "CSH Vol. I, III-24. o. [99]; Griffith-vizsgálat (1956); Johnson (2010); Borhi (2004)"
      },
      {
        id: "m4",
        category: "west_myth",
        verdictType: "debunked",
        verdict: "TÁVIRATFORGALOM ÁLTAL CÁFOLVA",
        claim: "Az Egyesült Államok titokban fegyvereket és lőszert csempészett át az osztrák határon a szabadságharcosoknak.",
        origin: "Határ menti szóbeszédek Győrben, Sopronban és az osztrák menekülttáborokban — amelyeket a helyi forradalmi tanácsok valódi fegyverkérései tápláltak.",
        reality:
          "Amikor Bécs október 27-én táviratban kért politikai iránymutatást fegyverszállítás ügyében, a CIA központja október 28-án és 29-én kifejezetten megtiltotta amerikai fegyverek küldését, és a tevékenységet szigorúan információgyűjtésre korlátozta. A CSH Vol. I (III-17. o.) megdöbbentő részletet tár fel: október 29-én „még senki sem tisztázta pontosan a CIA számára elérhető amerikai vagy egyéb fegyverek pontos helyét és jellegét. Erre végül december elején került sor” — egy teljes hónappal azután, hogy a szovjet páncélosok leverték a felkelést.",
        evidence: "CSH Vol. I (MORI 1203072), III-16–17., III-20. o. [91–92, 95]"
      },
      {
        id: "m5",
        category: "soviet_myth",
        verdictType: "debunked",
        verdict: "LEVÉLTÁRI IDŐREND ÁLTAL CÁFOLVA",
        claim: "A CIA „Focus hadművelet” léggömbös röplapkampánya volt az erőszakos ellenforradalmat kirobbantó 1956-os műveleti forgatókönyv.",
        origin: "A Kádár-féle Fehér Könyvek és a Varsói Szerződés propagandája, amely a Free Europe Presst vádolta október 23. megszervezésével.",
        reality:
          "A Focus hadművelet 1954 októberétől 1955 elejéig zajlott — több mint 18 hónappal az 1956. októberi felkelés előtt ért véget. A röplapok levéltári vizsgálata azt mutatja, hogy fegyveres felkelés helyett jogszerű, fokozatos polgári és gazdasági reformokat sürgettek a meglévő magyar intézményeken belül, a kampányt pedig idő előtt leállították, mert a tervezők csökkenő hatásúnak ítélték.",
        evidence: "Wilson Center CWIHP; Johnson (2010); Békés, Byrne & Rainer (2002)"
      },
      {
        id: "m6",
        category: "ops_myth",
        verdictType: "debunked",
        verdict: "NEMZETKÖZI LEVÉLTÁRAK ÁLTAL CÁFOLVA",
        claim: "A brit MI6, a francia SDECE és a nyugatnémet BND mélyen beépült stay-behind földalatti hálózatokat működtetett Budapesten belül.",
        origin: "Utólagos hidegháborús kém-emlékiratok, amelyek az 1950-es évek eleji stay-behind fegyverrejtekhelyeket és a Gehlen-féle emigráns kartotékokat összemossák az aktív 1956-os műveletekkel.",
        reality:
          "A CSH Vol. I (III-25. o.) kendőzetlenül rögzíti, hogy a szövetséges összekötők lefedettsége „elhanyagolható” volt, mivel a partnerszolgálatoknál ugyanúgy hiányzott az előzetes válságtervezés, mint a CIA-nál. A brit MI6-ot és a francia SDECE-t megbénította az egyidejű szuezi válság (okt. 29. – nov. 7.), míg a nyugatnémet BND (amely 1956 áprilisában alakult át a Gehlen-szervezetből) kívülről, határ menti kikérdezésekből és nov. 4. utáni menekültektől gyűjtött adatokat. Az egyetlen valódi brit hírszerzési bravúr — Cowley alezredes vizsgálata egy zsákmányolt szovjet T–54-es harckocsin — a budapesti követség kapujában hullott az ölükbe.",
        evidence: "CSH Vol. I, III-25. o. [100]; Aldrich (2001); Fry (1978); BND Történész Bizottság"
      },
      {
        id: "m7",
        category: "ops_myth",
        verdictType: "nuanced",
        verdict: "MINDKÉT SZÉLSŐSÉG CÁFOLVA",
        claim: "Washingtonnak vagy egyáltalán nem volt előrejelzése a november 4-i szovjet invázióról — vagy titokban tudott róla és „árulást” egyeztetett Moszkvával.",
        origin: "Polarizált hidegháborús polémiák mind az összeesküvés-elméletek hívei, mind a hírszerzési kudarcot mentegető apologéták részéről.",
        reality:
          "Nyers figyelmeztetés létezett: a spontán cselekvő magyar MÁV állomásfőnökök Záhonynál és Nyíregyházán október 29-én 01:23-tól pontos szovjet csapatlétszámokat távgépíróztak, amelyek győri futárokon át okt. 30–31-én eljutottak a CIA-hoz. A CIA azonban nem rendelkezett átfogó országos képpel, és engedett annak, amit saját 1958-as történésze „a vágyvezérelt vakság csúcsának” nevezett — feltételezve, hogy a szovjet oszlopok csupán kivonulást fedeznek, miközben Bécs jövőbeli koalíciós kabinetekről vitázott. Eisenhower eközben diplomáciai csatornákon külön jelezte a be nem avatkozást a nukleáris eszkaláció megelőzésére, nem pedig titkos összejátszásból.",
        evidence: "CSH Vol. I (MORI 1203072), III-23., III-30–31. o. [98, 105–106]; Kramer; Borhi (2004)"
      },
      {
        id: "m8",
        category: "soviet_myth",
        verdictType: "debunked",
        verdict: "SZOVJET LEVÉLTÁRAK ÁLTAL CÁFOLVA",
        claim: "A szovjet KGB és a katonai hírszerzés pusztán védekezésből avatkozott be egy küszöbönálló titkos NATO-hatalomátvétel megakadályozására.",
        origin: "A Kreml elnökségi közleményei és Jurij Andropov budapesti szovjet nagykövet vészjósló táviratai.",
        reality:
          "A feloldott SZKP Elnökségi jegyzőkönyvek (Malin-jegyzetek) és Ivan Szerov KGB-elnök terepjelentései bizonyítják, hogy Moszkva október végére tudta: Washington elutasítja a katonai beavatkozást. A szovjet KGB/GRU volt az egyetlen külföldi hírszerző apparátus, amely tömeges méretben működött Magyarországon belül — személyesen szervezve meg Maléter Pál honvédelmi miniszter november 3-i tököli letartóztatási csapdáját ál-kivonulási tárgyalások ürügyén, a nov. 4. utáni tömeges letartóztatásokat, valamint Nagy Imre november 22-i elrablását a jugoszláv nagykövetség elől az írásos szabad elvonulási garanciák ellenére.",
        evidence: "Malin-jegyzetek / CWIHP; Kramer; Granville (2004); Andrew & Mitrokhin (1999)"
      }
    ]
  },

  litSection: {
    eyebrow: "[07 // TELJES KÖRŰ SZAKIRODALMI ÁTTEKINTÉS]",
    meta: "A MAGYARORSZÁGI HÍRSZERZÉSI MŰVELETEK TÖRTÉNETÍRÁSA (1945–1957)",
    heading: "Hét évtized kutatásai: a hidegháborús polémiáktól a feloldott titkosszolgálati történetekig",
    intro:
      "Az 1956-os magyarországi külföldi és belföldi hírszerzési műveletek szakirodalma négy jól elkülönülő történetírói hullámban fejlődött, ahogy a budapesti, moszkvai, washingtoni, londoni és pullachi zárt levéltárak fokozatosan megnyíltak.",
    wavesTitle: "Négy történetírói hullám",
    waves: [
      {
        id: "w1",
        period: "I. HULLÁM · 1957–1988",
        title: "Hidegháborús polémiák, Fehér Könyvek és korai belső emlékiratok",
        summary:
          "Három évtizeden át a zárt levéltárak miatt a kutatási terület megoszlott az államilag irányított propaganda és a töredékes emlékiratok között. Kádár János rendszere többkötetes „Fehér Könyveket” adott ki, amelyek CIA/RFE által szervezett fasiszta összeesküvésként ábrázolták 1956-ot. Nyugaton olyan korai bennfentesek, mint James McCargar („Christopher Felix”, 1963), az 1946–47-es budapesti fedett hálózatokat dokumentálták, míg Sir Leslie Fry brit követ (1978) a Harmincad utcai ostromot idézte fel. Döntő tény, hogy a legpontosabb korabeli önvizsgálatok — William E. Griffith 1956. decemberi RFE-jelentése és a CIA 1958. januári Clandestine Services History kötete — titkosított páncélszekrényekben maradtak."
      },
      {
        id: "w2",
        period: "II. HULLÁM · 1989–2004",
        title: "Rendszerváltás utáni levéltárnyitás és nemzetközi szintézis",
        summary:
          "A keleti blokk összeomlása megnyitotta a budapesti levéltárakat, a moszkvai SZKP Elnökség „Malin-jegyzeteit” és Szerov KGB-elnök táviratait. A magyar 1956-os Intézet (Békés Csaba, Rainer M. János), a National Security Archive (Malcolm Byrne), a harvardi Mark Kramer, Johanna Granville és Borhi László vezetésével a történészek rekonstruálták a Kreml döntéshozatalát és bizonyították a felkelés belső spontaneitását. Ezzel párhuzamosan brit hírszerzéstörténészek (Richard Aldrich, Christopher Andrew és Vaszilij Mitrohin) feltárták az angolszász „visszaszorítás” (rollback) stratégiájának korlátait és a KGB közép-európai rezidentúraműveleteit."
      },
      {
        id: "w3",
        period: "III. HULLÁM · 2005–2015",
        title: "A 2005-ös CIA FOIA-fordulópont és a „Vesztett illúziók” revizionizmusa",
        summary:
          "Döntő fordulatot hozott 2005 márciusa, amikor a Charles Gati által kezdeményezett FOIA-igénylések nyomán a CIA feloldotta 1958-as és 1972-es Clandestine Services Histories iratait (MORI DocID 1203072 és 1203073), amelyeket a National Security Archive Electronic Briefing Book No. 206 szám alatt tett közzé. Gati mérföldkőnek számító „Vesztett illúziók” (Failed Illusions, 2006) című műve és A. Ross Johnson levéltári RFE/RL-tanulmánya (2010) mindkét oldal makacs mítoszait lebontotta: igazolva, hogy a CIA-nak csak egyetlen magyarul beszélő tisztje volt Budapesten (Katona Géza), nulla bécsi magyar tartótisztje és szigorú be nem avatkozási parancsa — miközben bírálta Washington retorikai felelőtlenségét és gyenge politikai hírszerzését."
      },
      {
        id: "w4",
        period: "IV. HULLÁM · 2016–NAPJAINKIG",
        title: "Regionális, technikai és állambiztonsági levéltári integráció",
        summary:
          "Az újabb kutatások bevonják a nem szuperhatalmi hírszerzési szereplőket és a technikai felderítést is. A nyugatnémet BND történetét vizsgáló független bizottságok (Bodo Hechelhammer, Rolf-Dieter Müller) feltárták az 1956. áprilisi Gehlen–BND átmenetet és az osztrák határ menti menekült-kikérdezéseket. Az Állambiztonsági Szolgálatok Történeti Levéltárában (ÁBTL) kutató magyar történészek (pl. Ungváry Krisztián) feltérképezték az ÁVH elhárításának összeomlását és a kádári megtorlásokat, míg frissebb tanulmányok kiemelik a jugoszláv UDBA-kapcsolatokat, a semleges osztrák/vöröskeresztes jelentéseket, Cowley alezredes T–54-es technikai bravúrját és a magyar MÁV vasúti távgépíró-hálózat véletlen hírszerzési diadalát."
      }
    ],
    bibTitle: "Kommentált törzsbibliográfia (12 alapmű és forrás)",
    bibTabs: {
      all: "Minden forrás (12)",
      primary: "Feloldott elsődleges levéltárak",
      us_rfe: "USA, CIA és RFE tanulmányok",
      soviet_hu: "Szovjet KGB és magyar levéltárak",
      europe: "Brit, BND és regionális hírszerzés"
    },
    bibLabels: {
      contribution: "Fő történetírói hozzájárulás",
      viewSource: "Hivatkozás / Levéltár"
    },
    works: [
      {
        id: "b1",
        track: "primary",
        year: "1958 / 2005",
        author: "CIA Clandestine Services (feloldva: NSAEBB 206)",
        title: "The Hungarian Revolution and Planning for the Future, 23 October – 4 November 1956 (Vol. I of II, MORI DocID 1203072) & Budapest Base History (MORI 1203073)",
        publisher: "Central Intelligence Agency / National Security Archive (GWU), FOIA feloldás: 2005. március",
        contribution:
          "Alapvető elsődleges forrás, amely dokumentálja a nulla magyarul beszélő bécsi tartótisztet okt. 23-án, az egyetlen budapesti rezidens tisztet (Katona Géza), a ~7 határ menti beszélőt, a 2 szerződéses ügynököt, a szigorú okt. 28-i / nov. 1-jei be nem avatkozási parancsokat és a MÁV vasúti távgépíró riasztási láncát.",
        url: "https://nsarchive2.gwu.edu/NSAEBB/NSAEBB206/CSH_Hungarian_Revolution_Vol1.pdf"
      },
      {
        id: "b2",
        track: "primary",
        year: "2002",
        author: "Csaba Békés, Malcolm Byrne & János M. Rainer (szerk.)",
        title: "The 1956 Hungarian Revolution: A History in Documents",
        publisher: "Central European University Press (Budapest & New York), előszó: Charles Gati",
        contribution:
          "Mértékadó nemzetközi dokumentumgyűjtemény, amely magyar, szovjet (Malin-jegyzetek, Szerov KGB-táviratai), jugoszláv és amerikai hírszerzési iratokat állít párhuzamba, bemutatva, miként alakította a félretájékoztatás és a szuperhatalmi figyelemmegoszlás a válságot.",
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
          "Úttörő szintézis, amely az újonnan feloldott CIA-történetek felhasználásával tárja fel az Eisenhower-féle „felszabadítási” retorika és Amerika magyarországi fedett műveleti kapacitásának teljes hiánya közötti szakadékot.",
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
          "Az 1945–1956 közötti amerikai–magyar diplomáciai és titkos politikát vizsgálja, részletezve, miért sorolta vissza Washington Magyarországot alacsony hírszerzési prioritásra és miért fogadta el a szovjet érdekszférát a válság során.",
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
          "A szovjet, lengyel és jugoszláv válságkezelés levéltári elemzése, kiemelve Jurij Andropov nagykövet vészjósló jelentéseit, Tito összetett nagykövetségi menedék-számításait és a KGB kényszerítő lépéseit.",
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
          "Az SZKP Elnökség üléseinek (Malin-jegyzetek) és a szovjet katonai/KGB műveleti táviratoknak hiteles fordítása és elemzése, amely bizonyítja Moszkva döntését a Forgószél hadművelet megindításáról.",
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
          "Az RFE müncheni adásainak és figyelőosztályának kimerítő levéltári vizsgálata 1956 október–novemberében, amely megcáfolja a kifejezett amerikai csapatígéretekről szóló állításokat, ugyanakkor dokumentálja a konkrét szerkesztési irányelvsértéseket.",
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
          "A kelet-európai CIA- és MI6-fedett műveleti doktrínát helyezi összefüggésbe, megmagyarázva, miért omlottak össze az 1950-es évek eleji rollback-illúziók 1956 őszére szigorú nyugati be nem avatkozásba.",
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
          "Kicsempészett KGB-levéltári jegyzetek alapján követi nyomon a szovjet hírszerző rezidentúrákat, Andropov 1956-os budapesti formatív traumáját és a KGB felforgatás-elhárító taktikáit a Varsói Szerződés országaiban.",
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
          "A budapesti brit követ (1955–1959) első kézből származó visszaemlékezése a tűz alatti követségi megfigyelésről, újságírók és menekültek befogadásáról, valamint a T–54-es vizsgálatának diplomáciai hátteréről.",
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
          "Klasszikus bennfentes beszámoló a korai hidegháborús budapesti amerikai hírszerzési műveletekről (1946–1947), bemutatva, hogyan tűntek el a háború utáni menekítési vonalak évekkel 1956 előtt.",
        url: "https://www.cia.gov/readingroom/"
      },
      {
        id: "b12",
        track: "europe",
        year: "2010–2024",
        author: "Bodo Hechelhammer, Rolf-Dieter Müller (BND Bizottság) & Ungváry Krisztián (ÁBTL)",
        title: "Korai BND-levéltári kutatások (Gehlen-átmenet 1956) és az Állambiztonsági Szolgálatok Történeti Levéltára (ÁBTL) kutatásai",
        publisher: "Independent Historical Commission of the BND / ÁBTL (Budapest)",
        contribution:
          "Megvilágítja a formálódó nyugatnémet BND 1956-os menekültáradat-figyelését, párhuzamosan azokkal a magyar állambiztonsági elhárítási iratokkal, amelyek a budapesti titkosrendőrség összeomlását és KGB-támogatású újjászervezését dokumentálják.",
        url: "https://www.abtl.hu/"
      }
    ]
  }
};
