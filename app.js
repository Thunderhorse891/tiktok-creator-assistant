const STORAGE_KEY = "stillhaven_tiktok_assistant_v2";

const statuses = ["idea", "drafted", "ready", "scheduled", "posted", "archived"];
const contentBuckets = [
  "founder story",
  "build progress",
  "property visuals",
  "why Still Haven matters",
  "donor support ask",
  "veteran-owned business journey",
  "Central Texas storytelling",
  "peaceful cinematic content",
  "what this place will become",
  "milestone updates",
  "trust / credibility posts"
];
const audiences = ["donor", "guest", "local", "brand"]; 
const moods = ["restorative", "credible", "quiet luxury", "grounded", "hopeful", "reflective"];
const objectives = [
  "Build donor trust",
  "Invite local support",
  "Educate future guests",
  "Document milestone progress",
  "Explain Phase 1 funding scope",
  "Strengthen brand credibility"
];
const assetTypes = ["talking-to-camera", "b-roll montage", "drone", "walkthrough", "photo montage", "interview cut"];
const lengths = ["15 sec", "30 sec", "45 sec", "60 sec"];

const donorCTAs = [
  "If this mission resonates, support the first silo activation through the link in our bio.",
  "Phase 1 is specific and measurable—your support helps move this milestone forward.",
  "If you value rural healing spaces, consider backing this first build step.",
  "Support is optional and appreciated—every contribution helps us complete Phase 1 well.",
  "We are building carefully and transparently; if that matters to you, you can help.",
  "If this project aligns with your values, the direct support link is available in bio.",
  "Help us finish the first guest-ready silo with practical, grounded support.",
  "Backing Phase 1 helps us turn planning into a real restorative stay experience.",
  "Your support helps fund tangible items, not hype—details are shared in each update.",
  "If you believe in veteran-owned rural hospitality, consider supporting this milestone.",
  "We are grateful for every supporter helping us complete the first activation phase.",
  "If this kind of place should exist, your support can help bring it into service.",
  "Support is never pressured—only invited for those who want to be part of Phase 1.",
  "Contributions help us keep quality high while building at an honest pace.",
  "If you can share or support today, it meaningfully helps this first phase move forward."
];

const cinematicCaptions = [
  "Quiet land. Honest work. One measured phase at a time.",
  "Central Texas light has a way of slowing everything down.",
  "Not finished, but moving with intention.",
  "The work is practical. The goal is restorative.",
  "This is what early-stage progress looks like when done with care.",
  "A future retreat begins with disciplined small decisions.",
  "There is a calm that only open land can hold.",
  "Still Haven is in development, and every step is visible.",
  "No urgency theater—just clear milestones and steady progress.",
  "Phase 1 is about one silo done right.",
  "Built in public, grounded in Central Texas.",
  "The vision is long-term. The work today is specific.",
  "Proof over promises.",
  "A quiet place can change how people recover and reconnect.",
  "This week’s progress, exactly as it is."
];

const founderOpenings = [
  "I served, and now I’m building a place for restoration.",
  "Here’s why this project exists before a single guest ever checks in.",
  "I want to show you what progress really looks like this week.",
  "This is not a polished launch story—it’s a build story.",
  "What we are doing first is simple: one silo activated the right way.",
  "Still Haven started with one clear question: where can people breathe again?",
  "Today I’m sharing one practical update and one reason it matters.",
  "This land is teaching us to build with patience.",
  "I don’t want to overstate where we are, so here’s the exact status.",
  "Veteran-owned means discipline in the build, not just in the message.",
  "If you’ve followed from early on, this step is for you.",
  "Here is what we secured, and what is still in front of us.",
  "This phase matters because it creates our first real guest experience.",
  "We are choosing quality and honesty over speed.",
  "Let me walk you through where the first silo stands today."
];

