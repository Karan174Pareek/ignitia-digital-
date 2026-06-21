
//           document.addEventListener("DOMContentLoaded", () => {
//     gsap.registerPlugin(ScrollTrigger);

//     const lenis = new Lenis();
//     lenis.on("scroll", ScrollTrigger.update);
//     gsap.ticker.add((time) => { lenis.raf(time * 1000); });
//     gsap.ticker.lagSmoothing(0);

//     // ── Text Reveal (updated class names) ──
//     gsap.to('.about-contact-text-block p', {
//         backgroundPositionX: '0%',
//         stagger: 0.6,
//         ease: 'none',
//         scrollTrigger: {
//             trigger: '.about-contact-text-block',
//             start: 'top 60%',
//             end: 'bottom 40%',
//             scrub: 1,
//         }
//     });

//     // ── Carousel (updated class names) ──
//     const stickySection = document.querySelector(".about-contact-steps");
//     const stickyHeight = window.innerHeight * 7;
//     const cards = document.querySelectorAll(".about-contact-card");
//     const countContainer = document.querySelector(".about-contact-count-container");
//     const totalCards = cards.length;

//     ScrollTrigger.create({
//         trigger: stickySection,
//         start: "top top",
//         end: `+=${stickyHeight}px`,
//         pin: true,
//         pinSpacing: true,
//         onUpdate: (self) => { positionCards(self.progress); },
//     });

//     const getRadius = () => window.innerWidth < 900
//         ? window.innerWidth * 7.5
//         : window.innerWidth * 2.5;

//     const arcAngle = Math.PI * 0.4;
//     const startAngle = Math.PI / 2 - arcAngle / 2;

//     function positionCards(progress = 0) {
//         const radius = getRadius();
//         const totalTravel = 1 + totalCards / 7.5;
//         const adjustedProgress = (progress * totalTravel - 1) * 0.75;

//         cards.forEach((card, i) => {
//             const normalizedIndex = (totalCards - 1 - i) / totalCards;
//             const cardProgress = normalizedIndex + adjustedProgress;
//             const angle = startAngle + arcAngle * cardProgress;
//             const x = Math.cos(angle) * radius;
//             const y = Math.sin(angle) * radius;
//             gsap.set(card, { x, y: -y + radius, transformOrigin: "center center" });
//         });
//     }
//     positionCards(0);

//     const observer = new IntersectionObserver((entries) => {
//         entries.forEach((entry) => {
//             if (entry.isIntersecting) {
//                 const cardIndex = Array.from(cards).indexOf(entry.target);
//                 const targetY = 150 - cardIndex * 150;
//                 gsap.to(countContainer, { y: targetY, duration: 0.3, ease: "power1.out", overwrite: true });
//             }
//         });
//     }, { root: null, rootMargin: "0% 0%", threshold: 0.5 });

//     cards.forEach((card) => observer.observe(card));
//     window.addEventListener("resize", () => positionCards(0));
// });
      