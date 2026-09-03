export function projectHealth(progress) {
  const value = Number(progress) || 0;
  if (value >= 85) return "On track";
  if (value >= 60) return "Watch";
  return "Needs attention";
}

export function projectSummary(projects = []) {
  const values = projects.map(project => Number(project.progress) || 0);
  return values.length ? Math.round(values.reduce((a, b) => a + b, 0) / values.length) : 0;
}
