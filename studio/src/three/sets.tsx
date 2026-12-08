import React from "react";
import { interpolate, Easing, useCurrentFrame } from "remotion";
import { fonts } from "../lib/theme";
import { B, Beam, Cy, Disc, M, rand, Sign, Sp, TexPlane, Torus, useCanvasTex, V3 } from "./prims";

const PI = Math.PI;
const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;

/* ---------------- textures ---------------- */

export const useChecker = (a: string, b: string, repeat: [number, number]) =>
  useCanvasTex(`checker-${a}-${b}`, 256, 256, (g) => {
    g.fillStyle = a;
    g.fillRect(0, 0, 256, 256);
    g.fillStyle = b;
    g.fillRect(0, 0, 128, 128);
    g.fillRect(128, 128, 128, 128);
    g.strokeStyle = "rgba(0,0,0,0.08)";
    g.lineWidth = 3;
    g.strokeRect(0, 0, 256, 256);
    g.strokeRect(0, 0, 128, 128);
    g.strokeRect(128, 128, 128, 128);
  }, repeat);

export const usePlanks = (c: string, repeat: [number, number]) =>
  useCanvasTex(`planks-${c}`, 512, 512, (g) => {
    g.fillStyle = c;
    g.fillRect(0, 0, 512, 512);
    for (let i = 0; i < 8; i++) {
      g.fillStyle = `rgba(0,0,0,${0.03 + rand(i) * 0.08})`;
      g.fillRect(0, i * 64, 512, 64);
      g.fillStyle = "rgba(0,0,0,0.25)";
      g.fillRect(0, i * 64, 512, 3);
      const off = rand(i + 9) * 512;
      g.fillRect(off, i * 64, 3, 64);
    }
  }, repeat);

export const useBrick = (c: string, repeat: [number, number]) =>
  useCanvasTex(`brick-${c}`, 512, 512, (g) => {
    g.fillStyle = "#d9cfc0";
    g.fillRect(0, 0, 512, 512);
    const bh = 32;
    for (let r = 0; r < 512 / bh; r++) {
      for (let k = -1; k < 6; k++) {
        const x = k * 96 + (r % 2 ? 48 : 0);
        g.fillStyle = c;
        g.globalAlpha = 0.82 + rand(r * 7 + k) * 0.18;
        g.fillRect(x + 3, r * bh + 3, 90, bh - 6);
      }
    }
    g.globalAlpha = 1;
  }, repeat);

export const useSiding = (c: string, repeat: [number, number]) =>
  useCanvasTex(`siding-${c}`, 256, 256, (g) => {
    g.fillStyle = c;
    g.fillRect(0, 0, 256, 256);
    for (let i = 0; i < 8; i++) {
      g.fillStyle = "rgba(0,0,0,0.18)";
      g.fillRect(0, i * 32 + 28, 256, 4);
      g.fillStyle = "rgba(255,255,255,0.08)";
      g.fillRect(0, i * 32, 256, 6);
    }
  }, repeat);

export const useCityNight = () =>
  useCanvasTex("citynight", 512, 384, (g) => {
    const grd = g.createLinearGradient(0, 0, 0, 384);
    grd.addColorStop(0, "#0b1430");
    grd.addColorStop(1, "#27325e");
    g.fillStyle = grd;
    g.fillRect(0, 0, 512, 384);
    g.fillStyle = "#f6f0c8";
    g.beginPath();
    g.arc(400, 70, 30, 0, PI * 2);
    g.fill();
    for (let i = 0; i < 40; i++) {
      g.fillStyle = "rgba(255,255,255,0.7)";
      g.fillRect(rand(i) * 512, rand(i + 50) * 150, 2, 2);
    }
    let x = 0;
    let i = 0;
    while (x < 512) {
      const w = 40 + rand(i) * 60;
      const h = 100 + rand(i + 3) * 170;
      g.fillStyle = "#121a35";
      g.fillRect(x, 384 - h, w, h);
      for (let wy = 384 - h + 10; wy < 374; wy += 18)
        for (let wx = x + 6; wx < x + w - 8; wx += 14)
          if (rand(wx * 3 + wy) > 0.55) {
            g.fillStyle = "#ffd77a";
            g.fillRect(wx, wy, 7, 9);
          }
      x += w + 4;
      i++;
    }
  });

/* ---------------- small props ---------------- */

export const Plant: React.FC<{ p: V3; s?: number }> = ({ p, s = 1 }) => (
  <group position={p} scale={s}>
    <Cy p={[0, 0.3, 0]} r={0.28} r2={0.36} h={0.6} c="#c0673f" />
    <Sp p={[0, 0.95, 0]} r={0.45} c="#4f9a5a" />
    <Sp p={[0.25, 1.25, 0.1]} r={0.3} c="#5daa63" />
    <Sp p={[-0.22, 1.2, -0.05]} r={0.3} c="#468a50" />
  </group>
);

export const Lamp: React.FC<{ p: V3; on?: boolean; c?: string }> = ({ p, on = true, c = "#2f3e46" }) => (
  <group position={p}>
    <Cy p={[0, 0.03, 0]} r={0.18} h={0.06} c={c} />
    <Cy p={[0, 0.35, 0]} r={0.025} h={0.65} c={c} />
    <Cy p={[0.05, 0.72, 0]} rot={[0, 0, -0.5]} r={0.12} r2={0.04} h={0.22} c={c} />
    {on ? (
      <>
        <Sp p={[0.08, 0.62, 0]} r={0.06} c="#fff2c0" emissive="#ffd98a" ei={2} shadow={false} />
        <pointLight position={[0.1, 0.5, 0.2]} color="#ffcf87" intensity={6} distance={6} decay={1.6} />
        <Beam p={[0.1, 0.62, 0]} r={0.6} h={0.62} color="#ffd88f" opacity={0.16} />
      </>
    ) : null}
  </group>
);

export const Basket: React.FC<{ p: V3; c?: string; seed?: number }> = ({ p, c = "#e8eef2", seed = 1 }) => (
  <group position={p}>
    <Cy p={[0, 0.28, 0]} r={0.42} r2={0.48} h={0.56} c={c} />
    {[0, 1, 2, 3].map((i) => (
      <Sp key={i} p={[(rand(seed + i) - 0.5) * 0.5, 0.56, (rand(seed + i + 9) - 0.5) * 0.5]} r={0.2} sc={[1.2, 0.6, 1]} c={["#d86a6a", "#6aa0d8", "#f1d36b", "#7cc28a"][(i + seed) % 4]} />
    ))}
  </group>
);

export const CardBox: React.FC<{ p: V3; s?: V3; rot?: number; seed?: number }> = ({ p, s = [0.8, 0.6, 0.6], rot = 0, seed = 0 }) => (
  <group position={p} rotation={[0, rot, 0]}>
    <B p={[0, s[1] / 2, 0]} s={s} c={["#c99a62", "#b98a55", "#d4a873"][seed % 3]} />
    <B p={[0, s[1] + 0.005, 0]} s={[0.12, 0.01, s[2] + 0.01]} c="#e8d9b8" shadow={false} />
  </group>
);

export const Chair: React.FC<{ p: V3; rot?: number; c?: string }> = ({ p, rot = 0, c = "#3d7ea6" }) => (
  <group position={p} rotation={[0, rot, 0]}>
    <B p={[0, 0.5, 0]} s={[0.55, 0.06, 0.55]} c={c} />
    <B p={[0, 0.85, -0.25]} s={[0.55, 0.6, 0.06]} c={c} />
    {[
      [-0.23, -0.23],
      [0.23, -0.23],
      [-0.23, 0.23],
      [0.23, 0.23],
    ].map(([x, z], i) => (
      <B key={i} p={[x, 0.25, z]} s={[0.05, 0.5, 0.05]} c="#666" />
    ))}
  </group>
);

