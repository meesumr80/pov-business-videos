import React from "react";
import { AbsoluteFill, interpolate, Sequence, useCurrentFrame } from "remotion";
import { CornerBadge } from "../components/Graphics";
import { RenderMode, rand } from "../three/prims";
import { Cam, Env, ENV_BG, Stage3D } from "../three/Stage";
import { sec } from "./theme";

/** Converts an absolute time (seconds in the voiceover) to a frame inside the shot. */
export type Rel = (absSeconds: number) => number;

/**
 * One shot of the episode, placed at absolute voiceover times.
 * `set` + `cast` are 3D (inside the canvas); `children` are 2D overlays on top.
 */
export const Shot: React.FC<{
  start: number;
  end: number;
  name?: string;
  set?: React.ReactNode;
  cam?: Cam;
  env?: Env;
  exposure?: number;
  cast?: (r: Rel) => React.ReactNode;
  /** Blurry foreground layer (over-the-shoulder shots). */
  fg?: (r: Rel) => React.ReactNode;
  /** Background blur in px (depth of field). */
  blur?: number;
  dust?: boolean;
  dim?: number;
  desaturate?: boolean;
  children?: (r: Rel) => React.ReactNode;
}> = ({ start, end, name, set, cam, env = "day", exposure, cast, fg, blur, dust = true, dim, desaturate, children }) => {
  const from = sec(start);
  const dur = Math.max(1, sec(end) - from);
  const r: Rel = (abs) => sec(abs) - from;
  return (
    <Sequence from={from} durationInFrames={dur} name={name ?? "Shot"} premountFor={0}>
      <FadeIn>
        {set || cast ? (
          <AbsoluteFill style={{ backgroundColor: ENV_BG(env), filter: desaturate ? "grayscale(0.85) brightness(0.9)" : undefined }}>
            <AbsoluteFill
              style={{
                filter: `blur(${blur ?? (cast ? 3.5 : 2)}px) saturate(0.82)`,
                transform: "scale(1.012)",
              }}
            >
              <Stage3D cam={cam ?? DEFAULT_CAM} env={env} dur={dur} exposure={exposure}>
                {set}
              </Stage3D>
            </AbsoluteFill>
            {cast ? (
              <AbsoluteFill style={{ filter: GLOW }}>
                <Stage3D cam={cam ?? DEFAULT_CAM} env={env} dur={dur} exposure={exposure} transparent>
                  <RenderMode.Provider value="depth">{set}</RenderMode.Provider>
                  {cast(r)}
                </Stage3D>
              </AbsoluteFill>
            ) : null}
            {fg ? (
              <AbsoluteFill style={{ filter: "blur(9px)" }}>
                <Stage3D cam={cam ?? DEFAULT_CAM} env={env} dur={dur} exposure={(exposure ?? 1) * 0.8} transparent>
                  {fg(r)}
                </Stage3D>
              </AbsoluteFill>
            ) : null}
            {dust ? <Dust seed={start} /> : null}
            <AbsoluteFill style={{ background: "radial-gradient(ellipse at center, rgba(0,0,0,0) 55%, rgba(8,6,14,0.42) 100%)" }} />
          </AbsoluteFill>
        ) : null}
        {dim ? <AbsoluteFill style={{ backgroundColor: `rgba(10,8,6,${dim})` }} /> : null}
        {children ? children(r) : null}
      </FadeIn>
    </Sequence>
  );
};

const GLOW = "drop-shadow(0 0 2px rgba(255,242,214,0.95)) drop-shadow(0 0 9px rgba(255,222,165,0.55))";

/** Floating dust specks drifting through the light. */
const Dust: React.FC<{ seed: number }> = ({ seed }) => {
  const frame = useCurrentFrame();
  return (
    <AbsoluteFill style={{ pointerEvents: "none" }}>
      {[...Array(34)].map((_, i) => {
        const k = seed * 0.37 + i * 3.1;
        const size = 2 + rand(k) * 5;
        const x = (((rand(k + 1) * 2100 + frame * (0.15 + rand(k + 2) * 0.35)) % 2100) + 2100) % 2100 - 90;
        const y = (((rand(k + 3) * 1200 - frame * (0.1 + rand(k + 4) * 0.3)) % 1200) + 1200) % 1200 - 60;
        const o = 0.18 + 0.4 * Math.abs(Math.sin(frame * 0.03 + k));
        return (
          <div
            key={i}
            style={{
              position: "absolute",
              left: x,
              top: y,
              width: size,
              height: size,
              borderRadius: "50%",
              background: "rgba(255,250,235,1)",
              opacity: o,
              filter: `blur(${size > 5 ? 1.5 : 0.6}px)`,
            }}
          />
        );
      })}
    </AbsoluteFill>
  );
};

export const DEFAULT_CAM: Cam = { p: [0, 2.3, 12], l: [0, 1.6, 0], fov: 30 };

const FadeIn: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const frame = useCurrentFrame();
  return (
    <AbsoluteFill style={{ opacity: interpolate(frame, [0, 6], [0, 1], { extrapolateRight: "clamp" }) }}>
      {children}
    </AbsoluteFill>
  );
};

/** The year/day badge that stays in the corner for the whole video. */
export const YearTrack: React.FC<{ marks: { at: number; text: string; sub?: string }[]; hideFrom?: number }> = ({
  marks,
  hideFrom,
}) => {
  const frame = useCurrentFrame();
  if (hideFrom !== undefined && frame >= sec(hideFrom)) return null;
  let current = marks[0];
  for (const m of marks) if (frame >= sec(m.at)) current = m;
  return <CornerBadge text={current.text} sub={current.sub} changedAt={sec(current.at)} />;
};
