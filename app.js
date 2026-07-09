const navItems = [
  ["Dashboard", "dashboard", "M3 12h18M4 6h16M4 18h16"],
  ["AI Investigation Assistant", "assistant", "M12 3v3m0 12v3M4.2 7.8l2.1 2.1m11.4 0 2.1-2.1M6 15h12"],
  ["Crime Search", "search", "M10.5 18a7.5 7.5 0 1 1 5.3-12.8A7.5 7.5 0 0 1 10.5 18Zm5.8-1.7L21 21"],
  ["FIR Management", "fir", "M6 3h9l3 3v15H6zM14 3v4h4"],
  ["Crime Analytics", "analytics", "M4 19V5m6 14V9m6 10V3m5 16H3"],
  ["Crime Heatmap", "heatmap", "M4 4h6v6H4zM14 4h6v6h-6zM4 14h6v6H4zM14 14h6v6h-6z"],
  ["Crime Prediction", "prediction", "M4 18c4-8 8-8 16-12M4 18h16M4 18c4-2 8-2 16-6"],
  ["Criminal Network", "network", "M6 8a2 2 0 1 0 0-4 2 2 0 0 0 0 4Zm12 4a2 2 0 1 0 0-4 2 2 0 0 0 0 4ZM8 20a2 2 0 1 0 0-4 2 2 0 0 0 0 4ZM8 7l8 3M17 12l-7 5"],
  ["Early Warning Alerts", "alerts", "M12 3 2 21h20L12 3Zm0 7v4m0 4h.01"],
  ["Reports", "reports", "M5 4h14v16H5zM8 8h8M8 12h8M8 16h5"],
  ["Settings", "settings", "M12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8Zm8 4h2M2 12h2m13.7 5.7 1.4 1.4M4.9 4.9l1.4 1.4m0 11.4-1.4 1.4M19.1 4.9l-1.4 1.4"]
];

const state = {
  authenticated: false,
  role: "Investigation Officer",
  page: "dashboard",
  sidebarOpen: false,
  selectedNode: "Arun K",
  messages: [
    { from: "bot", text: "Secure RAG assistant ready. Ask about FIRs, suspects, locations, crime patterns, or summaries." },
    { from: "user", text: "Show burglary cases in Bengaluru South during the last six months." },
    { from: "bot", text: "Retrieved 46 FIRs from PostgreSQL and 11 linked suspect entities from Neo4j. Burglary incidents rose 18% near JP Nagar and Banashankari after 20:00 hrs. Three repeat offenders appear in more than three cases." }
  ]
};

const kpis = [
  ["Total FIRs", "18,420", "+8.4%", "M5 4h14v16H5z"],
  ["Active Cases", "1,284", "+3.1%", "M4 7h16v12H4zM8 7V5h8v2"],
  ["High Risk Areas", "42", "Review", "M12 3 2 21h20L12 3Z"],
  ["Repeat Offenders", "318", "+11", "M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8Zm-7 9a7 7 0 0 1 14 0"],
  ["Crime Trend", "-6.2%", "Improving", "M4 16l5-5 4 4 7-9"],
  ["Pending Investigations", "672", "14 urgent", "M12 6v6l4 2M12 22a10 10 0 1 0 0-20 10 10 0 0 0 0 20Z"]
];

const results = [
  ["FIR KSP-BS-2026-1482", "Burglary", "Bengaluru South", "JP Nagar PS", "High", "Vehicle KA-05-MQ-2241 appears in 2 similar cases."],
  ["FIR KSP-MY-2026-0927", "Vehicle Theft", "Mysuru", "Lakshmipuram PS", "Medium", "Phone number linked to repeat offender cluster C-17."],
  ["FIR KSP-HB-2026-0710", "Chain Snatching", "Hubballi-Dharwad", "Vidyanagar PS", "High", "Pattern matches evening commute incidents."],
  ["FIR KSP-MG-2026-0344", "Cyber Fraud", "Mangaluru", "Kadri PS", "Medium", "UPI wallet and device fingerprint overlap with 8 complaints."]
];

