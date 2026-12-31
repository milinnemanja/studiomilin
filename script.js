/* ==========================================================================
   STUDIOMILIN — Vanilla JavaScript (Serbian)
   Live Clock, Circle-Only Cursor, Nav Overlay, Parallax, Accordions, Modals
   ========================================================================== */

(() => {
  "use strict";

  /* ------------------------------------------------------------------------
     1. Live Local Time Clock (LOKALNO/ HH:MM:SS)
     ------------------------------------------------------------------------ */
  const localTimeEl = document.getElementById("localTime");

  function updateLocalClock() {
    if (!localTimeEl) return;
    const now = new Date();
    const hours = String(now.getHours()).padStart(2, "0");
    const minutes = String(now.getMinutes()).padStart(2, "0");
    const seconds = String(now.getSeconds()).padStart(2, "0");
    localTimeEl.textContent = `${hours}:${minutes}:${seconds}`;
  }

  updateLocalClock();
  setInterval(updateLocalClock, 1000);

  const isFinePointer = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ------------------------------------------------------------------------
     1b. Full-Width Hero & Footer Wordmark Scaling (STUDIOMILIN)
     ------------------------------------------------------------------------ */
  const heroTitleEl = document.getElementById("heroTitle");
  const footerLogoEl = document.getElementById("footerLogo");

  function fitWordmark(el, fillRatio = 1) {
    if (!el || !el.parentElement) return;
    const containerWidth = el.parentElement.clientWidth;
    if (!containerWidth) return;

    const testSize = 100;
    el.style.display = "inline-block";
    el.style.width = "auto";
    el.style.fontSize = `${testSize}px`;

    const measuredWidth = el.getBoundingClientRect().width;
    if (measuredWidth > 0) {
      const targetSize = ((containerWidth * fillRatio) / measuredWidth) * testSize;
      el.style.fontSize = `${targetSize.toFixed(2)}px`;
    }
  }

  function fitAllWordmarks() {
    if (heroTitleEl) {
      fitWordmark(heroTitleEl, 1);
      heroTitleEl.style.display = "block";
      heroTitleEl.style.width = "100%";
    }
    if (footerLogoEl) {
      const ratio = window.innerWidth > 900 ? 0.92 : 1;
      fitWordmark(footerLogoEl, ratio);
    }
  }

  fitAllWordmarks();
  if (document.fonts && document.fonts.ready) {
    document.fonts.ready.then(fitAllWordmarks);
  }
  window.addEventListener("resize", fitAllWordmarks, { passive: true });
  window.addEventListener("orientationchange", fitAllWordmarks, { passive: true });

  /* ------------------------------------------------------------------------
     1c. Hero Luminous Purple Silk Waves (WebGL Shader + Canvas 2D Fallback)
     ------------------------------------------------------------------------ */
  function initHeroWaves() {
    const canvas = document.getElementById("heroWaveCanvas");
    const heroSection = document.getElementById("top");
    if (!canvas || !heroSection) return;

    const pointer = { x: 0.5, y: 0.5, tx: 0.5, ty: 0.5 };
    let isHeroVisible = true;
    let rafId = 0;

    if (isFinePointer && !prefersReducedMotion) {
      window.addEventListener(
        "pointermove",
        (e) => {
          const rect = heroSection.getBoundingClientRect();
          if (rect.height <= 0) return;
          pointer.tx = Math.min(1, Math.max(0, (e.clientX - rect.left) / rect.width));
          pointer.ty = Math.min(1, Math.max(0, 1 - (e.clientY - rect.top) / rect.height));
        },
        { passive: true }
      );
    }

    const gl =
      canvas.getContext("webgl", {
        alpha: false,
        antialias: true,
        depth: false,
        stencil: false,
        powerPreference: "high-performance",
        preserveDrawingBuffer: false
      }) ||
      canvas.getContext("experimental-webgl", {
        alpha: false,
        antialias: true,
        depth: false,
        stencil: false
      });

    if (gl) {
      const vertSrc = `
        attribute vec2 aPos;
        varying vec2 vUv;
        void main() {
          vUv = aPos * 0.5 + 0.5;
          gl_Position = vec4(aPos, 0.0, 1.0);
        }
      `;

      const fragSrc = `
        precision highp float;
        varying vec2 vUv;

        uniform vec2 uRes;
        uniform float uTime;
        uniform vec2 uMouse;

        float hash21(vec2 p) {
          p = fract(p * vec2(123.34, 456.21));
          p += dot(p, p + 45.32);
          return fract(p.x * p.y);
        }

        // Smooth multi-harmonic silk edge wave
        float silkWave(float u, float t, float f1, float f2, float f3, float p1, float p2, float p3, float amp) {
          float w = sin(u * f1 - t * 0.42 + p1) * 0.56
                  + sin(u * f2 + t * 0.27 + p2) * 0.30
                  + sin(u * f3 - t * 0.19 + p3) * 0.14;
          return w * amp;
        }

        vec3 evalRibbon(
          float u,
          float v,
          float spread,
          float t,
          float seed,
          float baseOffset,
          float baseWidth,
          float amp,
          float intensity,
          vec3 bodyColor,
          vec3 rimColor
        ) {
          float phase = seed * 6.2831853;
          float center = baseOffset
            + silkWave(u, t, 2.35 + seed * 0.38, 4.45 + seed * 0.65, 7.6 + seed * 0.9, phase, phase * 1.7 + 1.1, phase * 2.3 + 2.4, amp) * spread;

          float halfW = (baseWidth * 0.5
            + silkWave(u + 0.35, t * 0.85, 1.95 + seed * 0.31, 3.85 + seed * 0.52, 6.4, phase + 1.4, phase * 0.8 + 3.1, phase * 1.9, baseWidth * 0.95)) * spread;

          float y1 = center - halfW;
          float y2 = center + halfW;

          float lo = min(y1, y2);
          float hi = max(y1, y2);
          float thick = max(hi - lo, 0.0022);

          // Anti-aliased translucent silk sheet between y1 and y2
          float aa = 0.0032;
          float inside = smoothstep(lo - aa, lo + aa, v) * (1.0 - smoothstep(hi - aa, hi + aa, v));
          float w = clamp((v - lo) / thick, 0.0, 1.0);

          // Optical grazing profile: sheer in middle, bright toward folded edges
          float edgeCurve = 0.15 + 0.85 * pow(abs(w * 2.0 - 1.0), 2.15);
          // Delicate gossamer internal filaments
          float striation = 0.82 + 0.18 * sin(w * 12.56637 + u * 2.8 - t * 0.48 + phase);
          // Fold pinch brightening (conservation of optical density)
          float pinch = clamp(0.058 / (thick + 0.026), 0.34, 1.95);
          float veil = inside * edgeCurve * striation * pinch * 0.42;

          // Razor-sharp luminous rim filaments + satin inner glow
          float d1 = abs(v - y1);
          float d2 = abs(v - y2);
          float rimSharp = exp(-d1 * 155.0) + exp(-d2 * 155.0);
          float rimSatin = exp(-d1 * 32.0) + exp(-d2 * 32.0);

          // Soft atmospheric outer glow bleeding into pure black
          float distOut = max(max(lo - v, v - hi), 0.0);
          float aura = exp(-distOut * 12.0) * 0.17 + exp(-distOut * 4.5) * 0.055;

          vec3 col = bodyColor * (veil + aura + rimSatin * 0.17);
          col += rimColor * (rimSharp * 0.46 + rimSatin * 0.09);
          return col * intensity;
        }

        void main() {
          vec2 uv = vUv;
          float aspect = uRes.x / max(uRes.y, 1.0);

          // Subtle responsive adjustment so tall portrait screens stay well-balanced
          float portraitMix = smoothstep(1.25, 0.65, aspect);

          // Smooth pointer influence (subtle parallax drift)
          vec2 mouseDelta = (uMouse - 0.5) * 0.045;

          // Diagonal spine sweeping from lower-left up through center behind STUDIOMILIN to upper-right
          float px = uv.x;
          float py = uv.y;
          float spine = mix(-0.14, 0.04, portraitMix)
                      + px * mix(0.84, 0.64, portraitMix)
                      + px * px * mix(0.24, 0.18, portraitMix)
                      + mouseDelta.y * (0.4 + px * 0.6);

          float slope = mix(0.84, 0.64, portraitMix) + 2.0 * px * mix(0.24, 0.18, portraitMix);
          float invLen = inversesqrt(1.0 + slope * slope);

          // Perpendicular distance to diagonal flow & coordinate along the flow
          float v = (py - spine) * invLen;
          float u = px * 2.15 + py * 0.65 + mouseDelta.x * 1.4;

          // Gentle ribbon fanning from gathered bottom-left to flowing upper-right
          float spread = mix(0.58, 1.28, smoothstep(0.04, 0.96, px));
          float t = uTime;

          vec3 cDeepViolet  = vec3(0.32, 0.03, 0.72);
          vec3 cRoyalPurple = vec3(0.49, 0.06, 0.94);
          vec3 cVividOrchid = vec3(0.68, 0.14, 1.00);
          vec3 cRimLavender = vec3(0.86, 0.44, 1.00);
          vec3 cRimBright   = vec3(0.95, 0.68, 1.00);

          vec3 light = vec3(0.0);

          // 7 overlapping translucent silk bands creating natural twisted folds & intersections
          light += evalRibbon(u, v, spread, t * 0.95, 0.11, -0.055, 0.105, 0.072, 1.08, cRoyalPurple, cRimLavender);
          light += evalRibbon(u, v, spread, t * 1.08, 0.27,  0.005, 0.125, 0.088, 1.15, cVividOrchid, cRimBright);
          light += evalRibbon(u, v, spread, t * 0.82, 0.43,  0.048, 0.092, 0.068, 1.00, cRoyalPurple, cRimLavender);
          light += evalRibbon(u, v, spread, t * 1.16, 0.59, -0.018, 0.078, 0.082, 0.92, cDeepViolet,  cRimLavender);
          light += evalRibbon(u, v, spread, t * 0.74, 0.73,  0.082, 0.110, 0.078, 0.85, cDeepViolet,  cVividOrchid);
          light += evalRibbon(u, v, spread, t * 1.02, 0.89, -0.090, 0.088, 0.066, 0.76, cDeepViolet,  cRoyalPurple);
          light += evalRibbon(u, v, spread, t * 0.88, 1.17,  0.025, 0.052, 0.095, 0.78, cVividOrchid, cRimBright);

          // Soft ambient velvet glow core along the diagonal stream
          float coreAura = exp(-abs(v) * 6.2) * 0.11 + exp(-abs(v) * 2.8) * 0.035;
          light += vec3(0.36, 0.03, 0.78) * coreAura;

          // Fade gracefully out of pure black in the bottom-left & keep top-left pure black
          float entryFade = smoothstep(0.03, 0.36, px * 0.92 + py * 0.28);
          float topLeftDark = smoothstep(-0.34, 0.26, px - py * 0.52 + 0.12);
          float verticalSafe = smoothstep(0.0, 0.09, py);
          float envelope = entryFade * mix(0.25, 1.0, topLeftDark) * mix(0.55, 1.0, verticalSafe);

          light *= envelope;

          // Filmic highlight roll-off: overlapping folds naturally brighten toward pale lavender-white
          float luma = dot(light, vec3(0.2126, 0.7152, 0.0722));
          vec3 col = light / (1.0 + light * 0.48);
          col += pow(clamp(luma * 0.62, 0.0, 1.5), 2.35) * vec3(0.34, 0.24, 0.44);

          // Deep rich black floor
          col = max(col, vec3(0.0));
          col = pow(col, vec3(0.95));

          // Subtle anti-banding dither on dark monitors
          float dither = (hash21(gl_FragCoord.xy + fract(uTime) * 37.0) - 0.5) / 255.0;
          col = clamp(col + dither, 0.0, 1.0);

          gl_FragColor = vec4(col, 1.0);
        }
      `;

      function compileShader(type, source) {
        const shader = gl.createShader(type);
        if (!shader) return null;
        gl.shaderSource(shader, source);
        gl.compileShader(shader);
        if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
          gl.deleteShader(shader);
          return null;
        }
        return shader;
      }

      const vShader = compileShader(gl.VERTEX_SHADER, vertSrc);
      const fShader = compileShader(gl.FRAGMENT_SHADER, fragSrc);

      if (vShader && fShader) {
        const program = gl.createProgram();
        gl.attachShader(program, vShader);
        gl.attachShader(program, fShader);
        gl.linkProgram(program);

        if (gl.getProgramParameter(program, gl.LINK_STATUS)) {
          gl.useProgram(program);

          const buffer = gl.createBuffer();
          gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
          gl.bufferData(
            gl.ARRAY_BUFFER,
            new Float32Array([-1, -1, 1, -1, -1, 1, -1, 1, 1, -1, 1, 1]),
            gl.STATIC_DRAW
          );

          const aPos = gl.getAttribLocation(program, "aPos");
          gl.enableVertexAttribArray(aPos);
          gl.vertexAttribPointer(aPos, 2, gl.FLOAT, false, 0, 0);

          const uRes = gl.getUniformLocation(program, "uRes");
          const uTime = gl.getUniformLocation(program, "uTime");
          const uMouse = gl.getUniformLocation(program, "uMouse");

          let width = 0;
          let height = 0;

          function resizeGL() {
            const rect = heroSection.getBoundingClientRect();
            const dpr = Math.min(window.devicePixelRatio || 1, 1.75);
            width = Math.max(1, Math.round(rect.width * dpr));
            height = Math.max(1, Math.round(rect.height * dpr));
            if (canvas.width !== width || canvas.height !== height) {
              canvas.width = width;
              canvas.height = height;
            }
            gl.viewport(0, 0, width, height);
            gl.uniform2f(uRes, width, height);
          }

          let startTime = performance.now();

          function renderGL(now) {
            pointer.x += (pointer.tx - pointer.x) * 0.045;
            pointer.y += (pointer.ty - pointer.y) * 0.045;

            const elapsed = prefersReducedMotion ? 4.2 : (now - startTime) * 0.001 + 4.2;
            gl.uniform1f(uTime, elapsed);
            gl.uniform2f(uMouse, pointer.x, pointer.y);
            gl.drawArrays(gl.TRIANGLES, 0, 6);

            if (!prefersReducedMotion && isHeroVisible && !document.hidden) {
              rafId = requestAnimationFrame(renderGL);
            } else {
              rafId = 0;
            }
          }

          function startLoop() {
            if (rafId) return;
            rafId = requestAnimationFrame(renderGL);
          }

          resizeGL();
          renderGL(performance.now());

          window.addEventListener(
            "resize",
            () => {
              resizeGL();
              if (prefersReducedMotion || !rafId) {
                renderGL(performance.now());
              }
            },
            { passive: true }
          );

          if ("IntersectionObserver" in window) {
            const heroObserver = new IntersectionObserver(
              (entries) => {
                isHeroVisible = entries[0]?.isIntersecting ?? true;
                if (isHeroVisible && !prefersReducedMotion && !document.hidden) {
                  startLoop();
                }
              },
              { threshold: 0.01 }
            );
            heroObserver.observe(heroSection);
          }

          document.addEventListener("visibilitychange", () => {
            if (!document.hidden && isHeroVisible && !prefersReducedMotion) {
              startLoop();
            }
          });

          return;
        }
      }
    }

    /* Fallback Canvas 2D Silk Ribbons (if WebGL is unavailable) */
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    function resize2D() {
      const rect = heroSection.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      canvas.width = Math.max(1, Math.round(rect.width * dpr));
      canvas.height = Math.max(1, Math.round(rect.height * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }

    const ribbons2D = [
      { offset: -28, amp: 36, width: 52, speed: 0.55, phase: 0.2, color: "rgba(136, 36, 255, 0.28)", rim: "rgba(218, 134, 255, 0.65)" },
      { offset: 4, amp: 44, width: 64, speed: 0.68, phase: 1.5, color: "rgba(164, 52, 255, 0.24)", rim: "rgba(235, 174, 255, 0.72)" },
      { offset: 34, amp: 32, width: 46, speed: 0.48, phase: 2.9, color: "rgba(112, 20, 232, 0.26)", rim: "rgba(196, 102, 255, 0.58)" },
      { offset: -8, amp: 48, width: 34, speed: 0.76, phase: 4.1, color: "rgba(148, 38, 255, 0.22)", rim: "rgba(226, 152, 255, 0.62)" }
    ];

    function render2D(now) {
      const rect = heroSection.getBoundingClientRect();
      const w = rect.width;
      const h = rect.height;
      const t = prefersReducedMotion ? 3.5 : now * 0.001 + 3.5;

      ctx.globalCompositeOperation = "source-over";
      ctx.fillStyle = "#000000";
      ctx.fillRect(0, 0, w, h);

      ctx.globalCompositeOperation = "lighter";
      const steps = 48;

      ribbons2D.forEach((r) => {
        const upper = [];
        const lower = [];
        for (let i = 0; i <= steps; i++) {
          const p = i / steps;
          const x = w * (0.08 + p * 0.98);
          const spineY = h * (1.06 - 0.78 * p - 0.22 * p * p);
          const wave = Math.sin(p * 6.2 - t * r.speed + r.phase) * r.amp + Math.sin(p * 11.4 + t * 0.35 + r.phase) * (r.amp * 0.35);
          const half = Math.sin(p * 4.8 - t * r.speed * 0.8 + r.phase * 1.4) * r.width * (0.45 + p * 0.8);
          upper.push([x, spineY + r.offset + wave - half]);
          lower.push([x, spineY + r.offset + wave + half]);
        }

        ctx.beginPath();
        ctx.moveTo(upper[0][0], upper[0][1]);
        for (let i = 1; i < upper.length; i++) ctx.lineTo(upper[i][0], upper[i][1]);
        for (let i = lower.length - 1; i >= 0; i--) ctx.lineTo(lower[i][0], lower[i][1]);
        ctx.closePath();
        ctx.fillStyle = r.color;
        ctx.fill();

        ctx.beginPath();
        ctx.moveTo(upper[0][0], upper[0][1]);
        for (let i = 1; i < upper.length; i++) ctx.lineTo(upper[i][0], upper[i][1]);
        ctx.strokeStyle = r.rim;
        ctx.lineWidth = 1.4;
        ctx.stroke();

        ctx.beginPath();
        ctx.moveTo(lower[0][0], lower[0][1]);
        for (let i = 1; i < lower.length; i++) ctx.lineTo(lower[i][0], lower[i][1]);
        ctx.stroke();
      });

      if (!prefersReducedMotion && isHeroVisible && !document.hidden) {
        rafId = requestAnimationFrame(render2D);
      } else {
        rafId = 0;
      }
    }

    resize2D();
    render2D(performance.now());
    window.addEventListener("resize", () => {
      resize2D();
      if (prefersReducedMotion || !rafId) render2D(performance.now());
    }, { passive: true });
  }

  initHeroWaves();

  /* Footer Dynamic Year & Smooth Back-to-Top */
  const footerYearEl = document.getElementById("footerYear");
  if (footerYearEl) {
    footerYearEl.textContent = String(new Date().getFullYear());
  }

  document.getElementById("backToTopBtn")?.addEventListener("click", () => {
    window.scrollTo({
      top: 0,
      behavior: prefersReducedMotion ? "auto" : "smooth"
    });
  });

  /* ------------------------------------------------------------------------
     2. Full-Screen Navigation Overlay & iOS-Safe Body Scroll Lock
     ------------------------------------------------------------------------ */
  const navOverlay = document.getElementById("navOverlay");
  const navOpenBtn = document.getElementById("navOpenBtn");
  const navCloseBtn = document.getElementById("navCloseBtn");
  const navLinks = document.querySelectorAll(".nav-overlay-link");

  const projectModal = document.getElementById("projectModal");
  const profileModal = document.getElementById("profileModal");
  const contactModal = document.getElementById("contactModal");
  const allModals = [projectModal, profileModal, contactModal].filter(Boolean);

  function syncBodyScrollLock() {
    const anyModalOpen = allModals.some((m) => m.classList.contains("is-open"));
    const navIsOpen = navOverlay?.classList.contains("is-open");
    if (anyModalOpen || navIsOpen) {
      document.body.classList.add("no-scroll");
    } else {
      document.body.classList.remove("no-scroll");
    }
  }

  function openNav() {
    if (!navOverlay) return;
    navOverlay.classList.add("is-open");
    navOverlay.setAttribute("aria-hidden", "false");
    navOpenBtn?.setAttribute("aria-expanded", "true");
    syncBodyScrollLock();
  }

  function closeNav() {
    if (!navOverlay) return;
    navOverlay.classList.remove("is-open");
    navOverlay.setAttribute("aria-hidden", "true");
    navOpenBtn?.setAttribute("aria-expanded", "false");
    syncBodyScrollLock();
  }

  navOpenBtn?.addEventListener("click", openNav);
  navCloseBtn?.addEventListener("click", closeNav);

  navLinks.forEach((link) => {
    link.addEventListener("click", () => {
      closeNav();
    });
  });

  /* ------------------------------------------------------------------------
     4. Subtle Scroll Parallax on Full-Bleed Banners (Desktop only for smooth iOS/Android scroll)
     ------------------------------------------------------------------------ */
  const parallaxImgs = document.querySelectorAll(".parallax-img");

  if (parallaxImgs.length > 0 && isFinePointer && !prefersReducedMotion) {
    let ticking = false;

    function updateParallax() {
      if (window.innerWidth <= 768) {
        parallaxImgs.forEach((img) => {
          img.style.transform = "";
        });
        ticking = false;
        return;
      }

      const vh = window.innerHeight;
      parallaxImgs.forEach((img) => {
        const frame = img.parentElement;
        if (!frame) return;
        const rect = frame.getBoundingClientRect();
        if (rect.bottom < 0 || rect.top > vh) return;
        const progress = (rect.top + rect.height / 2 - vh / 2) / (vh + rect.height);
        const shift = progress * -54;
        img.style.transform = `translate3d(0, ${shift.toFixed(1)}px, 0)`;
      });
      ticking = false;
    }

    window.addEventListener(
      "scroll",
      () => {
        if (!ticking) {
          requestAnimationFrame(updateParallax);
          ticking = true;
        }
      },
      { passive: true }
    );
    window.addEventListener("resize", updateParallax, { passive: true });
    updateParallax();
  }

  /* ------------------------------------------------------------------------
     5. Scroll Reveal Observer
     ------------------------------------------------------------------------ */
  const revealEls = document.querySelectorAll(".reveal");

  if ("IntersectionObserver" in window && !prefersReducedMotion) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08, rootMargin: "0px 0px -24px 0px" }
    );

    revealEls.forEach((el) => observer.observe(el));
  } else {
    revealEls.forEach((el) => el.classList.add("is-visible"));
  }

  /* ------------------------------------------------------------------------
     6. Expertise Card Expandable Details
     ------------------------------------------------------------------------ */
  const expertiseCards = document.querySelectorAll(".expertise-card");

  expertiseCards.forEach((card) => {
    const btn = card.querySelector(".expertise-toggle");
    if (!btn) return;

    btn.addEventListener("click", () => {
      const isOpen = card.classList.toggle("is-open");
      btn.setAttribute("aria-expanded", String(isOpen));
    });
  });

  /* ------------------------------------------------------------------------
     7. FAQ Accordion (Orientation & Resize Safe for Mobile)
     ------------------------------------------------------------------------ */
  const faqItems = document.querySelectorAll(".faq-item");

  faqItems.forEach((item) => {
    const trigger = item.querySelector(".faq-trigger");
    const panel = item.querySelector(".faq-panel");
    if (!trigger || !panel) return;

    trigger.addEventListener("click", () => {
      const currentlyOpen = item.classList.contains("is-open");

      faqItems.forEach((other) => {
        if (other !== item && other.classList.contains("is-open")) {
          other.classList.remove("is-open");
          other.querySelector(".faq-trigger")?.setAttribute("aria-expanded", "false");
          const otherPanel = other.querySelector(".faq-panel");
          if (otherPanel) otherPanel.style.maxHeight = null;
        }
      });

      if (currentlyOpen) {
        item.classList.remove("is-open");
        trigger.setAttribute("aria-expanded", "false");
        panel.style.maxHeight = null;
      } else {
        item.classList.add("is-open");
        trigger.setAttribute("aria-expanded", "true");
        panel.style.maxHeight = `${panel.scrollHeight}px`;
      }
    });
  });

  function refreshOpenFaqHeight() {
    faqItems.forEach((item) => {
      if (item.classList.contains("is-open")) {
        const panel = item.querySelector(".faq-panel");
        if (panel) panel.style.maxHeight = `${panel.scrollHeight}px`;
      }
    });
  }

  window.addEventListener("resize", refreshOpenFaqHeight, { passive: true });
  window.addEventListener("orientationchange", refreshOpenFaqHeight, { passive: true });

  /* ------------------------------------------------------------------------
     8. Modal System (Project Preview, Studio Profile, Contact)
     ------------------------------------------------------------------------ */
  function openModal(modal) {
    if (!modal) return;
    allModals.forEach((m) => {
      if (m !== modal) closeModal(m);
    });
    modal.classList.add("is-open");
    modal.setAttribute("aria-hidden", "false");
    syncBodyScrollLock();
  }

  function closeModal(modal) {
    if (!modal) return;
    modal.classList.remove("is-open");
    modal.setAttribute("aria-hidden", "true");
    syncBodyScrollLock();
  }

  allModals.forEach((modal) => {
    modal.addEventListener("click", (e) => {
      if (e.target === modal || e.target.closest("[data-close-modal]")) {
        closeModal(modal);
      }
    });
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      closeNav();
      allModals.forEach(closeModal);
    }
  });

  /* Project Showcase Data (Serbian) */
  const PROJECTS = {
    harmonija: {
      title: "APARTMAN LUX HARMONIJA",
      category: "WEBSITE DESIGN",
      year: "2026",
      image: "assets/apartman-lux-harmonija.jpg",
      url: "istaknuti-radovi/apartmanluxharmonijazrenjanin/index.html",
      desc: "Moderan i elegantan web sajt izrađen za Apartman Lux Harmonija u Zrenjaninu. Obuhvata prezentaciju prostora po sobama, galeriju, sadržaje, kućni red, lokaciju i brze informacije za rezervaciju sa potpunom responzivnošću za mobilne uređaje.",
      tags: ["WEBSITE DESIGN", "HTML5 / CSS3", "RESPONZIVNI DIZAJN", "GALERIJA I REZERVACIJA"]
    },
    cerlamic: {
      title: "CERLAMIC",
      category: "E-COMMERCE & KATALOG KERAMIKE",
      year: "2026",
      image: "assets/cerlamic.jpg",
      url: "istaknuti-radovi/cerlamic/index.html",
      desc: "Luksuzna web prodavnica i katalog evropske keramike, porcelana, prirodnog kamena i bazenskih pločica. Uključuje bočne mega menije po kategorijama, višeslojno filtriranje, izbor nijansi u realnom vremenu, kalkulator kvadrature (m²), listu želja, korpu i prezentaciju salona i programa za arhitekte.",
      tags: ["HTML5 / CSS3 / JS", "E-COMMERCE KATALOG", "FILTERI I KALKULATOR M²", "RESPONZIVNI DIZAJN"]
    },
    kalanhoa: {
      title: "KALANHOA",
      category: "E-COMMERCE & PRESS-ON NOKTI",
      year: "2026",
      image: "assets/kalanhoa.jpg",
      url: "istaknuti-radovi/kalanhoa/index.html",
      desc: "Luksuzna web prodavnica za ručno rađene press-on nokte na srpskom jeziku. Uključuje istaknute kolekcije, filtere po nijansi i obliku nokta, brzi pregled sa izborom oblika, dužine i veličine, vodič za merenje noktiju u milimetrima, Pre i Posle transformaciju, utiske kupaca i interaktivnu korpu.",
      tags: ["HTML5 / CSS3 / JS", "BEAUTY E-COMMERCE", "VODIČ ZA VELIČINE", "RESPONZIVNI DIZAJN"]
    },
    alter: {
      title: "ALTER",
      category: "E-COMMERCE & STREETWEAR GARDEROBA",
      year: "2026",
      image: "assets/alter.jpg",
      url: "istaknuti-radovi/alter/index.html",
      desc: "Minimalistička online prodavnica savremene streetwear garderobe na srpskom jeziku. Sadrži interaktivnu galeriju proizvoda sa zumiranjem, izbor boja i veličina (S–XXL), vodič za mere u cm, prebacivanje valute (RSD / EUR), tabove za detalje i materijale, listu želja i korpu, prilagođenu za sve desktop, tablet, iOS i Android ekrane.",
      tags: ["HTML5 / CSS3 / JS", "FASHION E-COMMERCE", "RSD / EUR VALUTE", "RESPONZIVNI DIZAJN"]
    },
    woofwear: {
      title: "WOOF & WEAR",
      category: "PET STORE & E-COMMERCE",
      year: "2026",
      image: "assets/woof-and-wear.jpg",
      url: "istaknuti-radovi/woof-and-wear/index.html",
      desc: "Moderna pet store online prodavnica za opremu za pse i mačke na srpskom jeziku. Sadrži kupovinu po 7 kategorija (amovi, povoci, ogrlice, krevetići, posude, igračke, transporteri), pretragu i filtriranje uživo, brzi pregled proizvoda sa izborom veličine, vodič za veličine ljubimaca (kg/cm), interaktivnu korpu i potpunu responzivnost za desktop, laptop, tablet, iOS i Android.",
      tags: ["HTML5 / CSS3 / JS", "PET STORE E-COMMERCE", "FILTERI I KORPA", "RESPONZIVNI DIZAJN"]
    },
    velvetshop: {
      title: "VELVET SHOP",
      category: "CLEAN BEAUTY & E-COMMERCE",
      year: "2026",
      image: "assets/velvet-shop.jpg",
      url: "istaknuti-radovi/velvet-shop/index.html",
      desc: "Luksuzna online prodavnica čiste kozmetike i nege kože na srpskom jeziku. Sadrži interaktivni hero karusel, kupovinu po 6 kružnih kategorija (nega lica, šminka, nega kose, nega tela, SPF, poklon setovi), akcijski baner, pretragu uživo, brzi pregled proizvoda sa ključnim sastojcima, listu želja i korpu sa promo kodom GLOW15 (-15%), potpuno prilagođenu za sve uređaje.",
      tags: ["HTML5 / CSS3 / JS", "BEAUTY E-COMMERCE", "PROMO KOD & KORPA", "RESPONZIVNI DIZAJN"]
    }
  };

  const modalProjectImg = document.getElementById("modalProjectImg");
  const modalProjectTitle = document.getElementById("modalProjectTitle");
  const modalProjectCategory = document.getElementById("modalProjectCategory");
  const modalProjectYear = document.getElementById("modalProjectYear");
  const modalProjectDesc = document.getElementById("modalProjectDesc");
  const modalProjectTags = document.getElementById("modalProjectTags");
  const modalViewDesignBtn = document.getElementById("modalViewDesignBtn");

  function showProject(key) {
    const data = PROJECTS[key];
    if (!data || !projectModal) return;
    modalProjectImg.src = data.image;
    modalProjectImg.alt = `${data.title} pregled projekta`;
    modalProjectTitle.textContent = data.title;
    modalProjectCategory.textContent = data.category;
    modalProjectYear.textContent = data.year;
    modalProjectDesc.textContent = data.desc;
    modalProjectTags.innerHTML = data.tags
      .map((tag) => `<span class="modal-tag">${tag}</span>`)
      .join("");

    if (modalViewDesignBtn) {
      if (data.url) {
        modalViewDesignBtn.href = data.url;
        modalViewDesignBtn.dataset.hasUrl = "true";
      } else {
        modalViewDesignBtn.href = "#";
        modalViewDesignBtn.dataset.hasUrl = "false";
      }
    }

    openModal(projectModal);
  }

  document.querySelectorAll(".work-card").forEach((card) => {
    const key = card.getAttribute("data-project");
    card.addEventListener("click", () => showProject(key));
    card.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        showProject(key);
      }
    });
  });

  /* Trigger Buttons */
  document.getElementById("headerMailBtn")?.addEventListener("click", () => openModal(contactModal));
  document.getElementById("contactNowBtn")?.addEventListener("click", () => openModal(contactModal));
  document.getElementById("studioProfileBtn")?.addEventListener("click", () => openModal(profileModal));
  document.querySelectorAll("[data-pricing-plan]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const plan = btn.getAttribute("data-pricing-plan");
      const briefInput = document.getElementById("clientBrief");
      if (briefInput && plan) {
        const current = briefInput.value.trim();
        if (!current || current.startsWith("Zainteresovan/a sam za paket:")) {
          briefInput.value = `Zainteresovan/a sam za paket: ${plan}\n\n`;
        }
      }
      openModal(contactModal);
    });
  });
  modalViewDesignBtn?.addEventListener("click", (e) => {
    if (modalViewDesignBtn.dataset.hasUrl !== "true") {
      e.preventDefault();
      openModal(contactModal);
    }
  });
  document.getElementById("profileToContactBtn")?.addEventListener("click", () => openModal(contactModal));

  /* Download Studio Brief (.txt summary in Serbian) */
  document.getElementById("downloadBriefBtn")?.addEventListener("click", () => {
    const briefText = [
      "STUDIOMILIN — PROFESIONALNI WEB RAZVOJ",
      "======================================",
      "",
      "KLJUČNE USLUGE:",
      "1. Prilagođen web razvoj (HTML5, CSS3, JavaScript, React, Next.js)",
      "2. UI / UX dizajn i skalabilni dizajn sistemi",
      "3. Brze headless e-commerce prodavnice",
      "4. Optimizacija performansi i tehnički SEO (95+ Lighthouse)",
      "5. Fluidne animacije i potpuna Android i iOS kompatibilnost",
      "",
      "KONTAKT:",
      "Email: studiomilin.contact@gmail.com",
      "Status: Dostupni za nove projekte"
    ].join("\n");

    const blob = new Blob([briefText], { type: "text/plain;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "STUDIOMILIN-Profil.txt";
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
  });

  /* Copy Email & Contact Form Handling */
  const copyEmailBtn = document.getElementById("copyEmailBtn");
  const contactForm = document.getElementById("contactForm");
  const formStatus = document.getElementById("formStatus");

  copyEmailBtn?.addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText("studiomilin.contact@gmail.com");
      copyEmailBtn.textContent = "KOPIRANO: STUDIOMILIN.CONTACT@GMAIL.COM";
      setTimeout(() => {
        copyEmailBtn.textContent = "KOPIRAJ EMAIL";
      }, 2600);
    } catch {
      if (formStatus) {
        formStatus.textContent = "Email: studiomilin.contact@gmail.com";
      }
    }
  });

  const contactSubmitBtn = document.getElementById("contactSubmitBtn");

  contactForm?.addEventListener("submit", async (e) => {
    e.preventDefault();
    const nameInput = document.getElementById("clientName");
    const senderName = nameInput?.value.trim() || "poštovani";
    const endpoint = contactForm.getAttribute("action") || "https://formspree.io/f/xaejpwon";

    if (formStatus) {
      formStatus.classList.remove("is-error");
      formStatus.textContent = "Šaljemo vašu poruku...";
    }
    if (contactSubmitBtn) {
      contactSubmitBtn.disabled = true;
      contactSubmitBtn.textContent = "SLANJE...";
    }

    try {
      const response = await fetch(endpoint, {
        method: "POST",
        body: new FormData(contactForm),
        headers: { Accept: "application/json" }
      });

      if (response.ok) {
        if (formStatus) {
          formStatus.classList.remove("is-error");
          formStatus.textContent = `Hvala, ${senderName}! Vaša poruka je uspešno poslata — STUDIOMILIN će vam odgovoriti u roku od 24 sata.`;
        }
        contactForm.reset();
      } else {
        let errorMessage = "Došlo je do greške pri slanju. Pokušajte ponovo ili pišite direktno na studiomilin.contact@gmail.com.";
        try {
          const data = await response.json();
          if (data?.errors?.length) {
            errorMessage = data.errors.map((err) => err.message).join(", ");
          }
        } catch {
          // Keep default Serbian fallback error message
        }
        if (formStatus) {
          formStatus.classList.add("is-error");
          formStatus.textContent = errorMessage;
        }
      }
    } catch {
      if (formStatus) {
        formStatus.classList.add("is-error");
        formStatus.textContent = "Nije moguće povezati se sa serverom. Pokušajte ponovo ili pišite na studiomilin.contact@gmail.com.";
      }
    } finally {
      if (contactSubmitBtn) {
        contactSubmitBtn.disabled = false;
        contactSubmitBtn.textContent = "POŠALJI PORUKU";
      }
    }
  });
})();