export const Table: React.FC<{ p: V3; s: [number, number]; h?: number; c?: string; cloth?: string }> = ({ p, s, h = 0.85, c = "#9a6b45", cloth }) => (
  <group position={p}>
    <B p={[0, h, 0]} s={[s[0], 0.08, s[1]]} c={cloth ?? c} />
    {cloth ? <B p={[0, h - 0.15, 0]} s={[s[0] + 0.02, 0.3, s[1] + 0.02]} c={cloth} /> : null}
    {[
      [-1, -1],
      [1, -1],
      [-1, 1],
      [1, 1],
    ].map(([x, z], i) => (
      <B key={i} p={[(x * s[0]) / 2.2, h / 2, (z * s[1]) / 2.4]} s={[0.08, h, 0.08]} c={c} />
    ))}
  </group>
);

export const Clock: React.FC<{ p: V3 }> = ({ p }) => {
  const f = useCurrentFrame();
  return (
    <group position={p}>
      <Cy rot={[PI / 2, 0, 0]} r={0.38} h={0.08} c="#2b2118" />
      <Disc p={[0, 0, 0.045]} r={0.33} c="#fdf6e3" />
      <B p={[0, 0.1, 0.06]} s={[0.04, 0.2, 0.01]} c="#2b2118" shadow={false} />
      <B p={[0, 0, 0.065]} rot={[0, 0, -f * 0.02]} s={[0.025, 0.5, 0.01]} c="#c94a3d" shadow={false} />
    </group>
  );
};

export const Tube: React.FC<{ p: V3; on?: boolean; w?: number }> = ({ p, on = true, w = 2.4 }) => (
  <group position={p}>
    {on ? <Beam p={[0, -0.1, 0]} r={2.4} h={p[1] - 0.1} opacity={0.05} /> : null}
    <B s={[w, 0.08, 0.3]} c="#8a8f94" shadow={false} />
    <B p={[0, -0.07, 0]} s={[w - 0.1, 0.06, 0.18]} c={on ? "#ffffff" : "#bbbbbb"} emissive={on ? "#fffbe8" : undefined} ei={1.6} shadow={false} />
  </group>
);

/* ---------------- machines ---------------- */

/** Front-loading washer. Body centred on x, back against z. */
export const Washer3D: React.FC<{
  p: V3;
  n?: number | string;
  spin?: boolean;
  broken?: boolean;
  dusty?: boolean;
  speed?: number;
  scale?: number;
  rotY?: number;
}> = ({ p, n, spin, broken, dusty, speed = 0.35, scale = 1, rotY = 0 }) => {
  const f = useCurrentFrame();
  const body = dusty ? "#d6d2c6" : "#f5f3ee";
  const a = spin ? f * speed : 0.3;
  const shake = spin ? Math.sin(f * 2.1) * 0.006 : 0;
  return (
    <group position={[p[0] + shake, p[1], p[2]]} scale={scale} rotation={[0, rotY, 0]}>
      <B p={[0, 0.7, 0]} s={[1.3, 1.4, 1.1]} c={body} rough={0.45} />
      <B p={[0, 1.3, 0.02]} s={[1.32, 0.22, 1.12]} c={dusty ? "#a9aeb2" : "#d3dae0"} rough={0.5} />
      <Cy p={[-0.4, 1.3, 0.57]} rot={[PI / 2, 0, 0]} r={0.06} h={0.04} c="#3b6ea5" />
      <Cy p={[-0.22, 1.3, 0.57]} rot={[PI / 2, 0, 0]} r={0.045} h={0.04} c={broken ? "#c94a3d" : "#3f8f5a"} emissive={broken ? "#ff3020" : "#40ff70"} ei={0.8} />
      <B p={[0.35, 1.3, 0.575]} s={[0.3, 0.1, 0.02]} c="#2b2118" shadow={false} />
      {/* door */}
      <Torus p={[0, 0.62, 0.56]} r={0.38} tube={0.065} c="#aab4be" metal={0.6} rough={0.3} />
      <Disc p={[0, 0.62, 0.552]} r={0.36} c="#2f3b47" />
      {spin ? (
        <group position={[0, 0.62, 0.556]} rotation={[0, 0, a]}>
          {[0, 1, 2, 3, 4].map((i) => {
            const t = (i / 5) * PI * 2;
            return (
              <mesh key={i} position={[Math.cos(t) * 0.2, Math.sin(t) * 0.2, 0]}>
                <circleGeometry args={[0.12, 16]} />
                <M color={["#d86a6a", "#6aa0d8", "#f1d36b", "#7cc28a", "#e7e7e7"][i]} />
              </mesh>
            );
          })}
          <mesh position={[0, 0, 0.001]}>
            <circleGeometry args={[0.1, 16]} />
            <M color="#9fd0ee" transparent opacity={0.7} />
          </mesh>
        </group>
      ) : null}
      <mesh position={[0, 0.62, 0.562]}>
        <circleGeometry args={[0.36, 40]} />
        <M color="#a9d7f0" transparent opacity={spin ? 0.25 : 0.45} roughness={0.1} metalness={0.2} />
      </mesh>
      {n !== undefined ? <Sign text={String(n)} p={[0, 1.13, 0.556]} size={[0.32, 0.22]} bg="#2b2118" fg="#fdf6e3" /> : null}
      {broken ? <Sign text="X" p={[0.45, 1.05, 0.556]} size={[0.2, 0.2]} bg="#c94a3d" fg="#fff" /> : null}
    </group>
  );
};

export const Dryer3D: React.FC<{ p: V3; on?: boolean; dusty?: boolean }> = ({ p, on, dusty }) => {
  const f = useCurrentFrame();
  return (
    <group position={p}>
      <B p={[0, 0.52, 0]} s={[1.2, 1.04, 1.0]} c={dusty ? "#c9c4b8" : "#e9e4da"} rough={0.5} />
      <B p={[0, 0.92, 0.51]} s={[1.0, 0.14, 0.02]} c="#3a3f45" shadow={false} />
      <Torus p={[0, 0.44, 0.5]} r={0.33} tube={0.05} c="#9aa4ae" metal={0.5} rough={0.35} />
      <Disc p={[0, 0.44, 0.502]} r={0.31} c={on ? "#e8a45a" : "#2c333a"} emissive={on ? "#ff9a40" : undefined} ei={0.35 + (on ? Math.sin(f * 0.3) * 0.08 : 0)} />
    </group>
  );
};

/* ---------------- sets ---------------- */

export type LaundroState = "closed" | "open" | "night" | "abandoned";

