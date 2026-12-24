// Magyar (HU) szakirodalmi áttekintés, sajtóelemzés, forráskritika (Quellenkritik) és mítoszvizsgálat
window.DOSSIER_REVIEW_LOCALES = window.DOSSIER_REVIEW_LOCALES || {};
window.DOSSIER_REVIEW_LOCALES.hu = {
  navMyths: "Mítoszok, sajtó és szakirodalom",
  footerMyths: "Mítoszvizsgálat",
  footerLit: "Sajtó, szakirodalom és forráskritika",

  mythsSection: {
    eyebrow: "[06 // MÍTOSZCÁFOLÓ VIZSGÁLAT]",
    meta: "HIDEGHÁBORÚS PROPAGANDA VS. FELOLDOTT LEVÉLTÁRI TÉNYEK",
    heading: "Nyolc makacs mítosz a magyarországi külföldi hírszerzésről (1956) — megcáfolva",
    intro:
      "Mind a szovjet/kádári állami propaganda, mind a nyugati hidegháborús folklór erős mítoszokat épített az 1956-os kémkedés köré. A CIA Clandestine Services Histories (MORI DocID 1203072 és 1203073) összevetése a szovjet elnökségi feljegyzésekkel, az RFE hangszalag-vizsgálataival, a külföldi sajtótudósításokkal és az európai levéltárakkal mind a nyolcat megdönti.",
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
          "Független hangszalag-vizsgálatok — az RFE politikai tanácsadója, William E. Griffith 1956. decemberi belső jelentésétől Johanna Granville (2005) és A. Ross Johnson (2010) levéltári kutatásaiig — megerősítették, hogy sem politikai irányelv, sem adás nem ígért kifejezetten amerikai csapatokat. A történészek ugyanakkor fájdalmas pszichológiai igazságmagot azonosítottak: a nem megfelelően felügyelt, harcias magyar emigráns kommentárok (köztük Nagy Imre éles támadása és utcai harci taktikai tanácsok) megsértették az irányelveket, és a kétségbeesett hallgatókat küszöbönálló nyugati felmentésre engedték következtetni.",
        evidence: "CSH Vol. I, III-24. o. [99]; Granville (2005); Johnson (2010); Borhi (2004)"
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
        evidence: "CSH Vol. I, III-25. o. [100]; Aldrich (2001); Dorril (2000); Fry (1978); BND Bizottság"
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
        evidence: "CSH Vol. I (MORI 1203072), III-23., III-30–31. o. [98, 105–106]; Kramer (1996/98); Borhi (1999, 2004)"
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
        evidence: "Malin-jegyzetek / CWIHP; Kramer (1996/98); Granville (2004); Andrew & Mitrokhin (1999)"
      }
    ]
  },

  pressSection: {
    eyebrow: "[07 // SAJTÓ- ÉS SZEMTANÚ-INFORMÁCIÓS AUDIT]",
    meta: "A SAJTÓ VOLT-E AZ EGYETLEN MEGBÍZHATÓ INFORMÁCIÓFORRÁS? · CIA CSH VOL. I, III-22–26. O.",
    heading: "A sajtó „elvitte a pálmát” Budapesten — mégis csupán egyetlen pillér volt négy nem titkosszolgálati forrás közül",
    verdictBadge: "FORRÁSKRITIKAI ÍTÉLET: #1 BUDAPESTEN, DE NEM AZ EGYETLEN FORRÁS",
    verdictCopy:
      "Saját 1958-as utólagos vizsgálatában a CIA elismerte, hogy a Budapestre özönlő nyugati tudósítók az utcai valóság megismerésében felülmúlták mind a CIA-t, mind az amerikai követséget. A szigorú forráskritika ugyanakkor megmutatja, hogy a sajtó NEM volt az egyetlen megbízható csatorna — ráadásul komoly továbbítási késésekkel, hozzáférési hézagokkal és ideológiai keretezési torzításokkal is terhelt volt. Három további nem titkosszolgálati pillér töltötte ki a döntő vakfoltokat: a magyar MÁV vasúti állomásfőnökök (katonai mozgások), az RFE müncheni rádiófigyelése (vidéki tanácsok) és a semleges/szemtanúi beszámolók (amelyeket ma többek között az Eyewitness.hu archívum őriz digitálisan).",
    ciaQuote:
      "„Az amerikai követség és az újságírók közül érthető módon az utóbbiak viszik el a pálmát, bár jelentéseik sok esetben késve érkeztek meg. Míg a követség személyzete és az újságírók egyaránt dacolva a városi harcokkal próbálták kideríteni, mi történik, az utóbbiak megtehettek egy rendkívül fontos dolgot, amely az előbbiek számára nem volt lehetséges: találkozhattak és interjút készíthettek a forradalomban részt vevő mindenféle emberrel, az utcai szabadságharcosoktól a felkelő vezetőkig és politikusokig.” — CIA CSH Vol. I (MORI 1203072), III-26. o. [101]",
    pillars: [
      {
        rank: "01. PILLÉR · BUDAPESTI UTCÁK",
        title: "Külföldi és magyar tudósítók (AP, UP, NYT, Daily Worker, Paris Match)",
        strength:
          "Páratlan mozgékonyság és közvetlen interjúk harcosokkal, munkástanácsokkal és Nagy Imre körével. Kulcsfigurái voltak Russell Jones (UP, 1957-es Pulitzer-díj — nov. 4. után is maradt), Marton Endre és Nyilas Ilona (AP/UP, anyanyelvi magyar bennfentesek), Peter Fryer (Daily Worker, cenzúrázott tudósításaiból született a Hungarian Tragedy), John MacCormac (NYT), Noel Barber (Daily Mail, Budapesten megsebesült) és a Paris Match fotóriportere, Jean-Pierre Pedrazzini (okt. 30-án a Köztársaság téren halálosan megsebesült).",
        criticism:
          "Súlyosan megkésett telex- és futártovábbítás Bécsbe; a CIA elismerte, hogy a bécsi bázisnak „szinte semmilyen kapcsolata nem volt az újságírókkal” (III-23. o.), és figyelmeztetett, hogy a nyugati sajtójelentések gyakran „hisztérikusabbak” voltak a semleges megfigyelőknél (III-25. o.). A hidegháborús szerkesztők időnként nyugati ideológiai címkéket vetítettek a demokratikus szocialista munkástanácsokra."
      },
      {
        rank: "02. PILLÉR · KATONAI FIGYELMEZTETÉS",
        title: "Magyar MÁV vasúti állomásfőnökök (spontán távgépíró-hálózat)",
        strength:
          "Minden kémszolgálati szervezés nélkül a záhonyi, nyíregyházi, miskolci és győri vasutasok körlevélszerűen távgépírózták tovább a szovjet páncélososzlopok pontos létszámát és haladási irányát országszerte — a legvilágosabb harcászati előrejelzést adva az okt. 29. – nov. 4-i invázióról (CSH Vol. I, III-23., III-30–31. o.).",
        criticism:
          "A nyugati hírszerzéshez csak közvetve (harmad- vagy negyedkézből), az okt. 30–31-én az osztrák határra átkelő győri futárokon át jutott el, és Washingtonban hiányzott a központi elemzői szintézis."
      },
      {
        rank: "03. PILLÉR · VIDÉKI RÁDIÓK",
        title: "RFE müncheni rövidhullámú figyelőszolgálat és semleges segélykonvojok",
        strength:
          "Az RFE müncheni figyelőosztálya valós időben befogta, rögzítette és leiratozta a Szabad Miskolci, Győri és Nyíregyházi Rádió adásait (III-24. o.). Eközben az osztrák, svájci és svéd diplomaták, valamint a Vöröskereszt segélycsapatai mindkét fél által tiszteletben tartott legális mozgásszabadságot élveztek (III-24–25. o.).",
        criticism:
          "Az RFE rádiófigyelése szervezetileg el volt választva a CIA bécsi műveleti részlegeitől (III-24. o.), míg a semleges jelentések kéretlenül és szórványosan érkeztek be a káosz közepette."
      },
      {
        rank: "04. PILLÉR · ORAL HISTORY ÉS MIKROTÖRTÉNET",
        title: "Eyewitness.hu (MTA–SZTE Oral History Archívum) és polgári tanúvallomások",
        strength:
          "Az olyan digitális oral history kezdeményezések, mint az Eyewitness.hu (MTA–SZTE Oral History és Történelemtanítás Kutatócsoport, Szegedi Tudományegyetem és Magyar Tudományos Akadémia), mozgóképes és első kézből származó szemtanúi beszámolókat őriznek 1956-ról, a Rákosi-korszakról és a kádári megtorlásokról — megragadva azt az alulról jövő utcai valóságot, amely a kémtáviratokból teljesen hiányzik.",
        criticism:
          "Az évtizedekkel később rögzített szóbeli tanúvallomások szigorú emlékezetkritikát igényelnek: az utólagos keretezés, az 1989 utáni politikai diskurzus és az egyéni nézőpont korlátai miatt a szemtanú-interjúkat mindig össze kell vetni az egykorú 1956-os sajtótudósításokkal, MÁV-naplókkal és állami levéltárakkal."
      }
    ]
  },

  litSection: {
    eyebrow: "[08 // TELJES KÖRŰ SZAKIRODALMI ÁTTEKINTÉS ÉS FORRÁSKRITIKA]",
    meta: "TÖRTÉNETÍRÁS ÉS QUELLENKRITIK · 25 KÖNYV, LEKTORÁLT TANULMÁNY, SAJTÓ- ÉS ORAL HISTORY FORRÁS",
    heading: "Hét évtized kutatásai: könyvek, tanulmányok, sajtóforrások és kritikai forrásvizsgálat",
    intro:
      "Az 1956-os hírszerzéssel foglalkozó minden könyv, folyóiratcikk, sajtótudósítás, oral history interjú, emlékirat és feloldott irat strukturális korlátokat hordoz — a CIA FOIA-kitakarásaitól és a 2005 előtti levéltári vakfoltoktól a sajtókéséseken és emlékezeti torzításokon át a kádári hamisításokig. Alább a négy hullámra bontott történetírói szintézis olvasható, szigorú forráskritikával (Quellenkritik) kiegészítve 25 alapművön keresztül.",

    wavesTitle: "A rész — Négy történetírói hullám (1957–napjainkig)",
    waves: [
      {
        id: "w1",
        period: "I. HULLÁM · 1956–1988",
        title: "Frontvonali sajtókönyvek, Fehér Könyvek és korai belső emlékiratok",
        summary:
          "Mivel az állami levéltárak három évtizedig zárva maradtak, a korai képet a frontvonali tudósítók (Peter Fryer 1956-os „Hungarian Tragedy” kötete, Russell Jones Pulitzer-díjas jelentései), a Kádár-féle hamisított „Fehér Könyvek” (CIA/RFE fasiszta összeesküvés-vádja) és a nyugati visszaemlékezések (James McCargar / „Christopher Felix” 1963; Sir Leslie Fry brit követ 1978) formálták. Közben a legélesebb belső vizsgálatok — William E. Griffith 1956. decemberi RFE-jelentése és a CIA 1958. januári Clandestine Services History kötete — titkosított páncélszekrényekben maradtak."
      },
      {
        id: "w2",
        period: "II. HULLÁM · 1989–2004",
        title: "Rendszerváltás utáni levéltárnyitás és nemzetközi szintézis",
        summary:
          "A keleti blokk összeomlása megnyitotta a budapesti levéltárakat, a moszkvai SZKP Elnökség „Malin-jegyzeteit” és Szerov KGB-elnök terepjelentéseit. A magyar 1956-os Intézet (Békés Csaba, Rainer M. János), a National Security Archive (Malcolm Byrne), a harvardi Mark Kramer, Johanna Granville és Borhi László vezetésével a történészek rekonstruálták a Kreml döntéshozatalát és bizonyították a felkelés belső spontaneitását. Ezzel párhuzamosan brit és amerikai hírszerzéstörténészek (Richard Aldrich, Stephen Dorril, Peter Grose, Gregory Mitrovich, Christopher Andrew és Vaszilij Mitrohin) feltárták a nyugati „rollback”-retorika és a fedett valóság közötti szakadékot — ekkor még a CIA 1958-as belső története nélkül."
      },
      {
        id: "w3",
        period: "III. HULLÁM · 2005–2015",
        title: "A 2005-ös CIA FOIA-fordulópont és a „Vesztett illúziók” revizionizmusa",
        summary:
          "Döntő történetírói töréspontot hozott 2005 márciusa, amikor a Charles Gati vezette FOIA-igénylések nyomán a CIA nyilvánosságra hozta 1958-as és 1972-es Clandestine Services Histories iratait (MORI DocID 1203072 és 1203073) az NSAEBB No. 206 kiadványban. Gati „Failed Illusions” (2006) című monográfiája, Johanna Granville „Diplomatic History”-beli RFE-vizsgálata (2005), Victor Sebestyen szintézise (2006) és A. Ross Johnson alapvető RFE/RL-története (2010) mindkét oldal mítoszait nyugdíjazta: bizonyítva, hogy a CIA-nak egyetlen magyarul beszélő tisztje volt Budapesten (Katona Géza), nulla bécsi magyar tartótisztje és szigorú be nem avatkozási parancsa."
      },
      {
        id: "w4",
        period: "IV. HULLÁM · 2016–NAPJAINKIG",
        title: "Regionális, állambiztonsági és digitális oral history integráció",
        summary:
          "A kortárs kutatások egybekapcsolják a nem szuperhatalmi európai hírszerzési levéltárakat, az állambiztonsági mikrotörténetet és a digitális szemtanú-megőrzést. A BND Független Történész Bizottsága (Bodo Hechelhammer, Rolf-Dieter Müller) feltárta az 1956. áprilisi Gehlen–BND átmenetet; Erwin A. Schmidl elemezte az osztrák semlegességet és határhírszerzést; az ÁBTL magyar kutatói (Tabajdi Gábor, Ungváry Krisztián, Baráth Magdolna, Müller Rolf) feltérképezték az ÁVH összeomlását és az ukrán/szovjet KGB határiratait; a digitális oral history portálok, mint az Eyewitness.hu (MTA–SZTE), pedig strukturált történeti oktatásba emelték a polgári szemtanúk vallomásait."
      }
    ],

    critTitle: "B rész — A forráskritika (Quellenkritik) négy pillére",
    critPillars: [
      {
        code: "I. KRITÉRIUM",
        title: "FOIA-kitakarások és fedőnév-hézagok",
        body: "A CIA MORI DocID 1203072 irata erősen kitakart: állomásnevek, partnerszolgálatok (III-25. o.) és ügynöknevek (III-10. o.) vannak kifehérítve. A történészeknek a fehér mezőket a State Department, a brit FO 371 és a magyar iratokkal kell háromszögelniük, ahelyett hogy a kitakarásokat rejtett hadseregek bizonyítékaként olvasnák."
      },
      {
        code: "II. KRITÉRIUM",
        title: "2005 előtti és 2005 utáni levéltári vízválasztó",
        body: "A 2005 márciusa előtt megjelent jelentős művek (Mitrovich 2000, Grose 2000, Dorril 2000, Puddington 2000, Borhi 2004, Granville 2004) még nem ismerték a CIA 1958-as belső utólagos elemzését. Budapesti és bécsi műveleti következtetéseiket a MORI 1203072/1203073 alapján frissíteni kell."
      },
      {
        code: "III. KRITÉRIUM",
        title: "Sajtókésések, emlékiratok és emlékezeti torzítás",
        body: "Az egykorú sajtótudósításokat továbbítási késés és hidegháborús szerkesztői keretezés terhelte; az emlékiratok (Fry 1978, McCargar 1963) utólagos diszkréciót tükröznek; a modern oral history források (Eyewitness.hu) pedig emlékezetkritikai háromszögelést igényelnek az 1956-os elsődleges iratokkal szemben."
      },
      {
        code: "IV. KRITÉRIUM",
        title: "Kikényszerített vallomások és állami hamisítás",
        body: "A Kádár-féle „Fehér Könyvek” (1956–57) és a nov. 4. utáni ÁVH/BM kihallgatási jegyzőkönyvek politikai kényszer alatt készültek, hogy jogi ürügyet teremtsenek a szovjet beavatkozáshoz és a kivégzésekhez. A rendszer propagandastratégiájának bizonyítékai, soha nem a nyugati kémkedés megbízható forrásai."
      }
    ],

    bibTitle: "C rész — Átfogó kritikai bibliográfia (25 könyv, tanulmány, sajtó- és oral history archívum)",
    searchPlaceholder: "Keresés szerző, cím, folyóirat, ügynökség, sajtó, szemtanú vagy forráskritika szerint...",
    bibTabs: {
      all: "Minden mű (25)",
      primary: "Elsődleges levéltárak és propaganda (4)",
      articles: "Lektorált tanulmányok és műhelytanulmányok (4)",
      press_oral: "Sajtó és oral history (3)",
      us_rfe: "USA, CIA és RFE könyvek (7)",
      soviet_hu: "Szovjet KGB és magyar könyvek (4)",
      europe: "Brit, osztrák, BND és emlékiratok (3)"
    },
    bibLabels: {
      contribution: "Fő hozzájárulás",
      criticism: "Forráskritika (Quellenkritik)",
      archivalBasis: "Levéltári alap",
      viewSource: "Hivatkozás / Levéltár",
      showingFmt: "{n} / {total} ELLENŐRZÖTT MŰ MEGJELENÍTVE"
    },
    typeLabels: {
      primary: "FELOLDOTT ELSŐDLEGES",
      propaganda: "PROPAGANDA-FORRÁS",
      article: "LEKTORÁLT TANULMÁNY",
      paper: "MŰHELYTANULMÁNY",
      press: "FRONTVONALI SAJTÓFORRÁS",
      oral: "ORAL HISTORY ARCHÍVUM",
      monograph: "TUDOMÁNYOS MONOGRÁFIA",
      memoir: "BENNFENTES EMLÉKIRAT"
    },
    gradeLabels: {
      high_primary: "ELSŐDLEGES LEVÉLTÁRI · KITAKART",
      high_peer: "MAGAS · LEVÉLTÁRI KUTATÁS",
      high_press: "MAGAS · SZEMTANÚ / EGYKORÚ",
      oral_archive: "ELSŐDLEGES ORAL · EMLÉKEZETKRITIKA",
      pre_2005: "MEGBÍZHATÓ · 2005 ELŐTTI CIA FOIA",
      caution_memoir: "ÓVATOSSÁG · EMLÉKIRATI NÉZŐPONT",
      unreliable: "MEGBÍZHATATLAN · ÁLLAMI PROPAGANDA"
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
        publisher: "Central Intelligence Agency / National Security Archive (GWU), feloldva: 2005. március",
        archivalBasis: "Belső CIA táviratforgalom (1956. okt. 24. – nov. 6.), a bécsi bázis naplói, a budapesti bázis ügyviteli iratai.",
        contribution:
          "Alapkőnek számító elsődleges dokumentum, amely bizonyítja, hogy okt. 23-án nulla magyarul beszélő tartótiszt volt Bécsben, egyetlen hivatalos fedésű tiszt Budapesten (Katona Géza), ~7 alkalmi határ menti beszélő okt. 31-re, 2 szerződéses ügynök Magyarországon, szigorú okt. 28-i / nov. 1-jei be nem avatkozási parancsok és negyedkézből kapott MÁV vasúti figyelmeztetések.",
        criticism:
          "Az EO 12958 rendelet alapján erősen kitakart (elrejtve állomásneveket, partnerszolgálatokat a III-25. o.-on és ügynökazonosságokat a III-10. o.-on). A válság után 14 hónappal egy belső Clandestine Services történész írta, akinek intézményi érdeke volt inkább a Külügyminisztérium határkorlátozásait és diplomáciai óvatosságát hibáztatni, mint a CIA felső vezetését. Az I. kötet nov. 4-én zárul, ezért nov. 5–28-hoz kiegészítő források szükségesek.",
        url: "https://nsarchive2.gwu.edu/NSAEBB/NSAEBB206/CSH_Hungarian_Revolution_Vol1.pdf"
      },
      {
        id: "b2",
        track: "primary",
        type: "propaganda",
        grade: "unreliable",
        year: "1956–1957",
        author: "A Magyar Népköztársaság Minisztertanácsa Tájékoztatási Hivatala",
        title: "Ellenforradalmi erők a magyar októberi eseményekben („Fehér Könyvek”, I–IV. kötet)",
        publisher: "Állami Kiadó (Budapest); világszerte terjesztve angol, orosz, francia és német nyelven",
        archivalBasis: "Szelektív rendőrségi fotók, nov. 4. utáni kikényszerített kihallgatások és a Kádár-propagandaapparátus által összeállított igazolatlan vádak.",
        contribution:
          "Nélkülözhetetlen elsődleges forrás annak vizsgálatához, hogyan építette fel az 1956 utáni rezsim a CIA/MI6/RFE/fasiszta összeesküvés alapmítoszát a szovjet katonai beavatkozás és a tömeges kivégzések igazolására.",
        criticism:
          "Hírszerzési forrásként tényszerűen megbízhatatlan. Békés diplomáciai kapcsolatokat, az 1954–55-ös Focus hadművelet röplapjait és spontán utcai harcosokat mos össze kitalált nyugati titkos hadsereggé. Szigorúan állami dezinformációs és legitimációs propagandaeszközként olvasandó, soha nem megerősített kémkedési bizonyítékként.",
        url: "https://digitalarchive.wilsoncenter.org/"
      },
      {
        id: "b3",
        track: "primary",
        type: "primary",
        grade: "high_peer",
        year: "2002",
        author: "Csaba Békés, Malcolm Byrne & János M. Rainer (szerk.)",
        title: "The 1956 Hungarian Revolution: A History in Documents",
        publisher: "Central European University Press (Budapest & New York); előszó: Charles Gati",
        archivalBasis: "Több mint 120 lefordított elsődleges dokumentum magyar (MOL/1956-os Intézet), szovjet (APRF/RGANI), jugoszláv, lengyel és amerikai (NSC/State/CIA NIE) levéltárakból.",
        contribution:
          "Aranyszabványnak számító nemzetközi forráskiadvány, amely egymás mellé helyezi a szovjet Elnökség tanácskozásait, Szerov KGB-főnök műveleti táviratait, a jugoszláv menedékjogi jegyzőkönyveket és az amerikai NSC hírszerzési becsléseit.",
        criticism:
          "Három évvel a CIA 2005. márciusi FOIA-feloldása (MORI 1203072/1203073) előtt jelent meg, így míg diplomáciai, szovjet KGB- és NSC-lefedettsége páratlan, a CIA fedett műveleti rétege kevésbé részletes, mint a 2005 utáni művekben, ezért közvetlenül az NSAEBB 206-tal együtt olvasandó.",
        url: "https://nsarchive2.gwu.edu/NSAEBB/NSAEBB206/"
      },
      {
        id: "b4",
        track: "primary",
        type: "primary",
        grade: "high_peer",
        year: "1996 / 1997",
        author: "Mark Kramer (ford. és jegyzetelte)",
        title: "The 'Malin Notes' on the Crises in Hungary and Poland, 1956 & New Evidence on Soviet Decision-Making",
        publisher: "Cold War International History Project (CWIHP) Bulletin, 8–9. szám (1996/1997 tél), Woodrow Wilson Center",
        archivalBasis: "Vlagyimir N. Malin (az SZKP KB Általános Osztálya vezetője) kézzel írott munkajegyzetei a zárt szovjet Elnökségi ülésekről, 1956. okt.–nov.",
        contribution:
          "Forradalmasította az 1956-os történetírást a Kreml valós idejű belső vitáinak feltárásával — igazolva, hogy Moszkva okt. 31-én Szuez, Nagy többpárti fordulata és a blokk összeomlásától való félelem miatt vonta vissza okt. 30-i nyilatkozatát, nem pedig CIA-invázió miatt.",
        criticism:
          "Malin jegyzetei távirati stílusú gyorsírásos összefoglalók, nem szó szerinti jegyzőkönyvek; a KGB/GRU harcászati részleteit az Elnökségi jegyzőkönyveken kívül vitatták meg, ezért Szerov külön KGB-távirataival és katonai parancsaival kell kiegészíteni őket.",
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
        publisher: "Journal of Cold War Studies, 1. évf., 3. szám (1999 ősz), 67–110. o.",
        archivalBasis: "U.S. National Archives (NARA), Eisenhower Presidential Library, NSC 174 / NSC 5608 politikai iratok, FRUS kötetek.",
        contribution:
          "Alapvető lektorált tanulmány, amely feltárja a strukturális ellentmondást Eisenhower nyilvános „felszabadítási” jelszava és a Nemzetbiztonsági Tanács tényleges, óvatos feltartóztatási doktrínája között, amely 1956-ban megbénította az amerikai hírszerzési cselekvést.",
        criticism:
          "Elsősorban magas szintű washingtoni politikai és diplomáciai iratokra épül a 2005-ös CIA Clandestine Services feloldás előtt; erős a stratégiai szándék és az NSC-doktrína elemzésében, kevésbé fókuszál a bécsi/budapesti terepszintű műveleti mechanizmusokra.",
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
        publisher: "Diplomatic History, 29. évf., 5. szám (2005. november), 811–839. o.",
        archivalBasis: "Nyílt Társadalom Archívum (OSA Budapest), RFE/RL müncheni kéziratok és szalagleiratok, William E. Griffith belső jelentése, amerikai külügyminisztériumi iratok.",
        contribution:
          "Mérföldkőnek számító lektorált vizsgálat, amely bizonyítja, hogy az RFE nem kapott parancsot amerikai csapatok ígérésére, ugyanakkor konkrét átiratokkal mutatja ki, miként szítottak gyengén felügyelt emigráns szerkesztők Nagy-ellenes indulatokat és sugároztak felelőtlen taktikai kommentárokat.",
        criticism:
          "Erősen fókuszál az RFE szerkesztési kisiklásaira és pszichológiai hatására; egyes kutatók (különösen A. Ross Johnson 2010) szerint Granville időnként felülsúlyozza a renitens adások kis csoportját az RFE teljes műsorfolyamához képest, és alábecsüli a hallgatói belehallást.",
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
        publisher: "Cold War International History Project (CWIHP) Working Paper No. 16 (1996. szeptember), Wilson Center",
        archivalBasis: "Magyar Külügyminisztériumi levéltár, brit Foreign Office (FO 371), U.S. State Dept. és korai 1991 utáni orosz kiadások.",
        contribution:
          "Dokumentált szigorral igazolta, hogy sem az USA, sem a nyugat-európai hatalmak nem fontolgattak soha katonai vagy titkos félkatonai beavatkozást, mert a jaltai érdekszféra-realizmus és a szuezi válság bebetonozta a nyugati passzivitást.",
        criticism:
          "Korai poszt-hidegháborús szintézis, amely mind a teljes brit hírszerzéstörténet (Aldrich 2001), mind a 2005-ös CIA FOIA-feloldás előtt íródott; geopolitikai következtetései kiállták az idő próbáját, bár a konkrét bécsi/budapesti CIA-létszámadatok csak egy évtizeddel később váltak ismertté.",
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
        publisher: "Journal of Contemporary History, 33. évf., 2. szám (1998), 163–214. o.",
        archivalBasis: "Orosz Elnöki Levéltár (APRF), RGANI, TsAMO szovjet védelmi minisztériumi iratok, Szerov KGB-elnök táviratai.",
        contribution:
          "Összekapcsolja a Kreml politikai iratait a szovjet katonai és KGB-műveleti táviratokkal, részletezve, hogyan működtek Ivan Szerov biztonsági különítményei Magyarországon és hogyan küldött Jurij Andropov nagykövet legrosszabb eshetőségű vészjelzéseket Moszkvába.",
        criticism:
          "A szovjet oldalon páratlan, ugyanakkor a nyers moszkvai KGB/FSZB operatív ügynöklistákhoz való hozzáférés még az 1990-es években is szigorúan korlátozott maradt — így a magyar megyékben működő alacsonyabb beosztású kétnyelvű KGB/GRU tereptisztek pontos száma tételes lista helyett szükségképpen becsült marad.",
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
        publisher: "Dobson Books (London, 1956. december) — a brit Daily Worker által cenzúrázott tudósítások",
        archivalBasis: "Egykorú helyszíni tudósítások Magyaróvárról, Győrből és Budapestről (1956. okt. 26. – nov. 11.), egy brit kommunista tudósító tollából, aki szakított a pártvonallal.",
        contribution:
          "Rendkívüli szemtanúi cáfolata a szovjet „fasiszta ellenforradalom” mítoszának egy kifejezetten Moszkva narratívájának igazolására küldött marxista újságírótól — dokumentálva a munkástanácsokat, a magyaróvári sortűz túlélőit és a spontán népi szolidaritást.",
        criticism:
          "Gyorsan, izzó politikai felháborodással íródott közvetlenül a Kommunista Pártból való kizárása után; nem fér hozzá a zárt Kreml- vagy CIA-diplomáciai táviratokhoz, és az eseményeket semleges hírszerzési elemzés helyett baloldali szocialista, sztálinizmus-ellenes szemüvegen át értelmezi.",
        url: "https://www.marxists.org/archive/fryer/1956/dec/index.htm"
      },
      {
        id: "b24",
        track: "press_oral",
        type: "press",
        grade: "high_press",
        year: "1956–1957",
        author: "Budapesti külföldi tudósítói kar (Russell Jones, Marton Endre, Nyilas Ilona, John MacCormac, Noel Barber, Jean-Pierre Pedrazzini)",
        title: "Egykorú hírügynökségi tudósítások és fotóriportok Budapestről (UP, AP, NYT, Daily Mail, Paris Match)",
        publisher: "United Press (1957 Pulitzer-díj), Associated Press (George Polk-díj), The New York Times, Paris Match",
        archivalBasis: "Élő szemtanúi tudósítások Budapest utcáiról, kórházaiból, a Parlamentből és a Köztársaság térről (1956. okt. 23. – nov. 28.), akadozó telexvonalakon, bécsi autós futárokkal és követségi postával továbbítva.",
        contribution:
          "A CIA CSH Vol. I (III-26. o.) kifejezetten felsőbbrendűnek ismerte el mind a CIA, mind az amerikai követség budapesti jelentéseinél — valós időben rögzítve a városi harcokat, a civil áldozatokat, Nagy politikai fordulatát és a szovjet harckocsik felvonulását (Pedrazzini életébe, Barber súlyos sebesülésébe kerülve).",
        criticism:
          "Súlyos továbbítási késések, töredezett utcai látószög (vak a Kreml Elnökségének döntéseire és az északkeleti szovjet logisztikára), valamint alkalmankénti szenzációhajhászás vagy hidegháborús szerkesztői átkeretezés a londoni, párizsi és New York-i szerkesztőségekben (ahogy a CSH Vol. I, III-25. o. megjegyzi).",
        url: "https://www.pulitzer.org/winners/russell-jones"
      },
      {
        id: "b25",
        track: "press_oral",
        type: "oral",
        grade: "oral_archive",
        year: "2016–napjainkig",
        author: "Eyewitness.hu — MTA–SZTE Oral History és Történelemtanítás Kutatócsoport",
        title: "Eyewitness.hu: Digitális Oral History és Szemtanú Archívum (1956-os forradalom, Rákosi- és Kádár-korszak)",
        publisher: "Magyar Tudományos Akadémia (MTA) és Szegedi Tudományegyetem (SZTE), Szeged",
        archivalBasis: "Gondozott audiovizuális oral history interjúk, személyes szemtanúi vallomások, mikrotörténeti esettanulmány-modulok és pedagógiai forráskeretek a 20. századi magyar traumákról és 1956-ról.",
        contribution:
          "Elengedhetetlen polgári ellenpontja a felülről néző kémdossziéknak: dokumentálja, miként élték meg hétköznapi diákok, munkások és családok 1956 október–novemberét, a nyugati segítségről szóló szóbeszédeket, az RFE-adásokat és a nov. 4. utáni állambiztonsági megfélemlítést.",
        criticism:
          "Az oral history archívumokra klasszikus emlékezetkritika vonatkozik — az 1956 után évtizedekkel rögzített vallomások magukba szívhatnak későbbi közbeszédbeli narratívákat, 1989 utáni szókincset vagy szelektív traumaemlékezetet. Kiválóak a szubjektív megélés és a pletyka-ökoszisztémák rekonstruálásához, de a harcászati időrendhez 1956-os táviratokkal, sajtóanyagokkal és ÁBTL-iratokkal kell háromszögelni őket.",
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
        archivalBasis: "Közvetlenül FOIA útján megszerzett CIA Clandestine Services Histories (MORI 1203072/1203073), NSC-iratok, magyar levéltárak, interjúk egykori CIA-tisztekkel.",
        contribution:
          "Vízválasztó monográfia, amely világgá kürtölte az „egyetlen budapesti CIA-tiszt” (Katona Géza) történetét, bizonyítva, hogy Washingtonnak nem volt fedett hálózata, cselekvési terve, és ellentmondásos illúziókat táplált mind a visszaszorításról, mind Nagy Imréről.",
        criticism:
          "Gati kontrafaktuális tézisét — miszerint Washington egy „lengyel típusú” kompromisszum felé terelhette volna Moszkvát, ha az amerikai hírszerzés korábban megérti Nagy Imrét — hevesen vitatják más történészek (pl. Békés és Kramer), akik szerint a szovjet birodalmi vörös vonalak a CIA-jelentésektől függetlenül szinte semmilyen diplomáciai mozgásteret nem hagytak.",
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
        archivalBasis: "Hoover Institution RFE/RL vállalati levéltár, feloldott CIA RFE-felügyeleti feljegyzések, 1956-os müncheni adásszalagok és Griffith teljes jelentése.",
        contribution:
          "A legátfogóbb levéltári kutatás a CIA RFE-finanszírozásáról és politikai felügyeletéről, pontosan kimutatva, hogyan múlta felül München rádiófigyelő osztálya a CIA saját titkos állomásait a vidéki felkelő adók követésében, miközben megcáfolja a szándékos felbujtás mítoszát.",
        criticism:
          "Johnson az RFE korábbi igazgatójaként és vezető elemzőjeként dolgozott; bár levéltári módszertana kivételesen alapos és átlátható, a kritikusok megjegyzik, hogy értelmezési kerete intézményibb és megértőbb az RFE tágabb hidegháborús küldetésével szemben, mint Granville (2005) vagy Borhi (2004).",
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
        archivalBasis: "Többlevéltáras szintézis a NARA, az Eisenhower Library, a CIA FOIA-feloldások (a 2016-os kötetben) és a magyar diplomáciai levéltárak alapján.",
        contribution:
          "Végigköveti a teljes tizenegy éves ívet a háború utáni amerikai szerepvállalástól az 1956-os stratégiai visszavonulásig, bemutatva, miért sorolta a CIA Magyarországot az utolsó előtti prioritásra, és miként pecsételte meg a szuperhatalmak hallgatólagos „alkuja” Magyarország sorsát.",
        criticism:
          "A 2004-es monográfia megelőzte a 2005-ös CIA CSH-feloldást (amit a 2016-os folytatás pótolt). Erősen diplomáciai-stratégiai realista megközelítésű; a fedett műveleteket elsősorban az amerikai–szovjet nagyhatalmi alku függelékeként kezeli.",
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
        archivalBasis: "Feloldott NSC Psychological Strategy Board (PSB), Operations Coordinating Board (OCB) és korai hidegháborús CIA/OPC politikai irányelvek.",
        contribution:
          "Nélkülözhetetlen intézménytörténete az amerikai lélektani hadviselésnek és a rollback-doktrínának (az NSC 68-tól a Solariumig), megmutatva, miért üresedtek ki a korai fedett felforgató tervek (köztük az emigráns-toborzás) már 1956 októbere előtt.",
        criticism:
          "Öt évvel a 2005-ös CIA 1956-os FOIA-feloldás előtt jelent meg; kiváló a washingtoni bürokratikus stratégia feltárásában, de a bécsi/budapesti tereptáviratok helyett makro-politikai iratokra támaszkodik.",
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
        archivalBasis: "Korai FOIA-feloldások, Frank Wisner / Office of Policy Coordination (OPC) iratok és nyugalmazott CIA/State veteránokkal készült interjúk.",
        contribution:
          "Feltárja Frank Wisner OPC-s fedett programjainak eredetét (mint a „Red Sox / Red Cap” emigráns káderek és a korai vasfüggöny mögötti beszivárgások), és dokumentálja Wisner személyes gyötrelmét 1956 láttán, miközben Washington megtiltotta a beavatkozást.",
        criticism:
          "Újságírói-narratív stílusú mű, amely erősen támaszkodik évtizedekkel később gyűjtött veteráninterjúkra és 2005 előtti FOIA-iratokra; hasznos az OPC-háttér és Wisner szerepe szempontjából, de a pontos 1956-os műveleti számokat a MORI 1203072 alapján kell ellenőrizni.",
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
        archivalBasis: "RFE vállalati iratok, kongresszusi felügyeleti meghallgatások és interjúk egykori müncheni szerkesztőkkel.",
        contribution:
          "Jól olvasható elbeszélést nyújt az RFE magyar szerkesztőségének 1956-os működéséről, és kontextusba helyezi, miként indított el a válság 1956 után nagy szerkesztési reformokat, elválasztva az RFE kommentárjait a fedett politikai hadviseléstől.",
        criticism:
          "Egykori RFE/RL-irodavezető írta a 2005–2010-es kritikai kutatási hullám előtt; hangvétele érezhetően védelmező az RFE vezetésével szemben, és kevésbé szigorú az elsődleges adásátiratok elemzésében, mint Granville (2005) vagy Johnson (2010).",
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
        publisher: "Pantheon Books (US) / Weidenfeld & Nicolson (UK)",
        archivalBasis: "Szintetizálja a 2002-es Békés–Byrne–Rainer dokumentumkötetet, az újonnan feloldott 2005-ös CIA-aktákat, a brit FO 371 táviratokat és szemtanú-interjúkat.",
        contribution:
          "Szemléletes, széles körben olvasott történeti elbeszélés, amely összekapcsolja a budapesti utcai harcokat a diplomáciai és hírszerzési bénultsággal az amerikai és brit követségen (Fry és Cowley), a bécsi CIA-nál és Andropov szovjet nagykövetségén.",
        criticism:
          "Ismeretterjesztő történeti elbeszélés, nem szűken vett hírszerzéstörténeti szakmunka; a drámai tempó érdekében időnként leegyszerűsíti az összetett levéltári vitákat, és Gati (2006) vagy Borhi (2004) műveihez képest szűkösebb a tételes lábjegyzetelése.",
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
        archivalBasis: "Orosz, magyar, lengyel és jugoszláv (belgrádi) levéltárak, köztük Andropov nagykövetségi jelentései és a Tito–Hruscsov brioni tárgyalások.",
        contribution:
          "Nélkülözhetetlen nemzetközi tanulmány a kommunista blokk hírszerzéséről és diplomáciájáról, dokumentálva a jugoszláv UDBA szoros rálátását Nagy Imre körére, a brioni találkozót, ahol Tito beleegyezett a szovjet beavatkozásba, és Nagy nagykövetségi menedékének diplomáciai csapdáját.",
        criticism:
          "Kivételesen erős a szovjet–jugoszláv–lengyel levéltári háromszögelésben; nyugati fedett műveleti részei azonban megelőzik a CIA 2005-ös FOIA-feloldását, ezért Gati (2006) művével együtt ajánlott olvasni.",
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
        publisher: "Allen Lane (UK) / Basic Books (US)",
        archivalBasis: "Vaszilij Mitrohin vezető levéltáros által a KGB Első Főcsoportfőnökségének irattárából kézzel kimásolt és kicsempészett jegyzetek (1972–1984), Christopher Andrew cambridge-i történész feldolgozásában.",
        contribution:
          "Dokumentálja a KGB felforgatás-elhárító műveleteit a keleti blokkban, és kiemeli, miként formálta Jurij Andropov 1956-os budapesti traumája későbbi doktrínáját KGB-elnökként (1967–1982).",
        criticism:
          "Mivel Mitrohin kézzel írott jegyzetei nem ellenőrizhetők közvetlenül a még mindig zárt moszkvai SZVR/FSZB eredetiekkel szemben, a történészek óvatosan kezelik az egyes operatív anekdotákat, hacsak nem erősítik meg azokat publikált orosz vagy magyar levéltári források (pl. Malin-jegyzetek vagy ÁBTL-iratok).",
        url: "https://digitalarchive.wilsoncenter.org/"
      },
      {
        id: "b18",
        track: "soviet_hu",
        type: "monograph",
        grade: "high_peer",
        year: "2008",
        author: "Tabajdi Gábor & Ungváry Krisztián",
        title: "Elhallgatott múlt — A pártállam és a belügy (A politikai rendőrség működése Magyarországon 1956–1990)",
        publisher: "Corvina Kiadó / 1956-os Intézet (Budapest)",
        archivalBasis: "Állambiztonsági Szolgálatok Történeti Levéltára (ÁBTL), Belügyminisztériumi (BM) szervezeti utasítások, személyzeti iratok.",
        contribution:
          "Mértékadó magyar nyelvű intézménytörténet a sztálinista ÁVH 1956. októberi összeomlásáról, valamint a magyar politikai rendőrség és elhárítási igazgatóságok KGB-irányítású újjászervezéséről Kádár János alatt.",
        criticism:
          "Az ÁBTL iratanyagának teljességét korlátozza az 1956. október végi, majd az 1989–90-es szándékos iratmegsemmisítés; ennek ellenére a kritikai magyar állambiztonság-történetírás legmagasabb színvonalát képviseli.",
        url: "https://www.abtl.hu/"
      },
      {
        id: "b19",
        track: "soviet_hu",
        type: "monograph",
        grade: "high_peer",
        year: "2022",
        author: "Baráth Magdolna et al. (valamint Müller Rolf ÁBTL-tanulmányai)",
        title: "Visszhang: Az 1956-os magyar forradalom és az ukrán társadalom a KGB dokumentumainak tükrében (Echo: 1956 and Ukrainian Society in KGB Documents)",
        publisher: "ÁBTL / HUN-REN (Budapest); párhuzamosan Müller Rolf operatív-technikai ÁBTL-kutatásaival",
        archivalBasis: "Az Ukrán Biztonsági Szolgálat (SZBU) megnyitott kijevi volt KGB-levéltára — a kevés teljes mértékben kutatható regionális szovjet KGB-irattár egyike — budapesti ÁBTL-forrásokkal összevetve.",
        contribution:
          "Áttöri a moszkvai levéltári zárlatot az Ukrán SZSZK KGB határőrizeti, cenzúra- és katonai elhárítási jelentéseinek (köztük a döntő Záhony–Kárpátalja inváziós folyosó) felhasználásával, valós időben dokumentálva a szovjet hírszerzési mozgósítást.",
        criticism:
          "Az ukrán KGB-akták rendkívüli részletességgel bizonyítják a szovjet határvédelmet és a határon átnyúló riadókészültséget, bár a központi moszkvai KGB Kollégium politikai döntéseihez továbbra is szükséges az RGANI és APRF gyűjteményekkel való összevetés.",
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
        publisher: "Allen Lane / Penguin (Aldrich, 2001); Fourth Estate / Simon & Schuster (Dorril, 2000)",
        archivalBasis: "UK National Archives (PRO/Kew), Joint Intelligence Committee (JIC) iratok, amerikai NARA és másodlagos hírszerzési emlékiratok.",
        contribution:
          "Tisztázza Nagy-Britannia 1956-os titkosszolgálati helyzetét: kimutatva, hogyan égett meg az MI6 a lelepleződött 1950-es évek eleji kelet-európai műveleteken, miért nem volt aktív magyar hálózata, és miként kötötte le teljesen Eden szuezi kalandja.",
        criticism:
          "Mivel az MI6 (SIS) műveleti aktái az Egyesült Királyságban hivatalosan továbbra is zártak, mindkét mű JIC/Foreign Office háromszögelésre és interjúkra támaszkodik. Aldrich (2001) módszertanilag szigorú és tudományos; Dorril (2000) enciklopédikus, de gyakran ismétel meg nem erősített sajtóállításokat, ezért elsődleges levéltárakkal ellenőrizendő.",
        url: "https://www.nationalarchives.gov.uk/"
      },
      {
        id: "b21",
        track: "europe",
        type: "monograph",
        grade: "high_peer",
        year: "2003 / 2016",
        author: "Erwin A. Schmidl (2003) & a BND Független Történész Bizottsága (Bodo Hechelhammer, Rolf-Dieter Müller)",
        title: "Die Ungarnkrise 1956 und Österreich (Schmidl) & BND Historical Commission Studies on the 1956 Gehlen-to-BND Transition",
        publisher: "Böhlau Verlag (Bécs, 2003) & Ch. Links Verlag / BND Forschungsstelle (Berlin)",
        archivalBasis: "Osztrák Állami Levéltár (ÖStA), Bundesheer/határrendőrségi naplók és újonnan feloldott nyugatnémet BND pullachi iratok.",
        contribution:
          "Dokumentálja a létfontosságú osztrák semlegességi folyosót — megmagyarázva, miért volt az osztrák határhatóságoknak és segélykonvojoknak sokkal jobb tereprálátásuk, mint a CIA-nak, és bemutatva, hogyan összpontosított a frissen megalakult nyugatnémet BND (1956. április) budapesti fedett műveletek helyett a menekültek kikérdezésére.",
        criticism:
          "A BND iratfeloldásai továbbra is részlegesek (védve a külföldi partnerforrásokat és a személyazonosságokat), míg az osztrák semlegességi levéltárak a burgenlandi határon zajló titkos nyugati összekötő látogatások helyett a diplomáciai/katonai önmérsékletet hangsúlyozzák.",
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
        publisher: "E.P. Dutton (New York, 1963); Phillimore (London, 1978)",
        archivalBasis: "Személyes visszaemlékezések a budapesti amerikai hírszerzési munkáról (1946–47, McCargar) és a brit követség vezetéséről az 1956-os forradalom idején (Fry, követ 1955–59).",
        contribution:
          "Pótolhatatlan emberi részletgazdagságot ad: McCargar elmagyarázza, hogyan működtek a háború utáni amerikai menekítési vonalak Budapesten (és miért tűntek el egy évtizeddel 1956 előtt), míg Fry megrázó szemtanúi beszámolót ad a Harmincad utcából a szovjet támadás alatt.",
        criticism:
          "Mindkettőre igazak a klasszikus emlékirati buktatók: évekkel később, a titkosított táviratok ismerete nélkül íródtak, személyes büszkeség, hidegháborús diszkréció és szelektív emlékezet formálta őket. McCargar 1946–47-es műveleteit nem szakemberek gyakran tévesen úgy idézik, mintha 1956-ban is aktívak lettek volna, míg Fry emlékirata elhallgatja az érzékeny SIS/MI6 összekötői protokollokat.",
        url: "https://www.nationalarchives.gov.uk/"
      }
    ]
  }
};
