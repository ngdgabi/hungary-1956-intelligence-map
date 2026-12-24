// ============================================================================
// DECLASSIFIED INTELLIGENCE DATASET — HUNGARY (18 OCT – 28 NOV 1956)
// Primary Source: CIA Clandestine Services History, "The Hungarian Revolution
// and Planning for the Future, 23 October – 4 November 1956", Vol. I of II
// (MORI DocID: 1203072, written Jan 1958, approved for release Mar 2005)
// Published by National Security Archive (GWU), NSAEBB No. 206.
// ============================================================================

window.DOSSIER_DATA = {
  phases: [
    {
      id: "all",
      code: "ALL PHASES",
      range: "18 OCT – 28 NOV 1956",
      title: "Complete 42-Day Intelligence Footprint",
      summary:
        "Full declassified spatial picture across pre-uprising baseline, revolutionary peak, Soviet suppression, and post-November 4 refugee exploitation. Shows the stark asymmetry between Western diplomatic/border observation and the Soviet KGB/GRU military apparatus."
    },
    {
      id: "p1",
      code: "PHASE I",
      range: "18 OCT – 22 OCT 1956",
      title: "Baseline: Zero Undercover Network",
      summary:
        "Hungary sat at next-to-lowest priority on the CIA target list. Vienna Base had no Hungarian Operations Section and zero Hungarian-speaking case officers. Inside Budapest, sole officer Géza Katona spent ~95% of his time on routine diplomatic cover chores."
    },
    {
      id: "p2",
      code: "PHASE II",
      range: "23 OCT – 29 OCT 1956",
      title: "Outbreak, Radio Silence & Non-Intervention Ukase",
      summary:
        "CIA was completely blindsided on Oct 23. HQ sent three unanswered cables (Oct 24–26) before Vienna's first full report on Oct 27. On Oct 28, HQ strictly ordered information collection only and barred U.S. weapons or anything suggesting intervention. At 01:23 on Oct 29, fresh Soviet units crossed at Záhony."
    },
    {
      id: "p3",
      code: "PHASE III",
      range: "30 OCT – 03 NOV 1956",
      title: "7 Border Speakers, 2 Contract Agents & The Tököl Trap",
      summary:
        "By Oct 31 Vienna assembled ~7 non-staff Hungarian speakers for ad-hoc border probes; 2 contract agents entered Hungary briefly. On Nov 2 a TDY CIA communicator reached the Budapest Legation. MÁV railway stationmasters teletyped Soviet troop counts from Záhony to Győr, while KGB Chief Serov sprang the Nov 3 arrest trap at Tököl."
    },
    {
      id: "p4",
      code: "PHASE IV",
      range: "04 NOV – 28 NOV 1956",
      title: "Operation Whirlwind, Asylum & Refugee Pivot",
      summary:
        "Soviet armored divisions crushed resistance at dawn on Nov 4. Cardinal Mindszenty entered the U.S. Legation; Imre Nagy took refuge at the Yugoslav Embassy (abducted by KGB on Nov 22). By Nov 6, CIA shifted completely to debriefing fleeing refugees in Austria. 'And that was that.' (CSH Vol. I, p. III-21)"
    }
  ],

  categories: {
    official_cover: {
      label: "In-Country Official Cover / Diplomatic",
      short: "Official Cover",
      color: "#ffc83c",
      stroke: "#000000"
    },
    external_west: {
      label: "External / Cross-Border Western Hub",
      short: "External Hub",
      color: "#d8d8d4",
      stroke: "#000000"
    },
    border_contact: {
      label: "Impromptu Border / Rail / Rebel Radio",
      short: "Border / Rail",
      color: "#8ea077",
      stroke: "#000000"
    },
    soviet_apparatus: {
      label: "Soviet KGB / GRU / Military Apparatus",
      short: "Soviet KGB/GRU",
      color: "#b8293d",
      stroke: "#ffffff"
    },
    blind_spot: {
      label: "Western Intelligence Blind Spot",
      short: "Blind Spot",
      color: "#565654",
      stroke: "#f1f0ea"
    }
  },

  locations: [
    {
      id: "us-legation-budapest",
      name: "U.S. Legation — CIA Budapest Base",
      city: "Budapest V (Szabadság tér 12)",
      country: "USA",
      countryName: "United States",
      service: "CIA / U.S. Dept. of State",
      category: "official_cover",
      coords: [47.5034, 19.0510],
      phases: ["p1", "p2", "p3", "p4"],
      undercoverCount: "1 Resident (Official Cover) + 1 TDY Commo (Nov 2)",
      languageStatus: "1 Fluent Hungarian (Géza Katona)",
      coverageRating: "Localized / Sporadic",
      dateActive: "18 Oct – 28 Nov 1956",
      citation: "NSAEBB 206; MORI DocID 1203073; CSH Vol. I, pp. III-26–27 [101–102]",
      quote:
        "Reporting from the American Legation was at best sporadic and laced with premature analysis and assumptions (of the sort that diplomats feel their government stands in need of).",
      details:
        "Géza Katona was the sole Hungarian-speaking CIA officer stationed inside Hungary across 1950–1957, operating under Foreign Service diplomatic cover. Pre-crisis he spent ~95% of his time on routine cover chores (stationery, mail, administration) and ran zero active clandestine networks. Overwhelmed by walk-in visitors and TELEX failure after Oct 23, he was reinforced only on Nov 2 by a temporary-duty (TDY) CIA communicator. Incoming U.S. Minister Edward T. Wailes arrived Nov 2 alongside Chargé d'Affaires N. Spencer Barnes; on Nov 4 the Legation granted asylum to Cardinal József Mindszenty."
    },
    {
      id: "cia-vienna-base",
      name: "CIA Vienna Base (Primary Regional Hub)",
      city: "Vienna, Austria",
      country: "USA",
      countryName: "United States",
      service: "CIA Clandestine Services",
      category: "external_west",
      coords: [48.2082, 16.3738],
      phases: ["p1", "p2", "p3", "p4"],
      undercoverCount: "0 Case Officers w/ Hungarian (Oct 23) → ~7 Ad-Hoc Speakers (Oct 31)",
      languageStatus: "0 Case Officers (Oct 23); 1 Roster Agent (Non-Hungarian Target)",
      coverageRating: "External Hub — Border Probes Only",
      dateActive: "18 Oct – 28 Nov 1956",
      citation: "CSH Vol. I (MORI 1203072), pp. III-1–6, III-15–21 [76–81, 90–96]",
      quote:
        "On 23 October there was no Hungarian Operations Section... and there were no Hungarian speakers among the case officers. At no time in the period 23 October – 4 November... did we have anything that could or should have been mistaken for an intelligence operation.",
      details:
        "Tasked with regional coverage, Vienna Base was completely blindsided. Official-cover staff were prohibited from approaching the Austro-Hungarian border, forcing the station to assemble a makeshift pool of 'seven or so' non-staff Hungarian speakers by Oct 31 who commuted back and forth to safehouses. From Oct 26–Nov 4 only two contract agents actually crossed into Hungary. On Nov 6 Vienna shifted formally to refugee debriefing."
    },
    {
      id: "uk-legation-budapest",
      name: "British Legation (SIS / Military Attaché)",
      city: "Budapest V (Harmincad utca 6)",
      country: "UK",
      countryName: "United Kingdom",
      service: "MI6 (SIS) / British Foreign Office",
      category: "official_cover",
      coords: [47.4981, 19.0507],
      phases: ["p1", "p2", "p3", "p4"],
      undercoverCount: "0 Undercover Network; 1–2 Diplomatic/Attaché Officers",
      languageStatus: "Limited / Local Interpreters",
      coverageRating: "Central Budapest Observation + T-54 Coup",
      dateActive: "18 Oct – 28 Nov 1956",
      citation: "CSH Vol. I, p. III-25 [100]; British Legation Dispatches (Sir Leslie Fry)",
      quote:
        "Their coverage was negligible and... they were in the same position as ourselves as a result of the lack of previous planning.",
      details:
        "Headed by Minister Sir Leslie Fry. Although MI6 lacked an active Hungarian undercover network and London was consumed by the simultaneous Suez Crisis (Oct 29 – Nov 7), Military Attaché Lt. Col. James Cowley scored a celebrated technical-intelligence coup when Hungarian fighters drove a captured Soviet T-54 tank onto the legation grounds, allowing Cowley to measure its glacis armor and 100mm gun — directly spurring NATO's Royal Ordnance L7 105mm tank gun."
    },
    {
      id: "french-legation-budapest",
      name: "French Legation (Diplomatic / SDECE Liaison)",
      city: "Budapest VI (Lendvay utca 27)",
      country: "FR",
      countryName: "France",
      service: "SDECE / Ministère des Affaires Étrangères",
      category: "official_cover",
      coords: [47.5126, 19.0757],
      phases: ["p1", "p2", "p3", "p4"],
      undercoverCount: "0 Confirmed Undercover Operatives",
      languageStatus: "Diplomatic Staff Only",
      coverageRating: "Minimal (Diverted by Suez Crisis)",
      dateActive: "18 Oct – 28 Nov 1956",
      citation: "CSH Vol. I, p. III-25 [100]; Cold War Archival Consensus",
      quote:
        "Their few representatives... contributed correspondingly less information than our own.",
      details:
        "France's SDECE possessed no pre-positioned Hungarian-speaking underground network inside Budapest. Like Britain, French strategic intelligence and military command were overwhelmingly preoccupied with Operation Musketeer in Egypt during late October and early November 1956."
    },
    {
      id: "yugoslav-embassy-budapest",
      name: "Yugoslav Embassy (UDBA Liaison & Nagy Asylum)",
      city: "Budapest VI (Dózsa György út 92/b)",
      country: "YU",
      countryName: "Yugoslavia",
      service: "UDBA / Yugoslav Diplomatic Mission",
      category: "official_cover",
      coords: [47.5150, 19.0785],
      phases: ["p1", "p2", "p3", "p4"],
      undercoverCount: "Diplomatic & UDBA Liaison Staff (Bilingual)",
      languageStatus: "Serbo-Croatian & Hungarian Fluency",
      coverageRating: "High Political Access (Nagy Circle)",
      dateActive: "18 Oct – 28 Nov 1956",
      citation: "NSAEBB / CWIHP Yugoslav Diplomatic Records",
      quote:
        "Prime Minister Imre Nagy and ~40 associates entered political asylum here at dawn on November 4, remaining until KGB officers abducted them outside the gate on November 22.",
      details:
        "Led by Ambassador Dalibor Soldatić, Yugoslavia's mission maintained closer political contact with Reform-Communist circles around Imre Nagy than any Western embassy. On Nov 4 it sheltered Nagy and his entourage; despite written safe-conduct guarantees from Kádár, Soviet KGB agents under Ivan Serov seized Nagy's bus immediately upon departure on November 22, 1956."
    },
    {
      id: "soviet-embassy-budapest",
      name: "Soviet Embassy (Amb. Yuri Andropov)",
      city: "Budapest VI (Bajza utca 35)",
      country: "USSR",
      countryName: "Soviet Union",
      service: "MID / KGB Political Coordination",
      category: "soviet_apparatus",
      coords: [47.5136, 19.0715],
      phases: ["p1", "p2", "p3", "p4"],
      undercoverCount: "Full Diplomatic & KGB Residency Apparatus",
      languageStatus: "Russian + Bilingual Hungarian/ÁVH Interpreters",
      coverageRating: "Comprehensive Political & Crisis Reporting",
      dateActive: "18 Oct – 28 Nov 1956",
      citation: "Soviet Presidium / Malin Notes; NSAEBB 206 Context",
      quote:
        "Ambassador Yuri Andropov fed urgent alarmist cables to the Kremlin while assuring Imre Nagy of Moscow's peaceful withdrawal intentions as tanks encircled the capital.",
      details:
        "Future KGB Chairman and Soviet General Secretary Yuri Andropov ran the primary political nerve center in Budapest. While initially shocked by the spontaneous collapse of the Hungarian Workers' Party and ÁVH on Oct 23–28, Andropov coordinated closely with Presidium envoys Mikoyan and Suslov and KGB Chief Ivan Serov to orchestrate Operation Whirlwind."
    },
    {
      id: "tokol-soviet-hq",
      name: "Tököl Soviet Military HQ (KGB Chief Ivan Serov)",
      city: "Tököl Airfield, Csepel Island",
      country: "USSR",
      countryName: "Soviet Union",
      service: "KGB Chairman Gen. Ivan Serov / Soviet Army",
      category: "soviet_apparatus",
      coords: [47.3396, 18.9675],
      phases: ["p2", "p3", "p4"],
      undercoverCount: "Dozens–Hundreds of KGB Counterintelligence & GRU Officers",
      languageStatus: "Russian + Hungarian Liaison / Bilingual Officers",
      coverageRating: "Total Operational Control (Nov 3–28)",
      dateActive: "24 Oct – 28 Nov 1956",
      citation: "KGB Reports to CPSU Presidium (Serov, Oct–Nov 1956)",
      quote:
        "On the night of 3 November, KGB Chairman Army Gen. Ivan Serov personally burst into the Tököl withdrawal-negotiation banquet to arrest Hungarian Defense Minister Gen. Pál Maléter.",
      details:
        "Dispatched directly from Moscow, KGB Chief Ivan Serov established command alongside Soviet Special Corps leadership. Unlike Western services with virtually zero in-country networks, the Soviet KGB/GRU fielded dedicated Special Departments (OO) across invading divisions, executing mass arrests, decapitating Hungarian military leadership at Tököl, and directing the Nov 22 kidnapping of Imre Nagy."
    },
    {
      id: "hegyeshalom-nickelsdorf",
      name: "Hegyeshalom / Nickelsdorf Border Corridor",
      city: "Austro-Hungarian Highway 1 Crossing",
      country: "NEUTRAL",
      countryName: "Austria / International Border",
      service: "CIA Border Speakers · Austrian Police · Western Press · Red Cross",
      category: "border_contact",
      coords: [47.9214, 17.1319],
      phases: ["p2", "p3", "p4"],
      undercoverCount: "0 Undercover In-Country; ~7 Rotating CIA Border Speakers + Neutrals",
      languageStatus: "Hungarian / German / English",
      coverageRating: "Primary Eyewitness & Refugee Funnel",
      dateActive: "25 Oct – 28 Nov 1956",
      citation: "CSH Vol. I (MORI 1203072), pp. III-6–10, III-22–23 [81–85, 97–98]",
      quote:
        "We were only one of many parties trying to work the border among hordes of Western observers, newsmen, Austrian welfare people, tourists, agents of other intelligence services...",
      details:
        "The chaotic main artery between Vienna and Budapest. CIA's makeshift Hungarian-speaking border probes competed directly with journalists, Austrian welfare workers, and foreign liaison officers to interview hurried supply-truck drivers and border-dwellers. CSH Vol. I explicitly noted that Western journalists streaming down this road into Budapest 'understandably take the prize' for capital reporting — and after Nov 4, over 200,000 refugees poured across Austria's Burgenland border."
    },
    {
      id: "sopron-contact",
      name: "Sopron Border Contact & Radio Monitor",
      city: "Sopron, Western Hungary (Border)",
      country: "HU_SOURCE",
      countryName: "Hungary (Spontaneous Contact)",
      service: "Local Revolutionary Council / Border Contact",
      category: "border_contact",
      coords: [47.6817, 16.5845],
      phases: ["p2", "p3"],
      undercoverCount: "0 CIA Officers; 1-Time Impromptu Border Contact",
      languageStatus: "Native Hungarian",
      coverageRating: "Good Local + 4th-Hand Northeast Relay",
      dateActive: "29 Oct – 03 Nov 1956",
      citation: "CSH Vol. I (MORI 1203072), pp. III-9, III-30 [84, 105]",
      quote:
        "A radio operator in Sopron (near the border) reported he had picked up the rebel radio at Nyíregyháza calling for help against the Third Soviet Army which had crossed at 0123 hours on 29 October at Záhony. (Nota bene: We picked this up fourth-hand.)",
      details:
        "One of the five western towns explicitly listed in CSH Vol. I (p. III-9) where CIA border personnel made impromptu contacts between Oct 30 and Nov 3. Sopron contacts requested radios and arms (which HQ prohibited) and relayed the crucial fourth-hand radio warning of fresh Soviet divisions entering northeastern Hungary."
    },
    {
      id: "koszeg-contact",
      name: "Kőszeg Border Contact Point",
      city: "Kőszeg, Vas County (Border)",
      country: "HU_SOURCE",
      countryName: "Hungary (Spontaneous Contact)",
      service: "District Revolutionary Council Liaison",
      category: "border_contact",
      coords: [47.3892, 16.5410],
      phases: ["p3"],
      undercoverCount: "0 CIA Officers; Impromptu Cross-Border Contact",
      languageStatus: "Native Hungarian",
      coverageRating: "Fair Local Transdanubian Eyewitness",
      dateActive: "30 Oct – 03 Nov 1956",
      citation: "CSH Vol. I (MORI 1203072), pp. III-7, III-9 [82, 84]",
      quote:
        "Proposition c: return to Koeszeg and bring back member of district council... As it turned out, although there were plans with some contacts from inside to meet again, no repeated meetings took place with the same person during the period 23 October to 4 November.",
      details:
        "Directly adjacent to the Austrian frontier. One of the 4–5 impromptu border contacts who offered to bring a local district council representative out for liaison. Like every other ad-hoc plan, no second meeting ever occurred before Soviet armor closed the border on November 4."
    },
    {
      id: "szentgotthard-contact",
      name: "Szentgotthárd Southern Border Contact",
      city: "Szentgotthárd, Vas County (Border)",
      country: "HU_SOURCE",
      countryName: "Hungary (Spontaneous Contact)",
      service: "Local Border Town Contact",
      category: "border_contact",
      coords: [46.9529, 16.2738],
      phases: ["p3"],
      undercoverCount: "0 CIA Officers; Impromptu One-Time Contact",
      languageStatus: "Native Hungarian",
      coverageRating: "Local Southwest Border Area Only",
      dateActive: "30 Oct – 03 Nov 1956",
      citation: "CSH Vol. I (MORI 1203072), p. III-9 [84]",
      quote:
        "For the record, our main contacts were with people picked up at various border points from the following places: KOESZEG, SZENTGOTTHARD, SOPRON, GYOR and VESZPREM.",
      details:
        "Southernmost of the three frontier towns immediately touching Austria where Vienna's rotating Hungarian-speaking probes encountered local revolutionary figures seeking Western news, medical supplies, and communication links."
    },
    {
      id: "gyor-council",
      name: "Győr Revolutionary Council & Rail Relay",
      city: "Győr (~50 km from Austrian Border)",
      country: "HU_SOURCE",
      countryName: "Hungary (Transdanubian National Council)",
      service: "Free Radio Győr · MÁV Rail Teletype Relay",
      category: "border_contact",
      coords: [47.6875, 17.6504],
      phases: ["p2", "p3"],
      undercoverCount: "0 CIA Resident Officers; Cross-Border Couriers Only",
      languageStatus: "Native Hungarian",
      coverageRating: "High Western Coverage + Relayed NE Troop Data",
      dateActive: "27 Oct – 03 Nov 1956",
      citation: "CSH Vol. I (MORI 1203072), pp. III-9, III-16, III-19, III-30–31 [84, 91, 94, 105–106]",
      quote:
        "On 30 and 31 October revolutionaries from Győr reported to [CIA] at the border extensive information on Russian military movements in the Northeast corridor (Záhony–Nyíregyháza) which had been received at Győr via the railway teletype system.",
      details:
        "Revolutionary capital of Transdanubia. Rebels captured the local radio station (reported in Vienna's Oct 27 cable) and asked CIA border probes for radios, arms, and a powerful border transmitter to rebroadcast fragmented Hungarian rebel stations. Crucially, Győr couriers delivered exact MÁV railroad teletype counts of fresh Soviet divisions entering Hungary."
    },
    {
      id: "veszprem-contact",
      name: "Veszprém Signals Contact (~100 km Inland)",
      city: "Veszprém, Central Transdanubia",
      country: "HU_SOURCE",
      countryName: "Hungary (Spontaneous Contact)",
      service: "Local Revolutionary Council Signals Offer",
      category: "border_contact",
      coords: [47.0933, 17.9115],
      phases: ["p3"],
      undercoverCount: "0 CIA Officers; Farthest Ad-Hoc Contact",
      languageStatus: "Native Hungarian",
      coverageRating: "Single Impromptu Proposal — Unexecuted",
      dateActive: "30 Oct – 03 Nov 1956",
      citation: "CSH Vol. I (MORI 1203072), p. III-9 [84]",
      quote:
        "Veszprem [is] about 100 kilometers [from the border]... Proposition d: send out trained signals men for briefing by us (Veszprem).",
      details:
        "Marked the farthest inland reach of CIA's improvised border contacts during the entire revolution. Local activists proposed dispatching trained Hungarian signals operators out to Austria for wireless-telegraphy (W/T) briefing by CIA — an initiative overtaken by the Nov 4 Soviet assault before signal plans or a W/T trainer ever arrived."
    },
    {
      id: "miskolc-blind-spot",
      name: "Miskolc & Borsod — Free Radio / CIA Blind Spot",
      city: "Miskolc, Northeast Hungary",
      country: "HU_SOURCE",
      countryName: "Hungary (Workers' Council)",
      service: "Free Radio Miskolc (Zero Foreign Operatives)",
      category: "blind_spot",
      coords: [48.1035, 20.7784],
      phases: ["p2", "p3", "p4"],
      undercoverCount: "0 Western Operatives",
      languageStatus: "Monitored Remotely via RFE Shortwave Only",
      coverageRating: "BLIND SPOT (No Inside Sources)",
      dateActive: "24 Oct – 04 Nov 1956",
      citation: "CSH Vol. I (MORI 1203072), pp. III-16, III-29–30 [91, 104–105]",
      quote:
        "At many points, especially Miskolc, where the most blatant and courageous of the free revolutionary radios was located, the coming treachery of the Russians seemed to be foreseen.",
      details:
        "CIA admitted in 1958 it had zero inside assets in industrial Borsod County and missed vital political realities — such as Borsod sending a delegation to Imre Nagy that agreed to drop talk of an independent rival government. All CIA awareness of Miskolc came from rebel radio monitoring."
    },
    {
      id: "nyiregyhaza-warning",
      name: "Nyíregyháza — Rebel Radio & MÁV Rail Node",
      city: "Nyíregyháza, Northeast Corridor",
      country: "HU_SOURCE",
      countryName: "Hungary (MÁV Stationmasters & Rebel Radio)",
      service: "Spontaneous MÁV Railway Teletype / Rebel Radio",
      category: "blind_spot",
      coords: [47.9554, 21.7167],
      phases: ["p2", "p3", "p4"],
      undercoverCount: "0 Western Operatives",
      languageStatus: "Hungarian Rail Teletype & Shortwave",
      coverageRating: "BLIND SPOT — Received 4th-Hand",
      dateActive: "29 Oct – 04 Nov 1956",
      citation: "CSH Vol. I (MORI 1203072), pp. III-23, III-30–31 [98, 105–106]",
      quote:
        "Hungarian railroaders all over the country, without any apparent organizational direction, but simply on their own initiative, teletyped information, especially on Russian troop movements... and inadvertently constituted the one systematic combination of intelligence observer and communications facility available during the whole period.",
      details:
        "Critical eastern intelligence choke point. While Western spy agencies lacked a single operative in Eastern Hungary, Nyíregyháza's rebel radio broadcast desperate warnings of invading Soviet columns on Oct 29, and local MÁV stationmasters wired exact unit counts west to Győr."
    },
    {
      id: "zahony-crossing",
      name: "Záhony — Soviet Third Army Entry Point",
      city: "Záhony (USSR–Hungary Border Bridge)",
      country: "USSR",
      countryName: "Soviet Union / Hungary Border",
      service: "Soviet Military Columns & MÁV Stationmaster",
      category: "soviet_apparatus",
      coords: [48.4044, 22.1778],
      phases: ["p2", "p3", "p4"],
      undercoverCount: "0 Western Operatives; Massive Soviet/KGB Invasion Axis",
      languageStatus: "Reported via Hungarian MÁV Teletype",
      coverageRating: "WESTERN BLIND SPOT — Soviet Entry Corridor",
      dateActive: "29 Oct – 28 Nov 1956",
      citation: "CSH Vol. I (MORI 1203072), pp. III-30–31 [105–106]",
      quote:
        "The Third Soviet Army... crossed the Soviet/Hungarian border at 0123 hours on 29 October at Záhony... Stationmasters described in exact numbers and exact directions the movements of Russian troops, leaving little doubt of what was about to happen.",
      details:
        "The railhead over the Tisza River where fresh Soviet armored and mechanized divisions poured into Hungary beginning at 01:23 on Oct 29. Despite clear eyewitness rail-teletype figures reaching Vienna via Győr on Oct 30–31, CIA analysts later confessed it was 'the extreme of wishful blindness' to assume the Soviets were merely covering a withdrawal."
    },
    {
      id: "szolnok-kadar-hq",
      name: "Szolnok — Soviet Forward Command & Kádár Broadcast",
      city: "Szolnok, Great Hungarian Plain",
      country: "USSR",
      countryName: "Soviet Union",
      service: "Soviet Army / KGB Political Directorate",
      category: "soviet_apparatus",
      coords: [47.1731, 20.1992],
      phases: ["p3", "p4"],
      undercoverCount: "Soviet Command & KGB Political Officers",
      languageStatus: "Russian & Hungarian Regime Apparatus",
      coverageRating: "Soviet Staging Center (Nov 4–28)",
      dateActive: "03 Nov – 28 Nov 1956",
      citation: "NSAEBB / Soviet Archival Chronology (Nov 4, 1956)",
      quote:
        "At dawn on 4 November, the Moscow-backed 'Hungarian Revolutionary Worker-Peasant Government' under János Kádár broadcast its proclamation from Soviet-held Szolnok.",
      details:
        "Key Tisza crossing and Soviet airbase southeast of Budapest used as the operational springboard for Operation Whirlwind and the installation of the Kádár counter-government, backed by Soviet KGB advisors reorganizing internal security."
    },
    {
      id: "munich-rfe-bnd",
      name: "Munich / Pullach — RFE Monitoring & BND HQ",
      city: "Munich & Pullach, West Germany",
      country: "DE",
      countryName: "West Germany / U.S.-Funded RFE",
      service: "Radio Free Europe (CIA-Funded) · West German BND",
      category: "external_west",
      coords: [48.1351, 11.5820],
      phases: ["p1", "p2", "p3", "p4"],
      undercoverCount: "0 In-Country Undercover Agents (External Radio & Émigré Hub)",
      languageStatus: "High Hungarian Monitoring & Broadcast Fluency",
      coverageRating: "Superb Radio Monitoring; Zero Field Clandestine Ops",
      dateActive: "18 Oct – 28 Nov 1956",
      citation: "CSH Vol. I (MORI 1203072), p. III-24 [99]; RFE Griffith Review",
      quote:
        "RFE with its highly efficient and technically superb radio-monitoring service was able to pick up, record and analyze... For the record, it should be stated that this was the only source of intelligence reports put out by RFE during the time of the revolution proper.",
      details:
        "Located in Munich's Englischer Garten (RFE) and nearby Pullach (West Germany's newly formalized BND, formerly the Gehlen Organization). RFE monitored and rebroadcast Hungarian provincial rebel stations, while BND collected émigré and refugee debriefings — neither possessed an operational undercover spy network inside Budapest during Oct–Nov 1956."
    }
  ],

  routes: [
    {
      id: "vienna-border-shuttle",
      name: "CIA Vienna ↔ Burgenland Border Probes (~7 Non-Staff Speakers)",
      phases: ["p2", "p3", "p4"],
      color: "#ffc83c",
      dashArray: "6 6",
      coords: [
        [48.2082, 16.3738],
        [47.9214, 17.1319],
        [47.6817, 16.5845],
        [47.3892, 16.5410],
        [46.9529, 16.2738]
      ]
    },
    {
      id: "contract-agent-probe",
      name: "2 CIA Contract Agent Incursions (Oct 26 – Nov 4, Unbriefed / Student Observation)",
      phases: ["p3"],
      color: "#d8d8d4",
      dashArray: "3 7",
      coords: [
        [48.2082, 16.3738],
        [47.6875, 17.6504],
        [47.5034, 19.0510]
      ]
    },
    {
      id: "mav-rail-warning",
      name: "MÁV Railway Teletype & 4th-Hand Radio Alert Chain (Záhony → Győr → Border)",
      phases: ["p2", "p3"],
      color: "#8ea077",
      dashArray: "8 4",
      coords: [
        [48.4044, 22.1778],
        [47.9554, 21.7167],
        [48.1035, 20.7784],
        [47.6875, 17.6504],
        [47.6817, 16.5845]
      ]
    },
    {
      id: "soviet-whirlwind-axis",
      name: "Soviet Operation Whirlwind / KGB Encirclement Axis (Oct 29 – Nov 4)",
      phases: ["p3", "p4"],
      color: "#b8293d",
      dashArray: "10 5",
      coords: [
        [48.4044, 22.1778],
        [47.9554, 21.7167],
        [47.1731, 20.1992],
        [47.3396, 18.9675],
        [47.5136, 19.0715]
      ]
    },
    {
      id: "rfe-monitoring-arc",
      name: "Munich RFE Shortwave Monitoring & Rebroadcast Arc",
      phases: ["p2", "p3", "p4"],
      color: "#8e9291",
      dashArray: "2 8",
      coords: [
        [48.1351, 11.5820],
        [47.6875, 17.6504],
        [47.5034, 19.0510]
      ]
    }
  ],

  countries: [
    {
      id: "us",
      country: "United States",
      agencies: "CIA · U.S. Legation · U.S. Army · RFE",
      logoKey: "cia",
      undercoverInCountry: "1 (Official Cover) + 0 Deep Cover",
      undercoverNum: 1,
      externalBorder: "~7 Border Speakers (Oct 31) + 2 Contract Agents (Oct 26–Nov 4) + 1 TDY Commo (Nov 2)",
      language: "1 fluent resident (Géza Katona); 0 Hungarian-speaking case officers in Vienna on Oct 23",
      coverage: "Fair in Western Transdanubia (via 4–5 border contacts); Near-Zero in Budapest & Eastern Hungary",
      coveragePct: 24,
      verdict:
        "No Hungarian Operations Section existed in Vienna on Oct 23. Strict Oct 28 & Nov 1 HQ orders barred weapons or intervention. Shifted to refugee exploitation by Nov 6.",
      citation: "CSH Vol. I, pp. III-1–10, III-16–21; MORI 1203073"
    },
    {
      id: "uk",
      country: "United Kingdom",
      agencies: "MI6 (SIS) · British Legation",
      logoKey: "uk",
      undercoverInCountry: "0 Confirmed Undercover Network",
      undercoverNum: 0,
      externalBorder: "1–2 Legation Diplomatic/Attaché Officers (Sir Leslie Fry, Lt. Col. James Cowley) + Vienna Liaison",
      language: "Limited diplomatic staff & local interpreters",
      coverage: "Central Budapest legation window + T-54 tank technical coup; severely constrained by Suez Crisis",
      coveragePct: 16,
      verdict:
        "CSH Vol. I notes allied liaison coverage was 'negligible' due to identical lack of pre-crisis planning. Suez diverted London's political and intelligence attention.",
      citation: "CSH Vol. I, p. III-25 [100]; Fry Dispatches"
    },
    {
      id: "de",
      country: "West Germany",
      agencies: "BND (ex-Gehlen Organization)",
      logoKey: "bnd",
      undercoverInCountry: "0 Confirmed In-Country Operatives",
      undercoverNum: 0,
      externalBorder: "Pullach HQ & Austrian border liaison / émigré debriefers",
      language: "Hungarian émigré contacts & border translators",
      coverage: "External border & post-Nov 4 refugee debriefing only; blind inside Budapest fighting",
      coveragePct: 14,
      verdict:
        "Transitioning formally from the Gehlen Organization into the BND in 1956; collected heavy refugee intelligence after Nov 4 but ran no Budapest revolutionary network.",
      citation: "CSH Vol. I, p. III-25 [100]; Cold War Archival Records"
    },
    {
      id: "fr",
      country: "France",
      agencies: "SDECE · French Legation",
      logoKey: "fr",
      undercoverInCountry: "0 Confirmed In-Country Operatives",
      undercoverNum: 0,
      externalBorder: "Budapest diplomatic legation staff & Vienna listening post",
      language: "Diplomatic staff only",
      coverage: "Minimal direct coverage; paralyzed by speed of events and Suez military intervention",
      coveragePct: 10,
      verdict:
        "Jointly committed with Britain to Operation Musketeer in Egypt (Oct 29 – Nov 7). No pre-positioned Hungarian-speaking undercover assets.",
      citation: "CSH Vol. I, p. III-25 [100]"
    },
    {
      id: "neutrals",
      country: "Neutral States (Austria, Switzerland, Sweden)",
      agencies: "Austrian Border Police · Neutral Diplomats · Red Cross",
      logoKey: "neutral",
      undercoverInCountry: "0 Clandestine; Legal Medical / Relief Access",
      undercoverNum: 0,
      externalBorder: "Substantial legal border & Budapest humanitarian convoys (1 brief radio reporter noted p. III-26)",
      language: "Bilingual German/Hungarian border population",
      coverage: "Superior legal mobility across West Hungary & Budapest relief corridors",
      coveragePct: 38,
      verdict:
        "CSH Vol. I praises neutral reporting as 'less biased... and cooler and less hysterical than those from Western diplomats and journalists.'",
      citation: "CSH Vol. I, pp. III-22, III-24–26 [97, 99–101]"
    },
    {
      id: "yu",
      country: "Yugoslavia",
      agencies: "UDBA · Yugoslav Embassy Budapest",
      logoKey: "yu",
      undercoverInCountry: "Diplomatic & UDBA Liaison Officers",
      undercoverNum: 4,
      externalBorder: "Belgrade–Budapest diplomatic & border intelligence channels",
      language: "High bilingual Serbo-Croatian / Hungarian capability",
      coverage: "High political access to Imre Nagy circle (Nov 4–22 embassy sanctuary)",
      coveragePct: 45,
      verdict:
        "Closer inside political awareness of Reform-Communist leadership than any Western embassy, though powerless to stop KGB's Nov 22 abduction of Nagy.",
      citation: "CWIHP Yugoslav Archival Records"
    },
    {
      id: "ussr",
      country: "Soviet Union",
      agencies: "KGB (Ivan Serov) · GRU · Soviet Embassy (Andropov)",
      logoKey: "ussr",
      undercoverInCountry: "Dozens–Hundreds (KGB Advisors, OO Special Depts., GRU)",
      undercoverNum: 100,
      externalBorder: "17 Soviet Divisions (Operation Whirlwind) + Carpathian Military District",
      language: "Russian command + bilingual ÁVH liaison & ethnic-Hungarian Soviet officers",
      coverage: "Initially blindsided Oct 23–28; Total 19-county operational saturation Nov 4–28",
      coveragePct: 96,
      verdict:
        "The only foreign power with a massive in-country intelligence & coercive apparatus — executing the Nov 3 Tököl trap, Nov 4 invasion, mass arrests, and Nov 22 Nagy kidnapping.",
      citation: "CPSU Presidium / Serov & Andropov Cables"
    },
    {
      id: "spontaneous",
      country: "Non-Intelligence Top Sources (CIA's Own Verdict)",
      agencies: "Western Journalists · Hungarian MÁV Railway Stationmasters",
      logoKey: "rail",
      undercoverInCountry: "0 Spies — Open Press & Spontaneous Civic Network",
      undercoverNum: 0,
      externalBorder: "Dozens of Western press correspondents in Budapest + nationwide MÁV teletype",
      language: "Native Hungarian (MÁV) & multilingual international press",
      coverage: "Highest real-time accuracy on Budapest street combat (Press) & Soviet troop counts (MÁV)",
      coveragePct: 78,
      verdict:
        "CSH Vol. I candidly admits Western journalists 'take the prize' in Budapest and Hungarian railroaders formed the only systematic observer-communications network in the country.",
      citation: "CSH Vol. I, pp. III-23, III-26 [98, 101]"
    }
  ],

  chronology: [
    {
      date: "18–22 OCT 1956",
      tag: "BASELINE",
      type: "cia",
      title: "Next-to-Lowest Priority; Zero Vienna Hungarian Section",
      body: "On the eve of the uprising, CIA Vienna Base has no Hungarian Operations Section, zero Hungarian-speaking case officers, and one Hungarian on its agent roster assigned elsewhere. In Budapest, Géza Katona handles routine legation stationery and mail cover duties.",
      ref: "CSH Vol. I, p. III-1 [76]"
    },
    {
      date: "23 OCT 1956",
      tag: "OUTBREAK",
      type: "ground",
      title: "Spontaneous Budapest Uprising Blindsides All Agencies",
      body: "Student marches escalate into nationwide revolution after ÁVH forces fire on crowds at the Radio Building. Both CIA and Soviet KGB/ÁVH are caught completely off guard; Katona is immediately cut off from normal operational channels as commercial TELEX falters.",
      ref: "CSH Vol. I, p. III-1, III-20 [76, 95]"
    },
    {
      date: "24–26 OCT 1956",
      tag: "RADIO SILENCE",
      type: "cia",
      title: "Three Unanswered Cables from Washington HQ",
      body: "CIA Headquarters sends one cable each day asking Vienna for a situation report. Vienna remains silent for 72 hours because it possesses zero intelligence beyond what is already in U.S. newspapers and public radio.",
      ref: "CSH Vol. I, p. III-15 [90]"
    },
    {
      date: "26 OCT – 04 NOV",
      tag: "CROSS-BORDER",
      type: "border",
      title: "Exactly Two CIA Contract Agents Enter Hungary",
      body: "Only two Agency contract agents cross inside Hungary: one with partial Hungarian takes an unbriefed tour ('a spin around Hungary') and writes a strong eyewitness report; a second visits his mother and observes student councils, escaping after Nov 4.",
      ref: "CSH Vol. I, p. III-10 [85]"
    },
    {
      date: "27 OCT 1956",
      tag: "FIRST CABLE",
      type: "cia",
      title: "Vienna's First Full Report & Arms Policy Query",
      body: "Vienna sends two cables reporting rebels hold Győr and Miskolc radio stations, noting staff restrictions on visiting the border, and asking Washington for U.S. policy guidance — specifically whether arms and ammunition may be sent into Hungary.",
      ref: "CSH Vol. I, p. III-16 [91]"
    },
    {
      date: "28 OCT 1956",
      tag: "NON-INTERVENTION",
      type: "cia",
      title: "Headquarters Orders Strict Collection Only; No U.S. Arms",
      body: "CIA HQ cables back immediately: restrict operations strictly to information collection; border agents must avoid anything revealing U.S. interest or justifying charges of intervention. Follow-up on Oct 29 reiterates U.S. weapons are forbidden.",
      ref: "CSH Vol. I, pp. III-16–17 [91–92]"
    },
    {
      date: "29 OCT · 01:23",
      tag: "SOVIET ENTRY",
      type: "soviet",
      title: "Third Soviet Army Crosses at Záhony; Suez Crisis Begins",
      body: "Fresh Soviet divisions begin crossing the Tisza at Záhony; Nyíregyháza rebel radio broadcasts frantic calls for help (picked up fourth-hand by CIA via Sopron). Simultaneously, Israel/UK/France launch the Suez Crisis, fracturing Western focus.",
      ref: "CSH Vol. I, p. III-30 [105]"
    },
    {
      date: "30–31 OCT 1956",
      tag: "RAIL TELETYPE",
      type: "border",
      title: "~7 Border Speakers Assembled; Győr Relays Exact Troop Counts",
      body: "Vienna assembles a makeshift pool of 'seven or so' non-staff Hungarian speakers and makes 4–5 one-time border contacts from Kőszeg, Szentgotthárd, Sopron, Győr, and Veszprém. Győr couriers deliver exact MÁV railway teletype tallies of Soviet columns at Záhony–Nyíregyháza.",
      ref: "CSH Vol. I, pp. III-3, III-9, III-30–31 [78, 84, 105–106]"
    },
    {
      date: "01 NOV 1956",
      tag: "UKASE",
      type: "cia",
      title: "Nagy Declares Neutrality; HQ Repeats Non-Intervention Order",
      body: "Imre Nagy announces Hungary's withdrawal from the Warsaw Pact and neutrality. Caught in 'partial euphoria', CIA HQ restates intelligence objectives closing with the emphatic directive: 'BUT NOTHING MUST HAPPEN WHICH WOULD JUSTIFY CHARGE OF INTERVENTION.'",
      ref: "CSH Vol. I, p. III-20 [95]"
    },
    {
      date: "02 NOV 1956",
      tag: "BUDAPEST BASE",
      type: "cia",
      title: "TDY CIA Communicator & Minister Wailes Reach Budapest",
      body: "An emergency CIA communicator arrives on temporary duty at the U.S. Legation to assist Géza Katona with backup radio links, the same day incoming U.S. Minister Edward T. Wailes enters Budapest (never able to present credentials).",
      ref: "NSAEBB 206; MORI DocID 1203073"
    },
    {
      date: "03 NOV 1956",
      tag: "KGB TRAP",
      type: "soviet",
      title: "KGB Chief Serov Arrests Gen. Pál Maléter at Tököl",
      body: "Only on the night of Nov 3 does a single border contact tell CIA he is convinced Russia is ready to strike. Hours later, KGB Chairman Ivan Serov arrests the Hungarian military negotiation team at Soviet HQ in Tököl.",
      ref: "CSH Vol. I, p. III-21 [96]; KGB Reports"
    },
    {
      date: "04 NOV 1956",
      tag: "WHIRLWIND",
      type: "soviet",
      title: "Operation Whirlwind Crushes Revolt; Mindszenty & Nagy Seek Asylum",
      body: "Seventeen Soviet divisions storm Budapest at dawn; Kádár's regime broadcasts from Szolnok. Cardinal Mindszenty enters the U.S. Legation; Imre Nagy enters the Yugoslav Embassy. CIA HQ cables Vienna to line up escaping leaders for UN testimony.",
      ref: "CSH Vol. I, p. III-21 [96]"
    },
    {
      date: "06–28 NOV 1956",
      tag: "REFUGEE PIVOT",
      type: "cia",
      title: "Shift to Refugee Exploitation & Nov 22 Abduction of Imre Nagy",
      body: "By Nov 6, CIA shifts entirely to debriefing ~200,000 Hungarian refugees pouring into Austria ('And that was that.'). On Nov 22, KGB agents abduct Imre Nagy immediately outside the Yugoslav Embassy. CIA does not establish a Vienna Hungarian Section until December 1957.",
      ref: "CSH Vol. I, pp. III-1, III-21 [76, 96]"
    }
  ]
};
