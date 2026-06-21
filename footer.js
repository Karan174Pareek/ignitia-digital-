// ── MODULE GUARD ─────────────────────────────────────────────────
// Prevents the 5 duplicate footer ScrollTriggers seen in the diagnostic.
// Root cause: footer.js was being executed 5 times (likely imported
// via multiple script tags or a bundler running it per-component).
if (window.__ignitiaFooterLoaded) {
  console.warn('[footer.js] Duplicate execution blocked');
} else {
  window.__ignitiaFooterLoaded = true;
  __initFooter();
}

function __initFooter() {

  gsap.registerPlugin(ScrollTrigger);

  // ── Footer element animations — batched into one shared trigger ───
  // Previously: 5 separate gsap.to() calls each creating their own
  // ScrollTrigger on ".footer". Now: one shared trigger object.
  const st = { trigger: '.footer', start: 'top 82%', once: true };

  gsap.to('.cta-headline.fi',    { y:0, opacity:1, duration:1.1, ease:'power3.out', scrollTrigger: st });
  gsap.to('.cta-right.fi',       { y:0, opacity:1, duration:1.1, ease:'power3.out', delay:0.1, scrollTrigger: st });
  gsap.to('.zone-links .col.fi', { y:0, opacity:1, duration:0.9, ease:'power3.out', stagger:0.08, delay:0.2, scrollTrigger: st });
  gsap.to('.bg-text.fi',         { y:0, opacity:1, duration:2,   ease:'power4.out', delay:0.15, scrollTrigger: st });
  gsap.to('.zone-bottom.fi',     { y:0, opacity:1, duration:0.8, ease:'power3.out', delay:0.4,  scrollTrigger: st });

  // ── Flame canvas ──────────────────────────────────────────────────
  (function () {
    const X_OFFSET = 9, Y_OFFSET = 35, SPREAD = 9, EMIT_COUNT = 1, P_MIN = 3, P_MAX = 6;

    const canvas = document.getElementById('flame-canvas');
    if (!canvas) return;

    const ctx    = canvas.getContext('2d');
    const bgText = document.querySelector('.bg-text');
    const base   = canvas.parentElement;
    const DPR    = Math.min(window.devicePixelRatio || 1, 2);
    const ABOVE  = 160;

    let W, H, cx, emitY, particles = [];
    let rafId = null, isVisible = false;

    function measure() {
      const cRect = base.getBoundingClientRect();
      const tRect = bgText.getBoundingClientRect();
      W = cRect.width; H = cRect.height + ABOVE;
      canvas.width  = Math.round(W * DPR); canvas.height = Math.round(H * DPR);
      canvas.style.width = W + 'px'; canvas.style.height = H + 'px';
      ctx.setTransform(DPR, 0, 0, DPR, 0, 0);
      const fs = parseFloat(getComputedStyle(bgText).fontSize);
      const tmp = document.createElement('canvas'), tc = tmp.getContext('2d');
      tc.font = '900 ' + fs + 'px Inter, sans-serif';
      const totalW = tc.measureText('IGNITIA').width, iW = tc.measureText('I').width;
      cx    = W / 2 - totalW / 2 + iW / 2 + X_OFFSET;
      emitY = (tRect.top - cRect.top) + ABOVE + Y_OFFSET;
    }

    class Particle {
      constructor() {
        this.x = cx + (Math.random()*2-1)*SPREAD; this.y = emitY;
        const a=( Math.random()*2-1)*0.25, s=0.6+Math.random()*0.9;
        this.vx=Math.sin(a)*s*0.5; this.vy=-(Math.cos(a)*s+0.8+Math.random()*0.6);
        this.r=P_MIN+Math.random()*(P_MAX-P_MIN); this.dead=false;
      }
      update(t) {
        this.vx+=Math.sin(t*0.002+this.y*0.05)*0.025; this.vx*=0.97;
        this.vy-=0.015; this.x+=this.vx; this.y+=this.vy; this.r-=0.12;
        if(this.r<0.3)this.dead=true;
      }
      draw() { ctx.beginPath(); ctx.arc(this.x,this.y,this.r,0,Math.PI*2); ctx.fill(); }
    }

    function loop(t) {
      if (!isVisible) { rafId=null; ctx.clearRect(0,0,W,H); return; }
      rafId = requestAnimationFrame(loop);
      ctx.clearRect(0,0,W,H);
      for(let i=0;i<EMIT_COUNT;i++) particles.push(new Particle());
      ctx.fillStyle='#fff';
      for(let i=particles.length-1;i>=0;i--){
        particles[i].update(t);
        if(particles[i].dead){particles.splice(i,1);continue;}
        particles[i].draw();
      }
      if(particles.length>120)particles.splice(0,particles.length-120);
    }

    // Only run when footer is actually on screen
    new IntersectionObserver((entries) => {
      entries.forEach(e => {
        isVisible = e.isIntersecting;
        if (isVisible && !rafId) rafId = requestAnimationFrame(loop);
      });
    }, { threshold: 0.01 }).observe(base);

    let resizeTimer;
    window.addEventListener('resize', () => {
      clearTimeout(resizeTimer);
      resizeTimer = setTimeout(() => { ctx.setTransform(1,0,0,1,0,0); measure(); }, 150);
    });

    document.fonts.ready.then(() => { setTimeout(measure, 200); });
  })();

} // end __initFooter