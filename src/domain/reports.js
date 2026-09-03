export function reportScope(records = []) {
  return {
    total: records.length,
    alerts: records.filter(item => item.status !== "Healthy").length,
    reviewed: records.filter(item => item.reviewed).length,
  };
}