const seededHooks = [
  "Before anyone books here, this is what Phase 1 has to accomplish.",
  "One silo. One clear milestone. Here’s the real update.",
  "If you’ve wondered what your support actually builds, this is it.",
  "This is the most important decision we made this week on-site.",
  "Still Haven isn’t finished—and that’s exactly why this update matters.",
  "A veteran-owned retreat starts with discipline, not decoration.",
  "Central Texas gave us this light, now we’re earning the rest.",
  "What makes this place restorative starts before the doors open.",
  "Here’s what’s already secured, and what comes next for Phase 1.",
  "No hype, no rush—just one concrete milestone.",
  "This clip is the difference between vision and execution.",
  "Why does one finished silo matter so much?",
  "This is the quiet side of progress most people never see.",
  "We track every step publicly; this is this week’s checkpoint.",
  "If you care about rural healing spaces, watch this.",
  "A short update on what has changed since last week.",
  "This question came up often: what exactly are you funding?",
  "A local partnership made this phase possible—here’s how.",
  "The long-term vision is bigger, but today’s ask is specific.",
  "Let me show you the part we refused to cut corners on."
];

const trendLab = [
  ["Show the raw process", "truth-first cold open", "credibility", "measured", "talking-to-camera", 90, "progress update, educational"],
  ["Before/after anchor", "contrast reveal", "satisfaction", "quick start", "walkthrough", 85, "before/after, milestone updates"],
  ["One-minute founder memo", "direct address", "trust", "steady", "talking-to-camera", 92, "founder story, donor support"],
  ["Ambient land + sparse text", "cinematic overlay", "calm", "slow", "b-roll montage", 88, "calm cinematic, location-based"],
  ["FAQ from comments", "question-led", "clarity", "medium", "talking-to-camera", 84, "educational, donor support"],
  ["What changed this week", "checkpoint opener", "momentum", "medium", "walkthrough", 87, "progress update"],
  ["What we will not overpromise", "expectation reset", "integrity", "steady", "talking-to-camera", 93, "trust / credibility posts"],
  ["Local partner spotlight", "human story", "community", "medium", "interview cut", 82, "location-based, local storytelling"],
  ["Quiet luxury simplicity", "minimalist reveal", "aspiration", "slow", "b-roll montage", 80, "quiet luxury, peaceful cinematic"],
  ["Where funds go", "line-item clarity", "confidence", "steady", "talking-to-camera", 94, "donor support, educational"],
  ["Three-frame progression", "micro narrative", "completion", "quick", "photo montage", 79, "before/after, milestone updates"],
  ["Founder lesson learned", "reflection opener", "humility", "steady", "talking-to-camera", 90, "founder story"],
  ["Soundscape-first reel", "audio-led", "calm", "slow", "b-roll montage", 78, "calm cinematic"],
  ["On-site practical demo", "show don’t tell", "confidence", "medium", "walkthrough", 86, "build progress"],
  ["What this place is for", "mission-led", "meaning", "steady", "talking-to-camera", 91, "why Still Haven matters"],
  ["Map to milestone", "timeline opener", "clarity", "quick", "photo montage", 88, "milestone updates, educational"],
  ["Local weather mood clip", "scene setting", "groundedness", "slow", "b-roll montage", 76, "Central Texas storytelling"],
  ["Credibility receipt", "evidence-led", "trust", "medium", "walkthrough", 89, "trust / credibility posts"],
  ["Common misconception", "myth vs reality", "clarity", "medium", "talking-to-camera", 83, "educational"],
  ["One reason to care", "single-point hook", "emotional relevance", "quick", "talking-to-camera", 81, "emotionally strong, donor support"]
].map((t, i) => ({
  id: `trend-${i + 1}`,
  trendPhrase: t[0], hookStyle: t[1], emotionalAngle: t[2], pacingType: t[3],
  formatType: t[4], whyItWorks: `${t[0]} performs because it quickly communicates relevance without overstatement.`,
  exampleOpeningLine: seededHooks[i % seededHooks.length], fitScore: t[5], tags: t[6]
}));

const defaultPhotoAnchor = "Reference the creator's provided smiling golden-hour portrait as recurring visual continuity in each video.";

const today = new Date();
function isoDay(offset) {
  const d = new Date(today);
  d.setDate(d.getDate() + offset);
  return d.toISOString().slice(0, 10);
}

