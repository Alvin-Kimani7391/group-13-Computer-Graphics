import * as THREE from 'three';

export function createCamera() {
    const camera = new THREE.PerspectiveCamera(
        60,
        window.innerWidth / window.innerHeight,
        0.1,
        1000
    );

    camera.position.set(9, 7, 12);
    camera.lookAt(0, 1, 0);
    return camera;
}