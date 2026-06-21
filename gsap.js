// document.addEventListener("DOMContentLoaded", () => {
//             const isMobile = window.innerWidth <= 640;

//             if (isMobile) {
//                 const allCards = document.querySelectorAll('.igitia-service-3-card-cards-container .igitia-service-3-card-card');
//                 allCards.forEach(card => {
//                     card.style.opacity = '1';
//                     card.style.transform = 'none';
//                     card.style.position = 'relative';

//                     const frontFace = card.querySelector('.igitia-service-3-card-flip-card-front');
//                     if (frontFace) {
//                         frontFace.addEventListener('click', () => {
//                             card.classList.toggle('mobile-flipped');
//                         });
//                     }
//                     const backFace = card.querySelector('.igitia-service-3-card-flip-card-back');
//                     if (backFace) {
//                         backFace.addEventListener('click', () => {
//                             card.classList.remove('mobile-flipped');
//                         });
//                     }
//                 });

//                 gsap.registerPlugin(ScrollTrigger);
//                 const lenis = new Lenis();
//                 lenis.on("scroll", ScrollTrigger.update);
//                 gsap.ticker.add((time) => { lenis.raf(time * 1000); });
//                 gsap.ticker.lagSmoothing(0);

//                 const smoothStep = (p) => p * p * (3 - 2 * p);

//                 ScrollTrigger.create({
//                     trigger: ".igitia-service-3-card-hero",
//                     start: "top top",
//                     end: "75% top",
//                     scrub: 1,
//                     onUpdate: (self) => {
//                         const progress = self.progress;
//                         gsap.set(".igitia-service-3-card-hero-cards", {
//                             opacity: gsap.utils.interpolate(1, 0.5, smoothStep(progress)),
//                         });
//                         ["#igitia-service-3-card-hero-card-1", "#igitia-service-3-card-hero-card-2", "#igitia-service-3-card-hero-card-3"].forEach((cardID, index) => {
//                             const delay = index * 0.9;
//                             const cardProgress = gsap.utils.clamp(0, 1, (progress - delay * 0.1) / (1 - delay * 0.1));
//                             const y = gsap.utils.interpolate("0%", "250%", smoothStep(cardProgress));
//                             const scale = gsap.utils.interpolate(1, 0.75, smoothStep(cardProgress));
//                             let x = "0%", rotation = 0;
//                             if (index === 0) { x = gsap.utils.interpolate("0%", "90%", smoothStep(cardProgress)); rotation = gsap.utils.interpolate(0, -15, smoothStep(cardProgress)); }
//                             else if (index === 2) { x = gsap.utils.interpolate("0%", "-90%", smoothStep(cardProgress)); rotation = gsap.utils.interpolate(0, 15, smoothStep(cardProgress)); }
//                             gsap.set(cardID, { y, x, rotation, scale });
//                         });
//                     }
//                 });
//                 return;
//             }

//             // ── DESKTOP ──
//             gsap.registerPlugin(ScrollTrigger);
//             const lenis = new Lenis();
//             lenis.on("scroll", ScrollTrigger.update);
//             gsap.ticker.add((time) => { lenis.raf(time * 1000); });
//             gsap.ticker.lagSmoothing(0);

//             const smoothStep = (p) => p * p * (3 - 2 * p);
//             const scrollDuration = window.innerHeight * 4;

//             // Hero card scatter animation (unchanged)
//             ScrollTrigger.create({
//                 trigger: ".igitia-service-3-card-hero",
//                 start: "top top",
//                 end: "75% top",
//                 scrub: 1,
//                 onUpdate: (self) => {
//                     const progress = self.progress;
//                     gsap.set(".igitia-service-3-card-hero-cards", {
//                         opacity: gsap.utils.interpolate(1, 0.5, smoothStep(progress)),
//                     });
//                     ["#igitia-service-3-card-hero-card-1", "#igitia-service-3-card-hero-card-2", "#igitia-service-3-card-hero-card-3"].forEach((cardID, index) => {
//                         const delay = index * 0.9;
//                         const cardProgress = gsap.utils.clamp(0, 1, (progress - delay * 0.1) / (1 - delay * 0.1));
//                         const y = gsap.utils.interpolate("0%", "250%", smoothStep(cardProgress));
//                         const scale = gsap.utils.interpolate(1, 0.75, smoothStep(cardProgress));
//                         let x = "0%", rotation = 0;
//                         if (index === 0) { x = gsap.utils.interpolate("0%", "90%", smoothStep(cardProgress)); rotation = gsap.utils.interpolate(0, -15, smoothStep(cardProgress)); }
//                         else if (index === 2) { x = gsap.utils.interpolate("0%", "-90%", smoothStep(cardProgress)); rotation = gsap.utils.interpolate(0, 15, smoothStep(cardProgress)); }
//                         gsap.set(cardID, { y, x, rotation, scale });
//                     });
//                 }
//             });

