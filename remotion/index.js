import { registerRoot } from "remotion";
import React from "react";
import { RemotionRoot } from "./Root";

registerRoot(() => {
  const draft = globalThis.remotionInputProps?.draft || {
    settings: { length: 15 },
    assetsUsed: { images: [], usedFallback: true },
    overlays: { headline: "Still Haven", supportLine: "Phase 1", endLine: "Follow the build" }
  };
  return React.createElement(RemotionRoot, { draft });
});
