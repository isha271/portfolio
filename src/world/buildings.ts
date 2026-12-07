import * as THREE from 'three';
import { BUILDING_COUNT, BUILDING_RADIUS, LABEL_HEIGHTS, PALETTE } from './constants';
import {
  addBox,
  addCone,
  addCylinder,
  addGlowSprite,
  addMesh,
  addSphere,
  CORAL_GLOW,
  type GlowSpriteRef,
} from './materials';

export interface BuildingEntry {
  group: THREE.Group;
  angle: number;
  labelY: number;
  ring: THREE.Mesh;
  spinner?: THREE.Object3D;
  spinAxis: 'y' | 'z';
  spinSpeed: number;
  led?: THREE.Mesh;
  floaters: Array<{ obj: THREE.Object3D; baseY: number; phase: number; amp: number }>;
}

export interface WorldBuildings {
  stops: THREE.Group[];
  buildings: BuildingEntry[];
  pickables: THREE.Mesh[];
  windowMaterials: THREE.MeshStandardMaterial[];
}

function buildLab(group: THREE.Group, entry: BuildingEntry): void {
  addBox(group, 3.2, 1.6, 2.4, PALETTE.cream, 0, 0.8, 0);
  addBox(group, 3.5, 0.18, 2.7, PALETTE.navy, 0, 1.7, 0);
  addBox(group, 2.4, 0.5, 0.05, PALETTE.glass, 0.2, 1.05, 1.22);
  addBox(group, 0.5, 0.9, 0.05, PALETTE.coral, -1.1, 0.45, 1.22);
  addCylinder(group, 0.06, 0.06, 1.7, PALETTE.navy, 1, 2.6, -0.5, 6);

  const dish = addMesh(group, new THREE.ConeGeometry(0.55, 0.3, 14), PALETTE.cream, 1, 3.5, -0.5);
  dish.rotation.x = -2.3;

  const led = addSphere(group, 0.12, PALETTE.coral, 1, 3.0, -0.5, CORAL_GLOW);
  entry.led = led;

  const solarPanel = addBox(group, 1.5, 0.06, 1, PALETTE.navy, -2.3, 0.55, 0.5);
  solarPanel.rotation.x = -0.5;
  addCylinder(group, 0.05, 0.05, 0.5, PALETTE.slate, -2.3, 0.25, 0.6, 6);

  // Floating holographic NIR-PPG sensor halo above the lab
  const holoRing = new THREE.Mesh(
    new THREE.TorusGeometry(0.7, 0.03, 8, 32),
    new THREE.MeshBasicMaterial({ color: 0x45d1a6, transparent: true, opacity: 0.72 })
  );
  holoRing.position.set(-0.6, 2.55, 0.3);
  holoRing.rotation.x = Math.PI / 2.4;
  group.add(holoRing);
  entry.floaters.push({ obj: holoRing, baseY: 2.55, phase: 0.4, amp: 0.1 });
}

function buildCitadel(group: THREE.Group, entry: BuildingEntry): void {
  // Zero-trust AegisTrace security citadel: octagonal base + twin glass telemetry fins + hash-chain beacon
  addCylinder(group, 1.85, 2.05, 0.35, PALETTE.navy, 0, 0.18, 0, 8);
  addCylinder(group, 1.35, 1.5, 2.1, PALETTE.slate, 0, 1.4, 0, 8);
  addCylinder(group, 1.48, 1.48, 0.22, PALETTE.cream, 0, 2.52, 0, 8);

  // Glowing HMAC-SHA256 shield ring & security core
  addBox(group, 0.65, 1.1, 0.06, PALETTE.glass, -0.55, 1.4, 1.38);
  addBox(group, 0.65, 1.1, 0.06, PALETTE.glass, 0.55, 1.4, 1.38);
  addBox(group, 0.52, 0.95, 0.08, PALETTE.coral, 0, 0.65, 1.42);

  const shieldRing = new THREE.Mesh(
    new THREE.TorusGeometry(0.95, 0.055, 8, 32),
    new THREE.MeshBasicMaterial({ color: 0x58d5ff, transparent: true, opacity: 0.85 })
  );
  shieldRing.position.set(0, 3.05, 0);
  shieldRing.rotation.x = Math.PI / 2;
  group.add(shieldRing);
  entry.floaters.push({ obj: shieldRing, baseY: 3.05, phase: 0.2, amp: 0.12 });

  // Hash-chain audit blocks orbiting the spire
  const chainOrbit = new THREE.Group();
  chainOrbit.position.set(0, 3.65, 0);
  [0x58d5ff, PALETTE.gold, PALETTE.mint, PALETTE.coral].forEach((col, idx) => {
    const a = (idx / 4) * Math.PI * 2;
    addBox(chainOrbit, 0.22, 0.22, 0.22, col, Math.cos(a) * 0.95, 0, Math.sin(a) * 0.95);
  });
  group.add(chainOrbit);
  entry.spinner = chainOrbit;
  entry.spinAxis = 'y';
  entry.spinSpeed = 0.85;

  addCylinder(group, 0.14, 0.22, 1.1, PALETTE.navy, 0, 3.2, 0, 8);
  entry.led = addSphere(group, 0.16, 0x58d5ff, 0, 3.9, 0, {
    emissive: 0x58d5ff,
    emissiveIntensity: 0.85,
  });
}

