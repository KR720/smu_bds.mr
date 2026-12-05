# PENTECH 기업 공식 홈페이지 리디자인 (순수 정적 웹)

주식회사 펜테크(`https://pentech.kr`)의 기업 신뢰성, 특허 공법(루프가드·월터가드·펜터가드·로드가드·폴리우레아), 그리고 핵심 기술 브랜드 **AIREKA**를 중심으로 재구성한 순수 정적(HTML5 / CSS3 / Vanilla JS) 홈페이지입니다.

---

## 1. 실행 방법 (서버 및 빌드 불필요)
1. `index.html` 파일을 더블 클릭하여 웹 브라우저(Chrome, Edge, Safari 등)로 엽니다.
2. 별도의 Node.js, npm, 로컬 서버 실행이나 컴파일 과정 없이 모든 페이지 이동, 영상 타임라인, KR/EN 언어 전환, 시공사례 필터, FAQ 아코디언, 견적 문의 검증이 정상 동작합니다.

---

## 2. 폴더 구조
```text
pentech/
├── docs/
│   └── 기획안.md              # 리디자인 기획서 및 정보 구조 문서
├── site/
│   ├── index.html             # 메인 홈페이지 (SECTION 01 ~ 10)
│   ├── about.html             # 회사소개 (소개, 연혁, 비전/ESG, 특허·인증, 오시는 길)
│   ├── technology.html        # 기술공법 (루프가드, 월터가드, 펜터가드, 로드가드, 폴리우레아)
│   ├── projects.html          # 시공사례 (카테고리 필터, 공정 반복 영상, 시공 전후 비교, 상세 모달)
│   ├── aireka.html            # AIREKA 전용 페이지 (드론·AI 외벽 균열 검사·3D 모델링·특허 3건)
│   ├── contact.html           # 견적문의 (시연용 입력 검증 양식, 상담 안내, FAQ, 협력업체 안내)
│   ├── css/
│   │   ├── style.css          # 공통 디자인 시스템 및 레이아웃
│   │   └── responsive.css     # 태블릿·모바일 반응형 규칙
│   ├── js/
│   │   ├── main.js            # 모바일 메뉴, 시공사례 필터/모달, FAQ, 견적 폼 검증, Top 버튼
│   │   ├── language.js        # 오프라인 KR/EN 사전 및 ?lang= 페이지 간 상태 유지
│   │   ├── search.js          # 첫 글자 즉시 연관 검색(초성·키워드) 오프라인 검색 엔진
│   │   ├── animation.js       # 절제된 스크롤 등장 효과 (prefers-reduced-motion 지원)
│   │   └── video.js           # 풀스크린 브랜드 히어로 영상 및 마우스 오버 MP4 클립 재생 제어
│   └── assets/
│       ├── images/            # 공식 현장 사진·AIREKA 드론 이미지
│       ├── videos/            # 기술공법별 호버 재생 MP4 클립
│       ├── logos/             # pentech-logo-color.webp (공식 기업 CI)
│       ├── fonts/             # 오프라인 폰트 파일 배치용
│       └── documents/         # 공식 특허증·인증서·시험성적서 교체 폴더
└── README.md
```

---

## 3. 주요 구현 기능
- **즉시 재생 풀스크린 기업 브랜드 영상 (`js/video.js`)**: 첫 화면 접속 시 화면 전체(`100vw × 100vh`)를 가림 없는 기업 브랜드 영상(`pxhQkhrEDws`)으로 즉시 자동·반복 재생하며, 상단 투명 헤더(스크롤 시 화이트 전환)와 우측 하단 코너 컨트롤(`Full 영상 보러가기`, 음소거 토글, 재생/일시정지)을 제공합니다.
- **첫 글자 즉시 연관 검색 (`js/search.js`)**: 헤더 검색 아이콘(또는 `/` · `Ctrl+K`)으로 열리며, 한글 음절·초성(`ㄱ~ㅎ`)·영문 한 글자 입력만으로 연관 검색어 칩과 일치 항목을 즉시 제안합니다.
- **정적·동적 미디어 대비 및 1.07배 호버 확대**: 클릭 가능한 기술·사례·AIREKA 미디어는 0.4초 동안 1.07배 확대되며, 기술공법 이미지 호버 시 실제 현장 MP4 클립이 즉시 재생됩니다.
- **KR | EN 이중 언어 전환 (`js/language.js`)**: 외부 API 없이 내장 사전으로 동작하며 `?lang=ko` / `?lang=en` 및 `localStorage`를 통해 페이지 이동 시에도 언어가 유지됩니다.
- **시공사례 필터 및 전후 비교 (`projects.html`)**: 전체·지붕·외벽·바닥 필터링, 상세 모달, 시공 전/후 전환 UI 구현.
- **시연용 견적 문의 검증 (`contact.html`)**: 필수 입력값 및 전화번호 형식 클라이언트 검증을 수행하며, 개인정보를 외부 서버로 전송하거나 저장하지 않습니다.

