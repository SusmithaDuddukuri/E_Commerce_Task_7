import React from "react";
import { createRoot } from "react-dom/client";
import App from "./App.jsx";
import "./index.css";

class AppErrorBoundary extends React.Component {
  state = { failed: false };

  static getDerivedStateFromError() {
    return { failed: true };
  }

  resetWorkspace = () => {
    try {
      localStorage.removeItem("sentinel-security-ops:session");
      localStorage.removeItem("sentinel-security-ops:notifications:admin@local");
      localStorage.removeItem("sentinel-security-ops:notifications:operator@local");
      localStorage.removeItem("sentinel-security-ops:notifications:engineer@local");
      localStorage.removeItem("sentinel-security-ops:notifications:auditor@local");
      localStorage.removeItem("sentinel-security-ops:notifications:manager@local");
    } catch {}
    window.location.reload();
  };

  render() {
    if (!this.state.failed) return this.props.children;
    return (
      <div className="app-error">
        <div className="app-error-card">
          <span className="eyebrow">WORKSPACE RECOVERY</span>
          <h1>Sentinel could not render this workspace.</h1>
          <p>A local browser value or component error interrupted the page. Reset the local workspace and sign in again.</p>
          <button className="btn primary" onClick={this.resetWorkspace}>Reset local workspace</button>
        </div>
      </div>
    );
  }
}

createRoot(document.getElementById("root")).render(
  <AppErrorBoundary>
    <App />
  </AppErrorBoundary>
);