function buildFoundry(group: THREE.Group, entry: BuildingEntry): void {
  // DocumentPro 6-agent self-healing AI foundry: twin-wing glass & navy hub + 6 orbiting agent nodes
  addBox(group, 3.3, 0.24, 2.5, PALETTE.sand, 0, 0.12, 0);
  addBox(group, 2.9, 1.85, 2.1, PALETTE.cream, 0, 1.16, 0);
  addBox(group, 3.1, 0.2, 2.3, PALETTE.navy, 0, 2.18, 0);
  addBox(group, 1.5, 0.95, 1.35, PALETTE.slate, 0, 2.75, -0.1);

  // Panoramic lit glass bays
  addBox(group, 2.2, 0.8, 0.06, PALETTE.glass, 0, 1.2, 1.07);
  addBox(group, 1.1, 0.48, 0.06, PALETTE.glass, 0, 2.75, 0.6);

  // 6-agent orbiting ring above the core
  const agentRing = new THREE.Group();
  agentRing.position.set(0, 3.8, 0);
  const agentColors = [0x8be9a8, 0x58d5ff, PALETTE.gold, PALETTE.coral, PALETTE.mint, PALETTE.cream];
  agentColors.forEach((col, idx) => {
    const a = (idx / 6) * Math.PI * 2;
    addSphere(agentRing, 0.13, col, Math.cos(a) * 1.1, 0, Math.sin(a) * 1.1, {
      emissive: col,
      emissiveIntensity: 0.55,
    });
  });
  group.add(agentRing);
  entry.spinner = agentRing;
  entry.spinAxis = 'y';
  entry.spinSpeed = 0.75;

  const core = addSphere(group, 0.24, 0x8be9a8, 0, 3.8, 0, {
    emissive: 0x8be9a8,
    emissiveIntensity: 0.65,
  });
  entry.floaters.push({ obj: core, baseY: 3.8, phase: 0.9, amp: 0.1 });
}

function buildLibrary(group: THREE.Group, entry: BuildingEntry): void {
  addBox(group, 3.2, 0.25, 2.8, PALETTE.sand, 0, 0.12, 0);
  addBox(group, 2.6, 2.8, 2.2, PALETTE.cream, 0, 1.65, -0.2);

  [-1.05, -0.35, 0.35, 1.05].forEach((x) => {
    addCylinder(group, 0.14, 0.14, 2.8, PALETTE.cream, x, 1.65, 1.1, 12);
  });

  addBox(group, 3, 0.25, 0.7, PALETTE.cream, 0, 3.15, 1.1);
  const roof = addCone(group, 2.1, 0.9, PALETTE.navy, 0, 3.75, -0.1, 4);
  roof.rotation.y = Math.PI / 4;

  addBox(group, 0.55, 0.9, 0.05, PALETTE.glass, -0.8, 1.9, 0.92);
  addBox(group, 0.55, 0.9, 0.05, PALETTE.glass, 0.8, 1.9, 0.92);

  addBox(group, 0.9, 0.22, 0.6, PALETTE.coral, -2.1, 0.35, 0.9);
  addBox(group, 0.9, 0.22, 0.6, PALETTE.gold, -2.1, 0.57, 0.9);
  addBox(group, 0.9, 0.22, 0.6, PALETTE.mint, -2.1, 0.79, 0.9);

  // Orbiting RAG vector-embedding nodes above pediment
  const orbit = new THREE.Group();
  orbit.position.set(0, 4.45, 0);
  [PALETTE.coral, PALETTE.gold, PALETTE.mint].forEach((col, idx) => {
    const a = (idx / 3) * Math.PI * 2;
    addSphere(orbit, 0.11, col, Math.cos(a) * 0.9, 0, Math.sin(a) * 0.9, {
      emissive: col,
      emissiveIntensity: 0.45,
    });
  });
  group.add(orbit);
  entry.spinner = orbit;
  entry.spinAxis = 'y';
  entry.spinSpeed = 0.7;
}