export const Laundromat: React.FC<{
  state?: LaundroState;
  sign4?: boolean;
  sign4PeelAt?: number;
  spin?: number[]; // washer indices (1-8) spinning
  broken?: number[];
  fold?: boolean;
  tools?: boolean;
  signs?: boolean;
}> = ({ state = "open", sign4, sign4PeelAt, spin = [], broken = [], fold, tools, signs = true }) => {
  const f = useCurrentFrame();
  const peel = sign4PeelAt !== undefined ? interpolate(f, [sign4PeelAt, sign4PeelAt + 22], [0, 1], { ...clamp, easing: Easing.in(Easing.quad) }) : 0;
  const closed = state === "closed";
  const aband = state === "abandoned";
  const night = state === "night";
  const dull = closed || aband;
  const floor = useChecker(dull ? "#cfc8b8" : "#f1e7d0", dull ? "#8f9a94" : "#4f9e95", [12, 8]);
  const wall = aband ? "#9aa09a" : closed ? "#a8b8b0" : "#9fd6c8";
  const band = aband ? "#6e7570" : closed ? "#7d8f88" : "#3f8f86";
  const washerX = (i: number) => -6 + i * 1.45;
  return (
    <group>
      <TexPlane tex={floor} rot={[-PI / 2, 0, 0]} p={[0, 0, 0]} size={[24, 16]} />
      {/* walls */}
      <B p={[0, 3, -4.7]} s={[24, 6.2, 0.2]} c={wall} shadow={false} />
      <B p={[0, 0.6, -4.55]} s={[24, 1.2, 0.1]} c={band} shadow={false} />
      <B p={[0, 4.9, -4.56]} s={[24, 0.12, 0.08]} c="#e3a72f" shadow={false} />
      <B p={[-9, 3, 1]} s={[0.2, 6.2, 12]} c={wall} shadow={false} />
      <B p={[9, 3, 1]} s={[0.2, 6.2, 12]} c={wall} shadow={false} />
      {/* sign */}
      {signs ? (
        <Sign
          text={aband ? "FOR LEASE" : "WASH · DRY · FOLD"}
          p={[-1, 4.25, -4.55]}
          size={[5.2, 0.8]}
          bg={aband ? "#fdf6e3" : "#e3a72f"}
          fg="#2b2118"
          border="#2b2118"
        />
      ) : null}
      <Clock p={[-6.3, 4.2, -4.55]} />
      {signs && state === "open" ? <Sign text="OPEN 6AM–MIDNIGHT" p={[4.2, 4.25, -4.55]} size={[3.2, 0.55]} bg="#fdf6e3" border="#2b2118" /> : null}
      {signs && night ? <Sign text="OPEN TILL MIDNIGHT" p={[4.2, 4.25, -4.55]} size={[3.2, 0.55]} bg="#3f8f5a" fg="#fdf6e3" glow /> : null}
      {/* washers */}
      {[0, 1, 2, 3, 4, 5, 6, 7].map((i) =>
        aband && (i === 2 || i === 5) ? null : (
          <Washer3D
            key={i}
            p={[washerX(i), 0, -3.85]}
            n={i + 1}
            spin={spin.includes(i + 1)}
            broken={broken.includes(i + 1)}
            dusty={dull}
          />
        ),
      )}
      {sign4 ? (
        <group position={[washerX(3) + peel * 0.4, 0.72 - peel * 0.68, -3.12 + peel * 0.5]} rotation={[-peel * 1.45, 0, -0.06 - peel * 0.9]}>
          <Sign text="OUT OF ORDER" size={[1.05, 0.5]} bg="#d2a86a" fg="#2b2118" font={fonts.hand} />
          <B p={[-0.38, 0.24, 0.005]} rot={[0, 0, 0.3]} s={[0.25, 0.07, 0.005]} c="#f1e3b0" shadow={false} />
          <B p={[0.38, 0.24, 0.005]} rot={[0, 0, -0.3]} s={[0.25, 0.07, 0.005]} c="#f1e3b0" shadow={false} />
        </group>
      ) : null}
      {/* dryers 2 x 3 */}
      {[0, 1].map((c) =>
        [0, 1, 2].map((r) => <Dryer3D key={`${c}${r}`} p={[5.75 + c * 1.25, r * 1.06, -4.0]} on={(night || state === "open") && (c + r) % 2 === 0} dusty={dull} />),
      )}
      {/* folding table, left */}
      <Table p={[-7.2, 0, -0.5]} s={[1.3, 3.2]} h={0.95} c={dull ? "#8a8a84" : "#e9e2cf"} />
      {!dull ? (
        <>
          {[0, 1, 2].map((i) => (
            <B key={i} p={[-7.2, 1.03 + i * 0.09, -1.4 + (i % 2) * 0.1]} s={[0.7, 0.08, 0.55]} c={["#6aa0d8", "#f1d36b", "#d86a6a"][i]} />
          ))}
          <Basket p={[-5.6, 0, 1.6]} seed={2} />
          <Basket p={[3.2, 0, -2.4]} seed={5} c="#f2c3c3" />
          <Plant p={[8.1, 0, -3.8]} />
          <Plant p={[-8.2, 0, -3.8]} s={0.85} />
          {/* bench */}
          <B p={[6.8, 0.5, 1.4]} s={[2.6, 0.12, 0.7]} c="#e3a72f" />
          <B p={[5.7, 0.25, 1.4]} s={[0.12, 0.5, 0.6]} c="#555" />
          <B p={[7.9, 0.25, 1.4]} s={[0.12, 0.5, 0.6]} c="#555" />
        </>
      ) : null}
      {fold ? (
        <group>
          {/* wash & fold counter with stacks + scale */}
          <B p={[-3.8, 0.5, 0.4]} s={[3.2, 1.0, 1.0]} c="#3f8f86" />
          <B p={[-3.8, 1.04, 0.4]} s={[3.3, 0.08, 1.1]} c="#f1e7d0" />
          {[...Array(4)].map((_, i) =>
            [...Array(3)].map((__, k) => (
              <B key={`${i}${k}`} p={[-5.0 + i * 0.6, 1.12 + k * 0.1, 0.3]} s={[0.5, 0.09, 0.45]} c={["#6aa0d8", "#f1d36b", "#d86a6a", "#7cc28a", "#e7e7e7"][(i + k) % 5]} />
            )),
          )}
          <B p={[-2.6, 1.15, 0.4]} s={[0.6, 0.14, 0.5]} c="#aab4be" metal={0.4} />
          <Sign text="WASH & FOLD $1.50/lb" p={[-3.8, 0.55, 0.91]} size={[2.6, 0.45]} bg="#fdf6e3" border="#2b2118" />
          {/* shelves */}
          <B p={[-3.4, 2.6, -4.45]} s={[2.4, 0.08, 0.5]} c="#9a6b45" />
          {[...Array(5)].map((_, i) => (
            <B key={i} p={[-4.3 + i * 0.45, 2.78, -4.45]} s={[0.38, 0.28, 0.4]} c={["#d86a6a", "#6aa0d8", "#f1d36b", "#7cc28a", "#c9a0dc"][i]} />
          ))}
        </group>
      ) : null}
      {closed || aband ? (
        <>
          <CardBox p={[-5.4, 0, 0.8]} rot={0.3} seed={0} />
          <CardBox p={[-4.8, 0, 1.4]} rot={-0.2} seed={1} s={[0.6, 0.5, 0.6]} />
          <CardBox p={[6.2, 0, 1.0]} rot={0.6} seed={2} />
          {aband ? (
            <>
              <B p={[2, 0.01, 1.2]} rot={[0, 0.4, 0]} s={[0.5, 0.01, 0.35]} c="#efe8d6" shadow={false} />
              <B p={[-1.2, 0.01, 2.0]} rot={[0, -0.3, 0]} s={[0.45, 0.01, 0.3]} c="#efe8d6" shadow={false} />
              <Chair p={[4.6, 0, 1.6]} rot={1.9} c="#7a7a7a" />
            </>
          ) : null}
        </>
      ) : null}
      {tools ? (
        <group position={[-1.9, 0, -2.6]}>
          <B p={[0, 0.25, 0]} s={[0.9, 0.5, 0.45]} c="#c94a3d" />
          <B p={[0, 0.55, 0]} s={[0.5, 0.08, 0.08]} c="#2b2118" />
          <B p={[0.8, 0.03, 0.4]} rot={[0, 0.5, 0]} s={[0.45, 0.06, 0.08]} c="#9aa4ae" metal={0.5} />
          <Cy p={[1.3, 0.04, 0.1]} rot={[0, 0, PI / 2]} r={0.04} h={0.6} c="#e3a72f" />
        </group>
      ) : null}
      {/* ceiling lights */}
      <Tube p={[-4, 5.6, -2]} on={!dull} />
      <Tube p={[0, 5.6, -2]} on={state !== "abandoned"} />
      <Tube p={[4, 5.6, -2]} on={!dull} />
      {night ? <pointLight position={[0, 4.5, 0]} color="#fff1d0" intensity={20} distance={18} decay={1.4} /> : null}
    </group>
  );
};

