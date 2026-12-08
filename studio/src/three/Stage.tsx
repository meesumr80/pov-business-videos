import React, { useEffect, useState } from "react";
import { ThreeCanvas } from "@remotion/three";
import { useThree } from "@react-three/fiber";
import * as THREE from "three";
import { continueRender, delayRender, Easing, interpolate, useCurrentFrame } from "remotion";
import { fonts } from "../lib/theme";
import { V3 } from "./prims";

/** A camera framing; `to` makes it glide over the shot. */
export type Cam = {
  p: V3;
  l: V3;
  fov?: number;
  to?: { p: V3; l: V3; fov?: number };
  shake?: number;
};

export type Env = "day" | "warm" | "night" | "dim" | "studio" | "cold" | "dark";

const ENVS: Record<
  Env,
  { bg: string; hemi: [string, string, number]; key: [string, number]; keyPos: V3; fill: [string, number]; fog?: [number, number] }
> = {
  day: { bg: "#bfe3f2", hemi: ["#fff6e8", "#8a7f70", 1.15], key: ["#fff1d6", 2.2], keyPos: [6, 12, 8], fill: ["#cfe6ff", 0.5] },
  warm: { bg: "#3a2a22", hemi: ["#ffe3c2", "#5a4030", 1.0], key: ["#ffd29a", 2.0], keyPos: [-5, 10, 7], fill: ["#ffb98a", 0.35] },
  night: { bg: "#141c33", hemi: ["#9fb3ff", "#2a2235", 0.75], key: ["#ffe2b0", 1.6], keyPos: [4, 10, 8], fill: ["#6d84d8", 0.45] },
  dim: { bg: "#2a2c2e", hemi: ["#d9d4c7", "#3a3530", 0.65], key: ["#e8e2d0", 1.15], keyPos: [3, 10, 6], fill: ["#9fb4c4", 0.25] },
  studio: { bg: "#f3e7cf", hemi: ["#fffaf0", "#b9a88a", 1.25], key: ["#ffffff", 1.8], keyPos: [5, 11, 9], fill: ["#ffe9c9", 0.5] },
  cold: { bg: "#cfd8de", hemi: ["#e9f2ff", "#6d7680", 1.0], key: ["#f4f8ff", 1.8], keyPos: [-6, 12, 8], fill: ["#d6e4ff", 0.45] },
  dark: { bg: "#0e0e12", hemi: ["#8a8fb0", "#1a1820", 0.45], key: ["#ffd9a0", 0.9], keyPos: [2, 9, 6], fill: ["#5060a0", 0.2] },
};

let fontsPromise: Promise<unknown> | null = null;
const loadFonts = () => {
  if (!fontsPromise) {
    fontsPromise = Promise.all([
      document.fonts.load(`700 64px ${fonts.ui}`),
      document.fonts.load(`500 64px ${fonts.ui}`),
      document.fonts.load(`400 64px ${fonts.hand}`),
    ]).catch(() => undefined);
  }
  return fontsPromise;
};

const lerp3 = (a: V3, b: V3, t: number): V3 => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t];

const Rig: React.FC<{ cam: Cam; dur: number }> = ({ cam, dur }) => {
  const frame = useCurrentFrame();
  const { camera } = useThree();
  const t = cam.to
    ? interpolate(frame, [0, Math.max(1, dur)], [0, 1], {
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
        easing: Easing.inOut(Easing.sin),
      })
    : 0;
  const p = cam.to ? lerp3(cam.p, cam.to.p, t) : cam.p;
  const l = cam.to ? lerp3(cam.l, cam.to.l, t) : cam.l;
  const fov = cam.to?.fov !== undefined ? (cam.fov ?? 30) + (cam.to.fov - (cam.fov ?? 30)) * t : (cam.fov ?? 30);
  const sh = cam.shake ?? 0;
  const jx = sh ? (Math.sin(frame * 1.7) + Math.sin(frame * 2.9)) * 0.02 * sh : 0;
  const jy = sh ? (Math.sin(frame * 2.3) + Math.cos(frame * 3.7)) * 0.02 * sh : 0;
  camera.position.set(p[0] + jx, p[1] + jy, p[2]);
  camera.lookAt(l[0] + jx, l[1] + jy, l[2]);
  const pc = camera as THREE.PerspectiveCamera;
  if (pc.fov !== fov) {
    pc.fov = fov;
    pc.updateProjectionMatrix();
  }
  return null;
};

/** One 3D scene: lights, camera, and whatever set/cast is passed as children. */
export const Stage3D: React.FC<{
  cam: Cam;
  env?: Env;
  dur: number;
  children: React.ReactNode;
  exposure?: number;
}> = ({ cam, env = "day", dur, children, exposure = 1 }) => {
  const [ready, setReady] = useState(false);
  const [handle] = useState(() => delayRender("Loading fonts for 3D labels"));
  useEffect(() => {
    loadFonts().then(() => {
      setReady(true);
      continueRender(handle);
    });
  }, [handle]);
  const e = ENVS[env];
  if (!ready) return null;
  return (
    <ThreeCanvas
      width={1920}
      height={1080}
      shadows
      flat
      camera={{ fov: cam.fov ?? 30, near: 0.1, far: 200, position: cam.p }}
      style={{ backgroundColor: e.bg }}
    >
      <color attach="background" args={[e.bg]} />
      {e.fog ? <fog attach="fog" args={[e.bg, e.fog[0], e.fog[1]]} /> : null}
      <Rig cam={cam} dur={dur} />
      <hemisphereLight args={[e.hemi[0], e.hemi[1], e.hemi[2] * exposure]} />
      <directionalLight
        position={e.keyPos}
        color={e.key[0]}
        intensity={e.key[1] * exposure}
        castShadow
        shadow-mapSize={[2048, 2048]}
        shadow-camera-left={-16}
        shadow-camera-right={16}
        shadow-camera-top={16}
        shadow-camera-bottom={-16}
        shadow-camera-near={0.5}
        shadow-camera-far={60}
        shadow-bias={-0.0004}
        shadow-normalBias={0.02}
      />
      <directionalLight position={[-e.keyPos[0], 6, 10]} color={e.fill[0]} intensity={e.fill[1] * exposure} />
      {children}
    </ThreeCanvas>
  );
};
