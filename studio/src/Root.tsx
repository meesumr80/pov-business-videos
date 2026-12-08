import React from "react";
import { Composition, Folder } from "remotion";
import { EP01_SECONDS, Ep01Laundromat } from "./episodes/Ep01Laundromat";
import { EP02_SECONDS, Ep02FoodTruck } from "./episodes/Ep02FoodTruck";
import { FPS } from "./lib/theme";

export const RemotionRoot: React.FC = () => {
  return (
    <Folder name="Episodes">
      <Composition
        id="EP01-Laundromat"
        component={Ep01Laundromat}
        durationInFrames={Math.ceil(EP01_SECONDS * FPS)}
        fps={FPS}
        width={1920}
        height={1080}
      />
      <Composition
        id="EP02-FoodTruck"
        component={Ep02FoodTruck}
        durationInFrames={Math.ceil(EP02_SECONDS * FPS)}
        fps={FPS}
        width={1920}
        height={1080}
      />
    </Folder>
  );
};
