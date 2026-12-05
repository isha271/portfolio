import * as THREE from 'three';
import { PALETTE } from './constants';
import { addBox, addCylinder, addSphere } from './materials';
import type { BuildingEntry } from './buildings';

export class GuideAvatar {
  public readonly group: THREE.Group;
  private path: THREE.Vector3[] = [];
  private facingAngle = 0;

  constructor(scene: THREE.Scene) {
    this.group = new THREE.Group();
    addCylinder(this.group, 0.16, 0.22, 0.55, PALETTE.coral, 0, 0.5, 0, 10);
    addSphere(this.group, 0.17, PALETTE.cream, 0, 0.95, 0);
    addBox(this.group, 0.24, 0.3, 0.1, PALETTE.navy, 0, 0.58, -0.2);

    this.group.scale.setScalar(1.35);
    this.group.position.set(1.8, 0, 2.8);
    scene.add(this.group);
  }

  public moveToStop(index: number, buildings: BuildingEntry[]): void {
    let tx: number;
    let tz: number;
    let fx: number;
    let fz: number;

    if (index <= 0) {
      tx = 1.8;
      tz = 2.8;
      fx = 0;
      fz = 0;
    } else {
      const b = buildings[index - 1];
      const a = b.angle;
      const pos = b.group.position;
      tx = pos.x - Math.cos(a) * 3 + Math.sin(a) * 1.5;
      tz = pos.z - Math.sin(a) * 3 - Math.cos(a) * 1.5;
      fx = pos.x;
      fz = pos.z;
    }

    const P = this.group.position;
    const dx = tx - P.x;
    const dz = tz - P.z;
    const lenSq = dx * dx + dz * dz;
    const t = lenSq > 0 ? Math.max(0, Math.min(1, -(P.x * dx + P.z * dz) / lenSq)) : 0;
    const qx = P.x + dx * t;
    const qz = P.z + dz * t;

    this.path = [];
    if (Math.hypot(qx, qz) < 2) {
      const nx = -dz;
      const nz = dx;
      const nl = Math.hypot(nx, nz) || 1;
      this.path.push(new THREE.Vector3((nx / nl) * 3.6, 0, (nz / nl) * 3.6));
    }
    this.path.push(new THREE.Vector3(tx, 0, tz));
    this.facingAngle = Math.atan2(fx - tx, fz - tz);
  }

  private rotateToward(targetAngle: number): void {
    const diff = Math.atan2(
      Math.sin(targetAngle - this.group.rotation.y),
      Math.cos(targetAngle - this.group.rotation.y)
    );
    this.group.rotation.y += diff * 0.18;
  }

  public update(dt: number, elapsed: number, reducedMotion: boolean): void {
    const target = this.path[0];
    if (target) {
      const dx = target.x - this.group.position.x;
      const dz = target.z - this.group.position.z;
      const dist = Math.hypot(dx, dz);
      if (dist < 0.08) {
        this.path.shift();
      } else {
        const step = Math.min(dist, dt * (reducedMotion ? 99 : 5));
        this.group.position.x += (dx / dist) * step;
        this.group.position.z += (dz / dist) * step;
        this.group.position.y = reducedMotion ? 0 : Math.abs(Math.sin(elapsed * 11)) * 0.12;
        this.rotateToward(Math.atan2(dx, dz));
      }
    } else {
      this.group.position.y *= 0.85;
      this.rotateToward(this.facingAngle);
    }
  }
}
