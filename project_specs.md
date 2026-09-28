# Project Specifications: TelematicsShield (Fleet Cyber-Physical Anomaly Engine)

## 1. Executive Summary & Vision
**TelematicsShield** is an industrial cyber-physical fleet security operations center (SOC) and anomaly detection platform. It detects GPS jamming ("privacy plugs"), GNSS spoofing, impossible travel, and unauthorized telematics disconnects in commercial freight vehicles by mathematically cross-validating internal physical truths (CAN bus / J1939 wheel ticks, engine RPM, transmission speed) against external navigation truths (GNSS satellite coordinates, HDOP, satellite count).

---

## 2. Design System & Aesthetics (Soft Editorial Theme)
*Prioritized aesthetic requirements:*
* **Palette:**
  * Backgrounds: Warm off-white (`#FAFAF9` / `#F5F5F4`), card backgrounds in soft cream/white (`#FFFFFF`, `#FDFDFC`) with subtle warm border accents.
  * Typography & Ink: Deep charcoal (`#23211E`, `#2D2A26`) and espresso/dark brown (`#3E3834`, `#544E48`) — **zero pure black (`#000000`)**.
  * Accents & Status Indicators:
    * Muted Sage Green (`#4A6B53`, `#EBF2ED`) for "Normal / Healthy"
    * Muted Terracotta / Rust (`#C05638`, `#FDF1EC`) for "Jammed / Critical Anomalies"
    * Muted Slate / Ochre (`#5C6B73`, `#E28743`, `#F9F3EA`) for "Spoofed / Suspicious"
    * Warm Sand / Ash (`#8C827A`, `#F0EDE8`) for "Offline / Disconnected"
* **Borders & Radii:** Large pill and organic corner radii (`rounded-2xl`, `rounded-3xl` / `16px - 24px`), soft warm border strokes (`border-[#E7E5E4]`).
* **Shadows:** Very soft, diffuse, ambient shadows (e.g. `box-shadow: 0 10px 30px -5px rgba(45, 42, 38, 0.05), 0 4px 12px -2px rgba(45, 42, 38, 0.03)`).
* **Typography:**
  * Headings & Titles: Clean, elegant editorial serif font (e.g., *Newsreader* / *Playfair Display* / *Instrument Serif* / *Fraunces*).
  * Body & Telemetry Data: Highly legible geometric / humanist sans-serif (e.g., *Plus Jakarta Sans* / *Inter*) and monospace for telemetry packets (*JetBrains Mono* / *Fira Code*).

---

## 3. User Inputs & Interactions
The user (Fleet Dispatcher / SOC Analyst) can:
1. **Interactive Threat Simulator:**
   * Trigger instantaneous attacks: *Simulate GPS Jamming* (wheel speed > 55mph, GPS speed = 0, HDOP spike), *Simulate GNSS Spoofing* (instantaneous jump > 40 miles), *Simulate Port Disconnect / Power Cut* (telematics power dropped with engine running), and *Reset Fleet to Baseline*.
   * Inject custom telemetry parameters per vehicle (override wheel speed, inject synthetic lat/lng, adjust satellite counts).
2. **Filtering & Search:**
   * Filter vehicles by anomaly status (All, Normal, Jammed, Spoofed, Disconnected), risk score, cargo classification, and active logistics corridor.
   * Search by Vehicle ID, VIN, Driver Name, or Cargo Payload type.
3. **Forensic Inspection & Kinematics:**
   * Click any vehicle card or map marker to open the **Forensic Inspector Drawer / Modal**.
   * View live kinematic time-series telemetry (Wheel Speed vs. GNSS Speed, Engine RPM, Altitude, HDOP).
   * Scrub through the sliding 30-packet window with highlighted anomaly delta zones (> 10 mph discrepancy).
4. **AI Threat Intelligence & Dispatch Briefings:**
   * Request / view on-demand and real-time LLM-generated incident briefings explaining the cyber-physical root cause and actionable step-by-step dispatcher procedures (with fallback local rules engine if API keys are not supplied).
5. **Report Exporting & Forensics Data:**
   * Download generated incident reports (CSV telemetry logs + AI forensic analysis payload) for insurance, law enforcement, and compliance filings.
6. **Playback & Simulation Controls:**
   * Pause, resume, and adjust telematics tick rate (1s, 3s, 5s stream intervals).

---

## 4. Workflows & Architecture
1. **Telemetry Ingestion & Simulation Stream:**
   * Deterministic mock telemetry engine simulating 10+ commercial trucks traveling along realistic North American logistics corridors (e.g., I-80, I-95, I-70).
   * Sliding window buffer caching the last 30 telemetry events per vehicle.
