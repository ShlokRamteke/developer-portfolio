import React, { useEffect, useState } from 'react';
import { ChevronUp, ChevronDown, MapPin, Play, Square } from 'lucide-react';
import { FLIGHT_STATIONS } from '../data/flightStations';
import { subscribeTerrainTelemetry, type TerrainTelemetry } from '../utils/terrainTelemetry';

interface FlightMinimapProps {
  flightProgress: number;
  activeIndex: number;
  autoFly: boolean;
  onToggleAutoFly: () => void;
  onWarpTo: (stationIndex: number) => void;
}

// Compact horizontal spline projection for the floating pill (width: 68, height: 24)
function toMiniXY(index: number, x: number): [number, number] {
  const mx = 6 + (index / (FLIGHT_STATIONS.length - 1)) * 56;
  const my = 12 - x * 0.65;
  return [mx, my];
}

const MINI_PTS = FLIGHT_STATIONS.map((s) => ({
  ...s,
  pt: toMiniXY(s.index, s.camPos[0]),
}));

const MINI_PATH_D = MINI_PTS.reduce((acc, item, i) => {
  const [x, y] = item.pt;
  if (i === 0) return `M ${x.toFixed(1)} ${y.toFixed(1)}`;
  const prev = MINI_PTS[i - 1].pt;
  const cx = ((prev[0] + x) / 2).toFixed(1);
  return `${acc} C ${cx} ${prev[1].toFixed(1)}, ${cx} ${y.toFixed(1)}, ${x.toFixed(1)} ${y.toFixed(1)}`;
}, '');

