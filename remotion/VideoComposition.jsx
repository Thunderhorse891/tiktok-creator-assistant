import React from "react";
import { AbsoluteFill, Img, interpolate, Sequence, useCurrentFrame, useVideoConfig } from "remotion";

export const VideoComposition = ({ draft }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const fade = interpolate(frame, [0, fps], [0, 1], { extrapolateRight: "clamp" });
  const media = draft.assetsUsed.images[0] || "/fallback.svg";

  return (
    <AbsoluteFill style={{ backgroundColor: "#111" }}>
      <Img src={media} style={{ width: "100%", height: "100%", objectFit: "cover", opacity: fade }} />
      <AbsoluteFill style={{ justifyContent: "flex-end", padding: 80, color: "white", fontFamily: "Inter, sans-serif" }}>
        <Sequence from={0} durationInFrames={fps * 3}>
          <h1 style={{ fontSize: 62, margin: 0, maxWidth: 900 }}>{draft.overlays.headline}</h1>
        </Sequence>
        <Sequence from={fps * 3} durationInFrames={fps * 3}>
          <p style={{ fontSize: 42, margin: "0 0 18px 0", maxWidth: 850 }}>{draft.overlays.supportLine}</p>
        </Sequence>
        <Sequence from={fps * 6} durationInFrames={fps * 3}>
          <p style={{ fontSize: 40, margin: 0 }}>{draft.overlays.endLine}</p>
        </Sequence>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
