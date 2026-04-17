import fs from "node:fs";
import path from "node:path";
import { bundle } from "@remotion/bundler";
import { renderMedia, selectComposition } from "@remotion/renderer";
import { paths } from "./config";

export async function renderDraftVideo({ draft, outputBaseName }) {
  const outPath = path.join(paths.exports.drafts, `${outputBaseName}.mp4`);

  const entry = path.join(process.cwd(), "remotion", "index.js");
  const bundled = await bundle({ entryPoint: entry });
  const composition = await selectComposition({ serveUrl: bundled, id: "StillHavenDraft", inputProps: { draft } });

  await renderMedia({
    composition,
    serveUrl: bundled,
    codec: "h264",
    outputLocation: outPath,
    inputProps: { draft },
    chromiumOptions: { gl: "angle" }
  });

  return outPath;
}

export function writeSidecars({ draft, outputBaseName }) {
  const metaPath = path.join(paths.exports.drafts, `${outputBaseName}.json`);
  const captionPath = path.join(paths.exports.drafts, `${outputBaseName}_caption.txt`);
  const scriptPath = path.join(paths.exports.drafts, `${outputBaseName}_script.txt`);
  fs.writeFileSync(metaPath, JSON.stringify(draft, null, 2));
  fs.writeFileSync(captionPath, draft.caption);
  fs.writeFileSync(scriptPath, draft.script.lines.join("\n"));
}
