"use client";

import { useTexture } from "@react-three/drei";
import { useFrame, useThree } from "@react-three/fiber";
import { useEffect, useMemo, useRef } from "react";
import * as THREE from "three";
import { PHOTO_MATTES, USE_PHOTO_MATTES, type PhotoMatte } from "@/lib/gymPhotos";
import { clamp, scrollState } from "@/lib/scrollState";
import { GymSet } from "./GymSet";
import { useGymMaterials } from "./useGymMaterials";

const CAMERA_POS: THREE.Vector3[] = [
  new THREE.Vector3(-5.25, 1.3, 9.5),
  new THREE.Vector3(5.2, 2.0, 3.2),
  new THREE.Vector3(-3.2, 1.25, -20.5),
  new THREE.Vector3(0.8, 2.5, -37),
  new THREE.Vector3(0, 2.0, -52.5),
];
const CAMERA_LOOK: THREE.Vector3[] = [
  new THREE.Vector3(-5.25, 2.7, 2),
  new THREE.Vector3(-1, 1.3, -8),
  new THREE.Vector3(1.2, 0.5, -30),
  new THREE.Vector3(-0.5, 1, -45),
  new THREE.Vector3(0, 2.2, -60),
];

/* Electric-blue, ice-white, and midnight-navy lighting per zone. */
const MOOD_KEY = ["#6dd5ff", "#dbeafe", "#38bdf8", "#60a5fa", "#00a3ff"].map((c) => new THREE.Color(c));
const MOOD_FOG = ["#060913", "#070c1a", "#081024", "#070d1d", "#050914"].map((c) => new THREE.Color(c));
const MOOD_AMBIENT = [0.55, 0.65, 0.55, 0.5, 0.55];
const MOOD_FOG_FAR = [34, 30, 28, 26, 26];

const LAST = CAMERA_POS.length - 1;
const smooth = (x: number) => x * x * (3 - 2 * x);

function pathT(zoneFloat: number): { u: number; seg: number; f: number } {
  const t = clamp(zoneFloat - 0.5, 0, LAST);
  const seg = Math.min(Math.floor(t), LAST - 1);
  const f = smooth(t - seg);
  return { u: (seg + f) / LAST, seg, f };
}

interface RigProps {
  snapZone: number | null;
  lowPower: boolean;
}

function CameraRig({ snapZone, lowPower }: RigProps) {
  const camera = useThree((s) => s.camera);
  const scene = useThree((s) => s.scene);
  const invalidate = useThree((s) => s.invalidate);

  const posCurve = useMemo(() => new THREE.CatmullRomCurve3(CAMERA_POS, false, "centripetal"), []);
  const lookCurve = useMemo(() => new THREE.CatmullRomCurve3(CAMERA_LOOK, false, "centripetal"), []);

  const keyLight = useRef<THREE.PointLight>(null);
  const ambient = useRef<THREE.AmbientLight>(null);
  const fog = useMemo(() => new THREE.Fog(MOOD_FOG[0]!.clone(), 6, 34), []);

  const state = useMemo(
    () => ({
      pos: CAMERA_POS[0]!.clone(),
      look: CAMERA_LOOK[0]!.clone(),
      targetPos: new THREE.Vector3(),
      targetLook: new THREE.Vector3(),
      initialised: false,
    }),
    [],
  );

  useEffect(() => {
    scene.fog = fog;
    scene.background = fog.color;
    return () => {
      scene.fog = null;
      scene.background = null;
    };
  }, [scene, fog]);

  useEffect(() => {
    const wake = () => invalidate();
    window.addEventListener("scroll", wake, { passive: true });
    window.addEventListener("resize", wake);
    return () => {
      window.removeEventListener("scroll", wake);
      window.removeEventListener("resize", wake);
    };
  }, [invalidate]);

  useEffect(() => {
    invalidate();
  }, [snapZone, invalidate]);

  useFrame((frame, delta) => {
    const zoneFloat = snapZone === null ? scrollState.zoneFloat : 0.5 + (snapZone / 7) * 4;
    const { u, seg, f } = pathT(zoneFloat);

    posCurve.getPoint(u, state.targetPos);
    lookCurve.getPoint(u, state.targetLook);

    if (!lowPower && snapZone === null) {
      state.targetPos.x += frame.pointer.x * 0.35;
      state.targetPos.y += frame.pointer.y * 0.18;
      state.targetPos.y += clamp(scrollState.velocity, -40, 40) * -0.002;
    }

    if (!state.initialised || snapZone !== null) {
      state.pos.copy(state.targetPos);
      state.look.copy(state.targetLook);
      state.initialised = true;
    } else {
      const k = 1 - Math.exp(-delta * (lowPower ? 8 : 5));
      state.pos.lerp(state.targetPos, k);
      state.look.lerp(state.targetLook, k);
    }

    camera.position.copy(state.pos);
    camera.lookAt(state.look);

    const a = seg;
    const b = Math.min(seg + 1, LAST);
    fog.color.copy(MOOD_FOG[a]!).lerp(MOOD_FOG[b]!, f);
    fog.far = THREE.MathUtils.lerp(MOOD_FOG_FAR[a]!, MOOD_FOG_FAR[b]!, f);
    if (keyLight.current) {
      keyLight.current.color.copy(MOOD_KEY[a]!).lerp(MOOD_KEY[b]!, f);
      keyLight.current.position.set(state.pos.x, state.pos.y + 1.5, state.pos.z - 2.5);
    }
    if (ambient.current) {
      ambient.current.intensity = THREE.MathUtils.lerp(MOOD_AMBIENT[a]!, MOOD_AMBIENT[b]!, f);
    }

    if (state.pos.distanceToSquared(state.targetPos) > 1e-5) invalidate();
  });

  return (
    <>
      <ambientLight ref={ambient} intensity={0.55} />
      <hemisphereLight args={["#bfdbfe", "#06080f", 0.4]} />
      <pointLight ref={keyLight} intensity={20} distance={18} decay={1.6} />
    </>
  );
}

