const STORAGE_KEY = "stillhaven_tiktok_assistant_v3";

const workflowStates = ["idea", "draft", "review", "approved", "ready to produce", "produced", "posted", "archived"];
const contentBuckets = [
  "founder story",
  "build progress",
  "property visuals",
  "donor support ask",
  "veteran-owned business journey",
  "Central Texas storytelling",
  "peaceful cinematic content",
  "milestone updates",
  "trust / credibility posts",
  "what this place will become"
];
const audienceTypes = ["donor", "guest", "local", "mixed"];
const audienceRoles = ["donor-facing", "guest-facing", "brand-building"];
const moods = ["calm", "restorative", "credible", "quiet luxury", "grounded", "reflective"];
const objectives = [
  "Build donor trust",
  "Invite local support",
  "Educate future guests",
  "Document milestone progress",
  "Clarify Phase 1 scope",
  "Reinforce founder credibility"
];
const assetTypes = ["talking-to-camera", "walkthrough", "b-roll montage", "drone", "photo montage", "interview cut"];
const lengths = ["15 sec", "30 sec", "45 sec", "60 sec"];

const donorCTAs = [
  "If this mission resonates, support Phase 1 through the link in our bio.",
  "Phase 1 is specific and measurable—your support helps complete this milestone.",
  "If you value rural healing spaces, consider backing this first activation step.",
  "Support is optional and appreciated—every contribution helps us build with care.",
  "If transparent progress matters to you, you can support this stage directly.",
  "The support link is available for anyone who wants to help fund Phase 1.",
  "Help us finish the first silo experience with quality and credibility.",
  "Backing this phase helps move one practical milestone into reality.",
  "Support helps fund tangible deliverables, not hype.",
  "If veteran-owned projects matter to you, this is one meaningful way to help.",
  "Thank you to everyone helping us build this first phase responsibly.",
  "If this place should exist, your support can help us bring it forward.",
  "No pressure—just an open invitation to support if aligned with your values.",
  "Support lets us protect build quality while progressing steadily.",
  "If you can share or support today, it helps Phase 1 move forward."
];

const peacefulCaptions = [
  "Quiet land. Honest work. One phase at a time.",
  "Central Texas light has a way of slowing everything down.",
  "Still in development, still moving with intention.",
  "The build is practical. The goal is restorative.",
  "This is steady progress without overstatement.",
  "A future retreat starts with disciplined details.",
  "Open land, measured pace, clear milestones.",
  "Still Haven is being built in public, one step at a time.",
  "No urgency theater—just transparent progress.",
  "Phase 1 means one silo activated with care.",
  "Grounded in Central Texas and long-view purpose.",
  "The vision is larger. Today’s work is specific.",
  "Proof over promises.",
  "A quiet place can help people reset.",
  "This week’s progress, exactly as it is."
];

const founderOpenings = [
  "I served, and now I’m building a place for restoration.",
  "Before this is a destination, it has to be a disciplined build.",
  "Here’s where Phase 1 stands right now.",
  "This is a build story, not a launch story.",
  "One silo first, done right.",
  "Still Haven started with one question: where can people breathe again?",
  "I’m sharing one practical update and why it matters.",
  "This land keeps teaching patience and precision.",
  "I want to be clear about exactly where we are.",
  "Veteran-owned should mean discipline in execution.",
  "If you’ve followed from early on, this update is for you.",
  "Here’s what’s secured and what still needs work.",
  "This phase matters because it creates the first real experience.",
  "We are choosing quality and honesty over speed.",
  "Let me walk you through one key milestone today."
];

const seededHooks = [
  "Before anyone stays here, this is what Phase 1 must deliver.",
  "One silo. One milestone. Here’s today’s real update.",
  "If you’ve asked what support funds, this is it.",
  "This was the most important build decision we made this week.",
  "Still Haven is in development—this is why that matters.",
  "Veteran-owned means discipline, not drama.",
  "Central Texas gave us this setting; now we earn the outcome.",
  "What makes this place restorative starts long before launch.",
  "Here is what’s secured and what comes next.",
  "No hype, no rush—just one concrete milestone.",
  "This is where vision turns into practical execution.",
  "Why does one finished silo matter so much?",
  "This is the quiet side of progress people rarely see.",
  "We track each step publicly—here’s this week’s checkpoint.",
  "If you care about healing spaces, watch this update.",
  "A short walkthrough of what changed this week.",
  "One common question: what exactly is funded right now?",
  "A local partnership moved this phase forward.",
  "The long-term vision is bigger; today’s ask is specific.",
  "This is the part we refused to cut corners on."
];

