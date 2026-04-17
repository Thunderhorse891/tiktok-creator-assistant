import fs from "node:fs";
import path from "node:path";
import { NextResponse } from "next/server";
import { paths } from "../../../lib/config";
import { readProjects, writeProjects } from "../../../lib/fs-store";

function canMove(item, next) {
  const order = ["idea", "draft", "review", "approved", "ready_to_produce", "produced", "posted", "archived"];
  const current = order.indexOf(item.status);
  const target = order.indexOf(next);
  if (target < current) return true;
  if (next === "ready_to_produce" && !item.approved) return false;
  if (next === "produced" && item.status !== "ready_to_produce") return false;
  if (next === "posted" && item.status !== "produced") return false;
  return target - current <= 1;
}

export async function POST(req) {
  const { id, action } = await req.json();
  const projects = readProjects();
  const item = projects.find((p) => p.id === id);
  if (!item) return NextResponse.json({ ok: false, error: "not found" }, { status: 404 });

  if (action === "approve") {
    item.approved = true;
    if (item.status === "review" || item.status === "draft") item.status = "approved";
  }

  if (action === "reject") {
    item.approved = false;
    item.status = "review";
  }

  if (action === "duplicate") {
    const clone = { ...item, id: `draft-${Date.now()}`, status: "draft", approved: false, createdAt: new Date().toISOString() };
    projects.unshift(clone);
  }

  if (action === "mark_produced") {
    if (!canMove(item, "ready_to_produce")) {
      return NextResponse.json({ ok: false, error: "approval required before ready_to_produce" }, { status: 400 });
    }
    item.status = "ready_to_produce";
  }

  if (action === "export_final") {
    if (!item.approved) return NextResponse.json({ ok: false, error: "approval required" }, { status: 400 });
    if (!item.draftVideoPath || !fs.existsSync(item.draftVideoPath)) return NextResponse.json({ ok: false, error: "draft video missing" }, { status: 400 });

    const finalName = path.basename(item.draftVideoPath).replace("draft", "final");
    const finalPath = path.join(paths.exports.finals, finalName);
    fs.copyFileSync(item.draftVideoPath, finalPath);
    item.finalVideoPath = finalPath;
    item.status = "produced";
  }

  writeProjects(projects);
  return NextResponse.json({ ok: true });
}
