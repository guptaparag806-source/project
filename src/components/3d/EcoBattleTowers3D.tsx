'use client';

import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';
import { EcoBattleTeam } from '@/types';

interface EcoBattleTowers3DProps {
  teamA: EcoBattleTeam;
  teamB: EcoBattleTeam;
}

export const EcoBattleTowers3D: React.FC<EcoBattleTowers3DProps> = ({ teamA, teamB }) => {
  const mountRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!mountRef.current) return;
    const mount = mountRef.current;
    const width = mount.clientWidth || 600;
    const height = 360;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(45, width / height, 0.1, 100);
    camera.position.set(0, 4, 18);
    camera.lookAt(0, 2, 0);

    let renderer: THREE.WebGLRenderer | null = null;
    try {
      renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
      renderer.setSize(width, height);
      renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
      mount.appendChild(renderer.domElement);
    } catch (e) {
      return;
    }

    const battleGroup = new THREE.Group();
    scene.add(battleGroup);

    // Arena Platform
    const platformGeo = new THREE.CylinderGeometry(8, 8.5, 0.6, 32);
    const platformMat = new THREE.MeshStandardMaterial({
      color: 0x09171a,
      emissive: 0x030a0c,
      roughness: 0.8,
      metalness: 0.3,
    });
    const platform = new THREE.Mesh(platformGeo, platformMat);
    platform.position.y = -2;
    battleGroup.add(platform);

    // Arena Energy Ring
    const arenaRingGeo = new THREE.RingGeometry(7.2, 7.8, 48);
    const arenaRingMat = new THREE.MeshBasicMaterial({
      color: 0x10b981,
      side: THREE.DoubleSide,
      transparent: true,
      opacity: 0.4,
    });
    const arenaRing = new THREE.Mesh(arenaRingGeo, arenaRingMat);
    arenaRing.rotation.x = Math.PI / 2;
    arenaRing.position.y = -1.68;
    battleGroup.add(arenaRing);

    // Calculate normalized heights
    const maxPoints = Math.max(teamA.points, teamB.points, 10000);
    const heightA = (teamA.points / maxPoints) * 6 + 1.5;
    const heightB = (teamB.points / maxPoints) * 6 + 1.5;

    // Tower A (Team Vikrant / Left)
    const towerAGroup = new THREE.Group();
    towerAGroup.position.set(-4, -1.7 + heightA / 2, 0);

    const towerAGeo = new THREE.CylinderGeometry(1.2, 1.5, heightA, 6);
    const towerAMat = new THREE.MeshStandardMaterial({
      color: 0x10b981,
      emissive: 0x054d38,
      roughness: 0.2,
      metalness: 0.8,
      transparent: true,
      opacity: 0.85,
    });
    const towerAMesh = new THREE.Mesh(towerAGeo, towerAMat);
    towerAGroup.add(towerAMesh);

    // Tower A Wireframe
    const wireAGeo = new THREE.CylinderGeometry(1.25, 1.55, heightA, 6);
    const wireAMat = new THREE.MeshBasicMaterial({ color: 0x34d399, wireframe: true, transparent: true, opacity: 0.4 });
    const wireAMesh = new THREE.Mesh(wireAGeo, wireAMat);
    towerAGroup.add(wireAMesh);

    // Tower A Beacon Light
    const beaconAGeo = new THREE.SphereGeometry(0.5, 16, 16);
    const beaconAMat = new THREE.MeshBasicMaterial({ color: 0x10b981 });
    const beaconAMesh = new THREE.Mesh(beaconAGeo, beaconAMat);
    beaconAMesh.position.y = heightA / 2 + 0.3;
    towerAGroup.add(beaconAMesh);
    battleGroup.add(towerAGroup);

    // Tower B (Team ABC / Right)
    const towerBGroup = new THREE.Group();
    towerBGroup.position.set(4, -1.7 + heightB / 2, 0);

    const towerBGeo = new THREE.CylinderGeometry(1.2, 1.5, heightB, 6);
    const towerBMat = new THREE.MeshStandardMaterial({
      color: 0x06b6d4,
      emissive: 0x033b45,
      roughness: 0.2,
      metalness: 0.8,
      transparent: true,
      opacity: 0.85,
    });
    const towerBMesh = new THREE.Mesh(towerBGeo, towerBMat);
    towerBGroup.add(towerBMesh);

    const wireBGeo = new THREE.CylinderGeometry(1.25, 1.55, heightB, 6);
    const wireBMat = new THREE.MeshBasicMaterial({ color: 0x38bdf8, wireframe: true, transparent: true, opacity: 0.4 });
    const wireBMesh = new THREE.Mesh(wireBGeo, wireBMat);
    towerBGroup.add(wireBMesh);

    const beaconBGeo = new THREE.SphereGeometry(0.5, 16, 16);
    const beaconBMat = new THREE.MeshBasicMaterial({ color: 0x06b6d4 });
    const beaconBMesh = new THREE.Mesh(beaconBGeo, beaconBMat);
    beaconBMesh.position.y = heightB / 2 + 0.3;
    towerBGroup.add(beaconBMesh);
    battleGroup.add(towerBGroup);

    // Central Energy Beam between Beacons
    const beamPoints = [
      new THREE.Vector3(-4, -1.7 + heightA + 0.3, 0),
      new THREE.Vector3(0, 2.5, 0),
      new THREE.Vector3(4, -1.7 + heightB + 0.3, 0),
    ];
    const beamCurve = new THREE.CatmullRomCurve3(beamPoints);
    const beamTubeGeo = new THREE.TubeGeometry(beamCurve, 32, 0.08, 8, false);
    const beamMat = new THREE.MeshBasicMaterial({
      color: 0xffffff,
      transparent: true,
      opacity: 0.7,
    });
    const beamMesh = new THREE.Mesh(beamTubeGeo, beamMat);
    battleGroup.add(beamMesh);

    // Lights
    const ambLight = new THREE.AmbientLight(0x0a2428, 2.0);
    scene.add(ambLight);

    const lightA = new THREE.PointLight(0x10b981, 4, 15);
    lightA.position.set(-4, heightA, 3);
    scene.add(lightA);

    const lightB = new THREE.PointLight(0x06b6d4, 4, 15);
    lightB.position.set(4, heightB, 3);
    scene.add(lightB);

    // Animation
    let animId: number;
    const clock = new THREE.Clock();

    const animate = () => {
      animId = requestAnimationFrame(animate);
      const time = clock.getElapsedTime();

      // Gentle arena rotation
      battleGroup.rotation.y = Math.sin(time * 0.4) * 0.15;
      towerAGroup.rotation.y = time * 0.5;
      towerBGroup.rotation.y = -time * 0.5;

      // Pulse beacon glow
      beaconAMesh.scale.setScalar(1 + Math.sin(time * 4) * 0.15);
      beaconBMesh.scale.setScalar(1 + Math.cos(time * 4) * 0.15);

      if (renderer) {
        renderer.render(scene, camera);
      }
    };

    animate();

    const handleResize = () => {
      if (!mount || !renderer) return;
      const w = mount.clientWidth;
      camera.aspect = w / height;
      camera.updateProjectionMatrix();
      renderer.setSize(w, height);
    };
    window.addEventListener('resize', handleResize);

    return () => {
      window.removeEventListener('resize', handleResize);
      cancelAnimationFrame(animId);
      if (renderer && renderer.domElement && mount.contains(renderer.domElement)) {
        mount.removeChild(renderer.domElement);
      }
      scene.clear();
      renderer?.dispose();
    };
  }, [teamA.points, teamB.points]);

  return (
    <div className="relative w-full h-[360px] flex items-center justify-center overflow-hidden">
      <div ref={mountRef} className="w-full h-full" />
    </div>
  );
};
