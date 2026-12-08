import React from "react";
import { Easing, interpolate, useCurrentFrame } from "remotion";
import { fonts } from "../lib/theme";
import { B, Beam, Cy, Disc, M, rand, Sign, Sp, TexPlane, Torus, useCanvasTex, V3 } from "./prims";
import { CardBox, Chair, Clock, Lamp, Plant, Table, Tube, useBrick, useChecker, useCityNight, usePlanks } from "./sets";

const PI = Math.PI;
const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;

/* ---------------- textures ---------------- */

const useTiles = (c: string, line: string, repeat: [number, number]) =>
  useCanvasTex(`tiles-${c}-${line}`, 256, 256, (g) => {
    g.fillStyle = c;
    g.fillRect(0, 0, 256, 256);
    g.strokeStyle = line;
    g.lineWidth = 4;
    for (let r = 0; r < 8; r++) {
      const off = r % 2 ? 32 : 0;
      for (let k = -1; k < 5; k++) g.strokeRect(k * 64 + off, r * 32, 64, 32);
    }
  }, repeat);

const useWindowsGrid = (lit: boolean) =>
  useCanvasTex(`wingrid-${lit}`, 512, 256, (g) => {
    g.fillStyle = "#6d7f92";
    g.fillRect(0, 0, 512, 256);
    for (let y = 12; y < 256; y += 40)
      for (let x = 12; x < 512; x += 40) {
        g.fillStyle = lit && rand(x * 7 + y) > 0.4 ? "#ffd98a" : rand(x + y * 3) > 0.5 ? "#a9c7dc" : "#8fb0c7";
        g.fillRect(x, y, 28, 28);
      }
  });

const useFence = () =>
  useCanvasTex("fence", 128, 128, (g) => {
    g.clearRect(0, 0, 128, 128);
    g.strokeStyle = "rgba(160,170,178,0.95)";
    g.lineWidth = 4;
    for (let i = -128; i < 256; i += 32) {
      g.beginPath();
      g.moveTo(i, 0);
      g.lineTo(i + 128, 128);
      g.stroke();
      g.beginPath();
      g.moveTo(i + 128, 0);
      g.lineTo(i, 128);
      g.stroke();
    }
  }, [12, 2]);

/* ---------------- props ---------------- */

/** The food truck. Serving side faces +Z. About 6.6 long, 3.5 tall. */
export const FoodTruck3D: React.FC<{
  p?: V3;
  rotY?: number;
  paint?: "rusty" | "mustard" | "teal" | "red";
  shutter?: number; // 0 closed … 1 open
  shutterCloseAt?: number;
  steam?: boolean;
  lights?: boolean;
  label?: string;
}> = ({ p = [0, 0, 0], rotY = 0, paint = "mustard", shutter = 1, shutterCloseAt, steam, lights, label }) => {
  const f = useCurrentFrame();
  const body = { rusty: "#e8dcc0", mustard: "#e3a72f", teal: "#3f8f86", red: "#c94a3d" }[paint];
  const open = shutterCloseAt !== undefined ? shutter * interpolate(f, [shutterCloseAt, shutterCloseAt + 20], [1, 0], { ...clamp, easing: Easing.inOut(Easing.quad) }) : shutter;
  const rusty = paint === "rusty";
  const text = label ?? (rusty ? "FRESH BREAD CO." : "STREET BURGERS");
  return (
    <group position={p} rotation={[0, rotY, 0]}>
      {/* chassis + wheels */}
      <B p={[0.3, 0.62, 0]} s={[6.1, 0.3, 2.3]} c="#2f2f33" />
      {[-1.9, 2.4].map((x) =>
        [-1.15, 1.15].map((z) => (
          <group key={`${x}${z}`}>
            <Cy p={[x, 0.48, z]} rot={[PI / 2, 0, 0]} r={0.48} h={0.36} c="#232326" />
            <Cy p={[x, 0.48, z + Math.sign(z) * 0.19]} rot={[PI / 2, 0, 0]} r={0.2} h={0.03} c="#b8c2cc" shadow={false} />
          </group>
        )),
      )}
      {/* box body */}
      {/* walls around the open serving window (x -1.9..0.7, y 1.58..2.73) so a cook can stand inside */}
      <B p={[-0.6, 2.0, -1.2]} s={[4.6, 2.9, 0.1]} c={body} />
      <B p={[-2.85, 2.0, 0]} s={[0.1, 2.9, 2.5]} c={body} />
      <B p={[1.65, 2.0, 0]} s={[0.1, 2.9, 2.5]} c={body} />
      <B p={[-0.6, 0.78, 0]} s={[4.6, 0.12, 2.5]} c="#6f7378" shadow={false} />
      <B p={[-0.6, 1.07, 1.2]} s={[4.6, 1.03, 0.1]} c={body} />
      <B p={[-0.6, 3.09, 1.2]} s={[4.6, 0.72, 0.1]} c={body} />
      <B p={[-2.375, 2.155, 1.2]} s={[0.95, 1.15, 0.1]} c={body} />
      <B p={[1.175, 2.155, 1.2]} s={[0.95, 1.15, 0.1]} c={body} />
      <B p={[-0.6, 3.48, 0]} s={[4.75, 0.1, 2.62]} c={rusty ? "#b9ab90" : "#fdf6e3"} />
      {/* cab */}
      <B p={[2.55, 1.55, 0]} s={[1.7, 2.0, 2.4]} c={body} />
      <B p={[3.25, 0.95, 0]} s={[0.55, 0.75, 2.3]} c={body} />
      <B p={[3.42, 2.05, 0]} s={[0.05, 0.85, 2.0]} c="#9fc4dd" shadow={false} />
      <B p={[2.65, 2.08, 1.21]} s={[0.95, 0.68, 0.02]} c="#9fc4dd" shadow={false} />
      <B p={[3.54, 0.75, 0]} s={[0.12, 0.3, 2.35]} c={rusty ? "#8a5a3a" : "#3a3a3e"} />
      <Disc p={[3.53, 1.1, 0.85]} rot={[0, PI / 2, 0]} r={0.15} c="#fff6d8" emissive="#fff2c0" ei={lights ? 1.5 : 0.3} />
      {/* serving window */}
      {/* interior: back wall glow, shelf, hood */}
      <mesh position={[-0.6, 2.15, -1.14]}>
        <planeGeometry args={[4.4, 2.6]} />
        <M color={lights ? "#ffd9a0" : "#8c8378"} emissive={lights ? "#ffb860" : "#3a3028"} emissiveIntensity={lights ? 0.55 : 0.4} />
      </mesh>
      <B p={[-0.6, 2.9, -0.95]} s={[2.4, 0.4, 0.4]} c="#9aa4ae" />
      <B p={[-1.9, 1.4, -0.8]} s={[1.6, 0.06, 0.6]} c="#b8c2cc" />
      <pointLight position={[-0.6, 2.9, 0.2]} color="#ffd6a0" intensity={lights ? 8 : 3} distance={4} decay={1.5} />
      <B p={[-0.6, 1.55, 1.38]} s={[2.9, 0.08, 0.32]} c="#b8c2cc" />
      <group position={[-0.6, 2.76, 1.28]} rotation={[-open * 1.35, 0, 0]}>
        <B p={[0, -0.6, 0.03]} s={[2.75, 1.2, 0.05]} c={rusty ? "#a9a196" : body} />
      </group>
      {/* menu + logo */}
      {!rusty ? <Sign text="$12 COMBO" p={[1.22, 2.25, 1.27]} size={[0.8, 0.5]} bg="#2b2118" fg="#fdf6e3" /> : null}
      <Sign text={text} p={[-0.6, 3.1, 1.27]} size={[3.8, 0.48]} bg={rusty ? "#d8caa8" : "#fdf6e3"} fg={rusty ? "#8a7a60" : "#c94a3d"} border={rusty ? undefined : "#2b2118"} />
      {!rusty ? (
        <group position={[-2.5, 2.2, 1.27]}>
          <Disc r={0.32} c="#fdf6e3" />
          <Sp p={[0, 0.06, 0.02]} r={0.2} sc={[1, 0.45, 0.2]} c="#d9963e" shadow={false} />
          <B p={[0, -0.04, 0.03]} s={[0.4, 0.06, 0.02]} c="#6b3a22" shadow={false} />
          <B p={[0, -0.12, 0.03]} s={[0.38, 0.05, 0.02]} c="#d9963e" shadow={false} />
        </group>
      ) : null}
      {rusty
        ? [0, 1, 2, 3, 4, 5].map((i) => (
            <Disc key={i} p={[-2.6 + rand(i) * 4, 0.9 + rand(i + 7) * 2, 1.26]} r={0.08 + rand(i + 3) * 0.12} c="#9a5a32" />
          ))
        : null}
      {lights
        ? [...Array(12)].map((_, i) => (
            <Sp key={i} p={[-2.75 + i * 0.43, 3.4 - Math.sin((i / 11) * PI) * 0.15, 1.33]} r={0.06} c="#fff2c0" emissive="#ffd98a" ei={2} shadow={false} />
          ))
        : null}
      {steam
        ? [0, 1, 2, 3, 4, 5].map((i) => {
            const t = ((f * 0.025 + i / 6) % 1 + 1) % 1;
            return <Sp key={i} p={[3.2 + Math.sin(i * 2 + f * 0.05) * 0.3, 1.5 + t * 2.6, (rand(i) - 0.5) * 1.2]} r={0.25 + t * 0.45} c="#eef2f4" opacity={0.75 * (1 - t)} />;
          })
        : null}
    </group>
  );
};

