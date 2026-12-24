// Simplified Chinese (ZH-Hans) Literature Review & Myth-Debunking Audit
window.DOSSIER_REVIEW_LOCALES = window.DOSSIER_REVIEW_LOCALES || {};
window.DOSSIER_REVIEW_LOCALES.zh = {
  navMyths: "迷思与文献",
  footerMyths: "迷思辨析",
  footerLit: "学术文献综述",

  mythsSection: {
    eyebrow: "[06 // 历史迷思核查]",
    meta: "冷战宣传 VS. 解密原始档案",
    heading: "关于1956年匈牙利外国情报活动的八大顽固迷思——逐一证伪",
    intro:
      "无论是苏联与卡达尔政权的国家宣传，还是冷战时期西方的民间传说，都围绕1956年的间谍活动编织了极具迷惑性的迷思。将CIA《秘密行动处史》（MORI DocIDs 1203072 与 1203073）与苏共中央主席团会议记录、自由欧洲电台（RFE）录音审计及欧洲各国档案交叉核验，即可将这八大迷思彻底瓦解。",
    tabs: {
      all: "全部迷思（8）",
      soviet_myth: "苏联 / 卡达尔宣传",
      west_myth: "西方 / 流亡者传说",
      ops_myth: "行动与技术迷思"
    },
    labels: {
      claim: "流传迷思",
      origin: "源头 / 传播者",
      reality: "解密档案实情",
      evidence: "核心依据"
    },
    items: [
      {
        id: "m1",
        category: "soviet_myth",
        verdictType: "debunked",
        verdict: "解密档案彻底证伪",
        claim: "CIA 与西方间谍网络策动、资助并直接指挥了1956年10月起义。",
        origin: "卡达尔政权《白皮书》（《匈牙利十月事件中的反革命势力》，1956–57）及苏联《真理报》。",
        reality:
          "已解密的CIA《秘密行动处史》第一卷（MORI 1203072）证明事实恰恰相反：10月23日，CIA维也纳站既无匈牙利行动科，也无通晓匈牙利语的行动主管；布达佩斯唯一的常驻官员盖扎·卡托纳（Géza Katona）在危机前约95%的时间耗费在例行外交掩护杂务上。10月24–26日总部连发三份急电无人回复，只因维也纳站掌握的情报并不比公开报纸多。华盛顿与莫斯科双双被这场自发的匈牙利国内学生与工人起义打了个措手不及。",
        evidence: "CSH Vol. I (MORI 1203072), pp. III-1, III-15, III-20; Gati (2006); Békés, Byrne & Rainer (2002)"
      },
      {
        id: "m2",
        category: "soviet_myth",
        verdictType: "debunked",
        verdict: "解密档案彻底证伪",
        claim: "受过训练的 CIA“红袜 / 红帽行动”（Operation Red Sox / Red Cap）流亡游击军潜入匈牙利开展秘密战争。",
        origin: "1956年后匈牙利国家安全机关（ÁVH / 内务部）公开审判案卷及后来的冷战阴谋论著作。",
        reality:
          "尽管20世纪50年代初OPC/CIA的“红袜 / 红帽”项目曾在巴伐利亚招募并训练东欧流亡者以备假想战时之需，但解密局史证实，这些单位在1956年从未投入匈牙利。10月26日至11月4日期间，确切只有2名CIA合同特工越境进入匈牙利——其中一人仅略通匈牙利语、未经正式简报便四处游历，另一人则是探望母亲并观察大学学生委员会。",
        evidence: "CSH Vol. I (MORI 1203072), p. III-10 [85]; NSAEBB 206; Borhi (2004)"
      },
      {
        id: "m3",
        category: "west_myth",
        verdictType: "nuanced",
        verdict: "遭到夸大 / 政策层面已证伪",
        claim: "自由欧洲电台（RFE）奉华盛顿之命明确承诺美国将出兵干预（“美国坦克正在开来”）。",
        origin: "战败匈牙利起义者的深重创伤，加之苏联的推诿宣传以及西方媒体的激烈追责调查。",
        reality:
          "多项独立录音审计——从RFE政治顾问威廉·E·格里菲斯（William E. Griffith）1956年12月的内部审查，到A·罗斯·约翰逊（A. Ross Johnson）2010年的档案专著——均证实既不存在任何政策指令，也无任何广播明确承诺美军出兵。然而学者也确认了一个令人痛心的心理事实：缺乏充分监管、情绪激昂的匈牙利流亡者评论（包括猛烈抨击伊姆雷·纳吉以及提供巷战战术建议）违背了播音准则，使绝望的听众误以为西方救援迫在眉睫。",
        evidence: "CSH Vol. I, p. III-24 [99]; Griffith Review (1956); Johnson (2010); Borhi (2004)"
      },
      {
        id: "m4",
        category: "west_myth",
        verdictType: "debunked",
        verdict: "密电档案彻底证伪",
        claim: "美国曾越过奥地利边界秘密向自由战士偷运武器和弹药。",
        origin: "杰尔、肖普朗及奥地利难民营流传的边境谣言——由地方革命委员会真实提出的武器请求所助燃。",
        reality:
          "10月27日维也纳站致电总部请示军援政策时，CIA总部于10月28日与29日明确复电，严禁提供美制武器，并规定行动仅限于情报搜集。更令人震惊的是，CSH Vol. I（第 III-17 页）披露，截至10月29日，“竟无人弄清CIA可供调拨的美制或其他武器究竟存放何处、型号如何。这件事直到12月初才最终查明”——此时距苏军装甲部队镇压起义已过去整整一个月。",
        evidence: "CSH Vol. I (MORI 1203072), pp. III-16–17, III-20 [91–92, 95]"
      },
      {
        id: "m5",
        category: "soviet_myth",
        verdictType: "debunked",
        verdict: "档案时间线彻底证伪",
        claim: "CIA 的“聚焦行动”（Operation Focus）气球传单投放计划是引爆1956年武装反革命的行动蓝图。",
        origin: "卡达尔《白皮书》及华约宣传机器指控自由欧洲出版社（Free Europe Press）策动了10月23日事件。",
        reality:
          "“聚焦行动”实施于1954年10月至1955年初——早在1956年10月起义爆发前18个多月便已终止。对传单原件的档案审查表明，其内容倡导在匈牙利既有体制内推行合法、渐进的公民与经济改革，而非武装暴动；且因策划者判定其影响力递减，该行动已被提前叫停。",
        evidence: "Wilson Center CWIHP; Johnson (2010); Békés, Byrne & Rainer (2002)"
      },
      {
        id: "m6",
        category: "ops_myth",
        verdictType: "debunked",
        verdict: "多国档案共同证伪",
        claim: "英国 MI6、法国 SDECE 与西德 BND 在布达佩斯内部运作着深度潜伏的“留守”地下情报网。",
        origin: "冷战后期的回溯性间谍回忆录，将50年代初的“留守”物资点与盖伦组织的流亡者档案同1956年现行行动混为一谈。",
        reality:
          "CSH Vol. I（第 III-25 页）直言不讳地记载，盟国联络渠道的情报覆盖“微不足道”，因为伙伴机构与CIA一样完全缺乏危机前规划。英国MI6与法国SDECE受同期爆发的苏伊士运河危机（10月29日–11月7日）牵制而陷入瘫痪；西德BND（1956年4月刚由盖伦组织改组而成）则仅在境外依靠边境盘询及11月4日后的难民获取情报。英国唯一真正的情报奇功——考利中校（Lt. Col. Cowley）查验缴获的苏制T-54坦克——完全是起义者将坦克直接开到布达佩斯公使馆大门口送上门的。",
        evidence: "CSH Vol. I, p. III-25 [100]; Aldrich (2001); Fry (1978); BND Historical Commission"
      },
      {
        id: "m7",
        category: "ops_myth",
        verdictType: "nuanced",
        verdict: "两种极端论调均被证伪",
        claim: "华盛顿要么对11月4日苏军入侵毫无预警——要么暗中知情并与莫斯科合谋“出卖”匈牙利。",
        origin: "两极化的冷战论战：一方来自阴谋论者，另一方则源于为情报失误开脱的辩护论者。",
        reality:
          "原始预警确实存在：扎霍尼与尼赖吉哈佐的匈牙利MÁV铁路站长自10月29日01:23起自发通过电传上报苏军精确兵力，并于10月30–31日经杰尔信使转交CIA。但CIA缺乏覆盖全国的综合态势图，陷入了其1958年局史执笔人所称的“一厢情愿的极端盲目”——以为苏军纵队只是在掩护撤军，与此同时维也纳站却在空谈未来联合内阁。另一方面，艾森豪威尔确实通过外交渠道另行释放不干预信号以防核升级，但这并非秘密勾结。",
        evidence: "CSH Vol. I (MORI 1203072), pp. III-23, III-30–31 [98, 105–106]; Kramer; Borhi (2004)"
      },
      {
        id: "m8",
        category: "soviet_myth",
        verdictType: "debunked",
        verdict: "苏联档案彻底证伪",
        claim: "苏联 KGB 与军事情报部门的介入纯属防御性举措，旨在阻止迫在眉睫的北约秘密接管。",
        origin: "克里姆林宫主席团公报及苏联驻布达佩斯大使尤里·安德罗波夫发回的危言耸听密电。",
        reality:
          "已解密的苏共中央主席团会议记录（马林笔记）与KGB主席伊万·谢罗夫（Ivan Serov）的一线报告证明，莫斯科在10月下旬便已清楚华盛顿拒绝军事介入。苏联KGB/GRU是唯一在匈牙利境内大规模运作的外国情报机器——亲自策划了11月3日借虚假撤军谈判之机在托克尔诱捕国防部长帕尔·马莱特（Pál Maléter）的陷阱、11月4日后的大规模逮捕，以及11月22日无视书面安全通行保证、在南斯拉夫大使馆外绑架伊姆雷·纳吉的行动。",
        evidence: "Malin Notes / CWIHP; Kramer; Granville (2004); Andrew & Mitrokhin (1999)"
      }
    ]
  },

  litSection: {
    eyebrow: "[07 // 系统性学术文献综述]",
    meta: "匈牙利情报行动史学史（1945–1957）",
    heading: "七十年学术演进：从冷战论战到解密秘密行动史",
    intro:
      "随着布达佩斯、莫斯科、华盛顿、伦敦与普拉赫的封闭档案馆相继开放，关于1956年匈牙利境内外情报行动的学术研究历经了四个界限分明的史学浪潮。",
    wavesTitle: "四次史学研究浪潮",
    waves: [
      {
        id: "w1",
        period: "第一浪潮 · 1957–1988",
        title: "冷战论战、《白皮书》与早期亲历者回忆录",
        summary:
          "长达三十年间，档案封锁使该领域割裂为官方宣传与零星回忆录两极。亚诺什·卡达尔政权出版多卷本《白皮书》，将1956年描绘为CIA与RFE策动的法西斯阴谋。在西方，詹姆斯·麦卡格（James McCargar，笔名“Christopher Felix”，1963）等早期内部人士记录了1946–47年布达佩斯的秘密网络，英国公使莱斯利·弗莱爵士（Sir Leslie Fry，1978）则回忆了哈明察德街（Harmincad utca）公使馆围困期间的见闻。尤为关键的是，当时最严谨的两份内部自省文献——威廉·E·格里菲斯1956年12月的RFE审查报告与CIA1958年1月的《秘密行动处史》——始终深锁在绝密档案库中。"
      },
      {
        id: "w2",
        period: "第二浪潮 · 1989–2004",
        title: "后冷战档案开放与多国史料综合",
        summary:
          "东欧剧变打开了布达佩斯档案馆、莫斯科苏共中央主席团《马林笔记》以及KGB主席谢罗夫的一线密电。在匈牙利1956研究所（Csaba Békés、János M. Rainer）、美国国家安全档案馆（Malcolm Byrne）、哈佛大学的马克·克莱默（Mark Kramer）、约翰娜·格兰维尔（Johanna Granville）及拉斯洛·博尔希（László Borhi）引领下，学界重建了克里姆林宫决策全过程并证实了起义的国内自发性。与此同时，英国情报史学家（Richard Aldrich、Christopher Andrew 与 Vasili Mitrokhin）揭示了英美“推回”（rollback）战略的局限，并系统梳理了KGB在中欧的驻外情报站运作。"
      },
      {
        id: "w3",
        period: "第三浪潮 · 2005–2015",
        title: "2005年 CIA FOIA 解密分水岭与《破灭的幻觉》修正史学",
        summary:
          "决定性转折到来于2005年3月：在查尔斯·加蒂（Charles Gati）牵头推动的《信息自由法》（FOIA）申请压力下，CIA解密了1958年与1972年的《秘密行动处史》（MORI DocIDs 1203072 与 1203073），由国家安全档案馆以第206号电子简报书（NSAEBB 206）刊布。加蒂里程碑式的著作《破灭的幻觉》（Failed Illusions，2006）与A·罗斯·约翰逊关于RFE/RL的档案研究（2010）击碎了双方的残余迷思：一方面证实CIA在布达佩斯仅有1名通晓匈牙利语的官员（Géza Katona）、在维也纳仅有0名匈牙利语行动主管，且严守不干预禁令；另一方面尖锐批评了华盛顿修辞上的轻率与政治情报的匮乏。"
      },
      {
        id: "w4",
        period: "第四浪潮 · 2016–至今",
        title: "区域力量、技术情报与国家安全档案的整合研究",
        summary:
          "晚近研究将非超级大国情报行为体与技术情报搜集纳入整合视野。负责调查西德BND的独立历史委员会（Bodo Hechelhammer、Rolf-Dieter Müller）阐明了1956年4月由盖伦组织向BND的转型以及奥地利边境难民盘询机制。依托匈牙利国家安全服务历史档案馆（ÁBTL）的学者（如 Krisztián Ungváry）勾勒出ÁVH反情报体系的瓦解与卡达尔时期的镇压整肃；而更新的研究进一步凸显了南斯拉夫UDBA的政治联络、中立国奥地利与红十字会的客观报道、考利中校查验T-54坦克的技术奇功，以及匈牙利MÁV铁路电传网意外造就的情报壮举。"
      }
    ],
    bibTitle: "核心文献评注书目（12部里程碑式文献）",
    bibTabs: {
      all: "全部文献（12）",
      primary: "解密原始档案",
      us_rfe: "美国、CIA 与 RFE 研究",
      soviet_hu: "苏联 KGB 与匈牙利档案",
      europe: "英国、BND 与区域情报"
    },
    bibLabels: {
      contribution: "核心史学贡献",
      viewSource: "参考 / 档案入口"
    },
    works: [
      {
        id: "b1",
        track: "primary",
        year: "1958 / 2005",
        author: "CIA Clandestine Services（经 NSAEBB 206 解密刊布）",
        title: "The Hungarian Revolution and Planning for the Future, 23 October – 4 November 1956 (Vol. I of II, MORI DocID 1203072) & Budapest Base History (MORI 1203073)",
        publisher: "Central Intelligence Agency / National Security Archive (GWU), FOIA Release March 2005",
        contribution:
          "奠基性原始档案，确凿记录了10月23日维也纳站通晓匈牙利语行动主管为零、布达佩斯唯一常驻官员Géza Katona、约7名边境语种人员、2名合同特工、10月28日与11月1日严格不干预禁令，以及MÁV铁路电传警报链。",
        url: "https://nsarchive2.gwu.edu/NSAEBB/NSAEBB206/CSH_Hungarian_Revolution_Vol1.pdf"
      },
      {
        id: "b2",
        track: "primary",
        year: "2002",
        author: "Csaba Békés, Malcolm Byrne & János M. Rainer（编）",
        title: "The 1956 Hungarian Revolution: A History in Documents",
        publisher: "Central European University Press (Budapest & New York), Foreword by Charles Gati",
        contribution:
          "权威多国文献汇编，将匈牙利、苏联（《马林笔记》、谢罗夫KGB密电）、南斯拉夫与美国情报档案对照呈现，阐明错误情报与超级大国注意力分散如何左右了危机走向。",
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
          "开创性综合专著，运用新解密的CIA局史，深刻揭示了艾森豪威尔“解放”修辞与美国在匈牙利境内几乎为零的秘密行动能力之间的巨大鸿沟。",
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
          "系统考察1945–1956年美匈外交与秘密行动政策，详述华盛顿为何将匈牙利降格为低优先级情报目标，并在危机期间事实上接受了苏联的势力范围。",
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
          "基于档案细致剖析苏联、波兰与南斯拉夫的危机应对，重点揭示安德罗波夫大使的警报式汇报、铁托在使馆庇护问题上的复杂算计以及KGB的强力胁迫。",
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
          "权威译介并剖析苏共中央主席团决策记录（《马林笔记》）以及苏军与KGB行动密电，实证还原莫斯科决定发动“旋风”行动的完整过程。",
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
          "对1956年10–11月RFE慕尼黑播音与监听部门进行穷尽式档案审计，一方面证伪美军出兵明确承诺之说，另一方面逐条记录了具体的编辑政策违规行为。",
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
          "将CIA与MI6在东欧的秘密行动学说置于冷战全局框架下考察，解释了50年代初的“推回”幻想为何到1956年秋彻底崩塌为严格的西方不干预政策。",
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
          "依托秘密带出的KGB档案笔记，追踪苏联驻外情报站体系、安德罗波夫在1956年布达佩斯形成的深刻心理创伤，以及KGB在华约各国的反颠覆手段。",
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
          "1955–1959年英国驻布达佩斯公使的第一手回忆录，详述战火中的公使馆观察、庇护记者与难民的经过，以及查验苏制T-54坦克前后的外交环境。",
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
          "冷战初期美国在布达佩斯秘密行动（1946–1947）的经典内部人士记述，直观呈现战后初期的撤离与联络线早在1956年数年前便已消亡殆尽。",
        url: "https://www.cia.gov/readingroom/"
      },
      {
        id: "b12",
        track: "europe",
        year: "2010–2024",
        author: "Bodo Hechelhammer, Rolf-Dieter Müller (BND Commission) & Krisztián Ungváry (ÁBTL)",
        title: "Early BND Archival Studies (Gehlen Transition 1956) & Hungarian State Security Historical Archives (ÁBTL) Research",
        publisher: "Independent Historical Commission of the BND / ÁBTL (Budapest)",
        contribution:
          "揭示西德初创期BND对1956年难民潮的情报监控，并结合匈牙利国家安全反情报档案，还原布达佩斯秘密警察体系的崩溃及其在KGB支持下的重建过程。",
        url: "https://www.abtl.hu/"
      }
    ]
  }
};
