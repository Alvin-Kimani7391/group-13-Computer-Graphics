import * as THREE from 'three';

export const INITIAL_CAMERA_POSITION = [9, 7, 12];
export const INITIAL_CAMERA_TARGET = [0, 1, 0];

export function createCamera() {
    const aspect = window.innerWidth / window.innerHeight;
    const camera = new THREE.PerspectiveCamera(60, aspect, 0.1, 1000);

    camera.position.set(...INITIAL_CAMERA_POSITION);
    camera.lookAt(...INITIAL_CAMERA_TARGET);

    return camera;
}