/** The dented secondhand fryer. */
export const Fryer3D: React.FC<{ p: V3; rotY?: number; scale?: number; bubbling?: boolean }> = ({ p, rotY = 0, scale = 1, bubbling = true }) => {
  const f = useCurrentFrame();
  return (
    <group position={p} rotation={[0, rotY, 0]} scale={scale}>
      <B p={[0, 0.45, 0]} s={[0.8, 0.9, 0.7]} c="#b3bcc4" />
      <B p={[0, 0.82, 0.36]} s={[0.7, 0.12, 0.02]} c="#3a3f45" shadow={false} />
      {/* the dent */}
      <Sp p={[-0.24, 0.42, 0.33]} r={0.16} sc={[1, 0.8, 0.12]} c="#7d868e" shadow={false} />
      <B p={[-0.24, 0.42, 0.352]} rot={[0, 0, 0.6]} s={[0.18, 0.015, 0.01]} c="#555c63" shadow={false} />
      {/* oil */}
      <mesh position={[0, 0.905, 0]} rotation={[-PI / 2, 0, 0]}>
        <planeGeometry args={[0.66, 0.56]} />
        <M color="#d4a23a" emissive="#c98a20" emissiveIntensity={0.35} />
      </mesh>
      {bubbling
        ? [...Array(7)].map((_, i) => {
            const s = 0.5 + 0.5 * Math.sin(f * 0.6 + i * 1.7);
            return <Sp key={i} p={[-0.25 + rand(i) * 0.5, 0.91, -0.2 + rand(i + 4) * 0.4]} r={0.03 * s + 0.008} c="#f3d27a" shadow={false} />;
          })
        : null}
      {/* baskets */}
      {[-0.17, 0.17].map((x) => (
        <group key={x}>
          <B p={[x, 0.86, -0.05]} s={[0.28, 0.1, 0.4]} c="#cfd6dc" opacity={0.6} />
          <B p={[x, 0.98, 0.3]} rot={[0.6, 0, 0]} s={[0.04, 0.04, 0.35]} c="#2b2118" />
        </group>
      ))}
    </group>
  );
};