const alerts = [
  ["High Risk Area", "Shivajinagar market zone", "92", "Increase night patrol and camera review", "High"],
  ["Emerging Crime Cluster", "Vehicle theft near Mysuru ring road", "81", "Check ANPR matches for KA-09 routes", "High"],
  ["Repeat Offender Activity", "Arun K cluster showing movement", "76", "Verify bail conditions and recent call links", "Medium"],
  ["Suspicious Network Growth", "New phone numbers attached to C-17", "69", "Run telecom correlation request", "Medium"]
];

const nodes = {
  "Arun K": { type: "Suspect", metrics: ["Degree Centrality 0.82", "Betweenness 0.71", "PageRank 0.66"], note: "Possible group coordinator. Linked to 7 cases, 3 vehicles, and 12 phone contacts." },
  "FIR 1482": { type: "Case", metrics: ["5 suspects", "3 locations", "2 vehicles"], note: "Burglary case with strong similarity to two prior Bengaluru South FIRs." },
  "KA-05-MQ-2241": { type: "Vehicle", metrics: ["Seen in 3 cases", "2 districts", "Night movement"], note: "Vehicle observed near JP Nagar and Banashankari incidents." },
  "JP Nagar": { type: "Location", metrics: ["Risk 86", "Burglary +18%", "Peak 20:00-23:00"], note: "High-density hotspot in weekly forecast." },
  "Phone 8472": { type: "Phone", metrics: ["12 contacts", "3 FIR links", "Cluster C-17"], note: "Shared with suspected associate network." }
};

function icon(path, cls = "nav-icon") {
  return `<span class="${cls}" aria-hidden="true"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="${path}"/></svg></span>`;
}

function render() {
  document.getElementById("app").innerHTML = state.authenticated ? appShell() : loginScreen();
  bindEvents();
}

function loginScreen() {
  return `
    <main class="login-shell">
      <section class="login-panel">
        <div class="brand-mark">KSP</div>
        <h1>KSP Crime Intelligence Platform</h1>
        <p>Secure operational workspace for investigation assistance, crime analytics, criminal network intelligence, and predictive policing.</p>
        <div class="field">
          <label for="userId">Officer ID</label>
          <input id="userId" value="KSP-IO-1042" autocomplete="username" />
        </div>
        <div class="field">
          <label for="password">Password</label>
          <input id="password" value="demo-access" type="password" autocomplete="current-password" />
        </div>
        <div class="field">
          <label for="role">Role</label>
          <select id="role">
            <option>Admin</option>
            <option selected>Investigation Officer</option>
            <option>Analyst</option>
          </select>
        </div>
        <button class="primary-btn" id="loginBtn">Secure Login</button>
        <p class="muted">Demo mode uses mock data and API integration placeholders for FastAPI, PostgreSQL, Neo4j, FAISS, Gemini, and Whisper.</p>
      </section>
      <section class="login-visual">
        <div class="command-board">
          <div class="board-header">
            <strong>Karnataka Crime Operations View</strong>
            <span>Live Intelligence Summary</span>
          </div>
          <div class="board-grid">
            <div class="mini-map">
              <span class="map-zone one"></span>
              <span class="map-zone two high"></span>
              <span class="map-zone three"></span>
            </div>
            <div class="login-stats">
              ${kpis.slice(0, 4).map(kpiCard).join("")}
            </div>
          </div>
        </div>
      </section>
    </main>`;
}

function appShell() {
  const title = navItems.find(([, key]) => key === state.page)?.[0] || "Dashboard";
  return `
    <div class="layout">
      ${sidebar()}
      <main class="main">
        <header class="topbar">
          <button class="icon-btn mobile-menu" id="menuBtn" title="Menu">${icon("M4 6h16M4 12h16M4 18h16", "")}</button>
          <div>
            <h2>${title}</h2>
            <small>Karnataka State Police secure intelligence workspace</small>
          </div>
          <div class="top-actions">
            <span class="role-pill">${state.role}</span>
            <button class="secondary-btn" id="logoutBtn">Logout</button>
          </div>
        </header>
        <section class="content">${pageContent()}</section>
      </main>
    </div>`;
}

