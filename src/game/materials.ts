// One way to make a surface, so everything in the room takes the light alike:
// a lit colour, its own roughness and a little relief.
import * as THREE from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import type { Kit } from '../platform/kit/types';
import { grain } from './textures';

export interface Shop {
  cloth(colour: number): THREE.MeshStandardMaterial;
  smooth(colour: number, roughness?: number): THREE.MeshStandardMaterial;
  metal(colour: number): THREE.MeshStandardMaterial;
  printed(map: THREE.Texture, roughness?: number): THREE.MeshStandardMaterial;
}

export function openShop(kit: Kit): Shop {
  const weave = grain(kit, 3, 3, 3);
  const fine = grain(kit, 4, 1, 1);
  const kept = new Map<string, THREE.MeshStandardMaterial>();
  const make = (key: string, settings: THREE.MeshStandardMaterialParameters): THREE.MeshStandardMaterial => {
    const known = kept.get(key);
    if (known) return known;
    const material = new THREE.MeshStandardMaterial(settings);
    kept.set(key, material);
    return material;
  };
  return {
    cloth: (colour) => make(`c${colour}`, { color: colour, roughness: 0.92, bumpMap: weave, bumpScale: 1.2 }),
    smooth: (colour, roughness = 0.6) => make(`s${colour}-${roughness}`, { color: colour, roughness, bumpMap: fine, bumpScale: 0.35 }),
    metal: (colour) => make(`m${colour}`, { color: colour, roughness: 0.3, metalness: 0.85, bumpMap: fine, bumpScale: 0.2 }),
    printed: (map, roughness = 0.8) => new THREE.MeshStandardMaterial({ map, roughness, bumpMap: fine, bumpScale: 0.25 }),
  };
}

/** Adds a mesh to a parent at a place, casting and taking shadow. */
export function put(parent: THREE.Object3D, geometry: THREE.BufferGeometry, material: THREE.Material | THREE.Material[], x = 0, y = 0, z = 0): THREE.Mesh {
  const mesh = new THREE.Mesh(geometry, material);
  mesh.position.set(x, y, z);
  mesh.castShadow = true;
  mesh.receiveShadow = true;
  parent.add(mesh);
  return mesh;
}

/**
 * Joins the still meshes that hang directly on a parent into one mesh for each
 * material, so a room full of small parts costs a few draw calls. Anything that
 * moves by itself is named in `moving` and left alone.
 */
export function fuse(parent: THREE.Object3D, moving: readonly THREE.Object3D[] = []): void {
  const piles = new Map<THREE.Material, THREE.Mesh[]>();
  for (const child of parent.children) {
    if (!(child instanceof THREE.Mesh) || child instanceof THREE.InstancedMesh || moving.includes(child)) continue;
    const mesh: THREE.Mesh = child;
    if (Array.isArray(mesh.material)) continue;
    const pile = piles.get(mesh.material);
    if (pile) pile.push(mesh); else piles.set(mesh.material, [mesh]);
  }
  for (const [material, pile] of piles) {
    if (pile.length < 2) continue;
    const parts = pile.map((mesh) => {
      mesh.updateMatrix();
      const part = mesh.geometry.index ? mesh.geometry.toNonIndexed() : mesh.geometry.clone();
      return part.applyMatrix4(mesh.matrix);
    });
    const joined = mergeGeometries(parts);
    put(parent, joined, material).castShadow = pile.some((mesh) => mesh.castShadow);
    parent.remove(...pile);
  }
}

const UP = new THREE.Vector3(0, 1, 0);
const along = new THREE.Vector3();

/** Stretches a cylinder one unit tall between two points: an arm, a leg, a string. */
export function stretch(limb: THREE.Mesh, from: THREE.Vector3, to: THREE.Vector3): void {
  along.subVectors(to, from);
  const length = Math.max(0.001, along.length());
  limb.position.copy(from).addScaledVector(along, 0.5);
  limb.quaternion.setFromUnitVectors(UP, along.multiplyScalar(1 / length));
  limb.scale.set(1, length, 1);
}
