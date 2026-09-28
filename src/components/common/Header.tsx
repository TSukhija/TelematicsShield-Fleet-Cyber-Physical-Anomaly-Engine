import React from 'react';
import { ShieldAlert, ShieldCheck, Play, Pause, Download, Radio, BookOpen } from 'lucide-react';
import { SimulationState, Vehicle, IncidentAlert } from '../../types/telematics';
import { exportFleetSummaryJson } from '../../utils/exportReport';

interface HeaderProps {
  simulation: SimulationState;
  vehicles: Vehicle[];
  alerts: IncidentAlert[];
  onToggleStreaming: () => void;
  onSetSpeed: (ms: number) => void;
  onOpenAbout?: () => void;
  isAboutActive?: boolean;
}

export const Header: React.FC<HeaderProps> = ({
  simulation,
  vehicles,
  alerts,
  onToggleStreaming,
  onSetSpeed,
  onOpenAbout,
  isAboutActive,
}) => {
  const activeThreats = vehicles.filter((v) => v.status !== 'Normal').length;
  const isHealthy = activeThreats === 0;

  return (
    <header className="bg-editorial-surface border-b border-editorial-border sticky top-0 z-30 transition-all duration-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3.5 flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        {/* Brand & Identity */}
        <div className="flex items-center space-x-3.5">
          <div className={`p-2.5 rounded-2xl flex items-center justify-center transition-colors ${
            isHealthy 
              ? 'bg-sage-100 text-sage-700 border border-sage-200' 
              : 'bg-terracotta-100 text-terracotta-700 border border-terracotta-200'
          }`}>
            {isHealthy ? (
              <ShieldCheck className="w-6 h-6" />
            ) : (
              <ShieldAlert className="w-6 h-6 animate-pulse" />
            )}
          </div>
          <div>
            <div className="flex items-center space-x-2">
              <h1 className="text-2xl font-serif font-semibold text-editorial-ink tracking-tight">
                TelematicsShield
              </h1>
              <span className="text-[11px] font-mono uppercase tracking-wider px-2 py-0.5 rounded-full bg-editorial-surface-muted text-editorial-ink-secondary border border-editorial-border">
                v1.4 SOC
              </span>
            </div>
            <p className="text-xs text-editorial-ink-secondary">
              Cyber-Physical Kinematic Anomaly & GNSS Jamming Detection Engine
            </p>
          </div>
        </div>

        {/* Live Stream Controls & Threat Status Pill */}
        <div className="flex flex-wrap items-center gap-3">
          {/* About / Learning Deck Button */}
          {onOpenAbout && (
            <button
              onClick={onOpenAbout}
              className={`flex items-center space-x-1.5 px-3 py-1.5 rounded-2xl border text-xs font-semibold transition-all shadow-soft-xs ${
                isAboutActive
                  ? 'bg-editorial-ink text-editorial-surface border-editorial-ink font-bold'
                  : 'bg-editorial-surface hover:bg-editorial-surface-warm text-editorial-ink border-editorial-border'
              }`}
              title="Open Educational Learning Deck & Systems Architecture"
            >
              <BookOpen className="w-3.5 h-3.5 text-sage-600" />
              <span>Learning Deck</span>
            </button>
          )}

          {/* Stream Status Indicator */}
          <div className="flex items-center space-x-2 bg-editorial-surface-warm px-3 py-1.5 rounded-2xl border border-editorial-border text-xs">
            <span className="relative flex h-2.5 w-2.5">
              {simulation.is_streaming && (
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-sage-500 opacity-75"></span>
              )}
              <span className={`relative inline-flex rounded-full h-2.5 w-2.5 ${
                simulation.is_streaming ? 'bg-sage-600' : 'bg-ochre-500'
              }`}></span>
            </span>
            <span className="font-medium text-editorial-ink-secondary flex items-center gap-1">
              <Radio className="w-3.5 h-3.5 text-editorial-ink-muted" />
              {simulation.is_streaming ? 'J1939 Stream Active' : 'Stream Paused'}
            </span>
            <span className="text-[10px] font-mono text-editorial-ink-muted border-l border-editorial-border pl-2">
              Tick #{simulation.tick_count}
            </span>
          </div>

          {/* Speed Selector */}
          <div className="flex items-center bg-editorial-surface-muted p-0.5 rounded-2xl border border-editorial-border text-xs font-mono">
            {[
              { label: '1s', ms: 1000 },
              { label: '3s', ms: 3000 },
              { label: '5s', ms: 5000 },
            ].map((opt) => (
              <button
                key={opt.ms}
                onClick={() => onSetSpeed(opt.ms)}
                className={`px-2.5 py-1 rounded-xl text-xs font-medium transition-all ${
                  simulation.interval_ms === opt.ms
                    ? 'bg-editorial-surface text-editorial-ink shadow-soft-xs font-semibold'
                    : 'text-editorial-ink-secondary hover:text-editorial-ink'
                }`}
              >
                {opt.label}
              </button>
            ))}
          </div>

          {/* Pause / Resume Button */}
          <button
            onClick={onToggleStreaming}
            title={simulation.is_streaming ? 'Pause Telemetry Stream' : 'Resume Telemetry Stream'}
            className="flex items-center space-x-1.5 bg-editorial-surface hover:bg-editorial-surface-warm text-editorial-ink px-3 py-1.5 rounded-2xl border border-editorial-border text-xs font-medium transition-colors shadow-soft-xs"
          >
            {simulation.is_streaming ? (
              <>
                <Pause className="w-3.5 h-3.5 text-editorial-ink-secondary" />
                <span>Pause</span>
              </>
            ) : (
              <>
                <Play className="w-3.5 h-3.5 text-sage-600" />
                <span>Resume</span>
              </>
            )}
          </button>

          {/* Export Snapshot */}
          <button
            onClick={() => exportFleetSummaryJson(vehicles, alerts)}
            title="Download Full Fleet Forensics Snapshot (JSON)"
            className="flex items-center space-x-1.5 bg-editorial-surface hover:bg-editorial-surface-warm text-editorial-ink px-3 py-1.5 rounded-2xl border border-editorial-border text-xs font-medium transition-colors shadow-soft-xs"
          >
            <Download className="w-3.5 h-3.5 text-editorial-ink-muted" />
            <span className="hidden sm:inline">Export Snapshot</span>
          </button>
        </div>
      </div>
    </header>
  );
};
