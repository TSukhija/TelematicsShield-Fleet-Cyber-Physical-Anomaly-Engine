export type VehicleStatus = 'Normal' | 'Jammed' | 'Spoofed' | 'Disconnected';

export type ThreatSeverity = 'low' | 'medium' | 'high' | 'critical';

export interface LocationTelemetry {
  latitude: number;
  longitude: number;
  altitude_m: number;
  hdop: number;
  satellites_visible: number;
}

export interface EngineTelemetry {
  wheel_speed_kmh: number; // J1939 physical wheel speed
  speed_gps_kmh: number;   // Calculated from GNSS delta / receiver fix
  engine_rpm: number;
  odometer_km: number;
  fuel_level_pct: number;
  ignition_status: 'ON' | 'OFF';
}

export interface DeviceTelemetry {
  tamper_switch: boolean;
  external_power_volts: number;
  backup_battery_pct: number;
}

export interface TelemetryPacket {
  event_id: string;
  vehicle_id: string;
  timestamp_utc: string;
  location: LocationTelemetry;
  engine: EngineTelemetry;
  device: DeviceTelemetry;
  anomaly_flags: {
    is_jammed: boolean;
    is_spoofed: boolean;
    is_power_tampered: boolean;
    is_hdop_spiked: boolean;
    is_impossible_travel: boolean;
  };
  calculated_speed_delta_kmh: number;
  anomaly_risk_score: number; // 0 to 100
}

export interface Vehicle {
  id: string;
  name: string;
  vin: string;
  model: string;
  driver_name: string;
  cargo_type: string;
  cargo_value_usd: number;
  route_origin: string;
  route_destination: string;
  corridor: string;
  status: VehicleStatus;
  current_telemetry: TelemetryPacket;
  history: TelemetryPacket[];
  last_alert?: IncidentAlert;
}

export interface IncidentAlert {
  id: string;
  vehicle_id: string;
  vehicle_name: string;
  timestamp_utc: string;
  threat_type: 'GPS Jamming' | 'GNSS Spoofing' | 'Port Disconnect / Power Cut' | 'Constellation Collapse';
  severity: ThreatSeverity;
  headline: string;
  physical_evidence: string;
  kinematic_delta: string;
  sop_actions: string[];
  llm_analysis?: string;
  is_acknowledged: boolean;
}

export interface FleetMetricsData {
  total_vehicles: number;
  normal_count: number;
  jammed_count: number;
  spoofed_count: number;
  disconnected_count: number;
  total_cargo_at_risk_usd: number;
  average_risk_score: number;
  active_alerts_count: number;
}

export interface SimulationState {
  is_streaming: boolean;
  interval_ms: number;
  tick_count: number;
  last_tick_time: string;
}
