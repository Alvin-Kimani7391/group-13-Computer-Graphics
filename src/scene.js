
import * as THREE from 'three';

export function createScene() {
    const scene = new THREE.Scene();

    // Background colour
    scene.background = new THREE.Color(0x172033);

    // Fog gives the scene depth
    scene.fog = new THREE.Fog(0x172033, 25, 60);

    return scene;
}