function buildVault(group: THREE.Group, entry: BuildingEntry): void {
  addBox(group, 2.6, 2.2, 2.4, PALETTE.slate, 0, 1.1, 0);
  addBox(group, 2.8, 0.2, 2.6, PALETTE.cream, 0, 2.3, 0);
  addMesh(group, new THREE.TorusGeometry(0.72, 0.1, 8, 26), PALETTE.coral, 0, 1.1, 1.22);

  const doorPlate = addCylinder(group, 0.62, 0.62, 0.08, PALETTE.cream, 0, 1.1, 1.2, 24);
  doorPlate.rotation.x = Math.PI / 2;

  const wheel = new THREE.Group();
  wheel.position.set(0, 1.1, 1.28);
  for (let k = 0; k < 3; k++) {
    const spoke = addBox(wheel, 0.08, 0.6, 0.06, PALETTE.navy, 0, 0, 0);
    spoke.rotation.z = (k * Math.PI) / 3;
  }
  group.add(wheel);
  entry.spinner = wheel;
  entry.spinAxis = 'z';
  entry.spinSpeed = 0.7;

  addBox(group, 0.7, 0.7, 0.7, PALETTE.gold, -1.9, 0.35, 0.7);
  const rotatedCube = addBox(group, 0.5, 0.5, 0.5, PALETTE.mint, -1.9, 0.95, 0.7);
  rotatedCube.rotation.y = 0.5;
  addBox(group, 0.6, 0.6, 0.6, PALETTE.gold, 1.9, 0.3, 0.9);

  // Floating encrypted prism crystal
  const crystal = addMesh(
    group,
    new THREE.OctahedronGeometry(0.28, 0),
    PALETTE.mint,
    0,
    2.95,
    0,
    { emissive: PALETTE.mint, emissiveIntensity: 0.45 }
  );
  entry.floaters.push({ obj: crystal, baseY: 2.95, phase: 1.3, amp: 0.12 });
}

function buildStudio(group: THREE.Group, entry: BuildingEntry): void {
  addBox(group, 2.6, 1.4, 2, 0xd9cdb8, 0, 0.7, 0);
  const r1 = addBox(group, 1.7, 0.12, 2.4, PALETTE.navy, -0.72, 1.75, 0);
  r1.rotation.z = 0.5;
  const r2 = addBox(group, 1.7, 0.12, 2.4, PALETTE.navy, 0.72, 1.75, 0);
  r2.rotation.z = -0.5;
  addBox(group, 1, 1, 0.05, PALETTE.coral, 0.4, 0.5, 1.02);

  [-0.38, 0.38].forEach((x) => {
    const leg = addBox(group, 0.07, 1.7, 0.07, PALETTE.wood, x, 0.85, 1.9);
    leg.rotation.z = x * 0.18;
  });
  addBox(group, 0.95, 0.75, 0.06, PALETTE.cream, 0, 1.25, 1.85);
  addBox(group, 0.3, 0.25, 0.07, PALETTE.coral, -0.2, 1.35, 1.87);
  addBox(group, 0.35, 0.3, 0.07, PALETTE.glass, 0.2, 1.15, 1.87);

  addSphere(group, 0.1, PALETTE.coral, 1.5, 0.1, 1.7);
  addSphere(group, 0.1, PALETTE.gold, 1.75, 0.1, 1.5);
  addSphere(group, 0.1, PALETTE.mint, 1.3, 0.1, 1.45);

  const prism = addMesh(group, new THREE.DodecahedronGeometry(0.28, 0), PALETTE.coral, 0, 2.85, 0, {
    emissive: PALETTE.coral,
    emissiveIntensity: 0.25,
  });
  entry.floaters.push({ obj: prism, baseY: 2.85, phase: 2.1, amp: 0.14 });
}