export const Generator: React.FC<{ p: V3; deadAt?: number }> = ({ p, deadAt }) => {
  const f = useCurrentFrame();
  const dead = deadAt !== undefined && f >= deadAt;
  const spark = dead && f < deadAt + 45 && Math.floor(f / 3) % 2 === 0;
  return (
    <group position={p}>
      <B p={[0, 0.4, 0]} s={[1.1, 0.8, 0.7]} c="#c94a3d" />
      <B p={[0, 0.82, 0]} s={[0.9, 0.06, 0.5]} c="#2b2118" />
      {[0, 1, 2, 3].map((i) => (
        <B key={i} p={[-0.3 + i * 0.2, 0.45, 0.36]} s={[0.1, 0.4, 0.02]} c="#2b2118" shadow={false} />
      ))}
      {spark ? (
        <>
          <Sp p={[0.3, 0.9, 0.3]} r={0.12} c="#fff2a0" emissive="#ffb020" ei={4} shadow={false} />
          <Sp p={[0.1, 1.0, 0.2]} r={0.07} c="#fff2a0" emissive="#ffb020" ei={4} shadow={false} />
          <pointLight position={[0.3, 1.1, 0.5]} color="#ffb040" intensity={10} distance={5} decay={1.5} />
        </>
      ) : null}
      {dead
        ? [0, 1, 2, 3].map((i) => {
            const t = ((f * 0.02 + i / 4) % 1 + 1) % 1;
            return <Sp key={i} p={[0.2 + Math.sin(i + f * 0.04) * 0.2, 0.9 + t * 2, 0]} r={0.2 + t * 0.4} c="#4a4a50" opacity={0.6 * (1 - t)} />;
          })
        : null}
    </group>
  );
};

export const StringLights: React.FC<{ a: V3; b: V3; n?: number; sag?: number }> = ({ a, b, n = 16, sag = 0.6 }) => (
  <group>
    {[...Array(n)].map((_, i) => {
      const t = i / (n - 1);
      return (
        <Sp
          key={i}
          p={[a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t - Math.sin(t * PI) * sag, a[2] + (b[2] - a[2]) * t]}
          r={0.08}
          c="#fff2c0"
          emissive={i % 3 === 0 ? "#ffb870" : "#ffe08a"}
          ei={2.2}
          shadow={false}
        />
      );
    })}
  </group>
);

/** Fridge calendar. circled: six months ringed in red. crossed: months crossed off. page7: the page was turned. */
export const Calendar3D: React.FC<{ p: V3; circleAt?: number; crossAt?: number[]; turnAt?: number; size?: number }> = ({ p, circleAt, crossAt = [], turnAt, size = 1 }) => {
  const f = useCurrentFrame();
  const circled = circleAt !== undefined && f >= circleAt;
  const crossed = crossAt.filter((c) => f >= c).length;
  const turn = turnAt !== undefined ? interpolate(f, [turnAt, turnAt + 14], [0, 1], { ...clamp, easing: Easing.inOut(Easing.cubic) }) : 0;
  const key = `cal-${circled}-${crossed}`;
  const tex = useCanvasTex(key, 360, 480, (g) => {
    g.fillStyle = "#fbf8f0";
    g.fillRect(0, 0, 360, 480);
    g.fillStyle = "#c94a3d";
    g.fillRect(0, 0, 360, 70);
    g.fillStyle = "#fbf8f0";
    g.font = `700 34px ${fonts.ui}, Arial`;
    g.textAlign = "center";
    g.fillText("RAY'S AUTO · 2026", 180, 48);
    for (let m = 0; m < 12; m++) {
      const x = 20 + (m % 3) * 110;
      const y = 90 + Math.floor(m / 3) * 95;
      g.strokeStyle = "#cfc6b4";
      g.lineWidth = 3;
      g.strokeRect(x, y, 100, 85);
      g.fillStyle = "#2b2118";
      g.font = `700 30px ${fonts.ui}, Arial`;
      g.fillText(String(m + 1), x + 50, y + 55);
      if (m < crossed) {
        g.strokeStyle = "#c94a3d";
        g.lineWidth = 8;
        g.beginPath();
        g.moveTo(x + 12, y + 10);
        g.lineTo(x + 88, y + 75);
        g.moveTo(x + 88, y + 10);
        g.lineTo(x + 12, y + 75);
        g.stroke();
      }
    }
    if (circled) {
      g.strokeStyle = "#c94a3d";
      g.lineWidth = 9;
      g.beginPath();
      g.ellipse(180, 182, 172, 105, -0.03, 0, PI * 2);
      g.stroke();
    }
  });
  const page7 = useCanvasTex("cal-page7", 360, 480, (g) => {
    g.fillStyle = "#fbf8f0";
    g.fillRect(0, 0, 360, 480);
    g.fillStyle = "#c94a3d";
    g.fillRect(0, 0, 360, 70);
    g.fillStyle = "#2b2118";
    g.font = `700 220px ${fonts.ui}, Arial`;
    g.textAlign = "center";
    g.fillText("7", 180, 340);
    g.font = `700 40px ${fonts.ui}, Arial`;
    g.fillText("MONTH", 180, 410);
  });
  return (
    <group position={p} scale={size}>
      {turn > 0 ? (
        <mesh position={[0, 0, -0.002]}>
          <planeGeometry args={[0.9, 1.2]} />
          <M map={page7} />
        </mesh>
      ) : null}
      <group position={[0, 0.6, 0]} rotation={[-turn * 2.6, 0, 0]}>
        <mesh position={[0, -0.6, 0.004]}>
          <planeGeometry args={[0.9, 1.2]} />
          <M map={tex} side={2} />
        </mesh>
      </group>
      <Sp p={[0, 0.62, 0.02]} r={0.04} c="#c94a3d" shadow={false} />
    </group>
  );
};

/* ---------------- sets ---------------- */

