export function networkHealth(records = []) {
  if (!records.length) return { score: 0, state: "No activity" };
  const active = records.filter(item => item.status !== "Healthy").length;
  const score = Math.round(100 - (active / records.length) * 100);
  return { score, state: score >= 75 ? "Stable" : score >= 50 ? "Watch" : "Degraded" };
}
