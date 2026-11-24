<div align="center">

<img src="frontend/favicon.svg" alt="merid logo" width="110" />

# merid

**Real-Time Global Cyber Threat Map**

A sleek, dark-mode 2D telemetry dashboard for visualizing live OSINT threat streams, ballistic attack trajectories, and monitored infrastructure nodes.

[![Python](https://img.shields.io/badge/Python-3.11%2B-006FFF?logo=python&logoColor=white)](#)
[![FastAPI](https://img.shields.io/badge/FastAPI-Async_WS-38BDF8?logo=fastapi&logoColor=white)](#)
[![D3.js](https://img.shields.io/badge/D3.js-Geo_Vector-1D4ED8?logo=d3dotjs&logoColor=white)](#)
[![HTML5 Canvas](https://img.shields.io/badge/HTML5-60FPS_Canvas-0B1E40?logo=html5&logoColor=white)](#)
[![SQLite](https://img.shields.io/badge/SQLite-Local_DB-040d21?logo=sqlite&logoColor=38BDF8)](#)
[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](LICENSE)

</div>

---

## ✨ Overview

**merid** gives SOC analysts, homelabbers, and security enthusiasts a clean, wallboard-ready view of live global cyber threats. It continuously ingests live Open-Source Intelligence (OSINT) feeds alongside optional custom blocklists, geolocates active Command & Control (C2) and malware hosts, enriches events with MITRE ATT&CK and CVE taxonomy, and streams real-time ballistic trajectory arcs over WebSockets to a hardware-accelerated 2D vector canvas.

---

## 🌟 Key Features

- **Real-Time 2D Vector Map Canvas** — Hardware-accelerated HTML5 canvas powered by D3 Geo and TopoJSON (`countries-110m.json`), featuring zoom/pan controls, toggleable country borders, floating cursor country/coordinate HUDs, and ballistic Bézier arcs with impact shockwaves.
- **4 Built-In OSINT Feeds + Custom SOC Feeds**
  - 🛡️ **Abuse.ch Feodo Tracker** — Botnet Command & Control (C2) server blocklist.
  - 🦊 **Abuse.ch ThreatFox** — Recent malware and payload host indicators (IOCs).
  - 🔗 **Abuse.ch URLhaus** — Active malware distribution and botnet dropper servers.
  - 🔍 **CINS Army Badguys** — Verified reconnaissance scanners and brute-force hosts.
  - 📡 **Custom Threat Feeds** — Toggle any built-in feed on/off and add custom remote blocklists (`TXT`, `CSV`, `JSON`) or direct `IP:Port` indicators.
- **Pinned Infrastructure Nodes & Intrusion Alarm** — Pin custom IP addresses or coordinates onto the map with category icons (*City*, *SOC Core*, *Sensor*, *High Value*, *Honeypot*), isolate traffic targeting pinned IPs, and monitor an active intrusion alarm indicator.
- **Country & Attack Intelligence Dossiers** — Click any country for outbound/inbound volume, dominant malware, and primary vector stats, or select any live intrusion row to inspect full origin-to-target telemetry, MITRE ATT&CK IDs, CVEs, and copyable IOCs.
- **Dual Top 10 Leaderboards** — Live tracking for *Top 10 Attacking Nations* and *Top 10 Nations Under Attack* with client-side persistence.
- **Stream Controls & One-Click Export** — Pause/resume the live ticker, search across threats, IPs, ports, ASNs, and countries, filter by severity (`ALL`, `HIGH`, `MED`, `LOW`), and export captured packets as `.JSON` or `.CSV`.
- **Operator Profiles & Preferences** — Optional SQLite-backed operator accounts (`PBKDF2-SHA256`), custom profile avatars, and persistent border/telemetry preferences.

---

## 🚀 Getting Started (How to Launch)

### Prerequisites

- **Python** `3.11+` (with `pip` and `venv`)

### 1. Clone & Install Dependencies

From your workspace, clone the repository and set up the Python virtual environment inside `backend/`:

```bash
git clone https://github.com/KevinDeVijlder/Threatmap.git
cd Threatmap/backend

# Create virtual environment
python3 -m venv venv

# Activate virtual environment
source venv/bin/activate        # Linux / macOS
# source venv/Scripts/activate  # Windows (Git Bash / UCRT64)
# .\venv\Scripts\Activate.ps1   # Windows (PowerShell)

# Install Python dependencies
pip install -r requirements.txt
```

### 2. Launch the Application

Start the **FastAPI + WebSocket backend** (which also serves the static frontend directly):

```bash
python -m uvicorn main:app --host 0.0.0.0 --port 8000 --reload --reload-exclude "venv"
```

Once running:
- **merid Dashboard:** [http://localhost:8000](http://localhost:8000)
- **WebSocket Stream:** `ws://localhost:8000/ws`

> [!NOTE]
> The SQLite database (`backend/soc_matrix.db`) and all user, session, feed, and pinned location tables are initialized automatically on first launch by `backend/database.py`.

---

## 📦 Folder Structure

```text
Threatmap/
├── index.html                        # Root entry point (forwards to frontend/index.html)
├── favicon.png                       # PNG brand icon (512×512)
├── LICENSE                           # MIT License
├── backend/                          # Python + FastAPI OSINT engine & REST/WS API
│   ├── main.py                       # FastAPI application entrypoint (Port 8000)
│   ├── config.py                     # Paths, default OSINT feeds & logging setup
│   ├── database.py                   # SQLite user, session, feed & location persistence
│   ├── models.py                     # Pydantic request validation schemas
│   ├── ws_manager.py                 # WebSocket connection & feed mode manager
│   ├── requirements.txt              # Python dependencies
│   ├── routes/
│   │   ├── auth.py                   # Authentication, profile, feeds & locations REST API
│   │   └── websocket.py              # Real-time WebSocket stream endpoint (/ws)
│   └── services/
│       ├── geolocation.py            # Batch IP geolocation via ip-api.com & target resolver
│       ├── osint_collector.py        # Public & custom OSINT feed ingestion worker
│       └── taxonomy.py               # Malware taxonomy, MITRE/CVE enrichment & event builder
└── frontend/                         # Vanilla ES Modules + HTML5 Canvas + D3 Geo
    ├── index.html                    # Main merid global threat map dashboard
    ├── login.html                    # Operator login & registration page
    ├── operator.html                 # Operator identity, passkey & display settings
    ├── locations.html                # Pinned map locations & IP geolocation manager
    ├── feeds.html                    # Default & custom OSINT threat feed manager
    ├── settings.html                 # Legacy settings redirect router
    ├── favicon.svg                   # merid vector logo & favicon
    ├── favicon.png                   # PNG favicon fallback (512×512)
    ├── data/
    │   └── countries-110m.json       # Natural Earth TopoJSON vector world dataset
    ├── partials/
    │   ├── header.html               # Top brand pill, telemetry HUD & operator menu
    │   ├── sidebar-left.html         # Live intrusion ticker, search, filters & zoom controls
    │   └── sidebar-right.html        # Dual Top 10 leaderboards & intelligence dossiers
    ├── css/
    │   ├── style.css                 # Main stylesheet aggregator (@import)
    │   ├── variables.css             # Theme tokens (#040d21 / #006FFF) & keyframe animations
    │   ├── header.css                # Brand pill, telemetry HUD & operator dropdown
    │   ├── sidebar-left.css          # Intrusion ticker, controls, pinned legend & zoom bar
    │   ├── sidebar-right.css         # Top 10 leaderboards, country & attack dossiers
    │   ├── modal.css                 # Shared form, tab & card input styles
    │   └── pages.css                 # Standalone subpage navigation & configuration cards
    └── js/
        ├── main.js                   # Main application orchestrator
        ├── config.js                 # Canvas margins, map colors, severity palette & endpoints
        ├── login.js                  # Login & registration page controller
        ├── settings.js               # Operator, locations & feeds subpage controller
        ├── data/
        │   └── countries.js          # ISO 3166-1 country lookup & metadata resolver
        ├── services/
        │   └── socketService.js      # WebSocket client & auth state synchronization
        ├── utils/
        │   ├── helpers.js            # Severity buckets, Bézier math & Haversine utilities
        │   └── partialLoader.js      # HTML partial template loader
        └── components/
            ├── authController.js     # Session state, HUD labels & subpage navigation
            ├── dossierController.js  # Country & attack dossiers, OSINT pivots & IOC copy
            ├── feedController.js     # Live ticker, filters, search, pause & JSON/CSV export
            ├── leaderboardController.js # Dual Top 10 leaderboards & localStorage stats
            └── mapRenderer.js        # 2D vector map, pinned node icons & ballistic arcs
```

---

## 🛠 Tech Stack

| Layer | Technology | Purpose |
| :--- | :--- | :--- |
| **Frontend** | Vanilla ES Modules, HTML5 Canvas, D3.js v7, TopoJSON | Hardware-accelerated 2D vector cartography and 60 FPS trajectory rendering |
| **UI & Styling** | Modular CSS3, Font Awesome 6, JetBrains Mono & Geometric Sans | Deep ocean navy (`#040d21`) & electric blue (`#006FFF`) tactical HUD |
| **Backend** | Python 3.11+, FastAPI, Uvicorn, HTTPX, WebSockets | Async OSINT feed ingestion, REST endpoints, and live WebSocket streaming |
| **Database** | SQLite (`sqlite3`) | Zero-configuration local storage for operators, sessions, custom feeds, and pinned nodes |

---

## 📝 License

This project is licensed under the **MIT License** — see the [LICENSE](LICENSE) file for details.
