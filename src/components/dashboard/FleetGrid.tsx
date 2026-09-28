import React from 'react';
import { Vehicle } from '../../types/telematics';
import { VehicleCard } from './VehicleCard';
import { SearchX, RotateCcw } from 'lucide-react';

interface FleetGridProps {
  vehicles: Vehicle[];
  onSelectVehicle: (vehicle: Vehicle) => void;
  onSimulateJam: (vehicleId: string) => void;
  onSimulateSpoof: (vehicleId: string) => void;
  onResetFilters: () => void;
}

export const FleetGrid: React.FC<FleetGridProps> = ({
  vehicles,
  onSelectVehicle,
  onSimulateJam,
  onSimulateSpoof,
  onResetFilters,
}) => {
  if (vehicles.length === 0) {
    return (
      <div className="bg-editorial-surface rounded-3xl border border-editorial-border p-12 text-center shadow-soft-sm my-8">
        <div className="w-12 h-12 rounded-2xl bg-editorial-surface-warm text-editorial-ink-muted flex items-center justify-center mx-auto mb-3 border border-editorial-border">
          <SearchX className="w-6 h-6" />
        </div>
        <h3 className="font-serif font-bold text-lg text-editorial-ink">No Monitored Vehicles Match Your Filters</h3>
        <p className="text-xs text-editorial-ink-secondary max-w-md mx-auto mt-1 mb-4">
          Try clearing your search query or switching your status filter to view all monitored commercial transport assets.
        </p>
        <button
          onClick={onResetFilters}
          className="inline-flex items-center space-x-2 bg-editorial-ink text-editorial-surface px-4 py-2 rounded-2xl text-xs font-semibold shadow-soft-xs hover:opacity-90 transition-opacity"
        >
          <RotateCcw className="w-3.5 h-3.5" />
          <span>Reset All Filters</span>
        </button>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
      {vehicles.map((vehicle) => (
        <VehicleCard
          key={vehicle.id}
          vehicle={vehicle}
          onSelect={onSelectVehicle}
          onSimulateJam={onSimulateJam}
          onSimulateSpoof={onSimulateSpoof}
        />
      ))}
    </div>
  );
};
