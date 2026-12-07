import * as THREE from 'three';
import type { TimeOfDay } from '../types/portfolio';

export const PALETTE = {
  cream: 0xf4eee2,
  navy: 0x25304f,
  slate: 0x3b4668,
  coral: 0xff5a3c,
  sand: 0xe6d3ac,
  glass: 0x9fc9e6,
  mint: 0x7fb99a,
  gold: 0xf2b84b,
  wood: 0x9a7650,
  grass: 0x93c28c,
  rock: 0x8b909a,
  pine: 0x4f8a68,
  leaf: 0x78b074,
} as const;

export const BUILDING_RADIUS = 9.4;
export const BUILDING_COUNT = 9;
export const LABEL_HEIGHTS = [3.9, 4.8, 4.7, 5.0, 3.6, 3.5, 3.4, 4.9, 5.6];

export interface AtmosphereTheme {
  fog: THREE.Color;
  hemiSky: THREE.Color;
  hemiGround: THREE.Color;
  hemiIntensity: number;
  sunColor: THREE.Color;
  sunIntensity: number;
  sunPos: THREE.Vector3;
  starOpacity: number;
  moonOpacity: number;
  windowEmissive: number;
  lampEmissive: number;
  spriteFactor: number;
  fireflyOpacity: number;
  birdOpacity: number;
}

export const ATMOSPHERE: Record<TimeOfDay, AtmosphereTheme> = {
  day: {
    fog: new THREE.Color(0xe9e4dc),
    hemiSky: new THREE.Color(0xdff1ff),
    hemiGround: new THREE.Color(0xcdb89a),
    hemiIntensity: 0.96,
    sunColor: new THREE.Color(0xfff1dc),
    sunIntensity: 0.96,
    sunPos: new THREE.Vector3(14, 22, 12),
    starOpacity: 0,
    moonOpacity: 0,
    windowEmissive: 0,
    lampEmissive: 0.15,
    spriteFactor: 0,
    fireflyOpacity: 0.12,
    birdOpacity: 1,
  },
  sunset: {
    fog: new THREE.Color(0xdc9b8c),
    hemiSky: new THREE.Color(0xffb599),
    hemiGround: new THREE.Color(0x744d6b),
    hemiIntensity: 0.72,
    sunColor: new THREE.Color(0xff8c5a),
    sunIntensity: 0.88,
    sunPos: new THREE.Vector3(-18, 10, 14),
    starOpacity: 0.35,
    moonOpacity: 0.3,
    windowEmissive: 0.65,
    lampEmissive: 0.95,
    spriteFactor: 0.55,
    fireflyOpacity: 0.65,
    birdOpacity: 0.85,
  },
  night: {
    fog: new THREE.Color(0x1b2048),
    hemiSky: new THREE.Color(0x7684e6),
    hemiGround: new THREE.Color(0x1b2048),
    hemiIntensity: 0.45,
    sunColor: new THREE.Color(0xa9b8ff),
    sunIntensity: 0.45,
    sunPos: new THREE.Vector3(-14, 20, -14),
    starOpacity: 1,
    moonOpacity: 1,
    windowEmissive: 1.15,
    lampEmissive: 1.55,
    spriteFactor: 1,
    fireflyOpacity: 0.95,
    birdOpacity: 0,
  },
};