export function FlightMinimap({
  flightProgress,
  activeIndex,
  autoFly,
  onToggleAutoFly,
  onWarpTo,
}: FlightMinimapProps) {
  const [expanded, setExpanded] = useState(false);
  const [altitude, setAltitude] = useState('4.8m');

  useEffect(() => {
    if (!expanded) return;
    return subscribeTerrainTelemetry((t: TerrainTelemetry) => setAltitude(t.altitude));
  }, [expanded]);

  const clamped = Math.max(0, Math.min(FLIGHT_STATIONS.length - 1, flightProgress));
  const i0 = Math.floor(clamped);
  const i1 = Math.min(FLIGHT_STATIONS.length - 1, i0 + 1);
  const frac = clamped - i0;
  const p0 = MINI_PTS[i0].pt;
  const p1 = MINI_PTS[i1].pt;
  const camX = p0[0] + (p1[0] - p0[0]) * frac;
  const camY = p0[1] + (p1[1] - p0[1]) * frac;

  const currentStation = FLIGHT_STATIONS[activeIndex] || FLIGHT_STATIONS[0];

  return (
    <aside
      aria-label="3D Flight Radar and Station Warp"
      className="fixed bottom-5 right-5 z-30 hidden lg:flex flex-col items-end gap-2"
    >
      {/* Expandable station selector popover */}
      {expanded && (
        <div className="spatial-plate w-52 rounded-lg p-2.5">
          <div
            className="mb-1.5 flex items-center justify-between border-b pb-1.5 font-mono-tech text-xs text-[#9aa4b8]"
            style={{ borderColor: 'rgba(232, 238, 250, 0.08)' }}
          >
            <span>{currentStation.sectorCode}</span>
            <span className="text-[#62b6ff]">{altitude}</span>
          </div>
          <div className="flex flex-col gap-1">
            {FLIGHT_STATIONS.map((station) => {
              const active = station.index === activeIndex;
              return (
                <button
                  key={station.id}
                  type="button"
                  onClick={() => {
                    onWarpTo(station.index);
                    setExpanded(false);
                  }}
                  className="flex min-h-[40px] items-center justify-between rounded px-2.5 py-2 text-left font-mono-tech text-xs transition-colors"
                  style={{
                    backgroundColor: active ? 'rgba(255, 126, 54, 0.16)' : 'transparent',
                    color: active ? '#fff4ec' : '#b4bfd4',
                    border: active
                      ? '1px solid rgba(255, 126, 54, 0.5)'
                      : '1px solid transparent',
                  }}
                >
                  <span>{station.label}</span>
                  <span style={{ color: active ? '#ff7e36' : '#7f8ca6' }}>
                    0{station.index + 1}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      )}

      {/* Compact Floating Map Pill */}
      <div className="spatial-plate flex items-center gap-1.5 rounded-full px-2.5 py-0.5">
        <button
          type="button"
          onClick={() => setExpanded((prev) => !prev)}
          aria-expanded={expanded}
          aria-label="Toggle 3D flight station list"
          className="flex min-h-[44px] items-center gap-2 rounded-full pl-1 pr-1.5 text-left transition-colors hover:text-[#ff7e36]"
        >
          <svg viewBox="0 0 68 24" className="h-5 w-14 flex-shrink-0" aria-hidden="true">
            <path
              d={MINI_PATH_D}
              fill="none"
              stroke="rgba(98, 182, 255, 0.4)"
              strokeWidth="1.4"
              strokeDasharray="2 2"
            />
            {MINI_PTS.map((s) => (
              <circle
                key={s.id}
                cx={s.pt[0]}
                cy={s.pt[1]}
                r={s.index === activeIndex ? 2.6 : 1.7}
                fill={s.index === activeIndex ? '#ff7e36' : '#62b6ff'}
              />
            ))}
            <circle
              cx={camX}
              cy={camY}
              r="4.2"
              fill="rgba(255, 126, 54, 0.25)"
              stroke="#ff7e36"
              strokeWidth="1"
            />
          </svg>

          <span className="font-mono-tech text-xs font-medium text-[#f2f5fa]">
            0{activeIndex + 1}
            <span className="text-[#7f8ca6]">/0{FLIGHT_STATIONS.length}</span>
          </span>
          <span className="font-mono-tech text-xs text-[#b4bfd4]">
            {currentStation.shortLabel}
          </span>
          <MapPin className="h-3 w-3 text-[#62b6ff]" />
        </button>

        <div
          className="flex items-center gap-0.5 border-l pl-1"
          style={{ borderColor: 'rgba(232, 238, 250, 0.1)' }}
        >
          <button
            type="button"
            onClick={onToggleAutoFly}
            aria-label={autoFly ? 'Stop automatic 3D flight tour' : 'Start automatic 3D flight tour'}
            title={autoFly ? 'Stop Auto-Fly' : 'Auto-Fly Tour'}
            className="flex h-11 w-11 items-center justify-center rounded-full transition-colors hover:bg-white/10"
            style={{ color: autoFly ? '#ff7e36' : '#62b6ff' }}
          >
            {autoFly ? <Square className="h-3.5 w-3.5" /> : <Play className="h-3.5 w-3.5" />}
          </button>
          <button
            type="button"
            disabled={activeIndex === 0}
            onClick={() => onWarpTo(Math.max(0, activeIndex - 1))}
            aria-label="Previous 3D station"
            className="flex h-11 w-11 items-center justify-center rounded-full text-[#b4bfd4] transition-colors hover:bg-white/10 hover:text-[#f2f5fa] disabled:opacity-30 disabled:cursor-not-allowed"
          >
            <ChevronUp className="h-4 w-4" />
          </button>
          <button
            type="button"
            disabled={activeIndex === FLIGHT_STATIONS.length - 1}
            onClick={() => onWarpTo(Math.min(FLIGHT_STATIONS.length - 1, activeIndex + 1))}
            aria-label="Next 3D station"
            className="flex h-11 w-11 items-center justify-center rounded-full text-[#ff7e36] transition-colors hover:bg-[#ff7e36]/15 disabled:opacity-30 disabled:cursor-not-allowed"
          >
            <ChevronDown className="h-4 w-4" />
          </button>
        </div>
      </div>
    </aside>
  );
}