export const Bedroom: React.FC = () => {
  const wood = usePlanks("#7a5a3e", [3, 3]);
  const city = useCityNight();
  return (
    <group>
      <TexPlane tex={wood} rot={[-PI / 2, 0, 0]} size={[20, 14]} tint="#b8a8a0" />
      <B p={[0, 3, -4.6]} s={[20, 6.2, 0.2]} c="#2f3e63" shadow={false} />
      <B p={[-7.5, 3, 0]} s={[0.2, 6.2, 12]} c="#2a3757" shadow={false} />
      <B p={[7.5, 3, 0]} s={[0.2, 6.2, 12]} c="#2a3757" shadow={false} />
      {/* window */}
      <group position={[0.4, 2.9, -4.45]}>
        <B s={[3.2, 2.4, 0.12]} c="#e9e2d0" />
        <mesh position={[0, 0, 0.07]}>
          <planeGeometry args={[2.9, 2.1]} />
          <M basic map={city} toneMapped={false} />
        </mesh>
        <B p={[0, 0, 0.1]} s={[0.08, 2.1, 0.04]} c="#e9e2d0" />
        <B p={[0, 0, 0.1]} s={[2.9, 0.08, 0.04]} c="#e9e2d0" />
        <B p={[-2.0, -0.2, 0.2]} s={[0.8, 3.0, 0.12]} c="#4d6aa3" />
        <B p={[2.0, -0.2, 0.2]} s={[0.8, 3.0, 0.12]} c="#4d6aa3" />
      </group>
      <pointLight position={[0.4, 3, -3.2]} color="#8fb0ff" intensity={16} distance={12} decay={1.4} />
      {/* bed */}
      <group position={[-4.2, 0, -2.2]}>
        <B p={[0, 0.25, 0]} s={[2.4, 0.5, 3.6]} c="#6b4a33" />
        <B p={[0, 0.62, 0]} s={[2.25, 0.28, 3.45]} c="#e8edf5" />
        <B p={[0, 1.0, -1.75]} s={[2.4, 1.6, 0.12]} c="#6b4a33" />
        <B p={[0, 0.85, -1.3]} rot={[0.2, 0, 0]} s={[1.5, 0.3, 0.6]} c="#f5f7fb" />
        <B p={[0.05, 0.82, 0.5]} rot={[0, 0.05, 0.03]} s={[2.3, 0.2, 2.4]} c="#6b88b8" />
      </group>
      {/* nightstand */}
      <group position={[-2.3, 0, -3.8]}>
        <B p={[0, 0.4, 0]} s={[0.8, 0.8, 0.6]} c="#8a6a4a" />
        <Cy p={[0.1, 0.92, 0]} r={0.09} h={0.24} c="#cfe8f2" opacity={0.6} />
      </group>
      {/* desk */}
      <group position={[4.2, 0, -3.4]}>
        <B p={[0, 1.0, 0]} s={[2.6, 0.1, 1.2]} c="#8a6a4a" />
        <B p={[-1.2, 0.5, 0]} s={[0.1, 1.0, 1.1]} c="#6b4a33" />
        <B p={[1.2, 0.5, 0]} s={[0.1, 1.0, 1.1]} c="#6b4a33" />
        {[0, 1, 2, 3, 4].map((i) => (
          <B key={i} p={[0.6, 1.08 + i * 0.03, 0.1]} rot={[0, (rand(i) - 0.5) * 0.3, 0]} s={[0.7, 0.025, 0.9]} c="#f4f1e8" />
        ))}
        <Lamp p={[-0.8, 1.05, -0.2]} />
        <Chair p={[-0.2, 0, 1.1]} rot={PI} c="#33415c" />
      </group>
      <Disc p={[0, 0.01, 0.5]} rot={[-PI / 2, 0, 0]} r={2.4} c="#5a4f7a" />
      <B p={[-6.0, 2.6, -4.45]} s={[1.2, 1.6, 0.05]} c="#e3a72f" />
      <B p={[-6.0, 2.6, -4.42]} s={[1.0, 1.4, 0.05]} c="#c94a3d" />
    </group>
  );
};

export const Warehouse: React.FC = () => {
  const boxC = ["#c99a62", "#b98a55", "#d4a873", "#a7834f"];
  return (
    <group>
      <B p={[0, -0.05, 0]} s={[40, 0.1, 30]} c="#8e9093" shadow={false} />
      <B p={[0, 0.005, 2.5]} s={[40, 0.01, 0.15]} c="#e3c12f" shadow={false} />
      <B p={[0, 0.005, -1]} s={[40, 0.01, 0.15]} c="#e3c12f" shadow={false} />
      <B p={[0, 5, -9]} s={[40, 10, 0.2]} c="#5f6a73" shadow={false} />
      {[-9, -4.5, 0, 4.5, 9].map((x, k) =>
        [-3.5, -7].map((z, zi) => (
          <group key={`${x}${z}`} position={[x, 0, z]}>
            {[-1.9, 1.9].map((dx) => (
              <B key={dx} p={[dx, 2.4, 0]} s={[0.12, 4.8, 1.2]} c="#2f5fa8" />
            ))}
            {[0.15, 1.6, 3.05, 4.5].map((y) => (
              <B key={y} p={[0, y, 0]} s={[3.9, 0.12, 1.2]} c="#e07a1e" />
            ))}
            {[0.21, 1.66, 3.11].map((y, yi) =>
              [-1.3, 0, 1.3].map((bx, bi) =>
                rand(k * 31 + zi * 17 + yi * 5 + bi) > 0.2 ? (
                  <B
                    key={`${y}${bx}`}
                    p={[bx, y + 0.5, 0]}
                    s={[1.1, 0.9 + rand(bi + yi) * 0.25, 1.0]}
                    c={boxC[(k + yi + bi) % 4]}
                  />
                ) : null,
              ),
            )}
          </group>
        )),
      )}
      {/* pallet stack + jack */}
      <group position={[6.5, 0, 1.2]}>
        <B p={[0, 0.07, 0]} s={[1.3, 0.14, 1.1]} c="#a07a4a" />
        <CardBox p={[0, 0.14, 0]} s={[1.2, 0.8, 1]} />
        <CardBox p={[0, 0.94, 0]} s={[1.0, 0.6, 0.8]} seed={1} />
      </group>
      {[-6, 0, 6].map((x) => (
        <group key={x} position={[x, 6.5, -2]}>
          <Cy p={[0, 1.0, 0]} r={0.02} h={2} c="#333" />
          <Cy r={0.6} r2={0.15} h={0.4} c="#3b4148" />
          <Disc p={[0, -0.21, 0]} rot={[PI / 2, 0, 0]} r={0.5} c="#fff6d8" emissive="#fff2c0" ei={1.5} />
          <Beam p={[0, -0.2, 0]} r={2.8} h={6.3} opacity={0.07} />
        </group>
      ))}
    </group>
  );
};

