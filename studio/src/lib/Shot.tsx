import React from "react";
import { AbsoluteFill, interpolate, Sequence, useCurrentFrame } from "remotion";
import { CornerBadge } from "../components/Graphics";
import { Cam, Env, Stage3D } from "../three/Stage";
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
  dim?: number;
  desaturate?: boolean;
  children?: (r: Rel) => React.ReactNode;
}> = ({ start, end, name, set, cam, env, exposure, cast, dim, desaturate, children }) => {
  const from = sec(start);
  const dur = Math.max(1, sec(end) - from);
  const r: Rel = (abs) => sec(abs) - from;
  return (
    <Sequence from={from} durationInFrames={dur} name={name ?? "Shot"} premountFor={0}>
      <FadeIn>
        {set || cast ? (
          <AbsoluteFill style={{ filter: desaturate ? "grayscale(0.85) brightness(0.9)" : undefined }}>
            <Stage3D cam={cam ?? DEFAULT_CAM} env={env} dur={dur} exposure={exposure}>
              {set}
              {cast ? cast(r) : null}
            </Stage3D>
          </AbsoluteFill>
        ) : null}
        {dim ? <AbsoluteFill style={{ backgroundColor: `rgba(10,8,6,${dim})` }} /> : null}
        {children ? children(r) : null}
      </FadeIn>
    </Sequence>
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
