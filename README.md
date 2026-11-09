<div align="center">

# ⚡ Threatmap

**A real-time, hardware-accelerated 2D global cyber threat visualizer powered by live Open-Source Intelligence (OSINT).**

![Python](https://img.shields.io/badge/Python-3.11%2B-006FFF?style=for-the-badge&logo=python&logoColor=white)
![FastAPI](https://img.shields.io/badge/FastAPI-Async_WS-006FFF?style=for-the-badge&logo=fastapi&logoColor=white)
![D3.js](https://img.shields.io/badge/D3.js-Geo_Vector-006FFF?style=for-the-badge&logo=d3.js&logoColor=white)
![HTML5 Canvas](https://img.shields.io/badge/HTML5-60FPS_Canvas-006FFF?style=for-the-badge&logo=html5&logoColor=white)
![OSINT](https://img.shields.io/badge/OSINT-Live_Feeds-A855F7?style=for-the-badge)

</div>

---

### Overview
**Threatmap** is a dark-themed, tactical 2D cyber threat map built for Security Operations Center (SOC) wallboards, homelab displays, and real-time threat monitoring.

Out of the box, the application ingests **live Open-Source Intelligence (OSINT)** from **Abuse.ch Feodo Tracker**, **ThreatFox**, **URLhaus**, and **CINS Army**, geolocates active Botnet C2 servers, malware droppers, and reconnaissance scanners, and streams real-time ballistic trajectory arcs with labeled `SOURCE:` and `TARGET:` cities over WebSockets. Authenticated SOC operators can pin their own infrastructure IP addresses onto the map with custom category icons, receive flashing IP-based intrusion alarms, and toggle default feeds on/off or add their own custom threat feeds.

---

### Key Features
- **Unified Threat Intelligence Engine**:
  - Streams 4 built-in public OSINT feeds (**Feodo Tracker C2**, **Abuse.ch ThreatFox**, **Abuse.ch URLhaus**, and **CINS Army Badguys**) by default—whether signed in or not.
  - Operators can individually toggle any built-in default feed **ON/OFF** and add custom remote blocklists (`TXT`, `CSV`, `JSON`) or direct `IP:Port` indicators to blend feeds or isolate exclusively to custom SOC telemetry.
- **Monitored Infrastructure Nodes & IP-Based Intrusion Alarm**:
  - Pin custom IP addresses and geolocations (`AUTO-LOCATE IP` or manual coordinates) with 5 distinct Font Awesome pin categories (**Default City**, **SOC Core**, **Sensor**, **High Value**, **Honeypot**).
  - Includes a floating **Pinned Nodes Legend** on the map with a flashing **Intrusion Alarm** when any pinned IP is targeted, plus an **ONLY PINNED IPs** filter mode.
- **Interactive 60FPS Vector Cartography**:
  - Smooth cursor-centered **Zoom & Pan** (`1.0x` to `8.0x`) that keeps pins, labels, arcs, and borders crisp at `1:1` screen scale.
  - Progressive detail reveal that automatically displays smaller countries and microstates when zoomed in (`>= 1.45x`), plus a **BORDERS** toggle for thin white interior country borders.
- **Tactical Dossiers, Leaderboards & Packet Export**:
  - Dual **Top 10 Attacking Origins** & **Top 10 Targeted Nations** leaderboards.
  - Click any country to open the **Country Intelligence Dossier**, or click any live attack card to lock its trajectory on the map and inspect the **Attack Telemetry Dossier** with 1-click OSINT pivots (**VirusTotal**, **AbuseIPDB**, **Shodan**) and `JSON` / `CSV` capture export.

---

### Project Structure

```text
Threatmap/
├── backend/
│   ├── routes/
│   │   ├── auth.py                     # Authentication, profile, custom feeds & IP geolocation API
│   │   └── websocket.py                # Real-time WebSocket stream endpoint
│   ├── services/
│   │   ├── geolocation.py              # Batch IP geolocation & dynamic global target resolver
│   │   ├── osint_collector.py          # Unified default & custom OSINT feed ingestion worker
│   │   └── taxonomy.py                 # Malware taxonomy, MITRE/CVE enrichment & event builder
│   ├── config.py                       # Paths, default OSINT feed definitions & logging setup
│   ├── database.py                     # SQLite user, session, feed & location persistence
│   ├── main.py                         # FastAPI application entrypoint & static file mount
│   ├── models.py                       # Pydantic request validation schemas
│   ├── ws_manager.py                   # WebSocket connection & session manager
│   └── requirements.txt                # Python backend dependencies
├── frontend/
│   ├── css/
│   │   ├── style.css                   # Main stylesheet entry point (@import aggregator)
│   │   ├── variables.css               # Theme color tokens, global reset & keyframe animations
│   │   ├── header.css                  # Top telemetry HUD & hover-only operator profile menu
│   │   ├── sidebar-left.css            # Intrusion feed, controls, pinned legend & zoom HUD
│   │   ├── sidebar-right.css           # Top 10 leaderboards, country & attack dossiers
│   │   ├── modal.css                   # Shared form, tab & input styles
│   │   └── pages.css                   # Standalone Login & SOC Configuration subpage styles
│   ├── data/
│   │   ├── countries-110m.json         # Primary Natural Earth TopoJSON world dataset
│   │   └── countries-50m.json          # High-resolution dataset for microstates when zoomed in
│   ├── js/
│   │   ├── components/
│   │   │   ├── authController.js       # Session state & 5-option hover menu routing
│   │   │   ├── dossierController.js    # Country & attack dossiers, OSINT pivots & IOC copy
│   │   │   ├── feedController.js       # Live ticker, filter, search, pause & JSON/CSV export
│   │   │   ├── leaderboardController.js# Dual Top 10 leaderboards & localStorage stats
│   │   │   └── mapRenderer.js          # 2D vector map, zoom/pan, pin icons & ballistic arcs
│   │   ├── data/
│   │   │   └── countries.js            # ISO 3166-1 country lookup & microstate metadata
│   │   ├── services/
│   │   │   └── socketService.js        # WebSocket client & session synchronization
│   │   ├── utils/
│   │   │   ├── helpers.js              # Pin taxonomy, severity buckets, Bezier & Haversine math
│   │   │   └── partialLoader.js        # HTML partial template loader
│   │   ├── config.js                   # Frontend canvas, color & endpoint configuration
│   │   ├── main.js                     # Main ThreatMap application orchestrator
│   │   ├── login.js                    # Standalone Login / Register page controller
│   │   └── settings.js                 # Shared controller for operator, locations & feeds pages
│   ├── partials/
│   │   ├── header.html                 # Top telemetry HUD & hover-only operator menu
│   │   ├── sidebar-left.html           # Intrusion feed, pinned nodes legend & zoom controls
│   │   └── sidebar-right.html          # Dual Top 10 leaderboards & intelligence dossiers
│   ├── index.html                      # Main SOC Threat Map dashboard
│   ├── login.html                      # Dedicated Operator Login & Registration page
│   ├── operator.html                   # Dedicated Operator Settings (Avatar, Passkey, Map Prefs)
│   ├── locations.html                  # Dedicated Monitored Map Locations & Pinned IP Nodes page
│   ├── feeds.html                      # Dedicated Default & Custom Threat Feed Options page
│   └── settings.html                   # Smart redirect router to operator/locations/feeds pages
├── index.html                          # Root entry point (forwards to frontend/index.html)
├── .gitignore
└── README.md
```

---

### Installation & Quick Start

#### Prerequisites
- **Python 3.11+** installed (`python --version` or `python3 --version`)
- **Git** installed
- An active internet connection (used by the backend to pull live public OSINT feeds and batch-geolocate IPs via `ip-api.com`)

#### 1. Clone the Repository
```bash
git clone https://github.com/KevinDeVijlder/Threatmap.git
cd Threatmap
```

#### 2. Create & Activate the Python Virtual Environment
Move into the `backend` directory and create an isolated virtual environment:

**Windows (PowerShell):**
```powershell
cd backend
python -m venv venv
.\venv\Scripts\Activate.ps1
```
> *Note: If PowerShell blocks script execution, run `Set-ExecutionPolicy -Scope Process -ExecutionPolicy Bypass` first, or use Command Prompt (`.\venv\Scripts\activate.bat`).*

**Windows (Git Bash / UCRT64):**
```bash
cd backend
python -m venv venv
source venv/Scripts/activate
```

**Linux / macOS:**
```bash
cd backend
python3 -m venv venv
source venv/bin/activate
```

#### 3. Install Dependencies
With the virtual environment activated, install the required Python packages:
```bash
pip install -r requirements.txt
```

#### 4. Launch the Threatmap Server
Run the FastAPI server using Uvicorn from inside the `backend` folder:
```bash
python -m uvicorn main:app --host 0.0.0.0 --port 8000 --reload --reload-exclude "venv"
```
*(The SQLite database `backend/soc_matrix.db` is created and migrated automatically on first launch—no manual database setup is required.)*

#### 5. Open the Threat Map in Your Browser
FastAPI serves both the backend API/WebSocket stream and the static frontend application on port `8000`:
- **Main Threat Map Dashboard**: [http://localhost:8000/](http://localhost:8000/)
- **Operator Login / Register**: [http://localhost:8000/login.html](http://localhost:8000/login.html)
- **Operator Settings**: [http://localhost:8000/operator.html](http://localhost:8000/operator.html)
- **Monitored Map Locations**: [http://localhost:8000/locations.html](http://localhost:8000/locations.html)
- **Custom Feed Options**: [http://localhost:8000/feeds.html](http://localhost:8000/feeds.html)

---

### Roadmap
- [x] 2D Smooth Vector World Map with hover illumination, zoom/pan & progressive microstates
- [x] Ballistic Bézier trajectory arcs, impact shockwaves & severity-colored `SOURCE:` / `TARGET:` city badges
- [x] Live OSINT ingestion (**Feodo Tracker**, **ThreatFox**, **URLhaus**, **CINS Army**) with per-feed toggles & custom feed support
- [x] Dual Top 10 Attacking & Targeted Nations leaderboards with Country & Attack Telemetry Dossiers
- [x] SQLite authentication, custom operator avatars, 5-category pinned IP nodes & IP-based intrusion alarms
- [ ] Historical Attack Analytics: Server-side time-series retention & trend charts in SQLite
- [ ] Self-Hosted Firewall / SIEM Listener: Ingest live WAN drops & IDS/IPS alerts via Syslog/CEF (UniFi, pfSense, OPNsense, Suricata)
- [ ] Honeypot Webhook Integration: Native listener for Cowrie & T-Pot instances
- [ ] Containerization: Single-command `docker-compose.yml` deployment with Nginx reverse proxy

---

### License
Distributed under the MIT License. Built for cybersecurity enthusiasts, homelabbers, and SOC analysts.