function ZoneLights() {
  return (
    <>
      <pointLight position={[-5.25, 4.6, 6]} color="#93c5fd" intensity={42} distance={14} decay={1.7} />
      <pointLight position={[-5.25, 2, 4]} color="#00a3ff" intensity={16} distance={7} decay={2} />
      <pointLight position={[0, 5.8, -5]} color="#e0f2fe" intensity={55} distance={18} decay={1.6} />
      <pointLight position={[0, 5.8, -12]} color="#bae6fd" intensity={45} distance={16} decay={1.6} />
      <pointLight position={[0, 4.5, -27]} color="#00a3ff" intensity={42} distance={16} decay={1.7} />
      <pointLight position={[-4.5, 2.5, -43]} color="#38bdf8" intensity={34} distance={12} decay={1.8} />
      <pointLight position={[4.6, 2.0, -43.5]} color="#0066ff" intensity={28} distance={11} decay={1.8} />
      <pointLight position={[0, 3, -56.5]} color="#00a3ff" intensity={50} distance={16} decay={1.6} />
    </>
  );
}

function Dust({ count }: { count: number }) {
  const ref = useRef<THREE.Points>(null);
  const geometry = useMemo(() => {
    const g = new THREE.BufferGeometry();
    const arr = new Float32Array(count * 3);
    let s = 11;
    const r = () => {
      s = (s * 16807) % 2147483647;
      return (s - 1) / 2147483646;
    };
    for (let i = 0; i < count; i++) {
      arr[i * 3] = (r() - 0.5) * 18;
      arr[i * 3 + 1] = r() * 6.5;
      arr[i * 3 + 2] = 12 - r() * 76;
    }
    g.setAttribute("position", new THREE.BufferAttribute(arr, 3));
    return g;
  }, [count]);
  const material = useMemo(
    () =>
      new THREE.PointsMaterial({
        color: "#7dd3fc",
        size: 0.035,
        transparent: true,
        opacity: 0.55,
        depthWrite: false,
        sizeAttenuation: true,
      }),
    [],
  );

  useEffect(
    () => () => {
      geometry.dispose();
      material.dispose();
    },
    [geometry, material],
  );

  useFrame(({ clock }) => {
    if (!ref.current) return;
    const t = clock.getElapsedTime();
    ref.current.position.y = Math.sin(t * 0.15) * 0.25;
    ref.current.position.x = Math.cos(t * 0.1) * 0.15;
  });

  return <points ref={ref} geometry={geometry} material={material} />;
}

function PhotoMatteLayer({ matte, snapZone }: { matte: PhotoMatte; snapZone: number | null }) {
  const texture = useTexture(matte.src);
  const camera = useThree((s) => s.camera) as THREE.PerspectiveCamera;
  const ref = useRef<THREE.Mesh>(null);
  const DIST = 4;

  const material = useMemo(() => {
    texture.colorSpace = THREE.SRGBColorSpace;
    return new THREE.MeshBasicMaterial({
      map: texture,
      transparent: true,
      depthTest: false,
      depthWrite: false,
      toneMapped: false,
      color: new THREE.Color(0.84, 0.88, 0.96),
    });
  }, [texture]);
  useEffect(() => () => material.dispose(), [material]);

  const pose = useMemo(() => {
    const from = CAMERA_POS[matte.zone]!;
    const to = CAMERA_LOOK[matte.zone]!;
    const dir = to.clone().sub(from).normalize();
    const obj = new THREE.Object3D();
    obj.position.copy(from).addScaledVector(dir, DIST);
    obj.lookAt(from);
    return obj;
  }, [matte.zone]);

  useFrame(() => {
    const mesh = ref.current;
    if (!mesh) return;
    const zoneFloat = snapZone === null ? scrollState.zoneFloat : 0.5 + (snapZone / 7) * 4;
    const t = clamp(zoneFloat - 0.5, 0, LAST);
    const d = Math.abs(t - matte.zone);
    const opacity = 1 - THREE.MathUtils.smoothstep(d, 0.08, 0.42);
    material.opacity = opacity;
    mesh.visible = opacity > 0.001;
    if (!mesh.visible) return;

    const h = 2 * DIST * Math.tan(THREE.MathUtils.degToRad(camera.fov / 2));
    const w = h * camera.aspect;
    const cover = w / h > matte.aspect ? [w, w / matte.aspect] : [h * matte.aspect, h];
    const push = 1.08 + (t - matte.zone) * 0.12;
    mesh.scale.set(cover[0]! * push, cover[1]! * push, 1);
  });

  return (
    <mesh ref={ref} position={pose.position} quaternion={pose.quaternion} material={material} renderOrder={1000}>
      <planeGeometry args={[1, 1]} />
    </mesh>
  );
}

export interface GymSceneProps {
  snapZone: number | null;
  lowPower: boolean;
}

export default function GymScene({ snapZone, lowPower }: GymSceneProps) {
  const materials = useGymMaterials();
  return (
    <>
      <CameraRig snapZone={snapZone} lowPower={lowPower} />
      <ZoneLights />
      <GymSet m={materials} />
      <Dust count={lowPower ? 150 : 420} />
      {USE_PHOTO_MATTES &&
        PHOTO_MATTES.map((m) => <PhotoMatteLayer key={m.src} matte={m} snapZone={snapZone} />)}
    </>
  );
}

useTexture.preload([...PHOTO_MATTES.map((m) => m.src)]);
