import fs from "node:fs";
import path from "node:path";

export const WINDOWS_TARGET = "C:\\Users\\Erin0\\OneDrive\\Desktop\\💼 Business & LLC\\Still Haven LLC\\StillHaven_Fresh\\TIKTOK VIDEOS";

const baseDir = process.env.STILLHAVEN_BASE_DIR ? path.resolve(process.env.STILLHAVEN_BASE_DIR) : process.cwd();
const draftOutputDir = process.env.DRAFT_OUTPUT_DIR || path.join(baseDir, "exports", "drafts");
const finalOutputDir = path.join(baseDir, "exports", "final");

export const paths = {
  baseDir,
  assets: {
    photos: path.join(baseDir, "assets", "photos"),
    video: path.join(baseDir, "assets", "video"),
    logo: path.join(baseDir, "assets", "logo"),
    music: path.join(baseDir, "assets", "music"),
    voice: path.join(baseDir, "assets", "voice")
  },
  exports: {
    drafts: draftOutputDir,
    finals: finalOutputDir,
    windowsTarget: WINDOWS_TARGET
  },
  data: {
    trends: path.join(baseDir, "data", "trends"),
    projects: path.join(baseDir, "data", "projects")
  }
};

export function ensureDirectories() {
  const mustExist = [
    ...Object.values(paths.assets),
    paths.exports.drafts,
    paths.exports.finals,
    paths.data.trends,
    paths.data.projects
  ];
  for (const p of mustExist) {
    fs.mkdirSync(p, { recursive: true });
  }
}