export const BreakRoom: React.FC = () => {
  const floor = useChecker("#cfcbc0", "#b8b3a6", [10, 7]);
  return (
    <group>
      <TexPlane tex={floor} rot={[-PI / 2, 0, 0]} size={[22, 14]} />
      <B p={[0, 3, -4.6]} s={[22, 6.2, 0.2]} c="#d8cfa0" shadow={false} />
      <B p={[0, 0.5, -4.5]} s={[22, 1.0, 0.1]} c="#8f8a5a" shadow={false} />
      <Clock p={[-1, 4.0, -4.48]} />
      {/* notice board */}
      <B p={[-5, 3.1, -4.48]} s={[2.4, 1.6, 0.06]} c="#b88a5a" />
      {[0, 1, 2, 3].map((i) => (
        <B key={i} p={[-5.8 + i * 0.55, 3.1 + (i % 2) * 0.3, -4.43]} rot={[0, 0, (rand(i) - 0.5) * 0.3]} s={[0.42, 0.55, 0.01]} c={["#fdf6e3", "#f7e08a", "#fdf6e3", "#bfe0f0"][i]} shadow={false} />
      ))}
      <Table p={[-1.5, 0, -0.8]} s={[3.2, 1.6]} c="#bfb6a0" />
      <B p={[-1.8, 0.92, -0.8]} rot={[0, 0.2, 0]} s={[0.8, 0.04, 0.55]} c="#3a3f45" />
      <B p={[-1.8, 1.15, -1.05]} rot={[-0.3, 0.2, 0]} s={[0.8, 0.5, 0.03]} c="#3a3f45" />
      <Cy p={[-0.6, 0.98, -0.6]} r={0.1} h={0.2} c="#fdf6e3" />
      <Chair p={[-2.5, 0, -1.9]} c="#6b7f5a" />
      <Chair p={[-0.5, 0, -1.9]} c="#6b7f5a" />
      <Chair p={[-3.6, 0, -0.6]} rot={PI / 2} c="#6b7f5a" />
      {/* vending machine */}
      <group position={[5.2, 0, -3.8]}>
        <B p={[0, 1.6, 0]} s={[1.7, 3.2, 1.1]} c="#b33a2f" />
        <mesh position={[-0.2, 1.9, 0.56]}>
          <planeGeometry args={[1.05, 2.1]} />
          <M color="#cfe9f5" emissive="#bfe8ff" emissiveIntensity={0.6} />
        </mesh>
        {[0, 1, 2, 3].map((r) =>
          [0, 1, 2].map((c) => (
            <B key={`${r}${c}`} p={[-0.55 + c * 0.35, 1.1 + r * 0.5, 0.5]} s={[0.25, 0.32, 0.08]} c={["#f1d36b", "#6aa0d8", "#d86a6a", "#7cc28a"][(r + c) % 4]} shadow={false} />
          )),
        )}
        <B p={[0.55, 1.9, 0.56]} s={[0.35, 0.8, 0.03]} c="#2b2118" />
      </group>
      {/* fridge + counter */}
      <B p={[7.2, 1.5, -3.8]} s={[1.2, 3.0, 1.1]} c="#e9edf0" rough={0.4} />
      <B p={[-7, 0.5, -3.9]} s={[3, 1, 1]} c="#8f8a5a" />
      <B p={[-7, 1.03, -3.9]} s={[3.1, 0.06, 1.05]} c="#e8e2d0" />
      <B p={[-7.6, 1.3, -3.9]} s={[0.9, 0.5, 0.6]} c="#3a3f45" />
      <Tube p={[-2, 5.8, -1.5]} />
      <Tube p={[3, 5.8, -1.5]} />
    </group>
  );
};

