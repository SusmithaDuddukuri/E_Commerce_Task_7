import { describe, expect, it } from "vitest";
import { roles } from "../src/data.js";
import { incidentProgress, prioritizeAlerts, summarizeWorkspace } from "../src/domain/index.js";

describe("workspace", () => {
  it("keeps the supported role list stable", () => {
    expect(roles).toHaveLength(5);
  });

  it("summarizes operational records", () => {
    const result = summarizeWorkspace([
      { status: "Healthy", score: 80 },
      { status: "Attention", score: 40 },
    ]);
    expect(result).toEqual({ total: 2, healthy: 1, attention: 1, averageScore: 60 });
  });

  it("prioritizes attention records ahead of stable records", () => {
    const result = prioritizeAlerts([
      { name: "Stable", status: "Healthy", score: 90 },
      { name: "Urgent", status: "Attention", score: 50 },
    ]);
    expect(result[0].name).toBe("Urgent");
  });

  it("maps incident states to useful workflow progress", () => {
    expect(incidentProgress("Attention")).toBe(25);
    expect(incidentProgress("Monitoring")).toBe(65);
    expect(incidentProgress("Healthy")).toBe(100);
  });
});
