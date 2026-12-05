/* ==========================================================================
   PENTECH Bilingual Dictionary & Language Persistence (KR / EN)
   Works completely offline via file:// using URL query params + localStorage.
   ========================================================================== */

(function () {
  var TRANSLATIONS = {
    ko: {
      // Navigation & Common
      "nav.about": "회사소개",
      "nav.technology": "기술공법",
      "nav.projects": "시공사례",
      "nav.aireka": "AIREKA",
      "nav.news": "소식",
      "nav.contact": "견적문의",
      "nav.cert": "특허 및 인증",
      "nav.skip": "본문 바로가기",
      "btn.detail": "자세히 보기",
      "btn.top": "상단으로 이동",
      "btn.menu": "메뉴 열기",
      "btn.close": "닫기",
      "btn.quote": "견적 문의하기",
      "btn.search": "사이트 검색",
      "asset.photo_needed": "공식 사진 교체 영역 (assets/images/)",
      "asset.video_needed": "공식 영상 교체 영역 (assets/videos/)",
      "asset.doc_needed": "공식 인증·특허 자료 교체 영역 (assets/documents/)",

      // Hero Video (16s Timeline)
      "hero.play": "재생",
      "hero.pause": "일시정지",
      "hero.scroll": "아래로 스크롤",
      "hero.fullVideo": "Full 영상 보러가기",
      "hero.muteToggle": "소리 켜기/끄기",
      "hero.playToggle": "영상 재생/일시정지",
      "hero.watch": "YouTube 원본 보기 ↗",
      "hero.finale.caption": "건축물 유지관리의 기준, 주식회사 펜테크",
      "hero.scene0.tag": "00–03초 · 정적 건축물 전경",
      "hero.scene0.title": "건축물의 내구성과 가치를 지키는 건설 기술 기업",
      "hero.scene0.sub": "오랜 현장 경험과 특허 공법으로 공동주택과 산업시설의 안전을 책임집니다.",
      "hero.scene1.tag": "03–07초 · 실제 시공 현장",
      "hero.scene1.title": "현장 작업자의 정밀한 시공으로 완성되는 방수·보수",
      "hero.scene1.sub": "지붕 방수부터 외벽 보수, 지하주차장 바닥까지 표준화된 공정을 적용합니다.",
      "hero.scene2.tag": "07–11초 · AIREKA 기술",
      "hero.scene2.title": "AIREKA — 드론과 AI 기반 외벽 균열 정밀 진단",
      "hero.scene2.sub": "육안 점검의 한계를 넘어 데이터와 좌표로 건물 외벽을 분석합니다.",
      "hero.scene3.tag": "11–13초 · 기업 슬로건",
      "hero.scene3.title": "경험에 데이터를 더하다.",
      "hero.scene3.sub": "민원은 줄이고, 책임은 분명하게.",

      // Section 03: Company
      "company.eyebrow": "COMPANY",
      "company.title": "경험에 데이터를 더하는 건설 보수·방수 전문 기업",
      "company.desc": "(주)펜테크는 지붕·옥상 방수, 외벽 보수, 지하주차장 바닥 포장, 친환경 폴리우레아 공법을 보유한 건축물 유지보수 전문 기업입니다. AI·드론 기반 진단 플랫폼 AIREKA를 통해 투명하고 책임감 있는 시공 문화를 만듭니다.",
      "company.v1.label": "EXPERIENCE",
      "company.v1.text": "2007년 설립 이후 축적된 건축 보수·방수 특허 공법과 현장 시공 노하우",
      "company.v2.label": "DATA",
      "company.v2.text": "드론 초고해상도 촬영과 AI 균열 분석을 결합한 객관적 진단 근거 제시",
      "company.v3.label": "TRUST",
      "company.v3.text": "시공 전·중·후 공정 기록 공개와 사단법인 사랑의 파란우산을 통한 ESG 실천",
      "company.cta": "회사소개 자세히 보기",
      "company.photo.label": "PENTECH · AIREKA AI·드론 외벽 정밀 진단",

      // Section 04: Technology
      "tech.eyebrow": "TECHNOLOGY",
      "tech.title": "현장의 문제를 해결하는 핵심 기술공법",
      "tech.desc": "각 공법 이미지에 마우스를 올리면 실제 공정 사진이 하나의 연속 영상으로 자동 재생되며, 클릭 시 보유 특허와 상세 공정을 확인할 수 있습니다.",
      "tech.cta": "전체 기술공법 보기",
      "tech.hoverBadge": "마우스 오버 시 공정 연속 재생",
      "tech.roof.meta": "ROOF GUARD · 지붕·옥상 방수 · 특허 5건",
      "tech.roof.title": "루프가드 (지붕 방수)",
      "tech.roof.desc": "연교차로 발생하는 노후 옥상의 5대 하자(들뜸·균열·박리·누수·열화) 문제를 해결하는 노출식 차열 복합 시트 방수 공법입니다.",
      "tech.wall.meta": "WALLTER GUARD · 외벽 보수·방수 · 특허 3건",
      "tech.wall.title": "월터가드 (외벽 보수)",
      "tech.wall.desc": "단순 미관 도장이 아닌 구조적 안전과 재도장 주기 연장(5년→8~10년)을 구현하는 고탄성 외벽 보수·방수 공법입니다.",
      "tech.pentagard.meta": "PENTAGARD · 지하주차장 포장 · 특허 보유",
      "tech.pentagard.title": "펜터가드 (지하주차장 포장)",
      "tech.pentagard.desc": "차량 하중·타이어 마찰·습기에 강한 고강도 수지 시스템과 저취 친환경 속건성으로 지하주차장 바닥을 보호합니다.",
      "tech.roadgard.meta": "ROAD GUARD · 미끄럼방지 포장 · 특허 2건",
      "tech.roadgard.title": "로드가드 (미끄럼방지 포장)",
      "tech.roadgard.desc": "고강도 MMA 레진과 내마모 미세골재 복합 코팅으로 교차로·경사로·스쿨존의 우천 시 미끄럼 사고를 예방합니다.",
      "tech.floor.meta": "PENTAGARD · ROAD GUARD",
      "tech.floor.title": "바닥 시공 (펜터가드·로드가드)",
      "tech.floor.desc": "지하주차장 중하중 콘크리트 바닥 보호 및 경사로·교차로 미끄럼 사고 예방을 위한 고강도 포장 솔루션입니다.",
      "tech.poly.meta": "POLYUREA · 친환경 방수재 · 특허·KS인증",
      "tech.poly.title": "폴리우레아 (친환경 방수재)",
      "tech.poly.desc": "분사 후 20~30초 내 초속경화되는 무이음(Seamless) 친환경 방수재로 지붕·주차장·수조까지 신속하게 시공합니다.",

      // Section 05: AIREKA
      "aireka.pillars": "DRONE · AI · INSPECTION",
      "aireka.lead": "건물을 바라보는 새로운 시선.",
      "aireka.copy": "드론과 AI를 활용한 외벽 균열 검사 시스템입니다. 1억 화소 이상 드론으로 고층 외벽을 촬영하고, AI가 균열의 위치와 폭을 분석해 3차원 모델로 시각화합니다.",
      "aireka.s1.title": "초고해상도 드론 촬영",
      "aireka.s1.desc": "사람이 접근하기 어려운 고층 외벽의 미세 균열까지 누락 없이 기록합니다.",
      "aireka.s2.title": "AI 자동 분석 및 좌표화",
      "aireka.s2.desc": "균열 위치, 폭, 길이를 객관적 데이터로 산출하여 보수 범위를 명확히 합니다.",
      "aireka.s3.title": "프라이버시 보호 처리",
      "aireka.s3.desc": "창문 등 세대 사생활 노출 우려 영역을 AI가 자동으로 인식해 가림 처리합니다.",
      "aireka.s4.title": "시공 전·중·후 공정 검증",
      "aireka.s4.desc": "보수 전부터 마감까지 단계별 기록을 비교하여 시공 품질을 투명하게 확인합니다.",
      "aireka.cta": "AIREKA 전용 페이지 보기",
      "aireka.video.label": "DYNAMIC LOOP · 드론 외벽 검사 과정",

      // Section 06: Projects
      "projects.eyebrow": "PROJECTS",
      "projects.title": "실제 현장으로 증명된 시공사례",
      "projects.desc": "동적인 시공 공정 영상과 정적인 시공 전후 비교 자료를 통해 현장의 변화를 확인하십시오.",
      "projects.cta": "시공사례 전체 보기",
      "projects.loop.title": "실제 시공 공정 반복 영상",
      "projects.loop.desc": "지붕 시트 함침, 외벽 균열 보수, 바닥 도장 공정을 5~8초 단위 무음 반복 MP4로 구성합니다.",
      "projects.ba.title": "시공 전후 비교 확인",
      "projects.ba.before": "시공 전",
      "projects.ba.after": "시공 후",
      "projects.ba.beforeDesc": "월터가드 적벽돌·외벽 방수 시공 전 노후 및 누수 상태 (옥상남TV 현장 기록)",
      "projects.ba.afterDesc": "월터가드 외벽 보수·방수 시공 완료 상태 (옥상남TV 현장 기록)",
      "projects.p1.meta": "외벽 보수 · 월터가드 · AIREKA",
      "projects.p1.title": "아파트 외벽 재도장·방수 및 코스모코스 ALC 외벽 현장",
      "projects.p1.desc": "아파트 외벽 재도장 및 인천 코스모코스 공장 ALC 외벽에 월터가드 방수 공법을 적용한 사례입니다.",
      "projects.p2.meta": "지붕·옥상 · 루프가드",
      "projects.p2.title": "부산 LG 메트로시티·해드림 APT 루프가드 방수 현장",
      "projects.p2.desc": "공동주택 옥상 슬래브 및 지붕에 고탄성 루프가드 복합 방수 공법을 적용한 대표 현장입니다.",
      "projects.p3.meta": "바닥·해외 시공 · 폴리우레아·루프가드",
      "projects.p3.title": "지하주차장 폴리우레아 및 필리핀·베트남 해외 방수",
      "projects.p3.desc": "지하주차장 바닥 폴리우레아 시공과 필리핀·베트남 등 해외 방수 프로젝트를 수행했습니다.",

      // Section 07: Trust
      "trust.eyebrow": "TRUST & CREDENTIALS",
      "trust.title": "공식 자료로 확인하는 기술 신뢰성",
      "trust.desc": "펜테크가 보유한 특허, 친환경 인증, 단체표준 및 검증된 기업 연혁입니다.",
      "trust.cta": "특허·연혁 상세 보기",
      "trust.h1.year": "2024–2026",
      "trust.h1.text": "AI·드론 외벽 균열 진단 시스템 ‘AIREKA’ 런칭 및 핵심 특허 3건 확보, 본사·공장 확장 준공, 사단법인 ‘사랑의 파란우산’ 설립",
      "trust.h2.year": "2020–2023",
      "trust.h2.text": "포항 삼도·DMC한양 외벽 방수 적용, 건축·포장공사업 면허 취득, 연구개발전담부서 인정 및 다수 특허·KC인증 획득",
      "trust.h3.year": "2007–2019",
      "trust.h3.text": "(주)펜테크 설립, 무기질·외벽시트·반사차열 공법 특허 및 단체표준인증 취득, 로드가드 상표 등록 및 해외 수출",
      "trust.c1.title": "특허 공법 및 AIREKA 외관검사 특허",
      "trust.c1.sub": "탄성복합방수(루프가드), 외벽보수(월터가드), AI·드론 외관검사·프라이버시·3D 모델링 특허",
      "trust.c2.title": "환경표지 인증 및 KC인증",
      "trust.c2.sub": "루프가드 프리미엄, 폴리우레아, 도막형 바닥재 등 친환경 인증 보유",
      "trust.c3.title": "공식 시험성적서 및 조달 등록",
      "trust.c3.sub": "조달 등록 및 단체표준인증 자료 (공식 문서 교체 영역)",

      // Section 08: Media
      "media.eyebrow": "NEWS & MEDIA",
      "media.title": "소식 · 공식 블로그 및 옥상남TV",
      "media.desc": "네이버 공식 블로그, 유튜브 @roofmanTV, 그리고 주요 언론에 소개된 펜테크와 AIREKA의 최신 소식을 확인하십시오.",
      "media.allNews": "전체 소식·뉴스 보기",
      "media.tv.meta": "YOUTUBE · 옥상남TV",
      "media.tv.title": "옥상을 지켜주는 남자, 현장 실무 영상 아카이브",
      "media.tv.desc": "김진수 대표가 직접 전국 아파트·학교 방수 현장의 원인과 해결 과정을 투명하게 전달합니다.",
      "media.blog.title": "펜테크 공식 네이버 블로그",
      "media.blog.desc": "아파트·학교·공장 지붕 방수와 외벽 보수 현장 리포트, AIREKA 점검 기록 및 공법 안내를 실시간으로 발행합니다.",
      "media.blog.cta": "네이버 블로그 바로가기 ↗",
      "media.official.title": "펜테크 공식 홈페이지 소식란",
      "media.official.desc": "공식 보도자료, 전시회 참가 소식 및 기관 협약 원문 갤러리 페이지로 바로 이동합니다.",
      "media.official.cta": "공식 소식 게시판 보기 ↗",
      "media.n1.meta": "AIREKA · 기술 소식",
      "media.n1.title": "AI·드론 기반 건축물 외관 검사 핵심 특허 3건 확보",
      "media.n1.desc": "프라이버시 보존형 AI 결함 분석 및 3차원 모델링 기술로 공동주택 외벽 진단 표준을 고도화했습니다.",
      "media.n2.meta": "ESG · 사회공헌",
      "media.n2.title": "사단법인 ‘사랑의 파란우산’ 설립 및 ESG 경영 실천",
      "media.n2.desc": "지역사회 상생과 주거 안전 지원 활동을 통해 기업의 사회적 책임을 이어가고 있습니다.",
      "media.n3.meta": "PARTNERSHIP · 글로벌",
      "media.n3.title": "해외 기관 업무협약(MOU) 및 방수 기술 교류 확대",
      "media.n3.desc": "베트남 하이펙글로벌·짜빈대학교, 중국 신생그룹 등 글로벌 파트너십을 체결했습니다.",

      // Section 09: Contact Banner
      "contact.eyebrow": "CONTACT",
      "contact.title": "건물 진단부터 방수·보수 견적까지 바로 상담하십시오.",
      "contact.desc": "대표번호 1599-7041 또는 온라인 견적 문의를 통해 건물 유형과 현장에 맞는 전문 상담을 안내받으실 수 있습니다.",
      "contact.q1.title": "견적 문의",
      "contact.q1.sub": "현장 정보 입력 및 시연용 접수",
      "contact.q2.title": "상담 문의",
      "contact.q2.sub": "대표전화 1599-7041 안내",
      "contact.q3.title": "자주 묻는 질문",
      "contact.q3.sub": "공법·진단·시공 궁금증 확인",
      "contact.q4.title": "협력업체 안내",
      "contact.q4.sub": "시공 파트너 및 제휴 문의",

      // Section 10: Footer Sitemap
      "footer.col.about": "회사소개",
      "footer.about.1": "기업소개",
      "footer.about.2": "기업 연혁",
      "footer.about.3": "기업 비전",
      "footer.about.4": "특허 및 인증",
      "footer.about.5": "오시는 길",
      "footer.col.tech": "기술공법",
      "footer.tech.1": "지붕 방수",
      "footer.tech.2": "외벽 보수",
      "footer.tech.3": "바닥 시공",
      "footer.tech.4": "루프가드",
      "footer.tech.5": "월터가드",
      "footer.tech.6": "펜터가드",
      "footer.tech.7": "로드가드",
      "footer.tech.8": "폴리우레아",
      "footer.col.projects": "시공사례",
      "footer.projects.1": "전체 시공사례",
      "footer.projects.2": "지붕 시공사례",
      "footer.projects.3": "외벽 시공사례",
      "footer.projects.4": "바닥 시공사례",
      "footer.projects.5": "시공 전후 비교",
      "footer.col.aireka": "AIREKA",
      "footer.aireka.1": "AIREKA 소개",
      "footer.aireka.2": "드론 검사 기술",
      "footer.aireka.3": "AI 외벽 균열 검사",
      "footer.aireka.4": "관련 공식 영상",
      "footer.col.support": "고객지원",
      "footer.support.1": "견적 문의",
      "footer.support.2": "상담 문의",
      "footer.support.3": "자주 묻는 질문",
      "footer.support.4": "협력업체 안내",
      "footer.col.media": "미디어",
      "footer.media.1": "기업 소식",
      "footer.media.blog": "네이버 블로그",
      "footer.media.2": "옥상남TV",
      "footer.media.3": "공식 영상",
      "footer.company.name": "주식회사 펜테크 (PENTECH Co., Ltd.)",
      "footer.company.hq": "본사 및 기업부설연구소: 인천광역시 서구 보도진로73번길 10 (가좌동)",
      "footer.company.factory": "제2공장: 인천광역시 서구 백범로810번길 27-1",
      "footer.company.tel": "대표 고객문의: 1599-7041  |  공식 홈페이지: https://pentech.kr",
      "footer.copy": "© PENTECH Co., Ltd. 본 페이지는 펜테크 공식 자료를 바탕으로 제작된 기업 홈페이지 리디자인 프로젝트입니다.",

      // About Page
      "about.hero.title": "건축물의 수명을 연장하는 정직한 기술과 데이터",
      "about.hero.desc": "2007년 설립 이래 지붕·외벽·바닥 방수 공법 개발부터 AI·드론 외벽 진단 플랫폼 AIREKA까지, 펜테크는 현장의 기준을 높여왔습니다.",
      "about.overview.title": "기업소개",
      "about.overview.p1": "주식회사 펜테크(대표 김진수)는 건축물 유지보수 및 방수·도장 분야에 특화된 건설 기술 기업입니다. 자체 연구개발전담부서와 생산 공장을 기반으로 루프가드(지붕), 월터가드(외벽), 펜터가드 및 로드가드(바닥), 친환경 폴리우레아 공법을 직접 개발·시공합니다.",
      "about.overview.p2": "기존의 경험 위주 점검에서 나아가 드론과 AI 기반 외벽 균열 진단 플랫폼 ‘AIREKA’를 구축하여 관리주체와 시공사 간 갈등을 줄이고 투명한 유지관리 체계를 제공합니다.",
      "about.vision.title": "기업 비전 및 ESG 경영",
      "about.vision.p1": "“경험에 데이터를 더하다. 민원은 줄이고, 책임은 분명하게.” 펜테크는 꼭 필요한 보수 범위를 객관적 근거로 진단하고, 사단법인 ‘사랑의 파란우산’을 통해 지역사회 취약계층의 주거 안전을 지원하고 있습니다.",
      "about.location.title": "오시는 길",
      "about.location.hq": "본사 및 기업부설연구소",
      "about.location.hqAddr": "인천광역시 서구 보도진로73번길 10 (가좌동)",
      "about.location.f2": "제2공장",
      "about.location.f2Addr": "인천광역시 서구 백범로810번길 27-1",
      "about.location.tel": "대표 고객문의",

      // Technology Page
      "techpage.hero.title": "건물 부위별 최적화된 펜테크 특허 방수·보수 공법",
      "techpage.hero.desc": "루프가드·월터가드·펜터가드·로드가드·폴리우레아까지 공식 특허 공법과 검증된 공정 시스템을 제공합니다.",
      "techpage.label.scope": "적용 분야",
      "techpage.label.process": "시공 공정",
      "techpage.label.perf": "시험 성적",
      "techpage.patents.heading": "보유 특허 (PATENTS)",
      "techpage.roof.desc": "연간 50℃ 이상의 온도 차와 부실 시공으로 반복되는 노후 옥상의 5대 하자(균열·들뜸·누수·박리·배수 불량)를 한 번에 해결하는 노출식 차열 복합 시트 방수 시스템입니다. 10년 이상 내구성과 약 15℃ 표면 온도 저감 효과를 구현합니다.",
      "techpage.roof.scope": "지붕 슁글(박공), 슬라브, 기와, 칼라 강판, 파라펫",
      "techpage.roof.process": "하도 → 코너 띠 작업 → 보강시트 부착·중도 함침 → 중도 1·2차 → 상도 차열 코팅",
      "techpage.roof.perf": "중도 인장강도 3.3 N/mm² · 파단 신장률 618% · 인열강도 7.0 N/mm · 차열 약 15℃ 저감",
      "techpage.roof.p1": "노출식 차열 복합방수공법",
      "techpage.roof.p2": "습기유도로 적용 옥상방수공법",
      "techpage.roof.p3": "무기질 복합 방수공법",
      "techpage.roof.p4": "건물 옥상면 반사차열공법",
      "techpage.roof.p5": "탄성 복합방수공법",
      "techpage.wall.desc": "외벽 균열·백화·박리를 단순 미관 문제가 아닌 철근 부식과 단열재 습윤으로 이어지는 구조적 문제로 보고 설계된 외벽 전용 보수·방수 공법입니다. 자체가교(Self-crosslinking) 100% 수성 아크릴 수지 코팅과 복합시트 보강으로 재도장 주기를 기존 5년에서 8~10년으로 대폭 연장합니다.",
      "techpage.wall.scope": "ALC 블럭, 적벽돌, 노출 콘크리트, 타일, 드라이비트, PC 구조 외벽",
      "techpage.wall.process": "백업제·외부용 퍼티 → 하도(월터가드) → 중도 1차 → 시트 부착·함침 → 중도 2차 → 상도 (AIREKA AI 균열 진단 연계)",
      "techpage.wall.perf": "은폐율 98% · 확산반사율 93% · 촉진 내후성 500시간 이상 없음 · 발수성 R8 합격",
      "techpage.wall.p1": "건축물 외벽 시트보수공법 및 고정장치",
      "techpage.wall.p2": "건물 외벽 보수 보강 및 방수공법",
      "techpage.wall.p3": "융복합형 차열방수페인트",
      "techpage.floor.pentagard.desc": "차량 하중, 타이어 마찰, 습기로 인한 콘크리트 분진 발생과 타이어 자국, 미끄럼 위험을 해결하는 고강도 지하주차장 바닥 포장 시스템입니다. 유기화합물(VOC) 발생이 거의 없는 친환경·저취 조성과 동절기 속건성으로 시공 후 약 1일 내 차량 통행 재개가 가능합니다.",
      "techpage.pentagard.scope": "아파트·쇼핑몰·물류센터 지하주차장(실내), 실험실 및 공장 바닥",
      "techpage.pentagard.process": "1차 바탕면 균열 보수(백업제 충진·V커팅) → 2차 펜터가드 하도 → 3차 펜터가드 중/상도",
      "techpage.pentagard.perf": "SUV·상용차 중량 내하력 확보 · 일반 에폭시 대비 주행 소음 저감 · 동절기 속건 시공",
      "techpage.pentagard.p1": "친환경 폴리우레탄계 포장도료",
      "techpage.floor.roadgard.desc": "비·눈·결빙과 수막 현상으로 인한 빗길 사고 및 보행자 낙상을 예방하기 위해 미세골재 입도를 정밀 설계한 미끄럼방지 안전 포장 공법입니다. 고강도 MMA 레진과 내마모 골재 복합 코팅 구조로 골재 탈락을 최소화하고 제설제·유분에 높은 내구성을 유지합니다.",
      "techpage.roadgard.scope": "아스팔트·콘크리트 도로, 횡단보도·어린이 보호구역, 경사로, 학교 보도·스탠드",
      "techpage.roadgard.process": "아스팔트: 단일 공정 MMA 도포 / 콘크리트: 작업 전 바탕정리 → 1차 하도 → 2차 MMA 도포",
      "techpage.roadgard.perf": "우천·건조 상태 모두 안전 마찰계수 충족 · 반복 통행 마모 시험 통과 · 자외선 색 유지력 확보",
      "techpage.roadgard.p1": "바닥재 시공방법 및 바닥재",
      "techpage.roadgard.p2": "내마모성 및 차열성 미끄럼방지 포장재",
      "techpage.polyurea.desc": "고습·저온 환경과 급속·긴급 보수 현장에서 기존 에폭시·우레탄 도막방수의 한계를 극복한 초속경화 친환경 방수 공법입니다. 분사 후 20~30초 내 즉시 경화되어 이음새 없는(Seamless) 방수층을 형성하며, 수용제 무독성 타입으로 수조·수영장까지 적용 가능합니다.",
      "techpage.polyurea.scope": "지붕, 지하주차장(실내), 실외 바닥, 실험실·공장 바닥, 수영장·저수조",
      "techpage.polyurea.process": "1차 균열 보수(백업제·V커팅) → 2차 하도 → 3차 바탕 조정 → 4차 중도 → 5차 차열 상도",
      "techpage.polyurea.perf": "KS F 4922 폴리우레아 수지 도막방수재 산업표준심의 통과 · 파단 신장률 618%(중도) · 무독성 친환경 인증",
      "techpage.polyurea.p1": "차열특성의 폴리우레아 도막방수재",

      // Projects Page
      "projpage.hero.title": "현장 공정과 결과로 입증하는 시공사례",
      "projpage.hero.desc": "카테고리별 시공사례를 분류해 확인하고, 이미지를 클릭하면 공법 상세와 공식 사진 교체 안내를 볼 수 있습니다.",
      "projpage.filter.all": "전체 시공사례",
      "projpage.filter.roof": "지붕 방수",
      "projpage.filter.wall": "외벽 보수",
      "projpage.filter.floor": "바닥 시공",
      "projpage.modal.method": "적용 공법",
      "projpage.modal.scope": "시공 부위",
      "projpage.modal.note": "자료 확인 안내",
      "projpage.modal.noteBody": "본 사례는 펜테크 공식 홈페이지 및 보도자료에서 확인된 실제 적용 현장입니다. 현장별 상세 준공 사진은 assets/images/projects/ 폴더에 공식 사진을 추가하여 교체하십시오.",

      // AIREKA Page
      "airekapage.hero.title": "건물을 바라보는 새로운 시선, AIREKA",
      "airekapage.hero.desc": "드론과 인공지능(AI) 기술을 결합하여 아파트 및 고층 건축물의 외벽 균열과 누수 위험 요소를 객관적 데이터로 진단하는 외벽 유지관리 플랫폼입니다.",
      "airekapage.drone.title": "01. 초고해상도 드론 촬영 기술",
      "airekapage.drone.desc": "1억 화소 이상의 고성능 드론을 활용해 로프 작업이나 육안으로 확인하기 어려운 고층 외벽의 미세 균열을 안전하고 빠짐없이 촬영합니다.",
      "airekapage.ai.title": "02. AI 외벽 균열 분석 및 3D 모델링",
      "airekapage.ai.desc": "AI가 촬영 이미지에서 균열의 위치, 폭, 길이를 자동 판독해 좌표 기반 데이터로 산출합니다. 건물을 3차원(3D) 모델로 시각화하여 동·층·세대별 외벽 상태를 누구나 직관적으로 확인할 수 있으며, 창문 등 사생활 보호 영역은 AI가 자동 가림 처리합니다.",
      "airekapage.verify.title": "03. 시공 전·중·후 원스톱 검증 관리",
      "airekapage.verify.desc": "균열 보수 전, 퍼티 보수 후, 최종 마감 후 단계별 상태를 기록하고 비교하여 실제 보수 이행 여부를 객관적으로 검증합니다.",
      "airekapage.patent.title": "AIREKA 관련 핵심 특허 3건",
      "airekapage.patent.list": "건축물 외관 검사 시스템 · 프라이버시 보존형 AI 기반 건축물 외벽 결함 분석 시스템 · 결함 인지형 건축물 외벽 3차원 모델링 시스템 (공동 확보)",

      // Contact Page
      "contactpage.hero.title": "견적 및 기술 상담 문의",
      "contactpage.hero.desc": "방수·외벽 보수·바닥 시공 및 AIREKA 드론 진단 관련 문의를 남겨주시면 담당 절차에 따라 안내해 드립니다.",
      "contactpage.demo": "시연용 안내: 본 견적 문의 양식은 학술/포트폴리오 시연용으로 제작되었으며, 입력된 정보는 외부 서버로 전송되거나 저장되지 않습니다.",
      "contactpage.form.name": "성함 / 담당자명",
      "contactpage.form.phone": "연락처",
      "contactpage.form.org": "아파트 단지명 / 건물명",
      "contactpage.form.service": "문의 분야",
      "contactpage.form.message": "문의 내용",
      "contactpage.form.submit": "입력 내용 검증 및 시연 접수",
      "contactpage.form.successTitle": "시연용 견적 문의 입력 검증이 완료되었습니다.",
      "contactpage.form.successDesc": "실제 개인정보 수집 및 서버 전송은 이루어지지 않으며, 실제 상담이 필요하신 경우 대표번호 1599-7041로 연락해 주십시오.",
      "contactpage.faq.title": "자주 묻는 질문 (FAQ)",
      "contactpage.partner.title": "전국 92개 공식 협력업체 안내",
      "contactpage.partner.desc": "전국 각 지역에서 펜테크 특허 공법을 책임 시공하는 공식 협력사 네트워크입니다. 협력사 아이콘을 클릭하거나 아래 검색창에서 지역·업체명·연락처로 빠르게 조회하실 수 있습니다.",

      // News Hub & Articles
      "newspage.hero.title": "펜테크 공식 소식 · 언론보도 아카이브",
      "newspage.hero.desc": "공식 네이버 블로그, 유튜브 @roofmanTV 채널, 그리고 주요 언론에 보도된 펜테크·AIREKA 최신 소식을 한곳에서 확인하십시오.",
      "newspage.subnav.channels": "공식 채널 바로가기",
      "newspage.subnav.press": "언론보도 6건",
      "newspage.channels.title": "공식 미디어 및 소통 채널",
      "newspage.channels.desc": "실시간 현장 시공 후기, 방수 기술 칼럼, AIREKA 진단 사례를 네이버 블로그와 유튜브에서 직접 확인하실 수 있습니다.",
      "newspage.press.title": "공식 언론보도 종합 6선",
      "newspage.press.desc": "카드를 클릭하면 해당 기사의 핵심 내용 전문을 바로 읽을 수 있으며, 원문 링크를 통해 펜테크 공식 보도 페이지로 이동합니다.",
      "newspage.filter.all": "전체 소식 (6)",
      "newspage.filter.ai": "AI·에어레카",
      "newspage.filter.award": "수상·협약",
      "newspage.filter.expo": "전시회·공법",
      "newspage.readFull": "기사 전문 보기",
      "newspage.sourceLink": "원문 ↗",
      "newspage.modal.original": "펜테크 공식 원문 보기 ↗",
      "news.407.title": "공사 견적 비교부터 에너지 분석까지…공동주택관리산업전서 눈길",
      "news.407.summary": "킨텍스 ‘2026 국제공동주택관리산업전’에서 드론·AI 외벽 진단 솔루션 ‘에어레카(AIREKA)’와 루프가드·월터가드·펜터가드 등 공동주택 유지보수 핵심 기술을 선보였습니다.",
      "news.405.title": "펜테크, 드론·AI 활용한 아파트 외벽 진단 기술 선보여",
      "news.405.summary": "공사 전 균열 탐지, 퍼티 보수 후 누락 점검, 도장 준공 후 최종 검증까지 3단계 데이터를 3D 건물 화면으로 제공하는 에어레카 기술과 ESG 친환경대전 참가 소식을 전했습니다.",
      "news.404.title": "펜테크, 킨텍스·코엑스 동시 참가… AI 외벽진단·방수 기술로 시장 공략",
      "news.404.summary": "에어레카로 국내외 20개 현장·2만5,000세대 계약을 확보하고 ‘건축물 외관 검사 시스템’ 특허를 등록했으며, 공공시장에는 폴리우레아·루프가드 공법을 동시 제시했습니다.",
      "news.406.title": "펜테크, 2026 대한민국 AI 산업대상 유지관리 부문 대상 수상",
      "news.406.summary": "드론 촬영 이미지 AI 분석으로 균열·박리 하자를 자동 탐지하고 시공 전·중·후 이력을 데이터화한 플랫폼 ‘에어레카’의 혁신성을 인정받아 AI 기반 유지관리 부문 대상을 수상했습니다.",
      "news.414.title": "‘2026 대한민국 AI 산업 대상’ AI 기반 유지관리 기술혁신 부문 수상",
      "news.414.summary": "40년간 축적한 방수·도장 기술에 드론·AI 분석을 접목해 건축물 유지보수를 ‘경험 중심’에서 ‘데이터 기반 관리’로 전환한 공로를 높이 평가받았습니다.",
      "news.408.title": "펜테크·한국주택관리협회, 관리 선진화·산업화 MOU 체결",
      "news.408.summary": "공동주택 및 집합건물 관리 선진화를 위한 업무협약(MOU) 체결 및 한주협 특별회원사 가입으로 기술·정보 교류 및 현장 교육 지원을 확대합니다.",

      // Dedicated Tech & Cert Pages
      "techpage.viewPage": "공법 상세 페이지 보기",
      "techpage.allCerts": "특허 및 인증 전체 보기",
      "certpage.hero.title": "기술로 증명하고, 인증으로 신뢰를 완성합니다",
      "certpage.hero.desc": "펜테크가 보유한 방수·보수 및 AIREKA 특허증, 환경표지 인증서, 상표등록증 공식 원본 자료를 확인하십시오.",
      "certpage.filter.all": "전체 인증서",
      "certpage.filter.patent": "특허증",
      "certpage.filter.eco": "환경표시 인증서",
      "certpage.filter.trademark": "상표등록증"
    },
    en: {
      "nav.about": "Company",
      "nav.technology": "Technology",
      "nav.projects": "Projects",
      "nav.aireka": "AIREKA",
      "nav.news": "News",
      "nav.contact": "Contact",
      "nav.cert": "Patents & Certs",
      "nav.skip": "Skip to content",
      "btn.detail": "View Details",
      "btn.top": "Back to Top",
      "btn.menu": "Open Menu",
      "btn.close": "Close",
      "btn.quote": "Request Quote",
      "btn.search": "Search site",
      "asset.photo_needed": "Official Photo Slot (assets/images/)",
      "asset.video_needed": "Official Video Slot (assets/videos/)",
      "asset.doc_needed": "Official Document Slot (assets/documents/)",

      // Hero Video
      "hero.play": "Play",
      "hero.pause": "Pause",
      "hero.scroll": "Scroll Down",
      "hero.fullVideo": "Watch Full Video",
      "hero.muteToggle": "Toggle Mute",
      "hero.playToggle": "Toggle Play/Pause",
      "hero.watch": "Watch on YouTube ↗",
      "hero.finale.caption": "Standard of Building Maintenance, PENTECH",
      "hero.scene0.tag": "00–03s · Architectural Overview",
      "hero.scene0.title": "Construction Technology Protecting Structural Longevity",
      "hero.scene0.sub": "Safeguarding residential complexes and facilities through proven field engineering and patented methods.",
      "hero.scene1.tag": "03–07s · Field Construction",
      "hero.scene1.title": "Precision Waterproofing and Restoration Executed On Site",
      "hero.scene1.sub": "Standardized construction processes across roofs, exterior walls, and underground parking slabs.",
      "hero.scene2.tag": "07–11s · AIREKA Technology",
      "hero.scene2.title": "AIREKA — Drone & AI Exterior Crack Inspection",
      "hero.scene2.sub": "Beyond visual guesswork: analyzing building facades with objective coordinates and data.",
      "hero.scene3.tag": "11–13s · Brand Slogan",
      "hero.scene3.title": "Adding Data to Experience.",
      "hero.scene3.sub": "Fewer Disputes, Clear Accountability.",

      // Section 03: Company
      "company.eyebrow": "COMPANY",
      "company.title": "Engineering Experience Enhanced by Objective Data",
      "company.desc": "PENTECH Co., Ltd. specializes in roof waterproofing, exterior wall restoration, underground floor coating, and eco-friendly polyurea systems. With AIREKA, our drone and AI inspection platform, we establish transparent accountability across every project.",
      "company.v1.label": "EXPERIENCE",
      "company.v1.text": "Patented waterproofing and structural repair engineering accumulated since 2007",
      "company.v2.label": "DATA",
      "company.v2.text": "Objective diagnostic evidence combining ultra-high-resolution drones and AI crack detection",
      "company.v3.label": "TRUST",
      "company.v3.text": "Verified before/during/after process records and ESG practice via Blue Umbrella Foundation",
      "company.cta": "About PENTECH",
      "company.photo.label": "PENTECH · AIREKA Drone Facade Inspection",

      // Section 04: Technology
      "tech.eyebrow": "TECHNOLOGY",
      "tech.title": "Core Patented Engineering Solutions",
      "tech.desc": "Hover over any method image to watch continuous step-by-step construction frames, or click to review specifications and patents.",
      "tech.cta": "All Technologies",
      "tech.hoverBadge": "Hover for Process Loop",
      "tech.roof.meta": "ROOF GUARD · Roof Waterproofing · 5 Patents",
      "tech.roof.title": "Roof Guard (Roof Waterproofing)",
      "tech.roof.desc": "Exposed heat-reflective composite sheet waterproofing engineered to eliminate five recurring roof defects and reduce roof surface temperature.",
      "tech.wall.meta": "WALLTER GUARD · Exterior Wall Repair · 3 Patents",
      "tech.wall.title": "Wallter Guard (Exterior Wall Repair)",
      "tech.wall.desc": "High-elasticity structural facade waterproofing extending repaint intervals from 5 years to 8–10 years.",
      "tech.pentagard.meta": "PENTAGARD · Parking Floor Systems · Patented",
      "tech.pentagard.title": "Pentagard (Underground Parking Coating)",
      "tech.pentagard.desc": "High-strength, low-odor rapid-curing resin paving protecting underground slabs from vehicle loads, friction, and moisture.",
      "tech.roadgard.meta": "ROAD GUARD · Anti-Slip Paving · 2 Patents",
      "tech.roadgard.title": "Road Guard (Anti-Slip Safety Paving)",
      "tech.roadgard.desc": "High-friction MMA resin and wear-resistant micro-aggregate surfacing preventing wet-weather slip accidents.",
      "tech.floor.meta": "PENTAGARD · ROAD GUARD",
      "tech.floor.title": "Floor Systems (Pentagard & Road Guard)",
      "tech.floor.desc": "High-strength underground parking slab protection and anti-slip safety surfacing systems.",
      "tech.poly.meta": "POLYUREA · Eco Waterproofing · KS F 4922",
      "tech.poly.title": "Polyurea (Eco Rapid-Cure Waterproofing)",
      "tech.poly.desc": "Seamless rapid-curing waterproofing membrane setting in 20–30 seconds for roofs, parking decks, and water reservoirs.",

      // Section 05: AIREKA
      "aireka.pillars": "DRONE · AI · INSPECTION",
      "aireka.lead": "A New Perspective on Building Inspection.",
      "aireka.copy": "An exterior crack inspection system powered by drones and artificial intelligence. High-resolution drones capture high-rise facades while AI detects crack coordinates and visualizes findings in 3D.",
      "aireka.s1.title": "High-Resolution Drone Imaging",
      "aireka.s1.desc": "Captures micro-cracks across high-rise facades inaccessible to manual rope inspection.",
      "aireka.s2.title": "AI Crack Detection & Mapping",
      "aireka.s2.desc": "Quantifies crack locations, widths, and lengths into objective coordinate data.",
      "aireka.s3.title": "Automated Privacy Masking",
      "aireka.s3.desc": "AI automatically detects and masks residential windows to protect resident privacy.",
      "aireka.s4.title": "Full-Cycle Construction Verification",
      "aireka.s4.desc": "Compares pre-repair, putty, and finished stages to verify workmanship transparently.",
      "aireka.cta": "Explore AIREKA",
      "aireka.video.label": "DYNAMIC LOOP · Drone Facade Inspection",

      // Section 06: Projects
      "projects.eyebrow": "PROJECTS",
      "projects.title": "Verified Construction Case Studies",
      "projects.desc": "Contrast live construction loops with static pre- and post-completion documentation.",
      "projects.cta": "View All Projects",
      "projects.loop.title": "Field Process Loop Video",
      "projects.loop.desc": "Configured for 5–8 second silent looping MP4 footage of roof sheet impregnation, wall repair, and floor coating.",
      "projects.ba.title": "Before & After Comparison",
      "projects.ba.before": "Before",
      "projects.ba.after": "After",
      "projects.ba.beforeDesc": "Pre-restoration aged brick & exterior wall condition (Oksangnam TV field record)",
      "projects.ba.afterDesc": "Completed Wallter Guard exterior waterproofing & coating (Oksangnam TV field record)",
      "projects.p1.meta": "Exterior Wall · Wallter Guard · AIREKA",
      "projects.p1.title": "Residential Facade Restoration & Industrial ALC Wall",
      "projects.p1.desc": "Applied Wallter Guard exterior waterproofing across apartment facades and Incheon industrial ALC facilities.",
      "projects.p2.meta": "Roof · Roof Guard",
      "projects.p2.title": "Busan LG Metro City & Haedream APT Roof Guard",
      "projects.p2.desc": "Delivered high-elasticity Roof Guard composite waterproofing on major apartment complex roofs.",
      "projects.p3.meta": "Floor & Overseas · Polyurea & Roof Guard",
      "projects.p3.title": "Underground Parking Polyurea & Overseas Projects",
      "projects.p3.desc": "Completed underground parking polyurea coatings and waterproofing projects in the Philippines and Vietnam.",

      // Section 07: Trust
      "trust.eyebrow": "TRUST & CREDENTIALS",
      "trust.title": "Verified Credentials & Corporate Milestones",
      "trust.desc": "Patents, environmental certifications, and verified milestones from official PENTECH records.",
      "trust.cta": "Patents & History",
      "trust.h1.year": "2024–2026",
      "trust.h1.text": "Launched AIREKA AI-drone inspection platform with 3 core patents, expanded HQ & factory, established Blue Umbrella ESG foundation.",
      "trust.h2.year": "2020–2023",
      "trust.h2.text": "Applied exterior waterproofing at Pohang Samdo & DMC Hanyang, obtained construction/paving licenses, R&D center recognition, and KC certifications.",
      "trust.h3.year": "2007–2019",
      "trust.h3.text": "Founded PENTECH Co., Ltd., acquired mineral/sheet/heat-reflective patents, registered Road Guard trademark, and expanded exports.",
      "trust.c1.title": "Patented Methods & AIREKA Inspection Patents",
      "trust.c1.sub": "Elastic composite waterproofing, exterior reinforcement, and 3 AI-drone inspection & 3D modeling patents.",
      "trust.c2.title": "Eco-Label & KC Certifications",
      "trust.c2.sub": "Certified eco-friendly systems including Roof Guard Premium, Polyurea, and floor coatings.",
      "trust.c3.title": "Test Reports & Public Procurement Registration",
      "trust.c3.sub": "Public procurement registration and group standard certifications (Official Document Slot).",

      // Section 08: Media
      "media.eyebrow": "NEWS & MEDIA",
      "media.title": "News, Official Blog & Oksangnam TV",
      "media.desc": "Follow PENTECH's Naver Blog, YouTube @roofmanTV, and major press stories featuring AIREKA and field waterproofing.",
      "media.allNews": "View All News",
      "media.tv.meta": "YOUTUBE · Oksangnam TV",
      "media.tv.title": "Field Waterproofing Video Archive",
      "media.tv.desc": "CEO Jin-su Kim explains leakage causes and field solutions directly from apartment and school sites nationwide.",
      "media.blog.title": "PENTECH Official Naver Blog",
      "media.blog.desc": "Regularly publishing roof waterproofing field reports, facade inspection logs, and engineering technical guides.",
      "media.blog.cta": "Visit Naver Blog ↗",
      "media.official.title": "PENTECH Official News Gallery",
      "media.official.desc": "Jump directly to the official press release and exhibition photo gallery on pentech.kr.",
      "media.official.cta": "Visit Official Press Board ↗",
      "media.n1.meta": "AIREKA · Technology",
      "media.n1.title": "Secured 3 Core Patents for AI & Drone Facade Inspection",
      "media.n1.desc": "Advancing residential facade diagnostics with privacy-preserving AI defect analysis and 3D modeling.",
      "media.n2.meta": "ESG · Community",
      "media.n2.title": "Established Blue Umbrella Non-Profit Foundation",
      "media.n2.desc": "Continuing corporate social responsibility through housing safety support and community programs.",
      "media.n3.meta": "PARTNERSHIP · Global",
      "media.n3.title": "Global MOUs & Waterproofing Technology Exchange",
      "media.n3.desc": "Signed international cooperation MOUs with partners in Vietnam and China.",

      // Section 09: Contact
      "contact.eyebrow": "CONTACT",
      "contact.title": "Consult with PENTECH from Diagnosis to Construction.",
      "contact.desc": "Reach our customer desk at 1599-7041 or submit a demonstration inquiry for roof, facade, floor, or AIREKA services.",
      "contact.q1.title": "Request Quote",
      "contact.q1.sub": "Demonstration inquiry form",
      "contact.q2.title": "Consultation",
      "contact.q2.sub": "Customer Desk: 1599-7041",
      "contact.q3.title": "FAQ",
      "contact.q3.sub": "Common technical questions",
      "contact.q4.title": "Partner Inquiry",
      "contact.q4.sub": "Construction & tech partnership",

      // Section 10: Footer
      "footer.col.about": "Company",
      "footer.about.1": "Overview",
      "footer.about.2": "History",
      "footer.about.3": "Vision",
      "footer.about.4": "Patents & Certs",
      "footer.about.5": "Location",
      "footer.col.tech": "Technology",
      "footer.tech.1": "Roof Waterproofing",
      "footer.tech.2": "Wall Repair",
      "footer.tech.3": "Floor Systems",
      "footer.tech.4": "Roof Guard",
      "footer.tech.5": "Wallter Guard",
      "footer.tech.6": "Pentagard",
      "footer.tech.7": "Road Guard",
      "footer.tech.8": "Polyurea",
      "footer.col.projects": "Projects",
      "footer.projects.1": "All Projects",
      "footer.projects.2": "Roof Projects",
      "footer.projects.3": "Wall Projects",
      "footer.projects.4": "Floor Projects",
      "footer.projects.5": "Before & After",
      "footer.col.aireka": "AIREKA",
      "footer.aireka.1": "About AIREKA",
      "footer.aireka.2": "Drone Inspection",
      "footer.aireka.3": "AI Crack Analysis",
      "footer.aireka.4": "Official Videos",
      "footer.col.support": "Support",
      "footer.support.1": "Request Quote",
      "footer.support.2": "Consultation",
      "footer.support.3": "FAQ",
      "footer.support.4": "Partner Guide",
      "footer.col.media": "Media",
      "footer.media.1": "Corporate News",
      "footer.media.blog": "Naver Blog",
      "footer.media.2": "Oksangnam TV",
      "footer.media.3": "Official Videos",
      "footer.company.name": "PENTECH Co., Ltd.",
      "footer.company.hq": "HQ & R&D Center: 10 Bodojin-ro 73beon-gil, Seo-gu, Incheon, South Korea",
      "footer.company.factory": "Plant 2: 27-1 Baekbeom-ro 810beon-gil, Seo-gu, Incheon, South Korea",
      "footer.company.tel": "Customer Center: +82-1599-7041  |  Official Website: https://pentech.kr",
      "footer.copy": "© PENTECH Co., Ltd. Corporate website redesign built strictly from verified official PENTECH materials.",

      // About Page
      "about.hero.title": "Honest Engineering and Data Extending Building Life",
      "about.hero.desc": "From patented waterproofing systems since 2007 to the AIREKA drone-AI inspection platform, PENTECH raises industry standards.",
      "about.overview.title": "Corporate Overview",
      "about.overview.p1": "PENTECH Co., Ltd. (CEO Jin-su Kim) is a construction engineering company specializing in building maintenance, waterproofing, and coating. Supported by an accredited R&D center and dedicated production plants, we develop and apply Roof Guard, Wallter Guard, Pentagard, Road Guard, and eco-friendly Polyurea systems.",
      "about.overview.p2": "Through AIREKA, our drone and AI facade diagnostic platform, we replace subjective guesswork with verifiable inspection data.",
      "about.vision.title": "Vision & ESG Management",
      "about.vision.p1": "“Adding Data to Experience. Fewer Disputes, Clear Accountability.” We diagnose essential repair scopes with objective evidence and support community housing safety through the Blue Umbrella Foundation.",
      "about.location.title": "Locations",
      "about.location.hq": "Headquarters & R&D Center",
      "about.location.hqAddr": "10 Bodojin-ro 73beon-gil, Seo-gu, Incheon",
      "about.location.f2": "Plant 2",
      "about.location.f2Addr": "27-1 Baekbeom-ro 810beon-gil, Seo-gu, Incheon",
      "about.location.tel": "Customer Desk",

      // Technology Page
      "techpage.hero.title": "Patented Waterproofing & Restoration by Building Zone",
      "techpage.hero.desc": "Five core patented systems—Roof Guard, Wallter Guard, Pentagard, Road Guard, and Polyurea—engineered for structural longevity.",
      "techpage.label.scope": "Applications",
      "techpage.label.process": "Process Steps",
      "techpage.label.perf": "Verified Specs",
      "techpage.patents.heading": "REGISTERED PATENTS",
      "techpage.roof.desc": "An exposed heat-reflective composite sheet waterproofing system resolving cracking, blistering, leakage, delamination, and drainage stress across seasonal temperature swings, providing 10+ years of durability and ~15°C surface heat reduction.",
      "techpage.roof.scope": "Shingle roofs, concrete slabs, tile roofs, color steel panels, and parapets",
      "techpage.roof.process": "Primer → Corner strip reinforcement → Sheet & middle-coat impregnation → Intermediate coats 1 & 2 → Heat-reflective topcoat",
      "techpage.roof.perf": "Tensile strength 3.3 N/mm² · Elongation 618% · Tear strength 7.0 N/mm · ~15°C heat reduction",
      "techpage.roof.p1": "Exposed Heat-Reflective Composite Waterproofing Method",
      "techpage.roof.p2": "Rooftop Waterproofing System Using Moisture Drainage Path",
      "techpage.roof.p3": "Inorganic Composite Waterproofing Method",
      "techpage.roof.p4": "Reflective Heat-Shielding Method for Rooftop Surfaces",
      "techpage.roof.p5": "Elastic Composite Waterproofing Method",
      "techpage.wall.desc": "Engineered to prevent rebar corrosion and insulation dampness caused by facade cracks and efflorescence. Self-crosslinking 100% waterborne acrylic coating with composite sheet joint reinforcement extends repaint cycles from 5 years to 8–10 years.",
      "techpage.wall.scope": "ALC blocks, brick facades, exposed concrete, tiles, EIFS/dryvit, PC joints",
      "techpage.wall.process": "Backing & exterior putty → Primer → Intermediate coat 1 → Sheet & impregnation → Intermediate coat 2 → Topcoat (paired with AIREKA inspection)",
      "techpage.wall.perf": "Hiding power 98% · Diffuse reflectance 93% · 500h accelerated weathering pass · Water repellency R8",
      "techpage.wall.p1": "Exterior Wall Sheet Repair Method and Anchoring Device",
      "techpage.wall.p2": "Exterior Wall Structural Reinforcement and Waterproofing Method",
      "techpage.wall.p3": "Converged Heat-Reflective Waterproof Paint",
      "techpage.floor.pentagard.desc": "High-strength resin flooring eliminating concrete dusting, tire marks, and moisture slip risks in underground parking garages. Near-zero VOC odor and fast winter curing allow traffic reopening in roughly one day.",
      "techpage.pentagard.scope": "Apartment, retail, and logistics underground parking floors; lab and industrial floors",
      "techpage.pentagard.process": "Crack V-cutting & filling → Pentagard primer → Pentagard intermediate / heavy-duty topcoat",
      "techpage.pentagard.perf": "Rated for SUV & commercial vehicle loads · Lower tire noise than conventional epoxy · Cold-weather curing",
      "techpage.pentagard.p1": "Eco-Friendly Polyurethane Flooring Coating Material",
      "techpage.floor.roadgard.desc": "High-friction MMA resin and wear-resistant micro-aggregate surfacing preventing hydroplaning and pedestrian falls on ramps, crosswalks, and intersections with high resistance to de-icing salts and oil.",
      "techpage.roadgard.scope": "Asphalt & concrete roads, school zones, crosswalks, ramps, and stadium stands",
      "techpage.roadgard.process": "Asphalt: Single-pass MMA coating / Concrete: Surface prep → Primer → MMA surfacing",
      "techpage.roadgard.perf": "Certified wet & dry friction coefficients · Heavy traffic abrasion pass · UV color stability",
      "techpage.roadgard.p1": "Floor Paving Construction Method and Flooring Material",
      "techpage.roadgard.p2": "Wear-Resistant & Heat-Reflective Anti-Slip Paving Material",
      "techpage.polyurea.desc": "Ultra-fast curing (20–30 seconds) seamless eco-friendly spray membrane overcoming humidity and temperature limits of conventional epoxy or urethane coatings; certified non-toxic for reservoirs and swimming pools.",
      "techpage.polyurea.scope": "Roofs, underground parking slabs, industrial floors, swimming pools, and water tanks",
      "techpage.polyurea.process": "Crack repair (backing & V-cut) → Polyurea primer → Surface leveling → Mid-coat → Heat-reflective topcoat",
      "techpage.polyurea.perf": "KS F 4922 Polyurea Resin Standard pass · Elongation 618% (mid-coat) · Non-toxic eco-certified",
      "techpage.polyurea.p1": "Heat-Reflective Polyurea Liquid Waterproofing Membrane",

      // Projects Page
      "projpage.hero.title": "Proven Construction Cases by Field & Method",
      "projpage.hero.desc": "Filter verified projects by category and click any card to inspect method details and asset replacement notes.",
      "projpage.filter.all": "All Projects",
      "projpage.filter.roof": "Roof Waterproofing",
      "projpage.filter.wall": "Exterior Wall",
      "projpage.filter.floor": "Floor Systems",
      "projpage.modal.method": "Applied System",
      "projpage.modal.scope": "Building Zone",
      "projpage.modal.note": "Asset Verification Note",
      "projpage.modal.noteBody": "This entry reflects a verified PENTECH project from official records. Place official site photography in assets/images/projects/ to display actual project photos.",

      // AIREKA Page
      "airekapage.hero.title": "A New Perspective on Building Inspection: AIREKA",
      "airekapage.hero.desc": "An AI and drone facade diagnostic platform that detects micro-cracks and leakage risks on high-rise buildings with verifiable coordinates.",
      "airekapage.drone.title": "01. Ultra-High-Resolution Drone Capture",
      "airekapage.drone.desc": "Drones equipped with 100MP+ sensors inspect high-rise exterior walls safely and thoroughly without blind spots.",
      "airekapage.ai.title": "02. AI Crack Analysis & 3D Modeling",
      "airekapage.ai.desc": "AI identifies crack coordinates, widths, and lengths automatically, presenting findings on a 3D building model while masking residential windows for privacy.",
      "airekapage.verify.title": "03. Pre-, Mid-, and Post-Construction Verification",
      "airekapage.verify.desc": "Documents pre-repair, putty, and final coating stages to verify that every specified defect has been properly repaired.",
      "airekapage.patent.title": "Three Core AIREKA Patents",
      "airekapage.patent.list": "Building Exterior Inspection System · Privacy-Preserving AI Facade Defect Analysis System · Defect-Aware 3D Building Facade Modeling System",

      // Contact Page
      "contactpage.hero.title": "Project Quote & Technical Consultation",
      "contactpage.hero.desc": "Submit your building inquiry for roof, facade, floor waterproofing, or AIREKA drone diagnostics.",
      "contactpage.demo": "Demo Notice: This inquiry form is built for academic/portfolio demonstration. Submitted values are validated locally and are never transmitted or stored.",
      "contactpage.form.name": "Name / Contact Person",
      "contactpage.form.phone": "Phone Number",
      "contactpage.form.org": "Building / Complex Name",
      "contactpage.form.service": "Service Category",
      "contactpage.form.message": "Inquiry Details",
      "contactpage.form.submit": "Validate & Preview Submission",
      "contactpage.form.successTitle": "Demonstration Form Validated.",
      "contactpage.form.successDesc": "No personal data was transmitted or saved. For official consultation, please call +82-1599-7041.",
      "contactpage.faq.title": "Frequently Asked Questions",
      "contactpage.partner.title": "92 Official Nationwide Partner Companies",
      "contactpage.partner.desc": "Explore PENTECH's official network of 92 certified regional construction partners. Click any partner card or search by region, company name, or phone number below.",

      // News Hub & Articles
      "newspage.hero.title": "PENTECH Official News & Press Archive",
      "newspage.hero.desc": "Explore PENTECH's official Naver Blog, YouTube @roofmanTV channel, and 6 featured press stories on AIREKA and waterproofing.",
      "newspage.subnav.channels": "Official Channels",
      "newspage.subnav.press": "Press Archive (6)",
      "newspage.channels.title": "Official Media & Channels",
      "newspage.channels.desc": "Visit our official blog and YouTube channel for daily site reports, leakage diagnostics, and AIREKA demonstrations.",
      "newspage.press.title": "Featured Official Press Reports (6)",
      "newspage.press.desc": "Click any card to read the full synthesized summary or open the original article on pentech.kr.",
      "newspage.filter.all": "All Stories (6)",
      "newspage.filter.ai": "AI & AIREKA",
      "newspage.filter.award": "Awards & MOUs",
      "newspage.filter.expo": "Expos & Methods",
      "newspage.readFull": "Read Full Article",
      "newspage.sourceLink": "Original ↗",
      "newspage.modal.original": "View Original Article on PENTECH ↗",
      "news.407.title": "From Cost Estimates to Energy Analytics at 2026 Apartment Management Expo",
      "news.407.summary": "Showcased AIREKA drone-AI facade inspection alongside Roof Guard, Wallter Guard, and Pentagard systems at KINTEX.",
      "news.405.title": "PENTECH Demonstrates 3-Stage Drone & AI Exterior Diagnostic System",
      "news.405.summary": "Presented pre-repair, post-putty, and final 3D inspection stages with floor-level photo records at KINTEX and COEX.",
      "news.404.title": "Dual Presence at KINTEX & COEX: AIREKA Reaches 25,000+ Apartment Units",
      "news.404.summary": "Expanded AIREKA across 20 sites and 25,000 households while introducing Polyurea and Roof Guard to public procurement.",
      "news.406.title": "PENTECH Wins Grand Prize at 2026 Korea AI Industry Awards",
      "news.406.summary": "Awarded top honors in AI Maintenance Innovation for automated drone crack detection and full-cycle data tracking.",
      "news.414.title": "Honored for Bridging 40 Years of Field Experience with AI Maintenance",
      "news.414.summary": "Transformed apartment facade maintenance from subjective visual checks to objective AI & 3D data verification.",
      "news.408.title": "PENTECH Signs Strategic MOU with Korea Housing Management Association",
      "news.408.summary": "Joined KHMA as a special corporate member to advance technical training and standardized housing maintenance.",

      // Dedicated Tech & Cert Pages
      "techpage.viewPage": "Open Full Method Page",
      "techpage.allCerts": "View All Patents & Certs",
      "certpage.hero.title": "Proven by Technology, Trusted Through Certification",
      "certpage.hero.desc": "Browse official patent certificates, eco-label certifications, and registered trademarks held by PENTECH Co., Ltd.",
      "certpage.filter.all": "All Certificates",
      "certpage.filter.patent": "Patents",
      "certpage.filter.eco": "Eco-Label Certs",
      "certpage.filter.trademark": "Trademarks"
    }
  };

  function getSavedLanguage() {
    var params = new URLSearchParams(window.location.search);
    var urlLang = params.get("lang");
    if (urlLang === "ko" || urlLang === "en") {
      try {
        localStorage.setItem("pentech_lang", urlLang);
      } catch (e) {}
      return urlLang;
    }
    try {
      var stored = localStorage.getItem("pentech_lang");
      if (stored === "ko" || stored === "en") {
        return stored;
      }
    } catch (e) {}
    return "ko";
  }

  function updateLinksWithLang(lang) {
    var links = document.querySelectorAll("a[href]");
    links.forEach(function (link) {
      var href = link.getAttribute("href");
      if (!href || href.startsWith("#") || href.startsWith("http") || href.startsWith("tel:") || href.startsWith("mailto:")) {
        return;
      }
      var parts = href.split("#");
      var baseAndQuery = parts[0];
      var hash = parts[1] ? "#" + parts[1] : "";
      var qParts = baseAndQuery.split("?");
      var path = qParts[0];
      var searchParams = new URLSearchParams(qParts[1] || "");
      searchParams.set("lang", lang);
      link.setAttribute("href", path + "?" + searchParams.toString() + hash);
    });
  }

  function applyLanguage(lang) {
    var dict = TRANSLATIONS[lang] || TRANSLATIONS.ko;
    document.documentElement.setAttribute("lang", lang);

    document.querySelectorAll("[data-i18n]").forEach(function (el) {
      var key = el.getAttribute("data-i18n");
      if (dict[key] !== undefined) {
        el.textContent = dict[key];
      }
    });

    document.querySelectorAll("[data-i18n-placeholder]").forEach(function (el) {
      var key = el.getAttribute("data-i18n-placeholder");
      if (dict[key] !== undefined) {
        el.setAttribute("placeholder", dict[key]);
      }
    });

    document.querySelectorAll("[data-i18n-aria]").forEach(function (el) {
      var key = el.getAttribute("data-i18n-aria");
      if (dict[key] !== undefined) {
        el.setAttribute("aria-label", dict[key]);
      }
    });

    document.querySelectorAll(".lang-btn").forEach(function (btn) {
      var btnLang = btn.getAttribute("data-lang");
      var active = btnLang === lang;
      btn.classList.toggle("is-active", active);
      btn.setAttribute("aria-pressed", active ? "true" : "false");
    });

    updateLinksWithLang(lang);

    try {
      localStorage.setItem("pentech_lang", lang);
    } catch (e) {}

    window.PENTECH_CURRENT_LANG = lang;
    document.dispatchEvent(new CustomEvent("pentech:langchange", { detail: { lang: lang } }));
  }

  function initLanguageSwitcher() {
    var currentLang = getSavedLanguage();
    applyLanguage(currentLang);

    document.querySelectorAll(".lang-btn").forEach(function (btn) {
      btn.addEventListener("click", function () {
        var targetLang = btn.getAttribute("data-lang");
        if (targetLang !== "ko" && targetLang !== "en") return;
        try {
          var url = new URL(window.location.href);
          url.searchParams.set("lang", targetLang);
          window.history.replaceState({}, "", url.toString());
        } catch (e) {}
        applyLanguage(targetLang);
      });
    });
  }

  window.PENTECH_I18N = {
    getLang: function () {
      return window.PENTECH_CURRENT_LANG || "ko";
    },
    t: function (key) {
      var lang = window.PENTECH_CURRENT_LANG || "ko";
      return (TRANSLATIONS[lang] && TRANSLATIONS[lang][key]) || key;
    }
  };

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initLanguageSwitcher);
  } else {
    initLanguageSwitcher();
  }
})();