export const StreetFront: React.FC<{ state?: "closed" | "open" | "night"; flyers?: boolean; name?: string; washers?: boolean; signColor?: string }> = ({
  state = "closed",
  flyers,
  name = "LAUNDROMAT",
  washers = true,
  signColor = "#e3a72f",
}) => {
  const brick = useBrick("#b5654a", [3, 2]);
  const brick2 = useBrick("#8f6f9a", [2, 2]);
  const awn = useCanvasTex("awning", 256, 64, (g) => {
    for (let i = 0; i < 8; i++) {
      g.fillStyle = i % 2 ? "#fdf6e3" : "#3f8f86";
      g.fillRect(i * 32, 0, 32, 64);
    }
  });
  const night = state === "night";
  const open = state !== "closed";
  return (
    <group>
      {/* road + sidewalk */}
      <B p={[0, -0.06, 8]} s={[60, 0.1, 12]} c="#4a4d52" shadow={false} />
      {[-12, -6, 0, 6, 12].map((x) => (
        <B key={x} p={[x, 0.0, 7]} s={[2.4, 0.01, 0.18]} c="#f2e6b0" shadow={false} />
      ))}
      <B p={[0, 0.06, 0.5]} s={[60, 0.12, 5.2]} c="#cfc8bb" />
      <B p={[0, 0.07, 3.0]} s={[60, 0.14, 0.2]} c="#a9a294" />
      {/* main building */}
      <group position={[0, 0, -2.2]}>
        <mesh position={[0, 3.2, 0]}>
          <boxGeometry args={[10, 6.4, 0.6]} />
          <M map={brick} roughness={0.9} />
        </mesh>
        {/* storefront */}
        <B p={[-0.8, 1.7, 0.31]} s={[6.6, 3.0, 0.06]} c="#2b2118" />
        {open ? (
          <>
            <mesh position={[-0.8, 1.7, 0.35]}>
              <planeGeometry args={[6.4, 2.8]} />
              <M color={night ? "#ffe6a8" : "#cfe6ee"} emissive={night ? "#ffcf7a" : "#9fc9d8"} emissiveIntensity={night ? 0.9 : 0.25} />
            </mesh>
            {washers
              ? [-3.2, -1.8, -0.4, 1.0].map((x) => (
                  <group key={x} position={[x, 0.4, 0.37]}>
                    <B p={[0, 0.55, 0]} s={[1.0, 1.1, 0.02]} c="#f5f3ee" shadow={false} />
                    <Disc p={[0, 0.5, 0.02]} r={0.3} c="#3b4a57" />
                  </group>
                ))
              : [-3.0, -0.8, 1.4].map((x) => (
                  <group key={x} position={[x, 0.3, 0.37]}>
                    <B p={[0, 0.55, 0]} s={[1.2, 0.08, 0.02]} c="#8a5a3a" shadow={false} />
                    <B p={[-0.5, 0.3, 0]} s={[0.25, 0.5, 0.02]} c="#c94a3d" shadow={false} />
                    <B p={[0.5, 0.3, 0]} s={[0.25, 0.5, 0.02]} c="#c94a3d" shadow={false} />
                  </group>
                ))}
          </>
        ) : (
          <>
            <mesh position={[-0.8, 1.7, 0.35]}>
              <planeGeometry args={[6.4, 2.8]} />
              <M color="#d8c9a6" roughness={1} />
            </mesh>
            <Sign text="CLOSED" p={[-2.4, 2.1, 0.37]} rot={[0, 0, -0.08]} size={[1.8, 0.6]} bg="#fdf6e3" fg="#c94a3d" border="#c94a3d" />
            <Sign text="FOR LEASE · CALL" p={[0.6, 1.3, 0.37]} rot={[0, 0, 0.05]} size={[2.2, 0.5]} bg="#fdf6e3" border="#2b2118" />
          </>
        )}
        {/* door */}
        <B p={[3.4, 1.4, 0.33]} s={[1.3, 2.6, 0.08]} c="#3f8f86" />
        <mesh position={[3.4, 1.6, 0.38]}>
          <planeGeometry args={[0.9, 1.6]} />
          <M color={night ? "#ffe6a8" : "#bcd9e3"} emissive={night ? "#ffcf7a" : "#000"} emissiveIntensity={night ? 0.8 : 0} />
        </mesh>
        {/* awning */}
        <mesh position={[0, 3.55, 0.85]} rotation={[0.45, 0, 0]}>
          <boxGeometry args={[9.4, 0.08, 1.3]} />
          <M map={awn} />
        </mesh>
        <Sign text={name} p={[0, 4.75, 0.32]} size={[6.2, 1.05]} bg={signColor} fg="#2b2118" border="#2b2118" glow={night} />
        {[-3, 0, 3].map((x) => (
          <B key={x} p={[x, 5.85, 0.31]} s={[1.6, 0.6, 0.05]} c={night ? "#ffd77a" : "#8fb5c7"} emissive={night ? "#ffcf7a" : undefined} ei={0.6} shadow={false} />
        ))}
      </group>
      {/* neighbours */}
      <mesh position={[-9.5, 4, -2.4]}>
        <boxGeometry args={[9, 8, 0.6]} />
        <M map={brick2} />
      </mesh>
      {[-12, -9.5, -7].map((x) =>
        [2, 4.5, 6.6].map((y) => <B key={`${x}${y}`} p={[x, y, -2.05]} s={[1.3, 1.4, 0.06]} c={night && (x + y) % 3 > 1 ? "#ffd77a" : "#33485a"} emissive={night && (x + y) % 3 > 1 ? "#ffc860" : undefined} ei={0.6} />),
      )}
      <B p={[9.6, 3.2, -2.3]} s={[9, 6.4, 0.6]} c="#d9c27a" />
      {[7.5, 10, 12.5].map((x) =>
        [1.8, 4.4].map((y) => <B key={`${x}${y}`} p={[x, y, -1.95]} s={[1.3, 1.5, 0.06]} c="#5d7a8a" />),
      )}
      {/* street furniture */}
      <group position={[-5.6, 0.12, 2.3]}>
        <Cy p={[0, 2.5, 0]} r={0.08} h={5} c="#2f3e46" />
        <B p={[0.5, 4.95, 0]} s={[1.0, 0.08, 0.1]} c="#2f3e46" />
        <Sp p={[0.95, 4.8, 0]} r={0.2} c="#fff2c0" emissive="#ffe08a" ei={night ? 2 : 0.2} />
        {flyers
          ? [0, 1, 2].map((i) => (
              <B key={i} p={[0, 1.4 + i * 0.5, 0.09]} rot={[0, 0, (rand(i) - 0.5) * 0.3]} s={[0.4, 0.45, 0.01]} c={["#e3a72f", "#fdf6e3", "#9fd6c8"][i]} shadow={false} />
            ))
          : null}
      </group>
      {night ? <pointLight position={[-4.6, 4.6, 2.3]} color="#ffd890" intensity={12} distance={10} decay={1.5} /> : null}
      <group position={[7.0, 0.12, 2.0]}>
        <Cy p={[0, 0.9, 0]} r={0.15} h={1.8} c="#6b4a33" />
        <Sp p={[0, 2.4, 0]} r={1.0} c="#4f9a5a" />
        <Sp p={[0.6, 2.0, 0.3]} r={0.7} c="#5daa63" />
      </group>
      <group position={[-8.0, 0.12, 2.0]}>
        <Cy p={[0, 0.9, 0]} r={0.15} h={1.8} c="#6b4a33" />
        <Sp p={[0, 2.4, 0]} r={1.0} c="#468a50" />
      </group>
      <Cy p={[4.8, 0.45, 2.4]} r={0.18} h={0.7} c="#c94a3d" />
      {flyers ? <Sign text="FREE WI-FI · OPEN TILL MIDNIGHT" p={[5.6, 1.6, -1.85]} size={[2.4, 0.9]} bg="#fdf6e3" border="#2b2118" /> : null}
    </group>
  );
};

export const DiningRoom: React.FC = () => {
  const wall = useCanvasTex("wallpaper", 256, 256, (g) => {
    g.fillStyle = "#c98f6b";
    g.fillRect(0, 0, 256, 256);
    for (let i = 0; i < 8; i++) {
      g.fillStyle = i % 2 ? "rgba(255,255,255,0.08)" : "rgba(0,0,0,0.05)";
      g.fillRect(i * 32, 0, 32, 256);
    }
  }, [6, 2]);
  const wood = usePlanks("#7a5a3e", [3, 3]);
  const city = useCityNight();
  return (
    <group>
      <TexPlane tex={wood} rot={[-PI / 2, 0, 0]} size={[22, 14]} />
      <mesh position={[0, 3, -4.6]}>
        <planeGeometry args={[22, 6.2]} />
        <M map={wall} />
      </mesh>
      <B p={[0, 0.5, -4.55]} s={[22, 1.0, 0.08]} c="#6b4a33" shadow={false} />
      <group position={[5.6, 3, -4.5]}>
        <B s={[2.6, 2.2, 0.1]} c="#e9e2d0" />
        <mesh position={[0, 0, 0.06]}>
          <planeGeometry args={[2.3, 1.9]} />
          <M basic map={city} toneMapped={false} />
        </mesh>
      </group>
      {[-5.5, -3.4].map((x, i) => (
        <group key={x} position={[x, 3.3, -4.48]}>
          <B s={[1.2, 1.0, 0.06]} c="#2b2118" />
          <B p={[0, 0, 0.04]} s={[1.0, 0.8, 0.02]} c={i ? "#9fd6c8" : "#e3a72f"} />
        </group>
      ))}
      <Table p={[0, 0, 0.6]} s={[7.5, 1.6]} h={0.95} cloth="#f3ead6" />
      {[-2.8, -1.2, 0.4, 2.0, 3.4].map((x, i) => (
        <group key={x} position={[x, 1.0, 0.3]}>
          <Cy r={0.3} h={0.03} c="#ffffff" />
          <Sp p={[0, 0.06, 0]} r={0.15} sc={[1, 0.4, 1]} c={["#d8a04a", "#7cc28a", "#d86a6a", "#d8a04a", "#7cc28a"][i]} />
          <Cy p={[0.4, 0.12, -0.2]} r={0.06} h={0.25} c="#cfe8f2" opacity={0.7} />
        </group>
      ))}
      <Cy p={[0.4, 1.1, 0.9]} r={0.45} r2={0.35} h={0.22} c="#c0673f" />
      <group position={[0, 4.6, 0.4]}>
        <Cy p={[0, 1.0, 0]} r={0.02} h={2} c="#333" />
        <Cy r={0.2} r2={0.7} h={0.5} c="#e3a72f" />
        <pointLight position={[0, -0.4, 0]} color="#ffcf87" intensity={18} distance={10} decay={1.5} />
        <Beam p={[0, -0.25, 0]} r={2.4} h={3.6} color="#ffcf87" opacity={0.1} />
      </group>
    </group>
  );
};

