export function assetHealth(asset = {}) {
  const score = Number(asset.score ?? 0);
  if (score >= 75) return "high-value";
  if (score >= 40) return "watch";
  return "needs-review";
}

export function groupAssets(records = []) {
  return records.reduce((groups, record) => {
    const key = assetHealth(record);
    (groups[key] ||= []).push(record);
    return groups;
  }, {});
}