function sidebar() {
  return `
    <aside class="sidebar ${state.sidebarOpen ? "open" : ""}">
      <div class="sidebar-brand">
        <div class="brand-mark">KSP</div>
        <div><strong>Crime Intelligence</strong><span>Control Room Suite</span></div>
      </div>
      <nav>
        ${navItems.map(([label, key, path]) => `
          <button class="nav-btn ${state.page === key ? "active" : ""}" data-page="${key}">
            ${icon(path)}<span>${label}</span>
          </button>`).join("")}
      </nav>
    </aside>`;
}

function pageContent() {
  if (state.page === "dashboard") return dashboard();
  if (state.page === "assistant") return assistant();
  if (state.page === "search") return crimeSearch();
  if (state.page === "fir") return firManagement();
  if (state.page === "analytics") return analytics();
  if (state.page === "heatmap") return heatmapPage();
  if (state.page === "prediction") return prediction();
  if (state.page === "network") return networkPage();
  if (state.page === "alerts") return alertsPage();
  if (state.page === "reports") return reports();
  return settings();
}

function kpiCard([label, value, delta, path]) {
  const warn = /urgent|Review|\+11/.test(delta) ? " warn" : "";
  return `<article class="card kpi">
    <div class="kpi-top"><span class="muted">${label}</span>${icon(path, "kpi-icon")}</div>
    <strong>${value}</strong>
    <span class="delta${warn}">${delta}</span>
  </article>`;
}

function dashboard() {
  return `
    <div class="grid kpi-grid">${kpis.map(kpiCard).join("")}</div>
    <div class="grid two-col">
      <section class="card">
        <div class="card-head"><h3>Crime by District</h3><span class="tag">PostgreSQL</span></div>
        <div class="chart">${barChart([["Bengaluru", 92], ["Mysuru", 64], ["Hubballi", 58], ["Mangaluru", 44], ["Belagavi", 37], ["Kalaburagi", 29]])}</div>
      </section>
      <section class="card">
        <div class="card-head"><h3>Latest AI Insights</h3><span class="tag green">Gemini RAG</span></div>
        <div class="card-pad insight-list">
          ${["Burglary concentration in Bengaluru South increased after 20:00 hrs.", "Vehicle KA-05-MQ-2241 links two property crime FIRs.", "Three repeat offenders overlap between JP Nagar and Banashankari cases.", "Cyber fraud complaints show a common UPI wallet pattern."].map((text, i) => `<div class="insight"><span class="tag ${i === 0 ? "red" : "gray"}">${i === 0 ? "Priority" : "Insight"}</span><p>${text}</p></div>`).join("")}
        </div>
      </section>
    </div>
    <div class="grid three-col">
      <section class="card"><div class="card-head"><h3>Crime by Category</h3></div><div class="card-pad">${donut()}</div></section>
      <section class="card"><div class="card-head"><h3>Crime Timeline</h3></div><div class="card-pad">${timeline()}</div></section>
      <section class="card"><div class="card-head"><h3>Monthly Comparison</h3></div><div class="chart">${barChart([["Jan", 46], ["Feb", 52], ["Mar", 49], ["Apr", 68], ["May", 73], ["Jun", 62]])}</div></section>
    </div>`;
}

function barChart(items) {
  return items.map(([name, val]) => `<div class="bar-row"><span>${name}</span><div class="bar-track"><div class="bar-fill" style="width:${val}%"></div></div><strong>${val}</strong></div>`).join("");
}

function donut() {
  return `<div class="donut-wrap"><div class="donut"></div><div class="legend">
    ${[["#0b3d91", "Theft", "34%"], ["#2f80ed", "Burglary", "24%"], ["#98a2b3", "Cyber Fraud", "20%"], ["#b42318", "Assault", "22%"]].map(([c, n, v]) => `<div class="legend-item"><span><i class="swatch" style="background:${c}"></i>${n}</span><strong>${v}</strong></div>`).join("")}
  </div></div>`;
}

function timeline() {
  return `<div class="timeline">${[58, 66, 43, 72, 88, 76, 64].map((h, i) => `<div class="time-bar" data-label="${["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"][i]}" style="height:${h}%"></div>`).join("")}</div>`;
}

