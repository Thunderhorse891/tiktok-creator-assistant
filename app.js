const guardrails = [
  "Position Still Haven as a project in development, not as a finished destination.",
  "Keep calls-to-action specific to Phase 1 silo activation and transparent progress updates.",
  "Use a premium, calm, grounded voice with no hype language or manipulative urgency.",
  "Honor veteran-owned identity with credibility and real behind-the-scenes detail.",
  "Anchor stories in Central Texas land, local relationships, and restorative rural hospitality."
];

const defaultPhotoAnchor = "Reference the creator's provided smiling golden-hour car portrait as the recurring visual identity for Still Haven updates.";

const goals = [
  "Build donor trust",
  "Invite local support",
  "Educate future guests",
  "Share build progress",
  "Clarify Phase 1 funding need"
];

const audiences = [
  "Donors and supporters",
  "Future weekend guests",
  "Central Texas community",
  "Veteran-supportive audiences",
  "Slow-living and healing-space followers"
];

const angles = [
  "Construction progress diary",
  "Land stewardship and design intent",
  "Founder perspective and mission",
  "Why rural hospitality matters",
  "What Phase 1 makes possible"
];

const formats = [
  "Talking-to-camera update",
  "Voiceover + b-roll montage",
  "Before/after walkthrough",
  "Quiet cinematic clips + text overlays",
  "FAQ response"
];

const tones = [
  "Premium and reflective",
  "Warm and direct",
  "Credible and transparent",
  "Calm and hopeful"
];

const lengths = ["15 seconds", "30 seconds", "45 seconds", "60 seconds"];

const ctaByGoal = {
  "Build donor trust": "Follow progress and support Phase 1 if this mission resonates.",
  "Invite local support": "Share this with someone in Central Texas who values spaces like this.",
  "Educate future guests": "Follow along as the first silo experience takes shape.",
  "Share build progress": "Check back next week for the next milestone update.",
  "Clarify Phase 1 funding need": "If you can help, the direct Phase 1 support link is in our bio."
};

const starterLibrary = [
  {
    title: "What Phase 1 Actually Funds",
    concept: "Founder walks through one silo and explains what is complete, what is next, and why this first activation matters.",
    bestFor: "Donor clarity"
  },
  {
    title: "1 Minute From the Land",
    concept: "Golden-hour footage, ambient sound, simple text overlays about the restorative intent of the future retreat.",
    bestFor: "Future guest emotional connection"
  },
  {
    title: "Veteran-Owned, Built With Patience",
    concept: "Short on-camera reflection on service, discipline, and building a place for restoration without overpromising timelines.",
    bestFor: "Mission trust"
  },
  {
    title: "Central Texas Supplier Spotlight",
    concept: "Show one local partner and explain how local support contributes to each phase.",
    bestFor: "Local community support"
  }
];

const weeklyThemes = [
  "Monday: Phase 1 reality check",
  "Tuesday: Land and atmosphere",
  "Wednesday: Founder reflection",
  "Thursday: Build update",
  "Friday: Local partnership",
  "Saturday: Future guest perspective",
  "Sunday: Weekly recap + support ask"
];

const $ = (id) => document.getElementById(id);

function fillSelect(id, options) {
  const select = $(id);
  options.forEach((item) => {
    const option = document.createElement("option");
    option.value = item;
    option.textContent = item;
    select.appendChild(option);
  });
}

function getPhotoAnchor() {
  const photoNotes = $("photoNotes").value.trim();
  return photoNotes.length ? photoNotes : defaultPhotoAnchor;
}

function initialRender() {
  $("photoNotes").value = defaultPhotoAnchor;

  guardrails.forEach((rule) => {
    const li = document.createElement("li");
    li.textContent = rule;
    $("guardrails").appendChild(li);
  });

  fillSelect("goalSelect", goals);
  fillSelect("audienceSelect", audiences);
  fillSelect("angleSelect", angles);
  fillSelect("formatSelect", formats);
  fillSelect("toneSelect", tones);
  fillSelect("lengthSelect", lengths);

  starterLibrary.forEach((item) => {
    const block = document.createElement("article");
    block.className = "result";
    block.innerHTML = `<strong>${item.title}</strong><br>${item.concept}<br><em>Best for: ${item.bestFor}</em>`;
    $("library").appendChild(block);
  });
}

function createPlan() {
  const goal = $("goalSelect").value;
  const audience = $("audienceSelect").value;
  const angle = $("angleSelect").value;
  const format = $("formatSelect").value;
  const photoAnchor = getPhotoAnchor();

  const plan = `
    <strong>Concept:</strong> ${angle} for ${audience}.<br>
    <strong>Format:</strong> ${format}.<br>
    <strong>Story arc:</strong> Open with one concrete moment from the property, show one real development detail, then close with what Phase 1 unlocks next.<br>
    <strong>Primary goal:</strong> ${goal}.<br>
    <strong>Photo anchor:</strong> ${photoAnchor}<br>
    <strong>CTA:</strong> ${ctaByGoal[goal]}
  `;

  $("planOutput").innerHTML = plan;
}

function createWritingSet() {
  const goal = $("goalSelect").value;
  const audience = $("audienceSelect").value;
  const angle = $("angleSelect").value;
  const tone = $("toneSelect").value;
  const length = $("lengthSelect").value;
  const photoAnchor = getPhotoAnchor();

  const hook = `"This is where Phase 1 stands today at Still Haven in Central Texas."`;

  const caption = `Still Haven is a veteran-owned rural hospitality project in development. This update focuses on ${angle.toLowerCase()} and what the first silo activation makes possible. ${ctaByGoal[goal]} Visual continuity note: ${photoAnchor} #StillHaven #CentralTexas #VeteranOwned #RuralHospitality`;

  const script = [
    `Hook (0-3s): ${hook}`,
    `Middle (3-${length.includes("15") ? "10" : "25"}s): Explain one visible detail tied to ${angle.toLowerCase()} and why it matters for ${audience.toLowerCase()}.`,
    `Visual direction: Include the same creator portrait style as recurring identity. ${photoAnchor}`,
    `Close: Reaffirm that Still Haven is in development, highlight current Phase 1 focus, and deliver CTA: "${ctaByGoal[goal]}"`,
    `Tone cue: ${tone}.`
  ];

  $("writingOutput").innerHTML = `
    <article class="result"><strong>Hook</strong><br>${hook}</article>
    <article class="result"><strong>Caption</strong><br>${caption}</article>
    <article class="result"><strong>Script Outline (${length})</strong><br>${script.join("<br>")}</article>
  `;
}

function createCalendar() {
  const tbody = $("calendarTable").querySelector("tbody");
  const photoAnchor = getPhotoAnchor();
  tbody.innerHTML = "";

  weeklyThemes.forEach((theme, i) => {
    const tr = document.createElement("tr");
    const concept = starterLibrary[i % starterLibrary.length].title;
    const cta = i === 6
      ? "If meaningful, support Phase 1 via link in bio."
      : "Follow for next update from the property.";

    tr.innerHTML = `<td>${theme.split(":")[0]}</td><td>${theme.split(":")[1].trim()}</td><td>${concept}</td><td>${cta}</td><td>${photoAnchor}</td>`;
    tbody.appendChild(tr);
  });
}

$("planBtn").addEventListener("click", createPlan);
$("generateBtn").addEventListener("click", createWritingSet);
$("calendarBtn").addEventListener("click", createCalendar);
$("photoNotes").addEventListener("input", () => {
  createPlan();
  createWritingSet();
  createCalendar();
});

initialRender();
createPlan();
createWritingSet();
createCalendar();
