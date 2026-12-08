import React from "react";
import { Composition, Folder } from "remotion";
import { EP02_STORY_SECONDS, Ep02Story } from "./episodes/Ep02Story";
import { FPS } from "./lib/theme";

export const RemotionRoot: React.FC = () => {
  return (
    <Folder name="Episodes">
      <Composition
        id="EP02-FoodTruck"
        component={Ep02Story}
        durationInFrames={Math.ceil(EP02_STORY_SECONDS * FPS)}
        fps={FPS}
        width={1920}
        height={1080}
      />
    </Folder>
  );
};
