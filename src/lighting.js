import * as THREE from 'three';

export function createLighting(scene) {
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
    directionalLight.target.position.set(0, 0, 0);
    scene.add(directionalLight);
    scene.add(directionalLight.target);

    return {
        ambientLight,
        directionalLight
    };
}