export const ParentsKitchen: React.FC<{ calendar?: React.ReactNode }> = ({ calendar }) => {
  const wood = usePlanks("#8a6a4a", [3, 3]);
  const tiles = useTiles("#f4efe4", "#d8cfbf", [6, 1]);
  const city = useCityNight();
  return (
    <group>
      <TexPlane tex={wood} rot={[-PI / 2, 0, 0]} size={[22, 14]} />
      <B p={[0, 3, -4.6]} s={[22, 6.2, 0.2]} c="#d6a77a" shadow={false} />
      <TexPlane tex={tiles} p={[-3, 1.75, -4.48]} size={[9, 0.9]} />
      {/* lower + upper cabinets, counter */}
      <B p={[-3, 0.6, -4.0]} s={[9, 1.2, 0.9]} c="#6f9384" />
      <B p={[-3, 1.24, -4.0]} s={[9.1, 0.08, 0.95]} c="#efe6d4" />
      <B p={[-3, 3.4, -4.25]} s={[9, 1.2, 0.5]} c="#6f9384" />
      {[...Array(6)].map((_, i) => (
        <B key={i} p={[-6.7 + i * 1.5, 3.4, -3.99]} s={[0.05, 1.1, 0.02]} c="#55776a" shadow={false} />
      ))}
      {/* stove + pots */}
      <B p={[-5.0, 1.3, -4.0]} s={[1.4, 0.05, 0.8]} c="#2b2118" />
      <Cy p={[-5.3, 1.48, -4.0]} r={0.3} h={0.35} c="#c94a3d" />
      <Cy p={[-4.6, 1.44, -3.9]} r={0.25} h={0.28} c="#9aa4ae" />
      {/* window */}
      <group position={[-1.6, 2.6, -4.45]}>
        <B s={[2.0, 1.2, 0.1]} c="#efe6d4" />
        <mesh position={[0, 0, 0.06]}>
          <planeGeometry args={[1.8, 1.0]} />
          <M map={city} basic />
        </mesh>
      </group>
      {/* fridge */}
      <group position={[4.0, 0, -3.6]}>
        <B p={[0, 1.55, 0]} s={[1.4, 3.1, 1.1]} c="#eef0f0" />
        <B p={[0, 2.25, 0.56]} s={[1.38, 0.02, 0.02]} c="#b8c2cc" shadow={false} />
        <B p={[-0.55, 2.7, 0.58]} s={[0.06, 0.5, 0.06]} c="#9aa4ae" />
        <B p={[-0.55, 1.4, 0.58]} s={[0.06, 0.6, 0.06]} c="#9aa4ae" />
        <Disc p={[0.45, 3.0, 0.56]} r={0.07} c="#3b6ea5" />
        <Disc p={[-0.35, 0.9, 0.56]} r={0.06} c="#e3a72f" />
      </group>
      {calendar}
      {/* table */}
      <Table p={[-1.0, 0, 0.0]} s={[3.6, 1.6]} h={0.95} cloth="#f1e3c8" />
      {[-2.2, -1.0, 0.2].map((x, i) => (
        <group key={x} position={[x, 1.0, 0.2]}>
          <Cy r={0.32} h={0.03} c="#ffffff" />
          <Sp p={[0, 0.07, 0]} r={0.17} sc={[1, 0.5, 1]} c={i === 1 ? "#f6f2e6" : "#e8b04a"} />
        </group>
      ))}
      <Cy p={[-1.0, 1.08, -0.3]} r={0.35} r2={0.28} h={0.22} c="#3b6ea5" />
      <group position={[-1.0, 4.7, 0]}>
        <Cy p={[0, 1.0, 0]} r={0.02} h={2} c="#333" />
        <Cy r={0.2} r2={0.65} h={0.45} c="#3f8f5a" />
        <pointLight position={[0, -0.4, 0]} color="#ffcf87" intensity={16} distance={10} decay={1.5} />
        <Beam p={[0, -0.22, 0]} r={2.2} h={3.6} color="#ffcf87" opacity={0.1} />
      </group>
      <Clock p={[1.6, 3.8, -4.45]} />
    </group>
  );
};

