// ============================================================================
// 12 KÖZÉPISKOLÁS TÖRTÉNELEM ÓRATERV + TELJES TÉNYANYAG (11–12. ÉVFOLYAM / NAT)
// Minden óra 45 perces, percre bontott tanári forgatókönyvvel, forrásrészlettel,
// munkalap-kérdésekkel, emelt érettségi esszétéma-javaslattal és szimulátor-feladattal.
// ============================================================================

window.INTEL1956_LESSONS = [
  {
    num: 1,
    code: "ÓRA 01 / 12",
    grade: "11–12. évfolyam · Emelt fakultáció",
    duration: "45 perc",
    competency: "Geopolitika & Térbeli tájékozódás",
    title: "Miért számított (és miért nem) Magyarország 1956-ban? Az 1955-ös Osztrák Államszerződés és a hidegháborús aszimmetria",
    objectives: [
      "Megérti, hogyan változtatta meg az 1955. május 15-i Osztrák Államszerződés a közép-európai hírszerzési és katonai erőviszonyokat.",
      "Elkülöníti a szovjet (egzisztenciális), szomszédos (kisebbségi/rezsimvédelmi) és nyugati (másodrangú) állandó érdeklődést.",
      "Azonosítja a pécsi uránbányák és a Déli Hadseregcsoport stratégiai szerepét."
    ],
    facts: [
      "1955. május 15.: aláírják az Osztrák Államszerződést; Ausztria október 26-án örökös semlegességet hirdet.",
      "A nyugati szövetségesek kivonulnak Ausztriából, ezzel leépül a közvetlen nyugati megszállási hírszerző infrastruktúra.",
      "A Szovjetunió átszervezi erőit Magyarországon (Különleges Hadtest / Déli Hadseregcsoport) — Magyarország lesz a nyugati védőbástya.",
      "A pécsi/kővágószőlősi uránércbányászat a szovjet atomprogram kulcsfontosságú nyersanyagforrása; a CIA 1955–56-ban kiemelten próbál róla adatot szerezni.",
      "A CIA bécsi prioritási listáján 1956 őszén Magyarország az „utolsó előtti helyen” áll (CSH Vol. I, p. III-1)."
    ],
    primarySource: {
      cite: "CIA Clandestine Services History, Vol. I (MORI 1203072), p. III-1",
      quote: "„Magyarország az utolsó előtti prioritási szintre volt sorolva... Október 23-án nem létezett Magyar Műveleti Részleg Bécsben, és nem voltak magyarul beszélők a tartótisztek között.”",
      questions: [
        "Miért ellentmondásos ez a feloldott amerikai irat a Kádár-korszak „imperialista összeesküvés” narratívájával?",
        "Hogyan függ össze az 1955-ös osztrák semlegesség és a bécsi CIA-kapacitás szűkössége?"
      ]
    },
    timeline: [
      { min: "0–5'", phase: "Ráhangolás", activity: "Villámkérdés a táblán: „Szerintetek 1956. okt. 23-án hány magyarul beszélő CIA-tiszt volt Budapesten?” Tippek felírása, majd a valós szám (1 fő) felfedése." },
      { min: "5–20'", phase: "Jelentésteremtés", activity: "Térképes elemzés az interaktív 22-helyszínes térképen: Ausztria 1955, Záhony, Pécs (urán), Szuez (okt. 29.)." },
      { min: "20–35'", phase: "Csoportmunka", activity: "4 csoport elemzi 1-1 nagyhatalom/szomszéd (USA, SZU, Jugoszlávia, Románia) állandó 1945–56-os magyarországi érdekét a #standing-interest modulból." },
      { min: "35–45'", phase: "Reflektálás", activity: "Közös következtetés: „Nem minden szereplőnek volt ugyanazért fontos Magyarország.” Házi: 1 bekezdés az Osztrák Államszerződés paradoxonáról." }
    ],
    assessment: "Emelt érettségi rövid esszé gyakorlás (100–130 szó): Mutasd be a geopolitikai okokat, amelyek miatt a Szovjetunió számára egzisztenciális, míg a nyugati hatalmak számára másodlagos volt Magyarország 1956 őszén!"
  },
  {
    num: 2,
    code: "ÓRA 02 / 12",
    grade: "11–12. évfolyam",
    duration: "45 perc",
    competency: "Forráskritika (Quellenkritik)",
    title: "Mítosz, propaganda és levéltár: Hogyan különböztetjük meg a tényt a hidegháborús dezinformációtól?",
    objectives: [
      "Alkalmazza a történeti forráskritika négy alapkérdését (keletkezés, szándék, hozzáférés, kereszthivatkozás).",
      "Összeveti a Kádár-korszak „Fehér Könyveit” a feloldott amerikai (MORI 1203072) és szovjet (Malin-jegyzetek) iratokkal.",
      "Felismeri a nyugati és keleti mítoszok (Red Sox, RFE-ígéretek, „előre megszervezett puccs”) mechanizmusát."
    ],
    facts: [
      "A „Fehér Könyvek” (1956–57) állami propagandakiadványok voltak, amelyek nyugati fegyveres ügynökök tömeges beszivárgását állították.",
      "A CIA belső története (CSH Vol. I) 1958 januárjában szigorúan titkos belső önkritikaként íródott — nem a nyilvánosságnak szánták, 2005-ben oldották fel.",
      "A Malin-jegyzetek az SZKP Elnöksége üléseinek eredeti kézírásos jegyzetei (Vlagyimir Malin, 1956. okt.–nov.), amelyek feltárják Hruscsovék valódi döntéshozatalát.",
      "Az Eyewitness.hu (MTA–SZTE) az elbeszélt történelem (oral history) módszertanával őrzi a szemtanúk emlékezetét, amely más típusú forráskritikát (utólagos emlékezet-torzulás) igényel."
    ],
    primarySource: {
      cite: "CSH Vol. I (1958), p. III-17 vs. Magyar Népköztársaság Minisztertanácsa „Fehér Könyv” (1956)",
      quote: "CIA okt. 28-i távirat: „Szíveskedjenek kizárólag információgyűjtésre korlátozódni; szigorúan tilos amerikai fegyvert szállítani vagy bármi olyat tenni, ami amerikai beavatkozásra utalna.”",
      questions: [
        "Miért hitelesebb forrás egy 1958-as belső, önkritikus titkos irat, mint egy 1956 decemberi nyilvános propagandakönyv?",
        "Milyen torzításokra kell figyelni még a feloldott CIA-iratoknál is (pl. saját szerep szépítése, kitakarások)?"
      ]
    },
    timeline: [
      { min: "0–5'", phase: "Ráhangolás", activity: "2 anonim idézet kivetítése: melyik származik a Fehér Könyvből, melyik a CIA belső jelentéséből?" },
      { min: "5–20'", phase: "Forráselemzés", activity: "A 4 Quellenkritik-pillér bemutatása és 3 mítosz közös elemzése a #myths szekció alapján." },
      { min: "20–35'", phase: "Forráskritikai Detektív", activity: "Páros feladat az elearning.html Forráskritikai Detektív moduljában: 6 állítás osztályozása (Levéltári tény vs. Mítosz)." },
      { min: "35–45'", phase: "Értékelés", activity: "Közös megbeszélés: miért élnek túl a politikai mítoszok évtizedeket?" }
    ],
    assessment: "Forráskritikai táblázat kitöltése 3 forrástípusra (Fehér Könyv, CIA CSH Vol. I, szemtanú-interjú): keletkezés ideje, célközönsége, fő torzítási veszélye."
  },
  {
    num: 3,
    code: "ÓRA 03 / 12",
    grade: "11–12. évfolyam",
    duration: "45 perc",
    competency: "Hírszerzéstörténet & Ok-okozat",
    title: "Egy tiszt, nulla hálózat: A CIA budapesti (Katona Géza) és bécsi valósága",
    objectives: [
      "Rekonstruálja Katona Géza budapesti helyzetét és a bécsi CIA-bázis 1956. okt. 23–nov. 6. közötti rögtönzéseit.",
      "Értelmezi az „egyoldalú tükör” jelenségét (nyugat-dunántúli határkapcsolatok torzító hatása).",
      "Elkülöníti a CIA-finanszírozott RFE (Szabad Európa Rádió) lélektani hatását a terepi operatív képességtől."
    ],
    facts: [
      "Budapesten 1950–57 között lényegében 1 magyarul beszélő CIA-tiszt állomásozott hivatalos diplomáciai fedésben: Katona Géza (Szabadság tér 12.), akinek ideje ~95%-át adminisztratív munka kötötte le.",
      "November 2-án érkezett meg az 1etlen ideiglenes kiküldetésű (TDY) CIA-rádiós; okt. 26–nov. 4. között mindössze 2 szerződéses ügynök lépett be az országba.",
      "Bécs okt. 31-re ~7 nem állományi magyarul beszélőt szedett össze, akik Kőszeg, Szentgotthárd, Sopron, Győr és Veszprém környékéről érkezőkkel beszéltek — de egyetlen ismételt találkozó sem jött létre.",
      "A CIA elemzői a nyugati határkapcsolatok szkepticizmusa miatt okt. 30–31-én tévesen leírták Nagy Imrét, miközben Budapesten ő vezette a koalíciós átalakulást."
    ],
    primarySource: {
      cite: "CSH Vol. I (MORI 1203072), p. III-8 [83. o.]",
      quote: "„Az a tény, hogy nem kaptunk híreket a forradalom viharcentrumából, Budapestről, sem országos szinten, nemcsak azt jelentette, hogy hírszerzésünk egyoldalú volt, hanem azt is, hogy az erre épülő tervezésünk nagy része is egyoldalú maradt.”",
      questions: [
        "Miért torzította el Washington képét az, hogy csak a 5 nyugat-dunántúli városból kaptak szóbeli beszámolókat?",
        "Hogyan befolyásolja a CIA összpontszámát a Parametrikus Szimulátorban, ha az RFE-t 0%-ban vs. 100%-ban számoljuk bele?"
      ]
    },
    timeline: [
      { min: "0–8'", phase: "Ráhangolás", activity: "A főoldal 01-es szekciójának 4 kulcsszáma (1, 0, ~7, 2) feldolgozása." },
      { min: "8–22'", phase: "Térképes elemzés", activity: "Az 5 határváros (Sopron, Kőszeg, Szentgotthárd, Győr, Veszprém) és a keleti vakfoltok (Miskolc, Nyíregyháza, Záhony) összevetése a térképen." },
      { min: "22–36'", phase: "Szimulátor-kísérlet", activity: "RFE-csúszka (0% → 100%) tesztelése a Parametrikus Szimulátorban: változik-e a CIA lemaradása a KGB-vel vagy a MÁV-val szemben?" },
      { min: "36–45'", phase: "Összegzés", activity: "Rövid vita: miért okozott tragikus félreértést a „felszabadítási retorika” és a valós 0%-os mandátum közötti szakadék?" }
    ],
    assessment: "Írásbeli magyarázat (8–10 mondat): Mi az „egyoldalú tükör” jelensége, és hogyan vezetett „vágyvezérelt vaksághoz” 1956. október 30. és november 3. között?"
  },
  {
    num: 4,
    code: "ÓRA 04 / 12",
    grade: "11–12. évfolyam",
    duration: "45 perc",
    competency: "Nemzetközi összefüggések",
    title: "A Szuezi-válság árnyékában: A brit MI6 (T–54-es bravúr) és a francia SDECE",
    objectives: [
      "Összekapcsolja az 1956. október 29-i szuezi intervenciót (Muskétás hadművelet) a brit és francia magyarországi bénultsággal.",
      "Megkülönbözteti a véletlen műszaki hírszerzési sikert (TECHINT: T–54) a rendszerszintű hálózati jelenléttől.",
      "Értékeli a francia sajtó (Paris Match, Jean-Pierre Pedrazzini) és az állami SDECE közötti éles kontrasztot."
    ],
    facts: [
      "1956. okt. 29. – nov. 7.: Izrael, Nagy-Britannia és Franciaország megtámadja Egyiptomot (Szuezi-válság), amely megosztja a nyugati szövetséget és leköti a brit–francia hírszerzést.",
      "A budapesti Brit Követségen (Harmincad u. 6.) Sir Leslie Fry követ és James Cowley alezredes katonai attasé működött — aktív MI6 belföldi ügynökhálózat nélkül.",
      "Magyar felkelők egy zsákmányolt szovjet T–54-es harckocsival behajtottak a Brit Követség udvarára; Cowley lemérte a páncélt és a 100 mm-es löveget, amely elindította a NATO 105 mm-es L7-es lövegének fejlesztését.",
      "A francia SDECE minimális információt adott (CSH p. III-25), miközben a Paris Match fotósa, Jean-Pierre Pedrazzini életét adta a Köztársaság téri tudósításért."
    ],
    primarySource: {
      cite: "CSH Vol. I (MORI 1203072), p. III-25 [100. o.]",
      quote: "„Lefedettségük elhanyagolható volt, és ugyanabban a helyzetben voltak, mint mi, az előzetes tervezés hiánya miatt. Kevés képviselőjük arányosan még kevesebb információval járult hozzá, mint a mieink.”",
      questions: [
        "Miért tekinthető a T–54-es akció óriási TECHINT sikernek, mégsem bizonyítja az MI6 magyarországi beágyazottságát?",
        "Miben segítette a Szuezi-válság a Kreml döntését a november 4-i beavatkozásról?"
      ]
    },
    timeline: [
      { min: "0–6'", phase: "Ráhangolás", activity: "Két dátum egymás mellé írása: 1956. okt. 29. (Szuez) és okt. 29. 01:23 (Záhony). Mi a kapcsolat?" },
      { min: "6–20'", phase: "Tényfeldolgozás", activity: "MI6 és SDECE külön profiljának összevetése a 15-szolgálatos összehasonlítóban (FTE, költség, EBI)." },
      { min: "20–35'", phase: "Szimulátor-elemzés", activity: "A „T–54-es stratégiai súlya” csúszka állítása (0 → 30 pont): megváltoztatja-e az MI6 helyezését?" },
      { min: "35–45'", phase: "Összegzés", activity: "Összegző térképvázlat a kettős 1956-os válságról (Budapest + Szuez)." }
    ],
    assessment: "Rövid összehasonlító táblázat: MI6 vs. SDECE vs. Francia Sajtó 1956-ban (erőforrás, eredmény, vakfolt)."
  },
  {
    num: 5,
    code: "ÓRA 05 / 12",
    grade: "11–12. évfolyam",
    duration: "45 perc",
    competency: "Regionális politika & Semlegesség",
    title: "Határ menti szemtanúk: A nyugatnémet BND és a semleges Ausztria tűzpróbája",
    objectives: [
      "Bemutatja a Gehlen-szervezet 1956. áprilisi BND-vé alakulását és ausztriai/emigráns kikérdező hálózatát.",
      "Értékeli az 1955-ben semlegessé vált Ausztria (Staatspolizei, Gendarmerie, Vöröskereszt) kettős szerepét: humanitárius segítség és kémelhárítás.",
      "Megmagyarázza, miért dicsérte a CIA a semleges államok jelentéseinek tárgyilagosságát."
    ],
    facts: [
      "1956. április 1.: a Gehlen-szervezetből megalakul az NSZK hivatalos külső hírszerzése, a BND (Pullach). Budapesten 0 igazolt belföldi tisztjük volt.",
      "A BND a kitelepített dunai svábok (Donauschwaben) kapcsolataira és a nov. 4. után Ausztriába menekülő ~200 000 magyar szisztematikus kikérdezésére épített (határpontszám: 72, nov. 4. után: 92).",
      "Ausztria egyetlen évvel semlegessége kinyilvánítása után egyszerre fogadott be 200 000 menekültet, őrizte határát a szovjet harckocsikkal szemben, és fékezte a CIA/KGB titkos akcióit saját területén.",
      "A CIA (CSH p. III-24–26) elismerte: a semlegesek (Ausztria, Svájc, Svédország) jelentései „kevésbé elfogultak, higgadtabbak és kevésbé hisztérikusak” voltak a nyugati diplomatákéinál."
    ],
    primarySource: {
      cite: "CSH Vol. I (MORI 1203072), p. III-24–26",
      quote: "„A semleges jelentések általában kevésbé elfogultak... higgadtabbak és kevésbé hisztérikusak, mint a nyugati diplomaták és számos újságíró beszámolói.”",
      questions: [
        "Miért tudtak a semleges segélykonvojok pontosabb képet hozni, mint a lezárt nyugati követségek?",
        "Milyen kockázattal járt volna Ausztria számára, ha megengedi a CIA-nak a fegyveres határátlépést?"
      ]
    },
    timeline: [
      { min: "0–7'", phase: "Ráhangolás", activity: "A Hegyeshalom / Nickelsdorf határfolyosó fotójának és térképi dossziéjának megtekintése." },
      { min: "7–22'", phase: "Összehasonlítás", activity: "BND vs. Osztrák Staatspolizei & Semlegesek összevetése a 10D összehasonlítóban." },
      { min: "22–36'", phase: "Szerepjáték", activity: "Osztrák belügyminisztériumi válságstáb (1956. nov. 5.): hogyan kezeljük egyszerre a 200 000 menekültet, a szovjet határőrizetet és a határon dolgozó külföldi kémeket?" },
      { min: "36–45'", phase: "Összegzés", activity: "Konklúzió: miért magasabb a semlegesek pontossági (84) és ROI (85) mutatója a nyugati kémszolgálatokénál?" }
    ],
    assessment: "Érvelő bekezdés: Miért jelentett a semlegesség információs előnyt 1956 őszén?"
  },
  {
    num: 6,
    code: "ÓRA 06 / 12",
    grade: "11–12. évfolyam",
    duration: "45 perc",
    competency: "Hatalomtechnika & Katonai elemzés",
    title: "A szovjet gépezet: KGB, GRU, Jurij Andropov és Ivan Szerov — Tököltől a Forgószélig",
    objectives: [
      "Elkülöníti a KGB (politikai/elhárító) és a GRU (katonai felderítő) szerepét és erőforrásait 1956-ban.",
      "Követi a Kreml október 23. és november 4. közötti ingadozását, majd kemény döntését a Malin-jegyzetek alapján.",
      "Elemzi a megtévesztés (dezinformáció) szerepét: okt. 30-i nyilatkozat vs. nov. 3-i tököli csapda."
    ],
    facts: [
      "Jurij Andropov budapesti szovjet nagykövet (későbbi KGB-elnök és pártfőtitkár) riasztó táviratokkal győzte meg a Kremlt, miközben békés kivonulásról biztosította Nagy Imrét.",
      "Ivan Szerov hadseregtábornok, a KGB elnöke személyesen települt ki Tökölre, és nov. 3-án éjjel a csapatkivonási tárgyalások bankettjén tartóztatta le Maléter Pál honvédelmi minisztert.",
      "A KGB/GRU ~1 800 belföldi és ~2 000 külső dedikált FTE-vel, 17 szovjet hadosztállyal és 100%-os kényszerítő mandátummal rendelkezett.",
      "A KGB legnagyobb vakfoltja okt. 23–28. között az ideológiai torzítás volt: nem hitték el, hogy spontán munkás- és diákforradalommal állnak szemben."
    ],
    primarySource: {
      cite: "SZKP Elnökség — Malin-jegyzetek (1956. október 31., CWIHP)",
      quote: "Hruscsov: „Felül kell vizsgálni az értékelést, nem vonjuk ki a csapatokat Magyarországról és Budapestről, hanem kezdeményezést vállalunk a rend helyreállítására... Ha elmegyünk Magyarországról, az felbátorítja az amerikaiakat, angolokat, franciákat.”",
      questions: [
        "Hogyan változott meg a szovjet vezetés álláspontja okt. 30. és okt. 31. között (24 óra alatt)?",
        "Milyen szerepet játszott Szerov tököli akciója a magyar katonai ellenállás megbénításában?"
      ]
    },
    timeline: [
      { min: "0–7'", phase: "Ráhangolás", activity: "Térképi animáció: Záhony → Szolnok → Tököl → Budapest (Forgószél vektor)." },
      { min: "7–22'", phase: "Forráselemzés", activity: "Malin-jegyzetek (okt. 30. vs. okt. 31.) és a tököli letartóztatás kronológiája." },
      { min: "22–36'", phase: "KGB vs. GRU elemzés", activity: "Miért különítjük el a KGB-t (politikai megtévesztés, OO) és a GRU-t (17 hadosztály, katonai SIGINT)? Összevetés a 15-szolgálatos mátrixban." },
      { min: "36–45'", phase: "Reflektálás", activity: "Kérdés: hogyan lehetett egyszerre ideológiailag vak (okt. 23–28.) és operatíve elsöprő (nov. 3–28.) a KGB?" }
    ],
    assessment: "Strukturált idővonal: 5 kulcsdátum a szovjet beavatkozás előkészítésében (okt. 24., okt. 29., okt. 31., nov. 3., nov. 4.) forrásmegjelöléssel."
  },
  {
    num: 7,
    code: "ÓRA 07 / 12",
    grade: "11–12. évfolyam",
    duration: "45 perc",
    competency: "Intézménytörténet & Időbeli modellezés",
    title: "A magyar szolgálatok drámája: Az ÁVH U-görbéje, az MNVK-2 szakadása és a Nemzetőrség 5 napja",
    objectives: [
      "Elkülöníti az 1956-os három magyar biztonsági/felderítő struktúrát: ÁVH→BM, MNVK-2 (katonai) és Nemzetőrség/FHB.",
      "Elemzi a 4-fázisú időbeli pályagörbén az ÁVH összeomlását (okt. 28–30.) és KGB-irányítású újjáépülését (nov. 4+).",
      "Feltárja, hogyan változtak meg a magyar szolgálatok külföldi együttműködései 42 nap alatt."
    ],
    facts: [
      "Az ÁVH 1956. okt. 18-án maximális hazai beágyazottsággal (EBI 92) és KGB-tanácsadói irányítással bírt, de okt. 28-án Nagy Imre feloszlatta, okt. 30-án a Köztársaság téri ostrommal összeomlott.",
      "Az MNVK-2 (Magyar Néphadsereg Vezérkar 2. Csoportfőnökség — ~750 belföldi FTE) külön katonai felderítés volt, amely a GRU-val működött együtt, ám okt. 23. után belső lojalitási válság miatt kettészakadt.",
      "Okt. 28. és nov. 3. között Kopácsi Sándor (BP Rendőrség), Király Béla (Nemzetőrség) és Maléter Pál (HM) rövid életű, nagy legitimitású hazai rendészeti-felderítő koordinációt hozott létre (MÁV-együttműködéssel).",
      "Nov. 4. után a KGB közvetlenül újjászervezte a BM Politikai Nyomozó Főosztályt és megtisztította az MNVK-2-t, visszaállítva a KGB–BM–StB–Securitate blokk-együttműködést."
    ],
    primarySource: {
      cite: "ÁBTL szervezeti iratok & Nagy Imre okt. 28-i rádióbeszéde",
      quote: "„A kormány... a rend helyreállítása után egységes új állami rendőrséget szervez, és az Államvédelmi Hatóságot megszünteti.” (1956. október 28.)",
      questions: [
        "Miért nem volt elegendő a Nemzetőrség magas társadalmi támogatottsága (okt. 30–nov. 3.) a tököli csapda kivédéséhez?",
        "Hogyan alakult át az ÁVH→BM együttműködése a KGB-vel az I., II., III. és IV. fázisban?"
      ]
    },
    timeline: [
      { min: "0–8'", phase: "Ráhangolás", activity: "A #temporal-hungarian 4-fázisú pályagörbe közös értelmezése: miért U-alakú az ÁVH görbéje és miért fordított V-alakú a Nemzetőrségé?" },
      { min: "8–22'", phase: "Együttműködési mátrix", activity: "Az Együttműködési Mátrix végigkattintása Fázis I → II → III → IV sorrendben." },
      { min: "22–36'", phase: "Inkubátor szimuláció", activity: "A 2. forgatókönyv („Magyar Szolgálatok Törésvonala”) lefuttatása a Hálózati Harcoló Inkubátorban!" },
      { min: "36–45'", phase: "Reflektálás", activity: "Összefoglalás: mi a különbség a legitimációra épülő és a külső katonai erőre épülő állambiztonság között?" }
    ],
    assessment: "3-oszlopos összehasonlító elemzés (ÁVH→BM, MNVK-2, Nemzetőrség/FHB): kivel működött együtt okt. 20-án, nov. 1-jén és nov. 20-án?"
  },
  {
    num: 8,
    code: "ÓRA 08 / 12",
    grade: "11–12. évfolyam",
    duration: "45 perc",
    competency: "Közép-európai kontextus",
    title: "A keleti blokk gyűrűje: A csehszlovák StB, a román Securitate és a snagovi internálás",
    objectives: [
      "Elkülöníti a csehszlovák StB (északi határ, Felvidék) és a román Securitate (keleti határ, Erdély, Snagov) szerepét.",
      "Megérti a román vezetés (Gheorghiu-Dej) stratégiai célját: a totális lojalitás ára az 1958-as szovjet csapatkivonás volt.",
      "Feltárja a temesvári diáktüntetés (okt. 30.) és a magyar forradalom regionális kisugárzásának elfojtását."
    ],
    facts: [
      "A csehszlovák StB hermetikusan lezárta a Komárno–Pozsony–Kassa határszakaszt, és megelőző letartóztatásokkal fojtotta el a felvidéki magyar és szlovák diákok szolidaritását.",
      "A román Securitate 1956-ban ~13 155 tiszttel és ~5 600 polgári alkalmazottal (~18 755 fő, CNSAS) működött, kiterjedt kétnyelvű erdélyi hálózattal.",
      "1956. okt. 30-án Temesváron több ezer egyetemista tüntetett a magyar forradalom mellett; a Securitate és a hadsereg napok alatt letartóztatta a szervezőket.",
      "1956. nov. 23-tól a KGB és a Securitate közösen tartotta fogva és hallgatta le Nagy Imrét és társait a Bukarest melletti Snagovban."
    ],
    primarySource: {
      cite: "CNSAS (Bukarest) & Nagy Imre Snagovi jegyzetek (1956–57)",
      quote: "„A snagovi villában a román Securitate és a szovjet KGB közös ellenőrzése, rejtett mikrofonok és szigorú elszigetelés közepette készítették elő a budapesti vezetők politikai megtörését.”",
      questions: [
        "Miért félt jobban Prága és Bukarest a magyar forradalomtól, mint amennyire a nyugati fővárosok támogatták azt?",
        "Miben különbözött az StB és a Securitate feladata 1956 novemberében?"
      ]
    },
    timeline: [
      { min: "0–6'", phase: "Ráhangolás", activity: "A térképen a „Varsói Szerződés határzár” és a „Snagov elhurcolási útvonal” vektorok bekapcsolása." },
      { min: "6–22'", phase: "Szolgálat-összevetés", activity: "StB vs. Securitate fej-fej melletti elemzés a 15-szolgálatos összehasonlítóban (létszám, költség, EBI)." },
      { min: "22–36'", phase: "Forrásmunka", activity: "Temesvár és Felvidék 1956-os szolidaritási hulláma — miért lett a „dominóhatástól való félelem” döntő tényező?" },
      { min: "36–45'", phase: "Összegzés", activity: "A keleti blokk biztonsági együttműködésének térképes rögzítése." }
    ],
    assessment: "Rövid esszé: Hogyan segítette a Securitate és az StB a szovjet beavatkozás hátországát, és mit nyert ezzel Románia 1958-ban?"
  },
  {
    num: 9,
    code: "ÓRA 09 / 12",
    grade: "11–12. évfolyam",
    duration: "45 perc",
    competency: "Diplomáciatörténet & Etikai dilemmák",
    title: "Két tűz között: Tito, az UDBA és a budapesti jugoszláv nagykövetség drámája",
    objectives: [
      "Megérti Jugoszlávia különutas helyzetét (1948-as szakítás, Rajk-per, Vajdaság) és az UDBA magas magyarországi beágyazottságát (EBI 71).",
      "Elemzi Tito kettős játékát: szimpátia Nagy Imre reformjaival vs. a nov. 2–3-i brioni alku Hruscsovval.",
      "Rekonstruálja Nagy Imre menedékjogát (nov. 4–22.) és a KGB kapu előtti emberrablását."
    ],
    facts: [
      "Jugoszlávia 1948–55 között a Kominform-blokád miatt egzisztenciális okokból tartott fenn erős kétnyelvű UDBA-hálózatot Magyarország felé.",
      "1956. nov. 2–3.: Hruscsov titokban Brioniba repül Titóhoz; Tito beleegyezik a szovjet beavatkozásba és Kádár támogatásába, mert tart a többpárti demokrácia hatásától.",
      "1956. nov. 4. hajnalán Dalibor Soldatić jugoszláv nagykövet befogadja Nagy Imrét és ~40 társát (Dózsa György út 92/b).",
      "1956. nov. 22.: Kádár írásos menlevele ellenére Szerov KGB-tisztjei a nagykövetség kapuja előtt elfogják a buszt, és Nagy Imrét Snagovba hurcolják."
    ],
    primarySource: {
      cite: "CWIHP Jugoszláv Diplomáciai Iratok (Veljko Mićunović naplója, 1956. nov.)",
      quote: "„Tito egyetértett azzal, hogy be kell avatkozni, ha az ellenforradalom győzne, de ragaszkodott Kádárhoz Rákosi és Münnich helyett... A november 22-i elrablás súlyosan megsértette Jugoszlávia szuverenitását.”",
      questions: [
        "Miért tudott az UDBA pontosabban tájékozódni Budapesten (EBI 71), mint a CIA (EBI 14)?",
        "Miért nem tudta megakadályozni a jugoszláv nagykövetség a november 22-i KGB-akciót?"
      ]
    },
    timeline: [
      { min: "0–7'", phase: "Ráhangolás", activity: "A Dózsa György úti jugoszláv nagykövetség térképi pontjának és a Bajza utcai szovjet nagykövetség közelségének (pár száz méter!) vizsgálata." },
      { min: "7–22'", phase: "Diplomáciai dilemma", activity: "Brioni (nov. 2–3.) vs. Menedékjog (nov. 4.) vs. Emberrablás (nov. 22.) kronológiai láncolata." },
      { min: "22–36'", phase: "UDBA vs. KGB elemzés", activity: "Fej-fej melletti összehasonlítás a 10D mátrixban + a 6. inkubátor forgatókönyv bemutatása." },
      { min: "36–45'", phase: "Vita", activity: "Árulás vagy reálpolitikai kényszer volt-e Tito döntése?" }
    ],
    assessment: "Forráselemző feladat: Hasonlítsd össze az amerikai követség (Mindszenty menedékjoga — 15 évig tartott!) és a jugoszláv nagykövetség (Nagy Imre — 18 nap után elrabolva) kimenetelét!"
  },
  {
    num: 10,
    code: "ÓRA 10 / 12",
    grade: "11–12. évfolyam",
    duration: "45 perc",
    competency: "Médiatudatosság & Civil társadalom",
    title: "A sajtó és a MÁV távgépíró-hálózat: Miért verték meg a civilek a kémszolgálatokat?",
    objectives: [
      "Megérti az „információs paradoxont”: nulla kémköltségvetés mellett a MÁV és a sajtó adta a legpontosabb valós idejű képet.",
      "Elemzi a záhonyi–győri MÁV távgépíró-riasztás működését (okt. 29. 01:23).",
      "Értékeli a budapesti újságírók (Russell Jones, Marton Endre, Peter Fryer, Noel Barber) szerepét és a Pulitzer-díjas tudósításokat."
    ],
    facts: [
      "A CIA 1958-ban (CSH Vol. I, p. III-23) szó szerint elismerte: a MÁV vasutasok „akaratlanul is az egész időszak egyetlen szisztematikus hírszerző-megfigyelő és hírközlő hálózatát alkották”.",
      "1956. okt. 29. 01:23: a záhonyi állomásfőnök pontos szovjet csapatlétszámokat távgépírózott Nyíregyházán és Miskolcon át Győrbe.",
      "A budapesti sajtótudósítókról a CIA (p. III-26) azt írta: „érthető módon elviszik a pálmát” — Russell Jones (UP) 1957-ben Pulitzer-díjat kapott.",
      "A MÁV EBI-értéke 92/100, költség-hatékonysága (ROI) 99/100 — de fegyveres mandátuma 0%, így nov. 4-én a szovjet páncélosok elfoglalták az állomásokat."
    ],
    primarySource: {
      cite: "CSH Vol. I (MORI 1203072), p. III-23 [98. o.]",
      quote: "„A magyar vasutasok országszerte minden látható szervezeti irányítás nélkül, pusztán saját kezdeményezésükre távgépírózták tovább az információkat, különösen az orosz csapatmozgásokról...”",
      questions: [
        "Miért volt a MÁV távgépíró gyorsabb (94) és pontosabb (88), mint a CIA bécsi központja?",
        "Milyen határa volt a civil hálózatok erejének november 4. hajnalán?"
      ]
    },
    timeline: [
      { min: "0–8'", phase: "Ráhangolás", activity: "A MÁV forgalmi iroda illusztrációjának és a Záhony→Győr térképi vonalnak a megtekintése." },
      { min: "8–22'", phase: "Információs verseny", activity: "CIA vs. MÁV és Nemzetközi Sajtó összehasonlítása a Szimulátor „Tiszta Információs Érték” (Mandátum = 0%) módjában!" },
      { min: "22–36'", phase: "Médiakritikai feladat", activity: "Egy 1956-os sajtótudósítás (Peter Fryer / Russell Jones) vs. egy CIA-távirat összehasonlítása." },
      { min: "36–45'", phase: "Összegzés", activity: "A mai nyílt forrású hírszerzés (OSINT) előképe: hogyan előzte meg 1956-ban a civil OSINT a titkosszolgálatokat?" }
    ],
    assessment: "Összehasonlító prezentáció / vázlat: Miért nevezhetjük a MÁV vasutasokat és a budapesti sajtót a modern OSINT 1956-os előfutárának?"
  },
  {
    num: 11,
    code: "ÓRA 11 / 12",
    grade: "11–12. évfolyam · Matek–Töri integrált",
    duration: "45 perc",
    competency: "Kvantitatív gondolkodás & Adatértelmezés",
    title: "Beágyazottság, erőforrások és statisztika: Hogyan mérjük a történelmi hatékonyságot?",
    objectives: [
      "Értelmezi a 10-dimenziós operatív hatékonysági modellt (OEI), a Beágyazottsági Indexet (EBI) és az 55 pontos küszöböt.",
      "Átlátja a vásárlóerő-paritásos (PPP) 1956-os USD-költségbecslés és az FTE-szabványosítás logikáját és korlátait.",
      "Önállóan végez érzékenységvizsgálatot vitatható történészi feltevéseken a Parametrikus Szimulátorral."
    ],
    facts: [
      "Az EBI négy összetevőből áll: előzetes hálózat (0–30) + hozzáférés (0–25) + nyelv/kultúra (0–25) + sokkállóság (0–20).",
      "Az 55 pontos küszöb alatt lévő minden szolgálat (CIA 14, MI6 15, BND 21, SDECE 9) vakfolt-zónába került október 23. és november 4. között.",
      "A költség-összehasonlítás csak közös egységben (FTE + 1956 USD PPP / 2026 CPI ×11,6) értelmezhető, és minden becsléshez tartozik [min–max] sáv és A/B/C megbízhatósági fokozat.",
      "A súlyozási profil megválasztása (pl. Tiszta Információ vs. Hatalmi Kontroll vs. ROI) megváltoztatja a sorrendet — ettől lesz a modell átlátható és nem dogmatikus."
    ],
    primarySource: {
      cite: "Módszertani Kódex (D01–D10) & Parametrikus Szimulátor",
      quote: "OEI = Σ (w_k · S_k) / Σ w_k × f(EBI, μ) — ahol minden súly (w_k) és vitatható paraméter (RFE, T-54, PPP, időfázis) élőben módosítható.",
      questions: [
        "Melyik szolgálat ugrik a legnagyobbat felfelé, ha a „Tiszta Információs Érték” presetre váltasz, és miért?",
        "Miért elengedhetetlen a [min–max] bizonytalansági sáv feltüntetése a történelmi költségbecsléseknél?"
      ]
    },
    timeline: [
      { min: "0–8'", phase: "Ráhangolás", activity: "Az EBI vs. OEI szórásdiagram leolvasása: hol helyezkedik el a nyugati, keleti, magyar és civil klaszter?" },
      { min: "8–25'", phase: "Kvantitatív labor", activity: "A diákok 3 különböző súlyozással és 2 különböző PPP-értékkel kísérleteznek, felírva az 1–3. helyezett változását." },
      { min: "25–38'", phase: "Módszertani kritika", activity: "Csoportos „hibakeresés”: mit NEM tud mérni egy 0–100 index (pl. erkölcsi bátorság, egyéni tragédiák)?" },
      { min: "38–45'", phase: "Összegzés", activity: "A kvantitatív és kvalitatív történelemtudomány kiegészítő szerepe." }
    ],
    assessment: "1 oldalas adat-értelmezési jegyzőkönyv: válassz ki 2 vitatható paramétert, teszteld a szélsőértékeit, és indokold meg a saját súlyozásodat!"
  },
  {
    num: 12,
    code: "ÓRA 12 / 12",
    grade: "11–12. évfolyam · Záró szeminárium",
    duration: "45 perc (vagy 2×45 perc blokk)",
    competency: "Rendszergondolkodás & Szimuláció",
    title: "Szimulációs szeminárium: A Hálózati Harcoló Inkubátor és kontrafaktuális tesztek",
    objectives: [
      "Alkalmazza a 11 óra során megszerzett tudást a Hálózati Harcoló Inkubátor szimulátorban.",
      "Kontrafaktuális kísérletet tervez (pl. mi lett volna, ha a CIA 1954-től kiépít egy 25 fős budapesti hálózatot?) és 100× Monte Carlo futtatással kiértékeli.",
      "Számot ad tudásáról az E-Learning Tudásellenőző Rendszer zárótesztjében."
    ],
    facts: [
      "A kontrafaktuális („mi lett volna, ha”) elemzés csak akkor tudományos, ha szigorúan rögzített strukturális feltételek (pl. +50 EBI, +12 csomópont, 17 szovjet hadosztály változatlan ereje) mellett teszteli a következményeket.",
      "A 100 körös Monte Carlo szimuláció megmutatja: még egy előre kiépített, 25 fős nyugati hálózat is csak a tájékozottságot (és korai riasztást) javította volna drámaian — a 17 szovjet hadosztály katonai fölényét hírszerzési eszközökkel nem lehetett volna ellensúlyozni.",
      "A szövetségi együttműködés (KGB↔BM↔Securitate vs. Nemzetőrség↔MÁV) döntő szorzó a hálózatok túlélésében.",
      "Záró szintézis: 1956 hírszerzéstörténete a tényalapú forráskritika iskolapéldája."
    ],
    primarySource: {
      cite: "Hálózati Harcoló Inkubátor — 3. Forgatókönyv (Kontrafaktuális CIA teszt)",
      quote: "Kísérleti kérdés: Ha a CIA 1954-től kiépített volna egy 25 fős, +50 EBI-vel rendelkező budapesti hálózatot, hogyan változott volna a 42 napos hírhozam és a túlélési arány a KGB–BM elhárítással szemben?",
      questions: [
        "Mit mutat a 100 körös Monte Carlo statisztika az alaphelyzet (1. forgatókönyv) és a kontrafaktuális teszt (3. forgatókönyv) között?",
        "Miért marad meg a katonai-politikai aszimmetria még javított nyugati hírszerzés esetén is?"
      ]
    },
    timeline: [
      { min: "0–5'", phase: "Feladatkiadás", activity: "A diákok 3 fős kutatócsoportokban megnyitják az incubator.html oldalt." },
      { min: "5–20'", phase: "Inkubátor kísérlet", activity: "Az 1., 2. (Magyar Szolgálatok) és 3. (Kontrafaktuális CIA) forgatókönyv lefuttatása + 100× Monte Carlo eredmények rögzítése." },
      { min: "20–32'", phase: "Záró tudásellenőrzés", activity: "Az elearning.html Nagy Vizsgaszimulátor (12 kérdéses gyors mód vagy teljes vizsga) kitöltése." },
      { min: "32–45'", phase: "Konferencia-zárás", activity: "Csoportos beszámolók és a kurzus tanulságainak összegzése." }
    ],
    assessment: "Záró értékelés: Inkubátor JSON-export elemzése + legalább 75%-os eredmény az E-Learning Tudásellenőző Rendszerben (nyomtatható tanúsítvánnyal)."
  }
];
