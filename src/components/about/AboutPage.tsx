import React, { useState } from 'react';
import { 
  Compass, 
  Lightbulb, 
  Layers, 
  Users, 
  DollarSign, 
  Briefcase, 
  Code2, 
  Sparkles, 
  Copy, 
  Check, 
  ChevronDown, 
  ChevronUp, 
  HelpCircle,
  Lock
} from 'lucide-react';

interface PromptItem {
  id: string;
  number: string;
  tier: string;
  title: string;
  desc: string;
  prompt: string;
}

const PROMPT_RUNWAY: PromptItem[] = [
  {
    id: 'p1',
    number: '1.1',
    tier: 'Tier 1: MVP 1 (Zero-Config Setups & Mock Data)',
    title: 'Prompt 1: Project Initialization & UI Scaffold',
    desc: 'Initialize the project layout with header, navigation, and security operations center styling.',
    prompt: `Role: You are an expert front-end engineer building a React-based fleet security operations center (SOC) dashboard called TelematicsShield.
Task: Initialize the project using Vite, Tailwind CSS, Lucide React icons, and Shadcn UI components.
Requirements: 
- Create a modern, high-density operations center layout with a sidebar navigation (Dashboard, Threat Map, Incidents, Settings) and a main content area.
- Use a maximum width container for the main content.
- Include a top header with a mock user profile and a status badge indicating "System Normal".
- Do not connect to any external APIs. Use dummy placeholder text for now.
- Ensure the layout is responsive and cleanly styled using a dark-slate color palette to mimic a security center.`
  },
  {
    id: 'p2',
    number: '1.2',
    tier: 'Tier 1: MVP 1 (Zero-Config Setups & Mock Data)',
    title: 'Prompt 2: Local Mock Data & State Management',
    desc: 'Define strict Vehicle interfaces and seed 10 commercial vehicles with normal and anomalous states.',
    prompt: `Task: Create a robust local state for our fleet telemetry using a mock data array.
Requirements:
1. Define a Vehicle TypeScript interface with fields: id, name, status ('Normal', 'Jammed', 'Spoofed', 'Offline'), speed_gps (mph), speed_obd (mph), latitude, and longitude.
2. Generate an array of 10 mock vehicles. Set 8 to 'Normal', 1 to 'Jammed' (GPS speed is 0, OBD speed is 65mph), and 1 to 'Spoofed' (coordinates jumping erratically).
3. Build a "Fleet Status Grid" component to display these vehicles using Tailwind cards.
4. Color-code the cards based on status: Green border for Normal, pulsing Red border for Jammed/Spoofed, Gray for Offline.
5. Use React useState to hold the data and render it in the main content area.`
  },
  {
    id: 'p3',
    number: '1.3',
    tier: 'Tier 1: MVP 1 (Zero-Config Setups & Mock Data)',
    title: 'Prompt 3: Immediate State Changes & Interaction',
    desc: 'Build the Threat Simulation Control Panel for Jamming, Spoofing, and Baseline Reset.',
    prompt: `Task: Add interactive UI elements to test anomaly logic and state changes instantly.
Requirements:
1. Above the Fleet Status Grid, add a control panel with three action buttons: "Simulate Jamming Attack", "Simulate Spoofing", and "Reset Fleet".
2. Write functions to update the local state when these buttons are clicked:
   - "Simulate Jamming": Selects a random 'Normal' vehicle, changes status to 'Jammed', and alters its GPS speed to 0 while keeping OBD speed high.
   - "Simulate Spoofing": Selects a random 'Normal' vehicle, changes status to 'Spoofed', and dramatically shifts its lat/long coordinates.
   - "Reset Fleet": Returns all vehicles to the 'Normal' baseline state.
3. Ensure the UI cards instantly re-render to reflect the new state, flashing a red border using Tailwind transition effects when an anomaly occurs.`
  },
  {
    id: 'p4',
    number: '2.1',
    tier: 'Tier 2: MVP 2 (Async Streams & LLM Integration)',
    title: 'Prompt 4: Asynchronous Data Streams & Loading Skeletons',
    desc: 'Simulate live J1939 telematics stream packets with dynamic interval subscriptions.',
    prompt: `Task: Upgrade the static mock data to an asynchronous data stream simulating live J1939 telematics packets.
Requirements:
1. Create a mock service hook useTelematicsStream.ts with a setInterval that emits a new telemetry JSON packet every 3 seconds for the fleet.
2. Introduce an asynchronous useEffect hook to ingest this stream into the React state, updating speeds and coordinates dynamically.
3. While the initial connection is "establishing" (first 2 seconds of the app loading), display Shadcn UI loading skeletons in a grid instead of the fleet cards.
4. Add a connection status indicator in the top header (Connecting... -> Live Streaming (green dot)).`
  },
  {
    id: 'p5',
    number: '2.2',
    tier: 'Tier 2: MVP 2 (Async Streams & LLM Integration)',
    title: 'Prompt 5: LLM Threat Triaging Integration',
    desc: 'Integrate LLM API to generate plain-English dispatcher briefings and emergency SOP actions.',
    prompt: `Task: Integrate a large language model to generate plain-English dispatcher briefings when an anomaly is detected.
Requirements:
1. Set up an asynchronous server-side utility function (or Next.js API route if using a meta-framework) that accepts a flagged telemetry packet (e.g., GPS speed vs OBD mismatch).
2. Configure it to use an environment variable process.env.OPENAI_API_KEY (or GEMINI_API_KEY). Ensure it fails gracefully if the key is missing.
3. The prompt to the LLM should be: "Analyze this commercial vehicle telemetry JSON. The physical wheel speed does not match the GPS speed. Explain in one short, urgent sentence why this indicates a cyber-physical anomaly (like signal jamming) and what the dispatcher should do next."
4. When a vehicle enters the 'Jammed' or 'Spoofed' state, call this function and display the LLM's response in a "Threat Intelligence" alert banner on the affected vehicle's detail card.`
  },
  {
    id: 'p6',
    number: '3.1',
    tier: 'Tier 3: Scaling for Enterprises & Forensics',
    title: 'Prompt 6: Persistent Database Layer (Supabase / Postgres)',
    desc: 'Design relational schemas for vehicles & telemetry events with Realtime WebSocket channels.',
    prompt: `Task: Migrate the state management to a persistent Supabase PostgreSQL backend.
Requirements:
1. Provide the SQL schema to create two tables: vehicles and telemetry_events. Include columns for vehicle_id, timestamp, speed_gps, speed_obd, lat, long, and anomaly_flag.
2. Write the exact fetching logic using the @supabase/supabase-js client to pull initial vehicle states on load.
3. Replace the local setInterval mock stream with a Supabase Realtime subscription (.channel('custom-all-channel')) listening for inserts on the telemetry_events table to update the UI live.
4. Ensure row-level security (RLS) policies are defined in the SQL snippet so only authenticated users with a 'dispatcher' role can select data.`
  },
  {
    id: 'p7',
    number: '3.2',
    tier: 'Tier 3: Scaling for Enterprises & Forensics',
    title: 'Prompt 7: Advanced Data Visualization (Recharts Kinematic Chart)',
    desc: 'Render responsive dual-line time-series forensic charts with highlighted speed divergence windows.',
    prompt: `Task: Implement a kinematic anomaly detection chart using Recharts for forensic analysis.
Requirements:
1. Create a new component KinematicChart.tsx that appears when a dispatcher clicks on a specific flagged vehicle to view its details.
2. Use the Recharts library to render a responsive dual-line time-series chart mapping the last 30 telemetry events.
3. Line 1: speed_gps (Blue). Line 2: speed_obd (Orange). Use the X-axis for timestamps.
4. Add a Recharts ReferenceArea or custom tooltip logic to highlight the exact timeframe on the chart where the delta between the two speeds exceeds 10mph, clearly visualizing the exact moment the GPS jamming attack began.`
  },
  {
    id: 'p8',
    number: '3.3',
    tier: 'Tier 3: Scaling for Enterprises & Forensics',
    title: 'Prompt 8: Middleware Route Guards & Advanced UX Export',
    desc: 'Implement token security, theme preferences, and downloadable CSV incident dossiers.',
    prompt: `Task: Finalize the application with enterprise-grade routing, security, and UX enhancements.
Requirements:
1. Implement a secure middleware route guard that checks for a valid authentication token. Redirect unauthenticated users attempting to access /dashboard back to a /login page.
2. Add a unified Dark Mode/Light Mode toggle in the top header. Use a provider to save the user's preference to localStorage and apply a dark class to the HTML root element.
3. Include an "Export Incident Report" button on the vehicle detail view. When clicked, it should format the vehicle's recent telemetry array (from Recharts) and the LLM briefing into a downloadable CSV file using a Blob and trigger a local browser download.`
  }
];

