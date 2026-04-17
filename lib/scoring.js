export function scoreDraft({ hook, role, trend }) {
  const hookScore = Math.min(98, 66 + Math.floor(hook.length / 4));
  const brandFit = trend ? trend.still_haven_fit_score : 80;
  const audienceFit = role === "donor-focused" ? 90 : role === "guest-focused" ? 86 : 84;
  const trendPatternScore = trend ? trend.still_haven_fit_score : 72;
  const overallStrengthScore = Math.round((hookScore + brandFit + audienceFit + trendPatternScore) / 4);
  return { hookScore, brandFit, audienceFit, trendPatternScore, overallStrengthScore };
}
