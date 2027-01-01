/**
 * Sunwaves Pharma Motion Stack — Lenis Smooth Scroll + GSAP ScrollTrigger
 * Gracefully degrades if CDN scripts are unavailable offline.
 */
(function () {
  "use strict";

  // Update dynamic footer year if present
  var yearEl = document.getElementById("current-year");
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  if (typeof gsap === "undefined" || typeof ScrollTrigger === "undefined") return;
  gsap.registerPlugin(ScrollTrigger);

  // 1. Lenis Smooth Scroll (exact Sunwaves Pharma easing curve)
  var lenis = null;
  if (typeof Lenis !== "undefined") {
    lenis = new Lenis({
      lerp: 0.14,
      wheelMultiplier: 1.55,
      touchMultiplier: 1.8,
      smoothWheel: true
    });
    window.lenis = lenis;
    function raf(time) {
      lenis.raf(time);
      ScrollTrigger.update();
      requestAnimationFrame(raf);
    }
    requestAnimationFrame(raf);
  }

  // Smooth anchor scrolling with sticky navbar offset
  document.querySelectorAll('a[href^="#"]').forEach(function (anchor) {
    anchor.addEventListener("click", function (e) {
      var id = this.getAttribute("href");
      if (!id || id === "#") return;
      var target = document.querySelector(id);
      if (!target) return;
      e.preventDefault();
      var nav = document.querySelector(".navbar");
      var offset = nav ? nav.offsetHeight : 0;
      if (lenis) {
        lenis.scrollTo(target, {
          offset: -offset,
          duration: 1.2,
          easing: function (t) { return Math.min(1, 1.001 - Math.pow(2, -10 * t)); }
        });
      } else {
        window.scrollTo({
          top: target.getBoundingClientRect().top + window.pageYOffset - offset,
          behavior: "smooth"
        });
      }
    });
  });

  // 2. Hero Entrance Stagger
  gsap.from(".hero-eyebrow, .hero h1, .hero-lead, .hero-ctas, .hero-verify-card", {
    y: 30,
    opacity: 0,
    duration: 0.85,
    stagger: 0.1,
    ease: "power3.out",
    clearProps: "transform"
  });

  // 3. Section Headers & Cards Scroll Reveal
  gsap.utils.toArray(".section-header").forEach(function (hdr) {
    gsap.from(hdr, {
      y: 26,
      opacity: 0,
      duration: 0.7,
      ease: "power3.out",
      clearProps: "transform",
      scrollTrigger: { trigger: hdr, start: "top 86%", once: true }
    });
  });

  gsap.utils.toArray(".card, .quality-card, .kpi-card, .doc-card, .roster-card").forEach(function (el) {
    gsap.from(el, {
      y: 28,
      opacity: 0,
      duration: 0.65,
      ease: "power2.out",
      clearProps: "transform",
      scrollTrigger: { trigger: el, start: "top 88%", once: true }
    });
  });

  // 4. Table Subtle Lift (keep QR standee immediately visible for instant load)
  gsap.utils.toArray(".table-wrap").forEach(function (el) {
    gsap.from(el, {
      y: 24,
      opacity: 0,
      duration: 0.7,
      ease: "power3.out",
      clearProps: "transform",
      scrollTrigger: { trigger: el, start: "top 90%", once: true }
    });
  });

  // Sticky Stacking Cards Depth Scale-Down (exact Sunwaves effect)
  if (document.querySelector(".sc-card")) {
    var mm = gsap.matchMedia();
    mm.add("(min-width: 901px)", function () {
      var scCards = gsap.utils.toArray(".sc-card");
      scCards.forEach(function (card, i) {
        if (i === scCards.length - 1) return;
        var content = card.querySelector(".sc-card__content");
        if (!content) return;
        gsap.to(content, {
          scale: 0.90 + i * 0.025,
          ease: "none",
          scrollTrigger: {
            trigger: scCards[i + 1],
            start: "top 85%",
            end: "top 18%",
            scrub: 0.3
          }
        });
      });
    });
  }
})();