const trendLab = [
  ["raw process reveal", "truth-first opener", "credibility", "measured", "Shows real work without overpromising", "Here’s the actual status on-site today.", "progress update, educational", 90],
  ["before/after sequencing", "contrast hook", "satisfaction", "quick open", "Visual contrast earns attention fast", "Two shots. Same place, different stage.", "before/after, milestone", 85],
  ["founder memo", "direct address", "trust", "steady", "Founder voice increases authenticity", "I want to be transparent about this phase.", "founder story, trust", 92],
  ["ambient + text minimalism", "cinematic cold open", "calm", "slow", "Calm pacing matches premium restorative brand", "No soundtrack needed for this one.", "calm cinematic", 88],
  ["FAQ response", "question-led", "clarity", "medium", "Answers friction directly", "You asked where funds go, so here it is.", "donor support, educational", 89],
  ["weekly checkpoint", "timeline opener", "confidence", "medium", "Consistency builds credibility", "Week update: one step forward.", "build progress", 87],
  ["expectation reset", "myth-vs-reality", "integrity", "steady", "Reduces hype and reinforces trust", "What this is not: a finished retreat.", "trust / credibility posts", 93],
  ["local partner focus", "human lens", "community", "medium", "Local ties increase authenticity", "This local partner changed our timeline.", "Central Texas storytelling", 83],
  ["quiet luxury framing", "minimal reveal", "aspiration", "slow", "Premium tone without exaggeration", "Simple, calm, intentional.", "quiet luxury, cinematic", 80],
  ["line-item support", "specificity hook", "confidence", "medium", "Specificity improves donor trust", "Here is exactly what this phase funds.", "donor support ask", 94],
  ["3-shot story", "micro narrative", "completion", "quick", "Short narratives retain watch time", "Three moments from one workday.", "pacing, transformation", 79],
  ["lesson learned", "reflection hook", "humility", "steady", "Founder reflection improves bond", "One thing I learned this week.", "founder story", 90],
  ["soundscape-first", "audio mood", "calm", "slow", "Immersion increases emotional clarity", "Listen first, then look.", "peaceful cinematic", 78],
  ["on-site demo", "show-don't-tell", "confidence", "medium", "Demonstration improves specificity", "This is what changed physically today.", "build progress", 86],
  ["mission reminder", "purpose-led", "meaning", "steady", "Re-centers why the project exists", "This project exists for one reason.", "why it matters", 91],
  ["milestone map", "roadmap hook", "clarity", "quick", "Roadmaps reduce uncertainty", "Here is where this sits in Phase 1.", "milestone updates", 88],
  ["weather atmosphere", "scene-setter", "grounded", "slow", "Location texture deepens identity", "Central Texas at first light.", "location-based", 77],
  ["credibility receipt", "evidence-led", "trust", "medium", "Receipts outperform vague claims", "No pitch, just proof.", "trust / credibility posts", 89],
  ["misconception fix", "clarify hook", "clarity", "medium", "Removes confusion quickly", "A quick correction about this project.", "educational", 84],
  ["single reason to care", "pointed hook", "relevance", "quick", "Single-point framing improves retention", "If you remember one thing, make it this.", "emotionally strong", 82]
].map((t, i) => ({
  id: `trend-${i + 1}`,
  trendPhrase: t[0], hookStyle: t[1], emotionalAngle: t[2], pacingType: t[3], whyItWorks: t[4],
  exampleOpeningLine: t[5], tags: t[6], stillHavenFitScore: t[7]
}));

const defaultPhotoAnchor = "Reference the creator's provided smiling golden-hour portrait as recurring visual continuity.";

const today = new Date();
const isoDay = (offset) => {
  const d = new Date(today);
  d.setDate(d.getDate() + offset);
  return d.toISOString().slice(0, 10);
};

const roleByAudience = { donor: "donor-facing", guest: "guest-facing", local: "brand-building", mixed: "brand-building" };

