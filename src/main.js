import * as THREE from 'three';

import { createScene } from './scene.js';
import { createGeometry } from './geometry.js';
import { createLighting } from './lighting.js';

const scene = createScene();

const objects = createGeometry(scene);

const camera = new THREE.PerspectiveCamera(
    60,
    window.innerWidth / window.innerHeight,
    0.1,
    1000
);

camera.position.set(9, 7, 12);
camera.lookAt(0, 1, 0);

const renderer = new THREE.WebGLRenderer({
    antialias: true
});

renderer.setSize(window.innerWidth, window.innerHeight);
renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));

renderer.outputColorSpace = THREE.SRGBColorSpace;

renderer.domElement.id = 'three-canvas';

document.body.appendChild(renderer.domElement);

const lights = createLighting(scene);

function animate() {
    requestAnimationFrame(animate);

    objects.cube.rotation.y += 0.003;
    objects.sphere.rotation.y += 0.002;

    renderer.render(scene, camera);
}

animate();

window.addEventListener('resize', () => {
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();

    renderer.setSize(window.innerWidth, window.innerHeight);
});