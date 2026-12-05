/* ==========================================================================
   PENTECH Instant Predictive Search Engine (Pure Offline Static JS)
   - Instant suggestions & matching from the very first character
   - Supports Hangul syllable substring + Hangul Choseong (초성) + English
   - Dynamic related keyword chips (연관 검색어) + full keyboard navigation
   - Works seamlessly offline via file:// and preserves ?lang= state
   ========================================================================== */

(function () {
  var CHOSEONG = [
    "ㄱ","ㄲ","ㄴ","ㄷ","ㄸ","ㄹ","ㅁ","ㅂ","ㅃ","ㅅ",
    "ㅆ","ㅇ","ㅈ","ㅉ","ㅊ","ㅋ","ㅌ","ㅍ","ㅎ"
  ];

  function extractChoseong(str) {
    var res = "";
    for (var i = 0; i < str.length; i++) {
      var code = str.charCodeAt(i);
      if (code >= 0xAC00 && code <= 0xD7A3) {
        var idx = Math.floor((code - 0xAC00) / 588);
        res += CHOSEONG[idx];
      } else {
        res += str.charAt(i);
      }
    }
    return res;
  }

  function isChoseongOnly(str) {
    for (var i = 0; i < str.length; i++) {
      if (CHOSEONG.indexOf(str.charAt(i)) === -1) return false;
    }
    return str.length > 0;
  }

  var SEARCH_INDEX = [
    {
      id: "roof-guard",
      url: "tech-roof-guard.html",
      catKo: "기술공법",
      catEn: "Technology",
      titleKo: "지붕 방수 (루프가드 / Roof Guard)",
      titleEn: "Roof Waterproofing (Roof Guard)",
      descKo: "노후 옥상 5대 하자를 해결하는 노출식 차열 복합 시트 방수 공법 · 특허 5건 보유 (제 10-1134486호 외)",
      descEn: "Exposed heat-reflective composite roof waterproofing eliminating 5 defects (5 Patents).",
      keywords: ["루프가드", "지붕방수", "지붕 방수", "옥상방수", "옥상", "방수", "5대 하자", "차열", "함침", "시트", "1134486", "1606867", "1753604", "2119478", "2470658", "특허", "roof", "roof guard", "waterproofing"]
    },
    {
      id: "wallter-guard",
      url: "tech-wallter-guard.html",
      catKo: "기술공법",
      catEn: "Technology",
      titleKo: "외벽 보수 (월터가드 / Wallter Guard)",
      titleEn: "Exterior Wall Repair (Wallter Guard)",
      descKo: "자체가교 수성 아크릴 및 시트 보강으로 재도장 주기를 8~10년으로 연장하는 외벽 방수 공법 · 특허 3건 보유",
      descEn: "Structural waterproofing and exterior restoration system extending repaint cycles to 8–10 years (3 Patents).",
      keywords: ["월터가드", "외벽보수", "외벽 보수", "외벽방수", "외벽", "균열", "누수", "적벽돌", "재도장", "alc", "1857764", "2470660", "2596351", "특허", "wall", "wallter guard", "facade"]
    },
    {
      id: "pentagard",
      url: "tech-pentagard.html",
      catKo: "기술공법",
      catEn: "Technology",
      titleKo: "지하주차장 바닥 포장 (펜터가드 / Pentagard)",
      titleEn: "Floor Systems (Pentagard)",
      descKo: "고강도·저취 친환경 속건성 수지로 중량 차량 하중과 분진을 방지하는 지하주차장 바닥 공법 · 제 10-2864606호",
      descEn: "High-strength low-odor rapid-cure underground parking slab protection (Patent 10-2864606).",
      keywords: ["펜터가드", "바닥시공", "바닥 시공", "지하주차장", "주차장", "콘크리트", "바닥포장", "바닥", "2864606", "특허", "pentagard", "floor", "parking"]
    },
    {
      id: "road-guard",
      url: "technology.html#road-guard",
      catKo: "기술공법",
      catEn: "Technology",
      titleKo: "미끄럼방지 포장 (로드가드 / Road Guard)",
      titleEn: "Anti-Slip Paving (Road Guard)",
      descKo: "고강도 MMA 레진과 미세골재 복합 코팅으로 경사로·스쿨존·교차로 미끄럼을 방지 · 특허 2건 보유",
      descEn: "MMA anti-slip safety surfacing for parking ramps, crosswalks, and intersections (2 Patents).",
      keywords: ["로드가드", "미끄럼방지", "미끄럼", "경사로", "교차로", "어린이보호구역", "도로포장", "안전포장", "mma", "1924227", "2485610", "특허", "road", "road guard", "anti-slip"]
    },
    {
      id: "polyurea",
      url: "technology.html#polyurea",
      catKo: "기술공법",
      catEn: "Technology",
      titleKo: "친환경 폴리우레아 (Polyurea)",
      titleEn: "Eco Polyurea Waterproofing",
      descKo: "20~30초 초속경화 무이음 친환경 방수재 · KS F 4922 표준 통과 · 특허 제 10-2340369호 보유",
      descEn: "20–30s rapid-cure seamless eco-certified waterproofing (KS F 4922, Patent 10-2340369).",
      keywords: ["폴리우레아", "친환경", "초속경", "도막방수", "방수재", "수영장", "환경표지", "ks f 4922", "2340369", "특허", "polyurea", "eco", "membrane"]
    },
    {
      id: "tech-cert",
      url: "about.html#patents",
      catKo: "특허 및 인증",
      catEn: "Patents & Certs",
      titleKo: "특허 및 인증 자료실 (특허증·환경표지·상표등록증)",
      titleEn: "Patents, Eco-Labels & Trademarks Archive",
      descKo: "방수·보수 특허증 14건, 환경표지 인증서 3건, 상표등록증 등 펜테크 공식 보유 인증서 전체 확인",
      descEn: "Official repository of PENTECH patents, eco-label certificates, and registered trademarks.",
      keywords: ["특허 및 인증", "특허증", "환경표지", "인증서", "상표등록증", "상품등록증", "특허", "인증", "patent", "cert", "eco"]
    },
    {
      id: "aireka-intro",
      url: "aireka.html#intro",
      catKo: "핵심 기술",
      catEn: "AIREKA",
      titleKo: "AIREKA (AI·드론 외벽 균열 정밀 진단)",
      titleEn: "AIREKA (AI & Drone Exterior Inspection)",
      descKo: "1억 화소 이상 드론 촬영과 AI 균열 좌표 분석, 3D 모델링 및 프라이버시 보호 기반 스마트 진단 플랫폼",
      descEn: "100MP+ drone capture, AI crack coordinate mapping, 3D visualization, and automated privacy masking.",
      keywords: ["aireka", "에어레카", "에어", "ai", "드론", "외벽균열", "균열검사", "3d", "3차원", "모델링", "프라이버시", "창문가림", "넥스비전랩", "진단", "drone", "crack", "inspection"]
    },
    {
      id: "aireka-patents",
      url: "aireka.html#patents",
      catKo: "특허·기술",
      catEn: "AIREKA",
      titleKo: "AIREKA 핵심 공동 특허 3건",
      titleEn: "Three Core AIREKA Patents",
      descKo: "건축물 검사 시스템, 프라이버시 보호형 AI 결함 분석, 결함 정합 기반 3차원 모델링 특허",
      descEn: "Building inspection system, privacy-preserving AI defect analysis, and defect-aligned 3D modeling.",
      keywords: ["에어레카 특허", "특허", "공동특허", "넥스비전랩", "3차원 모델링", "결함 분석", "aireka", "patent", "3d"]
    },
    {
      id: "projects-all",
      url: "projects.html?category=all",
      catKo: "시공사례",
      catEn: "Projects",
      titleKo: "전체 시공사례 및 현장 기록",
      titleEn: "All Field Projects & Records",
      descKo: "부산 LG 메트로시티, 포항 삼도, DMC한양, 코스모코스, 필리핀·베트남 해외 방수 시공 사례",
      descEn: "Completed field projects including Busan LG Metro City, Pohang Samdo, DMC Hanyang, and overseas sites.",
      keywords: ["시공사례", "사례", "현장", "포트폴리오", "부산", "lg 메트로시티", "메트로시티", "포항 삼도", "dmc한양", "한양", "해드림", "코스모코스", "필리핀", "베트남", "해외", "projects", "case"]
    },
    {
      id: "projects-roof",
      url: "projects.html?category=roof",
      catKo: "시공사례",
      catEn: "Projects",
      titleKo: "지붕·옥상 방수 시공사례",
      titleEn: "Roof Waterproofing Projects",
      descKo: "공동주택, 학교, 산업시설 지붕 및 옥상 루프가드 복합 방수 적용 사례",
      descEn: "Apartment complex, school, and factory roof waterproofing installations.",
      keywords: ["지붕 시공사례", "옥상 시공사례", "지붕", "옥상", "학교", "공장", "루프가드", "roof projects"]
    },
    {
      id: "projects-wall",
      url: "projects.html?category=wall",
      catKo: "시공사례",
      catEn: "Projects",
      titleKo: "외벽 보수·방수 시공사례",
      titleEn: "Exterior Wall Restoration Projects",
      descKo: "아파트 외벽 재도장, 적벽돌 방수, ALC 공장 외벽 월터가드 보수 사례",
      descEn: "Apartment facade repainting, brick waterproofing, and ALC wall restoration projects.",
      keywords: ["외벽 시공사례", "외벽", "재도장", "적벽돌", "alc", "월터가드", "wall projects"]
    },
    {
      id: "projects-floor",
      url: "projects.html?category=floor",
      catKo: "시공사례",
      catEn: "Projects",
      titleKo: "바닥·지하주차장 시공사례",
      titleEn: "Floor & Parking Projects",
      descKo: "지하주차장 바닥 폴리우레아 및 경사로 미끄럼방지 포장 시공 사례",
      descEn: "Underground parking polyurea floor and anti-slip ramp projects.",
      keywords: ["바닥 시공사례", "지하주차장", "주차장", "바닥", "폴리우레아", "floor projects"]
    },
    {
      id: "projects-ba",
      url: "projects.html#comparison",
      catKo: "시공사례",
      catEn: "Projects",
      titleKo: "시공 전후 비교 확인",
      titleEn: "Before & After Comparison",
      descKo: "적벽돌·외벽 보수 및 옥상 방수 시공 전 노후 상태와 시공 후 마감 상태 비교",
      descEn: "Side-by-side comparison of aging structures before and after PENTECH waterproofing.",
      keywords: ["시공 전후", "전후 비교", "비교", "before", "after", "comparison"]
    },
    {
      id: "about-overview",
      url: "about.html#overview",
      catKo: "회사소개",
      catEn: "Company",
      titleKo: "주식회사 펜테크 회사소개 및 연혁 (2007–2026)",
      titleEn: "About PENTECH & Corporate History",
      descKo: "2007년 설립, 김진수 대표, 건축물 보수·방수 특허 공법 및 AIREKA 개발 연혁",
      descEn: "Founded in 2007, CEO Jin-su Kim, patented waterproofing technologies and AIREKA milestones.",
      keywords: ["회사소개", "펜테크", "기업소개", "연혁", "김진수", "대표", "설립", "2007", "2026", "pentech", "about", "company", "history"]
    },
    {
      id: "about-esg",
      url: "about.html#vision",
      catKo: "회사소개",
      catEn: "Company",
      titleKo: "기업 비전 및 ESG (사단법인 사랑의 파란우산)",
      titleEn: "Corporate Vision & ESG (Blue Umbrella)",
      descKo: "주거 취약계층 주거환경 개선 및 사회공헌 활동을 실천하는 사단법인 사랑의 파란우산",
      descEn: "Community housing support and social contribution through Blue Umbrella Foundation.",
      keywords: ["esg", "사랑의 파란우산", "파란우산", "사회공헌", "비전", "사단법인", "나눔", "vision", "umbrella"]
    },
    {
      id: "about-location",
      url: "about.html#location",
      catKo: "오시는 길",
      catEn: "Location",
      titleKo: "본사·기업부설연구소 및 제2공장 오시는 길",
      titleEn: "Headquarters, R&D Center & Plant 2",
      descKo: "인천광역시 서구 보도진로73번길 10 (가좌동) 본사 및 백범로810번길 27-1 제2공장",
      descEn: "HQ & R&D Center (10 Bodojin-ro 73beon-gil, Seo-gu, Incheon) and Plant 2.",
      keywords: ["오시는 길", "위치", "주소", "본사", "제2공장", "인천", "서구", "가좌동", "보도진로", "백범로", "location", "address", "map"]
    },
    {
      id: "contact-quote",
      url: "contact.html#quote",
      catKo: "견적문의",
      catEn: "Contact",
      titleKo: "견적 문의 및 현장 진단 상담 (1599-7041)",
      titleEn: "Quote Inquiry & Field Consultation (1599-7041)",
      descKo: "지붕 방수, 외벽 보수, 지하주차장 바닥, 폴리우레아 및 AIREKA 드론 진단 견적 상담",
      descEn: "Request technical consultation for roof, wall, parking floor, polyurea, or AIREKA inspection.",
      keywords: ["견적", "견적문의", "문의", "상담", "전화", "1599-7041", "1599", "연락처", "비용", "단가", "고객문의", "quote", "contact", "inquiry"]
    },
    {
      id: "contact-faq",
      url: "contact.html#faq",
      catKo: "고객지원",
      catEn: "FAQ",
      titleKo: "자주 묻는 질문 (FAQ)",
      titleEn: "Frequently Asked Questions (FAQ)",
      descKo: "현장 점검 절차, AIREKA 드론 프라이버시 보호, 동절기 시공, 공사 기간 안내",
      descEn: "Inspection procedure, AIREKA drone privacy masking, weather conditions, and project timeline.",
      keywords: ["faq", "자주 묻는 질문", "질문", "답변", "프라이버시", "겨울", "공사기간"]
    },
    {
      id: "contact-partner",
      url: "contact.html#partner",
      catKo: "협력안내",
      catEn: "Partners",
      titleKo: "협력업체 및 시공 파트너 안내",
      titleEn: "Partner & Subcontractor Information",
      descKo: "루프가드·월터가드·펜터가드 자재 공급 및 전국 시공 네트워크 협력 안내",
      descEn: "Material supply and nationwide certified waterproofing contractor partnership.",
      keywords: ["협력업체", "협력", "파트너", "시공파트너", "대리점", "partner"]
    },
    {
      id: "news-hub",
      url: "news.html",
      catKo: "소식",
      catEn: "News",
      titleKo: "소식 · 언론보도 6선 및 공식 채널 허브",
      titleEn: "Official News Archive, Blog & YouTube Hub",
      descKo: "네이버 공식 블로그(p5727804), 옥상남TV 유튜브(@roofmanTV), 2026 국제공동주택관리산업전 및 AI 대상 보도",
      descEn: "Browse 6 official press articles plus Naver Blog and Oksangnam TV YouTube links.",
      keywords: ["소식", "뉴스", "언론보도", "보도자료", "네이버 블로그", "블로그", "유튜브", "옥상남tv", "킨텍스", "코엑스", "ai 산업대상", "한국주택관리협회", "mou", "news", "blog", "youtube", "media"]
    },
    {
      id: "news-406",
      url: "news.html?news=406",
      catKo: "언론보도",
      catEn: "Press",
      titleKo: "2026 대한민국 AI 산업대상 유지관리 부문 대상 수상",
      titleEn: "Winner: 2026 Korea AI Industry Awards",
      descKo: "드론·AI 외벽 진단 플랫폼 에어레카(AIREKA)의 기술혁신성과 현장 적용성 인정",
      descEn: "Recognized for AIREKA automated facade crack analysis and full-cycle data management.",
      keywords: ["수상", "ai 대상", "대한민국 ai 산업대상", "에어레카 수상", "award"]
    },
    {
      id: "news-408",
      url: "news.html?news=408",
      catKo: "언론보도",
      catEn: "Press",
      titleKo: "펜테크·한국주택관리협회, 관리 선진화 MOU 체결",
      titleEn: "Strategic MOU with Korea Housing Management Association",
      descKo: "공동주택 관리 선진화·산업화 협약 및 한주협 특별회원사 가입",
      descEn: "Partnering with KHMA to standardize apartment exterior inspections and site training.",
      keywords: ["한국주택관리협회", "한주협", "mou", "업무협약", "khma"]
    }
  ];

  var RELATED_SUGGESTIONS_KO = [
    { trigger: "ㄹ", words: ["루프가드", "로드가드"] },
    { trigger: "ㅇ", words: ["AIREKA", "외벽 보수", "월터가드", "오시는 길", "옥상남TV"] },
    { trigger: "ㅈ", words: ["지붕 방수", "지하주차장", "자주 묻는 질문"] },
    { trigger: "ㅍ", words: ["펜터가드", "폴리우레아", "펜테크"] },
    { trigger: "ㄱ", words: ["견적문의", "기업 소개"] },
    { trigger: "ㅅ", words: ["시공사례", "소식", "사랑의 파란우산"] },
    { trigger: "ㅌ", words: ["특허 및 인증", "특허증", "환경표지"] },
    { trigger: "ㅂ", words: ["바닥 시공", "블로그", "부산 LG 메트로시티"] },
    { trigger: "ㄴ", words: ["뉴스", "네이버 블로그", "소식"] },
    { trigger: "ㄷ", words: ["드론", "다큐"] }
  ];

  var DEFAULT_CHIPS_KO = ["루프가드", "월터가드", "AIREKA", "폴리우레아", "시공사례", "견적문의", "특허"];
  var DEFAULT_CHIPS_EN = ["Roof Guard", "Wallter Guard", "AIREKA", "Polyurea", "Projects", "Quote", "Patents"];

  function getCurrentLang() {
    if (window.PENTECH_I18N && typeof window.PENTECH_I18N.getLang === "function") {
      return window.PENTECH_I18N.getLang();
    }
    return "ko";
  }

  function appendLangToUrl(url, lang) {
    var parts = url.split("#");
    var base = parts[0];
    var hash = parts[1] ? "#" + parts[1] : "";
    var sep = base.indexOf("?") === -1 ? "?" : "&";
    if (base.indexOf("lang=") !== -1) return url;
    return base + sep + "lang=" + lang + hash;
  }

  function scoreItem(item, rawQuery, lang) {
    var q = rawQuery.trim().toLowerCase();
    if (!q) return 0;

    var title = (lang === "en" ? item.titleEn : item.titleKo).toLowerCase();
    var desc = (lang === "en" ? item.descEn : item.descKo).toLowerCase();
    var kwAll = item.keywords.join(" ").toLowerCase();
    var chQuery = isChoseongOnly(q) ? q : null;

    var score = 0;

    if (chQuery) {
      var titleCh = extractChoseong(title);
      var kwCh = item.keywords.map(function (k) { return extractChoseong(k.toLowerCase()); });
      if (titleCh.indexOf(chQuery) === 0) score += 100;
      else if (titleCh.indexOf(chQuery) !== -1) score += 70;
      for (var i = 0; i < kwCh.length; i++) {
        if (kwCh[i].indexOf(chQuery) === 0) { score += 85; break; }
        if (kwCh[i].indexOf(chQuery) !== -1) { score += 50; break; }
      }
      return score;
    }

    if (title.indexOf(q) === 0) score += 120;
    else if (title.indexOf(q) !== -1) score += 85;

    for (var j = 0; j < item.keywords.length; j++) {
      var kw = item.keywords[j].toLowerCase();
      if (kw === q) { score += 140; break; }
      if (kw.indexOf(q) === 0) { score += 95; break; }
      if (kw.indexOf(q) !== -1) { score += 60; break; }
    }

    if (kwAll.indexOf(q) !== -1) score += 20;
    if (desc.indexOf(q) !== -1) score += 35;

    return score;
  }

  function getRelatedChips(rawQuery, matchedItems, lang) {
    var q = rawQuery.trim().toLowerCase();
    if (!q) {
      return lang === "en" ? DEFAULT_CHIPS_EN : DEFAULT_CHIPS_KO;
    }

    var chips = [];
    function pushUnique(word) {
      if (chips.indexOf(word) === -1 && chips.length < 7) chips.push(word);
    }

    if (lang === "ko" && isChoseongOnly(q)) {
      var first = q.charAt(0);
      for (var i = 0; i < RELATED_SUGGESTIONS_KO.length; i++) {
        if (RELATED_SUGGESTIONS_KO[i].trigger === first) {
          RELATED_SUGGESTIONS_KO[i].words.forEach(pushUnique);
        }
      }
    }

    matchedItems.forEach(function (entry) {
      var item = entry.item;
      item.keywords.forEach(function (kw) {
        var kl = kw.toLowerCase();
        var isAscii = /^[a-z0-9\s\-]+$/i.test(kw);
        if (lang === "en" && !isAscii) return;
        if (lang === "ko" && isAscii && kw !== "AIREKA" && kw !== "AI" && kw !== "ESG" && kw !== "FAQ") return;

        if (isChoseongOnly(q)) {
          if (extractChoseong(kl).indexOf(q) !== -1) pushUnique(kw);
        } else if (kl.indexOf(q) !== -1 && kl !== q) {
          pushUnique(kw);
        }
      });
    });

    if (chips.length < 4) {
      matchedItems.slice(0, 4).forEach(function (entry) {
        var cleanTitle = (lang === "en" ? entry.item.titleEn : entry.item.titleKo).split(" (")[0];
        pushUnique(cleanTitle);
      });
    }

    return chips;
  }

  function highlightText(text, query) {
    var q = query.trim();
    if (!q || isChoseongOnly(q)) return escapeHtml(text);
    var lower = text.toLowerCase();
    var qLower = q.toLowerCase();
    var idx = lower.indexOf(qLower);
    if (idx === -1) return escapeHtml(text);
    return (
      escapeHtml(text.slice(0, idx)) +
      "<mark class=\"search-mark\">" +
      escapeHtml(text.slice(idx, idx + q.length)) +
      "</mark>" +
      escapeHtml(text.slice(idx + q.length))
    );
  }

  function escapeHtml(str) {
    return str
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function initSiteSearch() {
    var triggerBtns = document.querySelectorAll("#site-search-btn, .js-open-search");
    if (!triggerBtns.length) return;

    var overlay = document.createElement("div");
    overlay.id = "site-search-overlay";
    overlay.className = "search-overlay";
    overlay.setAttribute("role", "dialog");
    overlay.setAttribute("aria-modal", "true");
    overlay.setAttribute("aria-hidden", "true");
    overlay.innerHTML =
      '<div class="search-overlay__backdrop" data-search-close></div>' +
      '<div class="search-overlay__panel">' +
      '  <div class="container search-overlay__inner">' +
      '    <div class="search-input-row">' +
      '      <svg class="search-input-icon" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">' +
      '        <circle cx="11" cy="11" r="7.5"></circle>' +
      '        <line x1="16.5" y1="16.5" x2="21" y2="21"></line>' +
      '      </svg>' +
      '      <input type="search" id="site-search-input" class="search-input" autocomplete="off" spellcheck="false" />' +
      '      <button type="button" id="site-search-clear" class="search-clear-btn" style="display:none;">지우기</button>' +
      '      <button type="button" id="site-search-close" class="search-close-btn" data-search-close>닫기 (ESC)</button>' +
      '    </div>' +
      '    <div class="search-suggest-bar">' +
      '      <span id="search-suggest-label" class="search-suggest-label">연관 검색어</span>' +
      '      <div id="search-suggest-chips" class="search-suggest-chips"></div>' +
      '    </div>' +
      '    <div id="site-search-results" class="search-results" role="listbox"></div>' +
      '  </div>' +
      '</div>';

    document.body.appendChild(overlay);

    var inputEl = document.getElementById("site-search-input");
    var clearBtn = document.getElementById("site-search-clear");
    var closeBtn = document.getElementById("site-search-close");
    var suggestLabel = document.getElementById("search-suggest-label");
    var chipsWrap = document.getElementById("search-suggest-chips");
    var resultsWrap = document.getElementById("site-search-results");

    var activeIdx = -1;
    var lastFocused = null;

    function syncSearchTexts() {
      var lang = getCurrentLang();
      inputEl.setAttribute(
        "placeholder",
        lang === "en"
          ? "Search Roof Guard, Wallter Guard, AIREKA, projects, quote..."
          : "공법명, AIREKA, 시공사례, 견적 등 첫 글자만 입력해 보세요 (예: 루, ㅇ, AI)"
      );
      inputEl.setAttribute("aria-label", lang === "en" ? "Site search" : "사이트 검색어 입력");
      clearBtn.textContent = lang === "en" ? "Clear" : "지우기";
      closeBtn.textContent = lang === "en" ? "Close (ESC)" : "닫기 (ESC)";
    }

    function renderSearch(query) {
      var lang = getCurrentLang();
      var q = query.trim();
      clearBtn.style.display = q ? "inline-flex" : "none";
      activeIdx = -1;

      var matched = [];
      if (q) {
        SEARCH_INDEX.forEach(function (item) {
          var s = scoreItem(item, q, lang);
          if (s > 0) matched.push({ item: item, score: s });
        });
        matched.sort(function (a, b) {
          return b.score - a.score;
        });
      }

      // Render related chips
      var chips = getRelatedChips(q, matched, lang);
      suggestLabel.textContent = q
        ? lang === "en" ? "Related Keywords" : "연관 검색어"
        : lang === "en" ? "Quick Searches" : "추천 검색어";

      chipsWrap.innerHTML = "";
      chips.forEach(function (word) {
        var chip = document.createElement("button");
        chip.type = "button";
        chip.className = "search-chip";
        chip.textContent = word;
        chip.addEventListener("click", function () {
          inputEl.value = word;
          renderSearch(word);
          inputEl.focus();
        });
        chipsWrap.appendChild(chip);
      });

      // Render results
      resultsWrap.innerHTML = "";
      if (!q) {
        var defaults = SEARCH_INDEX.slice(0, 6);
        defaults.forEach(function (item) {
          resultsWrap.appendChild(buildResultNode(item, "", lang));
        });
        return;
      }

      if (!matched.length) {
        var empty = document.createElement("div");
        empty.className = "search-empty";
        empty.textContent =
          lang === "en"
            ? 'No results found for "' + q + '". Try Roof Guard, AIREKA, or Contact.'
            : '"' + q + '"에 대한 검색 결과가 없습니다. 루프가드, 월터가드, AIREKA 등을 입력해 보세요.';
        resultsWrap.appendChild(empty);
        return;
      }

      matched.slice(0, 8).forEach(function (entry) {
        resultsWrap.appendChild(buildResultNode(entry.item, q, lang));
      });
    }

    function buildResultNode(item, query, lang) {
      var a = document.createElement("a");
      a.className = "search-result-item";
      a.href = appendLangToUrl(item.url, lang);
      a.setAttribute("role", "option");

      var cat = lang === "en" ? item.catEn : item.catKo;
      var title = lang === "en" ? item.titleEn : item.titleKo;
      var desc = lang === "en" ? item.descEn : item.descKo;

      a.innerHTML =
        '<div class="search-result-item__main">' +
        '  <span class="search-result-item__cat">' + escapeHtml(cat) + "</span>" +
        '  <strong class="search-result-item__title">' + highlightText(title, query) + "</strong>" +
        '  <p class="search-result-item__desc">' + highlightText(desc, query) + "</p>" +
        "</div>" +
        '<span class="search-result-item__arrow" aria-hidden="true">→</span>';

      a.addEventListener("click", function () {
        closeSearch();
      });
      return a;
    }

    function openSearch() {
      lastFocused = document.activeElement;
      syncSearchTexts();
      overlay.classList.add("is-open");
      overlay.setAttribute("aria-hidden", "false");
      document.body.style.overflow = "hidden";
      renderSearch(inputEl.value);
      setTimeout(function () {
        inputEl.focus();
      }, 40);
    }

    function closeSearch() {
      overlay.classList.remove("is-open");
      overlay.setAttribute("aria-hidden", "true");
      document.body.style.overflow = "";
      if (lastFocused && typeof lastFocused.focus === "function") {
        lastFocused.focus();
      }
    }

    triggerBtns.forEach(function (btn) {
      btn.addEventListener("click", openSearch);
    });

    overlay.querySelectorAll("[data-search-close]").forEach(function (el) {
      el.addEventListener("click", closeSearch);
    });

    clearBtn.addEventListener("click", function () {
      inputEl.value = "";
      renderSearch("");
      inputEl.focus();
    });

    inputEl.addEventListener("input", function () {
      renderSearch(inputEl.value);
    });

    inputEl.addEventListener("keydown", function (e) {
      var items = resultsWrap.querySelectorAll(".search-result-item");
      if (!items.length) return;

      if (e.key === "ArrowDown") {
        e.preventDefault();
        activeIdx = (activeIdx + 1) % items.length;
        updateActive(items);
      } else if (e.key === "ArrowUp") {
        e.preventDefault();
        activeIdx = (activeIdx - 1 + items.length) % items.length;
        updateActive(items);
      } else if (e.key === "Enter" && activeIdx >= 0 && items[activeIdx]) {
        e.preventDefault();
        items[activeIdx].click();
        window.location.href = items[activeIdx].getAttribute("href");
      } else if (e.key === "Enter" && items.length > 0 && activeIdx === -1) {
        e.preventDefault();
        window.location.href = items[0].getAttribute("href");
      }
    });

    function updateActive(items) {
      items.forEach(function (el, idx) {
        el.classList.toggle("is-active", idx === activeIdx);
      });
      if (items[activeIdx]) {
        items[activeIdx].scrollIntoView({ block: "nearest" });
      }
    }

    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && overlay.classList.contains("is-open")) {
        closeSearch();
        return;
      }
      var tag = document.activeElement ? document.activeElement.tagName : "";
      var typing = tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT";
      if ((e.key === "/" && !typing) || ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k")) {
        e.preventDefault();
        if (overlay.classList.contains("is-open")) closeSearch();
        else openSearch();
      }
    });

    document.addEventListener("pentech:langchange", function () {
      if (overlay.classList.contains("is-open")) {
        syncSearchTexts();
        renderSearch(inputEl.value);
      }
    });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initSiteSearch);
  } else {
    initSiteSearch();
  }
})();
