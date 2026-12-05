import * as THREE from 'three';
import { PALETTE } from './constants';

export interface GlowSpriteRef {
  sprite: THREE.Sprite;
  baseOpacity: number;
  nightBoost: number;
}

export function createStandardMat(
  color: number,
  overrides?: THREE.MeshStandardMaterialParameters
): THREE.MeshStandardMaterial {
  return new THREE.MeshStandardMaterial({
    color,
    roughness: 0.88,
    metalness: 0,
    flatShading: true,
    ...overrides,
  });
}

export function addMesh(
  parent: THREE.Object3D,
  geometry: THREE.BufferGeometry,
  color: number,
  x: number,
  y: number,
  z: number,
  overrides?: THREE.MeshStandardMaterialParameters
): THREE.Mesh {
  const mesh = new THREE.Mesh(geometry, createStandardMat(color, overrides));
  mesh.position.set(x, y, z);
  mesh.castShadow = true;
  mesh.receiveShadow = true;
  parent.add(mesh);
  return mesh;
}

export function addBox(
  parent: THREE.Object3D,
  w: number,
  h: number,
  d: number,
  color: number,
  x: number,
  y: number,
  z: number,
  overrides?: THREE.MeshStandardMaterialParameters
): THREE.Mesh {
  return addMesh(parent, new THREE.BoxGeometry(w, h, d), color, x, y, z, overrides);
}

export function addCylinder(
  parent: THREE.Object3D,
  rt: number,
  rb: number,
  h: number,
  color: number,
  x: number,
  y: number,
  z: number,
  segments = 14,
  overrides?: THREE.MeshStandardMaterialParameters
): THREE.Mesh {
  return addMesh(parent, new THREE.CylinderGeometry(rt, rb, h, segments), color, x, y, z, overrides);
}

export function addCone(
  parent: THREE.Object3D,
  r: number,
  h: number,
  color: number,
  x: number,
  y: number,
  z: number,
  segments = 8
): THREE.Mesh {
  return addMesh(parent, new THREE.ConeGeometry(r, h, segments), color, x, y, z);
}

export function addSphere(
  parent: THREE.Object3D,
  r: number,
  color: number,
  x: number,
  y: number,
  z: number,
  overrides?: THREE.MeshStandardMaterialParameters
): THREE.Mesh {
  return addMesh(parent, new THREE.SphereGeometry(r, 12, 10), color, x, y, z, overrides);
}

export function createGlowTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 64;
  canvas.height = 64;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    const grad = ctx.createRadialGradient(32, 32, 0, 32, 32, 32);
    grad.addColorStop(0, 'rgba(255,255,255,1)');
    grad.addColorStop(0.35, 'rgba(255,255,255,0.35)');
    grad.addColorStop(1, 'rgba(255,255,255,0)');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, 64, 64);
  }
  return new THREE.CanvasTexture(canvas);
}

export function addGlowSprite(
  parent: THREE.Object3D,
  texture: THREE.Texture,
  x: number,
  y: number,
  z: number,
  color: number,
  size: number,
  baseOpacity: number,
  nightBoost: number,
  registry: GlowSpriteRef[]
): THREE.Sprite {
  const sprite = new THREE.Sprite(
    new THREE.SpriteMaterial({
      map: texture,
      color,
      blending: THREE.AdditiveBlending,
      transparent: true,
      opacity: baseOpacity,
      depthWrite: false,
    })
  );
  sprite.position.set(x, y, z);
  sprite.scale.set(size, size, 1);
  parent.add(sprite);
  registry.push({ sprite, baseOpacity, nightBoost });
  return sprite;
}

export const CORAL_GLOW: THREE.MeshStandardMaterialParameters = {
  emissive: PALETTE.coral,
  emissiveIntensity: 0.9,
};
