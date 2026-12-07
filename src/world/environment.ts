import * as THREE from 'three';
import { BUILDING_COUNT, PALETTE } from './constants';
import {
  addCone,
  addCylinder,
  addGlowSprite,
  addMesh,
  addSphere,
  type GlowSpriteRef,
} from './materials';

export interface FloatingRock {
  mesh: THREE.Mesh;
  baseY: number;
  phase: number;
  speed: number;
}

export interface BirdAgent {
  group: THREE.Group;
  leftWing: THREE.Mesh;
  rightWing: THREE.Mesh;
  radius: number;
  height: number;
  speed: number;
  phase: number;
}

export interface WorldEnvironment {
  island: THREE.Group;
  clouds: THREE.Group;
  floaters: FloatingRock[];
  lampMaterials: THREE.MeshStandardMaterial[];
  stars: THREE.Points;
  moon: THREE.Mesh;
  fireflies: THREE.Points;
  fireflyBasePositions: Float32Array;
  birds: BirdAgent[];
  birdGroup: THREE.Group;
}

export function createEnvironment(
  scene: THREE.Scene,
  stops: THREE.Group[],
  glowTexture: THREE.Texture,
  glowRegistry: GlowSpriteRef[]
): WorldEnvironment {
  const island = new THREE.Group();
  scene.add(island);

  // Main plateau & cliff underside
  const grass = addMesh(
    island,
    new THREE.CylinderGeometry(14.5, 13.4, 1.4, 40),
    PALETTE.grass,
    0,
    -0.7,
    0
  );
  grass.castShadow = false;

  const cliff = addMesh(island, new THREE.ConeGeometry(13.4, 10.5, 10), PALETTE.rock, 0, -6.65, 0);
  cliff.rotation.x = Math.PI;

  const outerRing = addMesh(
    island,
    new THREE.RingGeometry(5.6, 6.5, 48),
    PALETTE.sand,
    0,
    0.02,
    0,
    { side: THREE.DoubleSide }
  );
  outerRing.rotation.x = -Math.PI / 2;
  outerRing.castShadow = false;

  const innerRing = addMesh(
    island,
    new THREE.RingGeometry(1.7, 2.4, 32),
    PALETTE.sand,
    0,
    0.03,
    0,
    { side: THREE.DoubleSide }
  );
  innerRing.rotation.x = -Math.PI / 2;
  innerRing.castShadow = false;

  // Deterministic PRNG so layout is always balanced & clean
  let seed = 7;
  const rnd = (): number => {
    seed = (seed * 16807) % 2147483647;
    return seed / 2147483647;
  };

  // Floating satellite rocks & tiny glowing crystals around the island underside
  const floaters: FloatingRock[] = [];
  for (let f = 0; f < 9; f++) {
    const angle = (f / 9) * Math.PI * 2 + rnd() * 0.4;
    const dist = 13.5 + rnd() * 5.5;
    const y = -2.2 - rnd() * 5.5;
    const rk = addMesh(
      island,
      new THREE.IcosahedronGeometry(0.45 + rnd() * 0.75, 0),
      f % 3 === 0 ? 0x6f778a : PALETTE.rock,
      Math.cos(angle) * dist,
      y,
      Math.sin(angle) * dist
    );
    floaters.push({ mesh: rk, baseY: y, phase: f * 1.1, speed: 0.8 + rnd() * 0.6 });
  }

  // Stylized trees with building clearance
  for (let t = 0; t < 46; t++) {
    const ang = rnd() * 6.283;
    const rr = 3 + rnd() * 9.3;
    const x = Math.cos(ang) * rr;
    const z = Math.sin(ang) * rr;
    let ok = rr > 2.8 && rr < 13.6 && !(rr > 5.3 && rr < 6.8);

    for (let q = 1; q <= BUILDING_COUNT && ok; q++) {
      const p = stops[q]?.position;
      if (p && Math.hypot(p.x - x, p.z - z) < 3.6) ok = false;
    }
    if (!ok) continue;

    const tg = new THREE.Group();
    tg.position.set(x, 0, z);
    const scale = 0.7 + rnd() * 0.7;
    tg.scale.setScalar(scale);
    addCylinder(tg, 0.1, 0.14, 0.7, PALETTE.wood, 0, 0.35, 0, 6);
    if (rnd() > 0.45) {
      addCone(tg, 0.7, 1.3, PALETTE.pine, 0, 1.3, 0, 7);
      addCone(tg, 0.5, 1.0, PALETTE.pine, 0, 2.0, 0, 7);
    } else {
      addSphere(tg, 0.75, PALETTE.leaf, 0, 1.3, 0);
    }
    island.add(tg);
  }

  // Promenade lamps
  const lampMaterials: THREE.MeshStandardMaterial[] = [];
  for (let l = 0; l < 12; l++) {
    const la = (l / 12) * Math.PI * 2 + 0.26;
    const lg = new THREE.Group();
    lg.position.set(Math.cos(la) * 6.05, 0, Math.sin(la) * 6.05);
    addCylinder(lg, 0.04, 0.05, 1.2, PALETTE.navy, 0, 0.6, 0, 6);
    const lm = addSphere(lg, 0.13, 0xffe3a0, 0, 1.28, 0, {
      emissive: 0xffc86b,
      emissiveIntensity: 0.2,
    });
    lampMaterials.push(lm.material as THREE.MeshStandardMaterial);
    addGlowSprite(lg, glowTexture, 0, 1.28, 0, 0xffc86b, 1.75, 0, 0.9, glowRegistry);
    island.add(lg);
  }

  // Drifting low-poly clouds
  const clouds = new THREE.Group();
  scene.add(clouds);
  for (let c = 0; c < 10; c++) {
    const cg = new THREE.Group();
    const count = 3 + ((rnd() * 3) | 0);
    for (let j = 0; j < count; j++) {
      const puff = new THREE.Mesh(
        new THREE.IcosahedronGeometry(1 + rnd() * 1.2, 1),
        new THREE.MeshStandardMaterial({
          color: 0xffffff,
          roughness: 1,
          flatShading: true,
          transparent: true,
          opacity: 0.9,
          fog: false,
        })
      );
      puff.position.set(j * 1.5 - count * 0.7, rnd() * 0.6, rnd());
      cg.add(puff);
    }
    const ca = rnd() * Math.PI * 2;
    const cr = 24 + rnd() * 22;
    cg.position.set(Math.cos(ca) * cr, 6.5 + rnd() * 10, Math.sin(ca) * cr);
    cg.scale.setScalar(1 + rnd());
    clouds.add(cg);
  }

  // Stars & Moon
  const starGeo = new THREE.BufferGeometry();
  const starCoords: number[] = [];
  for (let s = 0; s < 550; s++) {
    const th = Math.random() * Math.PI * 2;
    const ph = Math.acos(0.15 + Math.random() * 0.85);
    starCoords.push(
      160 * Math.sin(ph) * Math.cos(th),
      160 * Math.cos(ph),
      160 * Math.sin(ph) * Math.sin(th)
    );
  }
  starGeo.setAttribute('position', new THREE.Float32BufferAttribute(starCoords, 3));
  const stars = new THREE.Points(
    starGeo,
    new THREE.PointsMaterial({
      color: 0xffffff,
      size: 1.85,
      sizeAttenuation: false,
      transparent: true,
      opacity: 0,
      fog: false,
      depthWrite: false,
    })
  );
  scene.add(stars);

  const moon = new THREE.Mesh(
    new THREE.SphereGeometry(6, 20, 14),
    new THREE.MeshBasicMaterial({
      color: 0xfdf3dc,
      fog: false,
      transparent: true,
      opacity: 0,
    })
  );
  moon.position.set(-80, 60, -110);
  scene.add(moon);

  // Ambient fireflies / neural motes floating around the island
  const fireflyCount = 48;
  const fireflyPositions = new Float32Array(fireflyCount * 3);
  const fireflyBasePositions = new Float32Array(fireflyCount * 3);
  for (let i = 0; i < fireflyCount; i++) {
    const a = rnd() * Math.PI * 2;
    const r = 2.5 + rnd() * 9.5;
    const x = Math.cos(a) * r;
    const y = 0.7 + rnd() * 3.6;
    const z = Math.sin(a) * r;
    fireflyPositions[i * 3] = x;
    fireflyPositions[i * 3 + 1] = y;
    fireflyPositions[i * 3 + 2] = z;
    fireflyBasePositions[i * 3] = x;
    fireflyBasePositions[i * 3 + 1] = y;
    fireflyBasePositions[i * 3 + 2] = z;
  }
  const fireflyGeo = new THREE.BufferGeometry();
  fireflyGeo.setAttribute('position', new THREE.BufferAttribute(fireflyPositions, 3));
  const fireflies = new THREE.Points(
    fireflyGeo,
    new THREE.PointsMaterial({
      color: 0xffd77a,
      map: glowTexture,
      size: 0.45,
      transparent: true,
      opacity: 0.2,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    })
  );
  island.add(fireflies);

  // Flock of circling low-poly birds
  const birdGroup = new THREE.Group();
  scene.add(birdGroup);
  const birds: BirdAgent[] = [];
  const wingGeo = new THREE.BoxGeometry(0.32, 0.03, 0.14);
  const birdMat = new THREE.MeshBasicMaterial({
    color: 0xffffff,
    transparent: true,
    opacity: 0.9,
  });

  for (let b = 0; b < 5; b++) {
    const g = new THREE.Group();
    const lw = new THREE.Mesh(wingGeo, birdMat);
    lw.position.x = -0.16;
    const rw = new THREE.Mesh(wingGeo, birdMat);
    rw.position.x = 0.16;
    g.add(lw, rw);
    birdGroup.add(g);
    birds.push({
      group: g,
      leftWing: lw,
      rightWing: rw,
      radius: 11 + b * 2.1,
      height: 8.5 + (b % 3) * 1.4,
      speed: 0.28 + b * 0.03,
      phase: b * 1.3,
    });
  }

  return {
    island,
    clouds,
    floaters,
    lampMaterials,
    stars,
    moon,
    fireflies,
    fireflyBasePositions,
    birds,
    birdGroup,
  };
}