//             /*
//              * Pin the entire scroll container for scrollDuration.
//              * Services is pinned visually via sticky on cards + z-index layering.
//              * One trigger drives both the services header text AND the card animations.
//              */
//             ScrollTrigger.create({
//                 trigger: ".igitia-service-3-card-scroll-container",
//                 start: "top top",
//                 end: `+=${scrollDuration}px`,
//                 pin: ".igitia-service-3-card-scroll-container",
//                 pinSpacing: true,
//             });

//             // Card entrance + flip animation — triggered from container top
//             ScrollTrigger.create({
//                 trigger: ".igitia-service-3-card-scroll-container",
//                 start: "top top",
//                 end: `+=${scrollDuration}`,
//                 scrub: 1,
//                 onUpdate: (self) => {
//                     const progress = self.progress;

//                     const headerProgress = gsap.utils.clamp(0, 1, progress / 0.9);
//                     gsap.set(".igitia-service-3-card-services-header", {
//                         y: gsap.utils.interpolate("400%", "-1000%", smoothStep(headerProgress)),
//                     });

//                     ["#igitia-service-3-card-card-1", "#igitia-service-3-card-card-2", "#igitia-service-3-card-card-3"].forEach((cardId, index) => {
//                         const delay = index * 0.5;
//                         const cardProgress = gsap.utils.clamp(0, 1, (progress - delay * 0.1) / (0.9 - delay * 0.1));
//                         const innerCard = document.querySelector(`${cardId} .igitia-service-3-card-flip-card-inner`);

//                         let y;
//                         if (cardProgress < 0.4) { y = gsap.utils.interpolate("-100%", "50%", smoothStep(cardProgress / 0.4)); }
//                         else if (cardProgress < 0.6) { y = gsap.utils.interpolate("50%", "0%", smoothStep((cardProgress - 0.4) / 0.2)); }
//                         else { y = "0%"; }

//                         let scale;
//                         if (cardProgress < 0.4) { scale = gsap.utils.interpolate(0.25, 0.75, smoothStep(cardProgress / 0.4)); }
//                         else if (cardProgress < 0.6) { scale = gsap.utils.interpolate(0.75, 1, smoothStep((cardProgress - 0.4) / 0.2)); }
//                         else { scale = 1; }

//                         let opacity = cardProgress < 0.2 ? smoothStep(cardProgress / 0.2) : 1;

//                         let x, rotate, rotationY;
//                         if (cardProgress < 0.6) {
//                             x = index === 0 ? "100%" : index === 1 ? "0%" : "-100%";
//                             rotate = index === 0 ? -5 : index === 1 ? 0 : 5;
//                             rotationY = 0;
//                         } else if (cardProgress < 1) {
//                             const n = (cardProgress - 0.6) / 0.4;
//                             x = gsap.utils.interpolate(index === 0 ? "100%" : index === 1 ? "0%" : "-100%", "0%", smoothStep(n));
//                             rotate = gsap.utils.interpolate(index === 0 ? -5 : index === 1 ? 0 : 5, 0, smoothStep(n));
//                             rotationY = smoothStep(n) * 180;
//                         } else {
//                             x = "0%"; rotate = 0; rotationY = 180;
//                         }

//                         gsap.set(cardId, { opacity, y, x, rotate, scale });
//                         gsap.set(innerCard, { rotationY });
//                     });
//                 }
//             });

//             window.addEventListener('resize', () => {
//                 if ((window.innerWidth <= 640 && !isMobile) || (window.innerWidth > 640 && isMobile)) {
//                     location.reload();
//                 }
//             });
//         });