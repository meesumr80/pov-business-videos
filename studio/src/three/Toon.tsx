import React from "react";
import { Easing, interpolate, useCurrentFrame } from "remotion";
import { B, Cy, Disc, Mat, Sp, Torus, V3 } from "./prims";

export type Expr = "neutral" | "happy" | "worried" | "shocked" | "smug" | "tired" | "angry" | "sad" | "laugh";

type Look = {
  skin: string;
  top: string; // torso
  sleeve: string;
  pants: string;
  shoes: string;
  hat?: "beanie" | "cap";
  hatColor?: string;
  hair?: "short" | "bun" | "long" | "curly" | "bald";
  hairColor?: string;
  stripes?: boolean; // hi-vis vest stripes
  collar?: string;
  glasses?: boolean;
  mustache?: string;
  apron?: string;
  size?: number;
  wide?: number;
};

export const CAST3D: Record<string, Look> = {
  you: { skin: "#c68a5c", top: "#f28a1e", sleeve: "#4d6787", pants: "#2e3d5a", shoes: "#2b2118", hat: "beanie", hatColor: "#e3a72f", stripes: true },
  youOwner: { skin: "#c68a5c", top: "#26406e", sleeve: "#26406e", pants: "#4a4238", shoes: "#2b2118", hat: "beanie", hatColor: "#e3a72f", collar: "#f3efe4" },
  youLate: { skin: "#c68a5c", top: "#383c44", sleeve: "#383c44", pants: "#22252b", shoes: "#1a1a1a", hat: "beanie", hatColor: "#e3a72f", collar: "#9aa2ad" },
  maya: { skin: "#8a573a", top: "#2a9d8f", sleeve: "#2a9d8f", pants: "#3b3355", shoes: "#5a2e2e", hair: "bun", hairColor: "#20140f" },
  derek: { skin: "#f0c393", top: "#c0392b", sleeve: "#c0392b", pants: "#33404f", shoes: "#3a2b20", hair: "short", hairColor: "#8a5a2b", size: 1.06, wide: 1.12 },
  okafor: {
    skin: "#5b3a27",
    top: "#5f7b8c",
    sleeve: "#5f7b8c",
    pants: "#3a4a58",
    shoes: "#2b2118",
    hair: "short",
    hairColor: "#cfcac0",
    glasses: true,
    mustache: "#d8d2c6",
    apron: "#7a5a3a",
  },
  lin: { skin: "#f0c9a0", top: "#8e6bb0", sleeve: "#8e6bb0", pants: "#4a4060", shoes: "#3a3030", hair: "bun", hairColor: "#55524f", size: 0.94 },
  daniel: { skin: "#a86b45", top: "#3f8f5a", sleeve: "#3f8f5a", pants: "#2f3a45", shoes: "#222", hat: "cap", hatColor: "#2a5e3d" },
  rosa: { skin: "#d39a6c", top: "#e07a8f", sleeve: "#e07a8f", pants: "#40344a", shoes: "#4a2a30", hair: "long", hairColor: "#2a1a14", apron: "#f2e6c8" },
  relative1: { skin: "#e7b98c", top: "#a0522d", sleeve: "#a0522d", pants: "#3d3a35", shoes: "#2b2118", hair: "short", hairColor: "#bdb6aa", size: 0.98 },
  relative2: { skin: "#d9a57a", top: "#6c8ebf", sleeve: "#6c8ebf", pants: "#3a3d4a", shoes: "#3a2b20", hair: "long", hairColor: "#6b4a2b", size: 0.95 },
  stranger1: { skin: "#b5835a", top: "#d4a24c", sleeve: "#d4a24c", pants: "#3c4250", shoes: "#2b2118", hair: "curly", hairColor: "#1c140f" },
  stranger2: { skin: "#f2cfa8", top: "#5b8f8a", sleeve: "#5b8f8a", pants: "#4a3f3a", shoes: "#2b2118", hair: "short", hairColor: "#c79a52", size: 0.97 },
};

const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;

