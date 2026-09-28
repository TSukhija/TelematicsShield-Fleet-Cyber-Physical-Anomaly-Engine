import React from 'react';
import { Truck, ShieldCheck, ZapOff, Compass, DollarSign, Gauge } from 'lucide-react';
import { Vehicle } from '../../types/telematics';

interface FleetMetricsProps {
  vehicles: Vehicle[];
}

export const FleetMetrics: React.FC<FleetMetricsProps> = ({ vehicles }) => {
  const totalVehicles = vehicles.length;
  const normalVehicles = vehicles.filter((v) => v.status === 'Normal').length;
  const jammedVehicles = vehicles.filter((v) => v.status === 'Jammed').length;
  const spoofedVehicles = vehicles.filter((v) => v.status === 'Spoofed').length;
  const disconnectedVehicles = vehicles.filter((v) => v.status === 'Disconnected').length;

  const cargoAtRisk = vehicles
    .filter((v) => v.status !== 'Normal')
    .reduce((acc, curr) => acc + curr.cargo_value_usd, 0);

  const avgIntegrity = Math.round(
    vehicles.reduce((acc, v) => acc + (100 - v.current_telemetry.anomaly_risk_score), 0) /
      Math.max(1, totalVehicles)
  );

  return (
    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3.5 mb-6">
      {/* Total Active Assets */}
      <div className="bg-editorial-surface p-4 rounded-3xl border border-editorial-border shadow-soft-xs flex flex-col justify-between">
        <div className="flex items-center justify-between text-editorial-ink-muted mb-2">
          <span className="text-xs font-medium uppercase tracking-wider">Fleet Total</span>
          <Truck className="w-4 h-4 text-editorial-ink-secondary" />
        </div>
        <div>
          <div className="text-2xl font-serif font-bold text-editorial-ink">{totalVehicles}</div>
          <div className="text-[11px] text-editorial-ink-muted mt-0.5">Class 8 Heavy Transits</div>
        </div>
      </div>

      {/* Normal Baseline */}
      <div className="bg-editorial-surface p-4 rounded-3xl border border-editorial-border shadow-soft-xs flex flex-col justify-between">
        <div className="flex items-center justify-between text-sage-600 mb-2">
          <span className="text-xs font-medium uppercase tracking-wider">Baseline Safe</span>
          <ShieldCheck className="w-4 h-4" />
        </div>
        <div>
          <div className="text-2xl font-serif font-bold text-sage-700">{normalVehicles}</div>
          <div className="text-[11px] text-sage-600 mt-0.5">Kinematic Match 100%</div>
        </div>
      </div>

      {/* Jamming Incidents */}
      <div className="bg-editorial-surface p-4 rounded-3xl border border-editorial-border shadow-soft-xs flex flex-col justify-between">
        <div className="flex items-center justify-between text-terracotta-600 mb-2">
          <span className="text-xs font-medium uppercase tracking-wider">GPS Jammed</span>
          <ZapOff className="w-4 h-4" />
        </div>
        <div>
          <div className="text-2xl font-serif font-bold text-terracotta-700">{jammedVehicles}</div>
          <div className="text-[11px] text-terracotta-600 mt-0.5">Wheel ≠ GPS Speed</div>
        </div>
      </div>

      {/* Spoofing Incidents */}
      <div className="bg-editorial-surface p-4 rounded-3xl border border-editorial-border shadow-soft-xs flex flex-col justify-between">
        <div className="flex items-center justify-between text-ochre-600 mb-2">
          <span className="text-xs font-medium uppercase tracking-wider">GNSS Spoofed</span>
          <Compass className="w-4 h-4" />
        </div>
        <div>
          <div className="text-2xl font-serif font-bold text-ochre-700">
            {spoofedVehicles + disconnectedVehicles}
          </div>
          <div className="text-[11px] text-ochre-600 mt-0.5">Impossible Velocity</div>
        </div>
      </div>

      {/* Cargo Value at Risk */}
      <div className="bg-editorial-surface p-4 rounded-3xl border border-editorial-border shadow-soft-xs flex flex-col justify-between">
        <div className="flex items-center justify-between text-editorial-ink-muted mb-2">
          <span className="text-xs font-medium uppercase tracking-wider">Cargo At Risk</span>
          <DollarSign className="w-4 h-4 text-editorial-ink-secondary" />
        </div>
        <div>
          <div className="text-2xl font-serif font-bold text-editorial-ink">
            ${(cargoAtRisk / 1000000).toFixed(2)}M
          </div>
          <div className="text-[11px] text-editorial-ink-muted mt-0.5">High-Value Freight</div>
        </div>
      </div>

      {/* Overall Kinematic Integrity */}
      <div className="bg-editorial-surface p-4 rounded-3xl border border-editorial-border shadow-soft-xs flex flex-col justify-between">
        <div className="flex items-center justify-between text-editorial-ink-muted mb-2">
          <span className="text-xs font-medium uppercase tracking-wider">Kinetic Score</span>
          <Gauge className="w-4 h-4 text-editorial-ink-secondary" />
        </div>
        <div>
          <div className="text-2xl font-serif font-bold text-editorial-ink">{avgIntegrity}%</div>
          <div className="text-[11px] text-editorial-ink-muted mt-0.5">Fleet Truth Ratio</div>
        </div>
      </div>
    </div>
  );
};
