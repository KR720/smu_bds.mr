/* ==========================================================================
   PENTECH Official Partner Companies Directory (92 Nationwide Partners)
   - 2-Row Large Alternating Horizontal Marquee (Row 1: L, Row 2: R)
   - Direct Website URL Links (verified official sites + Naver search fallback)
   - Instant Partner Search & Directory Table
   ========================================================================== */

(function () {
  var PENTECH_PARTNERS = [
    { id: 1, region: "서울", name: "(주)국제특수건설", phone: "02-456-1780", address: "서울특별시 강서구 화곡로68길 82, 1203호(등촌동,강서아이티밸리)", url: "https://www.kukjesc.com" },
    { id: 2, region: "서울", name: "(주)명하씨앤씨", phone: "02-3662-8370", address: "서울특별시 강서구 마곡서로 152, 오비동9층915,916,917호 (마곡동,두산더랜드타워)", url: "http://www.myoungha.net" },
    { id: 3, region: "서울", name: "(주)모아씨앤에스", phone: "02-3665-0477", address: "서울특별시 강서구 공항대로 222, 1001호, (마곡동, 발산W타워)", url: "http://www.moacns.kr" },
    { id: 4, region: "서울", name: "(주)부영씨엔씨", phone: "02-463-2646", address: "서울특별시 광진구 뚝섬로 514, 2층(자양동)" },
    { id: 5, region: "서울", name: "㈜성일피앤씨", phone: "02-408-7282", address: "서울특별시 송파구 동남로 18길 40,206호(가락동,프라자아파트상가)" },
    { id: 6, region: "서울", name: "㈜세진씨엔씨", phone: "02-573-5671", address: "서울특별시 서초구 바우뫼로 101, 601호(양재동,경인프라자)" },
    { id: 7, region: "서울", name: "㈜원웅", phone: "02-2058-2545", address: "서울특별시 서초구 바우뫼로 101, 201-3-3호(양재동)" },
    { id: 8, region: "서울", name: "㈜윤산씨앤씨", phone: "02-574-8127~8", address: "서울특별시 강남구 논현로 12길 19-6, 4층(개포동)" },
    { id: 9, region: "서울", name: "㈜이음건설", phone: "02-306-9993", address: "서울특별시 강서구 공항대로 220, 10층 12호(마곡동, 우성에스비타워Ⅱ)" },
    { id: 10, region: "서울", name: "㈜적산건설", phone: "02-443-2127", address: "서울특별시 송파구 새말로 157, 401호(문정동)", url: "http://www.jueksan.co.kr" },
    { id: 11, region: "서울", name: "경창산업개발 주식회사", phone: "02-2057-0176", address: "서울특별시 송파구 법원로9길,26, C동 1110호(문정동 , 에이치비지니스파크)" },
    { id: 12, region: "서울", name: "새로이건설(주)", phone: "02-589-2633", address: "서울특별시 송파구 위례서로 252,515호(거여동,유원플러스송파)" },
    { id: 13, region: "서울", name: "석진건설㈜", phone: "02-571-9066~9", address: "서울특별시 강남구 논현로 12길 19-6, 3층(개포동)" },
    { id: 14, region: "서울", name: "세일산업개발㈜", phone: "02-324-0812", address: "서울특별시 마포구 월드컵로12길 10(서교동)" },
    { id: 15, region: "서울", name: "씨엔에스건설(주)", phone: "02-806-0594~5", address: "서울특별시 금천구 시흥대로 97,301호(시흥동,시흥유통상가B지원상가)" },
    { id: 16, region: "서울", name: "이루미건설 주식회사", phone: "02-433-3637", address: "서울특별시 중랑구 봉화산로 234,3층 302호(신내동,한빛빌딩)" },
    { id: 17, region: "서울", name: "주식회사 미르건설", phone: "02-790-9930", address: "서울특별시 용산구 한강대로 62다길 20, 지층 비01호 (한강로1가 , 한강리버빌)" },
    { id: 18, region: "서울", name: "주식회사 엘에스도장건설", phone: "02-6401-3775", address: "서울특별시 강서구 마곡중앙5로 87,309호(마곡동,우성르보아투)" },
    { id: 19, region: "서울", name: "주식회사 정광이엔씨", phone: "02-3409-5400", address: "서울특별시 광진구 뚝섬로31길 11(자양동, 2층)" },
    { id: 20, region: "서울", name: "주식회사 효성씨앤씨", phone: "02-488-9108", address: "서울특별시 강동구 고덕로 427, 상가동 202호(강일동, 고덕리엔파크2단지아파트)" },
    { id: 21, region: "서울", name: "태원건설㈜", phone: "02-448-1613", address: "서울특별시 송파구 동남로 4길 30(문정동, 2층)", url: "https://taewoncon.co.kr" },
    { id: 22, region: "서울", name: "하나건설공사 주식회사", phone: "02-2624-2000", address: "서울특별시 금천구 범안로 1130, 15층 1511-1호(가산동, 디지털엠파이어빌딩)" },
    { id: 23, region: "서울", name: "효원이엔씨㈜", phone: "02-402-8065", address: "서울특별시 송파구 동남로 4길 27, 2층(문정동)" },
    { id: 24, region: "인천", name: "㈜서전이엔씨", phone: "032-571-8958", address: "인천광역시 동구 방축로37번길 30, 2동 208호·209호(송현동, 인천산업용품유통단지)" },
    { id: 25, region: "인천", name: "㈜수산기업", phone: "032-464-2754", address: "인천광역시 남동구 호구포로 888번길 13(간석동)" },
    { id: 26, region: "인천", name: "㈜씨케이건설", phone: "032-328-9747", address: "인천광역시 계양구 주부토로 426번길 18(작전동, 3층)", url: "http://www.ckcon.co.kr" },
    { id: 27, region: "인천", name: "삼정아이엔지건설㈜", phone: "032-208-3119", address: "인천광역시 계양구 까치말로6번길 7, 301호(작전동)", url: "http://samjunging.co.kr" },
    { id: 28, region: "인천", name: "주식회사 본이앤씨", phone: "032-561-3540", address: "인천광역시 서구 단봉로 148, 201호·202호(오류동)", url: "http://bonenc.net" },
    { id: 29, region: "인천", name: "주식회사 정문씨앤씨", phone: "032-611-3449", address: "인천광역시 서구 가정로37번길 33, 제에이동 제1층 108-1호(가좌동)" },
    { id: 30, region: "인천", name: "지유건 주식회사", phone: "032-547-9771", address: "인천광역시 계양구 주부토로 426번길 18(작전동, 3층)" },
    { id: 31, region: "대전", name: "㈜아트텍", phone: "042-543-7707", address: "대전광역시 서구 용소로 46번길 39, 1층(도안동)", url: "http://www.arttech2018.com" },
    { id: 32, region: "대전", name: "신한건설산업㈜", phone: "042-487-7704", address: "대전광역시 유성구 장대로80번길 62, 102(장대동)" },
    { id: 33, region: "대전", name: "하린이앤씨주식회사", phone: "042-483-8815", address: "대전광역시 서구 대덕대로 325,5층 533호(월평동)" },
    { id: 34, region: "대구", name: "㈜미화건설", phone: "053-939-1164~5", address: "대구광역시 수성구 국채보상로 1044(만촌동)" },
    { id: 35, region: "대구", name: "(주)예화건설", phone: "053-290-7875", address: "대구광역시 달서구 상인서로 10길42(상인동)", url: "http://yehwa-eng.co.kr" },
    { id: 36, region: "대구", name: "(주)이두건설", phone: "053-651-5008", address: "대구광역시 달서구 월배로 439(송현동)" },
    { id: 37, region: "대구", name: "주식회사 제이비이엔씨", phone: "053-765-6404", address: "대구광역시 수성구 들안로 219, 2층" },
    { id: 38, region: "울산", name: "㈜일진건설", phone: "052-251-0488", address: "울산광역시 중구 병영16길 4(동동)", url: "https://052-251-0488.bestbz.com" },
    { id: 39, region: "부산", name: "㈜건양산업", phone: "051-206-7349", address: "부산광역시 사하구 하단동 1157-7 리버타운 301" },
    { id: 40, region: "부산", name: "㈜삼강기업", phone: "051-714-1888", address: "부산광역시 연제구 월드컵대로58번길 15(연산동, 2층)" },
    { id: 41, region: "부산", name: "㈜은화", phone: "051-518-4216", address: "부산광역시 금정구 중앙대로 1600, 101호(부곡동)" },
    { id: 42, region: "부산", name: "(주)일성기업", phone: "051-526-0667", address: "부산광역시 동래구 반송로 317" },
    { id: 43, region: "부산", name: "(주)통영산업건설", phone: "051-527-1815", address: "부산광역시 금정구 반송로483(금사동)", url: "http://www.typaint.co.kr" },
    { id: 44, region: "부산", name: "㈜흥산건설산업", phone: "051-804-7277", address: "부산광역시 부산진구 성지로137번길 25(초읍동)", url: "http://www.heungsan1997.com" },
    { id: 45, region: "부산", name: "건진개발㈜", phone: "051-301-6476~7", address: "부산광역시 사상구 백양대로 955-29(모라동)" },
    { id: 46, region: "부산", name: "주식회사 서한기업", phone: "051-514-7787", address: "부산광역시 금정구 장전동 60-7" },
    { id: 47, region: "부산", name: "주식회사 조광피엔텍", phone: "051-315-7709", address: "부산광역시 사상구 장인로 7(감전동)" },
    { id: 48, region: "부산", name: "희민건설주식회사", phone: "051-627-5233", address: "부산광역시 수영구 수미로 59, 4층(망미동)" },
    { id: 49, region: "충청북도", name: "㈜대림기업", phone: "043-216-7177", address: "충청북도 청주시 청원구 충청대로115번길 37-2(율량동, 대림기업)", url: "https://daerimcorp.com" },
    { id: 50, region: "충청북도", name: "로토텍다이아몬드㈜", phone: "043-716-0116", address: "충청북도 청주시 흥덕구 서현북로 42, 3층(가경동)" },
    { id: 51, region: "충청북도", name: "상연토건㈜", phone: "043-266-4480", address: "충청북도 단양군 매포읍 단양로 1921" },
    { id: 52, region: "충청북도", name: "주식회사 금도", phone: "043-222-1815", address: "충청북도 청주시 흥덕구 원터로 13-15(송절동)", url: "http://www.ikumdo.co.kr" },
    { id: 53, region: "충청남도", name: "(주)기림이앤씨", phone: "041-553-1747", address: "충청남도 천안시 동남구 청수14로60,701호(청당동,서미법조타워)" },
    { id: 54, region: "충청남도", name: "㈜도원씨엔씨", phone: "041-554-5644", address: "충청남도 천안시 동남구 천안천10길 47, 1층 101호(신부동)", url: "https://dowoncnc.modoo.at" },
    { id: 55, region: "충청남도", name: "알지씨앤씨(주)", phone: "041-585-5545", address: "충청남도 천안시 서북구 성거읍 신월소우길 324-26,2층" },
    { id: 56, region: "충청남도", name: "제일특수케미칼㈜", phone: "041-576-7904", address: "충청남도 천안시 동남구 개목8길 5(봉명동)" },
    { id: 57, region: "충청남도", name: "주식회사 에이원건설", phone: "041-566-1501", address: "충청남도 천안시 서북구 모시1길 52-1(업성동)" },
    { id: 58, region: "충청남도", name: "주식회사 채우건설", phone: "041-566-2646", address: "충청남도 천안시 동남구 통정10로 32, 301호(신방동, 명인빌딩)" },
    { id: 59, region: "경상북도", name: "주식회사 에스비건설", phone: "054-744-6030", address: "경상북도 경주시 대경로 4634(율동)", url: "http://www.sb6030.com" },
    { id: 60, region: "경상북도", name: "주식회사 행복을주는사람들", phone: "054-471-9801", address: "경상북도 구미시 인동 13길 8-4,3층 302호(인의동,무선빌딩)" },
    { id: 61, region: "경상남도", name: "㈜은성이엔씨", phone: "055-224-7703", address: "경상남도 창원시 마산회원구 합성남3길 21, KS빌딩 405호", url: "http://www.eunseong-enc.co.kr" },
    { id: 62, region: "경상남도", name: "유현건설 주식회사", phone: "055-322-2477", address: "경상남도 김해시 김해대로 2285(봉황동)" },
    { id: 63, region: "경상남도", name: "주식회사 경성기업", phone: "055-261-7704", address: "경상남도 창원시 의창구 신월로 42, 427호(신월동, 토월복합상가)" },
    { id: 64, region: "경상남도", name: "주식회사 금환기업", phone: "055-714-7617~8", address: "경상남도 창원시 성산구 중앙대로 77, 7층 707호 (중앙동, 동성올림픽타운)", url: "http://www.ghwan.co.kr" },
    { id: 65, region: "경상남도", name: "주식회사 덕경", phone: "055-744-0477", address: "경상남도 진주시 돗골로20번길 21(상평동)" },
    { id: 66, region: "경상남도", name: "주식회사 케이원씨앤씨", phone: "055-251-8120", address: "경상남도 창원시 의창구 평산로 159번길 3,2층 201호(서상동)" },
    { id: 67, region: "경상남도", name: "주식회사 화옥산업", phone: "055-545-7435", address: "경상남도 창원시진해구 경화동 32-1, 한빛프라자상가 101호" },
    { id: 68, region: "경상남도", name: "케이.비건설㈜", phone: "055-252-9720", address: "경상남도 창원시 마산회원구 내서읍 중리상곡로136, 상가동 405호(동신2차아파트)" },
    { id: 69, region: "전라북도", name: "(주)남성이앤씨", phone: "063-212-6208", address: "전라북도 전주시 덕진구 팔복로 115 (팔복동2가)" },
    { id: 70, region: "경기도", name: "(주)경하이앤씨", phone: "031-315-6358", address: "경기도 시흥시 은계호수로 49,2095호(은행동,시흥 센트럴돔 그랑트리 캐슬)" },
    { id: 71, region: "경기도", name: "(주)뉴영진", phone: "031-654-5658", address: "경기도 평택시 평남로 238(통복동,(1층))" },
    { id: 72, region: "경기도", name: "(주)대성이앤씨", phone: "031-403-7111", address: "경기도 시흥시 수풀안길 9-36, 922호(조남동,케이엠텍지식산업센터)" },
    { id: 73, region: "경기도", name: "㈜레인보우테크", phone: "031-703-7929", address: "경기도 성남시 중원구 사기막골로 99, 비동 1005·1006호 (상대원동, 센트럴비즈타워2차)", url: "http://www.rainbowtech.co.kr" },
    { id: 74, region: "경기도", name: "(주)신현공사", phone: "031-348-8471", address: "경기도 안양시 동안구 동편로 6, 306호(관양동,스마트프라자)" },
    { id: 75, region: "경기도", name: "(주)에스엠에이", phone: "032-667-8246", address: "경기도 부천시 경인로 141, 4층(송내동,국일빌딩)", url: "https://www.smaenc.com" },
    { id: 76, region: "경기도", name: "㈜용우테크", phone: "031-759-9906", address: "경기도 시흥시 서울대학로278번길 34, 5층 524호(배곧동, 시흥배곧아브뉴프랑 센트럴 옐로우)", url: "http://yw-tech.co.kr" },
    { id: 77, region: "경기도", name: "㈜지호건설", phone: "031-365-3126", address: "경기도 시흥시 수인로 3335번길 20(신천동)", url: "http://jihowp.co.kr" },
    { id: 78, region: "경기도", name: "(주)효덕산업", phone: "031-521-1801", address: "경기도 남양주시 가운로1길7,2층 201호(다산동,아인스빌)" },
    { id: 79, region: "경기도", name: "금정산업㈜", phone: "031-996-2052", address: "경기도 김포시 북변로16번길 24, 3층(북변동,영진빌딩)" },
    { id: 80, region: "경기도", name: "신화건설㈜", phone: "02-898-1741~2", address: "경기도 광명시 양지로 21, 1504호·1505호(일직동,유플래닛티타워동)" },
    { id: 81, region: "경기도", name: "엘케이개발(주)", phone: "031-214-9441", address: "경기도 용인시 기흥구 흥덕2로87번길18,에이동 304호(영덕동,이씨티)", url: "https://lk2020k.wixsite.com/lkdev" },
    { id: 82, region: "경기도", name: "주식회사 더세움", phone: "031-813-3864", address: "경기도 고양시 일산서구 송포로 248-6,B동 2호(가좌동)" },
    { id: 83, region: "경기도", name: "주식회사 두영이앤씨", phone: "031-548-2196", address: "경기도 용인시 기흥구 구성로 357, D동 2층 205호(청덕동, 용인테크노밸리)", url: "https://doyoungenc.co.kr/" },
    { id: 84, region: "경기도", name: "주식회사 삼인유엔아이", phone: "02-898-2441", address: "경기도 광명시 새빛공원로67,B동 6층 617호(일직동,광명역자이타워)" },
    { id: 85, region: "경기도", name: "주식회사 스타건설", phone: "032-328-0044", address: "경기도 부천시 길주로 77번길 55-19, 701호 (상동, 굿모닝프라자)", url: "http://www.starenc.co.kr/" },
    { id: 86, region: "경기도", name: "주식회사 에이플러스건설", phone: "031-966-7404", address: "경기도 고양시 덕양구 화중로130번길 48, 205호 (화정동, 삼원프라자)", url: "https://www.a-plus.kr/" },
    { id: 87, region: "경기도", name: "주식회사 에이피티건설", phone: "02-2083-1530", address: "경기도 광명시 하안로 60, B동 201-1호(소하동,SK테크노 파크)" },
    { id: 88, region: "경기도", name: "주식회사 예은건설", phone: "031-840-1126", address: "경기도 안양시 동안구 벌말로 123, A동 13층 1309호(관양동, 평촌스마트베이)" },
    { id: 89, region: "경기도", name: "주식회사 혜인", phone: "031-773-2202", address: "경기도 양평군 양평읍 한빛길 24, 102호" },
    { id: 90, region: "경기도", name: "초담건설㈜", phone: "031-8027-3850~2", address: "경기도 하남시 미사대로550, 현대지식산업센터 한강미사A동 5층 007호" },
    { id: 91, region: "경기도", name: "피티코리아㈜", phone: "032-710-7809", address: "경기도 부천시 상일로 120, 제6층 제613호(상동, 송내리더스텔)" },
    { id: 92, region: "경기도", name: "한별이엔씨 주식회사", phone: "031-5175-8022", address: "경기도 하남시 미사대로 540,제2층 제비씨02-040호 (덕풍동, 현대지식산업센터 한강미사2차(26BL))" }
  ];

  function getPartnerUrl(partner) {
    if (partner.url) return partner.url;
    return (
      "https://search.naver.com/search.naver?query=" +
      encodeURIComponent(partner.name + " " + partner.region)
    );
  }

  function getDialNumber(phone) {
    var base = String(phone || "").split("~")[0];
    return base.replace(/[^0-9+]/g, "");
  }

  function normalizeText(str) {
    return String(str || "")
      .toLowerCase()
      .replace(/\(주\)|㈜|주식회사/g, "")
      .replace(/[\s\-·.,()]+/g, "");
  }

  function initPartnersDirectory() {
    var marqueeRoot = document.getElementById("partner-marquee");
    var searchInput = document.getElementById("partner-search-input");
    var countText = document.getElementById("partner-count-text");
    var tableBody = document.getElementById("partner-table-body");
    var emptyBox = document.getElementById("partner-empty-state");

    if (!marqueeRoot || !tableBody) return;

    var searchQuery = "";

    // 1. Build 2-Row Alternating Horizontal Marquee (46 partners per row, clickable links)
    var rowCount = 2;
    var perRow = Math.ceil(PENTECH_PARTNERS.length / rowCount); // 46
    var rowDirections = ["left", "right"];
    var rowDurations = [140, 148];

    marqueeRoot.textContent = "";

    for (var r = 0; r < rowCount; r++) {
      var slice = PENTECH_PARTNERS.slice(r * perRow, (r + 1) * perRow);
      var rowEl = document.createElement("div");
      rowEl.className = "partner-marquee__row";
      rowEl.setAttribute("data-row-dir", rowDirections[r]);

      var trackEl = document.createElement("div");
      trackEl.className =
        "partner-marquee__track partner-marquee__track--" + rowDirections[r];
      trackEl.style.animationDuration = rowDurations[r] + "s";

      // Duplicate items once for seamless infinite marquee loop
      var loopItems = slice.concat(slice);
      loopItems.forEach(function (partner, idx) {
        var link = document.createElement("a");
        link.className = "partner-icon-card";
        link.href = getPartnerUrl(partner);
        link.target = "_blank";
        link.rel = "noopener noreferrer";
        link.setAttribute("data-partner-id", String(partner.id));
        if (idx >= slice.length) {
          link.setAttribute("aria-hidden", "true");
          link.tabIndex = -1;
        } else {
          link.setAttribute(
            "aria-label",
            partner.region + " " + partner.name + (partner.url ? " 공식 홈페이지로 이동 (새 창)" : " 업체 정보 검색 (새 창)")
          );
        }

        var info = document.createElement("span");
        info.className = "partner-icon-card__info";

        var topRow = document.createElement("span");
        topRow.className = "partner-icon-card__top";

        var regionTag = document.createElement("span");
        regionTag.className = "partner-icon-card__region";
        regionTag.textContent = partner.region;

        var extIcon = document.createElement("span");
        extIcon.className = "partner-icon-card__ext";
        extIcon.setAttribute("aria-hidden", "true");
        extIcon.textContent = partner.url ? "공식 사이트 ↗" : "업체 검색 ↗";

        topRow.appendChild(regionTag);
        topRow.appendChild(extIcon);

        var nameSpan = document.createElement("span");
        nameSpan.className = "partner-icon-card__name";
        nameSpan.textContent = partner.name;

        info.appendChild(topRow);
        info.appendChild(nameSpan);
        link.appendChild(info);

        trackEl.appendChild(link);
      });

      rowEl.appendChild(trackEl);
      marqueeRoot.appendChild(rowEl);
    }

    // 2. Filter & Render Directory Table
    function getFilteredPartners() {
      var rawQ = searchQuery.trim().toLowerCase();
      var normQ = normalizeText(searchQuery);
      var digitsQ = searchQuery.replace(/[^0-9]/g, "");

      return PENTECH_PARTNERS.filter(function (p) {
        if (!rawQ) return true;

        var rawMatch =
          p.name.toLowerCase().indexOf(rawQ) !== -1 ||
          p.region.toLowerCase().indexOf(rawQ) !== -1 ||
          p.address.toLowerCase().indexOf(rawQ) !== -1 ||
          p.phone.toLowerCase().indexOf(rawQ) !== -1;

        if (rawMatch) return true;

        if (normQ) {
          var normMatch =
            normalizeText(p.name).indexOf(normQ) !== -1 ||
            normalizeText(p.address).indexOf(normQ) !== -1 ||
            normalizeText(p.region).indexOf(normQ) !== -1;
          if (normMatch) return true;
        }

        if (digitsQ && p.phone.replace(/[^0-9]/g, "").indexOf(digitsQ) !== -1) {
          return true;
        }

        return false;
      });
    }

    function renderTable() {
      var list = getFilteredPartners();
      tableBody.textContent = "";

      if (countText) {
        countText.textContent =
          "총 " + PENTECH_PARTNERS.length + "개 공식 협력사 중 " + list.length + "개 표시";
      }

      if (emptyBox) {
        emptyBox.hidden = list.length > 0;
      }

      list.forEach(function (p) {
        var tr = document.createElement("tr");

        var tdNo = document.createElement("td");
        tdNo.className = "partner-table__no tabular-nums";
        tdNo.textContent = String(p.id);

        var tdRegion = document.createElement("td");
        tdRegion.className = "partner-table__region";
        var regionBadge = document.createElement("span");
        regionBadge.className = "partner-region-tag";
        regionBadge.textContent = p.region;
        tdRegion.appendChild(regionBadge);

        var tdName = document.createElement("td");
        tdName.className = "partner-table__name";
        var nameLink = document.createElement("a");
        nameLink.className = "partner-table__name-btn";
        nameLink.href = getPartnerUrl(p);
        nameLink.target = "_blank";
        nameLink.rel = "noopener noreferrer";

        var nameText = document.createElement("span");
        nameText.textContent = p.name;

        var arrowSpan = document.createElement("span");
        arrowSpan.className = "partner-table__ext-arrow";
        arrowSpan.setAttribute("aria-hidden", "true");
        arrowSpan.textContent = " ↗";

        nameLink.appendChild(nameText);
        nameLink.appendChild(arrowSpan);
        tdName.appendChild(nameLink);

        var tdPhone = document.createElement("td");
        tdPhone.className = "partner-table__phone tabular-nums";
        var telLink = document.createElement("a");
        telLink.href = "tel:" + getDialNumber(p.phone);
        telLink.className = "partner-table__tel";
        telLink.textContent = p.phone;
        tdPhone.appendChild(telLink);

        var tdAddr = document.createElement("td");
        tdAddr.className = "partner-table__addr";
        tdAddr.textContent = p.address;

        tr.appendChild(tdNo);
        tr.appendChild(tdRegion);
        tr.appendChild(tdName);
        tr.appendChild(tdPhone);
        tr.appendChild(tdAddr);
        tableBody.appendChild(tr);
      });

      if (typeof window.pentechRefreshReveal === "function") {
        window.pentechRefreshReveal();
      }
    }

    if (searchInput) {
      searchInput.addEventListener("input", function () {
        searchQuery = searchInput.value;
        renderTable();
      });
    }

    renderTable();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initPartnersDirectory);
  } else {
    initPartnersDirectory();
  }
})();
