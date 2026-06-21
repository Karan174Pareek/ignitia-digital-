import * as THREE from "three";
import { GLTFLoader } from "https://unpkg.com/three@0.165.0/examples/jsm/loaders/GLTFLoader.js";
import gsap from "https://unpkg.com/gsap@3.12.5/index.js";

console.log("THREE loaded", THREE);

document.addEventListener("DOMContentLoaded", () => {
  const menuToggler = document.querySelector(".ignitia-hero-section-nav-toggler");
  const menuOverlay = document.querySelector(".ignitia-hero-section-nav-overlay");
  const menuTogglerText = menuToggler.querySelector("p");

  let isMenuOpen = false;
  let isAnimating = false;

  menuToggler.addEventListener("click", () => {
    if (isAnimating) return;

    isMenuOpen = !isMenuOpen;
    isAnimating = true;

    if (isMenuOpen) {
  menuOverlay.removeAttribute("aria-hidden");
  document.querySelector(".ignitia-hero-section-nav-section").classList.add("ignitia-hero-section-nav-overlay-open");
  gsap.to(menuOverlay, {
    opacity: 1,
    duration: 0.5,
    onStart: () => menuOverlay.style.pointerEvents = "all",
    onComplete: () => isAnimating = false
  });
  menuTogglerText.textContent = "Close";
} else {
  document.querySelector(".ignitia-hero-section-nav-section").classList.remove("ignitia-hero-section-nav-overlay-open");
  gsap.to(menuOverlay, {
    opacity: 0,
    duration: 0.5,
    onComplete: () => {
      menuOverlay.setAttribute("aria-hidden", "true");
      menuOverlay.style.pointerEvents = "none";
      isAnimating = false;
    }
  });
  menuTogglerText.textContent = "Menu";
}
  });

  const menuItems = document.querySelectorAll(".ignitia-hero-section-nav-item-link");

  menuItems.forEach((item) =>{
    item.addEventListener("mouseenter", () => {
        gsap.to(item,{
            backgroundSize: "100% 100%",
            duration: 0.85,
            ease: "power2.out",
            overwrite: true,
        });
    });

    item.addEventListener("mouseleave", () =>{
        gsap.to(item,{
            backgroundSize: "0% 100%",
            duration: 0.25,
            ease: "power2.out",
            overwrite: true,
        });
    });
  });

  const config ={
    canvasBG: "#1a1a1a",
    modelPath:"finite_flame.glb",
    metalness: 0.1,           // changed from 0.55
    roughness: 0.6,           // changed from 0.75
    baseZoom:0.99,
    baseCamPosX: window.innerWidth < 1000 ? 0 : -0.2,
    baseCamPosY: 0,
    baseCamPosZ: 0,
    baseRotationX: 0,
    baseRotationY: 0,
    baseRotationZ: 0,
    ambientIntensity: 0.15,   // changed from 0.25
    keyIntensity: 1.8,        // changed from 0.5
    keyPosX: 0,               // changed from 2.5 (centered spotlight)
    keyPosY: 10,
    keyPosZ: 10,
    fillIntensity: 0.2,       // changed from 1.5
    fillPosX: -5,
    fillPosY: 2.5,
    fillPosZ: -2.5,
    rimIntensity: 0.3,        // changed from 2.5
    rimPosX: -7.5,
    rimPosY: 5,
    rimPosZ: 0,
    topIntensity: 1.5,        // changed from 0.5
    topPosX:0,
    topPosY:15,
    topPosZ:0,
    cursorLightEnabled: true,
    cursorLightIntensity: 5.0,
    cursorLightColor: 0xffffff,
    cursorLightDistance: 7.5,
    cursorLightDecay: 2,
    cursorLightPosZ: 1,
    cursorLightSmoothness: 0.5,
    cursorLightScale: 1,
    parallaxSenstivityX: 0.25,
    parallaxSenstivityY: 0.05,
  };

const scene = new THREE.Scene();
scene.background = new THREE.Color(config.canvasBG);
const camera = new THREE.PerspectiveCamera(
60,
window.innerWidth / window.innerHeight,
0.1,
1000
);
const canvas = document.querySelector(".ignitia-hero-section-nav-canvas");
const renderer = new THREE.WebGLRenderer({
canvas,
antialias: true,
});
renderer.setSize(window.innerWidth, window.innerHeight);
renderer.setPixelRatio (Math.min(window.devicePixelRatio, 2));
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.PCFSoftShadowMap;
renderer.outputEncoding = THREE.SRGBEncoding;
renderer.toneMapping =   THREE. ACESFilmicToneMapping;
renderer.toneMappingExposure = 1.1;   // changed from 1.0

  renderer.shadowMap.type  = THREE.PCFSoftShadowMap;
renderer.outputEncoding = THREE.SRGBEncoding;
renderer. toneMapping = THREE.ACESFilmicToneMapping;
renderer.toneMappingExposure = 1.1;   // changed from 1.0
const ambientLight = new THREE.AmbientLight(
   0xffffff,
   config.ambientIntensity);
scene.add(ambientLight);



const keyLight = new THREE.DirectionalLight(0xffffff, config.keyIntensity);
keyLight.position.set(config.keyPosX, config.keyPosY, config.keyPosZ);
keyLight.castShadow = true;
keyLight.shadow.mapSize.width = 4096;
keyLight.shadow.mapSize.height = 4096;
keyLight.shadow.camera.near = 0.1;
keyLight.shadow.camera.far = 100;
keyLight.shadow.bias = 0.00005;
keyLight.shadow.normalBias = 0.05;
scene.add(keyLight);

const fillLight= new THREE.DirectionalLight(0xffffff, config. fillIntensity);
fillLight.position.set(config.fillPosX, config.fillPosY, config.fillPosZ); scene.add(fillLight);
const rimLight = new THREE.DirectionalLight(0xffffff, config.rimIntensity); rimLight.position.set(config.rimPosX, config.rimPosY, config.rimPosZ);
scene.add(rimLight);
const toplight = new THREE.DirectionalLight(0xffffff, config.topIntensity);
toplight.position.set(config.topPosX, config.topPosY, config.topPosZ);
scene.add(toplight);


const loader = new GLTFLoader();
let model;
let modelCenter = new THREE.Vector3();

loader.load(config.modelPath, (gltf) => {
    model = gltf.scene;

    model.traverse((node) =>{
        if (node.isMesh){
            node.castShadow=true;
            node.receiveShadow = true;

            if (node.material) {
                node.material.metalness = config.metalness;
                node.material.roughness = config.roughness;
                node.material.color = new THREE.Color(0x999999); // soft muted white
                node.material.needsUpdate = true;
            }
        }
    });
    const box = new THREE.Box3().setFromObject(model);
    modelCenter = box.getCenter (new THREE.Vector3());
    const size = box.getSize(new THREE.Vector3());


    model.position.set(
    -modelCenter.x + config.baseCamPosX,
    -modelCenter.y + config.baseCamPosY,
    -modelCenter.z + config.baseCamPosZ
     );


     model.rotation.set(
     config.baseRotationX,
     config.baseRotationY,
     config.baseRotationZ
     );

     const maxDim = Math.max(size.x,size.y,size.z);
     camera.position.z=maxDim * config.baseZoom;
     camera.lookAt(0,0,0);

     scene.add(model);
   });
    

   window.addEventListener("resize", () => {
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(window.innerWidth, window.innerHeight);

    config.baseCamPosX= window.innerWidth < 1000 ? 0 : -0.75;
    if (model) {
        model.position.set(
            -modelCenter.x + config.baseCamPosX,
            -modelCenter.y + config.baseCamPosY,
            -modelCenter.z + config.baseCamPosZ,
        );
    }
   });


   let mouseX = 0;
   let mouseY = 0;
   let targetRotationX = 0;
   let targetRotationY = 0;
   let currentRotationX = 0;
   let currentRotationY = 0;

   document.addEventListener("mousemove",(event) =>{
     mouseX = (event.clientX / window.innerWidth) * 2-1;
     mouseY = -(event.clientY / window.innerHeight) * 2+1;

   });



   const cursorLight = new THREE.PointLight(
    config.cursorLightColor,
    config.cursorLightIntensity,
    config.cursorLightDistance,
    config.cursorLightDecay
   );

   cursorLight.position.set(0, 0, config.cursorLightPosZ);
   cursorLight.visible = config.cursorLightEnabled;
   scene.add(cursorLight);


   let cursorLightTargetX = 0;
   let cursorLightTargetY = 0;

   document.addEventListener("mousemove", (event) =>{
    mouseX = (event.clientX / window.innerWidth) * 2 - 1;
    mouseY = (event.clientY / window.innerHeight) * 2 + 1;

    cursorLightTargetX = mouseX * config.cursorLightScale;
    cursorLightTargetY = mouseY * config.cursorLightScale;
   });


   function animate(){
    requestAnimationFrame(animate);

    if (model){
        targetRotationY = mouseX * config.parallaxSenstivityX;
        targetRotationX = mouseY * config.parallaxSenstivityY;

        currentRotationX += (targetRotationX - currentRotationX) * 0.05;
        currentRotationY += (targetRotationY - currentRotationY) * 0.05;

        model.rotation.x = config.baseRotationX + currentRotationX;
        model.rotation.y = config.baseRotationY + currentRotationY;
        model.rotation.z = config.baseRotationZ;
    }

    cursorLight.position.x += (cursorLightTargetX - cursorLight.position.x) * config.cursorLightSmoothness;
    cursorLight.position.y += (cursorLightTargetY - cursorLight.position.y) * config.cursorLightSmoothness;

    renderer.render(scene, camera);

   }

   animate();
});