function scoreTraits({ hook, trend, bucket, mood, role }) {
  const hookStrength = 65 + Math.min(30, Math.floor(hook.length / 4));
  const emotionalClarity = trend.stillHavenFitScore - 4 + (mood === "calm" || mood === "restorative" ? 6 : 0);
  const curiosity = hook.includes("?") ? 88 : 74;
  const specificity = hook.includes("Phase 1") || hook.includes("week") ? 86 : 72;
  const founderAuthenticity = bucket === "founder story" ? 91 : 78;
  const visualContrast = bucket === "before/after" ? 88 : 75;
  const transformationPotential = bucket === "milestone updates" ? 87 : 74;
  const pacingFit = trend.pacingType === "slow" && mood === "calm" ? 90 : 79;
  const calmCinematicFit = bucket === "peaceful cinematic content" ? 92 : 78;
  const donorFit = role === "donor-facing" ? 89 : 75;
  const guestFit = role === "guest-facing" ? 88 : 76;
  const localStoryFit = bucket === "Central Texas storytelling" ? 90 : 74;

  const brandFit = Math.round((emotionalClarity + founderAuthenticity + calmCinematicFit) / 3);
  const audienceFit = Math.round((donorFit + guestFit + localStoryFit) / 3);
  const trendPatternScore = trend.stillHavenFitScore;
  const overallStrengthScore = Math.round((hookStrength + brandFit + audienceFit + trendPatternScore + specificity + curiosity) / 6);

  return {
    hookStrength, emotionalClarity, curiosity, specificity, founderAuthenticity, visualContrast,
    transformationPotential, pacingFit, calmCinematicFit, donorFit, guestFit, localStoryFit,
    brandFit, audienceFit, trendPatternScore, overallStrengthScore
  };
}

function generateSeedIdeas() {
  const base = [
    ["Phase 1 scope check", "donor support ask", "donor", "Clarify Phase 1 scope", "talking-to-camera"],
    ["Build walkthrough", "build progress", "mixed", "Document milestone progress", "walkthrough"],
    ["Sunrise property frame", "property visuals", "guest", "Educate future guests", "drone"],
    ["Why this matters", "what this place will become", "mixed", "Reinforce founder credibility", "talking-to-camera"],
    ["Veteran leadership note", "veteran-owned business journey", "mixed", "Reinforce founder credibility", "interview cut"],
    ["Central Texas partner", "Central Texas storytelling", "local", "Invite local support", "interview cut"],
    ["Quiet evening reel", "peaceful cinematic content", "guest", "Educate future guests", "b-roll montage"],
    ["Milestone ledger", "milestone updates", "donor", "Build donor trust", "photo montage"],
    ["Trust receipt", "trust / credibility posts", "donor", "Build donor trust", "walkthrough"],
    ["Founder field note", "founder story", "mixed", "Reinforce founder credibility", "talking-to-camera"]
  ];

  const ideas = [];
  for (let i = 0; i < 34; i += 1) {
    const b = base[i % base.length];
    const state = workflowStates[i % workflowStates.length];
    const trend = trendLab[i % trendLab.length];
    const hook = seededHooks[i % seededHooks.length];
    const mood = moods[i % moods.length];
    const role = roleByAudience[b[2]];
    const scores = scoreTraits({ hook, trend, bucket: b[1], mood, role });
    ideas.push({
      id: `idea-${i + 1}`,
      title: `${b[0]} #${i + 1}`,
      contentBucket: b[1],
      audienceType: b[2],
      audienceRole: role,
      objective: b[3],
      hook,
      caption: peacefulCaptions[i % peacefulCaptions.length],
      cta: donorCTAs[i % donorCTAs.length],
      shotList: `1) Establishing frame. 2) Detail tied to ${b[1]}. 3) Phase 1 next step close.`,
      voiceoverScript: `${founderOpenings[i % founderOpenings.length]} This update focuses on ${b[0].toLowerCase()} and stays accurate to project-in-development reality.`,
      onScreenText: `Still Haven · Phase 1 · ${b[0]}`,
      visualMood: mood,
      assetTypeNeeded: b[4],
      notes: "No overpromising. Keep scope grounded.",
      status: state,
      approved: ["approved", "ready to produce", "produced", "posted", "archived"].includes(state),
      dateCreated: isoDay(-45 + i),
      plannedPostDate: state === "archived" ? "" : isoDay((i % 27) - 6),
      postedDate: state === "posted" ? isoDay(-(i % 14) - 1) : "",
      trendPatternUsed: trend.trendPhrase,
      scores,
      overallStrengthScore: scores.overallStrengthScore,
      performanceRationale: `${trend.whyItWorks} It aligns with ${mood} tone and ${role} messaging needs.`,
      photoAnchor: defaultPhotoAnchor
    });
  }
  return ideas;
}