function generateSeedIdeas() {
  const templates = [
    ["Phase 1 cost clarity", "donor support ask", "donor", "Explain Phase 1 funding scope", "talking-to-camera"],
    ["Weekly build walkthrough", "build progress", "brand", "Document milestone progress", "walkthrough"],
    ["Sunrise over the silos", "property visuals", "guest", "Educate future guests", "b-roll montage"],
    ["Why this project exists", "why Still Haven matters", "brand", "Strengthen brand credibility", "talking-to-camera"],
    ["Veteran discipline in design", "veteran-owned business journey", "brand", "Strengthen brand credibility", "interview cut"],
    ["Local craftsmanship highlight", "Central Texas storytelling", "local", "Invite local support", "interview cut"],
    ["Quiet night atmosphere", "peaceful cinematic content", "guest", "Educate future guests", "drone"],
    ["Future retreat intent", "what this place will become", "guest", "Educate future guests", "photo montage"],
    ["Milestone checkpoint", "milestone updates", "donor", "Build donor trust", "talking-to-camera"],
    ["Receipts and realities", "trust / credibility posts", "donor", "Build donor trust", "walkthrough"],
    ["Founder weekly memo", "founder story", "brand", "Strengthen brand credibility", "talking-to-camera"]
  ];

  const ideas = [];
  for (let i = 0; i < 33; i += 1) {
    const base = templates[i % templates.length];
    const status = statuses[i % statuses.length];
    const planned = status === "archived" ? "" : isoDay((i % 24) - 5);
    const posted = status === "posted" ? isoDay(-(i % 28) - 1) : "";
    const hook = seededHooks[i % seededHooks.length];
    const cta = donorCTAs[i % donorCTAs.length];
    const mood = moods[i % moods.length];
    const trend = trendLab[i % trendLab.length];
    ideas.push({
      id: `idea-${i + 1}`,
      title: `${base[0]} #${i + 1}`,
      contentBucket: base[1],
      audienceType: base[2],
      objective: base[3],
      hook,
      caption: cinematicCaptions[i % cinematicCaptions.length],
      cta,
      shotList: `1) Establishing property frame. 2) Specific detail tied to ${base[1]}. 3) Close with next Phase 1 step.`,
      voiceoverScript: `${founderOpenings[i % founderOpenings.length]} Today we are focused on ${base[0].toLowerCase()} while staying transparent about where we are in development.`,
      onScreenText: `Still Haven · Phase 1 update · ${base[0]}`,
      visualMood: mood,
      assetTypeNeeded: base[4],
      notes: "Project in development; keep claims factual and timeline-conscious.",
      status,
      dateCreated: isoDay(-40 + i),
      plannedPostDate: planned,
      postedDate: posted,
      phase: "Phase 1",
      milestone: `M${(i % 5) + 1}`,
      trendPatternUsed: trend.trendPhrase,
      confidenceScore: 74 + (i % 20),
      photoAnchor: defaultPhotoAnchor
    });
  }
  return ideas;
}

const seedState = {
  weeklyTarget: 5,
  photoAnchor: defaultPhotoAnchor,
  ideas: generateSeedIdeas()
};

let state = loadState();

function loadState() {
  try {
    const parsed = JSON.parse(localStorage.getItem(STORAGE_KEY));
    if (parsed && Array.isArray(parsed.ideas)) return parsed;
  } catch (err) {
    console.warn("State load failed, using seed.", err);
  }
  return structuredClone(seedState);
}

function saveState() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
}

const $ = (id) => document.getElementById(id);

function uniqueOptions(values) {
  return ["all", ...new Set(values)].filter(Boolean);
}

function fillSelect(id, options) {
  const el = $(id);
  el.innerHTML = "";
  options.forEach((opt) => {
    const o = document.createElement("option");
    o.value = opt;
    o.textContent = opt;
    el.appendChild(o);
  });
}

