// ── MODULE GUARD ──────────────────────────────────────────────────
// Prevents re-execution if the script tag is duplicated in the HTML,
// or if bfcache restores the page without a full reload.
// This is what caused the 5× footer triggers and 7× pinOuter triggers.
if (window.__ignitiaGsapLoaded) {
  console.warn('[gsap.js] Duplicate execution blocked');
} else {
  window.__ignitiaGsapLoaded = true;
  __initGsap();
}

function __initGsap() {

  gsap.registerPlugin(ScrollTrigger);
  gsap.ticker.lagSmoothing(0);
  ScrollTrigger.defaults({ scrub: 1 });

  // ── Cached DOM refs ───────────────────────────────────────────────
  const _cache = {};
  function getEl(id)  { return _cache[id]  || (_cache[id]  = document.getElementById(id)); }

  // ── Section fade-in ───────────────────────────────────────────────
  const ioFade = new IntersectionObserver((entries) => {
    entries.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("sc-entered"); ioFade.unobserve(e.target); } });
  }, { threshold: 0.06, rootMargin: "0px 0px -40px 0px" });
  document.querySelectorAll(".about-contact-text-block, .flame-text-animation-word-line, .igitia-service-3-card-hero")
    .forEach((el) => { el.classList.add("sc-will-enter"); ioFade.observe(el); });

  // ── Pin spacer helpers ────────────────────────────────────────────
  function clearPinSpacers() {
    document.querySelectorAll(".pin-spacer").forEach((s) => { const c = s.firstElementChild; if (c) s.parentNode.insertBefore(c, s); s.parentNode.removeChild(s); });
  }
  function removeManualSpacers() { document.querySelectorAll("[data-manual-spacer]").forEach(el => el.remove()); }
  function injectSpacer(trigger, h) {
    const ex = trigger.nextElementSibling;
    if (ex && ex.dataset.manualSpacer) { ex.style.height = h + "px"; return ex; }
    const s = document.createElement("div");
    s.dataset.manualSpacer = "1"; s.style.height = h + "px"; s.style.pointerEvents = "none";
    trigger.parentNode.insertBefore(s, trigger.nextSibling);
    return s;
  }

  // ── CHALLENGES ───────────────────────────────────────────────────
  const slides = [
    { cat: "Web Presence",    problem: "Your website is invisible to the people who matter.",   probBody: "Beautifully built and painfully undiscovered. Without technical SEO, search intent alignment, and performance architecture, your digital storefront sits in silence.",         solution: "We engineer your visibility from the ground up.",       solBody: "Full technical SEO audits, Core Web Vitals optimization, and content architecture built around how people actually search. Your site becomes the answer, not the afterthought.",      outcomes: ["Organic traffic ×3", "Top 3 search rankings", "Technical SEO foundation"] },
    { cat: "Lead Generation", problem: "Traffic arrives but no one converts.",                  probBody: "High bounce rates, confused funnels, and generic CTAs drain ad spend with nothing to show. Visitors leave without understanding why they should stay.",                        solution: "We build funnels that guide, persuade, and close.",      solBody: "CRO-driven landing pages, A/B tested copy, and precision UX flows built around one outcome — action. Every element earns its place.",                                              outcomes: ["Conversion rate +180%", "A/B testing system", "Funnel architecture"] },
    { cat: "AI Automation",   problem: "Your team is doing machine work by hand.",              probBody: "Repetitive tasks — lead qualification, email sequences, data entry, reporting — consume time that should go toward strategy. Without automation you burn out before you scale.", solution: "We install intelligent workflows that grow with you.",    solBody: "Custom AI pipelines, CRM automation, and smart integrations eliminate the mundane. We identify your highest-friction workflows and remove them — saving dozens of hours a month.", outcomes: ["40+ hours saved per month", "CRM integration", "Custom AI pipelines"] },
    { cat: "Content & Brand", problem: "Content is being created without a strategy.",         probBody: "Posting without purpose produces noise, not authority. Inconsistent messaging dilutes trust, fails to rank, and hands your competitors the spotlight.",                         solution: "We build content systems with compounding returns.",     solBody: "A unified brand voice, SEO-led content calendar, and multi-channel distribution — positioning you as the expert in your space. Content that works while you sleep.",               outcomes: ["Brand authority", "Thought leadership system", "Content calendar"] },
    { cat: "Data & Analytics",problem: "Decisions are made on gut feeling, not data.",         probBody: "Without proper analytics, tracking, and attribution you are flying blind. Marketing spend becomes guesswork and you cannot identify what is driving revenue.",                  solution: "We build your intelligence layer from scratch.",         solBody: "GA4 implementation, custom dashboards, attribution modeling, and monthly performance reports. You will know exactly which efforts drive revenue and which to cut.",               outcomes: ["Real-time dashboards", "Attribution modeling", "Monthly reporting"] },
  ];
  const total = slides.length;
  let deskCurrent = 0, deskBusy = false;

  const dotsEl = document.getElementById("dotsContainer");
  if (dotsEl) {
    slides.forEach((_, i) => {
      const d = document.createElement("div");
      d.className = "dot" + (i === 0 ? " active" : "");
      d.addEventListener("click", () => {
        const outer = document.getElementById("pinOuter");
        if (!outer) return;
        window.scrollTo({ top: outer.offsetTop + (i / total) * (outer.scrollHeight - window.innerHeight) + 4, behavior: "smooth" });
      });
      dotsEl.appendChild(d);
    });
  }

  const slideOutcomesHTML = slides.map(s =>
    s.outcomes.map(o => `<div class="outcome"><span>${o}</span><span class="outcome-arrow">↗</span></div>`).join("")
  );

  function setDeskSlide(index, dir) {
    if (index === deskCurrent || deskBusy || !slides[index]) return;
    deskBusy = true;
    const s  = slides[index];
    const dy = dir > 0 ? 22 : -22;
    document.querySelectorAll(".dot").forEach((d, i) => d.classList.toggle("active", i === index));
    const els = ["#probCat","#probHeadline","#probBody","#solCat","#solHeadline","#solBody","#outcomes"];
    const tl  = gsap.timeline({ onComplete: () => { deskBusy = false; } });
    tl.to(els,        { opacity: 0, y: -dy, duration: 0.2, ease: "power2.in", stagger: 0.02 }, 0);
    tl.to("#counter", { opacity: 0, y: -dy, duration: 0.18, ease: "power2.in" }, 0);
    tl.call(() => {
      const m = { probCat: s.cat, probHeadline: s.problem, probBody: s.probBody, solCat: s.cat, solHeadline: s.solution, solBody: s.solBody };
      Object.entries(m).forEach(([id, val]) => { const el = getEl(id); if (el) el.textContent = val; });
      const cEl = getEl("counter"); if (cEl) cEl.textContent = String(index+1).padStart(2,"0");
      const oEl = getEl("outcomes"); if (oEl) oEl.innerHTML = slideOutcomesHTML[index];
    }, null, 0.22);
    tl.fromTo(els,        { opacity: 0, y: dy }, { opacity: 1, y: 0, duration: 0.38, ease: "power3.out", stagger: 0.03 }, 0.24);
    tl.fromTo("#counter", { opacity: 0, y: dy }, { opacity: 1, y: 0, duration: 0.38, ease: "power3.out" }, 0.24);
    deskCurrent = index;
  }

  // Single pin trigger (was creating a duplicate without pinSpacing)
  ScrollTrigger.create({ trigger: "#pinOuter", start: "top top", end: "bottom bottom", pin: "#pinInner", pinSpacing: false, anticipatePin: 1 });

  let lastDeskIdx = -1;
  ScrollTrigger.create({
    trigger: "#pinOuter", start: "top top", end: "bottom bottom", anticipatePin: 1,
    onUpdate: (self) => {
      const p = self.progress;
      const fill = getEl("progressFill"); if (fill) fill.style.width = (p * 100) + "%";
      const idx = Math.min(Math.floor(p * total), total - 1);
      if (idx !== lastDeskIdx) { setDeskSlide(idx, idx > deskCurrent ? 1 : -1); lastDeskIdx = idx; }
    },
  });

  // ── Mobile carousel ───────────────────────────────────────────────
  if (window.matchMedia("(max-width: 768px)").matches) {
    let current = 0, hintDone = false;
    const track = document.getElementById("mobTrack"), dotsWrap = document.getElementById("mobDots"),
          cEl   = document.getElementById("mobCounter"), pEl = document.getElementById("mobProgressFill"),
          prev  = document.getElementById("mobPrev"), next = document.getElementById("mobNext"),
          hint  = document.getElementById("mobSwipeHint");
    slides.forEach((s) => {
      const el = document.createElement("div"); el.className = "mob-slide";
      el.innerHTML = `<div class="mob-problem"><div class="mob-tag prob">Problem</div><span class="mob-cat">${s.cat}</span><h2 class="mob-headline">${s.problem}</h2><p class="mob-body">${s.probBody}</p></div><div class="mob-solution"><div class="mob-tag sol">Solution</div><span class="mob-cat">${s.cat}</span><h3 class="mob-headline">${s.solution}</h3><p class="mob-body">${s.solBody}</p><div class="mob-outcomes">${s.outcomes.map(o=>`<div class="mob-outcome"><span>${o}</span><span class="mob-outcome-arrow">↗</span></div>`).join("")}</div></div>`;
      track.appendChild(el);
    });
    slides.forEach((_, i) => { const d = document.createElement("div"); d.className = "mob-dot"+(i===0?" active":""); d.addEventListener("click",()=>goTo(i)); if(dotsWrap)dotsWrap.appendChild(d); });
    function updateUI() {
      track.style.transform = `translateX(-${current*100}%)`;
      if(cEl) cEl.textContent = String(current+1).padStart(2,"0");
      if(pEl) pEl.style.width = ((current+1)/total*100)+"%";
      document.querySelectorAll(".mob-dot").forEach((d,i)=>d.classList.toggle("active",i===current));
      if(prev) prev.disabled=current===0; if(next) next.disabled=current===total-1;
    }
    function goTo(i) { if(i<0||i>=total)return; if(!hintDone){hintDone=true;if(hint)hint.classList.add("hidden");} current=i; updateUI(); }
    if(prev) prev.addEventListener("click",()=>goTo(current-1));
    if(next) next.addEventListener("click",()=>goTo(current+1));
    const wrap = document.getElementById("mobTrackWrap"); let sx=0,sy=0,st=0;
    if(wrap) {
      wrap.addEventListener("touchstart",e=>{sx=e.touches[0].clientX;sy=e.touches[0].clientY;st=Date.now();},{passive:true});
      wrap.addEventListener("touchend",e=>{ const dx=e.changedTouches[0].clientX-sx,dy=e.changedTouches[0].clientY-sy,dt=Date.now()-st; if(Math.abs(dx)>Math.abs(dy)*1.2&&Math.abs(dx)>30&&dt<500)goTo(dx<0?current+1:current-1); },{passive:true});
    }
    updateUI();
  }

  // ── Text reveal ───────────────────────────────────────────────────
  gsap.to(".about-contact-text-block p", {
    backgroundPositionX: "0%", stagger: 0.6, ease: "none",
    scrollTrigger: { trigger: ".about-contact-text-block", start: "top 60%", end: "bottom 40%", scrub: 1 },
  });

  // ── Service 3-card ────────────────────────────────────────────────
  const isMobileCard = window.innerWidth <= 640;
  const smoothStep   = (p) => p * p * (3 - 2 * p);

  function initHeroScatter() {
    const heroCards = document.querySelector(".igitia-service-3-card-hero-cards");
    const hc3 = [
      document.getElementById("igitia-service-3-card-hero-card-1"),
      document.getElementById("igitia-service-3-card-hero-card-2"),
      document.getElementById("igitia-service-3-card-hero-card-3"),
    ];
    ScrollTrigger.create({
      trigger: ".igitia-service-3-card-hero", start: "top top", end: "75% top", scrub: 1, anticipatePin: 1,
      onUpdate: (self) => {
        const p = self.progress;
        if (heroCards) heroCards.style.opacity = 1 - smoothStep(p) * 0.5;
        hc3.forEach((c, i) => {
          if (!c) return;
          const cp = Math.min(1, Math.max(0, (p - i*0.09) / (1 - i*0.09)));
          const sp = smoothStep(cp);
          const x  = i===0 ? sp*90+"%" : i===2 ? sp*-90+"%" : "0%";
          const r  = i===0 ? sp*-15    : i===2 ? sp*15       : 0;
          c.style.transform = `translateX(${x}) translateY(${sp*250}%) rotate(${r}deg) scale(${1-sp*0.25})`;
        });
      },
    });
  }

  if (isMobileCard) {
    document.querySelectorAll(".igitia-service-3-card-cards-container .igitia-service-3-card-card").forEach((card) => {
      card.style.opacity="1"; card.style.transform="none"; card.style.position="relative";
      const f=card.querySelector(".igitia-service-3-card-flip-card-front"), b=card.querySelector(".igitia-service-3-card-flip-card-back");
      if(f) f.addEventListener("click",()=>card.classList.toggle("mobile-flipped"));
      if(b) b.addEventListener("click",()=>card.classList.remove("mobile-flipped"));
    });
    initHeroScatter();
  } else {
    initHeroScatter();
    const scrollDuration = window.innerHeight * 4;
    const svcCont = document.querySelector(".igitia-service-3-card-scroll-container");
    if (svcCont) injectSpacer(svcCont, scrollDuration);
    const sc = [1,2,3].map(n => document.getElementById("igitia-service-3-card-card-"+n));
    const si = sc.map(c => c?.querySelector(".igitia-service-3-card-flip-card-inner"));
    const svcHdr = document.querySelector(".igitia-service-3-card-services-header");
    const IX = [100,0,-100], IR = [-5,0,5];
    ScrollTrigger.create({ trigger: ".igitia-service-3-card-scroll-container", start: "top top", end: `+=${scrollDuration}px`, pin: ".igitia-service-3-card-scroll-container", pinSpacing: false, anticipatePin: 1 });
    ScrollTrigger.create({
      trigger: ".igitia-service-3-card-scroll-container", start: "top top", end: `+=${scrollDuration}`, scrub: 1, anticipatePin: 1,
      onUpdate: (self) => {
        const p = self.progress;
        if (svcHdr) svcHdr.style.transform = `translateY(${400-smoothStep(Math.min(1,p/0.9))*1400}%)`;
        sc.forEach((c, i) => {
          if (!c||!si[i]) return;
          const cp = Math.min(1,Math.max(0,(p-i*0.05)/(0.9-i*0.05)));
          let y,scale;
          if(cp<0.4){y=gsap.utils.interpolate(-100,50,smoothStep(cp/0.4));scale=gsap.utils.interpolate(0.25,0.75,smoothStep(cp/0.4));}
          else if(cp<0.6){y=gsap.utils.interpolate(50,0,smoothStep((cp-0.4)/0.2));scale=gsap.utils.interpolate(0.75,1,smoothStep((cp-0.4)/0.2));}
          else{y=0;scale=1;}
          const op=cp<0.2?smoothStep(cp/0.2):1;
          let x,rot,rotY;
          if(cp<0.6){x=IX[i];rot=IR[i];rotY=0;}
          else if(cp<1){const n=(cp-0.6)/0.4,sp=smoothStep(n);x=IX[i]*(1-sp);rot=IR[i]*(1-sp);rotY=sp*180;}
          else{x=0;rot=0;rotY=180;}
          c.style.opacity=op; c.style.transform=`translateX(${x}%) translateY(${y}%) rotate(${rot}deg) scale(${scale})`;
          si[i].style.transform=`rotateY(${rotY}deg)`;
        });
      },
    });
  }

  // ── "WE ARE NOT AN AGENCY" ────────────────────────────────────────
  // NOTE: 7 ScrollTriggers here is CORRECT — one per unique DOM element.
  // The Phase 2 diagnostic flagged these because they share a className,
  // but each trigger points to a different element instance. Not duplicates.
  const isMobileFta = window.innerWidth <= 768;
  document.querySelectorAll(".flame-text-animation-word-line").forEach((line) => {
    const solid = line.querySelector(".flame-text-animation-slide-right, .flame-text-animation-slide-left");
    if (!solid) return;
    const dir = solid.classList.contains("flame-text-animation-slide-left") ? 1 : -1;
    gsap.fromTo(solid,
      { x: `${dir*-110}vw`, y: isMobileFta?20:40, skewX: dir*(isMobileFta?-3:-8), opacity: 0, scale: isMobileFta?0.96:0.92, filter: `blur(${isMobileFta?3:6}px)` },
      { x:0, y:0, skewX:0, opacity:1, scale:1, filter:"blur(0px)", ease:"expo.out",
        scrollTrigger: { trigger: line, start: "top 95%", end: "top 20%", scrub: isMobileFta?1.2:2 } }
    );
  });

  // ── Founders ──────────────────────────────────────────────────────
  const cardContainer = document.querySelector(".founder-3-ig-card-container");
  const stickyHeader  = document.querySelector(".founder-3-ig-sticky-header .founder-3-ig-h1");
  const founderCards  = document.querySelectorAll(".founder-3-ig-card");
  const fCard1        = document.getElementById("founder-3-ig-card-1");
  const fCard3        = document.getElementById("founder-3-ig-card-3");
  let isGapDone=false, isFlipDone=false;

  const gapTl = gsap.timeline({ paused: true });
  gapTl.to(cardContainer,{gap:30,duration:1,ease:"power3.out"},0).to(fCard1,{x:-30,duration:1,ease:"power3.out"},0).to(fCard3,{x:30,duration:1,ease:"power3.out"},0).to(founderCards,{borderRadius:"20px",duration:1,ease:"power3.out"},0);
  const flipTl = gsap.timeline({ paused: true });
  flipTl.to(".founder-3-ig-card",{rotationY:180,duration:1,ease:"power3.inOut",stagger:0.1,transformOrigin:"center center"},0).to([fCard1,fCard3],{y:30,rotationZ:(i)=>i===0?-15:15,duration:1,ease:"power3.inOut"},0);

  function resetFounders() {
    document.querySelectorAll(".founder-3-ig-card,.founder-3-ig-card-container,.founder-3-ig-sticky-header .founder-3-ig-h1").forEach(el=>{if(el&&el.style)el.style.cssText="";});
    gapTl.pause(0); flipTl.pause(0); isGapDone=false; isFlipDone=false;
  }

  function initFounders() {
    ScrollTrigger.getById("founder-sticky")?.kill();
    resetFounders();
    const mm = gsap.matchMedia();
    mm.add("(max-width: 999px)", () => {
      resetFounders();
      const tapHint = document.getElementById("founder-3-ig-tap-hint");
      const mc = document.querySelectorAll(".founder-3-ig-card");
      function onTap(e) { const c=e.currentTarget,f=c.classList.contains("founder-3-ig-flipped"); mc.forEach(x=>x.classList.remove("founder-3-ig-flipped")); if(!f)c.classList.add("founder-3-ig-flipped"); if(tapHint)tapHint.style.opacity="0"; }
      mc.forEach(c=>c.addEventListener("click",onTap));
      return ()=>{ mc.forEach(c=>{c.removeEventListener("click",onTap);c.classList.remove("founder-3-ig-flipped");}); if(tapHint)tapHint.style.opacity=""; };
    });
    mm.add("(min-width: 1000px)", () => {
      const fs=document.querySelector(".founder-3-ig-sticky"), fh=window.innerHeight*4;
      if(fs) injectSpacer(fs,fh);
      ScrollTrigger.create({
        id:"founder-sticky", trigger:".founder-3-ig-sticky", start:"top top", end:`+=${fh}px`,
        scrub:1, pin:true, pinSpacing:false, anticipatePin:1,
        onUpdate(self) {
          const p=self.progress;
          if(stickyHeader){
            if(p>=0.1&&p<=0.35){const hp=(p-0.1)/0.25;stickyHeader.style.transform=`translateY(${40-hp*40}px)`;stickyHeader.style.opacity=hp;}
            else if(p<0.1){stickyHeader.style.transform="translateY(40px)";stickyHeader.style.opacity="0";}
            else{stickyHeader.style.transform="translateY(0)";stickyHeader.style.opacity="1";}
          }
          if(cardContainer)cardContainer.style.width=(p<=0.35?75-(p/0.35)*15:60)+"%";
          if(p>=0.45&&!isGapDone){gapTl.play();isGapDone=true;} if(p<0.45&&isGapDone){gapTl.reverse();isGapDone=false;}
          if(p>=0.7&&!isFlipDone){flipTl.play();isFlipDone=true;} if(p<0.7&&isFlipDone){flipTl.reverse();isFlipDone=false;}
        },
      });
      return ()=>{ ScrollTrigger.getById("founder-sticky")?.kill(); removeManualSpacers(); };
    });
  }
  initFounders();

  // ── Contact / Spotlight ───────────────────────────────────────────
  const features              = document.querySelectorAll(".contact-section-feature");
  const featureBgs            = document.querySelectorAll(".contact-section-feature-bg");
  const featureStartPositions = [{top:25,left:15},{top:12.5,left:50},{top:22.5,left:75},{top:30,left:82.5},{top:60,left:20},{top:80,left:20},{top:75,left:75}];
  features.forEach((f,i)=>{f.style.top=featureStartPositions[i].top+"%";f.style.left=featureStartPositions[i].left+"%";});
  const featureStartDimensions=[];
  featureBgs.forEach(bg=>{const r=bg.getBoundingClientRect();featureStartDimensions.push({width:r.width,height:r.height});});
  const remPx=parseFloat(getComputedStyle(document.documentElement).fontSize), dotPx=3*remPx;
  const sbFW=window.innerWidth<1000?20:25;
  const spotSect=document.querySelector(".spotlight"), spotH=window.innerHeight*3;
  if(spotSect) injectSpacer(spotSect,spotH);
  const spotContent=document.querySelector(".contact-section-spotlight-content"), featWrap=document.querySelector(".features"),
        featContents=document.querySelectorAll(".contact-section-feature-content"), searchBar=document.querySelector(".contact-section-search-bar"),
        sbTxt=document.querySelector(".contact-section-search-bar .contact-section-paragraph"), hdrContent=document.querySelector(".contact-section-header-content");
  let cachedLayout=null;
  function getLayout(){
    if(cachedLayout)return cachedLayout;
    const sl=document.querySelector(".spotlight"),hc=hdrContent;
    if(!sl||!hc)return{barFinalTopPct:55,textFinalTopPct:35};
    const sH=sl.offsetHeight,hcH=hc.offsetHeight,gap=2.5*remPx,halfH=2.5*remPx,vOff=sH*0.05;
    cachedLayout={barFinalTopPct:((sH/2+halfH+gap+hcH/2+vOff)/sH)*100,textFinalTopPct:((sH/2-halfH-gap-hcH+vOff)/sH)*100};
    return cachedLayout;
  }
  ScrollTrigger.create({
    id:"spotlight-trigger", trigger:".spotlight", start:"top top", end:`+=${spotH}px`,
    pin:true, pinSpacing:false, scrub:1, anticipatePin:1,
    onUpdate:(self)=>{
      const p=self.progress;
      if(spotContent)spotContent.style.transform=p<0.3333?`translateY(${-100*(p/0.3333)}%)`:"translateY(-100%)";
      if(p<0.5){
        const fp=p/0.5;
        features.forEach((f,i)=>{const o=featureStartPositions[i];f.style.top=(o.top+(50-o.top)*fp)+"%";f.style.left=(o.left+(50-o.left)*fp)+"%";});
        featureBgs.forEach((bg,i)=>{const d=featureStartDimensions[i];bg.style.width=(d.width+(dotPx-d.width)*fp)+"px";bg.style.height=(d.height+(dotPx-d.height)*fp)+"px";bg.style.borderRadius=(0.5+(25-0.5)*fp)+"rem";bg.style.borderWidth=(0.125+(0.35-0.125)*fp)+"rem";});
        featContents.forEach(fc=>fc.style.opacity=p<=0.1?(1-p/0.1):0);
      }
      if(featWrap)featWrap.style.opacity=p>=0.5?"0":"1";
      if(spotSect)spotSect.style.opacity=p>=0.8?Math.max(0,1-(p-0.8)/0.2):"1";
      const L=getLayout();
      if(searchBar)searchBar.style.opacity=p>=0.5?"1":"0";
      if(p>=0.5&&p<0.75){const sp=(p-0.5)/0.25;if(searchBar){searchBar.style.width=(3+(sbFW-3)*sp)+"rem";searchBar.style.height=(3+2*sp)+"rem";searchBar.style.top=(50+(L.barFinalTopPct-50)*sp)+"%";searchBar.style.transform="translate(-50%,-50%)";}if(sbTxt)sbTxt.style.opacity="0";if(hdrContent){hdrContent.style.top=L.textFinalTopPct+"%";hdrContent.style.transform="translateX(-50%)";hdrContent.style.opacity="0";}}
      else if(p>=0.75){const fp2=(p-0.25)/0.25;if(searchBar){searchBar.style.width=sbFW+"rem";searchBar.style.height="5rem";searchBar.style.top=L.barFinalTopPct+"%";searchBar.style.transform="translate(-50%,-50%)";}if(sbTxt)sbTxt.style.opacity=fp2;if(hdrContent){hdrContent.style.top=L.textFinalTopPct+"%";hdrContent.style.transform="translateX(-50%)";hdrContent.style.opacity=fp2;}}
      else{if(sbTxt)sbTxt.style.opacity="0";if(hdrContent){hdrContent.style.top=L.textFinalTopPct+"%";hdrContent.style.transform="translateX(-50%)";hdrContent.style.opacity="0";}}
    },
  });

  // ── Testimonials ──────────────────────────────────────────────────
  (function(){
    const sec=document.getElementById("ign-tst-works"); if(!sec)return;
    const cards=Array.from(document.querySelectorAll("#ign-tst-deck .ign-tst-card")),hdr=document.getElementById("ign-tst-header"),n=cards.length;
    const getFinal=(i)=>`translateX(${(i-(n-1)/2)*340}px) translateY(${Math.sin(Math.PI+i*0.5)*20}px) rotate(${(i-(n-1)/2)*15}deg)`;
    const getStack=(i)=>`translateY(${-i*3}px) scale(${1-i*0.02})`;
    function initC(){if(window.innerWidth<=1100)return;cards.forEach((c,i)=>{c.style.cssText="";c.style.position="absolute";c.style.width="var(--ign-tst-card-w)";c.style.height="var(--ign-tst-card-h)";c.style.transform=getStack(i);c.style.opacity=String(1-i*0.2);c.style.zIndex=String(n-i);});}
    let exp=false;
    function aIn(){if(exp||window.innerWidth<=1100)return;exp=true;if(hdr)hdr.classList.add("ign-tst-visible");cards.forEach((c,i)=>setTimeout(()=>{c.classList.add("ign-tst-animated");c.style.transform=getFinal(i);c.style.opacity="1";c.style.zIndex="1";},i*80));}
    function aOut(){if(!exp||window.innerWidth<=1100)return;exp=false;if(hdr)hdr.classList.remove("ign-tst-visible");cards.forEach((c,i)=>setTimeout(()=>{c.style.transition="transform 0.7s cubic-bezier(0.4,0,0.2,1),opacity 0.5s ease";c.style.transform=getStack(i);c.style.opacity=String(1-i*0.2);c.style.zIndex=String(n-i);},(n-1-i)*60));}
    initC(); let rt;window.addEventListener("resize",()=>{clearTimeout(rt);rt=setTimeout(()=>{exp=false;initC();},200);});
    new IntersectionObserver((es)=>{es.forEach(e=>{if(e.isIntersecting){aIn();if(hdr&&window.innerWidth<=1100)hdr.classList.add("ign-tst-visible");}else{aOut();if(hdr&&window.innerWidth<=1100)hdr.classList.remove("ign-tst-visible");}});},{threshold:0.2}).observe(sec);
    const tr=document.getElementById("ign-tst-carousel-track"),vp=document.getElementById("ign-tst-carousel-vp"),dw=document.getElementById("ign-tst-dots");
    if(!tr||!vp||!dw)return;
    const sl=Array.from(tr.children),tot=sl.length;let cur=0;
    sl.forEach((_,i)=>{const d=document.createElement("div");d.className="ign-tst-dot"+(i===0?" ign-tst-dot-active":"");dw.appendChild(d);});
    const gd=()=>Array.from(dw.children),go=(idx,anim)=>{cur=Math.max(0,Math.min(tot-1,idx));if(anim)tr.classList.add("ign-tst-snap");else tr.classList.remove("ign-tst-snap");tr.style.transform=`translateX(${-(cur*vp.clientWidth)}px)`;gd().forEach((d,i)=>d.classList.toggle("ign-tst-dot-active",i===cur));};
    go(0,false);window.addEventListener("resize",()=>go(cur,false));
    let sx=0,sy=0,dx=0,drag=false,lock=false;
    vp.addEventListener("pointerdown",e=>{sx=e.clientX;sy=e.clientY;dx=0;drag=true;lock=false;tr.classList.remove("ign-tst-snap");vp.setPointerCapture(e.pointerId);});
    vp.addEventListener("pointermove",e=>{if(!drag)return;dx=e.clientX-sx;const dy=Math.abs(e.clientY-sy);if(!lock){if(Math.abs(dx)>dy+4)lock=true;else if(dy>Math.abs(dx)+4){drag=false;return;}}if(lock){e.preventDefault();tr.style.transform=`translateX(${-(cur*vp.clientWidth)+dx}px)`;}},{passive:false});
    const end=()=>{if(!drag)return;drag=false;const th=vp.clientWidth*0.2;if(dx<-th)go(cur+1,true);else if(dx>th)go(cur-1,true);else go(cur,true);};
    vp.addEventListener("pointerup",end);vp.addEventListener("pointercancel",end);
  })();

  // ── Resize ────────────────────────────────────────────────────────
  const W0=window.innerWidth; let rt2;
  window.addEventListener("resize",()=>{
    clearTimeout(rt2);
    rt2=setTimeout(()=>{ if(Math.abs(window.innerWidth-W0)>5){ScrollTrigger.getAll().forEach(t=>t.kill());removeManualSpacers();clearPinSpacers();location.reload();} },400);
  });

} // end __initGsap