
import * as THREE from 'three';

import { createScene } from './scene.js';
import { createGeometry } from './geometry.js';

// Create scene
const scene = createScene();

// Create objects
const objects = createGeometry(scene);

// Camera
const camera = new THREE.PerspectiveCamera(
    60,
    window.innerWidth / window.innerHeight,
    0.1,
    1000
);

camera.position.set(9, 7, 12);
camera.lookAt(0, 1, 0);

// Renderer
const renderer = new THREE.WebGLRenderer({
    antialias: true
});

renderer.setSize(window.innerWidth, window.innerHeight);
renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));

renderer.outputColorSpace = THREE.SRGBColorSpace;

renderer.domElement.id = 'three-canvas';

document.body.appendChild(renderer.domElement);

// TEMPORARY PREVIEW LIGHTING
// Member 4 will implement the final lighting module.
const ambientLight = new THREE.HemisphereLight(
    0xffffff,
    0x444455,
    2
);

scene.add(ambientLight);

const directionalLight = new THREE.DirectionalLight(
    0xffffff,
    3
);

directionalLight.position.set(-5, 10, 5);
scene.add(directionalLight);

// Animation loop
function animate() {
    requestAnimationFrame(animate);

    // Small rotation to make the geometry easier to inspect
    objects.cube.rotation.y += 0.003;
    objects.sphere.rotation.y += 0.002;

    renderer.render(scene, camera);
}

animate();

// Responsive window resizing
window.addEventListener('resize', () => {
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();

    renderer.setSize(window.innerWidth, window.innerHeight);
});
