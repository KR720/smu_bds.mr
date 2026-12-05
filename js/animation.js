/* ==========================================================================
   PENTECH Bidirectional Scroll Choreography
   - Elements pop crisply into view as you scroll down/up
   - Upper content fades out smoothly as you scroll further into lower content
   - Uses untransformed document coordinates to prevent boundary flicker
   - Respects prefers-reduced-motion
   ========================================================================== */

(function () {
  function getDocumentTop(el) {
    var top = 0;
    var node = el;
    while (node) {
      top += node.offsetTop || 0;
      node = node.offsetParent;
    }
    return top;
  }

  function collectRevealTargets() {
    var main = document.querySelector("main") || document.body;
    if (!main) return [];

    // Promote wrapper lists into per-item reveals so each card/row animates individually
    var listWrappers = main.querySelectorAll(
      ".news-list.reveal, .cert-list.reveal, .contact-links-grid.reveal"
    );
    listWrappers.forEach(function (wrapper) {
      wrapper.classList.remove("reveal");
      Array.prototype.forEach.call(wrapper.children, function (child) {
        if (child.nodeType === 1) {
          child.classList.add("reveal");
        }
      });
    });

    // Auto-discover text & image content blocks across every page
    var autoSelectors = [
      ".page-hero .container > *",
      ".section-header",
      ".split-grid > *",
      ".aireka-grid > *",
      ".aireka-hero-grid > *",
      ".trust-grid > *",
      ".contact-cta-grid > *",
      ".form-layout > *",
      ".media-card",
      ".channel-card",
      ".news-item",
      ".news-card",
      ".cert-item",
      ".tech-key-card",
      ".tech-gallery-item",
      ".tech-patents",
      ".tech-compare-wrap",
      ".before-after-box",
      ".contact-quick-card",
      ".faq-item",
      ".filter-bar",
      ".cert-gallery-grid > *",
      ".section > .container > .eyebrow",
      ".section > .container > .section-title",
      ".section > .container > .section-desc",
      ".section > .container > .data-table"
    ];

    var candidates = main.querySelectorAll(autoSelectors.join(", "));
    candidates.forEach(function (el) {
      if (
        el.closest("#hero-video-section") ||
        el.closest(".modal-backdrop") ||
        el.closest(".page-subnav") ||
        el.closest("header") ||
        el.closest("footer")
      ) {
        return;
      }
      // Avoid nesting .reveal inside another .reveal
      if (el.parentElement && el.parentElement.closest(".reveal")) return;
      if (el.querySelector(".reveal")) return;
      el.classList.add("reveal");
    });

    var all = Array.prototype.slice.call(document.querySelectorAll(".reveal"));

    // Filter out any accidental nested .reveal elements and assign light stagger delays
    var valid = all.filter(function (el) {
      if (el.closest("#hero-video-section") || el.closest(".modal-backdrop")) {
        el.classList.remove("reveal");
        return false;
      }
      if (el.parentElement && el.parentElement.closest(".reveal")) {
        el.classList.remove("reveal");
        return false;
      }
      return true;
    });

    var parentCounts = new WeakMap();
    valid.forEach(function (el) {
      var parent = el.parentElement;
      if (!parent) return;
      var idx = parentCounts.get(parent) || 0;
      parentCounts.set(parent, idx + 1);
      el.dataset.revealStagger = String(Math.min(idx, 4) * 55);
    });

    return valid;
  }

  function initScrollReveal() {
    var items = collectRevealTargets();
    if (!items.length) return;

    var reducedMotion =
      window.matchMedia &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (reducedMotion) {
      items.forEach(function (el) {
        el.classList.add("is-revealed");
        el.classList.remove("is-exiting-up");
      });
      return;
    }

    var rafId = null;

    function updateReveals() {
      rafId = null;
      var scrollY = window.scrollY || window.pageYOffset || 0;
      var vh = window.innerHeight || document.documentElement.clientHeight || 800;
      var docHeight = Math.max(
        document.body.scrollHeight || 0,
        document.documentElement.scrollHeight || 0
      );
      var atVeryTop = scrollY <= 12;
      var atVeryBottom = scrollY + vh >= docHeight - 36;
      var enterBottom = vh * 0.89;
      var exitTop = Math.max(100, vh * 0.17);

      for (var i = 0; i < items.length; i++) {
        var el = items[i];
        var height = el.offsetHeight;
        if (!height) continue;

        var docTop = getDocumentTop(el);
        var viewTop = docTop - scrollY;
        var viewBottom = viewTop + height;

        // Top of page: immediately show elements visible on initial viewport
        if (atVeryTop && viewTop < vh * 0.94 && viewBottom > 0) {
          el.style.transitionDelay = (el.dataset.revealStagger || "0") + "ms";
          el.classList.add("is-revealed");
          el.classList.remove("is-exiting-up");
          continue;
        }

        // Bottom of page: ensure remaining lower elements in viewport are shown
        if (atVeryBottom && viewTop < vh && viewBottom > exitTop) {
          el.style.transitionDelay = (el.dataset.revealStagger || "0") + "ms";
          el.classList.add("is-revealed");
          el.classList.remove("is-exiting-up");
          continue;
        }

        if (viewBottom <= exitTop) {
          // Scrolled past upward: disappear smoothly so lower content takes focus
          el.style.transitionDelay = "0ms";
          el.classList.remove("is-revealed");
          el.classList.add("is-exiting-up");
        } else if (viewTop >= enterBottom) {
          // Below viewport: reset to pop-in waiting state
          el.style.transitionDelay = "0ms";
          el.classList.remove("is-revealed");
          el.classList.remove("is-exiting-up");
        } else {
          // Inside active viewport band: pop crisply into view
          el.style.transitionDelay = (el.dataset.revealStagger || "0") + "ms";
          el.classList.add("is-revealed");
          el.classList.remove("is-exiting-up");
        }
      }
    }

    function scheduleUpdate() {
      if (rafId !== null) return;
      rafId = window.requestAnimationFrame(updateReveals);
    }

    window.addEventListener("scroll", scheduleUpdate, { passive: true });
    window.addEventListener("resize", scheduleUpdate, { passive: true });
    window.addEventListener("load", scheduleUpdate);
    document.addEventListener("click", function () {
      setTimeout(scheduleUpdate, 60);
    });

    window.pentechRefreshReveal = scheduleUpdate;
    updateReveals();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initScrollReveal);
  } else {
    initScrollReveal();
  }
})();
