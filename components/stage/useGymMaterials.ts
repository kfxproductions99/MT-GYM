"use client";

import { useEffect, useMemo } from "react";
import * as THREE from "three";
import {
  createAcousticPanelTexture,
  createLedDotTexture,
  createMTLogoTexture,
  createRubberFloorTexture,
  createTurfTexture,
} from "./textures";

export interface GymMaterials {
  floor: THREE.MeshStandardMaterial;
  wall: THREE.MeshStandardMaterial;
  ceiling: THREE.MeshStandardMaterial;
  steel: THREE.MeshStandardMaterial;
  blackSteel: THREE.MeshStandardMaterial;
  chrome: THREE.MeshStandardMaterial;
  rubber: THREE.MeshStandardMaterial;
  platform: THREE.MeshStandardMaterial;
  turf: THREE.MeshStandardMaterial;
  mat: THREE.MeshStandardMaterial;
  glowBlue: THREE.MeshBasicMaterial;
  glowWhite: THREE.MeshBasicMaterial;
  glowCyan: THREE.MeshBasicMaterial;
  glowDeepBlue: THREE.MeshBasicMaterial;
  panel: THREE.MeshStandardMaterial;
  navyPad: THREE.MeshStandardMaterial;
  ledPillar: THREE.MeshBasicMaterial;
  mtSign: THREE.MeshBasicMaterial;
}

export function useGymMaterials(): GymMaterials {
  const materials = useMemo<GymMaterials>(() => {
    const rubberFloor = createRubberFloorTexture();
    const panel = createAcousticPanelTexture();
    const led = createLedDotTexture();
    const turf = createTurfTexture();
    const mtLogo = createMTLogoTexture();
    const std = (p: THREE.MeshStandardMaterialParameters) => new THREE.MeshStandardMaterial(p);
    const glow = (color: string) => new THREE.MeshBasicMaterial({ color, toneMapped: false });

    return {
      floor: std({ map: rubberFloor, roughness: 0.55, metalness: 0.12, color: "#cbd5e1" }),
      wall: std({ color: "#080d1a", roughness: 0.9, metalness: 0.08 }),
      ceiling: std({ color: "#05070e", roughness: 1 }),
      steel: std({ color: "#1e2c4a", roughness: 0.36, metalness: 0.85 }),
      blackSteel: std({ color: "#0b101b", roughness: 0.48, metalness: 0.72 }),
      chrome: std({ color: "#cbd5e1", roughness: 0.16, metalness: 1 }),
      rubber: std({ color: "#e2e8f0", roughness: 0.75, metalness: 0.08 }),
      platform: std({ color: "#101a2e", roughness: 0.72, metalness: 0.15 }),
      turf: std({ map: turf, roughness: 0.95, metalness: 0.05 }),
      mat: std({ color: "#0f172a", roughness: 0.92 }),
      glowBlue: glow("#00a3ff"),
      glowWhite: glow("#e6f4ff"),
      glowCyan: glow("#38bdf8"),
      glowDeepBlue: glow("#0057ff"),
      panel: std({ map: panel, roughness: 0.85 }),
      navyPad: std({ color: "#122140", roughness: 0.6, metalness: 0.1 }),
      ledPillar: new THREE.MeshBasicMaterial({ map: led, toneMapped: false }),
      mtSign: new THREE.MeshBasicMaterial({ map: mtLogo, toneMapped: false }),
    };
  }, []);

  useEffect(
    () => () => {
      Object.values(materials).forEach((m: THREE.Material) => {
        if (m instanceof THREE.MeshStandardMaterial || m instanceof THREE.MeshBasicMaterial) m.map?.dispose();
        m.dispose();
      });
    },
    [materials],
  );

  return materials;
}
