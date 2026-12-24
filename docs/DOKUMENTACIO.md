# Operatív felderítés 1956? (v3.1) — Teljes Műszaki, Módszertani és Pedagógiai Dokumentáció

**Élő oldal:** [https://ngdgabi.github.io/hungary-1956-intelligence-map/](https://ngdgabi.github.io/hungary-1956-intelligence-map/)

---

## 1. Platform-áttekintés (6 önálló modul)

| Modul | URL / Fájl | Fő funkció |
| :--- | :--- | :--- |
| **Fő Dosszié & Szimulátor** | `index.html` | 22-helyszínes Leaflet térkép, 10D Mérőszám-kódex, EBI, 4-fázisú magyar időmodell, Parametrikus Vitaszimulátor, 15-szolgálatos FTE/PPP mátrix, 18-kérdéses FAQ, 9 nyelv |
| **Hálózati Harcoló Inkubátor** | `incubator.html` | 2–4 hálózat élő Canvas-ütköztetése 42 napon át, történelmi sokkok, szövetségi bónuszok, 100× Monte Carlo statisztika, JSON export |
| **12 Középiskolás Óraterv** | `lessons.html` | 12 × 45 perces NAT-kompatibilis tanári forgatókönyv, levéltári tényanyag, forrásrészletek, nyomtatható PDF nézet |
| **E-Learning & Tudásellenőrző** | `elearning.html` | 6 modul, 12 villámkártya, 10 Forráskritikai Detektív eset, 24 kérdéses vizsgaszimulátor (1–5 érdemjegy), localStorage mentés, nyomtatható igazolás |
| **Tudományos Publikáció** | `publication.html` | Teljes folyóirat-szintű tanulmány (HU+EN absztrakt, 15-szolgálatos tábla, APA 7 & BibTeX, print-PDF) |
| **Webes Dokumentáció** | `documentation.html` | Teljes műszaki és módszertani kézikönyv |

---

## 2. Adatmodell (`js/metrics-data.js`)

Mind a **15 szolgálat / információs szereplő** külön objektumként szerepel (`window.INTEL1956_METRICS.services`), összevonás nélkül:
- **Nyugati (4):** `cia`, `mi6`, `bnd`, `sdece`
- **Keleti Blokk külső (4):** `kgb`, `gru`, `stb`, `securitate`
- **Magyar Szolgálatok (3):** `avh` (ÁVH→BM), `mnvk2` (MNVK-2 Katonai Felderítés), `nemzetorseg` (Forradalmi Honvédelmi Bizottmány & Nemzetőrség)
- **Semleges & Regionális (2):** `udba`, `austria_neutral`
- **Civil / Nyílt (2):** `intl_press`, `mav_radio`

Minden szolgálati rekord tartalmazza:
- `ebi`: `{ preNet (0–30), access (0–25), cultureLang (0–25), shockResilience (0–20) }`
- `scores`: 10 dimenzió (`humint`, `embeddedness`, `lang`, `sigint`, `mobility`, `border`, `mandate`, `speed`, `accuracy`, `efficiency`)
- `phaseOverrides`: 4 időfázis (`p1` okt. 18–22, `p2` okt. 23–29, `p3` okt. 30–nov. 3, `p4` nov. 4–28)
- `resources`: `inCountryFte`, `externalFte`, `cost1956UsdK` (`low/mid/high` + módszertani indoklás), `confidence` (`A`/`B`/`C`)
- `standingInterest`: állandó 1945–56 geopolitikai okok + előzetes hálózati teszt + levéltári hivatkozások
- `networkBlueprint`: Inkubátor csomópont-, rejtőzködés-, rejtjel- és elhárítási paraméterek

A magyar szolgálatok időbeli együttműködéseit a `window.INTEL1956_METRICS.hungarianCooperations` tömb modellezi 7 kulcspárra és mind a 4 fázisra.

---

## 3. Vizuális és Design Rendszer (Refero-alapú)

- **Elsődleges alap (Anduril):** `#000000` (Black Stage), `#010101` (Ink), `#f1f0ea` (Warm Paper), `#8e9291` (Steel), `#505544` (Field Olive), `2px` éles sarokkerekítés, `Inter Tight` + `IBM Plex Mono`.
- **Másodlagos részletek:** Amini (`#861d2c` rubrikák/riasztások, `#ffc83c` aktív jelölők), Palantir (operator console keretezés a Szimulátorhoz és az Inkubátorhoz), Hex (meleg papíralapú olvasási felület a 12 Óratervhez, az E-Learninghez és a Publikációhoz).
- **Egyedi generált vizuális anyagok (`assets/`):** `hero-budapest.jpg`, `vienna-station.jpg`, `border-corridor.jpg`, `danube-nov4.jpg`, `ops-briefing.jpg`, `incubator-warroom.jpg`, `classroom-seminar.jpg`, `railway-teletype.jpg`, `publication-archive.jpg`.

---

## 4. Helyi futtatás és GitHub Pages frissítés

```bash
cd hungary-1956-intelligence-map
python3 -m http.server 8080
# Megnyitás: http://localhost:8080/
```

A `main` ágra való `git push` automatikusan frissíti a GitHub Pages önálló oldalt (`https://ngdgabi.github.io/hungary-1956-intelligence-map/`).