---

## 4. 공식 로고·영상·사진 교체 방법
1. **공식 로고**: `assets/logos/pentech-logo.svg`를 공식 CI 파일로 교체하십시오(비율 및 색상 임의 변경 금지).
2. **메인 브랜드 영상**: `assets/videos/brand-hero.mp4`에 무음 MP4 파일을 배치하면 유튜브 레이어 대신 로컬 `<video>` 재생이 자동 활성화됩니다.
3. **공정 및 드론 반복 영상**: `assets/videos/` 아래 `aireka-drone.mp4`, `aireka-official.mp4`, `construction-loop.mp4`, `roof-guard.mp4`, `wallter-guard.mp4`를 배치하십시오.
4. **공식 사진 및 문서**: `assets/images/`와 `assets/documents/`에 공식 사진·특허·인증서를 배치하고 각 HTML의 교체 영역 마크업을 `<img>` 또는 다운로드 링크로 연결하십시오.

---

## 5. 공식 자료 출처 및 연동된 옥상남TV(`@roofmanTV`) 영상 목록
- 기업 정보 및 기술·연혁은 펜테크 공식 홈페이지(`https://pentech.kr`) 및 공개 언론 보도자료(AIREKA, 넥스비전랩 공동특허 3건, 사단법인 사랑의 파란우산, 옥상남TV)를 기반으로 작성하였습니다.
- **연동된 유튜브 공식 기업·현장 영상**:
  - 기업 브랜드 풀스크린 히어로: `pxhQkhrEDws` (펜테크 메인 영상 — 화면 전체 풀블리드 반복 재생)
  - 기업 소개·다큐멘터리: `vwuXaXxwRlY` (주식회사 펜테크), `p29YzqUpuSw` ([4K] 특별다큐 1부 - 건설보수 시장의 판을 뒤집다), `uViAY71QCDM` (한국주택관리협회 AI 유지관리 혁신)
  - 지붕 방수(루프가드): `hxVWrCgLiZs` (루프가드 적용 범위), `G_tucmPvwVQ` (루프가드 7공정 몰아보기), `D3QtLHcFpRU` (함침 공정), `j6b-X1LgCdY` (부산 용호동 LG 메트로시티)
  - 외벽 보수(월터가드): `PEEoz_IlVbM` (월터가드 적벽돌 방수 시공 전후), `BHksA9_MBwo` (ALC 외벽 보수), `imZ711XMkdk` (아파트 외벽 재도장·에어레카)
  - 바닥·폴리우레아·해외: `g-7b6QnDlRQ` (옥상·지하주차장 폴리우레아), `NFod22DCW0Y` (계단·바닥 보수), `H3bzUEYA1jo` (필리핀 해외 방수)
  - AIREKA·옥상남TV: `9_C5nbqkTNU` (드론·AI 건물점검 현장), `yQv8ZPTRsV4` (퍼티 보수 후 드론 검증), `TdErX2krWJ4` (AIREKA 출범식), `SAQTZVQ9Ebg` (세대 누수현장 점검)
- 확인되지 않은 수치, 가상 고객 후기, AI 생성 현장 사진은 포함하지 않았습니다.

---

## 6. 정적 웹 호스팅 배포 방법 (GitHub Pages 등)
1. 본 저장소를 GitHub에 업로드합니다.
2. GitHub Pages 또는 학교 정적 호스팅 서버의 공개 루트를 `pentech/site/`로 지정하면 즉시 배포됩니다.


## 배포
저장소 루트의 index.html을 진입점으로 사용합니다. 아래 docs/배포점검.md의 누락 원본 목록을 확인하세요.
