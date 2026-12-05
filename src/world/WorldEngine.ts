import * as THREE from 'three';
import type { TimeOfDay } from '../types/portfolio';
import { GuideAvatar } from './avatar';
import { createWorldBuildings, type BuildingEntry } from './buildings';
import { ATMOSPHERE, BUILDING_COUNT, type AtmosphereTheme } from './constants';
import { createEnvironment, type WorldEnvironment } from './environment';
import { createGlowTexture, type GlowSpriteRef } from './materials';

export interface ProjectedLabel {
  index: number;
  x: number;
  y: number;
  visible: boolean;
}

export interface WorldCallbacks {
  onSelectStop: (index: number) => void;
  onStepStop: (delta: number) => void;
  onLabelsUpdate: (labels: ProjectedLabel[]) => void;
  onReady: () => void;
}

export class WorldEngine {
  private container: HTMLElement;
  private callbacks: WorldCallbacks;
  private renderer: THREE.WebGLRenderer;
  private scene: THREE.Scene;
  private camera: THREE.PerspectiveCamera;
  private hemiLight: THREE.HemisphereLight;
  private sunLight: THREE.DirectionalLight;

  private buildings: BuildingEntry[];
  private stops: THREE.Group[];
  private pickables: THREE.Mesh[];
  private windowMaterials: THREE.MeshStandardMaterial[];
  private glowSprites: GlowSpriteRef[] = [];
  private env: WorldEnvironment;
  private avatar: GuideAvatar;

  private clock = new THREE.Clock();
  private rafId: number | null = null;
  private disposed = false;

  private width = 1;
  private height = 1;
  private reducedMotion: boolean;

  private entered = false;
  private activeStop = -1;
  private hoverStop = -1;
  private paused = false;

  private orbitAngle = 0.4;
  private dragOffset = 0;
  private pointerX = 0;
  private pointerY = 0;
  private cursorClientX = -9999;
  private cursorClientY = -9999;
  private hasCursor = false;
  private dragState: { x: number; y: number; d: number } | null = null;
  private lastWheelTime = 0;

  private raycaster = new THREE.Raycaster();
  private camPos = new THREE.Vector3(0, 22, 42);
  private camTarget = new THREE.Vector3(0, 1, 0);
  private desiredPos = new THREE.Vector3();
  private desiredTarget = new THREE.Vector3();
  private viewOffset = { x: 0, y: 0 };
  private projVec = new THREE.Vector3();
  private baseProjVec = new THREE.Vector3();

  private targetTheme: AtmosphereTheme = ATMOSPHERE.day;
  private currentTheme: {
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
  };

  constructor(container: HTMLElement, callbacks: WorldCallbacks, initialTimeOfDay: TimeOfDay) {
    this.container = container;
    this.callbacks = callbacks;
    this.reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    this.renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    this.renderer.shadowMap.enabled = true;
    this.renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    this.renderer.outputColorSpace = THREE.SRGBColorSpace;
    this.container.appendChild(this.renderer.domElement);

    this.scene = new THREE.Scene();
    this.scene.fog = new THREE.Fog(0xe9e4dc, 45, 120);
    this.camera = new THREE.PerspectiveCamera(38, 1, 0.1, 300);

    this.hemiLight = new THREE.HemisphereLight(0xdff1ff, 0xcdb89a, 0.96);
    this.scene.add(this.hemiLight);

    this.sunLight = new THREE.DirectionalLight(0xfff1dc, 0.96);
    this.sunLight.position.set(14, 22, 12);
    this.sunLight.castShadow = true;
    this.sunLight.shadow.mapSize.set(2048, 2048);
    const sc = this.sunLight.shadow.camera;
    sc.left = -17;
    sc.right = 17;
    sc.top = 17;
    sc.bottom = -17;
    sc.near = 1;
    sc.far = 70;
    this.sunLight.shadow.bias = -0.0006;
    this.scene.add(this.sunLight);

    const glowTex = createGlowTexture();
    const dummyIsland = new THREE.Group();
    const built = createWorldBuildings(dummyIsland, glowTex, this.glowSprites);
    this.stops = built.stops;
    this.buildings = built.buildings;
    this.pickables = built.pickables;
    this.windowMaterials = built.windowMaterials;

    this.env = createEnvironment(this.scene, this.stops, glowTex, this.glowSprites);
    // Transfer buildings + signpost into the main island group
    while (dummyIsland.children.length > 0) {
      const child = dummyIsland.children[0];
      this.env.island.add(child);
    }

    this.avatar = new GuideAvatar(this.scene);

    const initAtmo = ATMOSPHERE[initialTimeOfDay];
    this.targetTheme = initAtmo;
    this.currentTheme = {
      fog: initAtmo.fog.clone(),
      hemiSky: initAtmo.hemiSky.clone(),
      hemiGround: initAtmo.hemiGround.clone(),
      hemiIntensity: initAtmo.hemiIntensity,
      sunColor: initAtmo.sunColor.clone(),
      sunIntensity: initAtmo.sunIntensity,
      sunPos: initAtmo.sunPos.clone(),
      starOpacity: initAtmo.starOpacity,
      moonOpacity: initAtmo.moonOpacity,
      windowEmissive: initAtmo.windowEmissive,
      lampEmissive: initAtmo.lampEmissive,
      spriteFactor: initAtmo.spriteFactor,
      fireflyOpacity: initAtmo.fireflyOpacity,
      birdOpacity: initAtmo.birdOpacity,
    };

    this.handleResize();
    this.bindEvents();

    // First frame + ready callback
    this.animate();
    requestAnimationFrame(() => {
      if (!this.disposed) this.callbacks.onReady();
    });
  }