const seedState = { weeklyTarget: 5, photoAnchor: defaultPhotoAnchor, ideas: generateSeedIdeas() };

function loadState() {
  try {
    const parsed = JSON.parse(localStorage.getItem(STORAGE_KEY));
    if (parsed && Array.isArray(parsed.ideas)) return parsed;
  } catch (e) {
    console.warn(e);
  }
  return structuredClone(seedState);
}

let state = loadState();
const $ = (id) => document.getElementById(id);
const saveState = () => localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
const unique = (arr) => ["all", ...new Set(arr)];

function fillSelect(id, options) {
  const el = $(id);
  el.innerHTML = "";
  options.forEach((o) => {
    const opt = document.createElement("option");
    opt.value = o;
    opt.textContent = o;
    el.appendChild(opt);
  });
}

function initSelectors() {
  fillSelect("filterBucket", unique(state.ideas.map((i) => i.contentBucket)));
  fillSelect("filterStatus", ["all", ...workflowStates]);
  fillSelect("filterAudience", unique(state.ideas.map((i) => i.audienceType)));
  fillSelect("filterRole", ["all", ...audienceRoles]);
  fillSelect("filterAsset", unique(state.ideas.map((i) => i.assetTypeNeeded)));

  fillSelect("genBucket", contentBuckets);
  fillSelect("genAudience", audienceTypes);
  fillSelect("genRole", audienceRoles);
  fillSelect("genMood", moods);
  fillSelect("genObjective", objectives);
  fillSelect("genAsset", assetTypes);
  fillSelect("genLength", lengths);
}

function canTransition(from, to, approved) {
  const idxFrom = workflowStates.indexOf(from);
  const idxTo = workflowStates.indexOf(to);
  if (idxTo < idxFrom) return true;
  if (from === to) return true;
  if (to === "ready to produce" && !approved) return false;
  if (to === "produced" && from !== "ready to produce") return false;
  if (to === "posted" && from !== "produced") return false;
  return idxTo - idxFrom <= 1;
}

function applyFilters() {
  const bucket = $("filterBucket").value;
  const status = $("filterStatus").value;
  const audience = $("filterAudience").value;
  const role = $("filterRole").value;
  const asset = $("filterAsset").value;
  return state.ideas.filter((i) =>
    (bucket === "all" || i.contentBucket === bucket) &&
    (status === "all" || i.status === status) &&
    (audience === "all" || i.audienceType === audience) &&
    (role === "all" || i.audienceRole === role) &&
    (asset === "all" || i.assetTypeNeeded === asset)
  );
}

function renderKpis() {
  const cards = [
    ["Total ideas", state.ideas.length],
    ["Needs approval", state.ideas.filter((i) => !i.approved && ["idea", "draft", "review"].includes(i.status)).length],
    ["Approved", state.ideas.filter((i) => i.approved).length],
    ["Ready to produce", state.ideas.filter((i) => i.status === "ready to produce").length],
    ["Produced", state.ideas.filter((i) => i.status === "produced").length],
    ["Posted (manual only)", state.ideas.filter((i) => i.status === "posted").length],
    ["Target / week", Number($("weeklyTarget").value || 5)]
  ];
  $("kpiCards").innerHTML = cards.map((c) => `<article class="kpi"><div class="label">${c[0]}</div><div class="value">${c[1]}</div></article>`).join("");
}

function renderLists() {
  const upcoming = [...state.ideas].filter((i) => i.plannedPostDate).sort((a, b) => a.plannedPostDate.localeCompare(b.plannedPostDate));
  $("upcomingList").innerHTML = upcoming.slice(0, 10).map((i) => `<li>${i.plannedPostDate} · ${i.title} · ${i.status}</li>`).join("") || "<li>No planned posts.</li>";

  const recent = [...state.ideas].filter((i) => i.postedDate).sort((a, b) => b.postedDate.localeCompare(a.postedDate));
  $("recentList").innerHTML = recent.slice(0, 8).map((i) => `<li>${i.postedDate} · ${i.title}</li>`).join("") || "<li>No posted history yet.</li>";

  const queue = state.ideas.filter((i) => ["draft", "review"].includes(i.status));
  $("draftList").innerHTML = queue.slice(0, 8).map((i) => `<li>${i.title} · ${i.status} · ${i.approved ? "approved" : "unapproved"}</li>`).join("") || "<li>Queue is clear.</li>";
}

