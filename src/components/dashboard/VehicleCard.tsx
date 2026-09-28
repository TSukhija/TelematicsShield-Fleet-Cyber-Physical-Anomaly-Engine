import React from 'react';
import { Vehicle } from '../../types/telematics';
import { 
  Gauge, 
  Radio, 
  MapPin, 
  User, 
  Package, 
  Activity, 
  Zap, 
  AlertOctagon, 
  ChevronRight,
  ShieldCheck,
  ZapOff
} from 'lucide-react';

interface VehicleCardProps {
  vehicle: Vehicle;
  onSelect: (vehicle: Vehicle) => void;
  onSimulateJam: (vehicleId: string) => void;
  onSimulateSpoof: (vehicleId: string) => void;
}

export const VehicleCard: React.FC<VehicleCardProps> = ({
  vehicle,
  onSelect,
  onSimulateJam,
  onSimulateSpoof,
}) => {
  const isNormal = vehicle.status === 'Normal';
  const isJammed = vehicle.status === 'Jammed';
  const isSpoofed = vehicle.status === 'Spoofed';

  const wheelSpeed = vehicle.current_telemetry.engine.wheel_speed_kmh;
  const gpsSpeed = vehicle.current_telemetry.engine.speed_gps_kmh;
  const speedDelta = vehicle.current_telemetry.calculated_speed_delta_kmh;
  const isMismatch = speedDelta > 15;

  return (
    <div
      className={`relative bg-editorial-surface rounded-3xl border transition-all duration-300 p-5 flex flex-col justify-between shadow-soft-sm hover:shadow-editorial-lg ${
        isNormal
          ? 'border-editorial-border hover:border-sage-200'
          : isJammed
          ? 'border-terracotta-300 bg-terracotta-50/20 pulse-anomaly-jammed'
          : isSpoofed
          ? 'border-ochre-300 bg-ochre-50/20 pulse-anomaly-spoofed'
          : 'border-slateearth-300 bg-slateearth-50/20'
      }`}
    >
      {/* Top Card Header */}
      <div>
        <div className="flex items-start justify-between gap-2 mb-3">
          <div>
            <div className="flex items-center space-x-2">
              <h3 className="font-serif font-bold text-lg text-editorial-ink">
                {vehicle.name}
              </h3>
              <span className="text-[11px] font-mono px-2 py-0.5 rounded-full bg-editorial-surface-warm text-editorial-ink-secondary border border-editorial-border">
                {vehicle.id}
              </span>
            </div>
            <p className="text-xs text-editorial-ink-muted mt-0.5 truncate max-w-[210px]">
              {vehicle.model}
            </p>
          </div>

          {/* Status Badge */}
          <div
            className={`px-3 py-1 rounded-full text-xs font-semibold flex items-center space-x-1.5 border ${
              isNormal
                ? 'bg-sage-50 text-sage-700 border-sage-200'
                : isJammed
                ? 'bg-terracotta-100 text-terracotta-800 border-terracotta-300 animate-pulse'
                : isSpoofed
                ? 'bg-ochre-100 text-ochre-800 border-ochre-300 animate-pulse'
                : 'bg-slateearth-100 text-slateearth-800 border-slateearth-300'
            }`}
          >
            {isNormal ? (
              <ShieldCheck className="w-3.5 h-3.5" />
            ) : isJammed ? (
              <ZapOff className="w-3.5 h-3.5" />
            ) : (
              <AlertOctagon className="w-3.5 h-3.5" />
            )}
            <span>{vehicle.status}</span>
          </div>
        </div>

        {/* Cargo & Driver Meta */}
        <div className="bg-editorial-surface-warm rounded-2xl p-3 border border-editorial-border-subtle mb-4 space-y-1.5 text-xs text-editorial-ink-secondary">
          <div className="flex items-center justify-between">
            <span className="flex items-center gap-1.5 text-editorial-ink-muted">
              <Package className="w-3.5 h-3.5 text-editorial-ink-muted" />
              Cargo:
            </span>
            <span className="font-medium text-editorial-ink truncate max-w-[170px]" title={vehicle.cargo_type}>
              {vehicle.cargo_type}
            </span>
          </div>
          <div className="flex items-center justify-between">
            <span className="flex items-center gap-1.5 text-editorial-ink-muted">
              <User className="w-3.5 h-3.5 text-editorial-ink-muted" />
              Driver:
            </span>
            <span className="font-medium text-editorial-ink">
              {vehicle.driver_name}
            </span>
          </div>
          <div className="flex items-center justify-between border-t border-editorial-border-subtle pt-1.5">
            <span className="flex items-center gap-1.5 text-editorial-ink-muted">
              <MapPin className="w-3.5 h-3.5 text-editorial-ink-muted" />
              Route:
            </span>
            <span className="font-medium text-editorial-ink truncate max-w-[170px]">
              {vehicle.route_origin} → {vehicle.route_destination}
            </span>
          </div>
        </div>

        {/* Dual Kinematic Speed Verification Block */}
        <div className="bg-editorial-surface rounded-2xl p-3 border border-editorial-border mb-4">
          <div className="flex items-center justify-between mb-2">
            <span className="text-[11px] font-semibold text-editorial-ink-secondary uppercase tracking-wider flex items-center gap-1">
              <Gauge className="w-3.5 h-3.5 text-editorial-ink-muted" />
              Kinematic Cross-Verification
            </span>
            <span
              className={`text-[11px] font-mono font-bold px-1.5 py-0.5 rounded ${
                isMismatch ? 'bg-terracotta-100 text-terracotta-700' : 'bg-sage-100 text-sage-700'
              }`}
            >
              Δ {speedDelta.toFixed(1)} km/h
            </span>
          </div>

          <div className="grid grid-cols-2 gap-2 text-center">
            {/* Physical Wheel Speed */}
            <div className="bg-editorial-surface-warm p-2 rounded-xl border border-editorial-border-subtle">
              <div className="text-[10px] text-editorial-ink-muted uppercase font-medium">
                J1939 CAN Wheel
              </div>
              <div className="text-base font-serif font-bold text-editorial-ink">
                {wheelSpeed.toFixed(1)} <span className="text-[10px] font-sans font-normal text-editorial-ink-muted">km/h</span>
              </div>
              <div className="text-[10px] font-mono text-editorial-ink-muted">
                {vehicle.current_telemetry.engine.engine_rpm} RPM
              </div>
            </div>

            {/* External GPS Speed */}
            <div className={`p-2 rounded-xl border ${
              isMismatch 
                ? 'bg-terracotta-50/50 border-terracotta-200' 
                : 'bg-editorial-surface-warm border-editorial-border-subtle'
            }`}>
              <div className="text-[10px] text-editorial-ink-muted uppercase font-medium">
                GNSS Sat Fix
              </div>
              <div className={`text-base font-serif font-bold ${
                isMismatch ? 'text-terracotta-700' : 'text-editorial-ink'
              }`}>
                {gpsSpeed.toFixed(1)} <span className="text-[10px] font-sans font-normal text-editorial-ink-muted">km/h</span>
              </div>
              <div className="text-[10px] font-mono text-editorial-ink-muted flex items-center justify-center gap-1">
                <Radio className="w-2.5 h-2.5" />
                {vehicle.current_telemetry.location.satellites_visible} Sats (HDOP {vehicle.current_telemetry.location.hdop.toFixed(1)})
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Card Actions & Footer */}
      <div className="space-y-2 pt-2 border-t border-editorial-border-subtle">
        {/* Main Inspect CTA */}
        <button
          onClick={() => onSelect(vehicle)}
          className="w-full flex items-center justify-center space-x-2 bg-editorial-surface-warm hover:bg-editorial-ink hover:text-editorial-surface text-editorial-ink font-semibold py-2.5 px-4 rounded-2xl border border-editorial-border text-xs transition-all shadow-soft-xs group"
        >
          <Activity className="w-3.5 h-3.5 text-editorial-ink-muted group-hover:text-editorial-surface" />
          <span>Inspect Forensics & Telemetry</span>
          <ChevronRight className="w-3.5 h-3.5 ml-auto text-editorial-ink-muted group-hover:text-editorial-surface group-hover:translate-x-0.5 transition-transform" />
        </button>

        {/* Quick Inject Sandbox buttons if normal */}
        {isNormal && (
          <div className="flex items-center gap-1.5 pt-1">
            <button
              onClick={() => onSimulateJam(vehicle.id)}
              className="flex-1 text-[11px] py-1 px-2 rounded-xl bg-editorial-surface hover:bg-terracotta-50 text-editorial-ink-muted hover:text-terracotta-700 border border-editorial-border hover:border-terracotta-200 transition-colors font-medium flex items-center justify-center gap-1"
              title="Test Jamming on this specific truck"
            >
              <Zap className="w-3 h-3" />
              Test Jam
            </button>
            <button
              onClick={() => onSimulateSpoof(vehicle.id)}
              className="flex-1 text-[11px] py-1 px-2 rounded-xl bg-editorial-surface hover:bg-ochre-50 text-editorial-ink-muted hover:text-ochre-700 border border-editorial-border hover:border-ochre-200 transition-colors font-medium flex items-center justify-center gap-1"
              title="Test Spoofing on this specific truck"
            >
              <Radio className="w-3 h-3" />
              Test Spoof
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