export const LineKitchen: React.FC<{ kind?: "chain" | "commissary"; ticketsFrom?: number }> = ({ kind = "chain", ticketsFrom = -999 }) => {
  const f = useCurrentFrame();
  const chain = kind === "chain";
  const wallTiles = useTiles(chain ? "#f6f4ef" : "#e9eef0", chain ? "#cfd3d6" : "#c3ccd2", [8, 4]);
  const floor = useChecker(chain ? "#a8483a" : "#9aa1a6", chain ? "#8c3a2f" : "#b9bfc3", [12, 8]);
  const tickets = Math.max(0, Math.min(14, Math.floor((f - ticketsFrom) / 9)));
  return (
    <group>
      <TexPlane tex={floor} rot={[-PI / 2, 0, 0]} size={[24, 16]} />
      <TexPlane tex={wallTiles} p={[0, 3, -4.6]} size={[24, 6.2]} />
      {chain ? (
        <>
          {/* line: grill, fryer, heat lamps, hood */}
          <B p={[-1, 0.55, -3.9]} s={[12, 1.1, 1.1]} c="#b8c2cc" />
          <B p={[-1.5, 1.13, -3.9]} s={[3.2, 0.06, 1.0]} c="#2b2a2e" />
          {[...Array(8)].map((_, i) => (
            <Cy key={i} p={[-2.8 + (i % 4) * 0.85, 1.19, -4.15 + Math.floor(i / 4) * 0.5]} r={0.22} h={0.07} c="#6b3a22" />
          ))}
          {[0, 1, 2].map((i) => {
            const t = ((f * 0.02 + i / 3) % 1 + 1) % 1;
            return <Sp key={i} p={[-2.4 + i * 0.9, 1.4 + t * 1.6, -3.9]} r={0.15 + t * 0.3} c="#ffffff" opacity={0.45 * (1 - t)} />;
          })}
          <B p={[-1.5, 4.3, -3.9]} s={[4.2, 0.9, 1.4]} c="#9aa4ae" />
          <B p={[2.6, 2.3, -3.8]} s={[3.6, 0.12, 0.9]} c="#b8c2cc" />
          <B p={[2.6, 2.22, -3.8]} s={[3.4, 0.04, 0.8]} c="#ff9a50" emissive="#ff6a20" ei={1.2} shadow={false} />
          {[...Array(5)].map((_, i) => (
            <group key={i} position={[1.4 + i * 0.6, 1.25, -3.7]}>
              <Cy r={0.2} h={0.12} c="#fdf6e3" />
              <Sp p={[0, 0.09, 0]} r={0.15} sc={[1, 0.5, 1]} c="#d9963e" />
            </group>
          ))}
          <Fryer3D p={[5.2, 1.1, -3.9]} scale={0.9} />
          {/* ticket rail */}
          <B p={[0, 3.05, -4.45]} s={[7, 0.06, 0.08]} c="#9aa4ae" />
          {[...Array(tickets)].map((_, i) => (
            <B key={i} p={[-3.2 + i * 0.48, 2.72, -4.4]} rot={[0, 0, (rand(i) - 0.5) * 0.12]} s={[0.36, 0.6, 0.01]} c="#fbf8f0" shadow={false} />
          ))}
          <Sign text="ORDERS" p={[0, 3.4, -4.47]} size={[1.4, 0.35]} bg="#c94a3d" fg="#fdf6e3" />
        </>
      ) : (
        <>
          {/* commissary: prep tables, shelves, walk-in */}
          {[-4.2, 0.3].map((x) => (
            <group key={x} position={[x, 0, -1.6]}>
              <B p={[0, 0.95, 0]} s={[3.4, 0.08, 1.2]} c="#c3ccd2" />
              <B p={[0, 0.3, 0]} s={[3.2, 0.05, 1.0]} c="#aab4bc" />
              {[-1.5, 1.5].map((dx) => [-0.5, 0.5].map((dz) => <B key={`${dx}${dz}`} p={[dx, 0.47, dz]} s={[0.06, 0.95, 0.06]} c="#9aa4ae" />))}
            </group>
          ))}
          <B p={[0.6, 1.08, -1.5]} s={[0.5, 0.18, 0.45]} c="#e9eef0" />
          <Sign text="1.60" p={[0.6, 1.1, -1.27]} size={[0.32, 0.12]} bg="#1c2a22" fg="#7cf29a" glow />
          {[...Array(3)].map((_, i) => (
            <Cy key={i} p={[-4.8 + i * 0.6, 1.08, -1.4]} r={0.22} h={0.18} c={["#e8b04a", "#c94a3d", "#7cc28a"][i]} />
          ))}
          <B p={[-1.5, 2.7, -4.35]} s={[6, 0.08, 0.6]} c="#aab4bc" />
          <B p={[-1.5, 1.7, -4.35]} s={[6, 0.08, 0.6]} c="#aab4bc" />
          {[...Array(12)].map((_, i) => (
            <B key={i} p={[-4.2 + (i % 6) * 1.05, i < 6 ? 1.95 : 2.95, -4.3]} s={[0.7, 0.42, 0.45]} c={["#f6f2e8", "#cfe0ea", "#f1d36b", "#e8e2d4"][i % 4]} />
          ))}
          <group position={[5.6, 0, -4.4]}>
            <B p={[0, 1.6, 0]} s={[2.2, 3.2, 0.2]} c="#b8c2cc" />
            <B p={[0.8, 1.6, 0.16]} s={[0.12, 0.8, 0.12]} c="#555c63" />
            <Sign text="WALK-IN" p={[0, 2.8, 0.12]} size={[1.2, 0.3]} bg="#3b6ea5" fg="#fff" />
          </group>
          {[-5, 0, 5].map((x) => (
            <mesh key={x} position={[x, 4.9, -4.48]}>
              <planeGeometry args={[2.6, 0.9]} />
              <M color="#dfeaf6" emissive="#bfd6ff" emissiveIntensity={0.6} />
            </mesh>
          ))}
          <Sign text="SHARED KITCHEN · PREP" p={[-1.5, 3.7, -4.47]} size={[4.2, 0.5]} bg="#fdf6e3" border="#2b2118" />
        </>
      )}
      <Tube p={[-3, 5.8, -1.5]} />
      <Tube p={[2.5, 5.8, -1.5]} />
      <Clock p={[5.6, 4.2, -4.45]} />
    </group>
  );
};

export const Diner: React.FC = () => {
  const floor = useChecker("#f4f1ea", "#2b2830", [12, 8]);
  return (
    <group>
      <TexPlane tex={floor} rot={[-PI / 2, 0, 0]} size={[24, 16]} />
      <B p={[0, 3, -4.6]} s={[24, 6.2, 0.2]} c="#7cc0b8" shadow={false} />
      <B p={[0, 0.6, -4.5]} s={[24, 1.2, 0.1]} c="#c94a3d" shadow={false} />
      <B p={[0, 4.95, -4.5]} s={[24, 0.12, 0.1]} c="#e3a72f" shadow={false} />
      <Sign text="FIFTH STREET DINER" p={[-1, 4.1, -4.47]} size={[5.4, 0.7]} bg="#fdf6e3" fg="#c94a3d" border="#2b2118" />
      {/* counter + stools */}
      <B p={[0, 0.55, -2.2]} s={[9, 1.1, 1.0]} c="#c94a3d" />
      <B p={[0, 1.13, -2.2]} s={[9.2, 0.08, 1.15]} c="#e9e4d8" />
      {[-3.5, -2.2, -0.9, 0.4, 1.7, 3.0].map((x) => (
        <group key={x} position={[x, 0, -1.25]}>
          <Cy p={[0, 0.4, 0]} r={0.05} h={0.8} c="#9aa4ae" />
          <Cy p={[0, 0.82, 0]} r={0.3} h={0.12} c="#c94a3d" />
        </group>
      ))}
      <Fryer3D p={[1.6, 1.17, -2.25]} rotY={-0.2} bubbling={false} />
      {/* pie case */}
      <group position={[-3.2, 1.17, -2.3]}>
        <B p={[0, 0.3, 0]} s={[1.0, 0.6, 0.7]} c="#cfe8f2" opacity={0.5} />
        <Cy p={[0, 0.12, 0]} r={0.3} h={0.1} c="#d9963e" />
      </group>
      {/* window with CLOSED */}
      <group position={[5.5, 2.4, -4.45]}>
        <B s={[3.0, 2.0, 0.1]} c="#e9e2d0" />
        <mesh position={[0, 0, 0.06]}>
          <planeGeometry args={[2.7, 1.7]} />
          <M color="#bcd9e3" emissive="#9fc9d8" emissiveIntensity={0.3} />
        </mesh>
        <Sign text="CLOSED" p={[0, -0.2, 0.08]} rot={[0, 0, -0.06]} size={[1.4, 0.45]} bg="#fdf6e3" fg="#c94a3d" border="#c94a3d" />
      </group>
      <CardBox p={[-6, 0, -0.5]} rot={0.3} />
      <CardBox p={[-5.4, 0, 0.3]} rot={-0.2} seed={1} />
      {[-3, 1].map((x) => (
        <group key={x} position={[x, 5.2, -1.2]}>
          <Cy p={[0, 0.6, 0]} r={0.02} h={1.2} c="#333" />
          <Sp r={0.3} sc={[1, 0.6, 1]} c="#e3a72f" />
          <Beam p={[0, -0.1, 0]} r={1.8} h={4.2} opacity={0.08} />
        </group>
      ))}
    </group>
  );
};

