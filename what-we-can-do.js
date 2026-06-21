// ── MODULE GUARD ─────────────────────────────────────────────────
if (window.__ignitiaHeroLoaded) {
  console.warn('[hero-sec.js] Duplicate execution blocked');
} else {
  window.__ignitiaHeroLoaded = true;
  __initHero();
}

function __initHero() {
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', _heroSetup);
  } else {
    _heroSetup();
  }
}

function _heroSetup() {
  if (typeof gsap !== 'undefined' && typeof ScrollTrigger !== 'undefined') {
    gsap.registerPlugin(ScrollTrigger);
  }

  // ── Word reveal ───────────────────────────────────────────────────
  const para = document.querySelector('.spiral-hero-para');
  if (para) {
    const cursorEl = para.querySelector('.spiral-hero-cursor-blink');
    const fullText = "Drives how we ignite ideas into meaningful brand experiences shaped by strategy, design and attenstion to detail.";
    para.querySelectorAll('span:not(.spiral-hero-cursor-blink)').forEach(s => s.remove());
    fullText.split(' ').forEach((word, i, arr) => {
      const s = document.createElement('span');
      s.textContent = word + (i < arr.length - 1 ? ' ' : '');
      s.style.cssText = 'display:inline-block; white-space:pre; opacity:0; transform:translateY(8px); filter:blur(3px);';
      if (cursorEl) para.insertBefore(s, cursorEl); else para.appendChild(s);
    });
  }

  // ── Entrance ──────────────────────────────────────────────────────
  const heading    = document.querySelector('.spiral-hero-heading');
  const rightLinks = document.querySelectorAll('.spiral-hero-corner-right .spiral-hero-social-link');
  if (typeof gsap !== 'undefined' && heading) {
    gsap.set(rightLinks, { opacity: 0, y: 14 });
    const tl = gsap.timeline({ delay: 0.1 });
    tl.to(heading, { opacity: 1, y: 0, duration: 0.9, ease: 'expo.out' });
    tl.add(() => {
      const paraEl = document.querySelector('.spiral-hero-para'); if (!paraEl) return;
      const ws = paraEl.querySelectorAll('span:not(.spiral-hero-cursor-blink)');
      ws.forEach((el, i, all) => {
        setTimeout(() => {
          el.style.transition = 'opacity 0.26s ease,transform 0.26s ease,filter 0.26s ease';
          el.style.opacity='1'; el.style.transform='translateY(0)'; el.style.filter='blur(0)';
          if (i === all.length-1) { const c=paraEl.querySelector('.spiral-hero-cursor-blink'); if(c)setTimeout(()=>{c.style.animation='none';c.style.opacity='0';},300); }
        }, i * 40);
      });
    }, '-=0.35');
    tl.to(rightLinks, { opacity:1, y:0, stagger:0.08, duration:0.5, ease:'expo.out' }, '-=0.1');
  }

  // ── Magnetic links ────────────────────────────────────────────────
  document.querySelectorAll('.spiral-hero-social-item').forEach(item => {
    const link = item.querySelector('.spiral-hero-social-link');
    if (link && typeof gsap !== 'undefined') {
      item.addEventListener('mousemove', e => {
        const r=link.getBoundingClientRect();
        gsap.to(link, { x:(e.clientX-(r.left+r.width/2))*0.36, y:(e.clientY-(r.top+r.height/2))*0.36, duration:0.3, ease:'power2.out' });
      });
      item.addEventListener('mouseleave', () => gsap.to(link, { x:0, y:0, duration:0.55, ease:'elastic.out(1,0.45)' }));
    }
  });
}

// ── Three.js spiral ───────────────────────────────────────────────
if (typeof window !== 'undefined' && !window.__ignitiaThreeLoaded) {
  window.__ignitiaThreeLoaded = true;
  import('https://unpkg.com/three@0.165.0/build/three.module.js')
    .then(THREE => _initThree(THREE))
    .catch(err => console.error('Three.js load failed:', err));
}