function assistant() {
  return `
    <div class="assistant-shell">
      <section class="card chat">
        <div class="messages" id="messages">${state.messages.map(m => `<div class="msg ${m.from}">${m.text}</div>`).join("")}</div>
        <div class="chat-input">
          <button class="icon-btn" id="voiceBtn" title="Voice input">${icon("M12 3a3 3 0 0 0-3 3v5a3 3 0 0 0 6 0V6a3 3 0 0 0-3-3Zm5 8a5 5 0 0 1-10 0M12 19v3", "")}</button>
          <input id="chatText" placeholder="Ask in English or Kannada..." />
          <button class="secondary-btn" id="sendChat">Send</button>
        </div>
      </section>
      <aside class="card">
        <div class="card-head"><h3>Assistant Capabilities</h3></div>
        <div class="card-pad insight-list">
          ${["Natural language search", "FIR and case summarization", "Crime pattern explanation", "RAG retrieval before answer", "Whisper voice-to-text placeholder", "Gemini API response placeholder"].map(x => `<div class="insight"><span class="tag">${x}</span></div>`).join("")}
        </div>
      </aside>
    </div>`;
}

function crimeSearch() {
  return `
    <section class="card">
      <div class="card-head"><h3>Search Filters</h3><button class="secondary-btn">Run Search</button></div>
      <div class="card-pad form-grid">${["Crime Type", "District", "Police Station", "Date Range", "Suspect", "Victim", "Vehicle Number", "Phone Number", "Case Number"].map(label => `<div class="field"><label>${label}</label><input placeholder="${label}" /></div>`).join("")}</div>
    </section>
    <section class="card">
      <div class="card-head"><h3>Search Results</h3><span class="tag">4 matched records</span></div>
      <div class="card-pad result-list">${results.map(resultCard).join("")}</div>
    </section>`;
}

function resultCard([id, type, district, station, risk, note]) {
  return `<article class="result-card">
    <div class="toolbar"><strong>${id}</strong><span class="tag ${risk === "High" ? "red" : "gray"}">${risk} Risk</span></div>
    <p><strong>${type}</strong> - ${district} - ${station}</p>
    <p class="muted">${note}</p>
  </article>`;
}

function firManagement() {
  return `
    <div class="grid two-col">
      <section class="card">
        <div class="card-head"><h3>Upload FIR PDF</h3><span class="tag">OCR + NLP</span></div>
        <div class="card-pad">
          <div class="upload-zone"><div><strong>Drop FIR PDF here</strong><p class="muted">Demo extraction preview is shown below.</p><button class="secondary-btn">Choose PDF</button></div></div>
        </div>
      </section>
      <section class="card">
        <div class="card-head"><h3>AI Summary</h3><span class="tag green">Generated</span></div>
        <div class="card-pad"><p>FIR describes a burglary reported in JP Nagar between 20:30 and 22:10 hrs. Extracted vehicle and phone entities overlap with previous theft cases in Bengaluru South.</p><button class="secondary-btn">Find Similar Cases</button></div>
      </section>
    </div>
    <section class="card"><div class="card-head"><h3>Extracted Entities</h3></div><div class="card-pad">${entityTable()}</div></section>`;
}

function entityTable() {
  const rows = [["Names", "Arun K, Manjunath R"], ["Locations", "JP Nagar, Banashankari"], ["Vehicles", "KA-05-MQ-2241"], ["Phone Numbers", "98XXXX8472, 91XXXX6720"], ["Crime Sections", "IPC 454, IPC 380"], ["Dates", "2026-06-14"]];
  return `<table class="table"><tbody>${rows.map(r => `<tr><th>${r[0]}</th><td>${r[1]}</td></tr>`).join("")}</tbody></table>`;
}