export type ToonProps = {
  who: keyof typeof CAST3D | string;
  x?: number;
  z?: number;
  y?: number;
  face?: number; // rotation Y in radians, 0 = facing camera (+Z)
  scale?: number;
  expr?: Expr;
  exprAt?: { at: number; expr: Expr }[];
  enterAt?: number; // pop in
  exitAt?: number; // pop out
  walk?: { to: number; toZ?: number; from: number; until: number };
  nods?: number[];
  arm?: "down" | "point" | "up" | "wave" | "hips" | "think";
  armAt?: { at: number; arm: ToonProps["arm"] }[];
  seed?: number;
  sit?: boolean;
  jump?: number[];
};

/** A round-headed 3D toy character. Feet on y=0. About 2.6 units tall. */
export const Toon: React.FC<ToonProps> = ({
  who,
  x = 0,
  z = 0,
  y = 0,
  face = 0,
  scale = 1,
  expr = "neutral",
  exprAt = [],
  enterAt,
  exitAt,
  walk,
  nods = [],
  arm = "down",
  armAt = [],
  seed = 0,
  sit,
  jump = [],
}) => {
  const f = useCurrentFrame();
  const L = CAST3D[who] ?? CAST3D.you;
  const s = scale * (L.size ?? 1);
  const wide = L.wide ?? 1;

  // expression & arm over time
  let e = expr;
  for (const k of exprAt) if (f >= k.at) e = k.expr;
  let a = arm;
  for (const k of armAt) if (f >= k.at && k.arm) a = k.arm;

  // enter / exit pop
  let pop = 1;
  if (enterAt !== undefined) pop = interpolate(f, [enterAt, enterAt + 12], [0, 1], { ...clamp, easing: Easing.out(Easing.back(1.8)) });
  if (exitAt !== undefined) pop *= interpolate(f, [exitAt, exitAt + 10], [1, 0], { ...clamp, easing: Easing.in(Easing.cubic) });
  if (pop <= 0.001) return null;

  // walking
  let px = x;
  let pz = z;
  let walking = false;
  let rotY = face;
  if (walk) {
    const t = interpolate(f, [walk.from, walk.until], [0, 1], clamp);
    px = x + (walk.to - x) * t;
    pz = z + ((walk.toZ ?? z) - z) * t;
    walking = f > walk.from && f < walk.until;
    if (walking) rotY = Math.atan2(walk.to - x, (walk.toZ ?? z) - z);
  }
  const ph = (f + seed * 7) * 0.42;
  const swing = walking ? Math.sin(ph) * 0.55 : 0;
  const bob = walking ? Math.abs(Math.sin(ph)) * 0.07 : 0;

  // idle
  const breath = 1 + Math.sin((f + seed * 13) * 0.09) * 0.012;
  const sway = Math.sin((f + seed * 11) * 0.045) * 0.025;

  // nod
  let nod = 0;
  for (const n of nods) nod += interpolate(f, [n, n + 5, n + 10, n + 15, n + 20], [0, 0.28, 0, 0.2, 0], clamp);
  // jump
  let jy = 0;
  for (const j of jump) jy += interpolate(f, [j, j + 6, j + 12], [0, 0.5, 0], { ...clamp, easing: Easing.inOut(Easing.quad) });

  // blink every ~3.3 s, offset by seed
  const cyc = (f + seed * 23) % 100;
  const blink = cyc > 95 ? 0.12 : 1;

  // head tilt per expression
  const tilt = e === "smug" ? 0.12 : e === "sad" ? -0.1 : e === "worried" ? 0.06 : e === "tired" ? -0.05 : 0;
  const headDown = e === "sad" || e === "tired" ? 0.14 : 0;

  // arms: [leftOut, rightOut, leftX, rightX] — positive = away from body; negative X = forward
  const armPose: Record<string, [number, number, number, number]> = {
    down: [0.12, 0.12, 0, 0],
    point: [0.12, 1.45, 0, -0.25],
    up: [2.6, 2.6, 0, 0],
    wave: [0.12, 2.5 + Math.sin(f * 0.5) * 0.35, 0, 0],
    hips: [0.75, 0.75, 0.3, 0.3],
    think: [0.12, 0.45, 0, -1.9],
  };
  const ap = armPose[a ?? "down"];
  const legL = sit ? -1.4 : swing;
  const legR = sit ? -1.4 : -swing;

  const skin = L.skin;
  const headY = 2.02;

  return (
    <group position={[px, y + bob + jy, pz]} rotation={[0, rotY, sway]} scale={[s * pop * wide, s * pop, s * pop]}>
      {/* contact shadow blob */}
      <mesh position={[0, 0.005, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <circleGeometry args={[0.5, 32]} />
        <meshBasicMaterial color="#000" transparent opacity={0.18} />
      </mesh>

      {/* legs */}
      {[-1, 1].map((side) => (
        <group key={side} position={[side * 0.17, 0.66, 0]} rotation={[side < 0 ? legL : legR, 0, 0]}>
          <mesh position={[0, -0.26, 0]} castShadow>
            <capsuleGeometry args={[0.13, 0.32, 8, 16]} />
            <Mat c={L.pants} />
          </mesh>
          <Sp p={[0, -0.56, 0.06]} r={0.17} sc={[1, 0.55, 1.35]} c={L.shoes} />
        </group>
      ))}

      {/* torso */}
      <group scale={[1, breath, 1]}>
        <mesh position={[0, 1.1, 0]} castShadow>
          <capsuleGeometry args={[0.39, 0.32, 10, 24]} />
          <Mat c={L.top} />
        </mesh>
        {L.stripes ? (
          <>
            <Torus p={[0, 1.0, 0]} rot={[Math.PI / 2, 0, 0]} r={0.395} tube={0.035} c="#e9eef2" emissive="#ffffff" ei={0.15} />
            <Torus p={[0, 1.2, 0]} rot={[Math.PI / 2, 0, 0]} r={0.395} tube={0.035} c="#e9eef2" emissive="#ffffff" ei={0.15} />
            <B p={[0, 1.15, 0.36]} s={[0.12, 0.6, 0.08]} c={L.sleeve} />
          </>
        ) : null}
        {L.collar ? <Torus p={[0, 1.55, 0]} rot={[Math.PI / 2, 0, 0]} r={0.27} tube={0.06} c={L.collar} /> : null}
        {L.apron ? <B p={[0, 0.98, 0.34]} s={[0.56, 0.62, 0.1]} c={L.apron} /> : null}

        {/* arms */}
        {[-1, 1].map((side) => {
          const zr = side < 0 ? ap[0] : ap[1];
          const xr = side < 0 ? ap[2] : ap[3];
          const swingA = walking ? -Math.sin(ph) * 0.45 * side : 0;
          return (
            <group key={side} position={[side * 0.44, 1.42, 0]} rotation={[xr + swingA, 0, side * zr]}>
              <mesh position={[0, -0.3, 0]} castShadow>
                <capsuleGeometry args={[0.1, 0.4, 8, 16]} />
                <Mat c={L.sleeve} />
              </mesh>
              <Sp p={[0, -0.6, 0]} r={0.11} c={skin} />
            </group>
          );
        })}
      </group>

      {/* head */}
      <group position={[0, headY, 0]} rotation={[nod + headDown, 0, tilt]}>
        <Sp r={0.56} c={skin} rough={0.7} />
        {/* ears */}
        <Sp p={[-0.55, -0.02, 0]} r={0.11} sc={[0.6, 1, 1]} c={skin} />
        <Sp p={[0.55, -0.02, 0]} r={0.11} sc={[0.6, 1, 1]} c={skin} />
        {/* nose */}
        <Sp p={[0, -0.05, 0.55]} r={0.065} c={skin} rough={0.6} />
        {/* cheeks */}
        <Sp p={[-0.3, -0.12, 0.45]} r={0.08} sc={[1, 0.7, 0.4]} c="#e8836f" opacity={0.55} shadow={false} />
        <Sp p={[0.3, -0.12, 0.45]} r={0.08} sc={[1, 0.7, 0.4]} c="#e8836f" opacity={0.55} shadow={false} />
        <Face e={e} blink={blink} />
        <Hair L={L} />
        {L.glasses ? (
          <>
            <Torus p={[-0.19, 0.06, 0.53]} r={0.11} tube={0.018} c="#2b2118" />
            <Torus p={[0.19, 0.06, 0.53]} r={0.11} tube={0.018} c="#2b2118" />
            <B p={[0, 0.07, 0.55]} s={[0.12, 0.025, 0.02]} c="#2b2118" shadow={false} />
          </>
        ) : null}
        {L.mustache ? <Sp p={[0, -0.16, 0.53]} r={0.12} sc={[1.5, 0.45, 0.5]} c={L.mustache} /> : null}
      </group>
    </group>
  );
};

const INK = "#1f1712";

const Face: React.FC<{ e: Expr; blink: number }> = ({ e, blink }) => {
  // eyes
  const eyeH = (e === "tired" ? 0.45 : e === "shocked" ? 1.35 : e === "laugh" ? 0.25 : e === "smug" ? 0.6 : 1) * blink;
  const eyeS = e === "shocked" ? 1.15 : 1;
  // brows: rotation of left & right brow, and height
  const brow: Record<Expr, [number, number, number]> = {
    neutral: [0, 0, 0.22],
    happy: [0.1, -0.1, 0.25],
    worried: [-0.38, 0.38, 0.25],
    shocked: [0.15, -0.15, 0.32],
    smug: [0, -0.3, 0.24],
    tired: [-0.12, 0.12, 0.19],
    angry: [0.42, -0.42, 0.19],
    sad: [-0.35, 0.35, 0.22],
    laugh: [0.15, -0.15, 0.27],
  };
  const [bl, br, bh] = brow[e];
  return (
    <group>
      {[-1, 1].map((side) => (
        <group key={side}>
          <Sp p={[side * 0.19, 0.06, 0.51]} r={0.075 * eyeS} sc={[1, 1.35 * eyeH, 0.55]} c={INK} rough={0.3} shadow={false} />
          {eyeH > 0.5 ? <Sp p={[side * 0.19 + 0.025, 0.1, 0.55]} r={0.022} c="#ffffff" emissive="#ffffff" ei={0.6} shadow={false} /> : null}
          <B p={[side * 0.19, bh, 0.5]} rot={[-0.25, 0, side < 0 ? bl : br]} s={[0.17, 0.04, 0.04]} c={INK} shadow={false} />
        </group>
      ))}
      <Mouth e={e} />
    </group>
  );
};

const Mouth: React.FC<{ e: Expr }> = ({ e }) => {
  const p: V3 = [0, -0.22, 0.52];
  const tiltX = -0.4;
  switch (e) {
    case "happy":
      return <Torus p={p} rot={[tiltX, 0, Math.PI]} r={0.11} tube={0.025} arc={Math.PI} c={INK} />;
    case "smug":
      return <Torus p={[0.05, -0.2, 0.52]} rot={[tiltX, 0, Math.PI + 0.25]} r={0.09} tube={0.024} arc={Math.PI * 0.8} c={INK} />;
    case "laugh":
      return (
        <group position={p} rotation={[tiltX, 0, 0]}>
          <mesh>
            <circleGeometry args={[0.14, 32, Math.PI, Math.PI]} />
            <meshStandardMaterial color="#5a1f1f" roughness={0.6} />
          </mesh>
          <mesh position={[0, -0.075, 0.005]}>
            <circleGeometry args={[0.06, 20, Math.PI, Math.PI]} />
            <meshStandardMaterial color="#e86a6a" />
          </mesh>
        </group>
      );
    case "shocked":
      return (
        <group position={[0, -0.24, 0.5]} rotation={[tiltX, 0, 0]}>
          <Disc r={0.07} c="#5a1f1f" />
        </group>
      );
    case "sad":
    case "worried":
      return <Torus p={[0, -0.27, 0.5]} rot={[tiltX, 0, 0]} r={0.08} tube={0.024} arc={Math.PI} c={INK} />;
    case "angry":
      return <Torus p={[0, -0.27, 0.5]} rot={[tiltX, 0, 0]} r={0.1} tube={0.028} arc={Math.PI} c={INK} />;
    case "tired":
    case "neutral":
    default:
      return (
        <mesh position={p} rotation={[tiltX, 0, Math.PI / 2]}>
          <capsuleGeometry args={[0.022, 0.12, 6, 10]} />
          <Mat c={INK} />
        </mesh>
      );
  }
};

const Hair: React.FC<{ L: Look }> = ({ L }) => {
  if (L.hat === "beanie") {
    const c = L.hatColor ?? "#e3a72f";
    return (
      <group rotation={[-0.18, 0, 0]}>
        <mesh>
          <sphereGeometry args={[0.6, 32, 18, 0, Math.PI * 2, 0, Math.PI * 0.43]} />
          <Mat c={c} rough={0.95} />
        </mesh>
        <Torus p={[0, 0.14, 0]} rot={[Math.PI / 2, 0, 0]} r={0.585} tube={0.08} c={c} rough={0.95} />
        {[...Array(10)].map((_, i) => {
          const a = (i / 10) * Math.PI * 2;
          return <B key={i} p={[Math.sin(a) * 0.65, 0.14, Math.cos(a) * 0.65]} rot={[0, a, 0]} s={[0.025, 0.14, 0.02]} c="#c48c1f" shadow={false} />;
        })}
        <Sp p={[0, 0.64, 0]} r={0.13} c={c} rough={1} />
      </group>
    );
  }
  if (L.hat === "cap") {
    const c = L.hatColor ?? "#2a5e3d";
    return (
      <group rotation={[-0.1, 0, 0]}>
        <mesh>
          <sphereGeometry args={[0.59, 32, 18, 0, Math.PI * 2, 0, Math.PI * 0.42]} />
          <Mat c={c} />
        </mesh>
        <mesh position={[0, 0.17, 0.48]} rotation={[0.12, 0, 0]} scale={[1, 0.18, 1]}>
          <cylinderGeometry args={[0.36, 0.36, 0.2, 28, 1, false, -Math.PI / 2, Math.PI]} />
          <Mat c={c} />
        </mesh>
      </group>
    );
  }
  const c = L.hairColor ?? "#2b2118";
  if (L.hair === "bald") return null;
  return (
    <group>
      <group rotation={[-0.45, 0, 0]}>
        <mesh>
          <sphereGeometry args={[0.585, 32, 18, 0, Math.PI * 2, 0, Math.PI * (L.hair === "curly" ? 0.5 : 0.4)]} />
          <Mat c={c} rough={0.9} />
        </mesh>
      </group>
      {L.hair === "curly"
        ? [...Array(9)].map((_, i) => {
            const a = (i / 9) * Math.PI * 2;
            return <Sp key={i} p={[Math.sin(a) * 0.42, 0.38, Math.cos(a) * 0.42 - 0.08]} r={0.17} c={c} />;
          })
        : null}
      {L.hair === "bun" ? <Sp p={[0, 0.5, -0.28]} r={0.2} c={c} /> : null}
      {L.hair === "long" ? <Sp p={[0, -0.15, -0.22]} r={0.56} sc={[1.08, 1.25, 0.75]} c={c} /> : null}
    </group>
  );
};

/** Little seat used under sitting characters. */
export const Stool: React.FC<{ p: V3; c?: string }> = ({ p, c = "#8a6a4a" }) => (
  <group position={p}>
    <Cy p={[0, 0.5, 0]} r={0.32} h={0.08} c={c} />
    <Cy p={[0, 0.25, 0]} r={0.06} h={0.5} c="#555" />
  </group>
);