function _initThree(THREE) {
  const vertexShader = `
    varying vec2 vUv; varying vec3 vWorldNormal; varying vec3 vWorldPosition;
    void main() {
      vUv=uv; vWorldNormal=normalize((modelMatrix*vec4(normal,0.0)).xyz);
      vWorldPosition=(modelMatrix*vec4(position,1.0)).xyz;
      gl_Position=projectionMatrix*viewMatrix*modelMatrix*vec4(position,1.0);
    }`;
  const fragmentShader = `
    uniform sampler2D uMap; uniform vec3 uCameraPosition;
    varying vec2 vUv; varying vec3 vWorldNormal; varying vec3 vWorldPosition;
    void main() {
      vec4 tex=texture2D(uMap,vUv); vec3 viewDir=normalize(uCameraPosition-vWorldPosition);
      float facing=max(dot(-normalize(vWorldNormal),viewDir),0.0);
      float falloff=smoothstep(-0.2,0.5,facing)*0.45+0.42;
      gl_FragColor=vec4(mix(vec3(1.0),tex.rgb*falloff,0.975)*1.25,tex.a);
    }`;

  const imageUrls = [
    "https://www.designer-daily.com/wp-content/uploads/2015/06/Fantastic-Theme.jpg ","https://cdn.dribbble.com/userupload/45288429/file/94561d8d3b716ac49566ec15d796c206.jpg?resize=1504x1504&vertical=center",
    "https://cdn.dribbble.com/userupload/44862427/file/2d7e5c33d9021b70f862794948de099d.png?resize=1905x1072&vertical=center","https://cdn.dribbble.com/userupload/14937274/file/original-041e66ecdc7a225de148a8e92b4f00c2.png?resize=1504x1128&vertical=center",
    "https://cdn.dribbble.com/userupload/37431923/file/original-3d8b994b69f93fe3957327690cd9f53e.jpeg?resize=1504x1128&vertical=center","https://cdn.dribbble.com/userupload/17267433/file/original-fdeaeded89468c5cffec8916d8894a19.png?resize=1504x1128&vertical=center",
    "https://cdn.dribbble.com/userupload/17265002/file/original-8fb77c951402ec608208a36059abdc20.png?resize=1024x1024&vertical=center","https://cdn.dribbble.com/userupload/18509710/file/original-c62b41cdd1c3ffb91c26651ed64ac876.png?crop=0x0-3201x2401&format=webp&resize=400x300&vertical=center",
    "https://cdn.dribbble.com/userupload/43265608/file/original-43f9d2ec41f9cc4dbb28ba809bdf7dd8.png?resize=1504x1070&vertical=center","https://cdn.dribbble.com/userupload/46423279/file/1ee8552c5ea0922d224d1ec3c2dabf5b.png?resize=1504x1128&vertical=center",
    "https://cdn.dribbble.com/userupload/43341786/file/original-0c4731e9b85a420215beb4ed79eac694.jpg?resize=1024x1024&vertical=center",
  ];

  const CFG = {
    totalImages:10, tilesPerRevolution:15, revolutions:5,
    startRadius:7.5, endRadius:3.5, tileHeightRatio:1.1,
    tileSegments:16,   // reduced from 24 — same visual, 30% fewer vertices
    spiralGap:0.35, tileOverlap:0.005, cameraZ:14,
    baseRotationSpeed:0.001, parallaxStrength:0.07, pinLength:1.5,
  };

  const canvasWrapper = document.querySelector('.spiral-hero-canvas-wrapper');
  const pinWrap       = document.querySelector('.spiral-hero-pin-wrap');
  if (!canvasWrapper || !pinWrap) return;

  const scene    = new THREE.Scene();
  const camera   = new THREE.PerspectiveCamera(75, window.innerWidth/window.innerHeight, 0.1, 1000);
  camera.position.z = CFG.cameraZ;

  const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  renderer.setSize(window.innerWidth, window.innerHeight);
  canvasWrapper.appendChild(renderer.domElement);

  const texLoader = new THREE.TextureLoader();
  const textures  = imageUrls.map(url => texLoader.load(url, t => {
    t.minFilter = THREE.LinearMipmapLinearFilter;
    t.anisotropy = renderer.capabilities.getMaxAnisotropy();
  }));

  const camUni = { value: new THREE.Vector3(0,0,CFG.cameraZ) };
  const total  = Math.floor(CFG.tilesPerRevolution * CFG.revolutions);
  const aStep  = (Math.PI*2) / CFG.tilesPerRevolution;
  const edgesY = [0];
  for(let i=0;i<total;i++){
    const p=i/total, r=CFG.startRadius+(CFG.endRadius-CFG.startRadius)*p;
    const aw=(2*Math.PI*r)/CFG.tilesPerRevolution;
    edgesY.push(edgesY[i]+(aw*CFG.tileHeightRatio+CFG.spiralGap)/CFG.tilesPerRevolution);
  }
  const sH = edgesY[total];
  const spiralGroup = new THREE.Group();
  scene.add(spiralGroup);

  for(let i=0;i<total;i++){
    const p=i/total, r=CFG.startRadius+(CFG.endRadius-CFG.startRadius)*p;
    const aw=(2*Math.PI*r)/CFG.tilesPerRevolution, th=aw*CFG.tileHeightRatio;
    const ta=aw/r+CFG.tileOverlap, cY=-(edgesY[i]+edgesY[i+1])/2+(sH/2-3), sl=-(edgesY[i+1]-edgesY[i]);
    const seg=CFG.tileSegments, pos=[],uvs=[],idx=[];
    for(let row=0;row<=1;row++) for(let col=0;col<=seg;col++){const a=(col/seg-0.5)*ta;pos.push(Math.sin(a)*r,(row-0.5)*th+(col/seg-0.5)*sl,Math.cos(a)*r);uvs.push(col/seg,row);}
    for(let col=0;col<seg;col++){const c=col,b=c+seg+1;idx.push(c,b,c+1,b,b+1,c+1);}
    const geo=new THREE.BufferGeometry();
    geo.setAttribute('position',new THREE.Float32BufferAttribute(pos,3));
    geo.setAttribute('uv',new THREE.Float32BufferAttribute(uvs,2));
    geo.setIndex(idx); geo.computeVertexNormals();
    const mat=new THREE.ShaderMaterial({vertexShader,fragmentShader,uniforms:{uMap:{value:textures[i%CFG.totalImages]},uCameraPosition:camUni},side:THREE.DoubleSide});
    const mesh=new THREE.Mesh(geo,mat); mesh.position.y=cY;
    const tile=new THREE.Group(); tile.rotation.y=i*aStep; tile.add(mesh); spiralGroup.add(tile);
  }
  spiralGroup.rotation.y = Math.PI * 1.1;

  const TRAVEL = CFG.pinLength * window.innerHeight;
  pinWrap.style.height = `${window.innerHeight + TRAVEL}px`;

  let extraRot=0, lastRot=0;
  const tw = { ty:-6, rotation:0 };

  if (typeof gsap !== 'undefined' && typeof ScrollTrigger !== 'undefined') {
    gsap.to(tw, {
      ty:2, rotation:Math.PI*0.6*CFG.pinLength, ease:'none',
      scrollTrigger: {
        trigger: pinWrap, start:'top top', end:`+=${TRAVEL}`,
        // ── FIX: pinSpacing:false prevents GSAP injecting the rogue spacer ──
        // This was the "Spacer #1: spiral-hero-section height:1625px" in the diagnostic.
        pin: '.spiral-hero-section', pinSpacing: false, scrub: 1.5,
      },
      onUpdate() { extraRot = tw.rotation; }
    });
  }

  let isMobile = window.innerWidth < 1024, mx=0, my=0, sx=0, sy=0;
  if (!isMobile) {
    window.addEventListener('mousemove', e => {
      mx=(e.clientX/window.innerWidth-0.5)*2; my=(e.clientY/window.innerHeight-0.5)*2;
    }, { passive: true });
  }

  // ── Visibility-gated render loop ──────────────────────────────────
  let rafId=null, isVisible=true;
  const heroSection = document.querySelector('.spiral-hero-section');
  if (heroSection) {
    new IntersectionObserver((entries) => {
      entries.forEach(e => {
        isVisible = e.isIntersecting;
        if (isVisible && !rafId) rafId = requestAnimationFrame(_animate);
      });
    }, { threshold: 0 }).observe(heroSection);
  }

  function _animate() {
    if (!isVisible) { rafId=null; return; }
    rafId = requestAnimationFrame(_animate);
    const d=extraRot-lastRot; lastRot=extraRot;
    spiralGroup.rotation.y += CFG.baseRotationSpeed + d;
    spiralGroup.position.y  = tw.ty;
    if (!isMobile) { sx+=(mx-sx)*0.08; sy+=(my-sy)*0.08; spiralGroup.rotation.x=sy*CFG.parallaxStrength; spiralGroup.rotation.z=-sx*CFG.parallaxStrength*0.3; }
    camUni.value.copy(camera.position);
    renderer.render(scene, camera);
  }
  rafId = requestAnimationFrame(_animate);

  let resizeTimer;
  window.addEventListener('resize', () => {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(() => {
      isMobile = window.innerWidth < 1000;
      camera.aspect = window.innerWidth/window.innerHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(window.innerWidth, window.innerHeight);
      if (typeof ScrollTrigger !== 'undefined') ScrollTrigger.refresh();
    }, 150);
  });
}