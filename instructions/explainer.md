# Product Concept & Architecture: TelematicsShield (Fleet Cyber-Physical Anomaly Engine)

## 1. The Business & Industry Problem

In commercial fleet logistics, electronic logging devices (ELDs) and telematics control units (TCUs) track vehicle diagnostics, driver hours of service (HOS), and real-time transit telemetry. A critical operational failure occurs when drivers or malicious third parties deploy inexpensive GPS jammers (often marketed as "privacy plugs") or software-based GNSS spoofers into the vehicle's OBD-II / J1939 diagnostic port.

* **Driver Motivations:** Drivers use these $30 auxiliary cigarette-lighter jammers to bypass mandatory FMCSA (Federal Motor Carrier Safety Administration) duty-hour compliance rules or hide unauthorized side hauls.
* **Organized Cargo Theft:** Cargo syndicates use software-defined radios (SDRs like HackRF) to create "telematics blackouts" or fake rest-stop fixes before intercepting high-value freight (pharmaceuticals, semiconductors, microelectronics).
* **FMS Software Blindspot:** Existing fleet management software platforms treat signal loss as an ordinary cellular dead zone. Dispatchers often realize the truck was diverted or compromised hours after the incident.

---

## 2. The Cyber-Physical Anomaly Architecture

TelematicsShield does not rely on traditional antivirus signatures. It mathematically cross-validates **Internal Physical Truth** against **External Navigation Truth**:

```
                  +----------------------------------------------+
                  | Commercial Class 8 Freight Transit Vehicle  |
                  +----------------------------------------------+
                         |                              |
         [ Internal Physical Truth ]             [ External Truth ]
         J1939 CAN Bus Wheel Ticks & RPM         GNSS Satellite Fix & HDOP
                         \                              /
                          v                            v
             +----------------------------------------------------+
             | TelematicsShield Kinematic Sanity Engine           |
             | -------------------------------------------------- |
             | 1. Discrepancy Rule: |Speed_OBD - Speed_GPS| > 15 |
             | 2. Impossible Travel: Haversine(P1, P2)/dt > 85mph |
             | 3. Dilution of Precision / Satellite Count Collapse|
             | 4. TCU Power Bus Voltage Drop / Tamper Detection   |
             +----------------------------------------------------+
                                      |
                                      v
             +----------------------------------------------------+
             | Dispatcher SOC & AI Threat Triaging Engine         |
             | -------------------------------------------------- |
             | - Plain-English Dispatcher Briefings & SOP Action  |
             | - Dual-Line Kinematic Time-Series (Recharts)       |
             | - Geospatial Tactical Radar & Incident Dossier CSV |
             +----------------------------------------------------+
```

### Heuristic Detection Rules:

1. **Kinematic Discrepancy (Jamming):**
   * Condition: $Speed_{OBD} > 35\text{ km/h}$ and $Speed_{GPS} < 5\text{ km/h}$ with $\text{RPM} > 900$.
   * Diagnosis: High-confidence L1 RF GPS Jamming device active in vehicle cabin.
2. **Impossible Travel / Synthetic Jump (Spoofing):**
   * Condition: $\Delta \text{Distance}_{\text{Haversine}} / \Delta t > 140\text{ km/h}$ with smooth linear odometer increments.
   * Diagnosis: Software-Defined Radio (SDR) false satellite coordinate injection.
3. **Power Interruption / Diagnostic Disconnect:**
   * Condition: Bus voltage drops below $8.0\text{V}$ while engine ignition state is `ON`.
   * Diagnosis: Physical OBD-II diagnostic dongle extraction or harness tamper.

---

## 3. UI Design System (Soft Editorial Aesthetic)

TelematicsShield strictly implements an organic, soft editorial aesthetic:
* **Palette:**
  * Background: Warm off-white (`#FAF8F5` / `#F5F2EC`).
  * Typography: Zero pure black. Headings rendered in elegant editorial serif (*Newsreader* / *Playfair*); body and metrics in high-legibility sans-serif (*Plus Jakarta Sans*); telemetry packets in monospace (*JetBrains Mono*).
  * Earthy Muted Accents: Muted sage green (`#43654C`, `#E6EEE7`) for safe baseline; terracotta/rust (`#C2593F`, `#FCF5F3`) for jamming; ochre/slate (`#C88332`, `#5F737E`) for spoofing and hardware alerts.
* **Geometries & Radii:** Large organic pill border radii (`rounded-2xl`, `rounded-3xl`).
* **Shadows:** Very soft, diffuse ambient shadows (`shadow-soft-sm`, `shadow-editorial-lg`).

---

## 4. Application Modules & Capabilities

1. **Header & Live Stream Engine:** J1939 real-time simulation stream with 1s/3s/5s tick rates, pause/resume, Learning Deck quick button, and fleet JSON export.
2. **Fleet Metrics KPI Bar:** Live counts of monitored vehicles, baseline safe assets, active RF jamming anomalies, GNSS spoofing incidents, and total dollar cargo at risk.
3. **Attack Simulator & Filter Lab:** Interactive controls for simulating Jamming, Spoofing, Port Disconnection, and resetting fleet baseline.
4. **Fleet Matrix:** High-density vehicle cards featuring dual-speed cross-verification gauges, driver/cargo metadata, and quick threat injection testing.
5. **Tactical Threat Radar:** Geospatial map visualizing vehicle positions across US freight corridors (I-70, I-80, I-95, I-65) with anomaly warning rings.
6. **Incident Feed:** Real-time log of flagged cyber-physical alerts, physical evidence breakdowns, and dispatcher standard operating procedure (SOP) guidance.
7. **Forensic Inspector Modal:** Dual-line Recharts Kinematic visualization ($Speed_{OBD}$ vs $Speed_{GPS}$), AI Threat Intelligence briefings, and CSV dossier export.
8. **Learning Deck & Systems Architecture (About Hub):** Comprehensive educational masterclass with 8 interactive sections (Business Problem Flow, SAE J1939 Domain Knowledge, 5-Stage Data Pipeline, Stakeholder Personas, $158K Consulting Valuation Table, College/Resume Differentiators, Accordion Vibe-Coding Prompt Runway with one-click copy buttons, and Future Enterprise Roadmap).