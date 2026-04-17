import { NextResponse } from "next/server";
import { listMediaFiles, readProjects, readTrends, scanMediaCounts } from "../../../lib/fs-store";
import { ensureDirectories } from "../../../lib/config";

export async function GET() {
  ensureDirectories();
  const projects = readProjects();
  const trends = readTrends();
  const counts = scanMediaCounts();
  const mediaCounts = { ...counts, total: Object.values(counts).reduce((a, b) => a + b, 0) };

  return NextResponse.json({
    projectName: "Still Haven TikTok Draft Studio",
    mediaCounts,
    mediaFiles: listMediaFiles(),
    stats: {
      draftsGenerated: projects.length,
      awaitingReview: projects.filter((p) => ["draft", "review"].includes(p.status)).length,
      approved: projects.filter((p) => p.approved).length,
      trendsImported: trends.length,
      hookBank: 20,
      captionBank: 15
    },
    buckets: [...new Set(projects.map((p) => p.contentBucket))],
    projects
  });
}
