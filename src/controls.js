import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import { INITIAL_CAMERA_POSITION, INITIAL_CAMERA_TARGET } from './camera.js';

export function createControls(camera, domElement) {
    const controls = new OrbitControls(camera, domElement);

    controls.target.set(...INITIAL_CAMERA_TARGET);
    controls.enableRotate = true;
    controls.enableZoom = true;
    controls.enablePan = true;

    controls.minDistance = 2;
    controls.maxDistance = 35;
    controls.maxPolarAngle = Math.PI / 2 - 0.03;

    controls.enableDamping = true;
    controls.dampingFactor = 0.05;

    controls.update();
    return controls;
}

export function resetCamera(camera, controls) {
    camera.position.set(...INITIAL_CAMERA_POSITION);
    controls.target.set(...INITIAL_CAMERA_TARGET);
    controls.update();
}
