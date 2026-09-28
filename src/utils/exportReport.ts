import { Vehicle, IncidentAlert } from '../types/telematics';
import { LLMTriageResult } from '../services/llmTriaging';

export function exportVehicleIncidentReportCsv(
  vehicle: Vehicle,
  alert?: IncidentAlert,
  llmBriefing?: LLMTriageResult | null
) {
  const headers = [
    'Timestamp (UTC)',
    'Event ID',
    'Vehicle ID',
    'VIN',
    'Driver',
    'Cargo Type',
    'Cargo Value (USD)',
    'J1939 Wheel Speed (km/h)',
    'GNSS Reported Speed (km/h)',
    'Speed Delta (km/h)',
    'Engine RPM',
    'Odometer (km)',
    'Latitude',
    'Longitude',
    'HDOP',
    'Satellites Visible',
    'Bus Voltage (V)',
    'Anomaly Status',
    'Risk Score (0-100)'
  ];

  const rows = vehicle.history.map((packet) => [
    `"${packet.timestamp_utc}"`,
    `"${packet.event_id}"`,
    `"${vehicle.id}"`,
    `"${vehicle.vin}"`,
    `"${vehicle.driver_name}"`,
    `"${vehicle.cargo_type}"`,
    vehicle.cargo_value_usd,
    packet.engine.wheel_speed_kmh.toFixed(1),
    packet.engine.speed_gps_kmh.toFixed(1),
    packet.calculated_speed_delta_kmh.toFixed(1),
    packet.engine.engine_rpm,
    packet.engine.odometer_km.toFixed(1),
    packet.location.latitude.toFixed(6),
    packet.location.longitude.toFixed(6),
    packet.location.hdop.toFixed(2),
    packet.location.satellites_visible,
    packet.device.external_power_volts.toFixed(1),
    `"${packet.anomaly_flags.is_jammed ? 'JAMMED' : packet.anomaly_flags.is_spoofed ? 'SPOOFED' : packet.anomaly_flags.is_power_tampered ? 'TAMPERED' : 'NORMAL'}"`,
    packet.anomaly_risk_score
  ]);

  let csvContent = `data:text/csv;charset=utf-8,`;
  csvContent += `# TELEMATICSSHIELD INCIDENT FORENSIC DOSSIER\n`;
  csvContent += `# Vehicle: ${vehicle.name} | Status: ${vehicle.status} | Generated: ${new Date().toISOString()}\n`;
  if (alert) {
    csvContent += `# Incident: ${alert.threat_type} | Headline: ${alert.headline}\n`;
  }
  if (llmBriefing) {
    csvContent += `# AI Threat Assessment: ${llmBriefing.threat_classification}\n`;
    csvContent += `# Physical Explanation: ${llmBriefing.kinematic_explanation.replace(/\n/g, ' ')}\n`;
  }
  csvContent += `# ------------------------------------------------------------\n`;
  csvContent += headers.join(',') + '\n';
  rows.forEach((row) => {
    csvContent += row.join(',') + '\n';
  });

  const encodedUri = encodeURI(csvContent);
  const link = document.createElement('a');
  link.setAttribute('href', encodedUri);
  link.setAttribute('download', `incident_forensics_${vehicle.id.toLowerCase()}_${Date.now()}.csv`);
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
}

export function exportFleetSummaryJson(vehicles: Vehicle[], alerts: IncidentAlert[]) {
  const payload = {
    generated_at: new Date().toISOString(),
    system: 'TelematicsShield Cyber-Physical Fleet SOC',
    total_vehicles: vehicles.length,
    active_threats: vehicles.filter((v) => v.status !== 'Normal').length,
    vehicles: vehicles.map((v) => ({
      id: v.id,
      name: v.name,
      vin: v.vin,
      driver: v.driver_name,
      cargo: v.cargo_type,
      status: v.status,
      current_telemetry: v.current_telemetry,
      history_packet_count: v.history.length,
    })),
    incidents: alerts,
  };

  const jsonString = `data:text/json;charset=utf-8,${encodeURIComponent(JSON.stringify(payload, null, 2))}`;
  const link = document.createElement('a');
  link.setAttribute('href', jsonString);
  link.setAttribute('download', `fleet_forensics_snapshot_${Date.now()}.json`);
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
}
