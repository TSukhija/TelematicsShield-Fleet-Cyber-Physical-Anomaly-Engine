import { Vehicle, TelemetryPacket } from '../types/telematics';

export const INITIAL_VEHICLES: Vehicle[] = [
  {
    id: 'TRUCK-101',
    name: 'Freightliner Cascadia #101',
    vin: '1FUJGLDR7LL491024',
    model: 'Freightliner Cascadia 126 (Class 8)',
    driver_name: 'Marcus Vance',
    cargo_type: 'High-Purity Semiconductor Wafers',
    cargo_value_usd: 850000,
    route_origin: 'Columbus, OH',
    route_destination: 'Chicago, IL',
    corridor: 'I-70 / I-65 Logistics Corridor',
    status: 'Normal',
    current_telemetry: createInitialTelemetry('TRUCK-101', 40.1234, -84.2156, 92.5, 93.1, 1420, 154200.4, 1.1, 10, 13.8),
    history: []
  },
  {
    id: 'TRUCK-204',
    name: 'Kenworth T680 #204',
    vin: '1XKDDP9X8MJ284910',
    model: 'Kenworth T680 NextGen',
    driver_name: 'Elena Rostova',
    cargo_type: 'Cold-Chain Oncology Biologics',
    cargo_value_usd: 1250000,
    route_origin: 'Philadelphia, PA',
    route_destination: 'Richmond, VA',
    corridor: 'I-95 Mid-Atlantic Corridor',
    status: 'Normal',
    current_telemetry: createInitialTelemetry('TRUCK-204', 39.2904, -76.6122, 88.0, 87.4, 1350, 89410.2, 1.2, 9, 13.9),
    history: []
  },
  {
    id: 'TRUCK-305',
    name: 'Peterbilt 579 #305',
    vin: '1XPBD49X2LD390182',
    model: 'Peterbilt 579 UltraLoft',
    driver_name: 'Jackson Reed',
    cargo_type: 'Precision Aerospace Avionics',
    cargo_value_usd: 640000,
    route_origin: 'Indianapolis, IN',
    route_destination: 'St. Louis, MO',
    corridor: 'I-70 Freight Corridor',
    status: 'Normal',
    current_telemetry: createInitialTelemetry('TRUCK-305', 39.4667, -87.4139, 95.0, 94.8, 1480, 210340.8, 0.9, 11, 13.7),
    history: []
  },
  {
    id: 'TRUCK-409',
    name: 'Volvo VNL 860 #409',
    vin: '4V4NC9EH5MN182934',
    model: 'Volvo VNL 860 Turbo Compound',
    driver_name: 'David Keller',
    cargo_type: 'Next-Gen GPU Server Racks',
    cargo_value_usd: 1950000,
    route_origin: 'Indianapolis, IN',
    route_destination: 'Louisville, KY',
    corridor: 'I-65 Southern Corridor',
    status: 'Jammed',
    current_telemetry: createInitialTelemetry('TRUCK-409', 39.7684, -86.1581, 98.4, 0.0, 1510, 142850.3, 5.8, 0, 13.6, true, false),
    history: []
  },
  {
    id: 'TRUCK-512',
    name: 'Mack Anthem #512',
    vin: '1M2AX13C8MM394819',
    model: 'Mack Anthem 70" Stand-Up',
    driver_name: 'Sarah Chen',
    cargo_type: 'EV Lithium Battery Modules',
    cargo_value_usd: 720000,
    route_origin: 'Detroit, MI',
    route_destination: 'Cleveland, OH',
    corridor: 'I-75 / I-80 Corridor',
    status: 'Normal',
    current_telemetry: createInitialTelemetry('TRUCK-512', 41.6528, -83.5379, 91.2, 91.8, 1390, 178920.1, 1.0, 12, 14.1),
    history: []
  },
  {
    id: 'TRUCK-618',
    name: 'Freightliner Cascadia #618',
    vin: '1FUJGLDR2NL839201',
    model: 'Freightliner Cascadia Evolution',
    driver_name: 'Carlos Mendoza',
    cargo_type: 'Automotive Powertrain Assemblies',
    cargo_value_usd: 480000,
    route_origin: 'Nashville, TN',
    route_destination: 'Atlanta, GA',
    corridor: 'I-24 / I-75 Corridor',
    status: 'Normal',
    current_telemetry: createInitialTelemetry('TRUCK-618', 35.0456, -85.3097, 85.6, 86.0, 1320, 94120.6, 1.3, 8, 13.8),
    history: []
  },
  {
    id: 'TRUCK-720',
    name: 'Navistar International LT #720',
    vin: '3HSCUAPR9LN291038',
    model: 'International LT625 A26',
    driver_name: 'Amara Okafor',
    cargo_type: 'High-End Medical Diagnostic Units',
    cargo_value_usd: 1100000,
    route_origin: 'Kansas City, MO',
    route_destination: 'Des Moines, IA',
    corridor: 'I-35 Heartland Express',
    status: 'Normal',
    current_telemetry: createInitialTelemetry('TRUCK-720', 40.0400, -94.8467, 90.0, 89.5, 1410, 163010.5, 1.1, 10, 13.7),
    history: []
  },
  {
    id: 'TRUCK-812',
    name: 'Peterbilt 579 #812',
    vin: '1XPBD49X7ND928172',
    model: 'Peterbilt 579 EPIQ',
    driver_name: 'Tariq Al-Mansoor',
    cargo_type: 'Solar Inverters & Power Electronics',
    cargo_value_usd: 590000,
    route_origin: 'Omaha, NE',
    route_destination: 'Denver, CO',
    corridor: 'I-80 Great Plains Corridor',
    status: 'Spoofed',
    current_telemetry: createInitialTelemetry('TRUCK-812', 41.2565, -95.9345, 94.0, 310.0, 1460, 204910.8, 1.4, 9, 13.8, false, true),
    history: []
  },
  {
    id: 'TRUCK-925',
    name: 'Kenworth W990 #925',
    vin: '1XKDDP9X4PJ192837',
    model: 'Kenworth W990 Long-Hood',
    driver_name: 'Hannah Abbott',
    cargo_type: 'Industrial Robotics & Controllers',
    cargo_value_usd: 830000,
    route_origin: 'Pittsburgh, PA',
    route_destination: 'Harrisburg, PA',
    corridor: 'I-76 PA Turnpike',
    status: 'Normal',
    current_telemetry: createInitialTelemetry('TRUCK-925', 40.4406, -79.9959, 87.2, 87.0, 1360, 112450.0, 1.0, 11, 14.0),
    history: []
  },
  {
    id: 'TRUCK-990',
    name: 'Volvo VNR Electric #990',
    vin: '4V4NC9EH1PN891024',
    model: 'Volvo VNR Electric Regional',
    driver_name: 'Liam Gallagher',
    cargo_type: 'Pharmaceutical Cold-Storage Vaccines',
    cargo_value_usd: 1400000,
    route_origin: 'Allentown, PA',
    route_destination: 'Newark, NJ',
    corridor: 'I-78 Port Transit Corridor',
    status: 'Normal',
    current_telemetry: createInitialTelemetry('TRUCK-990', 40.6023, -75.4714, 76.5, 76.2, 1200, 42100.9, 1.1, 10, 13.9),
    history: []
  }
];

