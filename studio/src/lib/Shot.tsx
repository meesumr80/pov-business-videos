import React from "react";
import { AbsoluteFill, interpolate, Sequence, useCurrentFrame } from "remotion";
import { Background, CameraMove } from "../components/Background";
import { CornerBadge } from "../components/Graphics";
import { sec } from "./theme";

/** Converts an absolute time (seconds in the voiceover) to a frame inside the shot. */
export type Rel = (absSeconds: number) => number;

/**
 * One shot of the episode, placed at absolute voiceover times.
 * Children get `r(absSeconds)` so cue times can be copied straight from the subtitles.
 */
export const Shot: React.FC<{
  start: number;
  end: number;
  name?: string;
  episode: string;
  bg?: string;
  move?: CameraMove;
  dim?: number;
  desaturate?: boolean;
  children?: (r: Rel) => React.ReactNode;
}> = ({ start, end, name, episode, bg, move, dim, desaturate, children }) => {
  const from = sec(start);
  const dur = Math.max(1, sec(end) - from);
  return (
    <Sequence from={from} durationInFrames={dur} name={name ?? bg ?? "Shot"}>
      <FadeIn>
        {bg ? (
          <Background src={`${episode}/backgrounds/${bg}.jpg`} move={move} dim={dim} desaturate={desaturate} />
        ) : null}
        {children ? children((abs) => sec(abs) - from) : null}
      </FadeIn>
    </Sequence>
  );
};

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
