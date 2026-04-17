import React from "react";
import { Composition } from "remotion";
import { VideoComposition } from "./VideoComposition";

export const RemotionRoot = ({ draft }) => {
  const durationInFrames = Math.max(300, Number(draft.settings.length || 15) * 30);

  return (
    <Composition
      id="StillHavenDraft"
      component={VideoComposition}
      durationInFrames={durationInFrames}
      fps={30}
      width={1080}
      height={1920}
      defaultProps={{ draft }}
    />
  );
};
