
import * as THREE from 'three';

export function createGeometry(scene) {

    // 1. FLOOR
    const floorGeometry = new THREE.PlaneGeometry(30, 30);

    const floorMaterial = new THREE.MeshStandardMaterial({
        color: 0x777777,
        roughness: 0.8,
        metalness: 0.1
    });

    const floor = new THREE.Mesh(
        floorGeometry,
        floorMaterial
    );

    floor.rotation.x = -Math.PI / 2;
    floor.position.set(0, 0, 0);
    floor.name = 'floor';
    floor.receiveShadow = true;

    scene.add(floor);


    // 2. BLUE CUBE
    const cubeGeometry = new THREE.BoxGeometry(2, 2, 2);

    const cubeMaterial = new THREE.MeshStandardMaterial({
        color: 0x1565c0,
        roughness: 0.5
    });

    const cube = new THREE.Mesh(
        cubeGeometry,
        cubeMaterial
    );

    cube.position.set(-3, 1, 0);
    cube.name = 'cube';
    cube.castShadow = true;
    cube.receiveShadow = true;

    scene.add(cube);


    // 3. RED SPHERE
    const sphereGeometry = new THREE.SphereGeometry(
        1,
        48,
        48
    );

    const sphereMaterial = new THREE.MeshStandardMaterial({
        color: 0xe53935,
        roughness: 0.4
    });

    const sphere = new THREE.Mesh(
        sphereGeometry,
        sphereMaterial
    );

    sphere.position.set(0, 1, 0);
    sphere.name = 'sphere';
    sphere.castShadow = true;
    sphere.receiveShadow = true;

    scene.add(sphere);


    // 4. REFLECTIVE SPHERE
    const reflectiveGeometry = new THREE.SphereGeometry(
        1,
        48,
        48
    );

    const reflectiveMaterial = new THREE.MeshStandardMaterial({
        color: 0xffffff,
        metalness: 1,
        roughness: 0.05
    });

    const reflectiveSphere = new THREE.Mesh(
        reflectiveGeometry,
        reflectiveMaterial
    );

    reflectiveSphere.position.set(3, 1, 0);
    reflectiveSphere.name = 'reflectiveSphere';
    reflectiveSphere.castShadow = true;
    reflectiveSphere.receiveShadow = true;

    scene.add(reflectiveSphere);


    // Return objects so other members can use them
    return {
        floor,
        cube,
        sphere,
        reflectiveSphere
    };
}