function calculateWarnings() {
  const warnings = [];
  const nextWeek = state.ideas.filter((i) => i.plannedPostDate && i.plannedPostDate <= isoDay(7));
  if (nextWeek.filter((i) => i.contentBucket === "donor support ask").length > 2) warnings.push("Too many support asks planned this week.");
  if (nextWeek.filter((i) => i.contentBucket === "build progress").length < 1) warnings.push("Not enough build-progress content in next week.");
  if (state.ideas.filter((i) => i.contentBucket === "founder story" && i.plannedPostDate <= isoDay(30)).length < 2) warnings.push("Founder story underused this month.");
  if (state.ideas.filter((i) => i.contentBucket === "Central Texas storytelling" && i.plannedPostDate <= isoDay(30)).length < 2) warnings.push("Central Texas storytelling is too light this month.");
  if (state.ideas.some((i) => i.status === "ready to produce" && !i.approved)) warnings.push("Approval guardrail violation detected: unapproved content marked ready.");
  return warnings;
}

function renderWarnings() {
  const warnings = calculateWarnings();
  $("warningList").innerHTML = warnings.length ? warnings.map((w) => `<li>${w}</li>`).join("") : "<li>Workflow and content balance look healthy.</li>";
}

function approvalChip(i) {
  return i.approved
    ? '<span class="approval-chip chip-approved">approved</span>'
    : '<span class="approval-chip chip-unapproved">unapproved</span>';
}

function renderLibrary() {
  const rows = applyFilters();
  $("libraryCount").textContent = `${rows.length} items shown`;
  const tbody = $("libraryTable").querySelector("tbody");
  tbody.innerHTML = rows.map((i) => `
    <tr class="${i.approved ? "approved" : "unapproved"}">
      <td>${i.title}</td>
      <td>${i.contentBucket}</td>
      <td>${i.audienceRole}</td>
      <td><select data-action="status" data-id="${i.id}">${workflowStates.map((s) => `<option value="${s}" ${s === i.status ? "selected" : ""}>${s}</option>`).join("")}</select></td>
      <td>${approvalChip(i)}</td>
      <td>${i.plannedPostDate || "—"}</td>
      <td>${i.postedDate || "—"}</td>
      <td>
        <button class="small-btn" data-action="approve" data-id="${i.id}">${i.approved ? "Unapprove" : "Approve"}</button>
        <button class="small-btn" data-action="view" data-id="${i.id}">View</button>
        <button class="small-btn" data-action="copy" data-id="${i.id}">Copy</button>
      </td>
    </tr>
  `).join("");
}

function detailHTML(i) {
  return `
    <strong>${i.title}</strong><br>
    <b>Status:</b> ${i.status} · <b>Approval:</b> ${i.approved ? "approved" : "unapproved"}<br>
    <b>Bucket:</b> ${i.contentBucket} · <b>Audience:</b> ${i.audienceType} · <b>Role:</b> ${i.audienceRole}<br>
    <b>Objective:</b> ${i.objective}<br>
    <b>Hook:</b> ${i.hook}<br>
    <b>Caption:</b> ${i.caption}<br>
    <b>CTA:</b> ${i.cta}<br>
    <b>Voiceover:</b> ${i.voiceoverScript}<br>
    <b>Trend:</b> ${i.trendPatternUsed}<br>
    <b>Scores:</b> Hook ${i.scores.hookStrength}, Brand ${i.scores.brandFit}, Audience ${i.scores.audienceFit}, Trend ${i.scores.trendPatternScore}, Overall ${i.overallStrengthScore}<br>
    <b>Why it may perform:</b> ${i.performanceRationale}
  `;
}

function renderPlanner() {
  const week = state.ideas.filter((i) => i.plannedPostDate && i.plannedPostDate <= isoDay(7)).sort((a, b) => a.plannedPostDate.localeCompare(b.plannedPostDate));
  $("weekPlan").innerHTML = week.map((i) => `<li>${i.plannedPostDate} · ${i.title} · ${i.status}</li>`).join("") || "<li>No entries this week.</li>";

  const month = state.ideas.filter((i) => i.plannedPostDate && i.plannedPostDate <= isoDay(30)).sort((a, b) => a.plannedPostDate.localeCompare(b.plannedPostDate));
  $("monthPlan").innerHTML = month.map((i) => `<li>${i.plannedPostDate} · ${i.contentBucket} · ${i.status}</li>`).join("") || "<li>No entries this month.</li>";

  $("statusBoard").innerHTML = workflowStates.map((s) => {
    const items = state.ideas.filter((i) => i.status === s).slice(0, 8);
    return `<article class="board-col"><h4>${s.toUpperCase()}</h4><ul>${items.map((i) => `<li>${i.title}</li>`).join("") || "<li>—</li>"}</ul></article>`;
  }).join("");
}