  public setEntered(entered: boolean): void {
    this.entered = entered;
  }

  public setActiveStop(index: number): void {
    this.activeStop = index;
    if (index >= 0) {
      this.avatar.moveToStop(index, this.buildings);
    }
  }

  public setTimeOfDay(mode: TimeOfDay): void {
    this.targetTheme = ATMOSPHERE[mode];
  }

  public setPaused(paused: boolean): void {
    this.paused = paused;
  }

  private handleResize = (): void => {
    this.width = window.innerWidth;
    this.height = window.innerHeight;
    this.renderer.setSize(this.width, this.height);
    this.camera.aspect = this.width / this.height;
    this.camera.fov = this.width < this.height ? 54 : 38;
    this.camera.updateProjectionMatrix();
  };

  private hitTest(e: PointerEvent): number {
    const ndc = new THREE.Vector2(
      (e.clientX / this.width) * 2 - 1,
      -(e.clientY / this.height) * 2 + 1
    );
    this.raycaster.setFromCamera(ndc, this.camera);
    const hits = this.raycaster.intersectObjects(this.pickables, false);
    if (hits.length > 0) {
      const idx = hits[0].object.userData.stopIndex;
      return typeof idx === 'number' ? idx : -1;
    }
    return -1;
  }

  private onPointerDown = (e: PointerEvent): void => {
    if (!this.entered) return;
    this.cursorClientX = e.clientX;
    this.cursorClientY = e.clientY;
    this.hasCursor = true;
    this.dragState = { x: e.clientX, y: e.clientY, d: this.dragOffset };
    this.container.setPointerCapture(e.pointerId);
    this.container.classList.add('is-dragging');
  };

  private onPointerMove = (e: PointerEvent): void => {
    this.pointerX = e.clientX / this.width - 0.5;
    this.pointerY = e.clientY / this.height - 0.5;
    this.cursorClientX = e.clientX;
    this.cursorClientY = e.clientY;
    this.hasCursor = true;
    if (this.dragState) {
      if (this.activeStop === -1) {
        this.dragOffset = this.dragState.d - (e.clientX - this.dragState.x) * 0.006;
      }
    } else if (this.entered && e.pointerType === 'mouse') {
      this.hoverStop = this.hitTest(e);
      this.container.classList.toggle('is-pointer', this.hoverStop >= 0);
    }
  };

  private onPointerLeave = (): void => {
    this.hasCursor = false;
    this.hoverStop = -1;
    this.container.classList.remove('is-pointer');
  };

