"use client";

import { useEffect, useMemo, useState } from "react";

const STATES = ["idea", "draft", "review", "approved", "ready_to_produce", "produced", "posted", "archived"];

export function StudioApp() {
  const [state, setState] = useState(null);
  const [filters, setFilters] = useState({ bucket: "all", status: "all", role: "all" });
  const [tone, setTone] = useState("calm");
  const [length, setLength] = useState(18);
  const [voiceover, setVoiceover] = useState(false);
  const [overlayIntensity, setOverlayIntensity] = useState("medium");
  const [ctaStrength, setCtaStrength] = useState("soft");
  const [roleMode, setRoleMode] = useState("donor-focused");
  const [busy, setBusy] = useState(false);
  const [trendInput, setTrendInput] = useState("");

  const refresh = async () => {
    const res = await fetch("/api/state", { cache: "no-store" });
    const json = await res.json();
    setState(json);
  };

  useEffect(() => {
    refresh();
  }, []);

  const filtered = useMemo(() => {
    if (!state) return [];
    return state.projects.filter((p) =>
      (filters.bucket === "all" || p.contentBucket === filters.bucket) &&
      (filters.status === "all" || p.status === filters.status) &&
      (filters.role === "all" || p.role === filters.role)
    );
  }, [state, filters]);

  const triggerGenerate = async () => {
    setBusy(true);
    await fetch("/api/generate", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ tone, length, voiceover, overlayIntensity, ctaStrength, roleMode })
    });
    await refresh();
    setBusy(false);
  };

  const doReviewAction = async (id, action) => {
    await fetch("/api/review", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id, action })
    });
    await refresh();
  };

  const importTrends = async (format) => {
    await fetch("/api/trends/import", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ format, payload: trendInput })
    });
    setTrendInput("");
    await refresh();
  };

  if (!state) return <main><section className="panel">Loading…</section></main>;

  return (
    <main>
      <section className="panel hero">
        <div>
          <p className="muted">Still Haven · Central Texas · @stillhaven.silos</p>
          <h1>Premium TikTok Draft Video Studio</h1>
          <p className="muted">Review-only local workflow. No auto-post. No fake platform integrations.</p>
        </div>
        <a href="https://gofund.me/683028d48" target="_blank" rel="noreferrer">Support Phase 1</a>
      </section>

      <section className="panel">
        <h2>Dashboard</h2>
        <div className="grid cols-4">
          <div className="result"><strong>Project</strong><br />{state.projectName}</div>
          <div className="result"><strong>Media library</strong><br />{state.mediaCounts.total} assets</div>
          <div className="result"><strong>Draft videos generated</strong><br />{state.stats.draftsGenerated}</div>
          <div className="result"><strong>Awaiting review</strong><br />{state.stats.awaitingReview}</div>
          <div className="result"><strong>Approved</strong><br />{state.stats.approved}</div>
          <div className="result"><strong>Trend ideas imported</strong><br />{state.stats.trendsImported}</div>
          <div className="result"><strong>Hook bank</strong><br />{state.stats.hookBank}</div>
          <div className="result"><strong>Caption bank</strong><br />{state.stats.captionBank}</div>
        </div>
      </section>

      <section className="panel">
        <h2>Video Generator</h2>
        <div className="grid cols-4">
          <label>Tone<select value={tone} onChange={(e) => setTone(e.target.value)}><option>calm</option><option>mission-first</option><option>donor-trust</option><option>stronger-viral</option></select></label>
          <label>Length (10-30s)<input type="number" min={10} max={30} value={length} onChange={(e) => setLength(Number(e.target.value))} /></label>
          <label>Overlay intensity<select value={overlayIntensity} onChange={(e) => setOverlayIntensity(e.target.value)}><option>minimal</option><option>medium</option><option>strong</option></select></label>
          <label>CTA strength<select value={ctaStrength} onChange={(e) => setCtaStrength(e.target.value)}><option>soft</option><option>moderate</option><option>strong</option></select></label>
          <label>Role mode<select value={roleMode} onChange={(e) => setRoleMode(e.target.value)}><option>donor-focused</option><option>guest-focused</option><option>brand-building</option></select></label>
          <label>Voiceover<input type="checkbox" checked={voiceover} onChange={(e) => setVoiceover(e.target.checked)} /></label>
        </div>
        <button disabled={busy} onClick={triggerGenerate}>{busy ? "Generating..." : "Generate Draft Video"}</button>
      </section>

      <section className="panel">
        <h2>Content Library + Review Queue</h2>
        <div className="grid cols-4">
          <label>Bucket<select value={filters.bucket} onChange={(e) => setFilters((f) => ({ ...f, bucket: e.target.value }))}><option value="all">all</option>{state.buckets.map((b) => <option key={b}>{b}</option>)}</select></label>
          <label>Status<select value={filters.status} onChange={(e) => setFilters((f) => ({ ...f, status: e.target.value }))}><option value="all">all</option>{STATES.map((s) => <option key={s} value={s}>{s}</option>)}</select></label>
          <label>Role<select value={filters.role} onChange={(e) => setFilters((f) => ({ ...f, role: e.target.value }))}><option value="all">all</option><option>donor-focused</option><option>guest-focused</option><option>brand-building</option></select></label>
        </div>
        <table>
          <thead>
            <tr><th>Title</th><th>Status</th><th>Approval</th><th>Role</th><th>Assets</th><th>Video</th><th>Actions</th></tr>
          </thead>
          <tbody>
            {filtered.map((p) => (
              <tr key={p.id} className={p.approved ? "status-approved" : "status-unapproved"}>
                <td><strong>{p.title}</strong><br /><span className="muted">{p.hook}</span></td>
                <td>{p.status}</td>
                <td>{p.approved ? "approved" : "unapproved"}</td>
                <td>{p.role}</td>
                <td>{p.assetsUsed.images.length} images · {p.assetsUsed.videos.length} clips · {p.assetsUsed.usedFallback ? "fallback used" : "real-first"}</td>
                <td>{p.draftVideoPath ? <a href={p.draftVideoPath.replace(/\\/g, "/")} target="_blank">open</a> : "not rendered"}</td>
                <td>
                  <button className="ghost" onClick={() => doReviewAction(p.id, "approve")}>Approve</button>
                  <button className="ghost" onClick={() => doReviewAction(p.id, "reject")}>Reject</button>
                  <button className="ghost" onClick={() => doReviewAction(p.id, "duplicate")}>Duplicate</button>
                  <button className="ghost" onClick={() => doReviewAction(p.id, "mark_produced")}>Produced</button>
                  <button className="ghost" onClick={() => doReviewAction(p.id, "export_final")}>Export Final</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </section>

      <section className="panel">
        <h2>Trend Lab (manual-only)</h2>
        <p className="muted">Paste CSV or JSON. No live scraping is connected.</p>
        <textarea value={trendInput} onChange={(e) => setTrendInput(e.target.value)} rows={8} placeholder="Paste CSV or JSON trend records..." />
        <div className="stack">
          <div>
            <button onClick={() => importTrends("csv")}>Import CSV</button>
            <button className="ghost" onClick={() => importTrends("json")}>Import JSON</button>
          </div>
          <div className="result">
            <strong>Sample CSV format</strong><br />trend_phrase,hook_style,emotional_angle,pacing_type,why_it_works,example_opening_line,tags,still_haven_fit_score
          </div>
        </div>
      </section>
    </main>
  );
}
