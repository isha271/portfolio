import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';
import { PROFILE } from '../../data/portfolioData';

/**
 * Portrait hero: the photo stays a clean, sharp image. A neural net, two orbital rings
 * and four satellite nodes animate around it (drawn on a canvas behind the photo).
 */

const PORTRAIT_H = 5.5;
const PORTRAIT_W = 4.1; // photo aspect ≈ 0.745

export const HologramHero: React.FC = () => {
  const stageRef = useRef<HTMLDivElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const photoRef = useRef<HTMLImageElement | null>(null);

  useEffect(() => {
    const stage = stageRef.current;
    const canvas = canvasRef.current;
    const photo = photoRef.current;
    if (!stage || !canvas || !photo) return;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true });
    } catch {
      return; // photo alone is still shown
    }

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(45, 1, 0.1, 100);
    camera.position.z = 9;
    const group = new THREE.Group();
    scene.add(group);

    const mouse = new THREE.Vector2();
    const targetMouse = new THREE.Vector2();

    // Neural network sphere
    const nodeCount = 110;
    const pts: THREE.Vector3[] = [];
    const pointPositions = new Float32Array(nodeCount * 3);
    for (let i = 0; i < nodeCount; i++) {
      const v = new THREE.Vector3().randomDirection().multiplyScalar(3.4 + Math.random() * 1.6);
      pts.push(v);
      pointPositions.set([v.x, v.y, v.z], i * 3);
    }
    const lineCoords: number[] = [];
    for (let i = 0; i < nodeCount; i++) {
      for (let j = i + 1; j < nodeCount; j++) {
        if (pts[i].distanceTo(pts[j]) < 2.3) {
          lineCoords.push(pts[i].x, pts[i].y, pts[i].z, pts[j].x, pts[j].y, pts[j].z);
        }
      }
    }
    const netGroup = new THREE.Group();
    const lineGeo = new THREE.BufferGeometry();
    lineGeo.setAttribute('position', new THREE.Float32BufferAttribute(lineCoords, 3));
    const lineMat = new THREE.LineBasicMaterial({ color: 0xff8a5b, transparent: true, opacity: 0.28 });
    netGroup.add(new THREE.LineSegments(lineGeo, lineMat));
    const ptGeo = new THREE.BufferGeometry();
    ptGeo.setAttribute('position', new THREE.BufferAttribute(pointPositions, 3));
    const ptMat = new THREE.PointsMaterial({ color: 0x7cf0c9, size: 0.09 });
    netGroup.add(new THREE.Points(ptGeo, ptMat));
    scene.add(netGroup);

    // Orbital rings & satellite nodes
    const ringR = PORTRAIT_W * 0.74;
    const rings = [0, 1].map((idx) => {
      const ring = new THREE.Mesh(
        new THREE.TorusGeometry(ringR + idx * 0.4, 0.014, 8, 128),
        new THREE.MeshBasicMaterial({
          color: idx ? 0x7cf0c9 : 0xff8a5b,
          transparent: true,
          opacity: 0.7,
        })
      );
      ring.rotation.x = 1.2 + idx * 0.5;
      group.add(ring);
      return ring;
    });
    const orbs = [0, 1, 2, 3].map((idx) => {
      const orb = new THREE.Mesh(
        new THREE.BoxGeometry(0.14, 0.14, 0.14),
        new THREE.MeshBasicMaterial({ color: idx % 2 ? 0x7cf0c9 : 0xff8a5b })
      );
      group.add(orb);
      return orb;
    });

    const resize = () => {
      const w = stage.clientWidth;
      const h = stage.clientHeight;
      if (w < 2 || h < 2) return;
      renderer.setSize(w, h, false);
      camera.aspect = w / h;
      const needW = (ringR + 0.55) * 2;
      const needH = PORTRAIT_H + 1.1;
      const tan = Math.tan(THREE.MathUtils.degToRad(camera.fov / 2));
      const visH = Math.max(needH, needW / camera.aspect);
      camera.position.z = visH / 2 / tan;
      camera.updateProjectionMatrix();
      // size the photo to the same world scale so rings wrap it exactly
      const pxPerUnit = h / visH;
      photo.style.width = `${PORTRAIT_W * pxPerUnit}px`;
      photo.style.height = `${PORTRAIT_H * pxPerUnit}px`;
    };
    const ro = new ResizeObserver(resize);
    ro.observe(stage);
    resize();

    const onPointerMove = (e: PointerEvent) => {
      const r = stage.getBoundingClientRect();
      targetMouse.set(
        ((e.clientX - r.left) / r.width - 0.5) * 2,
        -((e.clientY - r.top) / r.height - 0.5) * 2
      );
    };
    window.addEventListener('pointermove', onPointerMove, { passive: true });

    let visible = true;
    const io = new IntersectionObserver((entries) => {
      visible = entries[0]?.isIntersecting ?? true;
    });
    io.observe(stage);

    const clock = new THREE.Clock();
    let rafId = 0;
    const loop = () => {
      rafId = requestAnimationFrame(loop);
      if (!visible) return;
      const t = reducedMotion ? 0 : clock.getElapsedTime();
      mouse.lerp(targetMouse, 0.06);

      group.rotation.y = mouse.x * 0.2 + Math.sin(t * 0.5) * 0.04;
      group.rotation.x = -mouse.y * 0.14;
      netGroup.rotation.y = t * 0.06 + mouse.x * 0.2;
      netGroup.rotation.x = mouse.y * 0.1;
      rings[0].rotation.z = t * 0.4;
      rings[1].rotation.z = -t * 0.3;
      orbs.forEach((o, i) => {
        const a = t * (0.6 + i * 0.15) + i * 1.6;
        const r = ringR + (i % 2) * 0.4;
        o.position.set(
          Math.cos(a) * r,
          Math.sin(a) * r * Math.sin(rings[i % 2].rotation.x),
          Math.sin(a) * r * 0.3
        );
        o.rotation.x = t * 1.1;
        o.rotation.y = t * 0.8;
      });
      renderer.render(scene, camera);
    };
    loop();

    return () => {
      cancelAnimationFrame(rafId);
      ro.disconnect();
      io.disconnect();
      window.removeEventListener('pointermove', onPointerMove);
      lineGeo.dispose();
      lineMat.dispose();
      ptGeo.dispose();
      ptMat.dispose();
      rings.forEach((r) => {
        r.geometry.dispose();
        (r.material as THREE.Material).dispose();
      });
      orbs.forEach((o) => {
        o.geometry.dispose();
        (o.material as THREE.Material).dispose();
      });
      renderer.dispose();
    };
  }, []);

  return (
    <div id="plain-stage" ref={stageRef}>
      <canvas id="plain-cv" ref={canvasRef} aria-hidden="true" />
      <img
        id="plain-ph"
        ref={photoRef}
        src={PROFILE.images.me}
        alt="Portrait of Isha Shrivastava"
      />
    </div>
  );
};
