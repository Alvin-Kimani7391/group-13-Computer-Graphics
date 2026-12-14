import * as THREE from 'three';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';

export function createEnvironment(renderer, scene, objects) {
    const pmremGenerator = new THREE.PMREMGenerator(renderer);
    const room = new RoomEnvironment();
    const environmentMap = pmremGenerator.fromScene(room, 0.04).texture;

    scene.environment = environmentMap;
    scene.environmentIntensity = 1;

    objects.reflectiveSphere.material.envMap = environmentMap;
    objects.reflectiveSphere.material.envMapIntensity = 1;
    objects.reflectiveSphere.material.needsUpdate = true;

    room.dispose();
    pmremGenerator.dispose();

    return {
        environmentMap,
        setEnvironmentEnabled(enabled) {
            scene.environment = enabled ? environmentMap : null;
            objects.reflectiveSphere.material.envMap = enabled ? environmentMap : null;
            objects.reflectiveSphere.material.needsUpdate = true;
        }
    };
}