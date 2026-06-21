// document.addEventListener("DOMContentLoaded", () => {
//   gsap.registerPlugin(ScrollTrigger);

//   // ── SINGLE LENIS INSTANCE ────────────────────────────────────────
//   const lenis = new Lenis({
//     duration: 1.4,
//     easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
//     smooth: true,
//     smoothTouch: false,
//     touchMultiplier: 2,
//   });
//   lenis.on("scroll", ScrollTrigger.update);
//   gsap.ticker.add((time) => lenis.raf(time * 1000));
//   gsap.ticker.lagSmoothing(0);

//   // ================================================================
//   // FLAME TEXT ANIMATION — SECTION 1 (IGNITIA intro + scatter)
//   //                        SECTION 2 (phrase slide-in)
//   // ================================================================

//   // ── Particle helpers ────────────────────────────────────────────
//   const ftaRandom  = (min, max) =>
//     max === undefined ? Math.random() * min : Math.random() * (max - min) + min;
//   const ftaRandomf = () => Math.random() * 2 - 1;

//   const ftaRgbToHsb = (r, g, b) => {
//     const mx = Math.max(r, g, b), mn = Math.min(r, g, b);
//     if (mx === mn) return [0, 0, mx];
//     let h;
//     if      (r === mx) h = (g - b) / (mx - mn);
//     else if (g === mx) h = 2 + (b - r) / (mx - mn);
//     else               h = 4 + (r - g) / (mx - mn);
//     h = (h * 60 + 360) % 360;
//     return [h * 255 / 360, (mx - mn) / mx * 255, mx];
//   };

//   const ftaHsbToRgb = (h, s, b) => {
//     s /= 255; b /= 255;
//     const k = (n) => (n + h / 43) % 6;
//     const f = (n) => b - b * s * Math.max(Math.min(k(n), 4 - k(n), 1), 0);
//     return [Math.round(255 * f(5)), Math.round(255 * f(3)), Math.round(255 * f(1))];
//   };

//   class FtaParticle {
//     constructor(x, y, r, rgba) {
//       this.x = x; this.y = y;
//       const a = ftaRandomf() * Math.PI, s = ftaRandom(0.5, 2);
//       this.vx = Math.cos(a) * s;
//       this.vy = Math.sin(a) * s - ftaRandom(1, 2);
//       this.r = r; this.rgba = rgba; this.dead = false;
//     }
//     update() {
//       this.vy -= 0.08; this.vy *= 1.02;
//       this.x += this.vx; this.y += this.vy;
//       this.r *= 0.97;
//       if (this.r < 0.5) this.dead = true;
//     }
//     draw(ctx) {
//       ctx.beginPath();
//       ctx.fillStyle = `rgba(${this.rgba.join(",")})`;
//       ctx.arc(this.x, this.y, this.r, 0, Math.PI * 2);
//       ctx.fill();
//     }
//   }

//   class FtaParticles {
//     constructor(rgb) { this.arr = []; this.rgb = rgb; }
//     add(x, y) {
//       const r   = ftaRandom(6, 20);
//       const hsb = ftaRgbToHsb(...this.rgb);
//       hsb[0]    = (hsb[0] + ftaRandom(-5, 5)) % 255;
//       const rgb = ftaHsbToRgb(...hsb);
//       this.arr.push(new FtaParticle(x, y, r, [...rgb, 1]));
//     }
//     update() {
//       for (let i = this.arr.length - 1; i >= 0; i--) {
//         this.arr[i].update();
//         if (this.arr[i].dead) this.arr.splice(i, 1);
//       }
//     }
//     draw(ctx) { this.arr.forEach((p) => p.draw(ctx)); }
//   }

//   class FtaFlameCanvas {
//     constructor() {
//       this.canvas    = document.getElementById("flame-text-animation-canvas");
//       this.ctx       = this.canvas.getContext("2d");
//       this.emitter   = document.getElementById("flame-text-animation-emitter");
//       this.particles = new FtaParticles([0, 220, 255]);
//       this.isActive  = false;
//       // Only init if the section actually exists in the DOM
//       if (!this.canvas || !this.emitter) return;
//       this.resize();
//       this.loop();
//     }
//     resize() {
//       this.canvas.width  = window.innerWidth;
//       this.canvas.height = window.innerHeight;
//     }
//     getEmitterPos() {
//       const r = this.emitter.getBoundingClientRect();
//       return { x: r.left + r.width / 2, y: r.top + r.height / 2 };
//     }
//     loop() {
//       requestAnimationFrame(() => this.loop());
//       this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);
//       if (this.isActive) {
//         const pos = this.getEmitterPos();
//         for (let i = 0; i < 3; i++) this.particles.add(pos.x, pos.y);
//       }
//       this.particles.update();
//       this.ctx.globalCompositeOperation = "screen";
//       this.particles.draw(this.ctx);
//       this.ctx.globalCompositeOperation = "source-over";
//     }
//     start() { this.isActive = true; }
//     stop()  { this.isActive = false; }
//   }