export const Garage: React.FC<{ van?: React.ReactNode }> = ({ van }) => {
  const f = useCurrentFrame();
  return (
    <group>
      <B p={[0, -0.05, 0]} s={[26, 0.1, 18]} c="#8e9093" shadow={false} />
      <Disc p={[1.5, 0.006, 0.5]} rot={[-PI / 2, 0, 0]} r={1.4} c="#6f7175" />
      <B p={[0, 3.2, -5]} s={[26, 6.4, 0.2]} c="#7d868c" shadow={false} />
      {/* pegboard */}
      <B p={[-5.5, 2.8, -4.85]} s={[4.4, 2.0, 0.05]} c="#b88a5a" />
      {[...Array(8)].map((_, i) => (
        <B key={i} p={[-7.2 + (i % 4) * 1.1, 2.4 + Math.floor(i / 4) * 0.8, -4.8]} rot={[0, 0, (i % 3) * 0.4]} s={[0.12, 0.55, 0.04]} c={["#c94a3d", "#9aa4ae", "#3b6ea5", "#e3a72f"][i % 4]} />
      ))}
      <B p={[-5.5, 1.0, -4.4]} s={[4.4, 0.12, 0.9]} c="#6b4a33" />
      <B p={[-5.5, 0.5, -4.4]} s={[4.2, 0.9, 0.8]} c="#7a5a3e" />
      {/* roll-up door */}
      <group position={[5.6, 0, -4.85]}>
        {[...Array(9)].map((_, i) => (
          <B key={i} p={[0, 0.3 + i * 0.5, 0]} s={[5, 0.46, 0.06]} c={i % 2 ? "#b8c2cc" : "#aab4bc"} shadow={false} />
        ))}
      </group>
      {/* tires + drum */}
      {[0, 1, 2].map((i) => (
        <Torus key={i} p={[-8.4, 0.22 + i * 0.36, -2.6]} rot={[PI / 2, 0, 0]} r={0.42} tube={0.17} c="#232326" />
      ))}
      <Cy p={[8.6, 0.6, -2.8]} r={0.45} h={1.2} c="#3b6ea5" />
      <group position={[0.5, 5.6, -0.5]}>
        <Cy p={[0, 0.5, 0]} r={0.01} h={1} c="#222" />
        <Cy r={0.35} r2={0.1} h={0.3} c="#3b4148" />
        <pointLight position={[0, -0.3, 0]} color="#ffe6b0" intensity={16} distance={14} decay={1.3} />
        <Beam p={[0, -0.15, 0]} r={3} h={5.4} opacity={0.07} />
      </group>
      <Sign text="NICO'S AUTO" p={[0, 5.2, -4.88]} size={[3.6, 0.6]} bg="#e3a72f" border="#2b2118" />
      {van}
      <Clock p={[2.8, 4.4, -4.88]} />
      {/* sparks from a grinder, now and then */}
      {Math.floor(f / 40) % 3 === 0 ? <Sp p={[-4.6, 1.2, -4.0]} r={0.05} c="#fff2a0" emissive="#ffb020" ei={3} shadow={false} /> : null}
    </group>
  );
};

