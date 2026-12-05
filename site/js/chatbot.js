/* ==========================================================================
   PENTECH Standalone HTML Q&A AI Chatbot Widget
   - 100% pure HTML/CSS/JS operation (works offline via file:// and HTTP)
   - Contains official PENTECH FAQ (pentech.kr/kor/contact/faq.html),
     5 patented methods, AIREKA drone/AI inspection, contact & 92 partners
   - Custom monochrome Chat Bot mascot launcher fixed at bottom-right
   ========================================================================== */

(function () {
  var STORAGE_KEY = "pentech_qa_chat_history_v2";

  var FAQ_CATEGORIES = [
    { id: "popular", ko: "자주 묻는 질문", en: "Top FAQ" },
    { id: "tech", ko: "방수·공법", en: "Methods" },
    { id: "work", ko: "시공·유지보수", en: "Construction" },
    { id: "aireka", ko: "AIREKA", en: "AIREKA" },
    { id: "contact", ko: "견적·협력사", en: "Quote & Partners" }
  ];

  var FAQ_ITEMS = [
    {
      id: "faq-products",
      cat: "tech",
      popular: true,
      qKo: "펜테크에서는 어떤 제품과 공법을 제공하나요?",
      qEn: "What products and methods does PENTECH offer?",
      keywords: ["제품", "공법", "종류", "뭐가", "어떤", "루프가드", "월터가드", "펜터가드", "로드가드", "폴리우레아", "product", "method"],
      aKo:
        "주식회사 펜테크는 건축물 부위별 5대 특허 방수·보수 공법을 제공합니다.\n\n" +
        "- 루프가드 (Roof Guard): 옥상·지붕 고탄성 복합시트 방수 공법\n" +
        "- 월터가드 (Wallter Guard): 아파트·건축물 외벽 균열 보수 및 방수 시스템\n" +
        "- 펜터가드 (Pentagard): 지하주차장 고내구성·무황변 바닥 포장 공법\n" +
        "- 로드가드 (Road Guard): 교차로·어린이보호구역·경사로 미끄럼방지 포장(관급·민간)\n" +
        "- 폴리우레아 (Polyurea): 친환경 속경화 고탄성 방수·방식재",
      aEn:
        "PENTECH provides 5 patented architectural waterproofing and repair systems:\n\n" +
        "- Roof Guard: High-elasticity composite sheet rooftop waterproofing\n" +
        "- Wallter Guard: Structural exterior wall crack repair & waterproofing\n" +
        "- Pentagard: Durable underground parking lot floor paving\n" +
        "- Road Guard: Anti-slip road & ramp paving (public & private)\n" +
        "- Polyurea: Eco-friendly rapid-curing waterproofing system",
      links: [{ href: "technology.html", ko: "기술공법 자세히 보기", en: "View Technologies" }],
      related: ["faq-7step", "faq-roof-heat", "faq-wall-crack"]
    },
    {
      id: "faq-impregnation",
      cat: "tech",
      popular: true,
      qKo: "함침(Impregnation) 공정이란 무엇인가요?",
      qEn: "What does 'Impregnation' mean in waterproofing?",
      keywords: ["함침", "침투", "시트", "폴리시트", "장섬유", "impregnation", "sheet"],
      aKo:
        "함침(Impregnation)이란 바닥 표면에 장섬유 폴리에스터 보강 시트(루프가드 시트)를 부착한 뒤, 방수재가 시트 내부까지 완전히 스며들도록 적셔 일체화하는 공정입니다.\n\n" +
        "단순 도막 방수보다 인장강도와 구조 보강 효과가 뛰어나며, 연교차 50℃ 이상 온도 변화에도 방수층 파단과 들뜸을 효과적으로 방지합니다.",
      aEn:
        "Impregnation is the process of laying a long-fiber polyester sheet (Roof Guard sheet) onto the substrate and thoroughly saturating it with waterproofing resin.\n\n" +
        "This creates a monolithic reinforced membrane with superior tear resistance and long-term durability against thermal expansion.",
      links: [{ href: "tech-roof-guard.html", ko: "루프가드 상세 보기", en: "Roof Guard Details" }],
      related: ["faq-7step", "faq-roof-heat", "faq-remove-old"]
    },
    {
      id: "faq-7step",
      cat: "tech",
      popular: true,
      qKo: "옥상 방수 7단계 공법은 어떻게 진행되나요?",
      qEn: "What is the 7-Step Process for rooftop waterproofing?",
      keywords: ["7단계", "칠단계", "공정", "순서", "과정", "옥상방수", "옥상", "루프가드", "7-step", "process"],
      aKo:
        "루프가드 옥상 복합시트 방수는 수성 아크릴 코팅과 보강 시트를 결합한 총 7단계 표준 공정으로 시공됩니다.\n\n" +
        "1단계: 바탕면 정리 및 루프가드 프라이머 도포\n" +
        "2단계: 루프가드 중도 1차 도포\n" +
        "3단계: 바닥용 루프가드 시트(장섬유 폴리에스터) 부착\n" +
        "4단계: 루프가드 중도 함침 (2~4단계는 현장 여건에 따라 동시 적용 가능)\n" +
        "5단계: 루프가드 중도 2차 도포\n" +
        "6단계: 루프가드 중도 3차 도포\n" +
        "7단계: 루프가드 상도(차열 코팅) 마감",
      aEn:
        "PENTECH's Roof Guard composite waterproofing follows a standardized 7-step process:\n\n" +
        "Step 1: Surface preparation & Roof Guard primer\n" +
        "Step 2: Roof Guard intermediate coat (1st layer)\n" +
        "Step 3: Long-fiber polyester Roof Guard sheet attachment\n" +
        "Step 4: Intermediate impregnation (Steps 2–4 may be applied together)\n" +
        "Step 5: Intermediate coat (2nd layer)\n" +
        "Step 6: Intermediate coat (3rd layer)\n" +
        "Step 7: Heat-reflective top coat finish",
      links: [{ href: "tech-roof-guard.html", ko: "루프가드 공정 안내", en: "Roof Guard Guide" }],
      related: ["faq-impregnation", "faq-roof-heat", "faq-slope-metal"]
    },
    {
      id: "faq-roof-heat",
      cat: "tech",
      popular: true,
      qKo: "루프가드 도료의 장점과 차열 성능은 어떤가요?",
      qEn: "What are the advantages & heat-reflective performance of Roof Guard?",
      keywords: ["차열", "97.2", "열반사", "여름", "냉방", "자외선", "uv", "내구성", "장점", "도료", "페인트", "heat", "reflective"],
      aKo:
        "루프가드 전용 상도 도료는 표준 시험에서 97.2%의 높은 태양열 차열(반사) 성능을 기록했습니다.\n\n" +
        "- 여름철 옥상 표면과 실내로 전달되는 열부하를 낮춰 냉방비 절감에 도움을 줍니다.\n" +
        "- 자외선(UV)에 취약해 쉽게 갈라지는 일반 합성고분자 방수재 대비 내후성과 수명이 월등히 우수합니다.",
      aEn:
        "Roof Guard top coat achieved 97.2% heat-reflective performance in standard testing.\n\n" +
        "- Significantly reduces summer heat transfer into buildings, lowering cooling energy costs.\n" +
        "- Resists UV degradation far better than conventional synthetic polymer coatings.",
      links: [{ href: "tech-roof-guard.html", ko: "루프가드 성능 확인", en: "View Roof Guard" }],
      related: ["faq-7step", "faq-slope-metal", "faq-remove-old"]
    },
    {
      id: "faq-slope-metal",
      cat: "work",
      popular: false,
      qKo: "경사지붕이나 금속기와·칼라강판에도 시공이 가능한가요?",
      qEn: "Can Roof Guard be applied to sloped roofs or metal tiles?",
      keywords: ["경사", "경사지붕", "금속기와", "칼라강판", "판넬", "기와", "지붕", "찌그러짐", "sloped", "metal"],
      aKo:
        "네, 가능합니다. 복합시트에 방수재를 함침해 지붕 전체를 일체화하는 공법이므로 평지붕(옥상 슬라브)뿐만 아니라 경사지붕, 금속기와, 칼라강판에도 안정적인 방수층을 형성할 수 있습니다.\n\n" +
        "특히 금속기와에 적용하면 지붕 전체가 일체화되어 보행 시 하중 분산과 찌그러짐 방지 측면에서도 내구성이 향상됩니다.",
      aEn:
        "Yes. Because the impregnated composite sheet unifies the entire surface, Roof Guard works reliably on flat concrete slabs as well as sloped roofs, metal tiles, and color steel sheets—improving both waterproofing and structural load distribution.",
      links: [{ href: "projects.html?category=roof", ko: "지붕 시공사례 보기", en: "Roof Projects" }],
      related: ["faq-remove-old", "faq-7step", "faq-quote"]
    },
    {
      id: "faq-remove-old",
      cat: "work",
      popular: false,
      qKo: "기존 방수층을 모두 철거해야 하나요? (폐기물·비용)",
      qEn: "Do we have to remove the entire existing waterproofing layer?",
      keywords: ["철거", "기존", "구도막", "덧바름", "폐기물", "뜯어", "비용", "절감", "remove", "existing"],
      aKo:
        "기존 방수층이 심하게 들뜨거나 파손되고 하부 콘크리트가 열화된 경우에는 구도막 제거 및 바탕면 정리가 필요합니다.\n\n" +
        "하지만 기존 방수층이 구조적으로 안정되어 있다면 전면 철거 없이 덧바름 복합시트 시공이 가능하여, 건설 폐기물 발생과 철거 공사 비용을 크게 줄일 수 있습니다.",
      aEn:
        "If the existing layer is severely detached or degraded, removal and surface prep are required. However, if structurally sound, Roof Guard composite sheets can be installed directly over the existing layer—dramatically reducing demolition waste and cost.",
      links: [{ href: "contact.html#quote", ko: "현장 진단·견적 문의", en: "Request Site Check" }],
      related: ["faq-7step", "faq-quote", "faq-partners"]
    },
    {
      id: "faq-wall-crack",
      cat: "work",
      popular: true,
      qKo: "아주 작은 외벽 미세 균열도 반드시 보수해야 하나요?",
      qEn: "Do hairline exterior wall cracks really need repair?",
      keywords: ["외벽", "균열", "크랙", "미세", "머리카락", "누수", "철근", "부식", "월터가드", "wall", "crack"],
      aKo:
        "네, 머리카락처럼 가느다란 미세 균열이라도 조기 보수가 필수적입니다.\n\n" +
        "미세 틈새로 스며든 빗물이 겨울철 동결·해빙을 반복하면 균열이 빠르게 커지고 내부 누수와 철근 부식(콘크리트 박리)으로 이어집니다. 균열이 작을 때 월터가드 시스템으로 선제 보수하는 것이 장기 공사 비용을 가장 크게 줄이는 방법입니다.",
      aEn:
        "Yes. Even hairline cracks allow rainwater infiltration, which expands during freeze-thaw cycles and causes internal leaks and rebar corrosion. Early intervention with Wallter Guard prevents structural damage and minimizes long-term repair costs.",
      links: [{ href: "tech-wallter-guard.html", ko: "월터가드 자세히 보기", en: "Wallter Guard Details" }],
      related: ["faq-wall-silicone", "faq-aireka", "faq-quote"]
    },
    {
      id: "faq-wall-silicone",
      cat: "work",
      popular: false,
      qKo: "일반 실리콘이나 수성 페인트 작업만으로는 부족한가요?",
      qEn: "Why aren't regular silicone or standard paints enough for exterior walls?",
      keywords: ["실리콘", "일반", "수성", "페인트", "재도장", "주기", "차이", "월터가드", "silicone", "paint"],
      aKo:
        "일반 수성 페인트나 단순 실리콘 코킹은 표면만 덮어 단기 미관 개선에는 쓰일 수 있지만, 자외선 열화와 건물 수축·팽창으로 금방 다시 틈이 벌어집니다.\n\n" +
        "펜테크의 월터가드(Wallter Guard)는 고탄성 구조적 방수·보수 시스템으로 미세 균열 위에서도 연속 방수막을 유지하며, 아파트 외벽 재도장 주기를 기존 약 5년에서 8~10년 수준으로 연장해 줍니다.",
      aEn:
        "Standard paints and silicone only mask the surface and reopen as the building expands and contracts. Wallter Guard forms a high-elasticity structural waterproofing membrane that extends exterior repaint cycles from ~5 years to 8–10 years.",
      links: [{ href: "tech-wallter-guard.html", ko: "월터가드 비교 보기", en: "Compare Wallter Guard" }],
      related: ["faq-wall-crack", "faq-aireka", "faq-quote"]
    },
    {
      id: "faq-floor-road",
      cat: "tech",
      popular: false,
      qKo: "펜터가드(지하주차장)와 로드가드(미끄럼방지)는 어떤 공법인가요?",
      qEn: "Tell me about Pentagard (parking floors) and Road Guard (anti-slip).",
      keywords: ["펜터가드", "주차장", "지하주차장", "바닥", "로드가드", "미끄럼", "어린이보호구역", "도로", "포장", "폴리우레아", "pentagard", "road"],
      aKo:
        "바닥 및 도로 안전을 위한 펜테크의 전문 포장·방수 공법입니다.\n\n" +
        "- 펜터가드 (Pentagard): 차량 하중과 마찰이 큰 아파트 지하주차장에 최적화된 고내구성·내마모·무황변 바닥 포장 공법입니다.\n" +
        "- 로드가드 (Road Guard): 교차로, 어린이보호구역, 경사로의 미끄럼 사고를 예방하는 고마찰 미끄럼방지 포장 공법(관급 자재 적용)입니다.\n" +
        "- 폴리우레아 (Polyurea): 친환경 속경화·고탄성 방수·방식재로 대형 구조물과 공공시설에 적용됩니다.",
      aEn:
        "- Pentagard: High-durability, wear-resistant, non-yellowing underground parking floor system.\n" +
        "- Road Guard: High-friction anti-slip paving for intersections, school zones, and ramps.\n" +
        "- Polyurea: Eco-friendly rapid-curing, high-elasticity waterproofing for large facilities.",
      links: [
        { href: "tech-pentagard.html", ko: "펜터가드 상세 보기", en: "Pentagard" },
        { href: "technology.html#road-guard", ko: "로드가드·폴리우레아", en: "Road Guard & Polyurea" }
      ],
      related: ["faq-products", "faq-quote", "faq-partners"]
    },
    {
      id: "faq-aireka",
      cat: "aireka",
      popular: true,
      qKo: "AIREKA 드론·AI 외벽 진단은 어떻게 진행되며 사생활은 안전한가요?",
      qEn: "How does AIREKA drone/AI facade inspection work and protect privacy?",
      keywords: ["aireka", "에어레카", "아이레카", "드론", "외벽진단", "사생활", "창문", "프라이버시", "3d", "ai", "모델링", "drone", "privacy"],
      aKo:
        "AIREKA(에어레카)는 1억 화소 이상 고성능 드론 촬영과 AI 균열 분석, 3D 디지털 트윈 모델링을 결합한 공동주택 외벽 정밀 진단 플랫폼입니다.\n\n" +
        "- 3단계 검증: 공사 전(균열 탐지) → 퍼티 보수 후(누락 확인) → 도장 준공 후(최종 검증) 이력을 동·층·세대별 데이터로 기록합니다.\n" +
        "- 사생활 보호: 프라이버시 보존형 AI가 세대 창문 등 민감 영역을 자동 인식해 가림 처리하므로 입주민 사생활 침해 우려가 없습니다.\n" +
        "- 2026 대한민국 AI 산업대상 유지관리(기술혁신) 부문 대상을 수상했습니다.",
      aEn:
        "AIREKA combines 100MP+ drone capture, automated AI crack detection, and 3D modeling to inspect high-rise exteriors.\n\n" +
        "- 3-stage verification: Pre-repair mapping, post-putty omission checks, and final coating validation by building, floor, and unit.\n" +
        "- Privacy-preserving AI automatically masks windows and sensitive areas.",
      links: [{ href: "aireka.html", ko: "AIREKA 자세히 보기", en: "Explore AIREKA" }],
      related: ["faq-wall-crack", "faq-quote", "faq-company"]
    },
    {
      id: "faq-quote",
      cat: "contact",
      popular: true,
      qKo: "견적 및 시공 상담은 어떻게 신청하나요?",
      qEn: "How do I request an estimate or construction consultation?",
      keywords: ["견적", "가격", "단가", "비용", "얼마", "상담", "문의", "신청", "전화", "연락처", "번호", "1599", "quote", "price", "contact"],
      aKo:
        "정확한 공사 견적은 건물 유형, 옥상·외벽 면적, 기존 도막 및 누수 상태에 따라 현장 맞춤 진단 후 산출됩니다.\n\n" +
        "- 대표 고객상담 전화: 1599-7041 / 032-572-7804\n" +
        "- 온라인 문의: 홈페이지 상단 '견적문의' 페이지에서 단지명·연락처·문의 분야를 남겨주시면 담당 절차에 따라 안내해 드립니다.",
      aEn:
        "Accurate estimates are provided after evaluating building type, area, and waterproofing condition.\n\n" +
        "- Consultation Hotline: 1599-7041 / 032-572-7804\n" +
        "- Online Inquiry: Submit your complex name, contact info, and project scope on our Contact page.",
      links: [{ href: "contact.html#quote", ko: "견적 문의 바로가기", en: "Go to Quote Form" }],
      related: ["faq-partners", "faq-company", "faq-remove-old"]
    },
    {
      id: "faq-partners",
      cat: "contact",
      popular: false,
      qKo: "전국 공식 협력업체(시공사)는 어떻게 찾나요?",
      qEn: "How can I find certified regional partner contractors?",
      keywords: ["협력", "협력업체", "협력사", "시공사", "대리점", "지역", "전국", "partner", "contractor"],
      aKo:
        "펜테크는 전국 12개 시·도에 총 92개 공식 협력업체 네트워크를 운영하고 있습니다.\n" +
        "(서울 23 · 경기 23 · 부산 10 · 경남 8 · 인천 7 · 충남 6 · 대구 4 · 충북 4 · 대전 3 · 경북 2 · 울산 1 · 전북 1)\n\n" +
        "채팅창에 지역명(예: '서울 송파구', '부산', '인천', '천안', '창원', '부천')을 입력하시면 해당 지역 공식 협력사 연락처를 바로 안내해 드립니다.",
      aEn:
        "PENTECH operates 92 certified regional partner companies across Korea (Seoul 23, Gyeonggi 23, Busan 10, Gyeongnam 8, Incheon 7, etc.).\n\n" +
        "Type a city or region name here, or browse and search all 92 partners on the Contact > Partners page.",
      links: [{ href: "contact.html#partner", ko: "92개 협력업체 전체 보기", en: "View All 92 Partners" }],
      related: ["faq-quote", "faq-company", "faq-products"]
    },
    {
      id: "faq-company",
      cat: "contact",
      popular: false,
      qKo: "펜테크 본사·공장 위치와 공식 채널을 알려주세요.",
      qEn: "Where are PENTECH's headquarters, factory, and official channels?",
      keywords: ["본사", "위치", "주소", "오시는길", "공장", "연구소", "유튜브", "옥상남", "블로그", "회사", "특허", "인증", "location", "address"],
      aKo:
        "주식회사 펜테크(PENTECH Co., Ltd.)의 공식 위치 및 미디어 채널입니다.\n\n" +
        "- 본사 및 기업부설연구소: 인천광역시 서구 보도진로73번길 10 (가좌동)\n" +
        "- 제2공장: 인천광역시 서구 백범로810번길 27-1\n" +
        "- 대표번호: 1599-7041 / 032-572-7804\n" +
        "- 공식 유튜브: 옥상남TV (https://www.youtube.com/@roofmanTV)\n" +
        "- 공식 블로그: https://blog.naver.com/p5727804",
      aEn:
        "PENTECH Co., Ltd. official locations & channels:\n\n" +
        "- HQ & R&D Center: 10, Bodojin-ro 73beon-gil, Seo-gu, Incheon\n" +
        "- 2nd Factory: 27-1, Baekbeom-ro 810beon-gil, Seo-gu, Incheon\n" +
        "- Hotline: 1599-7041\n" +
        "- YouTube: Oksangnam TV (https://www.youtube.com/@roofmanTV)",
      links: [
        { href: "about.html#location", ko: "오시는 길 보기", en: "Location Map" },
        { href: "about.html#patents", ko: "특허 및 인증", en: "Patents & Certs" }
      ],
      related: ["faq-quote", "faq-products", "faq-aireka"]
    }
  ];

  // Compact regional partner directory index so regional queries work on ALL HTML pages offline
  var REGIONAL_PARTNER_SAMPLES = {
    "서울": [
      "(주)국제특수건설 (강서구 · 02-456-1780)",
      "(주)명하씨앤씨 (강서구 · 02-3662-8370)",
      "(주)모아씨앤에스 (강서구 · 02-3665-0477)",
      "㈜적산건설 (송파구 · 02-443-2127)",
      "㈜윤산씨앤씨 (강남구 · 02-574-8127~8)",
      "태원건설㈜ (송파구 · 02-448-1613)"
    ],
    "인천": [
      "㈜서전이엔씨 (동구 · 032-571-8958)",
      "㈜수산기업 (남동구 · 032-464-2754)",
      "㈜씨케이건설 (계양구 · 032-328-9747)",
      "삼정아이엔지건설㈜ (계양구 · 032-208-3119)",
      "주식회사 본이앤씨 (서구 · 032-561-3540)"
    ],
    "경기도": [
      "(주)경하이앤씨 (시흥시 · 031-315-6358)",
      "㈜레인보우테크 (성남시 · 031-703-7929)",
      "(주)에스엠에이 (부천시 · 032-667-8246)",
      "㈜지호건설 (시흥시 · 031-365-3126)",
      "주식회사 두영이앤씨 (용인시 · 031-548-2196)",
      "주식회사 에이플러스건설 (고양시 · 031-966-7404)"
    ],
    "부산": [
      "㈜건양산업 (사하구 · 051-206-7349)",
      "㈜삼강기업 (연제구 · 051-714-1888)",
      "(주)통영산업건설 (금정구 · 051-527-1815)",
      "㈜흥산건설산업 (부산진구 · 051-804-7277)",
      "건진개발㈜ (사상구 · 051-301-6476~7)"
    ],
    "대전": [
      "㈜아트텍 (서구 · 042-543-7707)",
      "신한건설산업㈜ (유성구 · 042-487-7704)",
      "하린이앤씨주식회사 (서구 · 042-483-8815)"
    ],
    "대구": [
      "㈜미화건설 (수성구 · 053-939-1164~5)",
      "(주)예화건설 (달서구 · 053-290-7875)",
      "(주)이두건설 (달서구 · 053-651-5008)",
      "주식회사 제이비이엔씨 (수성구 · 053-765-6404)"
    ],
    "울산": [
      "㈜일진건설 (중구 · 052-251-0488)"
    ],
    "충청북도": [
      "㈜대림기업 (청주시 · 043-216-7177)",
      "로토텍다이아몬드㈜ (청주시 · 043-716-0116)",
      "상연토건㈜ (단양군 · 043-266-4480)",
      "주식회사 금도 (청주시 · 043-222-1815)"
    ],
    "충청남도": [
      "(주)기림이앤씨 (천안시 · 041-553-1747)",
      "㈜도원씨엔씨 (천안시 · 041-554-5644)",
      "알지씨앤씨(주) (천안시 · 041-585-5545)",
      "주식회사 에이원건설 (천안시 · 041-566-1501)"
    ],
    "경상북도": [
      "주식회사 에스비건설 (경주시 · 054-744-6030)",
      "주식회사 행복을주는사람들 (구미시 · 054-471-9801)"
    ],
    "경상남도": [
      "㈜은성이엔씨 (창원시 · 055-224-7703)",
      "유현건설 주식회사 (김해시 · 055-322-2477)",
      "주식회사 금환기업 (창원시 · 055-714-7617~8)",
      "주식회사 덕경 (진주시 · 055-744-0477)"
    ],
    "전라북도": [
      "(주)남성이앤씨 (전주시 · 063-212-6208)"
    ]
  };

  var REGION_TOTALS = {
    "서울": 23, "경기도": 23, "부산": 10, "경상남도": 8, "인천": 7,
    "충청남도": 6, "대구": 4, "충청북도": 4, "대전": 3, "경상북도": 2,
    "울산": 1, "전라북도": 1
  };

  var REGION_KEYWORDS = [
    { region: "서울", keys: ["서울", "강남", "송파", "강서", "서초", "마포", "금천", "광진", "용산", "중랑", "강동", "seoul"] },
    { region: "인천", keys: ["인천", "계양", "남동", "부평", "가좌", "incheon"] },
    { region: "경기도", keys: ["경기", "경기도", "시흥", "평택", "성남", "안양", "부천", "남양주", "김포", "광명", "용인", "고양", "양평", "하남", "gyeonggi"] },
    { region: "부산", keys: ["부산", "해운대", "사하", "연제", "금정", "동래", "사상", "수영", "busan"] },
    { region: "대전", keys: ["대전", "유성", "도안", "daejeon"] },
    { region: "대구", keys: ["대구", "수성", "달서", "daegu"] },
    { region: "울산", keys: ["울산", "ulsan"] },
    { region: "충청북도", keys: ["충북", "충청북", "청주", "단양"] },
    { region: "충청남도", keys: ["충남", "충청남", "천안"] },
    { region: "경상북도", keys: ["경북", "경상북", "경주", "구미"] },
    { region: "경상남도", keys: ["경남", "경상남", "창원", "김해", "진주", "마산"] },
    { region: "전라북도", keys: ["전북", "전라북", "전주"] }
  ];

  var COPY = {
    ko: {
      fabAria: "펜테크 AI 챗봇 열기",
      title: "PENTECH Chat Bot",
      subtitle: "공식 FAQ · 방수공법 · AIREKA · 협력사 안내",
      reset: "처음으로",
      closeAria: "챗봇 창 닫기",
      welcome:
        "안녕하세요! 주식회사 펜테크 Q&A 챗봇입니다.\n아래 자주 묻는 질문을 선택하시거나 궁금한 키워드(예: 함침, 7단계, 차열, 외벽 균열, 서울 협력사)를 입력해 주세요.",
      placeholder: "질문이나 키워드를 입력해 주세요 (예: 7단계 공정, 함침, 견적)",
      send: "질문",
      quoteLink: "견적 문의하기",
      telLabel: "대표번호 1599-7041",
      relatedTitle: "관련 질문 더 보기",
      fallback:
        "입력하신 내용과 정확히 일치하는 자주 묻는 질문을 찾지 못했습니다.\n아래 버튼을 눌러 원하시는 항목을 선택하시거나, 상세 기술·견적 상담은 대표번호 1599-7041로 문의해 주세요."
    },
    en: {
      fabAria: "Open PENTECH Chat Bot",
      title: "PENTECH Chat Bot",
      subtitle: "Official FAQ · Waterproofing · AIREKA · Partners",
      reset: "Reset",
      closeAria: "Close Chat Bot",
      welcome:
        "Hello! Welcome to the PENTECH Q&A Chat Bot.\nSelect a frequently asked question below or type a keyword (e.g., 7-step, Roof Guard, AIREKA, Seoul partner).",
      placeholder: "Type a question or keyword (e.g. Roof Guard, 7-step, quote)",
      send: "Ask",
      quoteLink: "Request Quote",
      telLabel: "Call 1599-7041",
      relatedTitle: "Related Questions",
      fallback:
        "I couldn't find an exact FAQ match for that query.\nPlease pick a topic below or call our consultation hotline at 1599-7041."
    }
  };

  function getLang() {
    if (window.PENTECH_I18N && typeof window.PENTECH_I18N.getLang === "function") {
      return window.PENTECH_I18N.getLang() === "en" ? "en" : "ko";
    }
    return "ko";
  }

  function createMascotSvg(sizeClass) {
    var ns = "http://www.w3.org/2000/svg";
    var svg = document.createElementNS(ns, "svg");
    svg.setAttribute("viewBox", "0 0 64 64");
    svg.setAttribute("aria-hidden", "true");
    svg.className.baseVal = sizeClass;

    // Antenna stem & round ball (top-left tilted like reference image)
    var stem = document.createElementNS(ns, "line");
    stem.setAttribute("x1", "18");
    stem.setAttribute("y1", "11");
    stem.setAttribute("x2", "23");
    stem.setAttribute("y2", "18");
    stem.setAttribute("stroke", "currentColor");
    stem.setAttribute("stroke-width", "3.4");
    stem.setAttribute("stroke-linecap", "round");
    svg.appendChild(stem);

    var antennaBall = document.createElementNS(ns, "circle");
    antennaBall.setAttribute("cx", "16.5");
    antennaBall.setAttribute("cy", "9.5");
    antennaBall.setAttribute("r", "4");
    antennaBall.setAttribute("fill", "currentColor");
    svg.appendChild(antennaBall);

    // Left headset / ear bump
    var ear = document.createElementNS(ns, "ellipse");
    ear.setAttribute("cx", "14");
    ear.setAttribute("cy", "39.5");
    ear.setAttribute("rx", "5.8");
    ear.setAttribute("ry", "8.6");
    ear.setAttribute("transform", "rotate(-20 14 39.5)");
    ear.setAttribute("fill", "currentColor");
    svg.appendChild(ear);

    // Main circular dark robot helmet
    var head = document.createElementNS(ns, "circle");
    head.setAttribute("cx", "33.5");
    head.setAttribute("cy", "35.5");
    head.setAttribute("r", "21");
    head.setAttribute("fill", "currentColor");
    svg.appendChild(head);

    // White speech-bubble face cutout (tilted right-upward with lower-left tail)
    var face = document.createElementNS(ns, "path");
    face.setAttribute(
      "d",
      "M 27.5 19.5 C 37.5 14.5 51.5 18.8 55.2 29.5 C 58.6 39.4 53.0 50.0 42.8 53.0 C 37.5 54.6 32.0 53.7 27.8 51.2 L 21.5 53.6 L 24.4 47.4 C 19.6 39.8 19.8 24.0 27.5 19.5 Z"
    );
    face.setAttribute("fill", "#FFFFFF");
    svg.appendChild(face);

    // Left & right round tilted robot eyes
    var eyeL = document.createElementNS(ns, "circle");
    eyeL.setAttribute("cx", "33.5");
    eyeL.setAttribute("cy", "32.5");
    eyeL.setAttribute("r", "3.6");
    eyeL.setAttribute("fill", "currentColor");
    svg.appendChild(eyeL);

    var eyeR = document.createElementNS(ns, "circle");
    eyeR.setAttribute("cx", "45.0");
    eyeR.setAttribute("cy", "27.5");
    eyeR.setAttribute("r", "3.6");
    eyeR.setAttribute("fill", "currentColor");
    svg.appendChild(eyeR);

    return svg;
  }

  function renderFormattedText(container, text) {
    container.textContent = "";
    var lines = String(text || "").split(/\r?\n/);
    var tokenRegex = /(https?:\/\/[^\s)]+|1599-7041|\b0\d{1,2}-\d{3,4}-\d{4}(?:~\d+)?\b)/g;

    lines.forEach(function (line, lineIdx) {
      if (lineIdx > 0) {
        container.appendChild(document.createElement("br"));
      }
      var lastIndex = 0;
      var match;
      tokenRegex.lastIndex = 0;
      while ((match = tokenRegex.exec(line)) !== null) {
        if (match.index > lastIndex) {
          container.appendChild(document.createTextNode(line.slice(lastIndex, match.index)));
        }
        var token = match[0];
        var a = document.createElement("a");
        a.className = "ai-chat__inline-link";
        if (token.indexOf("http") === 0) {
          a.href = token;
          a.target = "_blank";
          a.rel = "noopener noreferrer";
          a.textContent = token;
        } else {
          var digits = token.split("~")[0].replace(/[^0-9]/g, "");
          a.href = "tel:" + digits;
          a.textContent = token;
        }
        container.appendChild(a);
        lastIndex = tokenRegex.lastIndex;
      }
      if (lastIndex < line.length) {
        container.appendChild(document.createTextNode(line.slice(lastIndex)));
      }
    });
  }

  function findFaqById(id) {
    for (var i = 0; i < FAQ_ITEMS.length; i++) {
      if (FAQ_ITEMS[i].id === id) return FAQ_ITEMS[i];
    }
    return null;
  }

  function normalizeQuery(str) {
    return String(str || "")
      .toLowerCase()
      .replace(/[?!.,~·()]/g, " ")
      .replace(/\s+/g, " ")
      .trim();
  }

  function matchRegionalPartners(query, lang) {
    var norm = normalizeQuery(query);
    for (var i = 0; i < REGION_KEYWORDS.length; i++) {
      var entry = REGION_KEYWORDS[i];
      for (var k = 0; k < entry.keys.length; k++) {
        if (norm.indexOf(entry.keys[k]) !== -1) {
          var region = entry.region;
          var list = REGIONAL_PARTNER_SAMPLES[region] || [];
          var total = REGION_TOTALS[region] || list.length;
          var text =
            lang === "en"
              ? "[" + region + "] PENTECH Certified Partners (" + total + " total)\n\n" +
                list.map(function (item) { return "- " + item; }).join("\n") +
                "\n\nView & search all 92 partners on the Partners page."
              : "[" + region + "] 펜테크 공식 협력업체 안내 (총 " + total + "개사)\n\n" +
                list.map(function (item) { return "- " + item; }).join("\n") +
                (total > list.length ? "\n외 " + (total - list.length) + "개 공식 협력사 운영 중" : "") +
                "\n\n전체 목록과 업체별 사이트 바로가기는 아래 '협력업체 안내'에서 확인하실 수 있습니다.";
          return {
            text: text,
            links: [{ href: "contact.html#partner", ko: "협력업체 전체 검색", en: "All 92 Partners" }],
            related: ["faq-quote", "faq-products"]
          };
        }
      }
    }
    return null;
  }

  function resolveAnswer(userInput, lang) {
    var norm = normalizeQuery(userInput);

    // 1. Check greeting
    if (/^(안녕|안녕하세요|하이|반가|문의|도움|hello|hi|help)/.test(norm) && norm.length < 16) {
      return {
        text: COPY[lang].welcome,
        links: [],
        related: ["faq-products", "faq-7step", "faq-aireka", "faq-quote"]
      };
    }

    // 2. Check regional partner lookup
    var regionalMatch = matchRegionalPartners(norm, lang);
    if (regionalMatch) {
      return regionalMatch;
    }

    // 3. Score against official FAQ items
    var compact = norm.replace(/\s+/g, "");
    var tokens = norm.split(" ").filter(function (t) { return t.length >= 2; });
    var bestItem = null;
    var bestScore = 0;

    FAQ_ITEMS.forEach(function (item) {
      var score = 0;
      var qText = normalizeQuery(item.qKo + " " + item.qEn);
      if (qText.indexOf(norm) !== -1 || norm.indexOf(normalizeQuery(item.qKo)) !== -1) {
        score += 30;
      }

      item.keywords.forEach(function (kw) {
        var kwNorm = kw.toLowerCase();
        if (compact.indexOf(kwNorm) !== -1) {
          score += kwNorm.length >= 3 ? 10 : 6;
        }
      });

      var aText = normalizeQuery(item.aKo + " " + item.aEn);
      tokens.forEach(function (tk) {
        var stem = tk.replace(/(은|는|이|가|을|를|에|에서|으로|로|의|도|만|인가요|나요|까요|해요|알려줘|알려주세요|뭐야|무엇)$/g, "");
        if (stem.length >= 2) {
          if (qText.indexOf(stem) !== -1) score += 5;
          if (aText.indexOf(stem) !== -1) score += 2;
        }
      });

      if (score > bestScore) {
        bestScore = score;
        bestItem = item;
      }
    });

    if (bestItem && bestScore >= 6) {
      return {
        text: lang === "en" ? bestItem.aEn : bestItem.aKo,
        links: bestItem.links || [],
        related: bestItem.related || []
      };
    }

    return {
      text: COPY[lang].fallback,
      links: [
        { href: "contact.html#quote", ko: "견적 문의하기", en: "Request Quote" },
        { href: "technology.html", ko: "5대 기술공법 보기", en: "View Technologies" }
      ],
      related: ["faq-products", "faq-7step", "faq-impregnation", "faq-aireka"]
    };
  }

  function loadHistory() {
    try {
      var raw = sessionStorage.getItem(STORAGE_KEY);
      if (!raw) return [];
      var parsed = JSON.parse(raw);
      return Array.isArray(parsed) ? parsed.slice(-20) : [];
    } catch (e) {
      return [];
    }
  }

  function saveHistory(items) {
    try {
      sessionStorage.setItem(STORAGE_KEY, JSON.stringify(items.slice(-20)));
    } catch (e) {}
  }

  function initChatbot() {
    if (document.getElementById("pentech-ai-chatbot")) return;

    var history = loadHistory();
    var isOpen = false;
    var activeCat = "popular";

    var root = document.createElement("div");
    root.id = "pentech-ai-chatbot";
    root.className = "ai-chat-root";

    // Floating Chat Bot Mascot Launcher (matches reference image)
    var fab = document.createElement("button");
    fab.type = "button";
    fab.id = "ai-chat-fab";
    fab.className = "ai-chat-fab ai-chat-fab--mascot";
    fab.setAttribute("aria-expanded", "false");
    fab.setAttribute("aria-controls", "ai-chat-panel");

    var mascotWrap = document.createElement("span");
    mascotWrap.className = "ai-chat-fab__mascot";
    mascotWrap.appendChild(createMascotSvg("ai-chat-mascot-svg"));

    var fabLabel = document.createElement("span");
    fabLabel.className = "ai-chat-fab__wordmark";
    fabLabel.textContent = "Chat Bot";

    fab.appendChild(mascotWrap);
    fab.appendChild(fabLabel);

    // Chat Panel
    var panel = document.createElement("section");
    panel.id = "ai-chat-panel";
    panel.className = "ai-chat-panel";
    panel.setAttribute("role", "dialog");
    panel.setAttribute("aria-modal", "false");
    panel.setAttribute("aria-labelledby", "ai-chat-title");
    panel.hidden = true;

    // Header
    var header = document.createElement("div");
    header.className = "ai-chat-panel__header";

    var headerBrand = document.createElement("div");
    headerBrand.className = "ai-chat-panel__brand";

    var miniMascot = document.createElement("span");
    miniMascot.className = "ai-chat-panel__avatar";
    miniMascot.appendChild(createMascotSvg("ai-chat-avatar-svg"));

    var titleWrap = document.createElement("div");
    titleWrap.className = "ai-chat-panel__title-wrap";

    var titleEl = document.createElement("h2");
    titleEl.id = "ai-chat-title";
    titleEl.className = "ai-chat-panel__title";

    var subtitleEl = document.createElement("p");
    subtitleEl.className = "ai-chat-panel__subtitle";

    titleWrap.appendChild(titleEl);
    titleWrap.appendChild(subtitleEl);
    headerBrand.appendChild(miniMascot);
    headerBrand.appendChild(titleWrap);

    var headerActions = document.createElement("div");
    headerActions.className = "ai-chat-panel__actions";

    var resetBtn = document.createElement("button");
    resetBtn.type = "button";
    resetBtn.className = "ai-chat-panel__reset";

    var closeBtn = document.createElement("button");
    closeBtn.type = "button";
    closeBtn.className = "ai-chat-panel__close";
    closeBtn.textContent = "×";

    headerActions.appendChild(resetBtn);
    headerActions.appendChild(closeBtn);
    header.appendChild(headerBrand);
    header.appendChild(headerActions);

    // Category Tabs Bar (Official FAQ Categories)
    var catBar = document.createElement("div");
    catBar.className = "ai-chat-cats";
    catBar.setAttribute("role", "tablist");

    // Messages Body
    var body = document.createElement("div");
    body.className = "ai-chat-panel__body";
    body.setAttribute("aria-live", "polite");

    // Quick Links Strip
    var quickBar = document.createElement("div");
    quickBar.className = "ai-chat-panel__quickbar";

    var quoteAnchor = document.createElement("a");
    quoteAnchor.href = "contact.html#quote";
    quoteAnchor.className = "ai-chat-quicklink";

    var telAnchor = document.createElement("a");
    telAnchor.href = "tel:15997041";
    telAnchor.className = "ai-chat-quicklink ai-chat-quicklink--tel tabular-nums";

    quickBar.appendChild(quoteAnchor);
    quickBar.appendChild(telAnchor);

    // Input Form
    var form = document.createElement("form");
    form.className = "ai-chat-panel__form";

    var input = document.createElement("input");
    input.type = "text";
    input.className = "ai-chat-panel__input";
    input.setAttribute("maxlength", "200");
    input.setAttribute("autocomplete", "off");

    var sendBtn = document.createElement("button");
    sendBtn.type = "submit";
    sendBtn.className = "ai-chat-panel__send";

    form.appendChild(input);
    form.appendChild(sendBtn);

    panel.appendChild(header);
    panel.appendChild(catBar);
    panel.appendChild(body);
    panel.appendChild(quickBar);
    panel.appendChild(form);

    root.appendChild(panel);
    root.appendChild(fab);
    document.body.appendChild(root);

    function scrollToBottom() {
      body.scrollTop = body.scrollHeight;
    }

    function renderCategoryTabs() {
      var lang = getLang();
      catBar.textContent = "";
      FAQ_CATEGORIES.forEach(function (cat) {
        var btn = document.createElement("button");
        btn.type = "button";
        btn.className = "ai-chat-cat-btn" + (cat.id === activeCat ? " is-active" : "");
        btn.setAttribute("role", "tab");
        btn.setAttribute("aria-selected", cat.id === activeCat ? "true" : "false");
        btn.textContent = lang === "en" ? cat.en : cat.ko;
        btn.addEventListener("click", function () {
          activeCat = cat.id;
          renderCategoryTabs();
          appendCategoryQuestionsBlock(cat.id);
        });
        catBar.appendChild(btn);
      });
    }

    function createFaqButtonsGroup(items, headingText) {
      var lang = getLang();
      var wrap = document.createElement("div");
      wrap.className = "ai-chat-starters";

      if (headingText) {
        var label = document.createElement("span");
        label.className = "ai-chat-starters__label";
        label.textContent = headingText;
        wrap.appendChild(label);
      }

      items.forEach(function (item) {
        var qLabel = lang === "en" ? item.qEn : item.qKo;
        var sBtn = document.createElement("button");
        sBtn.type = "button";
        sBtn.className = "ai-chat-starter-btn";
        sBtn.textContent = "Q. " + qLabel;
        sBtn.addEventListener("click", function () {
          askFaqItem(item);
        });
        wrap.appendChild(sBtn);
      });

      return wrap;
    }

    function getItemsForCategory(catId) {
      if (catId === "popular") {
        return FAQ_ITEMS.filter(function (item) { return item.popular; });
      }
      return FAQ_ITEMS.filter(function (item) { return item.cat === catId; });
    }

    function appendCategoryQuestionsBlock(catId) {
      var existingCatBox = body.querySelector(".ai-chat-starters--browse");
      if (existingCatBox && existingCatBox.parentNode) {
        existingCatBox.parentNode.removeChild(existingCatBox);
      }
      var items = getItemsForCategory(catId);
      var group = createFaqButtonsGroup(items, "");
      group.classList.add("ai-chat-starters--browse");
      body.appendChild(group);
      scrollToBottom();
    }

    function appendMessageBubble(entry) {
      var lang = getLang();
      var row = document.createElement("div");
      row.className = "ai-chat-msg ai-chat-msg--" + entry.role;

      var bubble = document.createElement("div");
      bubble.className = "ai-chat-msg__bubble";
      renderFormattedText(bubble, entry.text);

      if (entry.links && entry.links.length) {
        var linksWrap = document.createElement("div");
        linksWrap.className = "ai-chat-msg__links";
        entry.links.forEach(function (lnk) {
          var a = document.createElement("a");
          a.className = "ai-chat-msg__link-btn";
          a.href = lnk.href;
          a.textContent = (lang === "en" ? lnk.en : lnk.ko) + " →";
          linksWrap.appendChild(a);
        });
        bubble.appendChild(linksWrap);
      }

      row.appendChild(bubble);
      body.appendChild(row);

      if (entry.related && entry.related.length) {
        var relatedItems = entry.related
          .map(findFaqById)
          .filter(function (x) { return !!x; });
        if (relatedItems.length) {
          body.appendChild(createFaqButtonsGroup(relatedItems, COPY[lang].relatedTitle));
        }
      }

      scrollToBottom();
    }

    function renderAllMessages() {
      var c = COPY[getLang()];
      body.textContent = "";

      appendMessageBubble({ role: "model", text: c.welcome });

      if (history.length === 0) {
        var initialItems = getItemsForCategory(activeCat);
        var group = createFaqButtonsGroup(initialItems, "");
        group.classList.add("ai-chat-starters--browse");
        body.appendChild(group);
      } else {
        history.forEach(function (entry, idx) {
          // Only show related suggestions on the latest model reply to keep thread clean
          var displayEntry = {
            role: entry.role,
            text: entry.text,
            links: entry.links,
            related: idx === history.length - 1 ? entry.related : []
          };
          appendMessageBubble(displayEntry);
        });
      }
      scrollToBottom();
    }

    function askFaqItem(item) {
      var lang = getLang();
      var questionText = lang === "en" ? item.qEn : item.qKo;
      var answerEntry = {
        role: "model",
        text: lang === "en" ? item.aEn : item.aKo,
        links: item.links || [],
        related: item.related || []
      };

      history.push({ role: "user", text: questionText });
      history.push(answerEntry);
      saveHistory(history);
      renderAllMessages();
    }

    function handleUserSubmit(rawText) {
      var text = String(rawText || "").trim();
      if (!text) return;

      var lang = getLang();
      var resolved = resolveAnswer(text, lang);
      history.push({ role: "user", text: text });
      history.push({
        role: "model",
        text: resolved.text,
        links: resolved.links,
        related: resolved.related
      });
      saveHistory(history);
      input.value = "";
      renderAllMessages();
    }

    function syncCopy() {
      var c = COPY[getLang()];
      fab.setAttribute("aria-label", c.fabAria);
      titleEl.textContent = c.title;
      subtitleEl.textContent = c.subtitle;
      resetBtn.textContent = c.reset;
      closeBtn.setAttribute("aria-label", c.closeAria);
      input.setAttribute("placeholder", c.placeholder);
      input.setAttribute("aria-label", c.placeholder);
      sendBtn.textContent = c.send;
      quoteAnchor.textContent = c.quoteLink + " →";
      telAnchor.textContent = c.telLabel;
      renderCategoryTabs();
      renderAllMessages();
    }

    function setOpen(nextOpen) {
      isOpen = nextOpen;
      panel.hidden = !isOpen;
      panel.classList.toggle("is-open", isOpen);
      fab.classList.toggle("is-open", isOpen);
      fab.setAttribute("aria-expanded", isOpen ? "true" : "false");
      if (isOpen) {
        scrollToBottom();
        setTimeout(function () {
          input.focus();
        }, 60);
      }
    }

    fab.addEventListener("click", function () {
      setOpen(!isOpen);
    });

    closeBtn.addEventListener("click", function () {
      setOpen(false);
      fab.focus();
    });

    resetBtn.addEventListener("click", function () {
      history = [];
      activeCat = "popular";
      saveHistory(history);
      renderCategoryTabs();
      renderAllMessages();
      input.focus();
    });

    form.addEventListener("submit", function (e) {
      e.preventDefault();
      handleUserSubmit(input.value);
    });

    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && isOpen) {
        setOpen(false);
        fab.focus();
      }
    });

    document.addEventListener("pentech:langchange", syncCopy);

    syncCopy();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initChatbot);
  } else {
    initChatbot();
  }
})();