//   // ── Init flame animation (guard: only if section exists) ────────
//   const ftaSection = document.querySelector(".flame-text-animation-section");

//   if (ftaSection) {
//     const restLetters  = document.querySelectorAll(".flame-text-animation-rest span");
//     const iText        = document.querySelector(".flame-text-animation-i");
//     const rest         = document.querySelector(".flame-text-animation-rest");
//     const flameEmitter = document.getElementById("flame-text-animation-emitter");
//     const flameCanvas  = document.getElementById("flame-text-animation-canvas");
//     const flame        = new FtaFlameCanvas();

//     window.addEventListener("resize", () => flame.canvas && flame.resize());

//     const isMob = window.innerWidth <= 768;
//     const scatter = [
//       { x: "0%",                                    y: isMob ? "-150%" : "-300%" },
//       { x: isMob ? "-120%" : "-280%",               y: isMob ? "-100%" : "-200%" },
//       { x: isMob ?  "-80%" : "-180%",               y: isMob ? "-140%" : "-280%" },
//       { x: isMob ?  "-40%" :  "-80%",               y: isMob ? "-160%" : "-320%" },
//       { x: isMob ?   "40%" :   "80%",               y: isMob ? "-160%" : "-320%" },
//       { x: isMob ?   "80%" :  "180%",               y: isMob ? "-140%" : "-280%" },
//       { x: isMob ?  "120%" :  "280%",               y: isMob ? "-100%" : "-200%" },
//     ];

//     const tl = gsap.timeline({
//       scrollTrigger: {
//         trigger: ".flame-text-animation-section",
//         start: "top top",
//         end: "+=" + window.innerHeight * 4,
//         scrub: 1.2,
//         pin: true,
//         onUpdate: (self) => {
//           const iRect    = iText.getBoundingClientRect();
//           const fontSize = parseFloat(window.getComputedStyle(iText).fontSize);
//           flameEmitter.style.top  = (iRect.top - fontSize * 0.3) + "px";
//           flameEmitter.style.left = (iRect.left + iRect.width / 2) + "px";

//           if (self.progress > 0.15 && self.progress < 0.75) {
//             flame.start();
//           } else {
//             flame.stop();
//           }
//         },
//       },
//     });

//     // Intro
//     tl.to(iText, { opacity: 1, duration: 0.3, ease: "power2.out" });
//     tl.to(iText, { scale: 3, duration: 1.2, ease: "power3.out" });
//     tl.to([flameCanvas, flameEmitter], { opacity: 1, duration: 0.3, ease: "power2.out" }, "-=0.5");
//     tl.to(flameCanvas, { opacity: 0.9, duration: 0.1, repeat: 5, yoyo: true, ease: "sine.inOut" }, "-=0.3");
//     tl.to(iText, { scale: 1, duration: 1, ease: "power3.inOut" });
//     tl.to(iText, { position: "relative", left: 0, transform: "translateX(0)", duration: 0.01 }, "<0.5");
//     tl.to(rest, { visibility: "visible", opacity: 1, duration: 0.1 });
//     tl.to(restLetters, { opacity: 1, y: 0, stagger: 0.1, duration: 0.4, ease: "power2.out" }, "-=0.3");

//     // Hold
//     tl.to({}, { duration: 0.15 });

//     // Scatter exit — i-text
//     tl.to(iText, {
//       y: "-300%", scale: 3, opacity: 0, filter: "blur(12px)",
//       duration: 0.5, ease: "power2.in",
//     }, ">");

//     // Scatter exit — each rest letter
//     restLetters.forEach((letter, i) => {
//       const v = scatter[i + 1];
//       tl.to(letter, {
//         x: v.x, y: v.y, scale: 3, opacity: 0, filter: "blur(12px)",
//         duration: 0.5, ease: "power2.in",
//       }, "<" + (i * 0.04));
//     });