/** Inside the truck, looking at the serving window. */
export const TruckInterior: React.FC<{ shutterDownAt?: number }> = ({ shutterDownAt }) => {
  const f = useCurrentFrame();
  const down = shutterDownAt !== undefined ? interpolate(f, [shutterDownAt, shutterDownAt + 20], [0, 1], { ...clamp, easing: Easing.inOut(Easing.quad) }) : 0;
  const bokeh = useCanvasTex("bokeh", 512, 256, (g) => {
    const grd = g.createLinearGradient(0, 0, 0, 256);
    grd.addColorStop(0, "#1a1530");
    grd.addColorStop(1, "#3a2a40");
    g.fillStyle = grd;
    g.fillRect(0, 0, 512, 256);
    for (let i = 0; i < 40; i++) {
      const x = rand(i) * 512;
      const y = 30 + Math.sin(x / 80) * 20 + rand(i + 9) * 60;
      const r = 8 + rand(i + 3) * 16;
      const gg = g.createRadialGradient(x, y, 0, x, y, r);
      gg.addColorStop(0, "rgba(255,220,150,0.9)");
      gg.addColorStop(1, "rgba(255,200,120,0)");
      g.fillStyle = gg;
      g.beginPath();
      g.arc(x, y, r, 0, PI * 2);
      g.fill();
    }
  });
  return (
    <group>
      <B p={[0, -0.05, 0]} s={[12, 0.1, 10]} c="#6f7378" shadow={false} />
      <B p={[0, 2.4, -2.2]} s={[10, 4.8, 0.15]} c="#a9b3bb" shadow={false} />
      {/* window opening */}
      <mesh position={[0, 2.35, -2.1]}>
        <planeGeometry args={[3.4, 1.4]} />
        <M map={bokeh} basic />
      </mesh>
      <B p={[0, 3.12, -2.05]} s={[3.6, 0.14, 0.1]} c="#7d868e" />
      <B p={[0, 1.58, -2.0]} s={[3.6, 0.1, 0.4]} c="#cfd6dc" />
      {/* shutter coming down from the top */}
      <B p={[0, 3.05 - down * 0.7, -2.08]} s={[3.5, Math.max(0.01, down * 1.4), 0.04]} c="#8c959d" shadow={false} />
      {/* order ticket taped above the window */}
      <group position={[0, 3.6, -2.11]} rotation={[0, 0, -0.03]}>
        <B s={[0.7, 0.45, 0.01]} c="#fbf8f0" shadow={false} />
        <B p={[-0.3, 0.2, 0.01]} rot={[0, 0, 0.4]} s={[0.18, 0.05, 0.01]} c="#e9dca8" shadow={false} />
        {[0, 1, 2, 3].map((i) => (
          <B key={i} p={[0, 0.12 - i * 0.08, 0.01]} s={[0.5, 0.015, 0.005]} c="#2b2118" shadow={false} />
        ))}
      </group>
      {/* counters */}
      <B p={[-3, 0.5, -1.4]} s={[3, 1.0, 1.2]} c="#b8c2cc" />
      <B p={[3, 0.5, -1.4]} s={[3, 1.0, 1.2]} c="#b8c2cc" />
      <B p={[3, 1.03, -1.4]} s={[2.4, 0.06, 1.0]} c="#2b2a2e" />
      {[0, 1, 2].map((i) => (
        <Cy key={i} p={[2.3 + i * 0.7, 1.09, -1.3]} r={0.2} h={0.06} c="#6b3a22" />
      ))}
      <Fryer3D p={[-2.6, 1.0, -1.3]} rotY={0.25} />
      <pointLight position={[-2.4, 2.2, -0.4]} color="#ffcf87" intensity={10} distance={6} decay={1.5} />
      <pointLight position={[0, 2.4, -3.5]} color="#ffcf87" intensity={6} distance={6} decay={1.5} />
    </group>
  );
};

export type LotKind = "auction" | "office" | "brewery" | "festival" | "construction" | "roadside";