function createInitialTelemetry(
  vehicleId: string,
  lat: number,
  lng: number,
  wheelSpeed: number,
  gpsSpeed: number,
  rpm: number,
  odometer: number,
  hdop: number,
  satellites: number,
  powerVolts: number,
  isJammed = false,
  isSpoofed = false
): TelemetryPacket {
  const timestamp = new Date().toISOString();
  return {
    event_id: `evt_${vehicleId.toLowerCase()}_init`,
    vehicle_id: vehicleId,
    timestamp_utc: timestamp,
    location: {
      latitude: lat,
      longitude: lng,
      altitude_m: 220.5,
      hdop: hdop,
      satellites_visible: satellites,
    },
    engine: {
      wheel_speed_kmh: wheelSpeed,
      speed_gps_kmh: gpsSpeed,
      engine_rpm: rpm,
      odometer_km: odometer,
      fuel_level_pct: 74.0,
      ignition_status: 'ON',
    },
    device: {
      tamper_switch: false,
      external_power_volts: powerVolts,
      backup_battery_pct: 100,
    },
    anomaly_flags: {
      is_jammed: isJammed,
      is_spoofed: isSpoofed,
      is_power_tampered: false,
      is_hdop_spiked: hdop > 4.0,
      is_impossible_travel: isSpoofed,
    },
    calculated_speed_delta_kmh: Math.abs(wheelSpeed - gpsSpeed),
    anomaly_risk_score: isJammed ? 92 : isSpoofed ? 98 : 4,
  };
}

// Populate initial history for each vehicle (15 past historical packets so charts are rich immediately)
INITIAL_VEHICLES.forEach((v) => {
  const history: TelemetryPacket[] = [];
  const baseTime = Date.now() - 15 * 3000;
  for (let i = 0; i < 15; i++) {
    const packetTime = new Date(baseTime + i * 3000).toISOString();
    const isLast3 = i >= 12;
    const isJammedPacket = v.status === 'Jammed' && isLast3;
    const isSpoofedPacket = v.status === 'Spoofed' && isLast3;

    const baseWheelSpeed = v.current_telemetry.engine.wheel_speed_kmh + (Math.random() * 4 - 2);
    const gpsSpeed = isJammedPacket ? 0 : isSpoofedPacket ? baseWheelSpeed + 120 : baseWheelSpeed + (Math.random() * 1.5 - 0.75);

    history.push({
      ...v.current_telemetry,
      event_id: `evt_${v.id.toLowerCase()}_hist_${i}`,
      timestamp_utc: packetTime,
      location: {
        ...v.current_telemetry.location,
        latitude: isSpoofedPacket ? v.current_telemetry.location.latitude + 0.4 : v.current_telemetry.location.latitude - (15 - i) * 0.005,
        longitude: isSpoofedPacket ? v.current_telemetry.location.longitude + 0.5 : v.current_telemetry.location.longitude + (15 - i) * 0.006,
        hdop: isJammedPacket ? 6.2 : 1.1,
        satellites_visible: isJammedPacket ? 0 : 10,
      },
      engine: {
        ...v.current_telemetry.engine,
        wheel_speed_kmh: Math.max(0, baseWheelSpeed),
        speed_gps_kmh: Math.max(0, gpsSpeed),
        odometer_km: v.current_telemetry.engine.odometer_km - (15 - i) * 0.08,
      },
      anomaly_flags: {
        is_jammed: isJammedPacket,
        is_spoofed: isSpoofedPacket,
        is_power_tampered: false,
        is_hdop_spiked: isJammedPacket,
        is_impossible_travel: isSpoofedPacket,
      },
      calculated_speed_delta_kmh: Math.abs(baseWheelSpeed - gpsSpeed),
      anomaly_risk_score: isJammedPacket ? 92 : isSpoofedPacket ? 98 : 4,
    });
  }
  v.history = history;
});
