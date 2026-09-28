import React from 'react';
import { IncidentAlert, Vehicle } from '../../types/telematics';
import { Zap, Radio, PowerOff, CheckCircle2, ChevronRight, ShieldAlert } from 'lucide-react';

interface IncidentFeedProps {
  alerts: IncidentAlert[];
  vehicles: Vehicle[];
  onSelectVehicle: (vehicle: Vehicle) => void;
  onAcknowledgeAlert: (alertId: string) => void;
}

export const IncidentFeed: React.FC<IncidentFeedProps> = ({
  alerts,
  vehicles,
  onSelectVehicle,
  onAcknowledgeAlert,
}) => {
  return (
    <div className="bg-editorial-surface rounded-3xl border border-editorial-border p-5 shadow-soft-sm">
      <div className="flex items-center justify-between pb-4 mb-4 border-b border-editorial-border-subtle">
        <div className="flex items-center space-x-2">
          <div className="p-2 rounded-2xl bg-terracotta-50 text-terracotta-700 border border-terracotta-200">
            <ShieldAlert className="w-5 h-5" />
          </div>
          <div>
            <h3 className="font-serif font-bold text-lg text-editorial-ink">
              Live Cyber-Physical Incident Feed
            </h3>
            <p className="text-xs text-editorial-ink-secondary">
              Real-time heuristic & AI-triaged alerts flagged across commercial fleet transits.
            </p>
          </div>
        </div>
        <span className="text-xs font-mono font-semibold px-2.5 py-1 rounded-full bg-editorial-surface-warm text-editorial-ink-secondary border border-editorial-border">
          {alerts.filter((a) => !a.is_acknowledged).length} Unresolved
        </span>
      </div>

      {alerts.length === 0 ? (
        <div className="text-center py-10 text-editorial-ink-muted">
          <CheckCircle2 className="w-8 h-8 text-sage-600 mx-auto mb-2" />
          <p className="text-sm font-serif font-medium text-editorial-ink">Zero Active Threats Flagged</p>
          <p className="text-xs text-editorial-ink-muted mt-0.5">
            All fleet telematics streams are kinematic-consistent.
          </p>
        </div>
      ) : (
        <div className="space-y-3.5 max-h-[600px] overflow-y-auto pr-1">
          {alerts.map((alert) => {
            const vehicle = vehicles.find((v) => v.id === alert.vehicle_id);
            const isJam = alert.threat_type === 'GPS Jamming';
            const isSpoof = alert.threat_type === 'GNSS Spoofing';

            return (
              <div
                key={alert.id}
                className={`p-4 rounded-2xl border transition-all ${
                  alert.is_acknowledged
                    ? 'bg-editorial-surface-muted/40 border-editorial-border opacity-70'
                    : isJam
                    ? 'bg-terracotta-50/30 border-terracotta-200'
                    : isSpoof
                    ? 'bg-ochre-50/30 border-ochre-200'
                    : 'bg-slateearth-50/30 border-slateearth-200'
                }`}
              >
                {/* Alert Header */}
                <div className="flex items-start justify-between gap-2 mb-2">
                  <div className="flex items-center space-x-2">
                    <span className={`p-1.5 rounded-xl ${
                      isJam
                        ? 'bg-terracotta-100 text-terracotta-800'
                        : isSpoof
                        ? 'bg-ochre-100 text-ochre-800'
                        : 'bg-slateearth-100 text-slateearth-800'
                    }`}>
                      {isJam ? <Zap className="w-4 h-4" /> : isSpoof ? <Radio className="w-4 h-4" /> : <PowerOff className="w-4 h-4" />}
                    </span>
                    <div>
                      <h4 className="font-serif font-bold text-sm text-editorial-ink">
                        {alert.headline}
                      </h4>
                      <div className="flex items-center space-x-2 text-[11px] text-editorial-ink-muted mt-0.5">
                        <span className="font-mono font-medium text-editorial-ink-secondary">{alert.vehicle_name}</span>
                        <span>•</span>
                        <span>{new Date(alert.timestamp_utc).toLocaleTimeString()}</span>
                      </div>
                    </div>
                  </div>

                  <span className={`text-[10px] uppercase font-mono font-bold px-2 py-0.5 rounded-full border ${
                    alert.severity === 'critical'
                      ? 'bg-terracotta-100 text-terracotta-800 border-terracotta-300'
                      : 'bg-ochre-100 text-ochre-800 border-ochre-300'
                  }`}>
                    {alert.severity}
                  </span>
                </div>

                {/* Evidence snippet */}
                <p className="text-xs text-editorial-ink-secondary mb-3 bg-editorial-surface rounded-xl p-2.5 border border-editorial-border-subtle leading-relaxed">
                  {alert.physical_evidence}
                </p>

                {/* SOP Actions List */}
                <div className="mb-3 space-y-1">
                  <span className="text-[11px] font-semibold text-editorial-ink-muted uppercase tracking-wider">
                    Recommended Dispatcher SOP Actions:
                  </span>
                  <ul className="text-xs text-editorial-ink-secondary space-y-1 list-disc list-inside">
                    {alert.sop_actions.slice(0, 2).map((sop, idx) => (
                      <li key={idx} className="truncate">{sop}</li>
                    ))}
                  </ul>
                </div>

                {/* Alert Footer Actions */}
                <div className="flex items-center justify-between pt-2 border-t border-editorial-border-subtle gap-2">
                  <button
                    onClick={() => onAcknowledgeAlert(alert.id)}
                    className={`text-xs font-medium px-3 py-1.5 rounded-xl border transition-colors ${
                      alert.is_acknowledged
                        ? 'bg-sage-50 text-sage-700 border-sage-200 cursor-default'
                        : 'bg-editorial-surface hover:bg-editorial-surface-warm text-editorial-ink-secondary border-editorial-border'
                    }`}
                  >
                    {alert.is_acknowledged ? '✓ Acknowledged' : 'Acknowledge Incident'}
                  </button>

                  {vehicle && (
                    <button
                      onClick={() => onSelectVehicle(vehicle)}
                      className="text-xs font-semibold px-3 py-1.5 rounded-xl bg-editorial-ink text-editorial-surface hover:opacity-90 transition-opacity flex items-center space-x-1 shadow-soft-xs"
                    >
                      <span>Inspect {vehicle.id}</span>
                      <ChevronRight className="w-3 h-3" />
                    </button>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};