//     tl.to([flameCanvas, flameEmitter], { opacity: 0, duration: 0.25 }, "<");

//     // ── Section 2: phrase slide-in ───────────────────────────────
//     const isMobile = window.innerWidth <= 768;

//     document.querySelectorAll(".flame-text-animation-word-line").forEach((line) => {
//       const solid  = line.querySelector(
//         ".flame-text-animation-slide-right, .flame-text-animation-slide-left"
//       );
//       const isLeft = solid.classList.contains("flame-text-animation-slide-left");
//       const dir    = isLeft ? 1 : -1;

//       gsap.fromTo(
//         solid,
//         {
//           x:      `${dir * -110}vw`,
//           y:      isMobile ? 20 : 40,
//           skewX:  isMobile ? dir * -3 : dir * -8,
//           opacity: 0,
//           scale:  isMobile ? 0.96 : 0.92,
//           filter: isMobile ? "blur(3px)" : "blur(6px)",
//         },
//         {
//           x: 0, y: 0, skewX: 0, opacity: 1, scale: 1, filter: "blur(0px)",
//           ease: "expo.out",
//           scrollTrigger: {
//             trigger: line,
//             start: "top 95%",
//             end:   "top 20%",
//             scrub: isMobile ? 1.2 : 2,
//           },
//         }
//       );
//     });
//   }

//   // ================================================================
//   // FOUNDERS SECTION
//   // ================================================================
//   const cardContainer = document.querySelector(".founder-3-ig-card-container");
//   const stickyHeader  = document.querySelector(".founder-3-ig-sticky-header .founder-3-ig-h1");
//   const cards         = document.querySelectorAll(".founder-3-ig-card");

//   let isGapAnimationCompleted  = false;
//   let isFlipAnimationCompleted = false;

//   const gapTl = gsap.timeline({ paused: true });
//   gapTl
//     .to(cardContainer, { gap: 30, duration: 1, ease: "power3.out" }, 0)
//     .to("#founder-3-ig-card-1", { x: -30, duration: 1, ease: "power3.out" }, 0)
//     .to("#founder-3-ig-card-3", { x: 30,  duration: 1, ease: "power3.out" }, 0)
//     .to(cards, { borderRadius: "20px", duration: 1, ease: "power3.out" }, 0);

//   const flipTl = gsap.timeline({ paused: true });
//   flipTl
//     .to(".founder-3-ig-card", {
//       rotationY: 180,
//       duration: 1,
//       ease: "power3.inOut",
//       stagger: 0.1,
//       transformOrigin: "center center",
//     }, 0)
//     .to(["#founder-3-ig-card-1", "#founder-3-ig-card-3"], {
//       y: 30,
//       rotationZ: (i) => (i === 0 ? -15 : 15),
//       duration: 1,
//       ease: "power3.inOut",
//     }, 0);

//   function resetFounders() {
//     const isMobile = window.innerWidth < 1000;

//     document.querySelectorAll(
//       ".founder-3-ig-card, .founder-3-ig-card-container, .founder-3-ig-sticky-header .founder-3-ig-h1"
//     ).forEach((el) => {
//       if (el && el.style) el.style.cssText = "";
//     });

//     if (isMobile) {
//       document.querySelectorAll(".founder-3-ig-card").forEach((el) => {
//         el.style.width     = "";
//         el.style.height    = "";
//         el.style.transform = "";
//       });
//       const container = document.querySelector(".founder-3-ig-card-container");
//       if (container) container.style.width = "";
//     }

//     gapTl.pause(0);
//     flipTl.pause(0);
//     isGapAnimationCompleted  = false;
//     isFlipAnimationCompleted = false;
//   }

//   function updateHeader(progress) {
//     if (progress >= 0.1 && progress <= 0.35) {
//       const hp = gsap.utils.mapRange(0.1, 0.35, 0, 1, progress);
//       gsap.set(stickyHeader, {
//         y:       gsap.utils.mapRange(0, 1, 40, 0, hp),
//         opacity: gsap.utils.mapRange(0, 1, 0, 1, hp),
//       });
//     } else if (progress < 0.1) {
//       gsap.set(stickyHeader, { y: 40, opacity: 0 });
//     } else {
//       gsap.set(stickyHeader, { y: 0, opacity: 1 });
//     }
//   }

