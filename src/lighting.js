import * as THREE from 'three';

export const DEFAULT_LIGHT_POSITION = new THREE.Vector3(-5, 10, 5);

export function createLighting(scene) {
    const ambientLight = new THREE.HemisphereLight(0xffffff, 0x444455, 2);
    scene.add(ambientLight);

    const directionalLight = new THREE.DirectionalLight(0xffffff, 3);
    directionalLight.position.copy(DEFAULT_LIGHT_POSITION);
    directionalLight.target.position.set(0, 0, 0);

    scene.add(directionalLight);
    scene.add(directionalLight.target);

    return {
        ambientLight,
        directionalLight
    };
}

export function setLightPosition(directionalLight, x, y, z) {
    directionalLight.position.set(x, y, z);
}

export function resetLightPosition(directionalLight) {
    directionalLight.position.copy(DEFAULT_LIGHT_POSITION);
}

export function setLightIntensity(directionalLight, intensity) {
    directionalLight.intensity = intensity;
}

export function setLightColor(directionalLight, color) {
    directionalLight.color.set(color);
}