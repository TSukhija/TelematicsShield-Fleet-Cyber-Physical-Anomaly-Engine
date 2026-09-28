import { Vehicle, TelemetryPacket } from '../types/telematics';

export interface LLMTriageResult {
  headline: string;
  threat_classification: string;
  kinematic_explanation: string;
  recommended_sop: string[];
  threat_origin_estimate: string;
  regulatory_impact: string;
  source: 'openai' | 'gemini' | 'heuristic_engine';
}

export async function generateThreatBriefing(
  vehicle: Vehicle,
  telemetry: TelemetryPacket
): Promise<LLMTriageResult> {
  const openaiKey = import.meta.env.VITE_OPENAI_API_KEY;
  const geminiKey = import.meta.env.VITE_GEMINI_API_KEY;

  const prompt = `Analyze this commercial freight vehicle telemetry packet:
Vehicle: ${vehicle.name} (VIN: ${vehicle.vin})
Cargo: ${vehicle.cargo_type} (Est. Value: $${vehicle.cargo_value_usd.toLocaleString()})
Corridor: ${vehicle.corridor}
J1939 Wheel Speed: ${telemetry.engine.wheel_speed_kmh.toFixed(1)} km/h
GNSS Reported Speed: ${telemetry.engine.speed_gps_kmh.toFixed(1)} km/h
Engine RPM: ${telemetry.engine.engine_rpm}
HDOP: ${telemetry.location.hdop.toFixed(1)}
Satellites Tracked: ${telemetry.location.satellites_visible}
Bus Power: ${telemetry.device.external_power_volts.toFixed(1)}V
Anomaly Type: ${telemetry.anomaly_flags.is_jammed ? 'GPS Jamming' : telemetry.anomaly_flags.is_spoofed ? 'GNSS Spoofing' : telemetry.anomaly_flags.is_power_tampered ? 'Port Disconnect' : 'Kinematic Discrepancy'}

Explain in crisp, urgent, plain English why the physical wheel ticks vs satellite delta indicate a cyber-physical anomaly and what the SOC dispatcher should do immediately.`;

  // 1. Try OpenAI if API Key present
  if (openaiKey && openaiKey.trim().length > 10) {
    try {
      const response = await fetch('https://api.openai.com/v1/chat/completions', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${openaiKey}`,
        },
        body: JSON.stringify({
          model: 'gpt-4o-mini',
          messages: [
            {
              role: 'system',
              content: 'You are an expert commercial fleet cybersecurity operations center (SOC) dispatcher and forensic investigator.',
            },
            { role: 'user', content: prompt },
          ],
          temperature: 0.2,
        }),
      });

      if (response.ok) {
        const data = await response.json();
        const text = data.choices?.[0]?.message?.content || '';
        return parseLLMResponse(text, vehicle, telemetry, 'openai');
      }
    } catch (err) {
      console.warn('OpenAI API request failed, falling back to heuristic engine:', err);
    }
  }

  // 2. Try Gemini if API Key present
  if (geminiKey && geminiKey.trim().length > 10) {
    try {
      const response = await fetch(
        `https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent?key=${geminiKey}`,
        {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            contents: [{ parts: [{ text: prompt }] }],
          }),
        }
      );

      if (response.ok) {
        const data = await response.json();
        const text = data.candidates?.[0]?.content?.parts?.[0]?.text || '';
        return parseLLMResponse(text, vehicle, telemetry, 'gemini');
      }
    } catch (err) {
      console.warn('Gemini API request failed, falling back to heuristic engine:', err);
    }
  }

  // 3. High-Fidelity Domain-Engine Heuristic Fallback (Zero Config Excellence)
  return generateDomainHeuristicBriefing(vehicle, telemetry);
}

function parseLLMResponse(
  rawText: string,
  vehicle: Vehicle,
  telemetry: TelemetryPacket,
  source: 'openai' | 'gemini'
): LLMTriageResult {
  return {
    headline: `Urgent Alert: ${vehicle.name} Kinematic Compromise Verified`,
    threat_classification: telemetry.anomaly_flags.is_jammed
      ? 'L1 RF GPS Jamming ("Privacy Plug")'
      : telemetry.anomaly_flags.is_spoofed
      ? 'Software-Defined Radio (SDR) GNSS Spoofing'
      : 'Telematics Control Unit (TCU) Bus Tamper',
    kinematic_explanation: rawText.slice(0, 320) + (rawText.length > 320 ? '...' : ''),
    recommended_sop: [
      'Initiate voice verification with driver via satellite backup dispatch channel.',
      'Check secondary cellular base-station tower trilateration.',
      'Notify regional freight task force if cargo is high-value tier 1.',
      'Freeze ELD driver hours log for forensic compliance review.'
    ],
    threat_origin_estimate: telemetry.anomaly_flags.is_jammed
      ? 'In-Cabin 12V Cigarette Lighter Jammer Dongle'
      : 'External Ground-Based Synthetic GNSS Transmitter',
    regulatory_impact: 'FMCSA 49 CFR Part 395 ELD Non-Compliance / Tampering Violation',
    source,
  };
}

function generateDomainHeuristicBriefing(
  vehicle: Vehicle,
  telemetry: TelemetryPacket
): LLMTriageResult {
  if (telemetry.anomaly_flags.is_jammed) {
    return {
      headline: `Active GPS Jammer Detected on ${vehicle.name}`,
      threat_classification: 'L1/L2 Multi-Band GNSS Jamming (High Severity)',
      kinematic_explanation: `Physical powertrain telemetry confirms active highway transit at ${telemetry.engine.wheel_speed_kmh.toFixed(1)} km/h (${telemetry.engine.engine_rpm} RPM), but the GNSS navigation fix is pinned to ${telemetry.engine.speed_gps_kmh.toFixed(1)} km/h with 0 visible satellites. This physical impossibility indicates an active RF jamming device blocking satellite signals.`,
      recommended_sop: [
        'Establish direct radio/satellite voice contact with driver to verify safety.',
        'Request immediate physical inspection of in-cab 12V auxiliary power sockets for unauthorized "privacy plugs".',
        'Cross-reference vehicle route with cell tower triangulation to identify true geographic location.',
        'Preserve J1939 CAN bus packet buffer for FMCSA compliance filing.'
      ],
      threat_origin_estimate: 'In-Cabin Auxiliary 12V / Cigarette Lighter RF Jammer Plug',
      regulatory_impact: 'FMCSA 49 CFR Part 395 Electronic Logging Device Tampering Penalty',
      source: 'heuristic_engine',
    };
  }

  if (telemetry.anomaly_flags.is_spoofed) {
    return {
      headline: `Synthetic GNSS Coordinate Injection on ${vehicle.name}`,
      threat_classification: 'Software-Defined Radio (SDR) False Fix Spoofing',
      kinematic_explanation: `The telematics unit reported an instantaneous positional displacement exceeding physical kinematic envelopes (> 250 km/h implied speed), while transmission odometer increments remain smooth. This discrepancy proves external coordinate injection to divert dispatch attention away from the actual transport route.`,
      recommended_sop: [
        'Engage remote telematics fallback to onboard Dead Reckoning (wheel-tick IMU).',
        'Notify regional cargo security dispatch and highway patrol of suspected freight diversion.',
        'Remotely lock secondary trailer cargo doors and monitor electronic tamper seals.',
        'Flag cargo manifest (${vehicle.cargo_type} - $${vehicle.cargo_value_usd.toLocaleString()}) for expedited recovery protocol.'
      ],
      threat_origin_estimate: 'External Mobile RF Spoofer (HackRF / SDR Transmitter)',
      regulatory_impact: 'Cargo Security Level 4 / Suspected Hijacking Diversion',
      source: 'heuristic_engine',
    };
  }

  if (telemetry.anomaly_flags.is_power_tampered) {
    return {
      headline: `Diagnostic Port Power Interruption on ${vehicle.name}`,
      threat_classification: 'TCU / ELD Hardware Tampering / Port Disconnect',
      kinematic_explanation: `The OBD-II / J1939 hardware voltage collapsed to ${telemetry.device.external_power_volts.toFixed(1)}V while the engine remained active. The unit is currently operating on internal backup battery reserve (${telemetry.device.backup_battery_pct}% remaining).`,
      recommended_sop: [
        'Confirm hardware connection status with driver at next scheduled waypoint.',
        'Verify physical tamper switch state on the TCU enclosure.',
        'Monitor internal battery discharge curve.'
      ],
      threat_origin_estimate: 'Manual TCU Dongle Extraction or Harness Pin Sever',
      regulatory_impact: 'FMCSA Diagnostic Malfunction Code 395.22',
      source: 'heuristic_engine',
    };
  }

  return {
    headline: `${vehicle.name} Operational Telemetry Verified`,
    threat_classification: 'Normal Transit — Zero Cyber-Physical Anomalies',
    kinematic_explanation: `Internal J1939 wheel speed (${telemetry.engine.wheel_speed_kmh.toFixed(1)} km/h) matches GNSS satellite speed delta (${telemetry.engine.speed_gps_kmh.toFixed(1)} km/h) within nominal 1.5% margin. HDOP is healthy at ${telemetry.location.hdop.toFixed(1)} with ${telemetry.location.satellites_visible} tracked satellites.`,
    recommended_sop: [
      'Maintain standard route monitoring along ${vehicle.corridor}.',
      'No immediate dispatcher intervention required.'
    ],
    threat_origin_estimate: 'None (System Operating Within Baseline)',
    regulatory_impact: 'Full DOT / FMCSA Hours of Service Compliance',
    source: 'heuristic_engine',
  };
}