function initSelectors() {
  fillSelect("filterBucket", uniqueOptions(state.ideas.map((i) => i.contentBucket)));
  fillSelect("filterStatus", ["all", ...statuses]);
  fillSelect("filterAudience", uniqueOptions(state.ideas.map((i) => i.audienceType)));
  fillSelect("filterAsset", uniqueOptions(state.ideas.map((i) => i.assetTypeNeeded)));

  fillSelect("genBucket", contentBuckets);
  fillSelect("genAudience", audiences);
  fillSelect("genMood", moods);
  fillSelect("genObjective", objectives);
  fillSelect("genLength", lengths);
  fillSelect("genAsset", assetTypes);
}

function applyFilters(ideas = state.ideas) {
  const bucket = $("filterBucket").value;
  const status = $("filterStatus").value;
  const audience = $("filterAudience").value;
  const asset = $("filterAsset").value;

  return ideas.filter((i) =>
    (bucket === "all" || i.contentBucket === bucket) &&
    (status === "all" || i.status === status) &&
    (audience === "all" || i.audienceType === audience) &&
    (asset === "all" || i.assetTypeNeeded === asset)
  );
}

function renderKpis() {
  const upcoming = state.ideas.filter((i) => i.plannedPostDate && i.status !== "posted" && i.status !== "archived");
  const posted = state.ideas.filter((i) => i.status === "posted");
  const target = Number($("weeklyTarget").value || state.weeklyTarget);

  const cards = [
    ["Total ideas", state.ideas.length],
    ["Upcoming posts", upcoming.length],
    ["Posted", posted.length],
    ["Target / week", target],
    ["Drafted", state.ideas.filter((i) => i.status === "drafted").length],
    ["Ready", state.ideas.filter((i) => i.status === "ready").length]
  ];

  $("kpiCards").innerHTML = cards.map((c) => `<article class="kpi"><div class="label">${c[0]}</div><div class="value">${c[1]}</div></article>`).join("");
}

function renderDashboardLists() {
  const byPlanned = [...state.ideas]
    .filter((i) => i.plannedPostDate)
    .sort((a, b) => a.plannedPostDate.localeCompare(b.plannedPostDate));

  $("upcomingList").innerHTML = byPlanned.slice(0, 10).map((i) => `<li>${i.plannedPostDate} · ${i.title}</li>`).join("") || "<li>No scheduled posts.</li>";

  const recent = [...state.ideas]
    .filter((i) => i.postedDate)
    .sort((a, b) => b.postedDate.localeCompare(a.postedDate));
  $("recentList").innerHTML = recent.slice(0, 8).map((i) => `<li>${i.postedDate} · ${i.title}</li>`).join("") || "<li>No posted history yet.</li>";

  const drafts = state.ideas.filter((i) => ["idea", "drafted"].includes(i.status));
  $("draftList").innerHTML = drafts.slice(0, 8).map((i) => `<li>${i.title} · ${i.contentBucket}</li>`).join("") || "<li>No drafts waiting.</li>";
}

function calculateWarnings() {
  const warnings = [];
  const scheduledWeek = state.ideas.filter((i) => i.plannedPostDate && i.plannedPostDate <= isoDay(7));
  const supportAsks = scheduledWeek.filter((i) => i.contentBucket === "donor support ask").length;
  if (supportAsks > 2) warnings.push("Too many support asks this week (more than 2).");

  const progressCount = scheduledWeek.filter((i) => i.contentBucket === "build progress").length;
  if (progressCount < 1) warnings.push("Not enough progress content in the next week.");

  const founderMonth = state.ideas.filter((i) => i.contentBucket === "founder story" && i.plannedPostDate && i.plannedPostDate <= isoDay(30)).length;
  if (founderMonth < 2) warnings.push("Founder story underused this month.");

  const localStory = state.ideas.filter((i) => i.contentBucket === "Central Texas storytelling" && i.plannedPostDate && i.plannedPostDate <= isoDay(30)).length;
  if (localStory < 2) warnings.push("Too little Central Texas storytelling this month.");

  const ordered = [...state.ideas].sort((a, b) => (a.plannedPostDate || "9999").localeCompare(b.plannedPostDate || "9999"));
  for (let i = 0; i < ordered.length - 2; i += 1) {
    const run = ordered.slice(i, i + 3);
    if (run.every((r) => r.contentBucket === "donor support ask")) {
      warnings.push("Three donor support asks in a row detected.");
      break;
    }
    if (run.every((r) => r.contentBucket === "founder story")) {
      warnings.push("Three founder-story posts in a row detected.");
      break;
    }
  }
  return warnings;
}

