// src/shadows.js
// Member 3 - Shadow Mapping Implementation
//
// Uses the objects created by geometry.js and the directional light created by
// lighting.js (passed in by main.js as objects.directionalLight).
// No geometry or lights are created here.

import * as THREE from 'three';

export const SHADOW_MAP_SIZE = 2048;

// Shadow camera half-extent. The floor is 30 x 30, so +/-15 covers all of it.
const SHADOW_EXTENT = 15;

// Remember what we configured so the toggle and helpers can reuse it.
let current = { renderer: null, objects: null, enabled: true };

/**
 * Configure real-time shadow mapping.
 * Required signature: enableShadows(renderer, objects)
 *
 * objects: { floor, cube, sphere, reflectiveSphere, directionalLight }
 */
export function enableShadows(renderer, objects) {
  const { floor, cube, sphere, reflectiveSphere, directionalLight } = objects;

  if (!directionalLight) {
    throw new Error(
      'shadows.js: objects.directionalLight is missing. Pass it from main.js: ' +
        'enableShadows(renderer, { ...objects, directionalLight: lights.directionalLight })'
    );
  }

  // 1. Renderer shadow map
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = pickShadowMapType();
  renderer.shadowMap.autoUpdate = true;

  // 2. Directional light is the shadow source (do NOT create another light)
  directionalLight.castShadow = true;
  directionalLight.shadow.mapSize.set(SHADOW_MAP_SIZE, SHADOW_MAP_SIZE);

  // 3. Shadow camera (orthographic for a directional light)
  const cam = directionalLight.shadow.camera;
  cam.left = -SHADOW_EXTENT;
  cam.right = SHADOW_EXTENT;
  cam.top = SHADOW_EXTENT;
  cam.bottom = -SHADOW_EXTENT;
  cam.near = 0.5;
  cam.far = 60; // light is ~12 units from the origin; leaves room when it is moved
  cam.updateProjectionMatrix();

  // 4. Fight shadow acne (see docs/shadow-theory.md):
  //    D_fragment > D_light(x, y) + bias  ->  shadowed
  directionalLight.shadow.bias = -0.0005;
  directionalLight.shadow.normalBias = 0.02;
  directionalLight.shadow.radius = 2; // edge softness (used by PCF-style filters)

  // 5. Casting and receiving
  setShadowFlags(floor, { cast: false, receive: true });
  setShadowFlags(cube, { cast: true, receive: true });
  setShadowFlags(sphere, { cast: true, receive: true });
  setShadowFlags(reflectiveSphere, { cast: true, receive: true });

  current = { renderer, objects, enabled: true };
  setShadowsEnabled(true);
}

/**
 * Switch shadows on or off. Use this from the UI checkbox.
 * Works after enableShadows() has been called.
 */
export function setShadowsEnabled(enabled) {
  const { renderer, objects } = current;
  if (!renderer || !objects) return;

  current.enabled = enabled;
  renderer.shadowMap.enabled = enabled;
  objects.directionalLight.castShadow = enabled;

  // Materials must be recompiled when the shadow map is toggled.
  for (const key of ['floor', 'cube', 'sphere', 'reflectiveSphere']) {
    const obj = objects[key];
    if (!obj) continue;
    for (const mat of [].concat(obj.material)) mat.needsUpdate = true;
  }
}

export function toggleShadows() {
  setShadowsEnabled(!current.enabled);
  return current.enabled;
}

export function areShadowsEnabled() {
  return current.enabled;
}

/**
 * Move the light (for the UI sliders and for light-position testing).
 * The shadow camera follows automatically because it is attached to the light.
 */
export function setLightPosition(x, y, z) {
  const light = current.objects?.directionalLight;
  if (!light) return;
  light.position.set(x, y, z);
  light.target.position.set(0, 0, 0);
  light.target.updateMatrixWorld();
}

/**
 * Optional: show the shadow camera frustum while debugging or testing.
 * Returns the helper; remove it with scene.remove(helper).
 */
export function addShadowDebugHelper(scene) {
  if (!current.objects?.directionalLight) return null;
  const helper = new THREE.CameraHelper(
    current.objects.directionalLight.shadow.camera
  );
  scene.add(helper);
  return helper;
}

/**
 * Positions used for the "test shadows under different light positions" task.
 * Cycle through them from the console or a UI button and record the results
 * in docs/testing.md.
 */
export const TEST_LIGHT_POSITIONS = [
  { name: 'Default', pos: [-5, 10, 5] },
  { name: 'High noon', pos: [0, 15, 0.01] },
  { name: 'Low sun, from left', pos: [-12, 4, 0] },
  { name: 'Low sun, from right', pos: [12, 4, 0] },
  { name: 'Behind objects', pos: [0, 8, -10] },
  { name: 'In front of objects', pos: [0, 8, 10] },
];

// ---------------------------------------------------------------------------

function setShadowFlags(mesh, { cast, receive }) {
  if (!mesh) return;
  mesh.castShadow = cast;
  mesh.receiveShadow = receive;
}

// PCFSoftShadowMap is deprecated in newer Three.js releases (r182+), where it
// falls back to PCFShadowMap with a console warning. Use it only where it is
// supported.
function pickShadowMapType() {
  const revision = parseInt(THREE.REVISION, 10);
  return revision >= 182 ? THREE.PCFShadowMap : THREE.PCFSoftShadowMap;
}