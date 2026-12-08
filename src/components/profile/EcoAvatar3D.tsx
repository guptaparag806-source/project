'use client';

import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';

interface EcoAvatar3DProps {
  avatarUrl: string;
  points: number;
  level: number;
  streak: number;
  onAvatarUpload?: () => void;
}

export const EcoAvatar3D: React.FC<EcoAvatar3DProps> = ({
  avatarUrl,
  points,
  level,
  streak,
  onAvatarUpload,
}) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const [isHovered, setIsHovered] = useState(false);

  useEffect(() => {
    if (!containerRef.current) return;
    const container = containerRef.current;
    const width = container.clientWidth || 220;
    const height = container.clientHeight || 220;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(45, width / height, 0.1, 1000);
    camera.position.z = 8;

    let renderer: THREE.WebGLRenderer | null = null;
    try {
      renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true, powerPreference: 'high-performance' });
      renderer.setSize(width, height);
      renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
      container.appendChild(renderer.domElement);
    } catch (e) {
      console.warn('WebGL initialization error', e);
      return;
    }

    const avatarGroup = new THREE.Group();
    scene.add(avatarGroup);

    // 1. Dual Glowing Energy Torus Rings
    const ringGeo1 = new THREE.TorusGeometry(3.0, 0.05, 16, 64);
    const ringMat1 = new THREE.MeshStandardMaterial({
      color: 0x10b981,
      emissive: 0x059669,
      roughness: 0.1,
      metalness: 0.8,
      transparent: true,
      opacity: 0.85,
    });
    const ringMesh1 = new THREE.Mesh(ringGeo1, ringMat1);
    ringMesh1.rotation.x = Math.PI / 3;
    avatarGroup.add(ringMesh1);

    const ringGeo2 = new THREE.TorusGeometry(3.2, 0.03, 16, 64);
    const ringMat2 = new THREE.MeshStandardMaterial({
      color: 0x06b6d4,
      emissive: 0x0891b2,
      roughness: 0.2,
      transparent: true,
      opacity: 0.65,
    });
    const ringMesh2 = new THREE.Mesh(ringGeo2, ringMat2);
    ringMesh2.rotation.y = Math.PI / 4;
    ringMesh2.rotation.x = -Math.PI / 6;
    avatarGroup.add(ringMesh2);

    // 2. Orbiting Recycling Crystals (Octahedrons)
    const crystalGroup = new THREE.Group();
    avatarGroup.add(crystalGroup);

    const crystalCount = 4;
    const crystalMeshes: THREE.Mesh[] = [];
    for (let i = 0; i < crystalCount; i++) {
      const cGeo = new THREE.OctahedronGeometry(0.18, 0);
      const cMat = new THREE.MeshStandardMaterial({
        color: i % 2 === 0 ? 0x34d399 : 0x22d3ee,
        emissive: i % 2 === 0 ? 0x059669 : 0x0284c7,
        roughness: 0.1,
        metalness: 0.9,
      });
      const cMesh = new THREE.Mesh(cGeo, cMat);
      crystalGroup.add(cMesh);
      crystalMeshes.push(cMesh);
    }

    // 3. Floating Ambient Particles
    const particleCount = 45;
    const particleGeo = new THREE.BufferGeometry();
    const particlePos = new Float32Array(particleCount * 3);
    for (let i = 0; i < particleCount * 3; i += 3) {
      particlePos[i] = (Math.random() - 0.5) * 8;
      particlePos[i + 1] = (Math.random() - 0.5) * 8;
      particlePos[i + 2] = (Math.random() - 0.5) * 6;
    }
    particleGeo.setAttribute('position', new THREE.BufferAttribute(particlePos, 3));
    const particleMat = new THREE.PointsMaterial({
      color: 0x10b981,
      size: 0.09,
      transparent: true,
      opacity: 0.7,
    });
    const particles = new THREE.Points(particleGeo, particleMat);
    scene.add(particles);

    // 4. Lights
    const ambientLight = new THREE.AmbientLight(0x064e3b, 2.5);
    scene.add(ambientLight);

    const pointLight = new THREE.PointLight(0x10b981, 3.5, 20);
    pointLight.position.set(0, 0, 4);
    scene.add(pointLight);

    // Mouse parallax
    let mouseX = 0;
    let mouseY = 0;
    let targetX = 0;
    let targetY = 0;

    const onMouseMove = (e: MouseEvent) => {
      const rect = container.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      mouseX = (x / width) * 2 - 1;
      mouseY = -(y / height) * 2 + 1;
      targetX = mouseX * 0.4;
      targetY = mouseY * 0.4;
    };

    container.addEventListener('mousemove', onMouseMove);

    let animationFrameId: number;
    let clock = new THREE.Clock();

    const animate = () => {
      animationFrameId = requestAnimationFrame(animate);
      const elapsedTime = clock.getElapsedTime();

      // Smooth parallax
      avatarGroup.rotation.y += (targetX - avatarGroup.rotation.y) * 0.06;
      avatarGroup.rotation.x += (-targetY - avatarGroup.rotation.x) * 0.06;

      ringMesh1.rotation.z += 0.015;
      ringMesh2.rotation.z -= 0.012;

      // Orbit crystals
      crystalMeshes.forEach((mesh, idx) => {
        const angle = elapsedTime * 1.4 + idx * ((Math.PI * 2) / crystalCount);
        const radius = 3.1;
        mesh.position.x = Math.cos(angle) * radius;
        mesh.position.y = Math.sin(angle) * radius * Math.cos(Math.PI / 3);
        mesh.position.z = Math.sin(angle) * radius * Math.sin(Math.PI / 3);
        mesh.rotation.x += 0.03;
        mesh.rotation.y += 0.04;
      });

      particles.rotation.y = elapsedTime * 0.05;

      if (renderer) {
        renderer.render(scene, camera);
      }
    };

    animate();

    return () => {
      container.removeEventListener('mousemove', onMouseMove);
      cancelAnimationFrame(animationFrameId);
      if (renderer && renderer.domElement && container.contains(renderer.domElement)) {
        container.removeChild(renderer.domElement);
      }
      scene.clear();
      renderer?.dispose();
    };
  }, []);

  return (
    <div
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className="relative w-48 h-48 sm:w-56 sm:h-56 flex items-center justify-center cursor-pointer group"
    >
      {/* 3D WebGL Canvas Layer */}
      <div ref={containerRef} className="absolute inset-0 pointer-events-none z-20" />

      {/* Central User Avatar Photo with Holographic Edge */}
      <div className="relative z-10 w-28 h-28 sm:w-32 sm:h-32 rounded-full p-1 bg-gradient-to-tr from-emerald-400 via-teal-300 to-cyan-400 shadow-[0_0_35px_rgba(16,185,129,0.4)] group-hover:scale-105 transition-all duration-300">
        <div className="w-full h-full rounded-full overflow-hidden bg-[#011a14] relative">
          <img
            src={avatarUrl}
            alt="Parag Gupta"
            className="w-full h-full object-cover group-hover:brightness-110 transition-all duration-300"
          />

          {/* Holographic Scanline Overlay on Hover */}
          <div className="absolute inset-0 bg-gradient-to-b from-transparent via-emerald-400/15 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />

          {/* Quick Photo Upload Overlay */}
          {onAvatarUpload && (
            <button
              onClick={(e) => {
                e.stopPropagation();
                onAvatarUpload();
              }}
              className="absolute inset-0 bg-slate-950/60 flex flex-col items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity text-emerald-300 text-[10px] font-bold"
            >
              <span>📷 Change</span>
              <span>Photo</span>
            </button>
          )}
        </div>
      </div>

      {/* Floating Status Badges around Avatar */}
      <div className="absolute -bottom-2 z-30 bg-white border border-emerald-300 px-3.5 py-1 rounded-full shadow-md flex items-center gap-1.5 text-xs font-mono font-bold text-slate-800">
        <span className="text-emerald-700">LVL {level}</span>
        <span className="text-slate-300">•</span>
        <span className="text-emerald-700">{points} XP</span>
      </div>

      {/* Verified Eco Citizen Floating Shield */}
      <div className="absolute top-2 right-2 z-30 w-7 h-7 rounded-full bg-emerald-600 text-white flex items-center justify-center text-xs font-black shadow-md border border-white" title="Verified Eco Citizen">
        ✓
      </div>
    </div>
  );
};
