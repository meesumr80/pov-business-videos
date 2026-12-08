import React, { useMemo } from "react";
import * as THREE from "three";
import { fonts } from "../lib/theme";

export type V3 = [number, number, number];

/** "color" = normal render. "depth" = invisible occluder (used in the character layer). */
export const RenderMode = React.createContext<"color" | "depth">("color");

export const INK = "#2a2230";
const OUTLINE_W = 0.028;

/** 3-step cel shading ramp. */
const gradient = (() => {
  const d = new Uint8Array([120, 195, 255]);
  const t = new THREE.DataTexture(d, 3, 1, THREE.RedFormat);
  t.minFilter = THREE.NearestFilter;
  t.magFilter = THREE.NearestFilter;
  t.needsUpdate = true;
  return t;
})();

type MProps = {
  color?: string;
  map?: THREE.Texture | null;
  emissive?: string;
  emissiveIntensity?: number;
  transparent?: boolean;
  opacity?: number;
  side?: THREE.Side;
  basic?: boolean;
  toneMapped?: boolean;
  roughness?: number;
  metalness?: number;
};

/** Cel-shaded material that turns into an invisible depth occluder in the character layer. */
export const M: React.FC<MProps> = ({ color = "#ffffff", map, emissive, emissiveIntensity = 1, transparent, opacity = 1, side, basic }) => {
  const mode = React.useContext(RenderMode);
  if (mode === "depth") return <meshBasicMaterial colorWrite={false} depthWrite={!transparent && opacity >= 1} />;
  if (basic) return <meshBasicMaterial color={color} map={map ?? null} transparent={transparent} opacity={opacity} side={side} toneMapped={false} />;
  return (
    <meshToonMaterial
      color={color}
      map={map ?? null}
      gradientMap={gradient}
      emissive={emissive ?? "#000000"}
      emissiveIntensity={emissive ? emissiveIntensity : 0}
      transparent={transparent}
      opacity={opacity}
      side={side}
    />
  );
};

export const Mat: React.FC<{ c: string; rough?: number; metal?: number; emissive?: string; ei?: number; opacity?: number }> = ({ c, emissive, ei = 1, opacity }) => (
  <M color={c} emissive={emissive} emissiveIntensity={ei} transparent={opacity !== undefined} opacity={opacity ?? 1} />
);

/** Dark back-face shell that reads as an ink outline. Pass the geometry as children. */
export const Hull: React.FC<{ scale: V3 | number; children: React.ReactNode }> = ({ scale, children }) => {
  const mode = React.useContext(RenderMode);
  if (mode === "depth") return null;
  return (
    <mesh scale={scale}>
      {children}
      <meshBasicMaterial color={INK} side={THREE.BackSide} toneMapped={false} />
    </mesh>
  );
};

type Common = { p?: V3; rot?: V3; c: string; shadow?: boolean; rough?: number; metal?: number; emissive?: string; ei?: number; opacity?: number; line?: number };

const big = (s: number[]) => Math.max(...s) > 7;

/** Box. `s` = size. `shadow={false}` also drops the outline (for decals). */
export const B: React.FC<Common & { s: V3; r?: number }> = ({ p = [0, 0, 0], rot, s, c, shadow = true, line = OUTLINE_W, ...m }) => (
  <group position={p} rotation={rot}>
    <mesh>
      <boxGeometry args={s} />
      <Mat c={c} {...m} />
    </mesh>
    {shadow && !big(s) && m.opacity === undefined ? (
      <Hull scale={[1 + (2 * line) / s[0], 1 + (2 * line) / s[1], 1 + (2 * line) / s[2]]}>
        <boxGeometry args={s} />
      </Hull>
    ) : null}
  </group>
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
  line = OUTLINE_W,
  ...m
}) => (
  <group position={p} rotation={rot}>
    <mesh>
      <cylinderGeometry args={[r2 ?? r, r, h, seg]} />
      <Mat c={c} {...m} />
    </mesh>
    {shadow && !big([r * 2, h]) && m.opacity === undefined ? (
      <Hull scale={[1 + line / Math.max(r, r2 ?? r, 0.02), 1 + (2 * line) / h, 1 + line / Math.max(r, r2 ?? r, 0.02)]}>
        <cylinderGeometry args={[r2 ?? r, r, h, seg]} />
      </Hull>
    ) : null}
  </group>
);

export const Sp: React.FC<Common & { r: number; sc?: V3 }> = ({ p = [0, 0, 0], rot, r, sc, c, shadow = true, line = OUTLINE_W, ...m }) => (
  <group position={p} rotation={rot} scale={sc}>
    <mesh>
      <sphereGeometry args={[r, 32, 22]} />
      <Mat c={c} {...m} />
    </mesh>
    {shadow && m.opacity === undefined ? (
      <Hull scale={1 + line / r}>
        <sphereGeometry args={[r, 32, 22]} />
      </Hull>
    ) : null}
  </group>
);

/** Capsule along Y (limbs, torsos) with outline. */
export const Cap: React.FC<Common & { r: number; len: number }> = ({ p = [0, 0, 0], rot, r, len, c, shadow = true, line = OUTLINE_W, ...m }) => (
  <group position={p} rotation={rot}>
    <mesh>
      <capsuleGeometry args={[r, len, 8, 20]} />
      <Mat c={c} {...m} />
    </mesh>
    {shadow ? (
      <Hull scale={[1 + line / r, 1 + (2 * line) / (len + 2 * r), 1 + line / r]}>
        <capsuleGeometry args={[r, len, 8, 20]} />
      </Hull>
    ) : null}
  </group>
);

export const Torus: React.FC<Common & { r: number; tube: number; arc?: number }> = ({
  p = [0, 0, 0],
  rot,
  r,
  tube,
  arc = Math.PI * 2,
  c,
  ...m
}) => (
  <mesh position={p} rotation={rot}>
    <torusGeometry args={[r, tube, 14, 40, arc]} />
    <Mat c={c} {...m} />
  </mesh>
);

/** Soft beam of light under a lamp (additive cone). Only drawn in the set layer. */
export const Beam: React.FC<{ p: V3; r?: number; h?: number; color?: string; opacity?: number }> = ({ p, r = 2.2, h = 5, color = "#fff3d0", opacity = 0.1 }) => {
  const mode = React.useContext(RenderMode);
  if (mode === "depth") return null;
  return (
    <mesh position={[p[0], p[1] - h / 2, p[2]]}>
      <cylinderGeometry args={[0.15, r, h, 32, 1, true]} />
      <meshBasicMaterial color={color} transparent opacity={opacity} blending={THREE.AdditiveBlending} depthWrite={false} side={THREE.DoubleSide} toneMapped={false} />
    </mesh>
  );
};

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
      <M map={tex} transparent basic={glow} />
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
  tint = "#ffffff",
}) => (
  <mesh position={p} rotation={rot}>
    <planeGeometry args={size} />
    <M map={tex} color={tint} />
  </mesh>
);

/** Seeded random, deterministic across renders. */
export const rand = (seed: number) => {
  const x = Math.sin(seed * 127.1 + 311.7) * 43758.5453;
  return x - Math.floor(x);
};