export const AboutPage: React.FC = () => {
  const [activeTab, setActiveTab] = useState<
    'problem' | 'domain' | 'pipeline' | 'stakeholders' | 'consulting' | 'resume' | 'prompts' | 'enhancements'
  >('problem');

  const [expandedPromptId, setExpandedPromptId] = useState<string>('p1');
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const handleCopy = (id: string, text: string) => {
    navigator.clipboard.writeText(text);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2500);
  };

  const togglePrompt = (id: string) => {
    setExpandedPromptId((prev) => (prev === id ? '' : id));
  };

  const navItems = [
    { id: 'problem', label: '1. Problem & Core Concept', icon: Compass },
    { id: 'domain', label: '2. Required Domain Knowledge', icon: Lightbulb },
    { id: 'pipeline', label: '3. Data Pipeline & Architecture', icon: Layers },
    { id: 'stakeholders', label: '4. Stakeholders & Personas', icon: Users },
    { id: 'consulting', label: '5. Commercial Valuations', icon: DollarSign },
    { id: 'resume', label: '6. College & Resume Strategy', icon: Briefcase },
    { id: 'prompts', label: '7. AI Vibe-Coding Prompts', icon: Code2 },
    { id: 'enhancements', label: '8. Further Enhancements', icon: Sparkles },
  ] as const;

  return (
    <div className="bg-editorial-surface rounded-3xl border border-editorial-border shadow-soft-sm overflow-hidden mb-8">
      {/* Top Deck Banner */}
      <div className="px-6 py-4 border-b border-editorial-border bg-editorial-surface-warm flex items-center justify-between">
        <div className="flex items-center space-x-2.5">
          <div className="p-1.5 rounded-xl bg-sage-100 text-sage-800 border border-sage-200">
            <HelpCircle className="w-4 h-4" />
          </div>
          <div>
            <h2 className="font-serif font-bold text-sm tracking-wide uppercase text-editorial-ink">
              TelematicsShield Learning Deck & Systems Architecture
            </h2>
          </div>
        </div>
        <span className="text-[11px] font-mono text-editorial-ink-muted bg-editorial-surface px-2.5 py-1 rounded-full border border-editorial-border">
          Cyber-Physical Anomaly Engine
        </span>
      </div>

      {/* Main Two-Column Layout */}
      <div className="flex flex-col lg:flex-row min-h-[640px]">
        {/* Left Sidebar Navigation */}
        <div className="w-full lg:w-72 bg-editorial-surface-warm/60 border-r border-editorial-border p-4 space-y-1.5 shrink-0">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => setActiveTab(item.id)}
                className={`w-full flex items-center space-x-3 px-3.5 py-2.5 rounded-2xl text-xs font-semibold transition-all text-left ${
                  isActive
                    ? 'bg-editorial-ink text-editorial-surface shadow-soft-xs font-bold'
                    : 'bg-editorial-surface hover:bg-editorial-surface-muted text-editorial-ink-secondary border border-editorial-border-subtle'
                }`}
              >
                <Icon className={`w-4 h-4 shrink-0 ${isActive ? 'text-editorial-surface' : 'text-editorial-ink-muted'}`} />
                <span className="truncate">{item.label}</span>
              </button>
            );
          })}
        </div>

        {/* Right Content Canvas */}
        <div className="flex-1 p-6 sm:p-8 overflow-y-auto max-h-[800px] bg-editorial-surface">
          {/* TAB 1: Problem & Core Concept */}
          {activeTab === 'problem' && (
            <div className="space-y-6 animate-in fade-in duration-200">
              <div className="flex items-center space-x-2.5 text-editorial-ink pb-2 border-b border-editorial-border-subtle">
                <Compass className="w-5 h-5 text-terracotta-600" />
                <h3 className="text-xl font-serif font-bold">
                  The Business Problem: Preventing Telematics Blackouts & Cargo Hijacking
                </h3>
              </div>

              <p className="text-xs sm:text-sm text-editorial-ink-secondary leading-relaxed font-sans">
                Commercial logistics carriers, cold-chain pharmaceutical shippers, and microelectronics freight operators lose billions of dollars annually due to unauthorized GPS jammers ("privacy plugs") and Software-Defined Radio (SDR) satellite spoofers that blind fleet tracking software.
              </p>

              {/* Problem Flow Diagram Pill Box */}
              <div className="bg-editorial-surface-warm p-5 rounded-2xl border border-editorial-border-subtle space-y-3">
                <span className="text-[11px] font-mono font-semibold uppercase tracking-wider text-editorial-ink-muted">
                  The Critical Threat Breakdown Flow:
                </span>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 items-center text-center text-xs">
                  <div className="p-3.5 rounded-2xl bg-terracotta-50 border border-terracotta-200 text-terracotta-800 font-semibold">
                    1. RF Jammer Deployed in 12V Aux Port
                  </div>
                  <div className="p-3.5 rounded-2xl bg-ochre-50 border border-ochre-200 text-ochre-800 font-semibold">
                    2. GNSS Speed Pinned to 0 / Frozen Fix
                  </div>
                  <div className="p-3.5 rounded-2xl bg-terracotta-100 border border-terracotta-300 text-terracotta-900 font-bold">
                    3. Undetected Cargo Theft & Diversion
                  </div>
                </div>
              </div>

              <div className="space-y-3 text-xs text-editorial-ink-secondary leading-relaxed">
                <p>
                  Under <strong>FMCSA (Federal Motor Carrier Safety Administration) 49 CFR Part 395</strong> regulations, commercial drivers face strict maximum Hours of Service (HOS) caps. Some drivers deploy $30 cigarette-lighter GPS jammers to mask illegal overtime driving or unauthorized side hauls.
                </p>
                <p>
                  Organized crime syndicates use Software-Defined Radios (like HackRF) to inject synthetic satellite coordinates, making dispatchers believe a $1,500,000 load of semiconductors is parked safely at a rest stop while it is diverted into an unmonitored warehouse.
                </p>
                <div className="p-4 rounded-2xl bg-sage-50 border border-sage-200 text-sage-900">
                  <strong>The TelematicsShield Solution:</strong> By cross-validating <em>Internal Truth</em> (powertrain J1939 wheel ticks and RPM) against <em>External Truth</em> (satellite fixes), our kinematic engine detects RF jamming within 3 seconds, eliminating telematics blackouts before cargo is lost.
                </div>
              </div>
            </div>
          )}

          {/* TAB 2: Required Domain Knowledge */}
          {activeTab === 'domain' && (
            <div className="space-y-6 animate-in fade-in duration-200">
              <div className="flex items-center space-x-2.5 text-editorial-ink pb-2 border-b border-editorial-border-subtle">
                <Lightbulb className="w-5 h-5 text-ochre-600" />
                <h3 className="text-xl font-serif font-bold">
                  Essential Domain Knowledge & Technical Key Terms
                </h3>
              </div>

              <p className="text-xs text-editorial-ink-secondary leading-relaxed">
                To engineer cyber-physical fleet security platforms, engineers must master the interface between heavy-duty automotive networks, satellite navigation physics, and time-series mathematics:
              </p>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="p-4 rounded-2xl bg-editorial-surface-warm border border-editorial-border-subtle space-y-1.5">
                  <h4 className="font-serif font-bold text-sm text-editorial-ink flex items-center gap-1.5">
                    <span className="w-2 h-2 rounded-full bg-sage-600"></span>
                    SAE J1939 CAN Bus Protocol
                  </h4>
                  <p className="text-xs text-editorial-ink-secondary leading-relaxed">
                    The standard in-vehicle Controller Area Network (CAN) bus protocol for heavy Class 8 commercial diesel and electric trucks. Broadcasts unalterable physical wheel rotation pulses, engine RPM, and odometer increments.
                  </p>
                </div>

                <div className="p-4 rounded-2xl bg-editorial-surface-warm border border-editorial-border-subtle space-y-1.5">
                  <h4 className="font-serif font-bold text-sm text-editorial-ink flex items-center gap-1.5">
                    <span className="w-2 h-2 rounded-full bg-sage-600"></span>
                    Internal Truth vs. External Truth
                  </h4>
                  <p className="text-xs text-editorial-ink-secondary leading-relaxed">
                    <strong>Internal Truth:</strong> Physical mechanics (wheel ticks, engine output shaft speed) that cannot be altered over the air. <br />
                    <strong>External Truth:</strong> RF navigation fixes (GNSS coordinates, satellite signals) vulnerable to interference.
                  </p>
                </div>

                <div className="p-4 rounded-2xl bg-editorial-surface-warm border border-editorial-border-subtle space-y-1.5">
                  <h4 className="font-serif font-bold text-sm text-editorial-ink flex items-center gap-1.5">
                    <span className="w-2 h-2 rounded-full bg-terracotta-600"></span>
                    Kinematic Discrepancy Rule
                  </h4>
                  <p className="text-xs text-editorial-ink-secondary leading-relaxed">
                    Condition: $|Speed_{'{'}wheel{'}'} - Speed_{'{'}GPS{'}'}| &gt; 15 km/h with RPM &gt; 900. Physical wheels are spinning at highway velocity while satellite receivers report zero.
                  </p>
                </div>

                <div className="p-4 rounded-2xl bg-editorial-surface-warm border border-editorial-border-subtle space-y-1.5">
                  <h4 className="font-serif font-bold text-sm text-editorial-ink flex items-center gap-1.5">
                    <span className="w-2 h-2 rounded-full bg-ochre-600"></span>
                    Impossible Travel (Haversine Delta)
                  </h4>
                  <p className="text-xs text-editorial-ink-secondary leading-relaxed">
                    Using the spherical Haversine formula to compute instantaneous velocity (Δdistance / Δtime). Displacements exceeding mechanical limits (&gt; 140 km/h) expose synthetic orbital coordinate injection.
                  </p>
                </div>

                <div className="p-4 rounded-2xl bg-editorial-surface-warm border border-editorial-border-subtle space-y-1.5">
                  <h4 className="font-serif font-bold text-sm text-editorial-ink flex items-center gap-1.5">
                    <span className="w-2 h-2 rounded-full bg-slateearth-600"></span>
                    HDOP & Constellation Collapse
                  </h4>
                  <p className="text-xs text-editorial-ink-secondary leading-relaxed">
                    Horizontal Dilution of Precision (HDOP). Healthy locks range from 1.0–1.5. An abrupt spike to HDOP &gt; 5.0 or 0 visible satellites while driving confirms localized RF jamming.
                  </p>
                </div>

                <div className="p-4 rounded-2xl bg-editorial-surface-warm border border-editorial-border-subtle space-y-1.5">
                  <h4 className="font-serif font-bold text-sm text-editorial-ink flex items-center gap-1.5">
                    <span className="w-2 h-2 rounded-full bg-editorial-ink"></span>
                    TCU / ELD Hardware Tampering
                  </h4>
                  <p className="text-xs text-editorial-ink-secondary leading-relaxed">
                    Telematics Control Units (TCUs) draw 12V/24V from the diagnostic harness. Sudden voltage collapse to backup battery without an engine-off packet triggers a hardware tampering alert.
                  </p>
                </div>
              </div>
            </div>
          )}

          {/* TAB 3: Data Pipeline & Architecture */}
          {activeTab === 'pipeline' && (
            <div className="space-y-6 animate-in fade-in duration-200">
              <div className="flex items-center space-x-2.5 text-editorial-ink pb-2 border-b border-editorial-border-subtle">
                <Layers className="w-5 h-5 text-editorial-ink" />
                <h3 className="text-xl font-serif font-bold">
                  Data Pipeline, Joins & System Architecture
                </h3>
              </div>

              <div className="space-y-3.5">
                {[
                  {
                    step: 'Stage 1',
                    title: 'Edge Ingestion: High-Frequency CAN Telemetry Packets',
                    desc: 'Onboard TCUs collect physical J1939 CAN frames (wheel speed, RPM, odometer, fuel) and GNSS fixes (lat, lng, HDOP, satellites) streaming over cellular MQTT / JSON.',
                    tag: 'SAE J1939 CAN'
                  },
                  {
                    step: 'Stage 2',
                    title: 'Sliding Window Buffer & State Synchronization',
                    desc: 'React state engine retains the last 30 time-series packets per vehicle to calculate velocity gradients, acceleration curves, and rolling moving averages.',
                    tag: '30-Packet Buffer'
                  },
                  {
                    step: 'Stage 3',
                    title: 'Kinematic Discrepancy & Heuristic Scoring Engine',
                    desc: 'Applies multi-variable sanity checks: Speed delta > 15 km/h, Haversine impossible travel speed, HDOP spikes, and main power bus collapse.',
                    tag: 'Kinematic Math'
                  },
                  {
                    step: 'Stage 4',
                    title: 'AI Threat Intelligence & SOP Briefing Generator',
                    desc: 'Synthesizes plain-English dispatcher briefings explaining physical discrepancies and actionable SOP steps via OpenAI GPT-4o / Gemini or offline heuristics.',
                    tag: 'AI Dispatch Briefing'
                  },
                  {
                    step: 'Stage 5',
                    title: 'SOC Operations Center UI & Forensic Export',
                    desc: 'Interactive Leaflet Tactical Radar, dual-line Recharts speed divergence charts, real-time alert feed, and one-click downloadable CSV evidence dossiers.',
                    tag: 'Recharts & Leaflet'
                  }
                ].map((item, idx) => (
                  <div key={idx} className="p-4 rounded-2xl bg-editorial-surface-warm border border-editorial-border-subtle flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                    <div className="flex items-start space-x-3">
                      <span className="font-mono text-xs font-bold text-editorial-ink-muted px-2 py-1 rounded bg-editorial-surface border border-editorial-border">
                        {item.step}
                      </span>
                      <div>
                        <h4 className="font-serif font-bold text-sm text-editorial-ink">{item.title}</h4>
                        <p className="text-xs text-editorial-ink-secondary mt-0.5">{item.desc}</p>
                      </div>
                    </div>
                    <span className="text-[11px] font-mono font-semibold px-2.5 py-1 rounded-full bg-editorial-surface text-editorial-ink-secondary border border-editorial-border shrink-0">
                      {item.tag}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* TAB 4: Stakeholders & Personas */}
          {activeTab === 'stakeholders' && (
            <div className="space-y-6 animate-in fade-in duration-200">
              <div className="flex items-center space-x-2.5 text-editorial-ink pb-2 border-b border-editorial-border-subtle">
                <Users className="w-5 h-5 text-slateearth-600" />
                <h3 className="text-xl font-serif font-bold">
                  Stakeholders & User Personas
                </h3>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="p-5 rounded-2xl bg-editorial-surface-warm border border-editorial-border-subtle space-y-2">
                  <div className="flex justify-between items-center">
                    <h4 className="font-serif font-bold text-base text-editorial-ink">Fleet Operations Dispatcher</h4>
                    <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-sage-100 text-sage-800">Daily User</span>
                  </div>
                  <p className="text-xs text-editorial-ink-secondary leading-relaxed">
                    Uses the dashboard in real-time to monitor active commercial transits. Follows AI-generated emergency SOP steps to contact drivers, verify safety, and initiate cellular tower trilateration when jamming occurs.
                  </p>
                </div>

                <div className="p-5 rounded-2xl bg-editorial-surface-warm border border-editorial-border-subtle space-y-2">
                  <div className="flex justify-between items-center">
                    <h4 className="font-serif font-bold text-base text-editorial-ink">Cyber-Physical Forensic Analyst</h4>
                    <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-terracotta-100 text-terracotta-800">SOC Investigator</span>
                  </div>
                  <p className="text-xs text-editorial-ink-secondary leading-relaxed">
                    Audits time-series speed curves via Recharts, inspects raw J1939 CAN frames, and confirms whether an incident was caused by an L1 privacy plug or an external SDR spoofer.
                  </p>
                </div>

                <div className="p-5 rounded-2xl bg-editorial-surface-warm border border-editorial-border-subtle space-y-2">
                  <div className="flex justify-between items-center">
                    <h4 className="font-serif font-bold text-base text-editorial-ink">DOT & Compliance Auditor</h4>
                    <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-ochre-100 text-ochre-800">Regulatory</span>
                  </div>
                  <p className="text-xs text-editorial-ink-secondary leading-relaxed">
                    Exports CSV incident dossiers to verify whether missing ELD logs were caused by driver tampering or technical malfunction under FMCSA 49 CFR Part 395 rules.
                  </p>
                </div>

                <div className="p-5 rounded-2xl bg-editorial-surface-warm border border-editorial-border-subtle space-y-2">
                  <div className="flex justify-between items-center">
                    <h4 className="font-serif font-bold text-base text-editorial-ink">Freight Insurance & Law Enforcement</h4>
                    <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-slateearth-100 text-slateearth-800">Claims & Recovery</span>
                  </div>
                  <p className="text-xs text-editorial-ink-secondary leading-relaxed">
                    Adjudicates high-value freight theft claims with indisputable physical telemetry proof and coordinates rapid highway patrol recovery intercepts.
                  </p>
                </div>
              </div>
            </div>
          )}

          {/* TAB 5: Commercial Valuations */}
          {activeTab === 'consulting' && (
            <div className="space-y-6 animate-in fade-in duration-200">
              <div className="flex items-center space-x-2.5 text-editorial-ink pb-2 border-b border-editorial-border-subtle">
                <DollarSign className="w-5 h-5 text-sage-600" />
                <h3 className="text-xl font-serif font-bold">
                  Commercial Enterprise Consulting Valuation
                </h3>
              </div>

              <p className="text-xs text-editorial-ink-secondary leading-relaxed">
                What a top-tier cybersecurity and enterprise IoT consulting firm (e.g. Accenture, Deloitte Cyber, Slalom) would quote to design, architect, build, and deploy this cyber-physical fleet SOC platform:
              </p>

              <div className="overflow-x-auto">
                <table className="w-full text-xs text-left">
                  <thead className="bg-editorial-surface-warm font-mono uppercase text-editorial-ink-muted border-y border-editorial-border">
                    <tr>
                      <th className="py-2.5 px-3">Workstream</th>
                      <th className="py-2.5 px-3">Scope Description</th>
                      <th className="py-2.5 px-3">Timeline</th>
                      <th className="py-2.5 px-3 text-right">Consulting Quote</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-editorial-border-subtle text-editorial-ink-secondary">
                    <tr>
                      <td className="py-3 px-3 font-serif font-bold text-editorial-ink">1. Domain Discovery & CAN Modeling</td>
                      <td className="py-3 px-3">J1939 CAN bus reverse engineering, GNSS RF threat modeling, FMCSA compliance rules.</td>
                      <td className="py-3 px-3 font-mono">3 Weeks</td>
                      <td className="py-3 px-3 font-mono font-bold text-right text-editorial-ink">$32,000</td>
                    </tr>
                    <tr>
                      <td className="py-3 px-3 font-serif font-bold text-editorial-ink">2. Real-Time Telematics Ingestion & Kinematics</td>
                      <td className="py-3 px-3">Sliding-window stream processor, Haversine velocity bounds, HDOP anomaly algorithms.</td>
                      <td className="py-3 px-3 font-mono">4 Weeks</td>
                      <td className="py-3 px-3 font-mono font-bold text-right text-editorial-ink">$46,000</td>
                    </tr>
                    <tr>
                      <td className="py-3 px-3 font-serif font-bold text-editorial-ink">3. Editorial SOC Dashboard & Recharts Forensics</td>
                      <td className="py-3 px-3">High-density fleet matrix, Leaflet tactical radar, Recharts dual-speed forensic drawers.</td>
                      <td className="py-3 px-3 font-mono">4 Weeks</td>
                      <td className="py-3 px-3 font-mono font-bold text-right text-editorial-ink">$38,000</td>
                    </tr>
                    <tr>
                      <td className="py-3 px-3 font-serif font-bold text-editorial-ink">4. Multi-Provider AI Threat Intelligence Triaging</td>
                      <td className="py-3 px-3">OpenAI / Gemini API orchestration, plain-English dispatcher SOP generator, offline heuristic fallback.</td>
                      <td className="py-3 px-3 font-mono">2 Weeks</td>
                      <td className="py-3 px-3 font-mono font-bold text-right text-editorial-ink">$24,000</td>
                    </tr>
                    <tr>
                      <td className="py-3 px-3 font-serif font-bold text-editorial-ink">5. Strict TypeScript Audit & Cloud Release</td>
                      <td className="py-3 px-3">Zero-error compilation, CSV dossier export, CI/CD automated deployment.</td>
                      <td className="py-3 px-3 font-mono">2 Weeks</td>
                      <td className="py-3 px-3 font-mono font-bold text-right text-editorial-ink">$18,000</td>
                    </tr>
                    <tr className="bg-editorial-surface-warm font-bold text-editorial-ink border-t-2 border-editorial-border">
                      <td className="py-3 px-3 font-serif text-sm" colSpan={3}>Total Commercial Enterprise Engagement</td>
                      <td className="py-3 px-3 font-mono text-sm text-right text-sage-800">$158,000</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* TAB 6: College & Resume Strategy */}
          {activeTab === 'resume' && (
            <div className="space-y-6 animate-in fade-in duration-200">
              <div className="flex items-center space-x-2.5 text-editorial-ink pb-2 border-b border-editorial-border-subtle">
                <Briefcase className="w-5 h-5 text-ochre-600" />
                <h3 className="text-xl font-serif font-bold">
                  College Application & Career Differentiation Strategy
                </h3>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="p-5 rounded-2xl bg-editorial-surface-warm border border-editorial-border-subtle space-y-2.5">
                  <h4 className="font-serif font-bold text-base text-editorial-ink">Why This Impresses Recruiters & Admissions</h4>
                  <ul className="text-xs text-editorial-ink-secondary space-y-1.5 list-disc list-inside leading-relaxed">
                    <li><strong>Beyond Generic Web Apps:</strong> Focuses on industrial IoT edge cybersecurity rather than another clone.</li>
                    <li><strong>Physics & Mathematical Modeling:</strong> Highlights your grasp of kinematic cross-validation and Haversine geometry.</li>
                    <li><strong>Multi-Disciplinary Expertise:</strong> Combines hardware protocols (SAE J1939), streaming algorithms, data visualization, and LLM orchestration.</li>
                  </ul>
                </div>

                <div className="p-5 rounded-2xl bg-editorial-surface-warm border border-editorial-border-subtle space-y-2.5">
                  <h4 className="font-serif font-bold text-base text-editorial-ink">Ready Resume Bullet Points</h4>
                  <div className="bg-editorial-surface p-3.5 rounded-xl border border-editorial-border text-xs text-editorial-ink space-y-2 font-mono leading-relaxed">
                    <p>• Built TelematicsShield, a cyber-physical SOC platform in React & TypeScript detecting GNSS jamming across commercial fleets.</p>
                    <p>• Engineered a kinematic sanity engine cross-validating J1939 CAN wheel pulses against GNSS fixes to eliminate telematics blackouts.</p>
                    <p>• Integrated dual-line Recharts time-series forensics, Leaflet radar, and LLM dispatcher briefings with graceful heuristic fallback.</p>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* TAB 7: AI Vibe-Coding Prompts */}
          {activeTab === 'prompts' && (
            <div className="space-y-6 animate-in fade-in duration-200">
              <div className="flex items-center space-x-2.5 text-editorial-ink pb-2 border-b border-editorial-border-subtle">
                <Code2 className="w-5 h-5 text-editorial-ink" />
                <h3 className="text-xl font-serif font-bold">
                  AI Vibe-Coding Prompt Runway
                </h3>
              </div>

              <p className="text-xs text-editorial-ink-secondary">
                Click any prompt block below to review or copy the exact instructions used to prompt this dashboard into existence:
              </p>

              {/* Accordion Prompt List */}
              <div className="space-y-3">
                {PROMPT_RUNWAY.map((item) => {
                  const isExpanded = expandedPromptId === item.id;
                  const isCopied = copiedId === item.id;

                  return (
                    <div
                      key={item.id}
                      className="rounded-2xl border border-editorial-border bg-editorial-surface-warm overflow-hidden transition-all shadow-soft-xs"
                    >
                      {/* Accordion Header */}
                      <div
                        onClick={() => togglePrompt(item.id)}
                        className="p-4 flex items-center justify-between cursor-pointer hover:bg-editorial-surface-muted/50 transition-colors"
                      >
                        <div className="flex items-center space-x-3 pr-2">
                          <span className="text-xs font-mono font-bold px-2 py-0.5 rounded-lg bg-editorial-surface text-editorial-ink border border-editorial-border">
                            {item.number}
                          </span>
                          <span className="font-serif font-bold text-sm text-editorial-ink">
                            {item.title}
                          </span>
                        </div>

                        <div className="flex items-center space-x-2 shrink-0">
                          {/* Copy Button */}
                          <button
                            onClick={(e) => {
                              e.stopPropagation();
                              handleCopy(item.id, item.prompt);
                            }}
                            className={`p-1.5 rounded-xl border transition-all ${
                              isCopied
                                ? 'bg-sage-600 text-white border-sage-700'
                                : 'bg-editorial-surface hover:bg-editorial-surface-muted text-editorial-ink-secondary border-editorial-border'
                            }`}
                            title="Copy Prompt Text"
                          >
                            {isCopied ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
                          </button>

                          <div className="text-editorial-ink-muted">
                            {isExpanded ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
                          </div>
                        </div>
                      </div>

                      {/* Expanded Code Body */}
                      {isExpanded && (
                        <div className="p-4 pt-0 border-t border-editorial-border-subtle bg-editorial-surface">
                          <p className="text-xs text-editorial-ink-muted mb-2 pt-3 font-sans italic">
                            {item.desc}
                          </p>
                          <pre className="p-4 rounded-xl bg-editorial-ink text-editorial-surface font-mono text-[11px] leading-relaxed overflow-x-auto whitespace-pre-wrap">
                            {item.prompt}
                          </pre>
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {/* TAB 8: Further Enhancements */}
          {activeTab === 'enhancements' && (
            <div className="space-y-6 animate-in fade-in duration-200">
              <div className="flex items-center space-x-2.5 text-editorial-ink pb-2 border-b border-editorial-border-subtle">
                <Sparkles className="w-5 h-5 text-ochre-600" />
                <h3 className="text-xl font-serif font-bold">
                  Further Technical Enhancements & Future Roadmap
                </h3>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="p-5 rounded-2xl bg-editorial-surface-warm border border-editorial-border-subtle space-y-2">
                  <div className="p-2 rounded-xl bg-editorial-surface text-editorial-ink w-fit border border-editorial-border">
                    <Sparkles className="w-4 h-4 text-ochre-600" />
                  </div>
                  <h4 className="font-serif font-bold text-base text-editorial-ink">LSTM Autoencoders</h4>
                  <p className="text-xs text-editorial-ink-secondary leading-relaxed">
                    Unsupervised anomaly detection modeling multi-variable powertrain wear and subtle satellite drift patterns.
                  </p>
                </div>

                <div className="p-5 rounded-2xl bg-editorial-surface-warm border border-editorial-border-subtle space-y-2">
                  <div className="p-2 rounded-xl bg-editorial-surface text-editorial-ink w-fit border border-editorial-border">
                    <Compass className="w-4 h-4 text-sage-600" />
                  </div>
                  <h4 className="font-serif font-bold text-base text-editorial-ink">Inertial Dead Reckoning</h4>
                  <p className="text-xs text-editorial-ink-secondary leading-relaxed">
                    Integrate 6-DOF IMUs with Extended Kalman Filters (EKF) to maintain sub-meter positioning during complete RF blackouts.
                  </p>
                </div>

                <div className="p-5 rounded-2xl bg-editorial-surface-warm border border-editorial-border-subtle space-y-2">
                  <div className="p-2 rounded-xl bg-editorial-surface text-editorial-ink w-fit border border-editorial-border">
                    <Lock className="w-4 h-4 text-terracotta-600" />
                  </div>
                  <h4 className="font-serif font-bold text-base text-editorial-ink">Remote Cargo Deadbolt</h4>
                  <p className="text-xs text-editorial-ink-secondary leading-relaxed">
                    Deploy cryptographically signed CAN-FD commands allowing dispatchers to remotely lock secondary electronic trailer deadbolts.
                  </p>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
