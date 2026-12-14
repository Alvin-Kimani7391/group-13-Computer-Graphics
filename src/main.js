
import * as THREE from 'three';

import { createScene } from './scene.js';
import { createGeometry } from './geometry.js';
import { createCamera } from './camera.js';
import { createLighting } from './lighting.js';
import { createEnvironment } from './environment.js';
import { createControls } from './controls.js';
import { createUI } from './ui.js';
import { enableShadows } from './shadows.js';

// Create scene
const scene = createScene();

// Create objects
const objects = createGeometry(scene);

// Camera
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

const lights = createLighting(scene);
const objectsWithLight = {
    ...objects,
    directionalLight: lights.directionalLight
};

enableShadows(renderer, objectsWithLight);
const environment = createEnvironment(renderer, scene, objects);
const controls = createControls(camera, renderer);
createUI(objectsWithLight, environment);

// Animation loop
function animate() {
    requestAnimationFrame(animate);
    controls.update();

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
