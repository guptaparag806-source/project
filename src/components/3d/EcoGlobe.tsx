'use client';

import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';

export const EcoGlobe: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    if (!containerRef.current) return;
    const container = containerRef.current;
    const width = container.clientWidth;
    const height = container.clientHeight;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(45, width / height, 0.1, 1000);
    camera.position.z = 24;

    let renderer: THREE.WebGLRenderer | null = null;
    try {
      renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true, powerPreference: 'high-performance' });
      renderer.setSize(width, height);
      renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
      container.appendChild(renderer.domElement);
    } catch (e) {
      console.warn('WebGL initialization fallback', e);
      return;
    }

    const globeGroup = new THREE.Group();
    // Pre-rotate globe to highlight India / South Asia centrally
    globeGroup.rotation.y = 1.2;
    scene.add(globeGroup);

    // 1. Core Sphere (Dark Teal / Emerald metallic finish)
    const globeGeo = new THREE.SphereGeometry(7.5, 64, 64);
    const globeMat = new THREE.MeshPhongMaterial({
      color: 0x06181b,
      emissive: 0x021113,
      specular: 0x10b981,
      shininess: 45,
      transparent: true,
      opacity: 0.95,
    });
    const globeMesh = new THREE.Mesh(globeGeo, globeMat);
    globeGroup.add(globeMesh);

    // 2. Holographic Latitude/Longitude Grid Shell
    const wireGeo = new THREE.SphereGeometry(7.58, 36, 18);
    const wireMat = new THREE.MeshBasicMaterial({
      color: 0x10b981,
      wireframe: true,
      transparent: true,
      opacity: 0.2,
    });
    const wireMesh = new THREE.Mesh(wireGeo, wireMat);
    globeGroup.add(wireMesh);

    // 3. Atmosphere Shell
    const atmoGeo = new THREE.SphereGeometry(8.1, 32, 32);
    const atmoMat = new THREE.MeshBasicMaterial({
      color: 0x06b6d4,
      transparent: true,
      opacity: 0.14,
      side: THREE.BackSide,
    });
    const atmoMesh = new THREE.Mesh(atmoGeo, atmoMat);
    globeGroup.add(atmoMesh);

    // 4. Prominent Indian Smart Cities & Swachh Hub Beacons
    const indianNodes = [
      { lat: 28.6139, lng: 77.2090, label: 'Delhi-NCR SBM Hub', color: 0x10b981 },
      { lat: 22.7196, lng: 75.8577, label: 'Indore #1 Swachh City', color: 0x22c55e },
      { lat: 26.2183, lng: 78.1828, label: 'Vikrant University Campus', color: 0x06b6d4 },
      { lat: 12.9716, lng: 77.5946, label: 'Bengaluru DWCC Grid', color: 0x84cc16 },
      { lat: 19.0760, lng: 72.8777, label: 'Mumbai Circular Hub', color: 0x10b981 },
      { lat: 17.3850, lng: 78.4867, label: 'Hyderabad Green Corridor', color: 0x06b6d4 },
      { lat: 22.5726, lng: 88.3639, label: 'Kolkata Bio-Loop', color: 0x22c55e },
      { lat: 13.0827, lng: 80.2707, label: 'Chennai Coastal Reclaim', color: 0x84cc16 },
    ];

    const latLngToVector3 = (lat: number, lng: number, radius: number) => {
      const phi = (90 - lat) * (Math.PI / 180);
      const theta = (lng + 180) * (Math.PI / 180);
      const x = -(radius * Math.sin(phi) * Math.cos(theta));
      const z = radius * Math.sin(phi) * Math.sin(theta);
      const y = radius * Math.cos(phi);
      return new THREE.Vector3(x, y, z);
    };

    indianNodes.forEach((loc) => {
      const pos = latLngToVector3(loc.lat, loc.lng, 7.6);
      
      const markerGeo = new THREE.SphereGeometry(0.24, 16, 16);
      const markerMat = new THREE.MeshBasicMaterial({ color: loc.color });
      const markerMesh = new THREE.Mesh(markerGeo, markerMat);
      markerMesh.position.copy(pos);
      globeGroup.add(markerMesh);

      // Light Spike
      const normal = pos.clone().normalize();
      const spikeEnd = pos.clone().add(normal.clone().multiplyScalar(1.4));
      const lineGeo = new THREE.BufferGeometry().setFromPoints([pos, spikeEnd]);
      const lineMat = new THREE.LineBasicMaterial({ color: loc.color, transparent: true, opacity: 0.9 });
      const spikeLine = new THREE.Line(lineGeo, lineMat);
      globeGroup.add(spikeLine);

      // Pulsing Beacon Ring
      const ringGeo = new THREE.RingGeometry(0.3, 0.5, 24);
      const ringMat = new THREE.MeshBasicMaterial({
        color: loc.color,
        side: THREE.DoubleSide,
        transparent: true,
        opacity: 0.65,
      });
      const ringMesh = new THREE.Mesh(ringGeo, ringMat);
      ringMesh.position.copy(pos);
      ringMesh.lookAt(pos.clone().multiplyScalar(2));
      globeGroup.add(ringMesh);
    });

    // 5. Orbiting Swachhata Satellites
    const satelliteGroup = new THREE.Group();
    globeGroup.add(satelliteGroup);

    for (let o = 0; o < 3; o++) {
      const orbitCurve = new THREE.EllipseCurve(
        0, 0,
        9.2 + o * 1.1, 9.2 + o * 1.1,
        0, 2 * Math.PI,
        false,
        0
      );
      const orbitPoints = orbitCurve.getPoints(64);
      const orbitGeo = new THREE.BufferGeometry().setFromPoints(
        orbitPoints.map((p) => new THREE.Vector3(p.x, p.y, 0))
      );
      const orbitMat = new THREE.LineBasicMaterial({
        color: o % 2 === 0 ? 0x10b981 : 0x06b6d4,
        transparent: true,
        opacity: 0.28,
      });
      const orbitLine = new THREE.Line(orbitGeo, orbitMat);
      orbitLine.rotation.x = Math.PI / 3 + o * 0.4;
      orbitLine.rotation.y = o * 0.6;
      globeGroup.add(orbitLine);

      const satGeo = new THREE.OctahedronGeometry(0.34, 0);
      const satMat = new THREE.MeshStandardMaterial({
        color: 0x10b981,
        emissive: 0x06b6d4,
        roughness: 0.2,
      });
      const satMesh = new THREE.Mesh(satGeo, satMat);
      satelliteGroup.add(satMesh);
    }

    // 6. Ambient Floating Particles
    const particleCount = 220;
    const particleGeo = new THREE.BufferGeometry();
    const particlePos = new Float32Array(particleCount * 3);
    for (let i = 0; i < particleCount * 3; i += 3) {
      particlePos[i] = (Math.random() - 0.5) * 36;
      particlePos[i + 1] = (Math.random() - 0.5) * 36;
      particlePos[i + 2] = (Math.random() - 0.5) * 36;
    }
    particleGeo.setAttribute('position', new THREE.BufferAttribute(particlePos, 3));
    const particleMat = new THREE.PointsMaterial({
      color: 0x10b981,
      size: 0.18,
      transparent: true,
      opacity: 0.7,
    });
    const particles = new THREE.Points(particleGeo, particleMat);
    scene.add(particles);

    // 7. Lights
    const ambientLight = new THREE.AmbientLight(0x062d2a, 2.5);
    scene.add(ambientLight);

    const dirLight1 = new THREE.DirectionalLight(0x10b981, 3.2);
    dirLight1.position.set(20, 20, 20);
    scene.add(dirLight1);

    const dirLight2 = new THREE.DirectionalLight(0x06b6d4, 2.0);
    dirLight2.position.set(-20, -10, -10);
    scene.add(dirLight2);

    setIsLoaded(true);

    let mouseX = 0;
    let mouseY = 0;
    let targetRotationX = 0;
    let targetRotationY = 0;

    const onMouseMove = (event: MouseEvent) => {
      const rect = container.getBoundingClientRect();
      const x = event.clientX - rect.left;
      const y = event.clientY - rect.top;
      mouseX = (x / width) * 2 - 1;
      mouseY = -(y / height) * 2 + 1;
      targetRotationY = mouseX * 0.4;
      targetRotationX = mouseY * 0.25;
    };

    window.addEventListener('mousemove', onMouseMove);

    const handleResize = () => {
      if (!container || !renderer) return;
      const w = container.clientWidth;
      const h = container.clientHeight;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    window.addEventListener('resize', handleResize);

    let animationFrameId: number;
    let clock = new THREE.Clock();

    const animate = () => {
      animationFrameId = requestAnimationFrame(animate);
      const elapsedTime = clock.getElapsedTime();

      globeGroup.rotation.y += 0.003;
      globeGroup.rotation.x += (targetRotationX - globeGroup.rotation.x) * 0.04;
      globeGroup.position.x += (mouseX * 0.8 - globeGroup.position.x) * 0.04;
      globeGroup.position.y += (mouseY * 0.5 - globeGroup.position.y) * 0.04;

      atmoMesh.scale.setScalar(1 + Math.sin(elapsedTime * 2) * 0.015);

      satelliteGroup.children.forEach((sat, idx) => {
        const angle = elapsedTime * (0.8 + idx * 0.3) + idx * (Math.PI / 1.5);
        const radius = 9.2 + idx * 1.1;
        sat.position.x = Math.cos(angle) * radius;
        sat.position.y = Math.sin(angle) * Math.cos(Math.PI / 3 + idx * 0.4) * radius;
        sat.position.z = Math.sin(angle) * Math.sin(Math.PI / 3 + idx * 0.4) * radius;
        sat.rotation.x += 0.02;
        sat.rotation.y += 0.03;
      });

      particles.rotation.y = elapsedTime * 0.02;

      if (renderer) {
        renderer.render(scene, camera);
      }
    };

    animate();

    return () => {
      window.removeEventListener('mousemove', onMouseMove);
      window.removeEventListener('resize', handleResize);
      cancelAnimationFrame(animationFrameId);
      if (renderer && renderer.domElement && container.contains(renderer.domElement)) {
        container.removeChild(renderer.domElement);
      }
      scene.clear();
      renderer?.dispose();
    };
  }, []);

  return (
    <div className="relative w-full h-[520px] md:h-[620px] flex items-center justify-center overflow-hidden">
      <div className="glow-orb-emerald w-[350px] h-[350px] top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 opacity-40 pointer-events-none" />
      <div className="glow-orb-cyan w-[260px] h-[260px] top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 opacity-30 pointer-events-none" />
      
      <div ref={containerRef} className="w-full h-full cursor-grab active:cursor-grabbing z-10" />

      {/* Floating Status Badges around Globe */}
      <div className="absolute top-12 left-4 md:left-12 bg-white/90 backdrop-blur-md px-4 py-2.5 rounded-2xl flex items-center gap-3 border border-emerald-200 shadow-md pointer-events-none z-20 animate-float">
        <div className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-ping" />
        <div>
          <p className="text-[10px] uppercase tracking-wider text-emerald-700 font-bold font-mono">Swachh Grid Telemetry</p>
          <p className="text-xs font-semibold text-slate-800">Indore, Delhi, Bengaluru MRFs Active</p>
        </div>
      </div>

      <div className="absolute bottom-12 right-4 md:right-12 bg-white/90 backdrop-blur-md px-4 py-2.5 rounded-2xl flex items-center gap-3 border border-emerald-200 shadow-md pointer-events-none z-20 animate-float" style={{ animationDelay: '1.5s' }}>
        <div className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse" />
        <div>
          <p className="text-[10px] uppercase tracking-wider text-emerald-700 font-bold font-mono">Swachh Bharat 2.0</p>
          <p className="text-xs font-semibold text-slate-800">347 kg Segregated Today</p>
        </div>
      </div>
    </div>
  );
};