//   function updateCardWidth(progress) {
//     const w = progress <= 0.35
//       ? gsap.utils.mapRange(0, 0.35, 75, 60, progress)
//       : 60;
//     gsap.set(cardContainer, { width: `${w}%` });
//   }

//   function handleGapAnimation(progress) {
//     if (progress >= 0.45 && !isGapAnimationCompleted) {
//       gapTl.play();
//       isGapAnimationCompleted = true;
//     } else if (progress < 0.45 && isGapAnimationCompleted) {
//       gapTl.reverse();
//       isGapAnimationCompleted = false;
//     }
//   }

//   function handleFlipAnimation(progress) {
//     if (progress >= 0.7 && !isFlipAnimationCompleted) {
//       flipTl.play();
//       isFlipAnimationCompleted = true;
//     } else if (progress < 0.7 && isFlipAnimationCompleted) {
//       flipTl.reverse();
//       isFlipAnimationCompleted = false;
//     }
//   }

//   function initFounders() {
//     ScrollTrigger.getById("founder-sticky")?.kill();
//     resetFounders();

//     const mm = gsap.matchMedia();

//     mm.add("(max-width: 999px)", () => {
//       resetFounders();

//       const tapHint     = document.getElementById("founder-3-ig-tap-hint");
//       const mobileCards = document.querySelectorAll(".founder-3-ig-card");

//       function onCardTap(e) {
//         const card      = e.currentTarget;
//         const isFlipped = card.classList.contains("founder-3-ig-flipped");
//         mobileCards.forEach((c) => c.classList.remove("founder-3-ig-flipped"));
//         if (!isFlipped) card.classList.add("founder-3-ig-flipped");
//         if (tapHint) tapHint.style.opacity = "0";
//       }

//       mobileCards.forEach((card) => card.addEventListener("click", onCardTap));

//       return () => {
//         mobileCards.forEach((card) => {
//           card.removeEventListener("click", onCardTap);
//           card.classList.remove("founder-3-ig-flipped");
//         });
//         if (tapHint) tapHint.style.opacity = "";
//       };
//     });

//     mm.add("(min-width: 1000px)", () => {
//       ScrollTrigger.create({
//         id: "founder-sticky",
//         trigger: ".founder-3-ig-sticky",
//         start: "top top",
//         end: `+=${window.innerHeight * 4}px`,
//         scrub: 1,
//         pin: true,
//         pinSpacing: true,
//         onUpdate(self) {
//           const p = self.progress;
//           updateHeader(p);
//           updateCardWidth(p);
//           handleGapAnimation(p);
//           handleFlipAnimation(p);
//         },
//       });

//       return () => ScrollTrigger.getById("founder-sticky")?.kill();
//     });
//   }

//   initFounders();

//   // ================================================================
//   // CONTACT / SPOTLIGHT SECTION
//   // ================================================================
//   const features   = document.querySelectorAll(".contact-section-feature");
//   const featureBgs = document.querySelectorAll(".contact-section-feature-bg");

//   const featureStartPositions = [
//     { top: 25,   left: 15   },
//     { top: 12.5, left: 50   },
//     { top: 22.5, left: 75   },
//     { top: 30,   left: 82.5 },
//     { top: 60,   left: 20   },
//     { top: 80,   left: 20   },
//     { top: 75,   left: 75   },
//   ];

//   features.forEach((feature, i) => {
//     gsap.set(feature, {
//       top:  `${featureStartPositions[i].top}%`,
//       left: `${featureStartPositions[i].left}%`,
//     });
//   });

//   const featureStartDimensions = [];
//   featureBgs.forEach((bg) => {
//     const r = bg.getBoundingClientRect();
//     featureStartDimensions.push({ width: r.width, height: r.height });
//   });

//   const remPx = parseFloat(getComputedStyle(document.documentElement).fontSize);
//   const dotPx = 3 * remPx;

//   const getSearchBarFinalWidth = () => (window.innerWidth < 1000 ? 20 : 25);
//   let searchBarFinalWidth = getSearchBarFinalWidth();

//   ScrollTrigger.create({
//     id: "spotlight-trigger",
//     trigger: ".spotlight",
//     start: "top top",
//     end: `+=${window.innerHeight * 3}px`,
//     pin: true,
//     pinSpacing: true,
//     scrub: 1,
//     onUpdate: (self) => {
//       const p = self.progress;