let generated = { hooks: [], caption: "", voiceover: "", scorePack: null, trend: null };

function getGenContext() {
  return {
    bucket: $("genBucket").value,
    audience: $("genAudience").value,
    role: $("genRole").value,
    mood: $("genMood").value,
    objective: $("genObjective").value,
    asset: $("genAsset").value,
    length: $("genLength").value
  };
}

function generateHooks() {
  const ctx = getGenContext();
  const trend = trendLab[Math.floor(Math.random() * trendLab.length)];
  const hooks = seededHooks.sort(() => 0.5 - Math.random()).slice(0, 3);
  const scores = hooks.map((h) => ({ hook: h, scores: scoreTraits({ hook: h, trend, bucket: ctx.bucket, mood: ctx.mood, role: ctx.role }) }));
  generated.hooks = hooks;
  generated.scorePack = scores[0].scores;
  generated.trend = trend;

  $("hookOutput").innerHTML = scores.map((entry, idx) => `
    <article class="result">
      <strong>Hook option ${idx + 1}</strong><br>${entry.hook}<br>
      Scroll-stopping: ${entry.scores.hookStrength} · Brand fit: ${entry.scores.brandFit} · Donor fit: ${entry.scores.donorFit} · Guest fit: ${entry.scores.guestFit}
    </article>
  `).join("") + `<article class="result"><strong>Trend pattern influence</strong><br>${trend.trendPhrase} · ${trend.hookStyle} · Fit ${trend.stillHavenFitScore}</article>`;
}

function generateCaption() {
  const ctx = getGenContext();
  const cta = donorCTAs[Math.floor(Math.random() * donorCTAs.length)];
  const base = peacefulCaptions[Math.floor(Math.random() * peacefulCaptions.length)];
  generated.caption = `${base} ${ctx.role === "donor-facing" ? cta : "Follow for grounded weekly updates from the property."}`;
  $("captionOutput").innerHTML = `<article class="result"><strong>Caption</strong><br>${generated.caption}</article><article class="result"><strong>CTA</strong><br>${cta}</article>`;
}

function generateVoiceover() {
  const ctx = getGenContext();
  const opening = founderOpenings[Math.floor(Math.random() * founderOpenings.length)];
  generated.voiceover = `${opening} This ${ctx.length} update focuses on ${ctx.bucket} for ${ctx.role} communication. Still Haven remains in development, and Phase 1 is the current operational focus. ${state.photoAnchor}`;

  const trend = generated.trend || trendLab[0];
  const scorePack = generated.scorePack || scoreTraits({ hook: seededHooks[0], trend, bucket: ctx.bucket, mood: ctx.mood, role: ctx.role });

  const overall = scorePack.overallStrengthScore;
  const explanation = `${trend.whyItWorks} The script is specific to ${ctx.bucket} and keeps tone ${ctx.mood}, which supports credible retention without hype.`;

  $("voiceoverOutput").innerHTML = `
    <article class="result"><strong>Voiceover (${ctx.length})</strong><br>${generated.voiceover}</article>
    <article class="result"><strong>Performance scorecard</strong><br>
      Hook score: ${scorePack.hookStrength}<br>
      Brand-fit score: ${scorePack.brandFit}<br>
      Audience-fit score: ${scorePack.audienceFit}<br>
      Trend-pattern score: ${scorePack.trendPatternScore}<br>
      Overall strength score: ${overall}
    </article>
    <article class="result"><strong>Why this may perform</strong><br>${explanation}</article>
    <button id="saveGeneratedBtn" class="btn">Save as Draft Idea</button>
  `;

  $("saveGeneratedBtn").addEventListener("click", () => {
    const ctx2 = getGenContext();
    const trend2 = generated.trend || trendLab[0];
    const hook = generated.hooks[0] || seededHooks[0];
    const scores = scoreTraits({ hook, trend: trend2, bucket: ctx2.bucket, mood: ctx2.mood, role: ctx2.role });

    state.ideas.unshift({
      id: `idea-${Date.now()}`,
      title: `${ctx2.bucket} · ${ctx2.objective}`,
      contentBucket: ctx2.bucket,
      audienceType: ctx2.audience,
      audienceRole: ctx2.role,
      objective: ctx2.objective,
      hook,
      caption: generated.caption || peacefulCaptions[0],
      cta: donorCTAs[0],
      shotList: `1) Establishing property shot. 2) ${ctx2.bucket} detail. 3) Phase 1-specific close.`,
      voiceoverScript: generated.voiceover,
      onScreenText: `Still Haven · ${ctx2.bucket} · ${ctx2.length}`,
      visualMood: ctx2.mood,
      assetTypeNeeded: ctx2.asset,
      notes: "Generated in-app. Approval required before production.",
      status: "draft",
      approved: false,
      dateCreated: isoDay(0),
      plannedPostDate: "",
      postedDate: "",
      trendPatternUsed: trend2.trendPhrase,
      scores,
      overallStrengthScore: scores.overallStrengthScore,
      performanceRationale: `${trend2.whyItWorks} Pattern selected for ${ctx2.role} communication and ${ctx2.mood} tone.`,
      photoAnchor: state.photoAnchor
    });

    saveState();
    initSelectors();
    renderAll();
  }, { once: true });
}

