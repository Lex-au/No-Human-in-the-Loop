// 3D viewer for the character model at the end of the transcript.
// Loaded only when the reader presses "Load the 3D model"; three.js is a local copy (assets/vendor/three, MIT).
import * as THREE from "three";
import { GLTFLoader } from "./vendor/three/examples/jsm/loaders/GLTFLoader.js";
import { OrbitControls } from "./vendor/three/examples/jsm/controls/OrbitControls.js";

export async function start(box) {
  const stage = box.querySelector(".m3d-stage");
  const status = box.querySelector(".m3d-status");
  const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
  renderer.toneMapping = THREE.NeutralToneMapping;
  stage.appendChild(renderer.domElement);

  const scene = new THREE.Scene();
  scene.add(new THREE.HemisphereLight(0xffffff, 0x3a3330, 1.6));
  const key = new THREE.DirectionalLight(0xffffff, 2.2); key.position.set(-1.5, 2.5, 2.5); scene.add(key);
  const rim = new THREE.DirectionalLight(0xffffff, 1.1); rim.position.set(2, 2, -2.5); scene.add(rim);

  const camera = new THREE.PerspectiveCamera(30, 1, 0.05, 50);
  const target = new THREE.Vector3(0, 0.87, 0);
  const homeDist = 3.9;
  const controls = new OrbitControls(camera, renderer.domElement);
  controls.target.copy(target);
  controls.enablePan = false;
  controls.enableZoom = false;          // zoom is on the buttons, so the wheel and swipes keep scrolling the page
  controls.minPolarAngle = Math.PI * 0.32;
  controls.maxPolarAngle = Math.PI * 0.62;
  controls.enableDamping = true;
  // Vertical swipes on a phone scroll the page; sideways swipes turn the model.
  renderer.domElement.style.touchAction = "pan-y";

  const home = () => { camera.position.set(0, target.y + 0.12, homeDist); controls.update(); };
  home();

  const size = () => {
    const w = stage.clientWidth, h = stage.clientHeight;
    renderer.setSize(w, h, false); camera.aspect = w / h; camera.updateProjectionMatrix();
  };
  size();
  new ResizeObserver(size).observe(stage);

  const gltf = await new GLTFLoader().loadAsync(box.dataset.model);
  scene.add(gltf.scene);

  // Closest view still shows from about the knees to the chest: no close-ups.
  const MIN = 1.7, MAX = 5.5;
  const zoom = (f) => {
    const off = camera.position.clone().sub(controls.target);
    off.setLength(THREE.MathUtils.clamp(off.length() * f, MIN, MAX));
    camera.position.copy(controls.target).add(off); controls.update();
  };
  box.querySelector('[data-m3d="in"]').addEventListener("click", () => zoom(0.8));
  box.querySelector('[data-m3d="out"]').addEventListener("click", () => zoom(1.25));
  box.querySelector('[data-m3d="reset"]').addEventListener("click", home);

  const loop = () => { controls.update(); renderer.render(scene, camera); };
  // Only draw while it's on screen.
  new IntersectionObserver((es) => renderer.setAnimationLoop(es[0].isIntersecting ? loop : null)).observe(stage);
  renderer.render(scene, camera);
  box.classList.add("live");
  status.textContent = "Drag sideways to turn her. Use the buttons to zoom.";
}
