const CHECKS = ["Healthy", "Monitoring", "Attention"];

export function complianceBreakdown(records = []) {
  return CHECKS.map(status => ({ status, count: records.filter(item => item.status === status).length }));
}

export function complianceScore(records = []) {
  if (!records.length) return 0;
  const healthy = records.filter(item => item.status === "Healthy").length;
  return Math.round((healthy / records.length) * 100);
}
