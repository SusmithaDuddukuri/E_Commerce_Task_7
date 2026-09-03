const WEIGHTS = { Attention: 1.0, Monitoring: 0.65, Healthy: 0.25 };

export function prioritizeAlerts(records = []) {
  return records
    .filter(item => item.status !== "Healthy")
    .map(item => ({ ...item, priority: Math.round((item.score * 0.6 + WEIGHTS[item.status] * 40)) }))
    .sort((a, b) => b.priority - a.priority);
}