function renderWarnings() {
  const warnings = calculateWarnings();
  $("warningList").innerHTML = warnings.length
    ? warnings.map((w) => `<li>${w}</li>`).join("")
    : "<li>Balance checks are healthy right now.</li>";
}

function renderLibraryTable() {
  const filtered = applyFilters();
  const tbody = $("libraryTable").querySelector("tbody");
  $("libraryCount").textContent = `${filtered.length} items shown`;

  tbody.innerHTML = filtered.map((i) => `
    <tr>
      <td>${i.title}</td>
      <td>${i.contentBucket}</td>
      <td>${i.audienceType}</td>
      <td>${i.objective}</td>
      <td>
        <select data-action="status" data-id="${i.id}">
          ${statuses.map((s) => `<option value="${s}" ${s === i.status ? "selected" : ""}>${s}</option>`).join("")}
        </select>
      </td>
      <td>${i.plannedPostDate || "—"}</td>
      <td>${i.postedDate || "—"}</td>
      <td>
        <button class="small-btn" data-action="view" data-id="${i.id}">View</button>
        <button class="small-btn" data-action="copy" data-id="${i.id}">Copy</button>
      </td>
    </tr>
  `).join("");
}

function ideaDetailHTML(i) {
  return `
    <strong>${i.title}</strong><br>
    <b>Bucket:</b> ${i.contentBucket} · <b>Audience:</b> ${i.audienceType} · <b>Status:</b> ${i.status}<br>
    <b>Objective:</b> ${i.objective}<br>
    <b>Hook:</b> ${i.hook}<br>
    <b>Caption:</b> ${i.caption}<br>
    <b>CTA:</b> ${i.cta}<br>
    <b>Shot list:</b> ${i.shotList}<br>
    <b>Voiceover:</b> ${i.voiceoverScript}<br>
    <b>On-screen text:</b> ${i.onScreenText}<br>
    <b>Mood:</b> ${i.visualMood} · <b>Asset:</b> ${i.assetTypeNeeded}<br>
    <b>Phase/Milestone:</b> ${i.phase} · ${i.milestone}<br>
    <b>Trend pattern:</b> ${i.trendPatternUsed} · <b>Confidence:</b> ${i.confidenceScore}<br>
    <b>Photo anchor:</b> ${i.photoAnchor}<br>
    <b>Notes:</b> ${i.notes}
  `;
}

function renderPlanner() {
  const week = state.ideas
    .filter((i) => i.plannedPostDate && i.plannedPostDate <= isoDay(7))
    .sort((a, b) => a.plannedPostDate.localeCompare(b.plannedPostDate));
  $("weekPlan").innerHTML = week.map((i) => `<li>${i.plannedPostDate} · ${i.title} · ${i.status}</li>`).join("") || "<li>No entries this week.</li>";

  const month = state.ideas
    .filter((i) => i.plannedPostDate && i.plannedPostDate <= isoDay(30))
    .sort((a, b) => a.plannedPostDate.localeCompare(b.plannedPostDate));
  $("monthPlan").innerHTML = month.map((i) => `<li>${i.plannedPostDate} · ${i.contentBucket} · ${i.title}</li>`).join("") || "<li>No entries this month.</li>";

  $("statusBoard").innerHTML = statuses.map((s) => {
    const ideas = state.ideas.filter((i) => i.status === s).slice(0, 8);
    return `<article class="board-col"><h4>${s.toUpperCase()}</h4><ul>${ideas.map((i) => `<li>${i.title}</li>`).join("") || "<li>—</li>"}</ul></article>`;
  }).join("");
}

