export function vulnerabilityPriority(record = {}) {
  const score = Number(record.score ?? 0);
  const statusBoost = record.status === "Attention" ? 25 : record.status === "Monitoring" ? 10 : 0;
  return Math.min(100, Math.round(score * 0.7 + statusBoost));
}

export function topVulnerabilities(records = [], limit = 5) {
  return [...records].sort((a, b) => vulnerabilityPriority(b) - vulnerabilityPriority(a)).slice(0, limit);
}