function renderTrendLab() {
  const tbody = $("trendTable").querySelector("tbody");
  tbody.innerHTML = trendLab.map((t) => `<tr><td>${t.trendPhrase}</td><td>${t.hookStyle}</td><td>${t.emotionalAngle}</td><td>${t.pacingType}</td><td>${t.whyItWorks}</td><td>${t.exampleOpeningLine}</td><td>${t.tags}</td><td>${t.stillHavenFitScore}</td></tr>`).join("");
}

function exportJSON() {
  const data = JSON.stringify(applyFilters(), null, 2);
  download("still-haven-content.json", data, "application/json");
}

function exportCSV() {
  const rows = applyFilters();
  const headers = ["title", "contentBucket", "audienceType", "audienceRole", "status", "approved", "plannedPostDate", "postedDate", "overallStrengthScore"];
  const csv = [headers.join(","), ...rows.map((r) => headers.map((h) => `"${String(r[h] ?? "").replaceAll('"', '""')}"`).join(","))].join("\n");
  download("still-haven-content.csv", csv, "text/csv");
}

function download(name, text, type) {
  const blob = new Blob([text], { type });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = name;
  a.click();
  URL.revokeObjectURL(url);
}

function handleLibraryEvents(event) {
  const id = event.target.dataset.id;
  const action = event.target.dataset.action;
  if (!id || !action) return;
  const idea = state.ideas.find((i) => i.id === id);
  if (!idea) return;

  if (action === "approve") {
    idea.approved = !idea.approved;
    if (!idea.approved && ["approved", "ready to produce", "produced"].includes(idea.status)) {
      idea.status = "review";
    }
  }

  if (action === "view") $("ideaDetail").innerHTML = detailHTML(idea);
  if (action === "copy") navigator.clipboard.writeText(JSON.stringify(idea, null, 2));

  if (action === "status") {
    const next = event.target.value;
    if (!canTransition(idea.status, next, idea.approved)) {
      event.target.value = idea.status;
      alert("Transition blocked by approval workflow rules.");
      return;
    }
    idea.status = next;
    if (next === "approved") idea.approved = true;
    if (next === "posted" && !idea.postedDate) idea.postedDate = isoDay(0);
  }

  saveState();
  renderAll();
}

function bindEvents() {
  ["filterBucket", "filterStatus", "filterAudience", "filterRole", "filterAsset"].forEach((id) => {
    $(id).addEventListener("change", renderLibrary);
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

  $("libraryTable").addEventListener("click", handleLibraryEvents);
  $("libraryTable").addEventListener("change", handleLibraryEvents);

  $("generateHookBtn").addEventListener("click", generateHooks);
  $("generateCaptionBtn").addEventListener("click", generateCaption);
  $("generateVoiceoverBtn").addEventListener("click", generateVoiceover);

  $("exportJsonBtn").addEventListener("click", exportJSON);
  $("exportCsvBtn").addEventListener("click", exportCSV);
}

function renderAll() {
  renderKpis();
  renderWarnings();
  renderLists();
  renderLibrary();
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
