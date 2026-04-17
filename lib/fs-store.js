import fs from "node:fs";
import path from "node:path";
import { ensureDirectories, paths } from "./config";

const PROJECT_FILE = path.join(paths.data.projects, "projects.json");
const TREND_FILE = path.join(paths.data.trends, "trend-lab.json");

const defaultTrend = [];

const initialProjects = [
  { id: "seed-1", title: "Vision for the Land", contentBucket: "what this place will become", role: "brand-building", approved: false, status: "idea", hook: "This land is becoming something deeply needed.", caption: "A grounded first look at what Still Haven is becoming.", cta: "Follow the build", script: { title: "Vision for the Land", lines: ["Still Haven begins with the land and a clear mission.", "Phase 1 is focused and practical."] }, overlays: { headline: "Building something peaceful in Central Texas", supportLine: "Mission-first. Grounded. Real.", endLine: "Follow the build" }, assetsUsed: { images: [], videos: [], usedFallback: true }, settings: { tone: "calm", length: 16 }, draftVideoPath: "", finalVideoPath: "", createdAt: new Date().toISOString() },
  { id: "seed-2", title: "Why Still Haven Exists", contentBucket: "founder story", role: "brand-building", approved: false, status: "idea", hook: "We are building something quiet on purpose.", caption: "Why this mission exists and who it is for.", cta: "Follow the journey", script: { title: "Why Still Haven Exists", lines: ["This project exists to create restorative space.", "The build stays honest and specific."] }, overlays: { headline: "Why this exists", supportLine: "Restoration without hype", endLine: "Follow the journey" }, assetsUsed: { images: [], videos: [], usedFallback: true }, settings: { tone: "mission-first", length: 18 }, draftVideoPath: "", finalVideoPath: "", createdAt: new Date().toISOString() },
  { id: "seed-3", title: "The Silos Themselves", contentBucket: "milestone updates", role: "guest-focused", approved: false, status: "idea", hook: "The silos are only the beginning.", caption: "Structure, transformation, and long-view design.", cta: "Follow for build updates", script: { title: "The Silos", lines: ["These structures are becoming purposeful spaces.", "Phase 1 activates the first experience."] }, overlays: { headline: "The silos", supportLine: "Structure with intention", endLine: "Follow for updates" }, assetsUsed: { images: [], videos: [], usedFallback: true }, settings: { tone: "stronger-viral", length: 20 }, draftVideoPath: "", finalVideoPath: "", createdAt: new Date().toISOString() },
  { id: "seed-4", title: "What Restoration Means", contentBucket: "peaceful cinematic content", role: "guest-focused", approved: false, status: "idea", hook: "Not every healing space has to feel clinical.", caption: "Stillness, nature, and calm architecture in motion.", cta: "Follow the build", script: { title: "Restoration", lines: ["Restoration can be quiet and grounded.", "Still Haven is built around that principle."] }, overlays: { headline: "A place designed for stillness", supportLine: "Restoring quiet with intention", endLine: "Follow the build" }, assetsUsed: { images: [], videos: [], usedFallback: true }, settings: { tone: "calm", length: 17 }, draftVideoPath: "", finalVideoPath: "", createdAt: new Date().toISOString() },
  { id: "seed-5", title: "Invitation to Support", contentBucket: "donor support ask", role: "donor-focused", approved: false, status: "draft", hook: "This started with a simple idea and a lot of faith.", caption: "Support the first activation if this mission resonates.", cta: "Link in bio to help bring this to life", script: { title: "Support Invite", lines: ["Still Haven is in development.", "If this resonates, support Phase 1 through our link."] }, overlays: { headline: "Support the vision", supportLine: "Built with credibility and care", endLine: "Link in bio to help" }, assetsUsed: { images: [], videos: [], usedFallback: true }, settings: { tone: "donor-trust", length: 15 }, draftVideoPath: "", finalVideoPath: "", createdAt: new Date().toISOString() }
];

ensureDirectories();
if (!fs.existsSync(PROJECT_FILE)) fs.writeFileSync(PROJECT_FILE, JSON.stringify(initialProjects, null, 2));
if (!fs.existsSync(TREND_FILE)) fs.writeFileSync(TREND_FILE, JSON.stringify(defaultTrend, null, 2));

export const readProjects = () => JSON.parse(fs.readFileSync(PROJECT_FILE, "utf-8"));
export const writeProjects = (data) => fs.writeFileSync(PROJECT_FILE, JSON.stringify(data, null, 2));
export const readTrends = () => JSON.parse(fs.readFileSync(TREND_FILE, "utf-8"));
export const writeTrends = (data) => fs.writeFileSync(TREND_FILE, JSON.stringify(data, null, 2));

export function scanMediaCounts() {
  const countFiles = (dir, exts) => fs.readdirSync(dir).filter((f) => exts.some((e) => f.toLowerCase().endsWith(e))).length;
  return {
    photos: countFiles(paths.assets.photos, [".jpg", ".jpeg", ".png", ".webp"]),
    video: countFiles(paths.assets.video, [".mp4", ".mov", ".m4v"]),
    logo: countFiles(paths.assets.logo, [".png", ".svg"]),
    music: countFiles(paths.assets.music, [".mp3", ".wav", ".m4a"]),
    voice: countFiles(paths.assets.voice, [".wav", ".mp3"]) 
  };
}

export function nextDraftName() {
  const files = fs.readdirSync(paths.exports.drafts).filter((f) => /^stillhaven_draft_\d{3}\.mp4$/.test(f)).sort();
  const next = files.length + 1;
  return `stillhaven_draft_${String(next).padStart(3, "0")}`;
}

export function listMediaFiles() {
  const pick = (dir, exts) => fs.readdirSync(dir).filter((f) => exts.some((e) => f.toLowerCase().endsWith(e))).map((f) => path.join(dir, f));
  return {
    photos: pick(paths.assets.photos, [".jpg", ".jpeg", ".png", ".webp"]),
    videos: pick(paths.assets.video, [".mp4", ".mov", ".m4v"]),
    music: pick(paths.assets.music, [".mp3", ".wav", ".m4a"]),
    voice: pick(paths.assets.voice, [".wav", ".mp3"])
  };
}