export const Porch: React.FC = () => {
  const siding = useSiding("#7f93ad", [4, 3]);
  const wood = usePlanks("#8a6a4a", [3, 1]);
  return (
    <group>
      <B p={[0, -0.06, 6]} s={[40, 0.1, 20]} c="#2c3a2c" shadow={false} />
      <TexPlane tex={wood} rot={[-PI / 2, 0, 0]} p={[0, 0.42, -0.5]} size={[16, 6]} />
      <B p={[0, 0.2, -0.5]} s={[16, 0.4, 6]} c="#6b4a33" />
      {[0, 1, 2].map((i) => (
        <B key={i} p={[-1, 0.13 * (2 - i) + 0.07, 2.7 + i * 0.4]} s={[2.4, 0.14, 0.4]} c="#7a5a3e" />
      ))}
      <mesh position={[0, 3.6, -3.4]}>
        <planeGeometry args={[16, 6.4]} />
        <M map={siding} />
      </mesh>
      <B p={[-1, 1.75, -3.35]} s={[1.4, 2.7, 0.12]} c="#8a3a2f" />
      <Sp p={[-0.5, 1.7, -3.25]} r={0.06} c="#e3c12f" metal={0.6} />
      <group position={[-2.3, 2.6, -3.3]}>
        <B s={[0.25, 0.4, 0.15]} c="#2b2118" />
        <Sp p={[0, 0, 0.1]} r={0.1} c="#fff2c0" emissive="#ffd98a" ei={2.5} shadow={false} />
      </group>
      <pointLight position={[-2.3, 2.6, -2.6]} color="#ffcf87" intensity={14} distance={9} decay={1.4} />
      <Beam p={[-2.3, 2.5, -3.0]} r={1.6} h={2.1} color="#ffcf87" opacity={0.1} />
      <group position={[3.6, 2.3, -3.32]}>
        <B s={[2.2, 1.6, 0.1]} c="#e9e2d0" />
        <mesh position={[0, 0, 0.06]}>
          <planeGeometry args={[1.9, 1.3]} />
          <M color="#ffd98a" emissive="#ffc060" emissiveIntensity={0.7} />
        </mesh>
      </group>
      {[-7.6, -4.6, 4.6, 7.6].map((x) => (
        <group key={x}>
          <B p={[x, 2.4, 2.3]} s={[0.22, 4.0, 0.22]} c="#e9e2d0" />
        </group>
      ))}
      {[-7.6, 4.6].map((x) => (
        <B key={x} p={[x + 1.5, 1.25, 2.3]} s={[3.0, 0.1, 0.12]} c="#e9e2d0" />
      ))}
      <B p={[0, 4.45, -0.5]} s={[16, 0.2, 6.2]} c="#5a4a3a" shadow={false} />
      <Plant p={[1.0, 0.4, -2.6]} s={0.8} />
      <group position={[5.5, 0.4, -2.2]}>
        <B p={[0, 0.5, 0]} s={[2.0, 0.1, 0.7]} c="#8a6a4a" />
        <B p={[0, 0.95, -0.32]} s={[2.0, 0.8, 0.08]} c="#8a6a4a" />
      </group>
    </group>
  );
};

export const BackOffice: React.FC<{ safeOpen?: number; safeLabel?: string }> = ({ safeOpen, safeLabel = "DO NOT" }) => {
  const f = useCurrentFrame();
  const wood = usePlanks("#6b5a48", [3, 3]);
  const door = safeOpen !== undefined ? interpolate(f, [safeOpen, safeOpen + 15], [0, -1.6], { ...clamp, easing: Easing.out(Easing.cubic) }) : 0;
  return (
    <group>
      <TexPlane tex={wood} rot={[-PI / 2, 0, 0]} size={[20, 14]} />
      <B p={[0, 3, -4.6]} s={[20, 6.2, 0.2]} c="#5f7a6e" shadow={false} />
      <B p={[0, 0.5, -4.5]} s={[20, 1.0, 0.1]} c="#3d5248" shadow={false} />
      {/* cork board */}
      <B p={[-3.5, 3.0, -4.47]} s={[3.2, 1.9, 0.06]} c="#b88a5a" />
      {[0, 1, 2, 3, 4, 5].map((i) => (
        <B key={i} p={[-4.7 + (i % 3) * 1.1, 2.6 + Math.floor(i / 3) * 0.75, -4.42]} rot={[0, 0, (rand(i + 3) - 0.5) * 0.25]} s={[0.7, 0.55, 0.01]} c={["#fdf6e3", "#f7e08a", "#bfe0f0", "#fdf6e3", "#f6c1c1", "#fdf6e3"][i]} shadow={false} />
      ))}
      {/* shelf with binders */}
      <B p={[3.6, 3.2, -4.3]} s={[3.6, 0.1, 0.6]} c="#8a6a4a" />
      {[...Array(8)].map((_, i) => (
        <B key={i} p={[2.1 + i * 0.4, 3.62, -4.3]} s={[0.3, 0.75, 0.5]} c={["#c94a3d", "#3b6ea5", "#e3a72f", "#3f8f5a"][i % 4]} />
      ))}
      <group position={[6.5, 3.0, -4.45]}>
        <B s={[1.8, 1.5, 0.1]} c="#e9e2d0" />
        <mesh position={[0, 0, 0.06]}>
          <planeGeometry args={[1.5, 1.2]} />
          <M basic color="#1a2550" />
        </mesh>
      </group>
      {/* desk */}
      <group position={[0, 0, -1.6]}>
        <B p={[0, 1.0, 0]} s={[4.4, 0.12, 1.6]} c="#8a6a4a" />
        <B p={[-1.9, 0.5, 0]} s={[0.5, 1.0, 1.5]} c="#6b4a33" />
        <B p={[1.9, 0.5, 0]} s={[0.5, 1.0, 1.5]} c="#6b4a33" />
        <B p={[-0.3, 1.08, 0.2]} rot={[0, 0.1, 0]} s={[1.1, 0.04, 0.8]} c="#fdf6e3" />
        <B p={[-0.3, 1.1, 0.2]} rot={[0, 0.1, 0]} s={[0.03, 0.02, 0.8]} c="#c94a3d" shadow={false} />
        <Cy p={[1.1, 1.16, 0.3]} r={0.12} h={0.22} c="#e3a72f" />
        <B p={[0.6, 1.08, 0.45]} s={[0.35, 0.05, 0.5]} c="#3a3f45" />
        <Lamp p={[-1.6, 1.06, -0.3]} />
      </group>
      {/* safe: the DO NOT box */}
      <group position={[3.4, 0, -3.2]}>
        <B p={[0, 0.65, 0]} s={[1.3, 1.3, 1.1]} c="#3a4148" metal={0.4} rough={0.5} />
        <group position={[-0.62, 0.65, 0.56]} rotation={[0, door, 0]}>
          <B p={[0.62, 0, 0]} s={[1.2, 1.2, 0.06]} c="#4a525a" metal={0.4} rough={0.5} />
          <Cy p={[0.85, 0.1, 0.05]} rot={[PI / 2, 0, 0]} r={0.16} h={0.06} c="#b8c2cc" metal={0.6} />
          <Sign text={safeLabel} p={[0.62, -0.3, 0.04]} size={[0.9, 0.3]} bg="#c94a3d" fg="#fdf6e3" />
        </group>
        {safeOpen !== undefined ? (
          <>
            {[0, 1, 2].map((i) => (
              <B key={i} p={[-0.1 + i * 0.12, 0.3 + i * 0.12, 0]} s={[0.8, 0.1, 0.45]} c="#5daa63" />
            ))}
          </>
        ) : null}
      </group>
      <Chair p={[0, 0, -2.75]} c="#33415c" />
      <Tube p={[0, 5.8, -1]} on={false} />
    </group>
  );
};

