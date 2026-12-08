import React, { useMemo } from "react";
import * as THREE from "three";
import { fonts } from "../lib/theme";

export type V3 = [number, number, number];

/** Matte "clay toy" material used everywhere. */
export const Mat: React.FC<{ c: string; rough?: number; metal?: number; emissive?: string; ei?: number; opacity?: number }> = ({
  c,
  rough = 0.82,
  metal = 0,
  emissive,
  ei = 1,
  opacity,
}) => (
  <meshStandardMaterial
    color={c}
    roughness={rough}
    metalness={metal}
    emissive={emissive ?? "#000000"}
    emissiveIntensity={emissive ? ei : 0}
    transparent={opacity !== undefined}
    opacity={opacity ?? 1}
  />
);

type Common = { p?: V3; rot?: V3; c: string; shadow?: boolean; rough?: number; metal?: number; emissive?: string; ei?: number; opacity?: number };

/** Box. `s` = size. */
export const B: React.FC<Common & { s: V3; r?: number }> = ({ p = [0, 0, 0], rot, s, c, shadow = true, ...m }) => (
  <mesh position={p} rotation={rot} castShadow={shadow} receiveShadow>
    <boxGeometry args={s} />
    <Mat c={c} {...m} />
  </mesh>
);

/** Cylinder standing on Y. */
export const Cy: React.FC<Common & { r: number; r2?: number; h: number; seg?: number }> = ({
  p = [0, 0, 0],
  rot,
  r,
  r2,
  h,
  seg = 28,
  c,
  shadow = true,
  ...m
}) => (
  <mesh position={p} rotation={rot} castShadow={shadow} receiveShadow>
    <cylinderGeometry args={[r2 ?? r, r, h, seg]} />
    <Mat c={c} {...m} />
  </mesh>
);

export const Sp: React.FC<Common & { r: number; sc?: V3 }> = ({ p = [0, 0, 0], rot, r, sc, c, shadow = true, ...m }) => (
  <mesh position={p} rotation={rot} scale={sc} castShadow={shadow} receiveShadow>
    <sphereGeometry args={[r, 28, 20]} />
    <Mat c={c} {...m} />
  </mesh>
);

export const Torus: React.FC<Common & { r: number; tube: number; arc?: number }> = ({
  p = [0, 0, 0],
  rot,
  r,
  tube,
  arc = Math.PI * 2,
  c,
  shadow = false,
  ...m
}) => (
  <mesh position={p} rotation={rot} castShadow={shadow}>
    <torusGeometry args={[r, tube, 14, 40, arc]} />
    <Mat c={c} {...m} />
  </mesh>
);

/** Flat disc facing +Z. */
export const Disc: React.FC<Common & { r: number }> = ({ p = [0, 0, 0], rot, r, c, ...m }) => (
  <mesh position={p} rotation={rot}>
    <circleGeometry args={[r, 40]} />
    <Mat c={c} {...m} />
  </mesh>
);

/* ---------- canvas textures ---------- */

const texCache = new Map<string, THREE.CanvasTexture>();

/** A text label drawn to a canvas. Fonts are loaded before any 3D stage renders. */
export const useLabelTexture = (
  text: string,
  o: { w?: number; h?: number; bg?: string; fg?: string; size?: number; border?: string; font?: string; radius?: number } = {},
) => {
  const { w = 512, h = 128, bg = "#fdf6e3", fg = "#2b2118", size = 72, border, font = fonts.ui, radius = 18 } = o;
  const key = JSON.stringify([text, w, h, bg, fg, size, border, font, radius]);
  return useMemo(() => {
    const hit = texCache.get(key);
    if (hit) return hit;
    const cv = document.createElement("canvas");
    cv.width = w;
    cv.height = h;
    const g = cv.getContext("2d")!;
    if (bg !== "transparent") {
      g.fillStyle = bg;
      g.beginPath();
      g.roundRect(0, 0, w, h, radius);
      g.fill();
    }
    if (border) {
      g.strokeStyle = border;
      g.lineWidth = Math.max(6, h * 0.06);
      g.beginPath();
      g.roundRect(g.lineWidth / 2, g.lineWidth / 2, w - g.lineWidth, h - g.lineWidth, radius);
      g.stroke();
    }
    g.fillStyle = fg;
    g.textAlign = "center";
    g.textBaseline = "middle";
    let s = size;
    g.font = `700 ${s}px ${font}, Arial, sans-serif`;
    while (g.measureText(text).width > w * 0.9 && s > 10) {
      s -= 2;
      g.font = `700 ${s}px ${font}, Arial, sans-serif`;
    }
    g.fillText(text, w / 2, h / 2 + s * 0.04);
    const t = new THREE.CanvasTexture(cv);
    t.colorSpace = THREE.SRGBColorSpace;
    t.anisotropy = 4;
    texCache.set(key, t);
    return t;
  }, [key]); // eslint-disable-line react-hooks/exhaustive-deps
};

/** Flat sign with text, facing +Z. `size` = [width, height] in world units. */
export const Sign: React.FC<{
  text: string;
  p?: V3;
  rot?: V3;
  size?: [number, number];
  bg?: string;
  fg?: string;
  border?: string;
  glow?: boolean;
  font?: string;
}> = ({ text, p = [0, 0, 0], rot, size = [2, 0.5], bg, fg, border, glow, font }) => {
  const px = 128;
  const tex = useLabelTexture(text, {
    w: Math.round((size[0] / size[1]) * px * 2),
    h: px * 2,
    bg,
    fg,
    border,
    size: px * 1.25,
    font,
  });
  return (
    <mesh position={p} rotation={rot}>
      <planeGeometry args={size} />
      {glow ? (
        <meshBasicMaterial map={tex} transparent toneMapped={false} />
      ) : (
        <meshStandardMaterial map={tex} transparent roughness={0.9} />
      )}
    </mesh>
  );
};

/** Procedural canvas texture (checker floors, brick, windows). Cached per key. */
export const useCanvasTex = (key: string, w: number, h: number, draw: (g: CanvasRenderingContext2D) => void, repeat: [number, number] = [1, 1]) =>
  useMemo(() => {
    const k = `${key}|${repeat.join(",")}`;
    const hit = texCache.get(k);
    if (hit) return hit;
    const cv = document.createElement("canvas");
    cv.width = w;
    cv.height = h;
    draw(cv.getContext("2d")!);
    const t = new THREE.CanvasTexture(cv);
    t.colorSpace = THREE.SRGBColorSpace;
    t.wrapS = t.wrapT = THREE.RepeatWrapping;
    t.repeat.set(repeat[0], repeat[1]);
    t.anisotropy = 8;
    texCache.set(k, t);
    return t;
  }, [key, repeat[0], repeat[1]]); // eslint-disable-line react-hooks/exhaustive-deps

/** Textured plane (floor/wall). Floors: rot [-PI/2,0,0]. */
export const TexPlane: React.FC<{ tex: THREE.Texture; p?: V3; rot?: V3; size: [number, number]; rough?: number; tint?: string }> = ({
  tex,
  p = [0, 0, 0],
  rot,
  size,
  rough = 0.9,
  tint = "#ffffff",
}) => (
  <mesh position={p} rotation={rot} receiveShadow>
    <planeGeometry args={size} />
    <meshStandardMaterial map={tex} roughness={rough} color={tint} />
  </mesh>
);

/** Seeded random, deterministic across renders. */
export const rand = (seed: number) => {
  const x = Math.sin(seed * 127.1 + 311.7) * 43758.5453;
  return x - Math.floor(x);
};
