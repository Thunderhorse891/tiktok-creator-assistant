const hooks = [
  "This land is becoming something deeply needed.",
  "We are building something quiet on purpose.",
  "Not every healing space has to feel clinical.",
  "This started with a simple idea and a lot of faith.",
  "The silos are only the beginning.",
  "What restoration looks like in Central Texas is different.",
  "One milestone at a time, without hype.",
  "Still Haven is in development, and this is today’s proof.",
  "The first silo activation changes what comes next.",
  "Mission first. Aesthetic second."
];

const captions = [
  "Still Haven is a veteran-owned project in development. Follow the build.",
  "Quiet restoration, practical progress, and one clear Phase 1 focus.",
  "This isn’t a launch reel. It’s a real update from the land.",
  "If this mission resonates, support the project through the link in bio.",
  "Central Texas calm, built with intention."
];

const ctas = [
  "Follow the build",
  "Support the project if this resonates",
  "Link in bio to help bring this to life",
  "Sharing this helps more than you know"
];

export function generateDraftPack({ tone, roleMode, overlayIntensity, ctaStrength, length }) {
  const hook = hooks[Math.floor(Math.random() * hooks.length)];
  const caption = captions[Math.floor(Math.random() * captions.length)];
  const cta = ctas[Math.floor(Math.random() * ctas.length)];

  const title = `Still Haven · ${tone} · ${roleMode}`;
  const script = {
    title,
    openingHook: hook,
    lines: [
      "Still Haven is a veteran-owned rural hospitality project in Central Texas.",
      "Phase 1 focuses on activating the first silo with credibility and care.",
      cta
    ],
    sceneTiming: [0, Math.round(length * 0.45), Math.round(length * 0.78), length],
    recommendedShots: [
      "Real land/silo wide",
      "Founder-facing update",
      "Detail shot + overlay CTA"
    ],
    emotionalTone: tone,
    cta,
    whyItWorksPsychologically: "Starts with grounded curiosity, builds credibility with specifics, ends with low-pressure action."
  };

  const overlays = {
    headline: "Building something peaceful in Central Texas",
    supportLine: "A place designed for stillness",
    endLine: cta,
    lowerThird: overlayIntensity === "minimal" ? "" : "Still Haven · Phase 1"
  };

  return { title, hook, caption, cta, script, overlays, settings: { tone, roleMode, overlayIntensity, ctaStrength, length } };
}