  private onPointerUp = (e: PointerEvent): void => {
    this.container.classList.remove('is-dragging');
    if (!this.dragState) return;
    const dx = e.clientX - this.dragState.x;
    const dy = e.clientY - this.dragState.y;
    if (Math.hypot(dx, dy) < 8) {
      const hitIdx = this.hitTest(e);
      if (hitIdx >= 0) {
        this.callbacks.onSelectStop(hitIdx);
      }
    } else if (this.activeStop >= 0 && Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy) * 1.2) {
      this.callbacks.onStepStop(dx < 0 ? 1 : -1);
    }
    this.dragState = null;
  };

  private onPointerCancel = (): void => {
    this.dragState = null;
    this.container.classList.remove('is-dragging');
  };

  private onWheel = (e: WheelEvent): void => {
    if (!this.entered || this.activeStop < 0) return;
    const now = Date.now();
    if (now - this.lastWheelTime < 700 || Math.abs(e.deltaY) < 10) return;
    this.lastWheelTime = now;
    this.callbacks.onStepStop(e.deltaY > 0 ? 1 : -1);
  };

  private bindEvents(): void {
    window.addEventListener('resize', this.handleResize);
    this.container.addEventListener('pointerdown', this.onPointerDown);
    this.container.addEventListener('pointermove', this.onPointerMove);
    this.container.addEventListener('pointerup', this.onPointerUp);
    this.container.addEventListener('pointercancel', this.onPointerCancel);
    this.container.addEventListener('pointerleave', this.onPointerLeave);
    this.container.addEventListener('wheel', this.onWheel, { passive: true });
  }

  private unbindEvents(): void {
    window.removeEventListener('resize', this.handleResize);
    this.container.removeEventListener('pointerdown', this.onPointerDown);
    this.container.removeEventListener('pointermove', this.onPointerMove);
    this.container.removeEventListener('pointerup', this.onPointerUp);
    this.container.removeEventListener('pointercancel', this.onPointerCancel);
    this.container.removeEventListener('pointerleave', this.onPointerLeave);
    this.container.removeEventListener('wheel', this.onWheel);
  }

  private updateAtmosphere(dt: number, elapsed: number): void {
    const blend = this.reducedMotion ? 1 : Math.min(1, dt * 1.9);
    const cur = this.currentTheme;
    const tgt = this.targetTheme;

    cur.fog.lerp(tgt.fog, blend);
    cur.hemiSky.lerp(tgt.hemiSky, blend);
    cur.hemiGround.lerp(tgt.hemiGround, blend);
    cur.hemiIntensity += (tgt.hemiIntensity - cur.hemiIntensity) * blend;
    cur.sunColor.lerp(tgt.sunColor, blend);
    cur.sunIntensity += (tgt.sunIntensity - cur.sunIntensity) * blend;
    cur.sunPos.lerp(tgt.sunPos, blend);
    cur.starOpacity += (tgt.starOpacity - cur.starOpacity) * blend;
    cur.moonOpacity += (tgt.moonOpacity - cur.moonOpacity) * blend;
    cur.windowEmissive += (tgt.windowEmissive - cur.windowEmissive) * blend;
    cur.lampEmissive += (tgt.lampEmissive - cur.lampEmissive) * blend;
    cur.spriteFactor += (tgt.spriteFactor - cur.spriteFactor) * blend;
    cur.fireflyOpacity += (tgt.fireflyOpacity - cur.fireflyOpacity) * blend;
    cur.birdOpacity += (tgt.birdOpacity - cur.birdOpacity) * blend;

    if (this.scene.fog instanceof THREE.Fog) {
      this.scene.fog.color.copy(cur.fog);
    }
    this.hemiLight.color.copy(cur.hemiSky);
    this.hemiLight.groundColor.copy(cur.hemiGround);
    this.hemiLight.intensity = cur.hemiIntensity;
    this.sunLight.color.copy(cur.sunColor);
    this.sunLight.intensity = cur.sunIntensity;
    this.sunLight.position.copy(cur.sunPos);

    (this.env.stars.material as THREE.PointsMaterial).opacity = cur.starOpacity;
    (this.env.moon.material as THREE.MeshBasicMaterial).opacity = cur.moonOpacity;

    for (const wm of this.windowMaterials) {
      wm.emissiveIntensity = cur.windowEmissive;
    }
    for (const lm of this.env.lampMaterials) {
      lm.emissiveIntensity = cur.lampEmissive;
    }
    for (const gs of this.glowSprites) {
      gs.sprite.material.opacity = gs.baseOpacity + gs.nightBoost * cur.spriteFactor;
    }

    // Fireflies drift & twinkle
    const ffMat = this.env.fireflies.material as THREE.PointsMaterial;
    ffMat.opacity = cur.fireflyOpacity * (0.75 + 0.25 * Math.sin(elapsed * 2.2));
    if (!this.reducedMotion) {
      const posAttr = this.env.fireflies.geometry.getAttribute('position') as THREE.BufferAttribute;
      const arr = posAttr.array as Float32Array;
      const base = this.env.fireflyBasePositions;
      for (let idx = 0; idx < arr.length; idx += 3) {
        const seed = idx * 0.37;
        arr[idx] = base[idx] + Math.sin(elapsed * 0.7 + seed) * 0.35;
        arr[idx + 1] = base[idx + 1] + Math.cos(elapsed * 1.1 + seed) * 0.25;
        arr[idx + 2] = base[idx + 2] + Math.sin(elapsed * 0.8 + seed * 1.3) * 0.35;
      }
      posAttr.needsUpdate = true;
    }

    // Birds circle high above
    this.env.birdGroup.visible = cur.birdOpacity > 0.04;
    if (this.env.birdGroup.visible && !this.reducedMotion) {
      for (const b of this.env.birds) {
        const a = elapsed * b.speed + b.phase;
        const bx = Math.cos(a) * b.radius;
        const bz = Math.sin(a) * b.radius;
        b.group.position.set(bx, b.height + Math.sin(elapsed * 1.5 + b.phase) * 0.5, bz);
        b.group.rotation.y = -a;
        const flap = Math.sin(elapsed * 8 + b.phase) * 0.45;
        b.leftWing.rotation.z = flap;
        b.rightWing.rotation.z = -flap;
        if (b.leftWing.material instanceof THREE.MeshBasicMaterial) {
          b.leftWing.material.opacity = cur.birdOpacity * 0.88;
        }
      }
    }
  }

  private animate = (): void => {
    if (this.disposed) return;
    this.rafId = requestAnimationFrame(this.animate);

    if (document.hidden || this.paused) {
      this.clock.getDelta();
      return;
    }

    const dt = Math.min(this.clock.getDelta(), 0.05);
    const t = this.clock.elapsedTime;
    const k = this.reducedMotion ? 1 : 1 - Math.exp(-dt * 3.4);
    const i = this.activeStop;
    const mobile = this.width < 780;

    if (!this.reducedMotion) {
      this.orbitAngle += dt * 0.05;
      this.env.clouds.rotation.y += dt * 0.01;
      for (const f of this.env.floaters) {
        f.mesh.position.y = f.baseY + Math.sin(t * f.speed + f.phase) * 0.28;
        f.mesh.rotation.y += dt * 0.22;
      }
    }

    if (i === -1 || !this.entered) {
      const a = this.orbitAngle + this.dragOffset;
      const dist = mobile ? 46 : 33;
      this.desiredPos.set(
        Math.sin(a) * dist + this.pointerX * 3,
        (mobile ? 27 : 19) + this.pointerY * 3,
        Math.cos(a) * dist
      );
      this.desiredTarget.set(0, 1, 0);
    } else if (i === 0) {
      this.desiredPos.set(0, 4.6, 9);
      this.desiredTarget.set(0, 1.7, 0);
    } else {
      const b = this.buildings[i - 1];
      const ox = Math.cos(b.angle);
      const oz = Math.sin(b.angle);
      const pos = b.group.position;
      this.desiredPos.set(
        pos.x - ox * (mobile ? 8.4 : 7),
        mobile ? 5.6 : 3.9,
        pos.z - oz * (mobile ? 8.4 : 7)
      );
      this.desiredTarget.set(pos.x, 1.5, pos.z);
    }

    this.updateAtmosphere(dt, t);
    this.avatar.update(dt, t, this.reducedMotion);

    this.camPos.lerp(this.desiredPos, k);
    this.camTarget.lerp(this.desiredTarget, k);
    this.camera.position.copy(this.camPos);
    this.camera.lookAt(this.camTarget);

    const targetOffX = this.entered && i >= 0 && !mobile ? this.width * 0.16 : 0;
    const targetOffY = this.entered && i >= 0 && mobile ? this.height * 0.17 : 0;
    this.viewOffset.x += (targetOffX - this.viewOffset.x) * k;
    this.viewOffset.y += (targetOffY - this.viewOffset.y) * k;
    this.camera.setViewOffset(
      this.width,
      this.height,
      this.viewOffset.x,
      this.viewOffset.y,
      this.width,
      this.height
    );

    // Building hover, active ring, spinners, LEDs, and floating artifacts
    for (let q = 1; q <= BUILDING_COUNT; q++) {
      const b = this.buildings[q - 1];
      const act = q === i;
      const hv = q === this.hoverStop;
      const targetY = act || hv ? 0.28 : 0;
      b.group.position.y += (targetY - b.group.position.y) * 0.12;

      const ringMat = b.ring.material as THREE.MeshBasicMaterial;
      ringMat.opacity += ((act ? 0.85 : hv ? 0.45 : 0) - ringMat.opacity) * 0.1;
      b.ring.scale.setScalar(1 + Math.sin(t * 3) * 0.04);

      if (b.spinner && !this.reducedMotion) {
        b.spinner.rotation[b.spinAxis] += dt * b.spinSpeed;
      }
      if (b.led) {
        const ledMat = b.led.material as THREE.MeshStandardMaterial;
        ledMat.emissiveIntensity = 0.4 + 0.6 * Math.abs(Math.sin(t * 2.2));
      }
      if (!this.reducedMotion) {
        for (const fl of b.floaters) {
          fl.obj.position.y = fl.baseY + Math.sin(t * 1.8 + fl.phase) * fl.amp;
          fl.obj.rotation.y += dt * 0.45;
        }
      }
    }

    // Project 3D building labels to screen coordinates; show only when cursor is near them
    this.camera.updateMatrixWorld();
    const projected: ProjectedLabel[] = [];
    const proximityRadius = this.width < 780 ? 120 : 155;
    for (let q = 1; q <= BUILDING_COUNT; q++) {
      const b = this.buildings[q - 1];
      this.projVec.set(b.group.position.x, b.labelY + b.group.position.y, b.group.position.z).project(this.camera);
      const sx = (this.projVec.x * 0.5 + 0.5) * this.width;
      const sy = (-this.projVec.y * 0.5 + 0.5) * this.height;
      // Also check distance to building base so hovering near the structure itself reveals the label
      this.baseProjVec.set(b.group.position.x, 1.2, b.group.position.z).project(this.camera);
      const bx = (this.baseProjVec.x * 0.5 + 0.5) * this.width;
      const by = (-this.baseProjVec.y * 0.5 + 0.5) * this.height;
      const nearCursor =
        this.hasCursor &&
        (Math.hypot(sx - this.cursorClientX, sy - this.cursorClientY) < proximityRadius ||
          Math.hypot(bx - this.cursorClientX, by - this.cursorClientY) < proximityRadius);
      const visible = this.entered && i === -1 && this.projVec.z < 1 && (this.hoverStop === q || nearCursor);
      projected.push({
        index: q,
        x: sx,
        y: sy,
        visible,
      });
    }
    this.callbacks.onLabelsUpdate(projected);

    this.renderer.render(this.scene, this.camera);
  };

  public dispose(): void {
    this.disposed = true;
    if (this.rafId !== null) {
      cancelAnimationFrame(this.rafId);
    }
    this.unbindEvents();
    this.scene.traverse((obj) => {
      if (obj instanceof THREE.Mesh || obj instanceof THREE.Points) {
        obj.geometry.dispose();
        if (Array.isArray(obj.material)) {
          obj.material.forEach((m) => m.dispose());
        } else {
          obj.material.dispose();
        }
      }
    });
    this.renderer.dispose();
    if (this.renderer.domElement.parentNode === this.container) {
      this.container.removeChild(this.renderer.domElement);
    }
  }
}
