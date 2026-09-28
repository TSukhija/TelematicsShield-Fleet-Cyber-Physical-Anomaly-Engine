# TelematicsShield — Fleet Cyber-Physical Anomaly Engine

> Industrial cyber-physical security operations center (SOC) dashboard that mathematically cross-validates SAE J1939 powertrain CAN bus telemetry against GNSS fixes to detect GPS jamming, software-defined radio (SDR) spoofing, and unauthorized hardware tampering in real time.

---

## 🌐 Live GitHub Pages Demo
🔗 **[https://domainschool.github.io/TelematicsShield-Fleet-Cyber-Physical-Anomaly-Engine/](https://domainschool.github.io/TelematicsShield-Fleet-Cyber-Physical-Anomaly-Engine/)**

---

## 🎯 The Cyber-Physical Problem

In commercial freight logistics, electronic logging devices (ELDs) and telematics control units (TCUs) track vehicle diagnostics and driver hours of service (HOS). Drivers seeking to bypass mandatory FMCSA duty-hour rules often plug $30 auxiliary cigarette-lighter GPS jammers ("privacy plugs") into the cab, while organized cargo theft syndicates use Software-Defined Radios (SDRs like HackRF) to broadcast false satellite fixes.

Standard fleet management software (FMS) misdiagnoses these incidents as simple cellular dead zones. **TelematicsShield solves this by cross-validating *Internal Truth* (mechanical wheel ticks & RPM over J1939 CAN) against *External Truth* (GNSS satellite coordinates & HDOP).**

---

## ✨ Core Features & Modules

* **Real-Time Stream Ingestion Engine:** Simulates live J1939 telematics streams across 10 Class 8 commercial vehicles on major logistics corridors (I-70, I-80, I-95, I-65).
* **Kinematic Anomaly Scoring Rules:**
  * *Kinematic Discrepancy (GPS Jamming):* $|Speed_{wheel} - Speed_{GPS}| > 15 \text{ km/h}$ with $\text{RPM} > 900$.
  * *Impossible Travel (GNSS Spoofing):* $\text{Haversine}(P_1, P_2) / \Delta t > 140 \text{ km/h}$ with smooth linear odometer increments.
  * *Constellation Inconsistency:* Sudden collapse to 0 satellites or HDOP spike $> 5.0$.
  * *Diagnostic Port Disconnect:* Main bus voltage drop to backup battery reserve without ignition-off sequence.
* **Interactive Threat Injection Sandbox:** Test instantaneous RF jamming, SDR coordinate injection, diagnostic power tamper, and baseline fleet reset.
* **Tactical Geospatial Radar:** Interactive Leaflet map displaying active assets with real-time warning pulse rings on compromised vehicles.
* **Forensic Kinematic Inspector (Recharts):** Dual-line time-series speed divergence chart across the last 30 telemetry packets with highlighted anomaly delta zones.
* **AI Threat Intelligence & SOP Briefings:** Multi-provider LLM integration (OpenAI GPT-4o / Gemini) with domain-heuristic fallback synthesizing plain-English root causes and emergency dispatcher SOPs.
* **Forensic Evidence Dossier Export:** One-click CSV and JSON snapshot export for FMCSA compliance filing and insurance adjudication.
* **Educational Learning Deck & Systems Architecture:** Interactive masterclass with 8 detailed sections, commercial consulting valuation table ($158,000 breakdown), and the complete prompt runway with one-click copy buttons.

---

## 🎨 Soft Editorial Design System

* **Palette:** Warm off-white (`#FAF8F5` / `#F5F2EC`), creamy card surfaces (`#FFFFFF`, `#FDFBF7`), and deep charcoal text (`#23211E`, `#544E48`) — **zero pure black**.
* **Accents:** Muted sage green (`#43654C`), terracotta/rust (`#C2593F`), ochre (`#C88332`), and slate earth (`#5F737E`).
* **Typography:** Editorial serif headings (*Newsreader*) paired with clean geometric sans-serif (*Plus Jakarta Sans*) and monospaced telemetry fonts (*JetBrains Mono*).
* **Geometries:** Large pill border radii (`rounded-2xl`, `rounded-3xl`) with soft ambient shadows.

---

## 🛠️ Technology Stack

* **Framework:** React 18 + Vite (Strict TypeScript)
* **Styling:** Tailwind CSS (Custom Soft Editorial Theme)
* **Visualization:** Recharts (Time-Series Speed Delta Forensics)
* **Mapping:** Leaflet & React-Leaflet
* **Icons:** Lucide React
* **Package Manager:** `pnpm`
* **Deployment:** `gh-pages`

---

## 🚀 Local Development Setup

```bash
# Clone the repository
git clone https://github.com/domainschool/TelematicsShield-Fleet-Cyber-Physical-Anomaly-Engine.git
cd TelematicsShield-Fleet-Cyber-Physical-Anomaly-Engine

# Install dependencies using pnpm
pnpm install

# Start local development server
pnpm run dev

# Build production bundle
pnpm run build

# Deploy to GitHub Pages
pnpm run deploy
```

---

## 📄 License
MIT License. Built for advanced cyber-physical system defense education.