function scoreHook(bucket, audience, trend) {
  const scroll = Math.min(99, 62 + Math.floor(trend.fitScore / 3));
  const brandFit = trend.fitScore;
  const donorFit = audience === "donor" ? Math.min(99, trend.fitScore + 5) : trend.fitScore - 8;
  const guestFit = audience === "guest" ? Math.min(99, trend.fitScore + 6) : trend.fitScore - 6;
  const localFit = bucket === "Central Texas storytelling" ? Math.min(99, trend.fitScore + 7) : trend.fitScore - 4;
  return { scroll, brandFit, donorFit, guestFit, localFit };
}

function generateIdeaPack() {
  const bucket = $("genBucket").value;
  const audience = $("genAudience").value;
  const mood = $("genMood").value;
  const objective = $("genObjective").value;
  const length = $("genLength").value;
  const assetType = $("genAsset").value;
  const trend = trendLab[Math.floor(Math.random() * trendLab.length)];
  const hook = seededHooks[Math.floor(Math.random() * seededHooks.length)];
  const cta = donorCTAs[Math.floor(Math.random() * donorCTAs.length)];
  const caption = cinematicCaptions[Math.floor(Math.random() * cinematicCaptions.length)];
  const founderOpen = founderOpenings[Math.floor(Math.random() * founderOpenings.length)];
  const scores = scoreHook(bucket, audience, trend);

  const pack = {
    conceptTitle: `${bucket} · ${objective}`,
    hook,
    audience,
    objective,
    shotList: `Frame 1: property context. Frame 2: specific ${bucket} detail. Frame 3: one Phase 1 next-step close.`,
    onScreenText: `Still Haven · ${bucket} · ${length}`,
    caption: `${caption} ${audience === "donor" ? cta : "Follow for grounded weekly updates from the property."}`,
    cta,
    voiceoverScript: `${founderOpen} This ${length} update focuses on ${bucket} for a ${audience}-facing objective: ${objective}. We stay clear that Still Haven is in development and this phase centers on first silo activation.`,
    mood,
    contentBucket: bucket,
    trendPatternUsed: trend.trendPhrase,
    confidenceScore: Math.round((scores.brandFit + scores.scroll) / 2),
    photoAnchor: state.photoAnchor,
    scores
  };

  $("generatedOutput").innerHTML = `
    <article class="result"><strong>Concept title</strong><br>${pack.conceptTitle}</article>
    <article class="result"><strong>Hook</strong><br>${pack.hook}</article>
    <article class="result"><strong>Caption</strong><br>${pack.caption}</article>
    <article class="result"><strong>Voiceover (${length})</strong><br>${pack.voiceoverScript}</article>
    <article class="result"><strong>Shot list / On-screen text</strong><br>${pack.shotList}<br><b>On-screen:</b> ${pack.onScreenText}</article>
    <article class="result"><strong>Output metadata</strong><br>
      <b>Audience:</b> ${pack.audience}<br>
      <b>Objective:</b> ${pack.objective}<br>
      <b>Mood:</b> ${pack.mood}<br>
      <b>Bucket:</b> ${pack.contentBucket}<br>
      <b>Trend pattern used:</b> ${pack.trendPatternUsed}<br>
      <b>Confidence score:</b> ${pack.confidenceScore}<br>
      <b>Photo anchor:</b> ${pack.photoAnchor}
    </article>
    <article class="result"><strong>Hook scoring</strong><br>
      Scroll-stopping: ${scores.scroll} · Brand fit: ${scores.brandFit} · Donor fit: ${scores.donorFit} · Guest fit: ${scores.guestFit} · Local-story fit: ${scores.localFit}
    </article>
    <button id="saveGeneratedBtn" class="btn">Save as New Content Idea</button>
  `;

  const saveBtn = $("saveGeneratedBtn");
  saveBtn.addEventListener("click", () => {
    const newIdea = {
      id: `idea-${Date.now()}`,
      title: pack.conceptTitle,
      contentBucket: pack.contentBucket,
      audienceType: pack.audience,
      objective: pack.objective,
      hook: pack.hook,
      caption: pack.caption,
      cta: pack.cta,
      shotList: pack.shotList,
      voiceoverScript: pack.voiceoverScript,
      onScreenText: pack.onScreenText,
      visualMood: pack.mood,
      assetTypeNeeded: assetType,
      notes: "Generated in app studio.",
      status: "idea",
      dateCreated: isoDay(0),
      plannedPostDate: "",
      postedDate: "",
      phase: "Phase 1",
      milestone: "M-next",
      trendPatternUsed: pack.trendPatternUsed,
      confidenceScore: pack.confidenceScore,
      photoAnchor: state.photoAnchor
    };
    state.ideas.unshift(newIdea);
    saveState();
    initSelectors();
    renderAll();
  }, { once: true });
}