function buildWorkshop(group: THREE.Group, entry: BuildingEntry): void {
  addBox(group, 2.6, 1.4, 2, 0xd9cdb8, 0, 0.7, 0);
  const r1 = addBox(group, 1.7, 0.12, 2.4, PALETTE.navy, -0.72, 1.75, 0);
  r1.rotation.z = 0.5;
  const r2 = addBox(group, 1.7, 0.12, 2.4, PALETTE.navy, 0.72, 1.75, 0);
  r2.rotation.z = -0.5;
  addBox(group, 1, 1, 0.05, PALETTE.coral, 0.4, 0.5, 1.02);

  const gear = new THREE.Group();
  gear.position.set(-2, 1.4, 0.4);
  addMesh(gear, new THREE.TorusGeometry(0.6, 0.14, 8, 16), PALETTE.gold, 0, 0, 0);
  for (let k = 0; k < 8; k++) {
    const a = (k / 8) * Math.PI * 2;
    const tooth = addBox(
      gear,
      0.2,
      0.28,
      0.28,
      PALETTE.gold,
      Math.cos(a) * 0.75,
      Math.sin(a) * 0.75,
      0
    );
    tooth.rotation.z = a;
  }
  group.add(gear);
  entry.spinner = gear;
  entry.spinAxis = 'z';
  entry.spinSpeed = 0.7;

  addCylinder(group, 0.06, 0.06, 1.4, PALETTE.slate, -2, 0.7, 0.4, 6);
}

function buildCampus(group: THREE.Group, entry: BuildingEntry): void {
  addBox(group, 3.6, 1.8, 2.2, 0xf0e6d2, -0.3, 0.9, 0);
  addBox(group, 3.8, 0.2, 2.4, PALETTE.navy, -0.3, 1.9, 0);
  addCylinder(group, 0.7, 0.7, 3.2, PALETTE.cream, 1.5, 1.6, -0.4, 16);
  addCone(group, 0.9, 0.9, PALETTE.coral, 1.5, 3.65, -0.4, 16);

  const clockFace = addCylinder(group, 0.35, 0.35, 0.06, PALETTE.gold, 1.5, 2.7, 0.4, 20);
  clockFace.rotation.x = Math.PI / 2;

  [-1.5, -0.7, 0.1].forEach((x) => {
    addBox(group, 0.4, 0.65, 0.05, PALETTE.glass, x, 1.05, 1.12);
  });

  addCylinder(group, 0.03, 0.03, 2.2, PALETTE.navy, -1.8, 2.9, 0, 6);
  const flag = addBox(group, 0.7, 0.4, 0.03, PALETTE.coral, -1.45, 3.7, 0);
  entry.floaters.push({ obj: flag, baseY: 3.7, phase: 0.9, amp: 0.04 });
}

function buildLighthouse(group: THREE.Group, entry: BuildingEntry): void {
  addCylinder(group, 0.8, 1.15, 3.2, PALETTE.cream, 0, 1.6, 0, 18);
  addCylinder(group, 0.9, 0.98, 0.5, PALETTE.coral, 0, 1.1, 0, 18);
  addCylinder(group, 0.8, 0.86, 0.5, PALETTE.coral, 0, 2.3, 0, 18);
  addCylinder(group, 1.05, 1.05, 0.15, PALETTE.navy, 0, 3.25, 0, 18);
  addCylinder(group, 0.5, 0.5, 0.8, 0xfff2b0, 0, 3.7, 0, 12, {
    emissive: 0xffd77a,
    emissiveIntensity: 0.8,
  });
  addCone(group, 0.7, 0.6, PALETTE.coral, 0, 4.4, 0, 12);

  const beamGroup = new THREE.Group();
  beamGroup.position.y = 3.7;
  const beam = addBox(beamGroup, 6.4, 0.22, 0.65, 0xffe08a, 3.5, 0, 0, {
    emissive: 0xffd77a,
    emissiveIntensity: 0.75,
    transparent: true,
    opacity: 0.32,
  });
  beam.castShadow = false;
  group.add(beamGroup);
  entry.spinner = beamGroup;
  entry.spinAxis = 'y';
  entry.spinSpeed = 1.1;

  addBox(group, 0.6, 0.9, 0.05, PALETTE.navy, 0, 0.45, 1.1);
}

// Note: studio & workshop in original HTML had slightly swapped index B[3]/B[4] — wait! Let's check!
// In the original HTML:
// i=0 -> Lab (dish, solar panel) -> STOPS[1] = 'lab'
// i=1 -> Library (pillars, books) -> STOPS[2] = 'library'
// i=2 -> Vault (combination wheel, gold cubes) -> STOPS[3] = 'vault'
// i=3 -> Studio (easel, paint dots) -> STOPS[4] = 'studio'
// i=4 -> Workshop (A-frame + gear) -> STOPS[5] = 'workshop'
// i=5 -> Campus (clock tower, flag) -> STOPS[6] = 'campus'
// i=6 -> Lighthouse (striped tower + beam) -> STOPS[7] = 'lighthouse'
// Perfect! Our builders match STOPS[1..7] 1-to-1!