function analytics() {
  return `
    <div class="grid two-col">
      <section class="card"><div class="card-head"><h3>District-wise Analysis</h3></div><div class="chart">${barChart([["Bengaluru", 92], ["Mysuru", 64], ["Hubballi", 58], ["Mangaluru", 44], ["Belagavi", 37]])}</div></section>
      <section class="card"><div class="card-head"><h3>Peak Crime Hours</h3></div><div class="chart">${barChart([["18:00", 41], ["20:00", 76], ["22:00", 88], ["00:00", 52], ["02:00", 25]])}</div></section>
    </div>
    <div class="grid three-col">
      <section class="card"><div class="card-head"><h3>Ward Risk Scores</h3></div><div class="card-pad">${heatmap(21)}</div></section>
      <section class="card"><div class="card-head"><h3>Top Crime Locations</h3></div><div class="card-pad insight-list">${["JP Nagar 2nd Phase", "Shivajinagar Market", "Mysuru Ring Road", "Kadri Junction"].map(x => `<div class="insight"><strong>${x}</strong><p class="muted">Risk model refreshed every 6 hours.</p></div>`).join("")}</div></section>
      <section class="card"><div class="card-head"><h3>Yearly Trends</h3></div><div class="card-pad">${timeline()}</div></section>
    </div>`;
}

function heatmapPage() {
  return `<section class="card"><div class="card-head"><h3>Crime Heatmap</h3><span class="tag">Leaflet map placeholder</span></div><div class="card-pad"><div class="mini-map" style="min-height:520px"><span class="map-zone one"></span><span class="map-zone two high"></span><span class="map-zone three"></span></div></div></section>`;
}

function heatmap(count) {
  return `<div class="heatmap">${Array.from({ length: count }, (_, i) => `<div class="heat-cell heat-${(i * 7) % 5 + 1}">${58 + ((i * 11) % 41)}</div>`).join("")}</div>`;
}

function prediction() {
  return `
    <div class="grid prediction-grid">
      <section class="card risk-score"><div class="score-ring"><div><strong>78%</strong><span>Risk Score</span></div></div><p><strong>Forecast:</strong> High burglary risk in Bengaluru South over the next 7 days.</p></section>
      <section class="card"><div class="card-head"><h3>Explainable AI</h3><span class="tag">Random Forest + XGBoost + Prophet</span></div><div class="card-pad insight-list">
        ${["Historical burglary volume is 18% above the six-month median.", "Repeat offender movement overlaps with recent incident locations.", "Peak incident windows align with low patrol density between 20:00 and 23:00 hrs.", "Confidence is elevated by recurring vehicle and phone links across FIRs."].map(x => `<div class="insight">${x}</div>`).join("")}
        <button class="secondary-btn">Recommended Action: Increase patrol and camera review</button>
      </div></section>
    </div>
    <section class="card"><div class="card-head"><h3>Weekly and Monthly Forecast</h3></div><div class="chart">${barChart([["Week 1", 78], ["Week 2", 72], ["Week 3", 64], ["Week 4", 59], ["Month", 67]])}</div></section>`;
}

function networkPage() {
  const n = nodes[state.selectedNode];
  return `
    <div class="network-wrap">
      <section class="network">${networkSvg()}</section>
      <aside class="card"><div class="card-head"><h3>${state.selectedNode}</h3><span class="tag red">${n.type}</span></div><div class="card-pad entity-card">
        <p>${n.note}</p>
        <div class="insight-list">${n.metrics.map(m => `<div class="insight">${m}</div>`).join("")}</div>
        <p class="muted">Community detection flags this entity as part of cluster C-17.</p>
      </div></aside>
    </div>`;
}

function networkSvg() {
  const pts = {
    "Arun K": [360, 250, "#0b3d91"],
    "FIR 1482": [185, 140, "#2f80ed"],
    "KA-05-MQ-2241": [560, 145, "#667085"],
    "JP Nagar": [180, 390, "#067647"],
    "Phone 8472": [560, 390, "#b42318"]
  };
  const lines = [["Arun K", "FIR 1482"], ["Arun K", "KA-05-MQ-2241"], ["Arun K", "JP Nagar"], ["Arun K", "Phone 8472"], ["FIR 1482", "JP Nagar"], ["KA-05-MQ-2241", "Phone 8472"]];
  return `<svg viewBox="0 0 760 540" role="img" aria-label="Criminal network graph">
    ${lines.map(([a, b]) => `<line x1="${pts[a][0]}" y1="${pts[a][1]}" x2="${pts[b][0]}" y2="${pts[b][1]}" stroke="#b8c2d3" stroke-width="3"/>`).join("")}
    ${Object.entries(pts).map(([name, [x, y, color]]) => `<g class="node ${state.selectedNode === name ? "active" : ""}" data-node="${name}" transform="translate(${x} ${y})"><circle r="${name === "Arun K" ? 48 : 38}" fill="${color}"></circle><text y="68" text-anchor="middle">${name}</text></g>`).join("")}
  </svg>`;
}

