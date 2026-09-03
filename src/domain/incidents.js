const ORDER = ["Attention", "Monitoring", "Healthy"];

export function nextIncidentState(status) {
  const index = ORDER.indexOf(status);
  return ORDER[Math.min(index < 0 ? 0 : index + 1, ORDER.length - 1)];
}

export function incidentProgress(status) {
  return { Attention: 25, Monitoring: 65, Healthy: 100 }[status] ?? 0;
}
