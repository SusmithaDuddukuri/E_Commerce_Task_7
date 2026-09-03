export function accessSummary(role) {
  const access = {
    Administrator: "Full workspace access",
    Manager: "Management and reporting access",
    Auditor: "Read and audit access",
    "Security Analyst": "Operations workspace access",
    "Incident Responder": "Operations workspace access",
  };
  return access[role] || "Standard workspace access";
}
