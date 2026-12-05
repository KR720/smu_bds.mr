/* ==========================================================================
   PENTECH Full-Screen Hero Video, Native MP4 Hover Video & Loop Video
   - Immediate-start full-bleed background film (YouTube HD + local MP4 slot)
   - Forces highest playback resolution (hd1080/highres) on load via YouTube API
   - Pure HTML5 <video> hover-to-play clips (zero YouTube UI inside cards)
   - Auto-pauses videos outside viewport for performance
   ========================================================================== */

(function () {
  function initHeroVideo() {
    var heroSection = document.getElementById("hero-video-section");
    if (!heroSection) return;

    var videoEl = document.getElementById("hero-brand-video");
    var ytWrap = document.getElementById("hero-yt-wrap");
    var ytIframe = document.getElementById("hero-yt-iframe");
    var bgmIframe = document.getElementById("hero-bgm-iframe");
    var outroEl = document.getElementById("hero-brand-outro");
    var playBtn = document.getElementById("hero-play-toggle");
    var muteBtn = document.getElementById("hero-mute-toggle");
    var iconPause = document.getElementById("icon-pause");
    var iconPlay = document.getElementById("icon-play");
    var iconMuted = document.getElementById("icon-muted");
    var iconUnmuted = document.getElementById("icon-unmuted");

    var isPlaying = true;
    var isMuted = true;
    var userExplicitlyMuted = false;
    var useVideoEl = false;
    var ytPlayer = null;
    var bgmPlayer = null;
    var bgmFallbackLoaded = false;
    var ytState = -1;
    var ytCurrentTime = 0;
    var ytDuration = 0;
    var outroRunning = false;
    var outroTimers = [];
    var endWatcherId = null;
    var isFileProtocol = window.location.protocol === "file:";

    var reducedMotion = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reducedMotion) {
      isPlaying = false;
    }

    function activateNativeMp4() {
      if (!videoEl || useVideoEl) return;
      useVideoEl = true;
      videoEl.loop = true;
      videoEl.muted = true;
      videoEl.preload = "auto";
      videoEl.classList.remove("is-hidden");
      if (ytWrap) ytWrap.style.display = "none";
      if (outroEl) outroEl.style.display = "none";
      if (isFileProtocol) {
        if (ytIframe) ytIframe.setAttribute("src", "about:blank");
        if (bgmIframe) bgmIframe.setAttribute("src", "about:blank");
      }
      if (videoEl.readyState === 0) {
        try { videoEl.load(); } catch (e) {}
      }
      if (isPlaying) {
        var playPromise = videoEl.play();
        if (playPromise && typeof playPromise.catch === "function") {
          playPromise.catch(function () {});
        }
      }
    }

    // Use native local MP4 only on offline file:// where YouTube embeds trigger Error 153
    if (videoEl && isFileProtocol && videoEl.querySelector("source[src]")) {
      activateNativeMp4();
    } else if (videoEl) {
      videoEl.classList.add("is-hidden");
      if (ytWrap) ytWrap.style.display = "";
      if (outroEl) outroEl.style.display = "";
    }

    if (videoEl) {
      videoEl.addEventListener("canplay", function () {
        if (useVideoEl && videoEl.videoWidth > 0 && isPlaying && videoEl.paused) {
          videoEl.play().catch(function () {});
        }
      });

      videoEl.addEventListener("timeupdate", function () {
        if (!useVideoEl) return;
        var t = videoEl.currentTime || 0;
        var inWhiteOutro = t >= 9.3 && t <= 13.9;
        document.body.classList.toggle("hero-white-phase", inWhiteOutro);
      });

      videoEl.addEventListener("error", function () {
        useVideoEl = false;
        videoEl.classList.add("is-hidden");
        if (ytWrap) ytWrap.style.display = "";
        if (outroEl) outroEl.style.display = "";
      });
    }

    function sendIframeCommand(iframeEl, func, args) {
      if (!iframeEl || !iframeEl.contentWindow || isFileProtocol) return;
      try {
        iframeEl.contentWindow.postMessage(
          JSON.stringify({ event: "command", func: func, args: args || [] }),
          "*"
        );
      } catch (e) {}
    }

    function sendYouTubeCommand(func, args) {
      if (useVideoEl) return;
      sendIframeCommand(ytIframe, func, args);
    }

    function sendBgmCommand(func, args) {
      sendIframeCommand(bgmIframe, func, args);
    }

    function registerYouTubeListening() {
      if (!ytIframe || !ytIframe.contentWindow || isFileProtocol || useVideoEl) return;
      try {
        ytIframe.contentWindow.postMessage(
          JSON.stringify({ event: "listening", id: 1, channel: "widget" }),
          "*"
        );
      } catch (e) {}
    }

    function playBgm(shouldUnmute) {
      if (!bgmIframe || isFileProtocol || !isPlaying) return;
      if (shouldUnmute) {
        isMuted = false;
        if (bgmPlayer) {
          try {
            if (typeof bgmPlayer.unMute === "function") bgmPlayer.unMute();
            if (typeof bgmPlayer.setVolume === "function") bgmPlayer.setVolume(65);
            if (typeof bgmPlayer.playVideo === "function") bgmPlayer.playVideo();
          } catch (e) {}
        }
        sendBgmCommand("unMute");
        sendBgmCommand("setVolume", [65]);
        sendBgmCommand("playVideo");
        syncMuteIcons();
      } else {
        if (bgmPlayer) {
          try {
            if (isMuted && typeof bgmPlayer.mute === "function") bgmPlayer.mute();
            else if (!isMuted && typeof bgmPlayer.unMute === "function") {
              bgmPlayer.unMute();
              if (typeof bgmPlayer.setVolume === "function") bgmPlayer.setVolume(65);
            }
            if (typeof bgmPlayer.playVideo === "function") bgmPlayer.playVideo();
          } catch (e) {}
        }
        sendBgmCommand(isMuted ? "mute" : "unMute");
        if (!isMuted) sendBgmCommand("setVolume", [65]);
        sendBgmCommand("playVideo");
      }
    }

    function pauseBgm() {
      if (!bgmIframe || isFileProtocol) return;
      if (bgmPlayer && typeof bgmPlayer.pauseVideo === "function") {
        try { bgmPlayer.pauseVideo(); } catch (e) {}
      }
      sendBgmCommand("pauseVideo");
    }

    function muteBgm() {
      if (!bgmIframe || isFileProtocol) return;
      if (bgmPlayer && typeof bgmPlayer.mute === "function") {
        try { bgmPlayer.mute(); } catch (e) {}
      }
      sendBgmCommand("mute");
    }

    function forceAutoplay() {
      if (useVideoEl && videoEl) {
        if (isPlaying && videoEl.paused) {
          videoEl.play().catch(function () {});
        }
        return;
      }
      if (!isPlaying || outroRunning || isFileProtocol) return;
      // Always keep the hero video itself muted so the CoD4 Multiplayer Lobby BGM plays cleanly
      if (ytPlayer && typeof ytPlayer.mute === "function") {
        try { ytPlayer.mute(); } catch (e) {}
      }
      sendYouTubeCommand("mute");

      if (ytPlayer && typeof ytPlayer.playVideo === "function") {
        try { ytPlayer.playVideo(); } catch (e) {}
      } else {
        sendYouTubeCommand("playVideo");
      }

      playBgm(false);
    }

    function clearOutroTimers() {
      outroTimers.forEach(function (id) { clearTimeout(id); });
      outroTimers = [];
    }

    function resetOutroVisuals() {
      clearOutroTimers();
      outroRunning = false;
      if (outroEl) {
        outroEl.classList.remove("is-stage-message");
        outroEl.classList.remove("is-stage-logo");
        outroEl.classList.remove("is-white");
      }
      document.body.classList.remove("hero-white-phase");
    }

    function triggerBrandOutro() {
      if (useVideoEl || outroRunning || !isPlaying || reducedMotion || !outroEl) return;
      outroRunning = true;
      clearOutroTimers();
      outroEl.classList.add("is-white");
      document.body.classList.add("hero-white-phase");

      outroTimers.push(setTimeout(function () {
        outroEl.classList.add("is-stage-message");
        if (ytPlayer && typeof ytPlayer.seekTo === "function") {
          try { ytPlayer.seekTo(0, true); ytPlayer.pauseVideo(); } catch (e) {}
        } else {
          sendYouTubeCommand("seekTo", [0, true]);
          sendYouTubeCommand("pauseVideo");
        }
      }, 750));

      outroTimers.push(setTimeout(function () {
        outroEl.classList.remove("is-stage-message");
      }, 3000));

      outroTimers.push(setTimeout(function () {
        outroEl.classList.add("is-stage-logo");
      }, 3400));

      outroTimers.push(setTimeout(function () {
        outroEl.classList.remove("is-stage-logo");
        if (isPlaying) {
          if (ytPlayer && typeof ytPlayer.seekTo === "function") {
            try { ytPlayer.seekTo(0, true); ytPlayer.playVideo(); } catch (e) {}
          } else {
            sendYouTubeCommand("seekTo", [0, true]);
            sendYouTubeCommand("playVideo");
          }
        }
      }, 5600));

      outroTimers.push(setTimeout(function () {
        outroEl.classList.remove("is-white");
        document.body.classList.remove("hero-white-phase");
        outroRunning = false;
      }, 6100));
    }

    window.addEventListener("message", function (event) {
      if (useVideoEl || !event || !event.data || typeof event.data !== "string") return;
      if (event.origin && event.origin.indexOf("youtube.com") === -1) return;
      if (ytIframe && event.source !== ytIframe.contentWindow) return;
      try {
        var msg = JSON.parse(event.data);
        if (msg && msg.event === "infoDelivery" && msg.info) {
          if (typeof msg.info.currentTime === "number") ytCurrentTime = msg.info.currentTime;
          if (typeof msg.info.duration === "number") ytDuration = msg.info.duration;
          if (typeof msg.info.playerState === "number") {
            ytState = msg.info.playerState;
            if (ytState === 0 && isPlaying && !outroRunning) triggerBrandOutro();
          }
        }
      } catch (e) {}
    });

    function loadYouTubeIframeApi() {
      if (!ytIframe || isFileProtocol || useVideoEl) return;
      var prevReady = window.onYouTubeIframeAPIReady;
      window.onYouTubeIframeAPIReady = function () {
        if (typeof prevReady === "function") {
          try { prevReady(); } catch (e) {}
        }
        if (window.YT && window.YT.Player && !ytPlayer && !useVideoEl) {
          ytPlayer = new window.YT.Player("hero-yt-iframe", {
            events: {
              onReady: function (ev) {
                try {
                  ev.target.setPlaybackQuality("hd1080");
                  ev.target.mute();
                  if (isPlaying) ev.target.playVideo();
                } catch (e) {}
              },
              onStateChange: function (ev) {
                ytState = ev.data;
                if (ev.data === 0 && isPlaying && !outroRunning) {
                  triggerBrandOutro();
                }
              },
              onError: function () {
                if (videoEl) activateNativeMp4();
              }
            }
          });
        }
        if (window.YT && window.YT.Player && bgmIframe && !bgmPlayer) {
          bgmPlayer = new window.YT.Player("hero-bgm-iframe", {
            events: {
              onReady: function (ev) {
                try {
                  ev.target.setVolume(65);
                  if (isMuted) ev.target.mute();
                  else ev.target.unMute();
                  if (isPlaying) ev.target.playVideo();
                } catch (e) {}
              },
              onStateChange: function (ev) {
                if (ev.data === 0 && isPlaying) {
                  try {
                    ev.target.seekTo(0, true);
                    ev.target.playVideo();
                  } catch (e) {}
                }
              },
              onError: function () {
                if (!bgmFallbackLoaded && bgmPlayer && typeof bgmPlayer.loadVideoById === "function") {
                  bgmFallbackLoaded = true;
                  try {
                    bgmPlayer.loadVideoById({ videoId: "jnfQMy9gxvA" });
                    if (isMuted) bgmPlayer.mute();
                    else bgmPlayer.unMute();
                  } catch (e) {}
                }
              }
            }
          });
        }
      };

      if (!window.YT || !window.YT.Player) {
        var existing = document.querySelector('script[src*="youtube.com/iframe_api"]');
        if (!existing) {
          var tag = document.createElement("script");
          tag.src = "https://www.youtube.com/iframe_api";
          tag.async = true;
          document.head.appendChild(tag);
        }
      } else {
        window.onYouTubeIframeAPIReady();
      }
    }

    function setupYouTubeFallback() {
      if (!ytIframe || isFileProtocol || useVideoEl) return;
      loadYouTubeIframeApi();
      registerYouTubeListening();
      endWatcherId = setInterval(function () {
        if (useVideoEl || !isPlaying || outroRunning || isFileProtocol) return;
        registerYouTubeListening();
        if (ytPlayer && typeof ytPlayer.getCurrentTime === "function" && typeof ytPlayer.getDuration === "function") {
          try {
            var cur = ytPlayer.getCurrentTime();
            var dur = ytPlayer.getDuration();
            if (typeof cur === "number") ytCurrentTime = cur;
            if (typeof dur === "number") ytDuration = dur;
          } catch (e) {}
        }
        if (ytDuration > 4 && ytCurrentTime >= ytDuration - 1.6) {
          triggerBrandOutro();
        }
      }, 300);
    }

    function syncPlayIcons() {
      if (iconPause) iconPause.style.display = isPlaying ? "block" : "none";
      if (iconPlay) iconPlay.style.display = isPlaying ? "none" : "block";
      if (playBtn) playBtn.setAttribute("aria-pressed", isPlaying ? "true" : "false");
    }

    function syncMuteIcons() {
      if (iconMuted) iconMuted.style.display = isMuted ? "block" : "none";
      if (iconUnmuted) iconUnmuted.style.display = isMuted ? "none" : "block";
      if (muteBtn) muteBtn.setAttribute("aria-pressed", isMuted ? "true" : "false");
    }

    // Automatically unlock and unmute CoD4 Multiplayer Lobby BGM on the user's first interaction
    function handleFirstUserGesture(ev) {
      if (userExplicitlyMuted || !isPlaying || isFileProtocol) return;
      if (muteBtn && ev && ev.target && muteBtn.contains(ev.target)) return;
      if (isMuted) {
        playBgm(true);
      }
      document.removeEventListener("pointerdown", handleFirstUserGesture, true);
      document.removeEventListener("keydown", handleFirstUserGesture, true);
      document.removeEventListener("touchstart", handleFirstUserGesture, true);
    }

    if (bgmIframe && !isFileProtocol) {
      document.addEventListener("pointerdown", handleFirstUserGesture, true);
      document.addEventListener("keydown", handleFirstUserGesture, true);
      document.addEventListener("touchstart", handleFirstUserGesture, true);
    }

    if (playBtn) {
      playBtn.addEventListener("click", function () {
        isPlaying = !isPlaying;
        if (!isPlaying && !useVideoEl) {
          resetOutroVisuals();
        }
        if (useVideoEl && videoEl) {
          if (isPlaying) {
            videoEl.play().catch(function () {});
          } else {
            videoEl.pause();
          }
        } else if (ytWrap) {
          ytWrap.classList.toggle("is-paused", !isPlaying);
          if (ytPlayer) {
            try {
              if (isPlaying && typeof ytPlayer.playVideo === "function") ytPlayer.playVideo();
              else if (!isPlaying && typeof ytPlayer.pauseVideo === "function") ytPlayer.pauseVideo();
            } catch (e) {}
          }
          sendYouTubeCommand(isPlaying ? "playVideo" : "pauseVideo");
          if (isPlaying) {
            playBgm(false);
          } else {
            pauseBgm();
          }
        }
        syncPlayIcons();
      });
    }

    if (muteBtn) {
      muteBtn.addEventListener("click", function () {
        isMuted = !isMuted;
        userExplicitlyMuted = isMuted;
        if (useVideoEl && videoEl) {
          videoEl.muted = isMuted;
        } else if (bgmIframe && !isFileProtocol) {
          // Keep hero video muted and toggle Call of Duty 4 Multiplayer Lobby BGM audio
          if (ytPlayer && typeof ytPlayer.mute === "function") {
            try { ytPlayer.mute(); } catch (e) {}
          }
          sendYouTubeCommand("mute");
          if (isMuted) {
            muteBgm();
          } else {
            playBgm(true);
          }
        } else {
          if (ytPlayer) {
            try {
              if (isMuted && typeof ytPlayer.mute === "function") ytPlayer.mute();
              else if (!isMuted && typeof ytPlayer.unMute === "function") ytPlayer.unMute();
            } catch (e) {}
          }
          sendYouTubeCommand(isMuted ? "mute" : "unMute");
        }
        syncMuteIcons();
      });
    }

    if ("IntersectionObserver" in window) {
      var heroInitialized = false;
      var heroObserver = new IntersectionObserver(
        function (entries) {
          entries.forEach(function (entry) {
            if (!heroInitialized) {
              heroInitialized = true;
              if (entry.isIntersecting && isPlaying) {
                forceAutoplay();
              }
              return;
            }
            if (!entry.isIntersecting) {
              if (!useVideoEl) resetOutroVisuals();
              if (useVideoEl && videoEl && !videoEl.paused) videoEl.pause();
              else if (!useVideoEl) {
                if (ytPlayer && typeof ytPlayer.pauseVideo === "function") {
                  try { ytPlayer.pauseVideo(); } catch (e) {}
                }
                sendYouTubeCommand("pauseVideo");
                pauseBgm();
              }
            } else if (isPlaying) {
              forceAutoplay();
            }
          });
        },
        { threshold: 0.05 }
      );
      heroObserver.observe(heroSection);
    }

    setupYouTubeFallback();
    syncPlayIcons();
    syncMuteIcons();
  }

  function initHoverPlayVideos() {
    var frames = document.querySelectorAll(".hover-video-frame[data-hover-mp4], .hover-video-frame[data-hover-yt]");
    if (!frames.length) return;

    var isFileProtocol = window.location.protocol === "file:";
    var reducedMotion = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    frames.forEach(function (frame) {
      var mp4Src = frame.getAttribute("data-hover-mp4");
      var ytId = frame.getAttribute("data-hover-yt");
      var startSec = frame.getAttribute("data-hover-start") || "0";
      var layer = frame.querySelector(".hover-video-layer");
      if (!layer) {
        layer = document.createElement("div");
        layer.className = "hover-video-layer";
        layer.setAttribute("aria-hidden", "true");
        frame.appendChild(layer);
      }

      var videoEl = null;
      var ytIframe = null;
      var mp4Failed = false;
      var active = false;

      if (mp4Src) {
        videoEl = document.createElement("video");
        videoEl.className = "hover-video-el";
        videoEl.muted = true;
        videoEl.loop = true;
        videoEl.playsInline = true;
        videoEl.preload = "metadata";
        videoEl.src = isFileProtocol ? mp4Src : (mp4Src + (mp4Src.indexOf("?") === -1 ? "?v=fade3" : "&v=fade3"));
        videoEl.addEventListener("error", function () {
          mp4Failed = true;
          if (videoEl && videoEl.parentNode) videoEl.parentNode.removeChild(videoEl);
          videoEl = null;
        });
        layer.appendChild(videoEl);
      }

      function sendCmd(func, args) {
        if (!ytIframe || !ytIframe.contentWindow) return;
        try {
          ytIframe.contentWindow.postMessage(
            JSON.stringify({ event: "command", func: func, args: args || [] }),
            "*"
          );
        } catch (e) {}
      }

      function startPlayback() {
        if (active) return;
        active = true;
        frame.classList.add("is-hover-active");

        if (videoEl && !mp4Failed) {
          layer.classList.add("is-ready");
          try {
            if (videoEl.currentTime > 0.2) videoEl.currentTime = 0;
          } catch (e) {}
          videoEl.play().catch(function () {});
          return;
        }

        if (ytId && !isFileProtocol) {
          if (!ytIframe) {
            ytIframe = document.createElement("iframe");
            ytIframe.className = "hover-video-iframe";
            ytIframe.setAttribute("allow", "autoplay; encrypted-media; picture-in-picture");
            ytIframe.setAttribute("referrerpolicy", "strict-origin-when-cross-origin");
            ytIframe.setAttribute("title", "기술공법 시공 영상 미리보기");
            ytIframe.src =
              "https://www.youtube.com/embed/" +
              ytId +
              "?autoplay=1&mute=1&loop=1&playlist=" +
              ytId +
              "&start=" +
              startSec +
              "&controls=0&showinfo=0&rel=0&iv_load_policy=3&modestbranding=1&disablekb=1&playsinline=1&vq=hd720&enablejsapi=1";
            ytIframe.addEventListener("load", function () {
              setTimeout(function () {
                if (active) {
                  layer.classList.add("is-ready");
                  sendCmd("playVideo");
                }
              }, 180);
            });
            layer.appendChild(ytIframe);
          } else {
            layer.classList.add("is-ready");
            sendCmd("playVideo");
          }
        }
      }

      function stopPlayback() {
        if (!active) return;
        active = false;
        frame.classList.remove("is-hover-active");
        layer.classList.remove("is-ready");
        if (videoEl && !videoEl.paused) {
          videoEl.pause();
        }
        sendCmd("pauseVideo");
      }

      frame.addEventListener("mouseenter", function () {
        if (reducedMotion) return;
        startPlayback();
      });

      frame.addEventListener("mouseleave", stopPlayback);

      if (!frame.closest("a")) {
        frame.addEventListener("click", function () {
          if (active) stopPlayback();
          else startPlayback();
        });
      }
    });
  }

  function initLoopVideos() {
    var videos = document.querySelectorAll(".loop-video");
    if (!videos.length) return;

    videos.forEach(function (vid) {
      vid.addEventListener("error", function () {
        vid.classList.add("is-missing");
      });
      var source = vid.querySelector("source");
      if (source) {
        source.addEventListener("error", function () {
          vid.classList.add("is-missing");
        });
      }
    });

    if ("IntersectionObserver" in window) {
      var observer = new IntersectionObserver(
        function (entries) {
          entries.forEach(function (entry) {
            var vid = entry.target;
            if (vid.classList.contains("is-missing")) return;
            if (entry.isIntersecting) {
              vid.play().catch(function () {});
            } else {
              vid.pause();
            }
          });
        },
        { threshold: 0.15 }
      );
      videos.forEach(function (vid) {
        observer.observe(vid);
      });
    }
  }

  function initFileProtocolYouTubeCards() {
    if (window.location.protocol !== "file:") return;
    var iframes = document.querySelectorAll("iframe.yt-embed-iframe");
    if (!iframes.length) return;

    function getCurrentLang() {
      return window.PENTECH_I18N && typeof window.PENTECH_I18N.getLang === "function"
        ? window.PENTECH_I18N.getLang()
        : (document.documentElement.getAttribute("lang") || "ko");
    }

    var cards = [];
    iframes.forEach(function (iframe) {
      var src = iframe.getAttribute("src") || "";
      var match = src.match(/youtube\.com\/embed\/([A-Za-z0-9_-]{6,})/);
      if (!match) return;
      var videoId = match[1];
      var titleText = iframe.getAttribute("title") || "PENTECH 공식 영상";

      var card = document.createElement("a");
      card.className = "yt-file-card";
      card.href = "https://www.youtube.com/watch?v=" + videoId;
      card.target = "_blank";
      card.rel = "noopener noreferrer";
      card.setAttribute("aria-label", titleText + " (YouTube)");

      var img = document.createElement("img");
      img.className = "yt-file-card__thumb";
      img.src = "https://i.ytimg.com/vi/" + videoId + "/hqdefault.jpg";
      img.alt = titleText;
      img.loading = "lazy";
      img.setAttribute("referrerpolicy", "no-referrer");
      img.addEventListener("error", function () {
        img.style.display = "none";
      });

      var scrim = document.createElement("div");
      scrim.className = "yt-file-card__scrim";
      scrim.setAttribute("aria-hidden", "true");

      var playCircle = document.createElement("span");
      playCircle.className = "yt-file-card__play";
      playCircle.setAttribute("aria-hidden", "true");
      var svgNS = "http://www.w3.org/2000/svg";
      var playSvg = document.createElementNS(svgNS, "svg");
      playSvg.setAttribute("viewBox", "0 0 24 24");
      playSvg.setAttribute("width", "26");
      playSvg.setAttribute("height", "26");
      var tri = document.createElementNS(svgNS, "polygon");
      tri.setAttribute("points", "8,5 20,12 8,19");
      tri.setAttribute("fill", "#ffffff");
      playSvg.appendChild(tri);
      playCircle.appendChild(playSvg);

      var meta = document.createElement("div");
      meta.className = "yt-file-card__meta";

      var titleEl = document.createElement("span");
      titleEl.className = "yt-file-card__title";
      titleEl.textContent = titleText;

      var ctaEl = document.createElement("span");
      ctaEl.className = "yt-file-card__cta";
      ctaEl.textContent = getCurrentLang() === "en" ? "Watch on YouTube ↗" : "YouTube에서 영상 보기 ↗";

      meta.appendChild(titleEl);
      meta.appendChild(ctaEl);

      card.appendChild(img);
      card.appendChild(scrim);
      card.appendChild(playCircle);
      card.appendChild(meta);

      if (iframe.parentNode) {
        iframe.parentNode.replaceChild(card, iframe);
        cards.push(ctaEl);
      }
    });

    if (cards.length) {
      document.addEventListener("pentech:langchange", function () {
        var label = getCurrentLang() === "en" ? "Watch on YouTube ↗" : "YouTube에서 영상 보기 ↗";
        cards.forEach(function (el) {
          el.textContent = label;
        });
      });
    }
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", function () {
      initHeroVideo();
      initHoverPlayVideos();
      initLoopVideos();
      initFileProtocolYouTubeCards();
    });
  } else {
    initHeroVideo();
    initHoverPlayVideos();
    initLoopVideos();
    initFileProtocolYouTubeCards();
  }
})();
