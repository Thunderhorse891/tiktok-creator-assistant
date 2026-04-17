import path from "node:path";
import { NextResponse } from "next/server";
import { generateDraftPack } from "../../../lib/generator";
import { nextDraftName, listMediaFiles, readProjects, readTrends, writeProjects } from "../../../lib/fs-store";
import { scoreDraft } from "../../../lib/scoring";
import { renderDraftVideo, writeSidecars } from "../../../lib/video-render";

function pickAssets(mediaFiles) {
  const images = mediaFiles.photos.slice(0, 6);
  const videos = mediaFiles.videos.slice(0, 3);
  const usedFallback = images.length === 0 && videos.length === 0;
  return { images, videos, usedFallback };
}

export async function POST(req) {
  const settings = await req.json();
  const mediaFiles = listMediaFiles();
  const assetsUsed = pickAssets(mediaFiles);
  const pack = generateDraftPack(settings);
  const trends = readTrends();
  const trend = trends[0] || { still_haven_fit_score: 80, trend_phrase: "manual_base" };
  const scores = scoreDraft({ hook: pack.hook, role: settings.roleMode, trend });

  const id = `draft-${Date.now()}`;
  const baseName = nextDraftName();
  const draft = {
    id,
    title: pack.title,
    contentBucket: "build progress",
    role: settings.roleMode,
    approved: false,
    status: "draft",
    hook: pack.hook,
    caption: pack.caption,
    cta: pack.cta,
    script: pack.script,
    overlays: pack.overlays,
    scores,
    performanceNote: "Score indicates relative short-form potential, not guaranteed virality.",
    assetsUsed,
    settings,
    draftVideoPath: "",
    finalVideoPath: "",
    createdAt: new Date().toISOString()
  };

  try {
    const videoPath = await renderDraftVideo({ draft, outputBaseName: baseName });
    draft.draftVideoPath = videoPath;
  } catch (err) {
    draft.renderError = String(err?.message || err);
  }

  writeSidecars({ draft, outputBaseName: baseName });

  const projects = readProjects();
  projects.unshift(draft);
  writeProjects(projects);

  return NextResponse.json({ ok: true, id, baseName, savedTo: path.dirname(draft.draftVideoPath || "") });
}
