/* ==========================================================================
   PENTECH Core Interactive Controls
   - Mobile Hamburger Drawer
   - Back to Top Button
   - Before/After Interactive Switcher (Index & Projects)
   - Projects Category Filtering & Detail Modal
   - FAQ Accordion
   - Contact Demo Form Validation (No server submission)
   ========================================================================== */

(function () {
  function initHeaderScroll() {
    var header = document.querySelector(".site-header--overlay");
    if (!header) return;

    function updateHeader() {
      if (window.scrollY > 40) {
        header.classList.add("is-scrolled");
      } else {
        header.classList.remove("is-scrolled");
      }
    }

    window.addEventListener("scroll", updateHeader, { passive: true });
    updateHeader();
  }

  function initMobileMenu() {
    var btn = document.getElementById("mobile-menu-btn");
    var drawer = document.getElementById("mobile-drawer");
    if (!btn || !drawer) return;

    function closeDrawer() {
      drawer.classList.remove("is-open");
      btn.setAttribute("aria-expanded", "false");
      document.body.style.overflow = "";
    }

    btn.addEventListener("click", function () {
      var isOpen = drawer.classList.toggle("is-open");
      btn.setAttribute("aria-expanded", isOpen ? "true" : "false");
      document.body.style.overflow = isOpen ? "hidden" : "";
    });

    drawer.querySelectorAll("a").forEach(function (link) {
      link.addEventListener("click", closeDrawer);
    });

    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && drawer.classList.contains("is-open")) {
        closeDrawer();
        btn.focus();
      }
    });
  }

  function initBackToTop() {
    var btn = document.getElementById("back-to-top");
    if (!btn) return;

    function toggleVisibility() {
      if (window.scrollY > 420) {
        btn.classList.add("is-visible");
      } else {
        btn.classList.remove("is-visible");
      }
    }

    window.addEventListener("scroll", toggleVisibility, { passive: true });
    toggleVisibility();

    btn.addEventListener("click", function () {
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  }

  function initBeforeAfterToggle() {
    var tabs = document.querySelectorAll(".ba-tab");
    var descEl = document.getElementById("ba-status-desc");
    var stateBadge = document.getElementById("ba-state-badge");
    var imgEl = document.getElementById("ba-preview-img");
    if (!tabs.length || !descEl) return;

    var currentMode = "before";

    function renderMode() {
      tabs.forEach(function (tab) {
        var active = tab.getAttribute("data-ba") === currentMode;
        tab.classList.toggle("is-active", active);
        tab.setAttribute("aria-selected", active ? "true" : "false");
      });

      if (imgEl) {
        var targetSrc = imgEl.getAttribute(currentMode === "before" ? "data-before-src" : "data-after-src");
        if (targetSrc) imgEl.setAttribute("src", targetSrc);
      }

      if (window.PENTECH_I18N) {
        var key = currentMode === "before" ? "projects.ba.beforeDesc" : "projects.ba.afterDesc";
        descEl.textContent = window.PENTECH_I18N.t(key);
        if (stateBadge) {
          stateBadge.textContent = window.PENTECH_I18N.t(currentMode === "before" ? "projects.ba.before" : "projects.ba.after");
        }
      }
    }

    tabs.forEach(function (tab) {
      tab.addEventListener("click", function () {
        currentMode = tab.getAttribute("data-ba") || "before";
        renderMode();
      });
    });

    document.addEventListener("pentech:langchange", renderMode);
  }

  function initProjectFiltersAndModal() {
    var filterBtns = document.querySelectorAll(".filter-btn");
    var cards = document.querySelectorAll(".project-item");

    if (filterBtns.length && cards.length) {
      var params = new URLSearchParams(window.location.search);
      var initialCat = params.get("category") || "all";

      function applyFilter(cat) {
        filterBtns.forEach(function (b) {
          var isActive = b.getAttribute("data-filter") === cat;
          b.classList.toggle("is-active", isActive);
          b.setAttribute("aria-pressed", isActive ? "true" : "false");
        });

        cards.forEach(function (card) {
          var cardCat = card.getAttribute("data-category");
          var match = cat === "all" || cardCat === cat;
          card.classList.toggle("is-hidden", !match);
        });
      }

      filterBtns.forEach(function (btn) {
        btn.addEventListener("click", function () {
          var cat = btn.getAttribute("data-filter") || "all";
          applyFilter(cat);
        });
      });

      applyFilter(initialCat);
    }

    // Project Detail Modal
    var modal = document.getElementById("project-modal");
    var modalTitle = document.getElementById("modal-project-title");
    var modalMethod = document.getElementById("modal-project-method");
    var modalScope = document.getElementById("modal-project-scope");
    var modalDesc = document.getElementById("modal-project-desc");
    var modalClose = document.getElementById("modal-close-btn");

    if (modal) {
      function closeModal() {
        modal.classList.remove("is-open");
        document.body.style.overflow = "";
      }

      document.querySelectorAll(".project-detail-trigger").forEach(function (trigger) {
        trigger.addEventListener("click", function () {
          var card = trigger.closest(".project-item") || trigger;
          var lang = window.PENTECH_I18N ? window.PENTECH_I18N.getLang() : "ko";
          if (modalTitle) modalTitle.textContent = card.getAttribute("data-title-" + lang) || card.getAttribute("data-title-ko") || "";
          if (modalMethod) modalMethod.textContent = card.getAttribute("data-method-" + lang) || card.getAttribute("data-method-ko") || "";
          if (modalScope) modalScope.textContent = card.getAttribute("data-scope-" + lang) || card.getAttribute("data-scope-ko") || "";
          if (modalDesc) modalDesc.textContent = card.getAttribute("data-desc-" + lang) || card.getAttribute("data-desc-ko") || "";

          modal.classList.add("is-open");
          document.body.style.overflow = "hidden";
          if (modalClose) modalClose.focus();
        });
      });

      if (modalClose) {
        modalClose.addEventListener("click", closeModal);
      }

      modal.addEventListener("click", function (e) {
        if (e.target === modal) closeModal();
      });

      document.addEventListener("keydown", function (e) {
        if (e.key === "Escape" && modal.classList.contains("is-open")) {
          closeModal();
        }
      });
    }
  }

  function initFaqAccordion() {
    var triggers = document.querySelectorAll(".faq-trigger");
    if (!triggers.length) return;

    triggers.forEach(function (trigger) {
      trigger.addEventListener("click", function () {
        var expanded = trigger.getAttribute("aria-expanded") === "true";
        var panelId = trigger.getAttribute("aria-controls");
        var panel = panelId ? document.getElementById(panelId) : null;

        trigger.setAttribute("aria-expanded", expanded ? "false" : "true");
        if (panel) {
          panel.classList.toggle("is-open", !expanded);
        }
      });
    });
  }

  function initContactForm() {
    var form = document.getElementById("quote-demo-form");
    if (!form) return;

    var nameInput = document.getElementById("field-name");
    var phoneInput = document.getElementById("field-phone");
    var orgInput = document.getElementById("field-org");
    var serviceSelect = document.getElementById("field-service");
    var msgInput = document.getElementById("field-message");
    var successBox = document.getElementById("form-success-box");

    function setError(input, errId, msgKo, msgEn) {
      var errEl = document.getElementById(errId);
      var lang = window.PENTECH_I18N ? window.PENTECH_I18N.getLang() : "ko";
      if (input) input.classList.add("is-invalid");
      if (errEl) errEl.textContent = lang === "en" ? msgEn : msgKo;
    }

    function clearError(input, errId) {
      var errEl = document.getElementById(errId);
      if (input) input.classList.remove("is-invalid");
      if (errEl) errEl.textContent = "";
    }

    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var valid = true;

      if (!nameInput || nameInput.value.trim().length < 2) {
        setError(nameInput, "err-name", "성함 또는 담당자명을 2자 이상 입력해 주세요.", "Please enter at least 2 characters.");
        valid = false;
      } else {
        clearError(nameInput, "err-name");
      }

      var phoneVal = phoneInput ? phoneInput.value.trim() : "";
      var phonePattern = /^[0-9+\-\s]{8,18}$/;
      if (!phonePattern.test(phoneVal)) {
        setError(phoneInput, "err-phone", "유효한 전화번호 형식(예: 010-0000-0000)을 입력해 주세요.", "Please enter a valid phone number.");
        valid = false;
      } else {
        clearError(phoneInput, "err-phone");
      }

      if (!orgInput || orgInput.value.trim().length < 2) {
        setError(orgInput, "err-org", "아파트 단지명 또는 건물명을 입력해 주세요.", "Please enter building or complex name.");
        valid = false;
      } else {
        clearError(orgInput, "err-org");
      }

      if (!serviceSelect || !serviceSelect.value) {
        setError(serviceSelect, "err-service", "문의 분야를 선택해 주세요.", "Please select a service category.");
        valid = false;
      } else {
        clearError(serviceSelect, "err-service");
      }

      if (!msgInput || msgInput.value.trim().length < 10) {
        setError(msgInput, "err-message", "문의 내용을 10자 이상 입력해 주세요.", "Please enter at least 10 characters.");
        valid = false;
      } else {
        clearError(msgInput, "err-message");
      }

      if (valid && successBox) {
        successBox.classList.add("is-visible");
        successBox.focus();
      } else if (successBox) {
        successBox.classList.remove("is-visible");
      }
    });
  }

  function initCursorDot() {
    if (window.matchMedia && (window.matchMedia("(hover: none)").matches || window.matchMedia("(prefers-reduced-motion: reduce)").matches)) {
      return;
    }

    var dot = document.createElement("div");
    dot.className = "cursor-dot";
    dot.setAttribute("aria-hidden", "true");
    document.body.appendChild(dot);

    var targetX = -100;
    var targetY = -100;
    var curX = -100;
    var curY = -100;
    var started = false;
    var rafId = null;

    function tick() {
      curX += (targetX - curX) * 0.28;
      curY += (targetY - curY) * 0.28;
      dot.style.transform = "translate3d(" + curX.toFixed(1) + "px," + curY.toFixed(1) + "px,0) translate(-50%,-50%)";
      if (Math.abs(targetX - curX) > 0.2 || Math.abs(targetY - curY) > 0.2) {
        rafId = requestAnimationFrame(tick);
      } else {
        rafId = null;
      }
    }

    document.addEventListener("mousemove", function (e) {
      targetX = e.clientX;
      targetY = e.clientY;
      if (!started) {
        started = true;
        curX = targetX;
        curY = targetY;
      }
      dot.classList.add("is-visible");

      var hoverTarget = e.target && e.target.closest
        ? e.target.closest("a, button, input, select, textarea, .media-card, .patent-cert-card, .cert-doc-card, .news-card, [role='button']")
        : null;
      dot.classList.toggle("is-pointer-active", !!hoverTarget);

      if (!rafId) {
        rafId = requestAnimationFrame(tick);
      }
    }, { passive: true });

    document.addEventListener("mousedown", function () {
      dot.classList.add("is-pointer-down");
    });

    document.addEventListener("mouseup", function () {
      dot.classList.remove("is-pointer-down");
    });

    document.addEventListener("mouseleave", function () {
      dot.classList.remove("is-visible");
    });
  }

  var NEWS_ARTICLES = {
    "407": {
      sourceKo: "아파트관리신문",
      sourceEn: "Apartment Management News",
      date: "2026.10.28",
      img: "assets/images/news-407.webp",
      url: "https://pentech.kr/kor/news/detail.html?id=407",
      titleKo: "공사 견적 비교부터 에너지 분석까지…공동주택관리산업전서 눈길",
      titleEn: "From Repair Cost Estimates to Energy Analytics at the 2026 Apartment Management Expo",
      bodyKo: [
        "(주)펜테크가 2026년 10월 21일부터 23일까지 일산 킨텍스(KINTEX) 제2전시장 10홀에서 열린 ‘2026 국제공동주택관리산업전’에 참가해 AI·드론 기반 아파트 외벽 진단 솔루션 ‘에어레카(AIREKA)’와 핵심 방수·보수 공법을 선보였습니다.",
        "넥스비전랩과 공동 개발한 에어레카는 1억 화소 이상 고성능 드론으로 아파트 외벽을 촬영하고 AI가 균열의 위치·폭·길이를 정밀 분석해 3D 모델로 시각화하는 외벽 유지관리 플랫폼입니다.",
        "공사 전 외벽 상태 진단부터 보수 중·도장 완료 후 단계별 이력을 기록해 관리사무소와 입주민 간 객관적 의사소통, 장기수선계획 수립, 하자 협의 근거 자료로 폭넓게 활용되고 있으며, 현장 부스에서는 루프가드(지붕 방수)·월터가드(외벽 보수)·펜터가드(지하주차장 바닥) 실물 공정도 함께 소개됐습니다."
      ],
      bodyEn: [
        "PENTECH showcased AIREKA, its drone and AI exterior crack inspection platform co-developed with Nexvision Lab, at the 2026 International Apartment Management Industry Exhibition held at KINTEX Hall 10 (Oct 21–23).",
        "Using 100MP+ high-resolution drone capture and automated AI crack analytics, AIREKA identifies crack locations, widths, and lengths directly on an interactive 3D facade model.",
        "By documenting pre-repair diagnostics and post-coating completion in stages, property managers gain objective evidence for long-term maintenance planning and transparent resident reporting alongside Roof Guard, Wallter Guard, and Pentagard systems."
      ]
    },
    "405": {
      sourceKo: "아파트관리신문",
      sourceEn: "Apartment Management News",
      date: "2026.10.28",
      img: "assets/images/news-405.webp",
      url: "https://pentech.kr/kor/news/detail.html?id=405",
      titleKo: "펜테크, 드론·AI 활용한 아파트 외벽 진단 기술 선보여",
      titleEn: "PENTECH Demonstrates 3-Stage Drone & AI Exterior Inspection Technology",
      bodyKo: [
        "(주)펜테크는 킨텍스 공동주택관리산업전과 코엑스(COEX) ‘2026 대한민국 ESG 친환경대전’에 동시 참가하며 공동주택 AI 진단과 친환경·녹색기술 방수 공법(2023년부터 4년 연속 참가)을 동시에 공개했습니다.",
        "에어레카는 ▲공사 전(균열 탐지) ▲퍼티 균열보수 후(보수 누락 확인) ▲도장 준공 후(최종 시공 검증) 등 3단계 3D 건물 화면 점검과 동·층·세대별 고해상도 원본 사진 열람 기능을 제공합니다.",
        "23일 열린 세미나에서는 김성한 넥스비전랩 대표가 외벽 진단 사례를 발표했으며, 김진수 펜테크 대표는 ‘40년 현장 경험에 객관적 데이터를 남겨 관리소장이 투명하고 책임 있게 공사를 관리하도록 돕겠다’고 밝혔습니다."
      ],
      bodyEn: [
        "Participating simultaneously at KINTEX and COEX's 2026 Korea ESG Eco-Friendly Exhibition (for the 4th consecutive year since 2023), PENTECH demonstrated both AIREKA facade inspection and certified green waterproofing technologies.",
        "AIREKA tracks three distinct stages—pre-repair crack mapping, post-putty omission checks, and final coating verification—inside a 3D model linked to original floor-by-floor and unit-level photos.",
        "During the exhibition seminar, CEO Jin-su Kim emphasized adding objective data to 40 years of field experience to empower site managers with accountable supervision."
      ]
    },
    "404": {
      sourceKo: "머니투데이",
      sourceEn: "Money Today",
      date: "2026.10.27",
      img: "assets/images/news-404.webp",
      url: "https://pentech.kr/kor/news/detail.html?id=404",
      titleKo: "펜테크, 킨텍스·코엑스 동시 참가… AI 외벽진단·방수 기술로 시장 공략",
      titleEn: "Dual Strategy at KINTEX & COEX: AIREKA Secures 25,000+ Apartment Units",
      bodyKo: [
        "펜테크가 킨텍스에서는 AI·드론 외벽진단 플랫폼 ‘에어레카’를, 코엑스에서는 친환경 폴리우레아와 루프가드 지붕방수 공법을 각각 전면에 내세우는 투트랙 전시 전략으로 민간 공동주택과 공공조달 시장을 동시에 공략했습니다.",
        "에어레카는 2025년 12월 인천 공동주택 단지를 시작으로 수도권·부산·경남·충청 및 베트남 등 국내외 20개 현장, 약 2만 5,000세대 규모의 적용 계약을 확보하며 빠르게 확산되고 있습니다.",
        "이와 함께 ‘건축물 외관 검사 시스템’ 특허 등록까지 완료하여 육안·추정 중심이었던 공동주택 보수 시장에 데이터 기반 표준 모델을 제시했습니다."
      ],
      bodyEn: [
        "PENTECH executed a two-track strategy across KINTEX (AIREKA AI inspection for apartment complexes) and COEX (eco-friendly Polyurea and Roof Guard for public procurement).",
        "Since launching its first apartment deployment in Incheon in December 2025, AIREKA has rapidly expanded to 20 project sites and roughly 25,000 households across Seoul metro, Busan, Gyeongnam, Chungcheong, and Vietnam.",
        "Backed by newly registered building exterior inspection system patents, PENTECH is setting a measurable data standard in the building maintenance market."
      ]
    },
    "406": {
      sourceKo: "아파트관리신문",
      sourceEn: "Apartment Management News",
      date: "2026.10.06",
      img: "assets/images/news-406.webp",
      url: "https://pentech.kr/kor/news/detail.html?id=406",
      titleKo: "펜테크, 2026 대한민국 AI 산업대상 유지관리 부문 대상 수상",
      titleEn: "PENTECH Wins Grand Prize at 2026 Korea AI Industry Awards",
      bodyKo: [
        "(주)펜테크가 ‘2026 대한민국 AI 산업대상’에서 AI 기반 유지관리(기술혁신) 부문 대상을 수상했습니다.",
        "초고해상도 드론 촬영과 AI 비전 알고리즘을 결합해 고층 건축물 외벽의 미세 균열과 박리 등 하자 요소를 자동 탐지·수치화하고, 시공 전·중·후 전체 이력을 데이터로 축적하는 ‘에어레카(AIREKA)’ 플랫폼의 현장 혁신성을 높이 평가받았습니다.",
        "수상 배경에는 관리주체와 입주민 간 불필요한 민원·하자 분쟁을 줄이고, 담당자가 바뀌더라도 건물 유지보수 이력이 끊기지 않는 투명한 관리 체계 구현이 핵심 성과로 꼽혔습니다."
      ],
      bodyEn: [
        "PENTECH was honored with the Grand Prize in AI-Based Maintenance (Tech Innovation) at the 2026 Korea AI Industry Awards.",
        "Judges recognized AIREKA's practical innovation in automatically detecting micro-cracks and spalling on high-rise walls while storing verifiable pre-, mid-, and post-repair histories.",
        "The platform drastically reduces owner-contractor disputes and ensures seamless multi-year building maintenance continuity even across staff handovers."
      ]
    },
    "414": {
      sourceKo: "머니투데이",
      sourceEn: "Money Today",
      date: "2026.09.15",
      img: "assets/images/news-414.webp",
      url: "https://pentech.kr/kor/news/detail.html?id=414",
      titleKo: "‘2026 대한민국 AI 산업 대상’ AI 기반 유지관리 기술혁신 부문 수상",
      titleEn: "Honored for Bridging 40 Years of Waterproofing Know-How with AI Inspection",
      bodyKo: [
        "(주)펜테크(대표 김진수)가 서울 한국프레스센터에서 열린 ‘2026 대한민국 AI 산업 대상’ 시상식에서 AI 기반 유지관리 기술혁신 부문 대상을 수상했습니다.",
        "지난 40여 년간 축적해 온 방수·도장 시공 전문성에 AI와 드론 기술을 결합하여 외벽 촬영 → AI 분석 → 하자 진단 → 보수공사 → 전후 검증 → 데이터 축적을 하나의 플랫폼으로 연결한 점이 높은 평가를 받았습니다.",
        "김진수 대표는 수상 소감을 통해 ‘경험에 데이터를 더하는 기술 혁신으로 가장 신뢰받는 건축물 유지관리 표준을 만들어 가겠다’고 강조했습니다."
      ],
      bodyEn: [
        "At the 2026 Korea AI Industry Awards ceremony held at Korea Press Center, CEO Jin-su Kim accepted the Tech Innovation Grand Prize on behalf of PENTECH.",
        "Integrating AI and drone capture with 40 years of practical waterproofing expertise, AIREKA unifies facade scanning, defect analysis, repair execution, and before/after verification into a single accountable pipeline.",
        "PENTECH continues advancing 3D digital twin facade analytics for nationwide apartment and commercial complexes."
      ]
    },
    "408": {
      sourceKo: "아파트관리신문",
      sourceEn: "Apartment Management News",
      date: "2026.08.24",
      img: "assets/images/news-408.webp",
      url: "https://pentech.kr/kor/news/detail.html?id=408",
      titleKo: "펜테크·한국주택관리협회, 관리 선진화·산업화 MOU 체결",
      titleEn: "PENTECH Signs Strategic MOU with Korea Housing Management Association",
      bodyKo: [
        "(주)펜테크가 8월 20일 사단법인 한국주택관리협회(회장 강현구)와 ‘공동주택 및 집합건물 관리 선진화 및 산업화를 위한 업무협약(MOU)’을 체결하고 협회 특별회원사로 가입했습니다.",
        "양 기관은 이번 협약을 통해 공동주택 외벽 균열·방수 유지관리 선진화를 위한 정보 교류, 관리사무소 및 현장 실무자를 위한 기술 교육·자료 지원, 우수 유지보수 공법 홍보 및 공동 협력사업 발굴을 적극 추진합니다.",
        "펜테크는 향후 한국주택관리협회 소속 회원 단지를 중심으로 에어레카 AI 외벽 진단 및 특허 방수 공법 지원 체계를 더욱 공고히 해 나갈 계획입니다."
      ],
      bodyEn: [
        "PENTECH signed a strategic MOU with the Korea Housing Management Association (KHMA) to modernize and standardize apartment complex maintenance and joined as a special corporate member.",
        "Both organizations will collaborate on technical knowledge exchange, site manager training materials, transparent exterior diagnostic guidelines, and joint public-private programs.",
        "The partnership strengthens adoption of AIREKA inspections and certified waterproofing technologies across member residential complexes nationwide."
      ]
    }
  };

  function initNewsHub() {
    var filterBtns = document.querySelectorAll(".filter-btn[data-news-filter]");
    var cards = document.querySelectorAll(".news-card[data-news-cat]");

    if (filterBtns.length && cards.length) {
      function applyNewsFilter(cat) {
        filterBtns.forEach(function (b) {
          var isActive = b.getAttribute("data-news-filter") === cat;
          b.classList.toggle("is-active", isActive);
          b.setAttribute("aria-pressed", isActive ? "true" : "false");
        });
        cards.forEach(function (card) {
          var cardCat = card.getAttribute("data-news-cat");
          var match = cat === "all" || cardCat === cat;
          card.classList.toggle("is-hidden", !match);
        });
      }

      filterBtns.forEach(function (btn) {
        btn.addEventListener("click", function () {
          applyNewsFilter(btn.getAttribute("data-news-filter") || "all");
        });
      });
    }

    var modal = document.getElementById("news-modal");
    if (!modal) return;

    var sourceEl = document.getElementById("news-modal-source");
    var dateEl = document.getElementById("news-modal-date");
    var titleEl = document.getElementById("news-modal-title");
    var imgEl = document.getElementById("news-modal-img");
    var bodyEl = document.getElementById("news-modal-body");
    var extEl = document.getElementById("news-modal-ext");
    var closeBtn = document.getElementById("news-modal-close");

    function openNewsModal(newsId) {
      var data = NEWS_ARTICLES[newsId];
      if (!data) return;
      var lang = window.PENTECH_I18N ? window.PENTECH_I18N.getLang() : "ko";
      if (sourceEl) sourceEl.textContent = lang === "en" ? data.sourceEn : data.sourceKo;
      if (dateEl) dateEl.textContent = data.date;
      if (titleEl) titleEl.textContent = lang === "en" ? data.titleEn : data.titleKo;
      if (imgEl) {
        imgEl.setAttribute("src", data.img);
        imgEl.setAttribute("alt", lang === "en" ? data.titleEn : data.titleKo);
      }
      if (extEl) extEl.setAttribute("href", data.url);
      if (bodyEl) {
        var paras = lang === "en" ? data.bodyEn : data.bodyKo;
        bodyEl.innerHTML = paras.map(function (p) {
          return "<p>" + p + "</p>";
        }).join("");
      }

      modal.classList.add("is-open");
      document.body.style.overflow = "hidden";
      if (closeBtn) closeBtn.focus();
    }

    function closeNewsModal() {
      modal.classList.remove("is-open");
      document.body.style.overflow = "";
    }

    document.querySelectorAll(".news-detail-trigger[data-news-id]").forEach(function (trigger) {
      trigger.addEventListener("click", function () {
        openNewsModal(trigger.getAttribute("data-news-id"));
      });
    });

    if (closeBtn) closeBtn.addEventListener("click", closeNewsModal);
    modal.addEventListener("click", function (e) {
      if (e.target === modal) closeNewsModal();
    });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && modal.classList.contains("is-open")) {
        closeNewsModal();
      }
    });

    var params = new URLSearchParams(window.location.search);
    var autoNewsId = params.get("news");
    if (autoNewsId && NEWS_ARTICLES[autoNewsId]) {
      setTimeout(function () {
        openNewsModal(autoNewsId);
      }, 150);
    }
  }

  function initPatentModal() {
    var modal = document.getElementById("patent-modal");
    if (!modal) return;

    var noEl = document.getElementById("patent-modal-no");
    var titleEl = document.getElementById("patent-modal-title");
    var imgEl = document.getElementById("patent-modal-img");
    var closeBtn = document.getElementById("patent-modal-close");

    function closePatentModal() {
      modal.classList.remove("is-open");
      document.body.style.overflow = "";
    }

    document.querySelectorAll(".patent-modal-trigger").forEach(function (btn) {
      btn.addEventListener("click", function () {
        var src = btn.getAttribute("data-cert-src") || "";
        var no = btn.getAttribute("data-cert-no") || "";
        var key = btn.getAttribute("data-cert-i18n");
        var customTitle = btn.getAttribute("data-cert-title");
        var title = customTitle || (key && window.PENTECH_I18N ? window.PENTECH_I18N.t(key) : "");
        if (!title) {
          var nameNode = btn.querySelector(".patent-cert-card__name, .cert-doc-card__title");
          if (nameNode) title = nameNode.textContent;
        }

        if (noEl) noEl.textContent = no;
        if (titleEl) titleEl.textContent = title;
        if (imgEl && src) {
          imgEl.setAttribute("src", src);
          imgEl.setAttribute("alt", no + " " + title);
        }

        modal.classList.add("is-open");
        document.body.style.overflow = "hidden";
        if (closeBtn) closeBtn.focus();
      });
    });

    if (closeBtn) closeBtn.addEventListener("click", closePatentModal);
    modal.addEventListener("click", function (e) {
      if (e.target === modal) closePatentModal();
    });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && modal.classList.contains("is-open")) {
        closePatentModal();
      }
    });
  }

  function initCertFilters() {
    var btns = document.querySelectorAll(".filter-btn[data-cert-filter]");
    var cards = document.querySelectorAll(".cert-doc-card[data-cert-cat]");
    if (!btns.length || !cards.length) return;

    function applyFilter(cat) {
      btns.forEach(function (b) {
        var isActive = b.getAttribute("data-cert-filter") === cat;
        b.classList.toggle("is-active", isActive);
        b.setAttribute("aria-pressed", isActive ? "true" : "false");
      });
      cards.forEach(function (c) {
        var cCat = c.getAttribute("data-cert-cat");
        c.classList.toggle("is-hidden", !(cat === "all" || cCat === cat));
      });
    }

    btns.forEach(function (btn) {
      btn.addEventListener("click", function () {
        applyFilter(btn.getAttribute("data-cert-filter") || "all");
      });
    });
  }

  var HEADER_DROPDOWN_MENUS = {
    "about.html": [
      { href: "about.html#overview", ko: "기업소개", en: "Company Overview" },
      { href: "about.html#history", ko: "기업 연혁", en: "History" },
      { href: "about.html#vision", ko: "기업 비전", en: "Vision" },
      { href: "about.html#patents", ko: "특허 및 인증", en: "Patents & Certs" },
      { href: "about.html#location", ko: "오시는 길", en: "Location" }
    ],
    "technology.html": [
      { href: "technology.html#roof-guard", ko: "루프가드", en: "Roof Guard" },
      { href: "technology.html#wallter-guard", ko: "월터가드", en: "Wallter Guard" },
      { href: "technology.html#pentagard", ko: "펜터가드", en: "Pentagard" },
      { href: "technology.html#road-guard", ko: "로드가드", en: "Road Guard" },
      { href: "technology.html#polyurea", ko: "폴리우레아", en: "Polyurea" }
    ],
    "projects.html": [
      { href: "projects.html?category=all", ko: "전체 시공사례", en: "All Projects" },
      { href: "projects.html?category=roof", ko: "지붕 시공사례", en: "Roof Projects" },
      { href: "projects.html?category=wall", ko: "외벽 시공사례", en: "Wall Projects" },
      { href: "projects.html?category=floor", ko: "바닥 시공사례", en: "Floor Projects" },
      { href: "projects.html#comparison", ko: "시공 전후 비교", en: "Before & After" }
    ],
    "aireka.html": [
      { href: "aireka.html#intro", ko: "AIREKA 소개", en: "About AIREKA" },
      { href: "aireka.html#drone", ko: "드론 검사 기술", en: "Drone Inspection" },
      { href: "aireka.html#ai-inspection", ko: "AI 외벽 균열 검사", en: "AI Crack Inspection" },
      { href: "aireka.html#video", ko: "관련 공식 영상", en: "Official Videos" }
    ],
    "news.html": [
      { href: "news.html#channels", ko: "공식 채널 바로가기", en: "Official Channels" },
      { href: "news.html#press-news", ko: "언론보도", en: "Press & News" }
    ],
    "contact.html": [
      { href: "contact.html#quote", ko: "견적문의", en: "Request Quote" },
      { href: "contact.html#consultation", ko: "상담문의", en: "Consultation" },
      { href: "contact.html#faq", ko: "자주 묻는 질문", en: "FAQ" },
      { href: "contact.html#partner", ko: "협력업체 안내", en: "Partners" }
    ]
  };

  function initHeaderDropdowns() {
    var nav = document.querySelector(".header-nav");
    if (!nav) return;

    var topLinks = Array.prototype.slice.call(nav.querySelectorAll(".header-nav__link"));
    if (!topLinks.length) return;

    function getCurrentLang() {
      return window.PENTECH_I18N ? window.PENTECH_I18N.getLang() : "ko";
    }

    function renderDropdownLabels() {
      var lang = getCurrentLang();
      nav.querySelectorAll(".header-dropdown__link[data-label-ko]").forEach(function (link) {
        link.textContent = lang === "en"
          ? (link.getAttribute("data-label-en") || link.getAttribute("data-label-ko"))
          : link.getAttribute("data-label-ko");
      });
    }

    var currentFile = (window.location.pathname.split("/").pop() || "index.html").toLowerCase();
    var currentHash = window.location.hash || "";
    var currentSearch = window.location.search || "";

    topLinks.forEach(function (link) {
      var rawHref = (link.getAttribute("href") || "").split("#")[0].split("?")[0].toLowerCase();
      var items = HEADER_DROPDOWN_MENUS[rawHref];
      if (!items || !items.length) return;

      var wrapper = link.parentElement;
      if (!wrapper || !wrapper.classList.contains("header-nav__item")) {
        wrapper = document.createElement("div");
        wrapper.className = "header-nav__item";
        link.parentNode.insertBefore(wrapper, link);
        wrapper.appendChild(link);
      }

      var existingDropdown = wrapper.querySelector(".header-dropdown");
      if (existingDropdown) {
        existingDropdown.parentNode.removeChild(existingDropdown);
      }

      var dropdown = document.createElement("div");
      dropdown.className = "header-dropdown";
      dropdown.setAttribute("role", "menu");

      var lang = getCurrentLang();
      items.forEach(function (sub) {
        var a = document.createElement("a");
        a.className = "header-dropdown__link";
        a.setAttribute("href", sub.href);
        a.setAttribute("role", "menuitem");
        a.setAttribute("data-label-ko", sub.ko);
        a.setAttribute("data-label-en", sub.en);
        a.textContent = lang === "en" ? sub.en : sub.ko;

        var fullCurrent = currentFile + currentSearch + currentHash;
        if (sub.href.toLowerCase() === fullCurrent.toLowerCase()) {
          a.classList.add("is-active");
        }

        a.addEventListener("click", function () {
          a.blur();
          if (typeof window.pentechRefreshReveal === "function") {
            setTimeout(window.pentechRefreshReveal, 120);
          }
        });

        dropdown.appendChild(a);
      });

      wrapper.appendChild(dropdown);
    });

    document.addEventListener("pentech:langchange", renderDropdownLabels);
  }

  function initChatbotLoader() {
    if (document.getElementById("pentech-ai-chatbot") || document.querySelector('script[src*="chatbot.js"]')) {
      return;
    }
    var script = document.createElement("script");
    script.src = "js/chatbot.js";
    script.defer = true;
    document.head.appendChild(script);
  }

  function initAll() {
    initHeaderDropdowns();
    initHeaderScroll();
    initMobileMenu();
    initBackToTop();
    initCursorDot();
    initBeforeAfterToggle();
    initProjectFiltersAndModal();
    initNewsHub();
    initPatentModal();
    initCertFilters();
    initFaqAccordion();
    initContactForm();
    initChatbotLoader();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initAll);
  } else {
    initAll();
  }
})();