/** Outdoor parking-lot style set. The truck is added by the shot. */
export const Lot: React.FC<{ kind: LotKind; children?: React.ReactNode }> = ({ kind, children }) => {
  const brick = useBrick("#8f4a3a", [4, 2]);
  const fence = useFence();
  const office = useWindowsGrid(false);
  const ground = kind === "construction" ? "#a0865f" : kind === "roadside" ? "#5d6066" : "#585b61";
  return (
    <group>
      <B p={[0, -0.05, 0]} s={[60, 0.1, 40]} c={ground} shadow={false} />
      {kind !== "construction" && kind !== "roadside"
        ? [-8, -4, 0, 4, 8].map((x) => <B key={x} p={[x, 0.005, 4.5]} s={[0.12, 0.01, 2.6]} c="#e9e4d2" shadow={false} />)
        : null}
      {kind === "auction" ? (
        <>
          <mesh position={[0, 1.4, -6]}>
            <planeGeometry args={[40, 2.8]} />
            <M map={fence} transparent />
          </mesh>
          {[-12, -8, -4, 0, 4, 8, 12].map((x) => (
            <Cy key={x} p={[x, 1.45, -6]} r={0.06} h={2.9} c="#9aa4ae" />
          ))}
          <Sign text="CITY AUCTION · LOT 14" p={[-3.5, 2.3, -5.95]} size={[4.2, 0.6]} bg="#fdf6e3" fg="#c94a3d" border="#2b2118" />
          {[-8.5, 8.0].map((x, i) => (
            <group key={x} position={[x, 0, -3]}>
              <B p={[0, 0.7, 0]} s={[3.4, 0.8, 1.7]} c={i ? "#7d8c99" : "#8a6a5a"} />
              <B p={[-0.2, 1.35, 0]} s={[1.9, 0.6, 1.6]} c="#a9c4d6" />
              <Cy p={[-1.1, 0.35, 0.86]} rot={[PI / 2, 0, 0]} r={0.33} h={0.2} c="#222" />
              <Cy p={[1.1, 0.35, 0.86]} rot={[PI / 2, 0, 0]} r={0.33} h={0.2} c="#222" />
            </group>
          ))}
          <Plant p={[-12, 0, -7]} s={1.6} />
          <Plant p={[12, 0, -7]} s={1.4} />
        </>
      ) : null}
      {kind === "office" ? (
        <>
          <mesh position={[0, 4.5, -10]}>
            <boxGeometry args={[26, 9, 1]} />
            <M map={office} />
          </mesh>
          <Sign text="NORTHGATE OFFICE PARK" p={[-4, 1.6, -9.45]} size={[5.2, 0.7]} bg="#2b3a4a" fg="#fdf6e3" />
          {[-9, -3, 3, 9].map((x) => (
            <group key={x} position={[x, 0, -7]}>
              <Cy p={[0, 1, 0]} r={0.15} h={2} c="#6b4a33" />
              <Sp p={[0, 2.5, 0]} r={1.1} c="#5daa63" />
            </group>
          ))}
          <B p={[6.5, 0.45, -4.5]} s={[2.4, 0.1, 0.6]} c="#8a6a4a" />
        </>
      ) : null}
      {kind === "brewery" ? (
        <>
          <mesh position={[0, 3.5, -7]}>
            <boxGeometry args={[30, 7, 1]} />
            <M map={brick} />
          </mesh>
          <B p={[-4, 1.6, -6.45]} s={[3.2, 3.2, 0.1]} c="#ffd98a" emissive="#ffb860" ei={0.8} />
          <Sign text="HOPWORKS BREWERY" p={[2, 5.0, -6.45]} size={[6, 0.9]} bg="#2b2118" fg="#ffd98a" glow />
          {[-9, 9].map((x) => (
            <Cy key={x} p={[x, 2.4, 1.5]} r={0.08} h={4.8} c="#2f2a26" />
          ))}
          <StringLights a={[-9, 4.7, 1.5]} b={[9, 4.7, 1.5]} n={22} sag={0.9} />
          <StringLights a={[-9, 4.7, 1.5]} b={[-3, 6.6, -6.4]} n={10} sag={0.5} />
          <StringLights a={[9, 4.7, 1.5]} b={[3, 6.6, -6.4]} n={10} sag={0.5} />
          {[-6.5, -3.2].map((x) => (
            <group key={x} position={[x, 0, 3.6]}>
              <B p={[0, 0.78, 0]} s={[2.2, 0.1, 0.9]} c="#8a6a4a" />
              <B p={[0, 0.45, 0.75]} s={[2.2, 0.08, 0.35]} c="#7a5a3e" />
              <B p={[0, 0.45, -0.75]} s={[2.2, 0.08, 0.35]} c="#7a5a3e" />
              <B p={[0, 0.38, 0]} s={[0.1, 0.76, 0.7]} c="#6b4a33" />
            </group>
          ))}
          {[7.5, 8.4].map((x) => (
            <Cy key={x} p={[x, 0.55, -5.5]} r={0.4} h={1.1} c="#7a5a3e" />
          ))}
          <pointLight position={[0, 4, 2]} color="#ffd890" intensity={14} distance={16} decay={1.3} />
        </>
      ) : null}
      {kind === "festival" ? (
        <>
          {[-10, -5.5, 5.5, 10].map((x, i) => (
            <group key={x} position={[x, 0, -6]}>
              {[-1, 1].map((dx) => [-1, 1].map((dz) => <Cy key={`${dx}${dz}`} p={[dx * 1.2, 1.1, dz * 1.2]} r={0.05} h={2.2} c="#ddd" />))}
              <mesh position={[0, 2.8, 0]}>
                <coneGeometry args={[2.0, 1.3, 4]} />
                <M color={["#c94a3d", "#3b6ea5", "#e3a72f", "#3f8f5a"][i]} />
              </mesh>
            </group>
          ))}
          <StringLights a={[-14, 5, -3]} b={[14, 5, -3]} n={26} sag={1} />
          {[...Array(14)].map((_, i) => (
            <mesh key={i} position={[-13 + i * 2, 4.3 - Math.sin((i / 13) * PI) * 0.8, -2.9]} rotation={[0, 0, PI]}>
              <coneGeometry args={[0.3, 0.6, 3]} />
              <M color={["#c94a3d", "#e3a72f", "#3b6ea5", "#3f8f5a"][i % 4]} />
            </mesh>
          ))}
          <Sign text="SUMMER FOOD FEST" p={[0, 6.2, -6]} size={[5, 0.8]} bg="#c94a3d" fg="#fdf6e3" border="#2b2118" />
          <Cy p={[0, 3.2, -6]} r={0.06} h={6.4} c="#ddd" />
        </>
      ) : null}
      {kind === "construction" ? (
        <>
          {/* building frame */}
          {[...Array(5)].map((_, i) =>
            [0, 1, 2].map((lv) => (
              <group key={`${i}${lv}`}>
                <B p={[-8 + i * 4, 1.6 + lv * 3.2, -9]} s={[0.3, 3.2, 0.3]} c="#c96a2a" />
                <B p={[-6 + i * 4, 3.2 + lv * 3.2, -9]} s={[4, 0.3, 0.3]} c="#c96a2a" />
              </group>
            )),
          )}
          <B p={[12, 7, -10]} s={[0.6, 14, 0.6]} c="#f2c12e" />
          <B p={[8, 13.8, -10]} s={[9, 0.5, 0.5]} c="#f2c12e" />
          <Cy p={[5, 11, -10]} r={0.02} h={5.6} c="#333" />
          {[-6, -3, 3, 6].map((x) => (
            <Cy key={x} p={[x, 0.35, -2.5]} r={0.05} r2={0.25} h={0.7} c="#f28a1e" />
          ))}
          <B p={[-9, 0.5, -3.5]} s={[2.4, 1.0, 0.25]} c="#f2c12e" />
          <B p={[-9, 0.6, -3.37]} s={[2.4, 0.2, 0.02]} c="#2b2118" shadow={false} />
          <Sign text="SITE 7 · HARD HATS" p={[-9, 1.4, -3.4]} size={[2.6, 0.45]} bg="#fdf6e3" border="#2b2118" />
          <CardBox p={[9, 0, -4]} s={[1.6, 1, 1.2]} />
        </>
      ) : null}
      {kind === "roadside" ? (
        <>
          <B p={[0, 0.0, 8]} s={[60, 0.02, 0.2]} c="#f2e6b0" shadow={false} />
          <B p={[0, 0.01, -5]} s={[60, 0.02, 8]} c="#6f9a52" shadow={false} />
          {[-14, -4, 6, 16].map((x, i) => (
            <Sp key={x} p={[x, -2, -18]} r={7 + i} c={i % 2 ? "#7cae5a" : "#5d9a4a"} />
          ))}
          {[-9, 9].map((x) => (
            <group key={x} position={[x, 0, -4]}>
              <Cy p={[0, 1, 0]} r={0.15} h={2} c="#6b4a33" />
              <Sp p={[0, 2.4, 0]} r={1.0} c="#468a50" />
            </group>
          ))}
          <Cy p={[-5.5, 1.2, -1.8]} r={0.05} h={2.4} c="#9aa4ae" />
          <Sign text="EXIT 14" p={[-5.5, 2.5, -1.75]} size={[1.4, 0.6]} bg="#2f7d4a" fg="#fff" />
        </>
      ) : null}
      {children}
    </group>
  );
};

/** Unused-export guard for tree shaking. */
export const _sets2 = { Chair, Lamp };
