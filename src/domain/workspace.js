export function summarizeWorkspace(records = []) {
  const total = records.length;
  const healthy = records.filter(item => item.status === "Healthy").length;
  const attention = records.filter(item => item.status === "Attention").length;
  const averageScore = total ? Math.round(records.reduce((sum, item) => sum + Number(item.score || 0), 0) / total) : 0;
  return { total, healthy, attention, averageScore };
}
