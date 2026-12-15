import * as THREE from 'three';

import { createScene } from './scene.js';
import { createGeometry } from './geometry.js';
import { createCamera } from './camera.js';
import { createControls } from './controls.js';
import { createLighting } from './lighting.js';

// Create scene
const scene = createScene();

// Create objects
const objects = createGeometry(scene);

// Create camera
const camera = createCamera();

// Renderer
const renderer = new THREE.WebGLRenderer({
    antialias: true
});

renderer.setSize(window.innerWidth, window.innerHeight);
renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
renderer.outputColorSpace = THREE.SRGBColorSpace;

renderer.domElement.id = 'three-canvas';
document.body.appendChild(renderer.domElement);

// Create camera controls
const controls = createControls(camera, renderer.domElement);

// Create lighting
const lights = createLighting(scene);

// Animation loop
function animate() {
    requestAnimationFrame(animate);

    controls.update();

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