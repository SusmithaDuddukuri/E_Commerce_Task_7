export const playbookSteps = ["Triage", "Contain", "Investigate", "Remediate", "Verify"];

export function playbookProgress(step = 0) {
  const index = Math.max(0, Math.min(step, playbookSteps.length - 1));
  return { current: playbookSteps[index], percent: Math.round((index / (playbookSteps.length - 1)) * 100) };
}
