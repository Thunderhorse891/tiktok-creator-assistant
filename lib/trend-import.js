export function parseTrendPayload(format, payload) {
  if (format === "json") {
    const parsed = JSON.parse(payload);
    return Array.isArray(parsed) ? parsed : [];
  }

  if (format === "csv") {
    const lines = payload.split(/\r?\n/).filter(Boolean);
    if (lines.length < 2) return [];
    const headers = lines[0].split(",").map((h) => h.trim());
    return lines.slice(1).map((line) => {
      const cols = line.split(",");
      const obj = {};
      headers.forEach((h, i) => {
        obj[h] = (cols[i] || "").trim();
      });
      obj.still_haven_fit_score = Number(obj.still_haven_fit_score || 75);
      return obj;
    });
  }

  return [];
}
