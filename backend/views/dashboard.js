function renderDashboard({ dbConnected, version, environment }) {
  const dbStatus = dbConnected ? "Connected" : "Disconnected";
  const dbColor = dbConnected ? "#3493d3ff" : "#f87171";
  const badgeText = dbConnected ? "OPERATIONAL" : "DEGRADED";
  const badgeColor = dbConnected ? "#3493d3ff" : "#fbbf24";

  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Calendar Buddy API</title>
  <style>
    *, *::before, *::after {
      box-sizing: border-box;
      margin: 0;
      padding: 0;
    }

    body {
      min-height: 100vh;
      display: flex;
      align-items: center;
      justify-content: center;
      padding: 24px;
      font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Inter, sans-serif;
      background-color: #070b09;
      background-image:
        radial-gradient(circle at 12% 18%, rgba(16, 185, 129, 0.16) 0%, transparent 42%),
        radial-gradient(circle at 88% 85%, rgba(161, 130, 42, 0.12) 0%, transparent 40%);
      color: #e5e7eb;
    }

    .card {
      width: 100%;
      max-width: 720px;
      background: rgba(15, 21, 18, 0.92);
      border: 1px solid rgba(255, 255, 255, 0.08);
      border-radius: 16px;
      padding: 28px;
      box-shadow: 0 24px 60px rgba(0, 0, 0, 0.65);
      backdrop-filter: blur(12px);
    }

    .header {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 16px;
      margin-bottom: 24px;
    }

    .brand {
      display: flex;
      align-items: center;
      gap: 12px;
    }

    .brand-icon {
      width: 28px;
      height: 28px;
      color: #3499d3ff;
      flex-shrink: 0;
    }

    .brand-title {
      font-size: 20px;
      font-weight: 600;
      color: #f9fafb;
      letter-spacing: -0.02em;
    }

    .brand-title span {
      font-size: 13px;
      font-weight: 500;
      color: #6b7280;
      margin-left: 6px;
      letter-spacing: 0.04em;
    }

    .status-pill {
      display: inline-flex;
      align-items: center;
      gap: 8px;
      padding: 6px 12px;
      border-radius: 9999px;
      background: rgba(16, 185, 129, 0.1);
      border: 1px solid rgba(52, 211, 153, 0.25);
      font-size: 11px;
      font-weight: 600;
      letter-spacing: 0.06em;
      color: ${badgeColor};
    }

    .status-dot {
      width: 7px;
      height: 7px;
      border-radius: 50%;
      background: ${badgeColor};
      box-shadow: 0 0 8px ${badgeColor};
    }

    .grid {
      display: grid;
      grid-template-columns: 1.2fr 1fr;
      gap: 16px;
      margin-bottom: 20px;
    }

    @media (max-width: 640px) {
      .grid {
        grid-template-columns: 1fr;
      }
    }

    .panel {
      background: rgba(255, 255, 255, 0.02);
      border: 1px solid rgba(255, 255, 255, 0.06);
      border-radius: 12px;
      padding: 18px;
    }

    .panel-title {
      display: flex;
      align-items: center;
      gap: 8px;
      font-size: 11px;
      font-weight: 600;
      letter-spacing: 0.08em;
      color: #9ca3af;
      margin-bottom: 14px;
      text-transform: uppercase;
    }

    .panel-title svg {
      width: 14px;
      height: 14px;
      color: #9ca3af;
    }

    .endpoint-list {
      display: flex;
      flex-direction: column;
      gap: 10px;
    }

    .endpoint {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 12px;
      padding: 10px 12px;
      background: rgba(255, 255, 255, 0.025);
      border: 1px solid rgba(255, 255, 255, 0.05);
      border-radius: 8px;
      transition: border-color 0.15s ease, background 0.15s ease;
    }

    .endpoint:hover {
      border-color: rgba(52, 211, 153, 0.25);
      background: rgba(255, 255, 255, 0.04);
    }

    .endpoint-left {
      display: flex;
      align-items: center;
      gap: 10px;
      min-width: 0;
    }

    .method {
      font-size: 10px;
      font-weight: 700;
      padding: 3px 7px;
      border-radius: 5px;
      letter-spacing: 0.04em;
      flex-shrink: 0;
    }

    .method-get {
      background: rgba(56, 189, 248, 0.14);
      color: #38bdf8;
    }

    .method-post {
      background: rgba(52, 211, 153, 0.14);
      color: #3499d3ff;
    }

    .path {
      font-family: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace;
      font-size: 12px;
      color: #e5e7eb;
      white-space: nowrap;
      overflow: hidden;
      text-overflow: ellipsis;
    }

    .desc {
      font-size: 12px;
      color: #6b7280;
      white-space: nowrap;
    }

    .health-list {
      display: flex;
      flex-direction: column;
      gap: 14px;
    }

    .health-row {
      display: flex;
      align-items: center;
      justify-content: space-between;
      font-size: 13px;
    }

    .health-label {
      color: #6b7280;
    }

    .health-value {
      font-weight: 600;
      color: #f3f4f6;
    }

    .health-value.online {
      color: #3499d3ff;
    }

    .cta-btn {
      width: 100%;
      display: inline-flex;
      align-items: center;
      justify-content: center;
      gap: 8px;
      padding: 13px 20px;
      border: none;
      border-radius: 10px;
      background: #10b981;
      color: #042f2e;
      font-size: 14px;
      font-weight: 600;
      cursor: pointer;
      transition: background 0.15s ease, transform 0.1s ease;
    }

    .cta-btn:hover {
      background: #3499d3ff;
    }

    .cta-btn:active {
      transform: scale(0.995);
    }

    .cta-btn:disabled {
      opacity: 0.75;
      cursor: wait;
    }

    .cta-btn svg {
      width: 16px;
      height: 16px;
    }

    .footer {
      margin-top: 20px;
      text-align: center;
      font-size: 12px;
      color: #6b7280;
    }
  </style>
</head>
<body>
  <main class="card">
    <header class="header">
      <div class="brand">
        <svg class="brand-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">
          <rect x="3" y="4" width="18" height="18" rx="3" />
          <line x1="16" y1="2" x2="16" y2="6" />
          <line x1="8" y1="2" x2="8" y2="6" />
          <line x1="3" y1="10" x2="21" y2="10" />
        </svg>
        <div class="brand-title">Calendar Buddy<span>API</span></div>
      </div>
      <div class="status-pill" id="status-pill">
        <span class="status-dot" id="status-dot"></span>
        <span id="status-badge">${badgeText}</span>
      </div>
    </header>

    <section class="grid">
      <div class="panel">
        <div class="panel-title">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <circle cx="12" cy="12" r="10" />
            <line x1="12" y1="16" x2="12" y2="12" />
            <line x1="12" y1="8" x2="12.01" y2="8" />
          </svg>
          API Route Endpoints
        </div>
        <div class="endpoint-list">
          <div class="endpoint">
            <div class="endpoint-left">
              <span class="method method-get">GET</span>
              <span class="path">/</span>
            </div>
            <span class="desc">API Dashboard</span>
          </div>
          <div class="endpoint">
            <div class="endpoint-left">
              <span class="method method-get">GET</span>
              <span class="path">/auth/google</span>
            </div>
            <span class="desc">Google OAuth</span>
          </div>
          <div class="endpoint">
            <div class="endpoint-left">
              <span class="method method-get">GET</span>
              <span class="path">/events</span>
            </div>
            <span class="desc">Calendar Events</span>
          </div>
          <div class="endpoint">
            <div class="endpoint-left">
              <span class="method method-get">GET</span>
              <span class="path">/user</span>
            </div>
            <span class="desc">User Profile</span>
          </div>
        </div>
      </div>

      <div class="panel">
        <div class="panel-title">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <polyline points="22 12 18 12 15 21 9 3 6 12 2 12" />
          </svg>
          Live Health
        </div>
        <div class="health-list">
          <div class="health-row">
            <span class="health-label">Status</span>
            <span class="health-value online" id="health-status">Online</span>
          </div>
          <div class="health-row">
            <span class="health-label">API Version</span>
            <span class="health-value" id="health-version">${version}</span>
          </div>
          <div class="health-row">
            <span class="health-label">Database</span>
            <span class="health-value" id="health-db" style="color: ${dbColor}">${dbStatus}</span>
          </div>
          <div class="health-row">
            <span class="health-label">Environment</span>
            <span class="health-value" id="health-env">${environment}</span>
          </div>
        </div>
      </div>
    </section>

    <button class="cta-btn" id="test-btn" type="button">
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
        <line x1="22" y1="2" x2="11" y2="13" />
        <polygon points="22 2 15 22 11 13 2 9 22 2" />
      </svg>
      <span id="test-btn-text">Test Connectivity</span>
    </button>

    <footer class="footer">
      Calendar Buddy Back-end Platform &bull; &copy; ${new Date().getFullYear()}
    </footer>
  </main>

  <script>
    const btn = document.getElementById("test-btn");
    const btnText = document.getElementById("test-btn-text");
    const dbEl = document.getElementById("health-db");
    const statusEl = document.getElementById("health-status");
    const badgeEl = document.getElementById("status-badge");

    btn.addEventListener("click", async () => {
      btn.disabled = true;
      btnText.textContent = "Testing Connectivity...";
      const start = performance.now();

      try {
        const res = await fetch("/health");
        const data = await res.json();
        const ms = Math.round(performance.now() - start);

        statusEl.textContent = "Online";
        statusEl.style.color = "#3493d3ff";
        dbEl.textContent = data.database;
        dbEl.style.color = data.database === "Connected" ? "#3493d3ff" : "#f87171";
        badgeEl.textContent = data.database === "Connected" ? "OPERATIONAL" : "DEGRADED";
        btnText.textContent = "Connected (" + ms + "ms) - Test Again";
      } catch (err) {
        statusEl.textContent = "Offline";
        statusEl.style.color = "#f87171";
        badgeEl.textContent = "OFFLINE";
        btnText.textContent = "Connection Failed - Retry";
      } finally {
        btn.disabled = false;
      }
    });
  </script>
</body>
</html>`;
}

module.exports = renderDashboard;