2. **Kinematic Sanity & Anomaly Heuristic Engine:**
   * **Rule 1: Kinematic Discrepancy (Jamming):** $|Speed_{OBD} - Speed_{GPS}| > 15 \text{ mph}$ with $RPM > 900$.
   * **Rule 2: Impossible Travel (Spoofing):** $\text{Haversine}(P_t, P_{t-1}) / \Delta t > 85 \text{ mph}$.
   * **Rule 3: Heartbeat Dropout (Tampering):** Signal loss without `Engine_Off` / clean shutdown event.
   * **Rule 4: HDOP / Constellation Inconsistency:** Sudden satellite collapse to 0 or HDOP > 5.0 while moving.
3. **Interactive Operations Center UI:**
   * **Header:** SOC Status indicator, active threat counter, live streaming indicator, telemetry tick controller, and LLM triage mode status.
   * **Threat Grid / Fleet Overview:** Organic editorial cards with status badges, key metrics, and quick attack triggers.
   * **Interactive Threat Map:** Geospatial visualization (Leaflet/Mapbox-styled canvas or SVG interactive tactical map matching the soft organic palette) showing live vehicle markers, breadcrumb trails, and anomaly pulse rings.
   * **Forensics Modal (Recharts):** Dual-axis Kinematic Chart with `ReferenceArea` highlighting attack inception.
   * **AI Incident Briefing Drawer:** Structured dispatcher emergency guide with severity score, compliance flags, and downloadable evidence.

---

## 5. Technology Stack & Tools
* **Language & Framework:** Strict TypeScript, React 18 / Vite.
* **Styling & Design Tokens:** Tailwind CSS configured with custom warm editorial palette (`stone`/`sand`/`charcoal`/`terracotta`/`sage`), custom fonts, soft organic shadows, and rounded pill geometries.
* **Icons & Visuals:** `lucide-react`.
* **Data Visualization:** `recharts` for kinematic time-series forensic charts.
* **Geospatial & Maps:** `leaflet` + `react-leaflet` with custom muted soft map tiles / high-res styled vector map layer.
* **LLM Triaging Engine:** Multi-provider support (OpenAI / Gemini / Anthropic API endpoints via `.env` with comprehensive heuristic fallback when keys are absent).
* **State Management:** Custom React hooks (`useTelematicsStream`, `useAnomalyDetection`, `useFleetState`) with modular architecture.
* **Package Manager:** `pnpm` (strictly required).
* **Deployment:** `gh-pages` configured for automated Vite deployment to GitHub Pages.

---

## 6. Data Storage & Persistence
* **Development / Client Mode:** High-performance in-memory sliding-window circular buffer with `localStorage` snapshot persistence for offline incident replay.
* **Database Schema (Supabase/PostgreSQL ready):**
  * `vehicles`: (`id`, `vin`, `model`, `driver_name`, `cargo_type`, `cargo_value_usd`, `status`)
  * `telemetry_events`: (`event_id`, `vehicle_id`, `timestamp_utc`, `lat`, `long`, `speed_obd_kmh`, `speed_gps_kmh`, `engine_rpm`, `odometer_km`, `hdop`, `satellites_visible`, `power_volts`, `anomaly_flag`, `anomaly_type`)
  * `incidents`: (`incident_id`, `vehicle_id`, `timestamp`, `severity`, `threat_type`, `llm_summary`, `dispatcher_action_log`)

---

## 7. What "Done" Looks Like (Definition of Done)
1. Fully functioning Vite + React + Strict TypeScript application running locally with `pnpm`.
2. Stunning, cohesive soft editorial UI complying strictly with warm off-white tones, deep charcoal typography, serif headings, pill borders, and diffuse shadows.
3. Real-time streaming simulation with 10 commercial vehicles exhibiting realistic transit patterns and injected anomaly conditions.
4. Operational Threat Simulator allowing instant injection of Jamming, Spoofing, Power Tamper, and baseline reset.
5. Interactive Map showing real-time fleet positions and anomaly threat indicators.
6. Forensic Inspection Drawer with dual-line Kinematic Recharts visualization highlighting speed mismatch windows.
7. AI Threat Intelligence analysis banner providing human-readable incident summaries and dispatcher protocol steps.
8. Incident report CSV export working with full telemetry traces.
9. Zero TypeScript compiler errors, clean linting, and complete living documentation updated in `explainer.md`.
10. Explicit user confirmation requested before any deployment or git changes.
