# Vibe Coding Execution Roadmap: TelematicsShield

---

## Tier 1: MVP 1 (Zero-Config Setup, Local State & UI Prototyping)

### Prompt 1.1: Foundation, Design System & Static Telematics Data

```markdown
Create a modern, high-density React web application using Vite, Tailwind CSS, Lucide React icons, and Shadcn UI conventions. The application is called "TelematicsShield", an industrial cyber-physical fleet security operations center (SOC) dashboard.

1. Theme & Layout:
   - Implement# Vibe Coding Prompt Sequence: TelematicsShield

## Tier 1: MVP 1 (Zero-Config Setups, Mock Data, & UI State)
*Goal: Establish the core UI layout, local state management, and mock telemetry logic without any backend dependencies.*

### Prompt 1: Project Initialization & UI Scaffold
```text
Role: You are an expert front-end engineer building a React-based fleet security operations center (SOC) dashboard called TelematicsShield.
Task: Initialize the project using Vite, Tailwind CSS, Lucide React icons, and Shadcn UI components.
Requirements: 
- Create a modern, high-density operations center layout with a sidebar navigation (Dashboard, Threat Map, Incidents, Settings) and a main content area.
- Use a maximum width container for the main content.
- Include a top header with a mock user profile and a status badge indicating "System Normal".
- Do not connect to any external APIs. Use dummy placeholder text for now.
- Ensure the layout is responsive and cleanly styled using a dark-slate color palette to mimic a security center.

```

### Prompt 2: Local Mock Data & State Management

```text
Task: Create a robust local state for our fleet telemetry using a mock data array.
Requirements:
1. Define a `Vehicle` TypeScript interface with fields: `id`, `name`, `status` ('Normal', 'Jammed', 'Spoofed', 'Offline'), `speed_gps` (mph), `speed_obd` (mph), `latitude`, and `longitude`.
2. Generate an array of 10 mock vehicles. Set 8 to 'Normal', 1 to 'Jammed' (GPS speed is 0, OBD speed is 65mph), and 1 to 'Spoofed' (coordinates jumping erratically).
3. Build a "Fleet Status Grid" component to display these vehicles using Tailwind cards.
4. Color-code the cards based on status: Green border for Normal, pulsing Red border for Jammed/Spoofed, Gray for Offline.
5. Use React `useState` to hold the data and render it in the main content area.

```

### Prompt 3: Immediate State Changes & Interaction

```text
Task: Add interactive UI elements to test anomaly logic and state changes instantly.
Requirements:
1. Above the Fleet Status Grid, add a control panel with three action buttons: "Simulate Jamming Attack", "Simulate Spoofing", and "Reset Fleet".
2. Write functions to update the local state when these buttons are clicked:
   - "Simulate Jamming": Selects a random 'Normal' vehicle, changes status to 'Jammed', and alters its GPS speed to 0 while keeping OBD speed high.
   - "Simulate Spoofing": Selects a random 'Normal' vehicle, changes status to 'Spoofed', and dramatically shifts its lat/long coordinates.
   - "Reset Fleet": Returns all vehicles to the 'Normal' baseline state.
3. Ensure the UI cards instantly re-render to reflect the new state, flashing a red border using Tailwind transition effects when an anomaly occurs.

```

## Tier 2: MVP 2 (Server-Side, Async Streams, & LLM Integration)

*Goal: Move from static arrays to simulated asynchronous streams and integrate LLM-based threat triaging via environment variables.*

### Prompt 4: Asynchronous Data Streams & Loading Skeletons

```text
Task: Upgrade the static mock data to an asynchronous data stream simulating live J1939 telematics packets.
Requirements:
1. Create a mock service hook `useTelematicsStream.ts` with a `setInterval` that emits a new telemetry JSON packet every 3 seconds for the fleet.
2. Introduce an asynchronous `useEffect` hook to ingest this stream into the React state, updating speeds and coordinates dynamically.
3. While the initial connection is "establishing" (first 2 seconds of the app loading), display Shadcn UI loading skeletons in a grid instead of the fleet cards.
4. Add a connection status indicator in the top header (Connecting... -> Live Streaming (green dot)).

```

### Prompt 5: LLM Threat Triaging Integration

```text
Task: Integrate a large language model to generate plain-English dispatcher briefings when an anomaly is detected.
Requirements:
1. Set up an asynchronous server-side utility function (or Next.js API route if using a meta-framework) that accepts a flagged telemetry packet (e.g., GPS speed vs OBD mismatch).
2. Configure it to use an environment variable `process.env.OPENAI_API_KEY` (or GEMINI_API_KEY). Ensure it fails gracefully if the key is missing.
3. The prompt to the LLM should be: "Analyze this commercial vehicle telemetry JSON. The physical wheel speed does not match the GPS speed. Explain in one short, urgent sentence why this indicates a cyber-physical anomaly (like signal jamming) and what the dispatcher should do next."
4. When a vehicle enters the 'Jammed' or 'Spoofed' state, call this function and display the LLM's response in a "Threat Intelligence" alert banner on the affected vehicle's detail card.

```

## Tier 3: Scaling for Enterprises (Persistent DB, Routing, & Visuals)

*Goal: Introduce production-grade database layers, secure middleware, and advanced data visualization frameworks.*

### Prompt 6: Persistent Database Layer (Supabase/Postgres)

```text
Task: Migrate the state management to a persistent Supabase PostgreSQL backend.
Requirements:
1. Provide the SQL schema to create two tables: `vehicles` and `telemetry_events`. Include columns for `vehicle_id`, `timestamp`, `speed_gps`, `speed_obd`, `lat`, `long`, and `anomaly_flag`.
2. Write the exact fetching logic using the `@supabase/supabase-js` client to pull initial vehicle states on load.
3. Replace the local `setInterval` mock stream with a Supabase Realtime subscription (`.channel('custom-all-channel')`) listening for inserts on the `telemetry_events` table to update the UI live.
4. Ensure row-level security (RLS) policies are defined in the SQL snippet so only authenticated users with a 'dispatcher' role can select data.

```

### Prompt 7: Advanced Data Visualization (Recharts)

```text
Task: Implement a kinematic anomaly detection chart using Recharts for forensic analysis.
Requirements:
1. Create a new component `KinematicChart.tsx` that appears when a dispatcher clicks on a specific flagged vehicle to view its details.
2. Use the Recharts library to render a responsive dual-line time-series chart mapping the last 30 telemetry events.
3. Line 1: `speed_gps` (Blue). Line 2: `speed_obd` (Orange). Use the X-axis for timestamps.
4. Add a Recharts `ReferenceArea` or custom tooltip logic to highlight the exact timeframe on the chart where the delta between the two speeds exceeds 10mph, clearly visualizing the exact moment the GPS jamming attack began.

```

### Prompt 8: Middleware Route Guards & Advanced UX

```text
Task: Finalize the application with enterprise-grade routing, security, and UX enhancements.
Requirements:
1. Implement a secure middleware route guard that checks for a valid authentication token. Redirect unauthenticated users attempting to access `/dashboard` back to a `/login` page.
2. Add a unified Dark Mode/Light Mode toggle in the top header. Use a provider to save the user's preference to `localStorage` and apply a `dark` class to the HTML root element.
3. Include an "Export Incident Report" button on the vehicle detail view. When clicked, it should format the vehicle's recent telemetry array (from Recharts) and the LLM briefing into a downloadable CSV file using a Blob and trigger a local browser download.

```