//       gsap.set(".contact-section-spotlight-content", {
//         y: p < 0.3333 ? `${-100 * (p / 0.3333)}%` : "-100%",
//       });

//       if (p < 0.5) {
//         const fp = p / 0.5;

//         features.forEach((feat, i) => {
//           const o = featureStartPositions[i];
//           gsap.set(feat, {
//             top:  `${o.top  + (50 - o.top)  * fp}%`,
//             left: `${o.left + (50 - o.left) * fp}%`,
//           });
//         });

//         featureBgs.forEach((bg, i) => {
//           const d = featureStartDimensions[i];
//           gsap.set(bg, {
//             width:        `${d.width  + (dotPx - d.width)  * fp}px`,
//             height:       `${d.height + (dotPx - d.height) * fp}px`,
//             borderRadius: `${0.5 + (25 - 0.5) * fp}rem`,
//             borderWidth:  `${0.125 + (0.35 - 0.125) * fp}rem`,
//           });
//         });

//         gsap.set(".contact-section-feature-content", {
//           opacity: p <= 0.1 ? 1 - p / 0.1 : 0,
//         });
//       }

//       gsap.set(".features", { opacity: p >= 0.5 ? 0 : 1 });

//       const getLayout = () => {
//         const spotlight      = document.querySelector(".spotlight");
//         const hc             = document.querySelector(".contact-section-header-content");
//         const sH             = spotlight.offsetHeight;
//         const hcH            = hc.offsetHeight;
//         const gap            = 2.5 * remPx;
//         const barHalfH       = 2.5 * remPx;
//         const verticalOffset = sH * 0.05;
//         const barFinalTopPx  = sH / 2 + barHalfH + gap + hcH / 2 + verticalOffset;
//         const barFinalTopPct = (barFinalTopPx / sH) * 100;
//         const textFinalTopPct =
//           ((sH / 2 - barHalfH - gap - hcH + verticalOffset) / sH) * 100;
//         return { sH, barFinalTopPct, textFinalTopPct };
//       };

//       gsap.set(".contact-section-search-bar", { opacity: p >= 0.5 ? 1 : 0 });

//       if (p >= 0.5 && p < 0.75) {
//         const sp     = (p - 0.5) / 0.25;
//         const layout = getLayout();
//         const topNow = 50 + (layout.barFinalTopPct - 50) * sp;

//         gsap.set(".contact-section-search-bar", {
//           width:     `${3 + (searchBarFinalWidth - 3) * sp}rem`,
//           height:    `${3 + (5 - 3) * sp}rem`,
//           top:       `${topNow}%`,
//           transform: "translate(-50%, -50%)",
//         });
//         gsap.set(".contact-section-search-bar .contact-section-paragraph", { opacity: 0 });
//         gsap.set(".contact-section-header-content", {
//           top:       `${getLayout().textFinalTopPct}%`,
//           transform: "translateX(-50%)",
//           opacity:   0,
//         });
//       } else if (p >= 0.75) {
//         const fp2    = (p - 0.75) / 0.25;
//         const layout = getLayout();

//         gsap.set(".contact-section-search-bar", {
//           width:     `${searchBarFinalWidth}rem`,
//           height:    "5rem",
//           top:       `${layout.barFinalTopPct}%`,
//           transform: "translate(-50%, -50%)",
//         });
//         gsap.set(".contact-section-search-bar .contact-section-paragraph", { opacity: fp2 });
//         gsap.set(".contact-section-header-content", {
//           top:       `${layout.textFinalTopPct}%`,
//           transform: "translateX(-50%)",
//           opacity:   fp2,
//         });
//       } else {
//         gsap.set(".contact-section-search-bar .contact-section-paragraph", { opacity: 0 });
//         gsap.set(".contact-section-header-content", {
//           top:       `${getLayout().textFinalTopPct}%`,
//           transform: "translateX(-50%)",
//           opacity:   0,
//         });
//       }
//     },
//   });

//   // ── SHARED RESIZE HANDLER ────────────────────────────────────────
//   let resizeTimer;
//   window.addEventListener("resize", () => {
//     clearTimeout(resizeTimer);
//     resizeTimer = setTimeout(() => {
//       searchBarFinalWidth = getSearchBarFinalWidth();
//       initFounders();
//       ScrollTrigger.refresh();
//     }, 220);
//   });
// });