const BUILDERS: Array<(g: THREE.Group, e: BuildingEntry) => void> = [
  buildLab,
  buildCitadel,
  buildFoundry,
  buildLibrary,
  buildVault,
  buildStudio,
  buildWorkshop,
  buildCampus,
  buildLighthouse,
];

export function createWorldBuildings(
  island: THREE.Group,
  glowTexture: THREE.Texture,
  glowRegistry: GlowSpriteRef[]
): WorldBuildings {
  const stops: THREE.Group[] = [];
  const buildings: BuildingEntry[] = [];
  const pickables: THREE.Mesh[] = [];
  const windowMaterials: THREE.MeshStandardMaterial[] = [];

  for (let i = 0; i < BUILDING_COUNT; i++) {
    const angle = (i / BUILDING_COUNT) * Math.PI * 2 - Math.PI / 2 + 0.45;
    const group = new THREE.Group();
    group.position.set(Math.cos(angle) * BUILDING_RADIUS, 0, Math.sin(angle) * BUILDING_RADIUS);

    const ring = new THREE.Mesh(
      new THREE.TorusGeometry(2.7, 0.05, 6, 48),
      new THREE.MeshBasicMaterial({ color: PALETTE.coral, transparent: true, opacity: 0 })
    );
    ring.rotation.x = Math.PI / 2;
    ring.position.y = 0.06;

    const entry: BuildingEntry = {
      group,
      angle,
      labelY: LABEL_HEIGHTS[i],
      ring,
      spinAxis: 'y',
      spinSpeed: 0.7,
      floaters: [],
    };

    BUILDERS[i](group, entry);
    group.lookAt(0, 0, 0);
    group.add(ring);

    group.traverse((obj) => {
      if (obj instanceof THREE.Mesh && obj !== ring) {
        obj.userData.stopIndex = i + 1;
        pickables.push(obj);
        const mat = obj.material;
        if (mat instanceof THREE.MeshStandardMaterial && mat.color.getHex() === PALETTE.glass) {
          mat.emissive = new THREE.Color(0xffd27a);
          mat.emissiveIntensity = 0;
          windowMaterials.push(mat);
        }
      }
    });

    island.add(group);
    stops[i + 1] = group;
    buildings.push(entry);
  }

  // Welcome signpost at center (index 0)
  const signpost = new THREE.Group();
  addCylinder(signpost, 0.07, 0.09, 2.6, PALETTE.wood, 0, 1.3, 0, 6);
  for (let i = 0; i < BUILDING_COUNT; i++) {
    const a = buildings[i].angle;
    const board = addBox(
      signpost,
      1.1,
      0.2,
      0.07,
      i % 2 ? PALETTE.cream : PALETTE.sand,
      Math.cos(a) * 0.6,
      0.95 + i * 0.2,
      Math.sin(a) * 0.6
    );
    board.rotation.y = -a;
    const tip = addBox(
      signpost,
      0.16,
      0.16,
      0.08,
      PALETTE.coral,
      Math.cos(a) * 1.1,
      0.95 + i * 0.2,
      Math.sin(a) * 1.1
    );
    tip.rotation.y = -a;
  }
  addSphere(signpost, 0.12, PALETTE.coral, 0, 2.75, 0, CORAL_GLOW);
  signpost.traverse((obj) => {
    if (obj instanceof THREE.Mesh) {
      obj.userData.stopIndex = 0;
      pickables.push(obj);
    }
  });
  island.add(signpost);
  stops[0] = signpost;

  // Signature glow sprites
  addGlowSprite(stops[9], glowTexture, 0, 3.7, 0, 0xffd77a, 6.2, 0.25, 0.7, glowRegistry);
  addGlowSprite(stops[1], glowTexture, 1, 3, -0.5, 0xff5a3c, 1.3, 0.3, 0.6, glowRegistry);
  addGlowSprite(stops[2], glowTexture, 0, 3.9, 0, 0x58d5ff, 2.0, 0.2, 0.65, glowRegistry);
  addGlowSprite(stops[3], glowTexture, 0, 3.8, 0, 0x8be9a8, 2.0, 0.2, 0.65, glowRegistry);
  addGlowSprite(stops[5], glowTexture, 0, 1.1, 1.5, 0xff5a3c, 2.4, 0, 0.5, glowRegistry);

  return { stops, buildings, pickables, windowMaterials };
}