function renderTrendLab() {
  const tbody = $("trendTable").querySelector("tbody");
  tbody.innerHTML = trendLab.map((t) => `
    <tr>
      <td>${t.trendPhrase}</td>
      <td>${t.hookStyle}</td>
      <td>${t.emotionalAngle}</td>
      <td>${t.pacingType}</td>
      <td>${t.formatType}</td>
      <td>${t.fitScore}</td>
      <td>${t.tags}</td>
    </tr>
  `).join("");
}

function downloadFile(filename, text, type) {
  const blob = new Blob([text], { type });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = filename;
  link.click();
  URL.revokeObjectURL(url);
}

function exportFilteredJson() {
  downloadFile("still-haven-content.json", JSON.stringify(applyFilters(), null, 2), "application/json");
}

function exportFilteredCsv() {
  const rows = applyFilters();
  const headers = ["title", "contentBucket", "audienceType", "objective", "status", "plannedPostDate", "postedDate", "trendPatternUsed", "confidenceScore"];
  const csv = [headers.join(","), ...rows.map((r) => headers.map((h) => `"${String(r[h] ?? "").replaceAll('"', '""')}"`).join(","))].join("\n");
  downloadFile("still-haven-content.csv", csv, "text/csv");
}

function handleTableEvents(event) {
  const id = event.target.dataset.id;
  const action = event.target.dataset.action;
  if (!id || !action) return;
  const idea = state.ideas.find((i) => i.id === id);
  if (!idea) return;

  if (action === "view") {
    $("ideaDetail").innerHTML = ideaDetailHTML(idea);
  }
  if (action === "copy") {
    navigator.clipboard.writeText(JSON.stringify(idea, null, 2));
  }
  if (action === "status") {
    idea.status = event.target.value;
    if (idea.status === "posted" && !idea.postedDate) idea.postedDate = isoDay(0);
    saveState();
    renderAll();
  }
}

function bindEvents() {
  ["filterBucket", "filterStatus", "filterAudience", "filterAsset"].forEach((id) => {
    $(id).addEventListener("change", renderLibraryTable);
  });
  $("weeklyTarget").addEventListener("input", () => {
    state.weeklyTarget = Number($("weeklyTarget").value || 5);
    saveState();
    renderKpis();
  });
  $("photoAnchor").addEventListener("input", () => {
    state.photoAnchor = $("photoAnchor").value.trim() || defaultPhotoAnchor;
    saveState();
  });
  $("libraryTable").addEventListener("change", handleTableEvents);
  $("libraryTable").addEventListener("click", handleTableEvents);
  $("generateIdeaBtn").addEventListener("click", generateIdeaPack);
  $("exportJsonBtn").addEventListener("click", exportFilteredJson);
  $("exportCsvBtn").addEventListener("click", exportFilteredCsv);
}

function renderAll() {
  renderKpis();
  renderWarnings();
  renderDashboardLists();
  renderLibraryTable();
  renderPlanner();
  renderTrendLab();
}

function init() {
  $("weeklyTarget").value = state.weeklyTarget || 5;
  $("photoAnchor").value = state.photoAnchor || defaultPhotoAnchor;
  initSelectors();
  bindEvents();
  renderAll();
}

init();