export const Basement: React.FC<{ alarmFrom?: number }> = ({ alarmFrom = 0 }) => {
  const f = useCurrentFrame();
  const blink = f >= alarmFrom && Math.floor(f / 8) % 2 === 0;
  return (
    <group>
      <B p={[0, -0.05, 0]} s={[22, 0.1, 14]} c="#7f8083" shadow={false} />
      <B p={[0, 3, -4.6]} s={[22, 6.2, 0.2]} c="#9a9b97" shadow={false} />
      <B p={[-6, 3, 0]} s={[0.2, 6.2, 12]} c="#8c8d89" shadow={false} />
      {/* pipes */}
      {[4.6, 5.0].map((y, i) => (
        <Cy key={y} p={[0, y, -4.2 + i * 0.3]} rot={[0, 0, PI / 2]} r={0.1} h={22} c={i ? "#b87333" : "#8a8f94"} metal={0.5} rough={0.4} />
      ))}
      <Cy p={[-1.8, 3.4, -3.4]} r={0.08} h={2.6} c="#b87333" metal={0.5} rough={0.4} />
      <Cy p={[-0.6, 3.4, -3.4]} r={0.08} h={2.6} c="#8a8f94" metal={0.5} rough={0.4} />
      {/* water heater */}
      <group position={[-1.2, 0, -3.3]}>
        <Cy p={[0, 1.4, 0]} r={0.85} h={2.8} c="#e8eaec" rough={0.45} />
        <Cy p={[0, 2.86, 0]} r={0.86} r2={0.6} h={0.14} c="#b8c2cc" metal={0.5} />
        <B p={[0, 0.7, 0.84]} s={[0.5, 0.35, 0.06]} c="#3a3f45" />
        <Sp p={[0.38, 2.0, 0.78]} r={0.09} c={blink ? "#ff4030" : "#702020"} emissive={blink ? "#ff2010" : undefined} ei={3} />
        <Sign text="!" p={[0, 1.7, 0.86]} size={[0.4, 0.4]} bg="#e3a72f" fg="#2b2118" />
      </group>
      {blink ? <pointLight position={[-0.8, 2.0, -2.0]} color="#ff3020" intensity={10} distance={6} decay={1.5} /> : null}
      {/* puddle */}
      <mesh position={[0.6, 0.005, -1.4]} rotation={[-PI / 2, 0, 0]} scale={[1.6, 1, 1]}>
        <circleGeometry args={[1.1, 40]} />
        <M color="#7fb3d5" roughness={0.05} metalness={0.3} transparent opacity={0.75} />
      </mesh>
      {/* drops */}
      {[0, 1, 2].map((i) => {
        const y = 2.6 - (((f + i * 11) % 33) / 33) * 2.6;
        return <Sp key={i} p={[-0.3 + i * 0.15, y, -2.5]} r={0.05} sc={[1, 1.5, 1]} c="#9fd0ee" shadow={false} />;
      })}
      <CardBox p={[3.5, 0, -3.5]} s={[1.2, 0.9, 1]} />
      <CardBox p={[3.6, 0.9, -3.5]} s={[0.9, 0.6, 0.8]} seed={1} />
      <CardBox p={[5.0, 0, -2.6]} rot={0.3} seed={2} />
      <group position={[1.5, 5.2, -1.5]}>
        <Cy p={[0, 0.5, 0]} r={0.01} h={1} c="#222" />
        <Sp r={0.13} c="#fff2c0" emissive="#ffe08a" ei={2} shadow={false} />
        <pointLight color="#ffe6b0" intensity={14} distance={12} decay={1.4} />
        <Beam p={[0, -0.1, 0]} r={2.6} h={5.1} color="#ffe6b0" opacity={0.08} />
      </group>
    </group>
  );
};

/* ---------------- city map ---------------- */

export const Pin3D: React.FC<{ p: V3; at: number; color?: string; label?: string; failAt?: number }> = ({ p, at, color = "#c94a3d", label, failAt }) => {
  const f = useCurrentFrame();
  if (f < at) return null;
  const drop = interpolate(f, [at, at + 12], [5, 0], { ...clamp, easing: Easing.bounce });
  const fail = failAt !== undefined ? interpolate(f, [failAt, failAt + 15], [0, 1], clamp) : 0;
  const c = fail > 0.5 ? "#6d6d6d" : color;
  return (
    <group position={[p[0], p[1] + drop, p[2]]} rotation={[0, 0, fail * 1.3]}>
      <mesh position={[0, 0.6, 0]} rotation={[PI, 0, 0]}>
        <coneGeometry args={[0.28, 1.2, 24]} />
        <M color={c} />
      </mesh>
      <Sp p={[0, 1.35, 0]} r={0.45} c={c} />
      <Sp p={[0.12, 1.47, 0.32]} r={0.1} c="#ffffff" emissive="#fff" ei={0.4} shadow={false} />
      {label ? <Sign text={label} p={[0, 2.35, 0]} rot={[-0.5, 0, 0]} size={[Math.max(1.4, label.length * 0.28), 0.6]} bg="#fdf6e3" border="#2b2118" /> : null}
    </group>
  );
};

export const CityMap: React.FC<{ children?: React.ReactNode }> = ({ children }) => {
  const cols = ["#e9c46a", "#f4a261", "#9fd6c8", "#e76f51", "#a8dadc", "#f1faee", "#cdb4db"];
  const blocks: React.ReactNode[] = [];
  for (let bx = -3; bx <= 3; bx++)
    for (let bz = -2; bz <= 2; bz++) {
      const cx = bx * 3.6;
      const cz = bz * 3.6;
      if (rand(bx * 13 + bz * 7) > 0.82) {
        // park
        blocks.push(<B key={`p${bx}${bz}`} p={[cx, 0.06, cz]} s={[2.8, 0.1, 2.8]} c="#7cc28a" shadow={false} />);
        blocks.push(<Sp key={`t${bx}${bz}`} p={[cx - 0.6, 0.6, cz]} r={0.5} c="#3f8f5a" />);
        blocks.push(<Sp key={`u${bx}${bz}`} p={[cx + 0.7, 0.5, cz + 0.5]} r={0.4} c="#4f9a5a" />);
        continue;
      }
      for (let k = 0; k < 4; k++) {
        const dx = k % 2 ? 0.7 : -0.7;
        const dz = k > 1 ? 0.7 : -0.7;
        const h = 0.4 + rand(bx * 31 + bz * 17 + k) * 1.6;
        blocks.push(<B key={`${bx}${bz}${k}`} p={[cx + dx, h / 2, cz + dz]} s={[1.2, h, 1.2]} c={cols[Math.floor(rand(bx * 5 + bz * 3 + k * 11) * cols.length)]} />);
      }
    }
  return (
    <group>
      <B p={[0, -0.3, 0]} s={[30, 0.6, 22]} c="#5a5d62" />
      <B p={[0, 0.005, 0]} s={[30, 0.01, 22]} c="#6b6f75" shadow={false} />
      {blocks}
      {children}
    </group>
  );
};
