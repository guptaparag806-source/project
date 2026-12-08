'use client';

import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';
import { WasteCategoryType } from '@/types';

interface WasteObject3DProps {
  category: WasteCategoryType;
  itemType?: 'bottle' | 'battery' | 'phone' | 'box' | 'jar' | 'apple' | 'can';
  size?: number;
}

export const WasteObject3D: React.FC<WasteObject3DProps> = ({
  category,
  itemType = 'bottle',
  size = 240,
}) => {
  const mountRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!mountRef.current) return;
    const mount = mountRef.current;
    const width = size;
    const height = size;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(40, width / height, 0.1, 100);
    camera.position.z = 7.5;

    let renderer: THREE.WebGLRenderer | null = null;
    try {
      renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
      renderer.setSize(width, height);
      renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
      mount.appendChild(renderer.domElement);
    } catch (e) {
      return;
    }

    const objectGroup = new THREE.Group();
    scene.add(objectGroup);

    // Color based on category
    let primaryColor = 0x06b6d4; // cyan
    let emissiveColor = 0x04434d;

    if (category === 'hazardous') {
      primaryColor = 0xef4444;
      emissiveColor = 0x5a1111;
    } else if (category === 'ewaste') {
      primaryColor = 0xa855f7;
      emissiveColor = 0x3b1261;
    } else if (category === 'paper') {
      primaryColor = 0xfbbf24;
      emissiveColor = 0x543b06;
    } else if (category === 'organic') {
      primaryColor = 0x84cc16;
      emissiveColor = 0x244204;
    } else if (category === 'metal') {
      primaryColor = 0x94a3b8;
      emissiveColor = 0x1e293b;
    } else if (category === 'glass') {
      primaryColor = 0x38bdf8;
      emissiveColor = 0x073f59;
    }

    const mat = new THREE.MeshStandardMaterial({
      color: primaryColor,
      emissive: emissiveColor,
      roughness: 0.25,
      metalness: 0.65,
      wireframe: false,
      transparent: true,
      opacity: 0.9,
    });

    const wireMat = new THREE.MeshBasicMaterial({
      color: primaryColor,
      wireframe: true,
      transparent: true,
      opacity: 0.35,
    });

    // Create procedural 3D low-poly models based on itemType
    if (itemType === 'bottle' || category === 'plastic') {
      // Bottle Body
      const bodyGeo = new THREE.CylinderGeometry(0.9, 0.9, 2.2, 24);
      const body = new THREE.Mesh(bodyGeo, mat);
      body.position.y = -0.4;
      objectGroup.add(body);

      // Bottle Neck
      const neckGeo = new THREE.CylinderGeometry(0.35, 0.35, 0.9, 24);
      const neck = new THREE.Mesh(neckGeo, mat);
      neck.position.y = 1.1;
      objectGroup.add(neck);

      // Bottle Cap
      const capGeo = new THREE.CylinderGeometry(0.42, 0.42, 0.35, 24);
      const capMat = new THREE.MeshStandardMaterial({ color: 0x10b981, roughness: 0.3 });
      const cap = new THREE.Mesh(capGeo, capMat);
      cap.position.y = 1.6;
      objectGroup.add(cap);

      // Holographic wireframe overlay
      const wire = new THREE.Mesh(bodyGeo, wireMat);
      wire.position.y = -0.4;
      objectGroup.add(wire);
    } else if (itemType === 'battery' || category === 'hazardous') {
      // Battery Cylinder Cell
      const cellGeo = new THREE.CylinderGeometry(0.9, 0.9, 2.6, 28);
      const cell = new THREE.Mesh(cellGeo, mat);
      objectGroup.add(cell);

      // Positive Terminal Nub
      const nubGeo = new THREE.CylinderGeometry(0.35, 0.35, 0.3, 20);
      const nubMat = new THREE.MeshStandardMaterial({ color: 0xf59e0b, metalness: 0.9, roughness: 0.1 });
      const nub = new THREE.Mesh(nubGeo, nubMat);
      nub.position.y = 1.4;
      objectGroup.add(nub);

      // Terminal Warning Ring
      const ringGeo = new THREE.TorusGeometry(0.95, 0.05, 16, 32);
      const ringMat = new THREE.MeshBasicMaterial({ color: 0xffffff });
      const ring = new THREE.Mesh(ringGeo, ringMat);
      ring.position.y = 0.9;
      ring.rotation.x = Math.PI / 2;
      objectGroup.add(ring);
    } else if (itemType === 'phone' || category === 'ewaste') {
      // Smartphone Slate Body
      const phoneGeo = new THREE.BoxGeometry(1.5, 2.8, 0.2);
      const phone = new THREE.Mesh(phoneGeo, mat);
      objectGroup.add(phone);

      // Screen Glass
      const screenGeo = new THREE.PlaneGeometry(1.35, 2.5);
      const screenMat = new THREE.MeshStandardMaterial({
        color: 0x0b1618,
        emissive: 0x10b981,
        emissiveIntensity: 0.2,
        roughness: 0.1,
      });
      const screen = new THREE.Mesh(screenGeo, screenMat);
      screen.position.z = 0.11;
      objectGroup.add(screen);

      // Wireframe Grid
      const wire = new THREE.Mesh(phoneGeo, wireMat);
      objectGroup.add(wire);
    } else if (itemType === 'box' || category === 'paper') {
      // Cardboard Box Cube
      const boxGeo = new THREE.BoxGeometry(2.1, 1.8, 2.1);
      const box = new THREE.Mesh(boxGeo, mat);
      objectGroup.add(box);

      // Open Flap
      const flapGeo = new THREE.PlaneGeometry(2.1, 0.9);
      const flap = new THREE.Mesh(flapGeo, mat);
      flap.position.set(0, 0.9, 1.05);
      flap.rotation.x = -Math.PI / 4;
      objectGroup.add(flap);

      const wire = new THREE.Mesh(boxGeo, wireMat);
      objectGroup.add(wire);
    } else if (itemType === 'jar' || category === 'glass') {
      // Glass Jar
      const jarGeo = new THREE.CylinderGeometry(1.0, 0.95, 2.2, 28);
      const jar = new THREE.Mesh(jarGeo, mat);
      objectGroup.add(jar);

      // Metal Lid
      const lidGeo = new THREE.CylinderGeometry(1.05, 1.05, 0.35, 28);
      const lidMat = new THREE.MeshStandardMaterial({ color: 0xcbd5e1, metalness: 0.8, roughness: 0.2 });
      const lid = new THREE.Mesh(lidGeo, lidMat);
      lid.position.y = 1.2;
      objectGroup.add(lid);
    } else if (itemType === 'apple' || category === 'organic') {
      // Apple Sphere
      const appleGeo = new THREE.SphereGeometry(1.2, 24, 24);
      const apple = new THREE.Mesh(appleGeo, mat);
      objectGroup.add(apple);

      // Stem
      const stemGeo = new THREE.CylinderGeometry(0.06, 0.08, 0.6, 12);
      const stemMat = new THREE.MeshStandardMaterial({ color: 0x78350f });
      const stem = new THREE.Mesh(stemGeo, stemMat);
      stem.position.y = 1.25;
      stem.rotation.z = 0.2;
      objectGroup.add(stem);
    } else {
      // Aluminum Can
      const canGeo = new THREE.CylinderGeometry(0.9, 0.9, 2.4, 28);
      const can = new THREE.Mesh(canGeo, mat);
      objectGroup.add(can);

      const wire = new THREE.Mesh(canGeo, wireMat);
      objectGroup.add(wire);
    }

    // Orbiting Holo Rings
    const orbitTorusGeo = new THREE.TorusGeometry(2.3, 0.025, 16, 64);
    const orbitTorusMat = new THREE.MeshBasicMaterial({
      color: primaryColor,
      transparent: true,
      opacity: 0.4,
    });
    const orbitTorus = new THREE.Mesh(orbitTorusGeo, orbitTorusMat);
    orbitTorus.rotation.x = Math.PI / 3;
    scene.add(orbitTorus);

    // Lights
    const ambientLight = new THREE.AmbientLight(0xffffff, 1.8);
    scene.add(ambientLight);

    const pointLight = new THREE.PointLight(primaryColor, 3.5, 20);
    pointLight.position.set(4, 5, 4);
    scene.add(pointLight);

    const backLight = new THREE.DirectionalLight(0x06b6d4, 1.5);
    backLight.position.set(-4, -3, -4);
    scene.add(backLight);

    // Animation
    let animId: number;
    const clock = new THREE.Clock();

    const animate = () => {
      animId = requestAnimationFrame(animate);
      const time = clock.getElapsedTime();

      objectGroup.rotation.y = time * 0.9;
      objectGroup.rotation.x = Math.sin(time * 0.6) * 0.2;
      objectGroup.position.y = Math.sin(time * 1.8) * 0.12;

      orbitTorus.rotation.z = time * 0.4;
      orbitTorus.rotation.y = time * 0.2;

      if (renderer) {
        renderer.render(scene, camera);
      }
    };

    animate();

    return () => {
      cancelAnimationFrame(animId);
      if (renderer && renderer.domElement && mount.contains(renderer.domElement)) {
        mount.removeChild(renderer.domElement);
      }
      scene.clear();
      renderer?.dispose();
    };
  }, [category, itemType, size]);

  return (
    <div className="relative flex items-center justify-center pointer-events-none">
      <div ref={mountRef} style={{ width: size, height: size }} />
    </div>
  );
};