function alertsPage() {
  return `<section class="card"><div class="card-head"><h3>Early Warning Alerts</h3><span class="tag red">4 active</span></div><div class="card-pad alert-list">${alerts.map(([type, place, score, action, pri]) => `<article class="alert"><div class="toolbar"><strong>${type}</strong><span class="tag ${pri === "High" ? "red" : "gray"}">${pri} Priority</span></div><p>${place}</p><p><strong>Risk Score:</strong> ${score}</p><p class="muted">${action}</p></article>`).join("")}</div></section>`;
}

function reports() {
  const rows = [["Investigation Summary", "PDF", "Ready"], ["Crime Trend Report", "PDF / CSV", "Ready"], ["Suspect Report", "PDF", "Queued"], ["District Report", "CSV", "Ready"]];
  return `<section class="card"><div class="card-head"><h3>Reports</h3><button class="secondary-btn">Generate New Report</button></div><div class="card-pad"><table class="table"><thead><tr><th>Report</th><th>Export</th><th>Status</th><th></th></tr></thead><tbody>${rows.map(r => `<tr><td>${r[0]}</td><td>${r[1]}</td><td>${r[2]}</td><td><button class="secondary-btn">Download</button></td></tr>`).join("")}</tbody></table></div></section>`;
}

function settings() {
  return `<div class="grid two-col"><section class="card"><div class="card-head"><h3>Role Permissions</h3></div><div class="card-pad insight-list">${["Admin: user, data, model, report, and audit controls", "Investigation Officer: cases, FIR, assistant, search, and alerts", "Analyst: analytics, heatmap, prediction, network, and reports"].map(x => `<div class="insight">${x}</div>`).join("")}</div></section><section class="card"><div class="card-head"><h3>API Integration Placeholders</h3></div><div class="card-pad insight-list">${["FastAPI authentication", "PostgreSQL crime records", "Neo4j criminal graph", "FAISS vector retrieval", "Gemini generation", "Whisper speech-to-text"].map(x => `<div class="insight"><span class="tag">${x}</span></div>`).join("")}</div></section></div>`;
}

function bindEvents() {
  const login = document.getElementById("loginBtn");
  if (login) login.onclick = () => {
    state.role = document.getElementById("role").value;
    state.authenticated = true;
    render();
  };

  const logout = document.getElementById("logoutBtn");
  if (logout) logout.onclick = () => {
    state.authenticated = false;
    render();
  };

  const menu = document.getElementById("menuBtn");
  if (menu) menu.onclick = () => {
    state.sidebarOpen = !state.sidebarOpen;
    render();
  };

  document.querySelectorAll("[data-page]").forEach(btn => {
    btn.onclick = () => {
      state.page = btn.dataset.page;
      state.sidebarOpen = false;
      render();
    };
  });

  const send = document.getElementById("sendChat");
  if (send) send.onclick = addChat;
  const input = document.getElementById("chatText");
  if (input) input.onkeydown = e => {
    if (e.key === "Enter") addChat();
  };
  const voice = document.getElementById("voiceBtn");
  if (voice) voice.onclick = () => {
    state.messages.push({ from: "bot", text: "Voice input placeholder activated. In production this sends audio to Whisper speech-to-text before RAG retrieval." });
    render();
  };

  document.querySelectorAll("[data-node]").forEach(node => {
    node.onclick = () => {
      state.selectedNode = node.dataset.node;
      render();
    };
  });
}

function addChat() {
  const input = document.getElementById("chatText");
  const text = input.value.trim();
  if (!text) return;
  state.messages.push({ from: "user", text });
  state.messages.push({ from: "bot", text: "RAG retrieved matching FIRs, entities, and location scores. Summary: Bengaluru South shows elevated property-crime risk with repeat-offender overlap. Recommended action is focused evening patrol plus vehicle and phone correlation review." });
  render();
}

render();
