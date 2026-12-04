export interface TerrainTelemetry {
  elevation: string;
  velocity: string;
  fieldX: string;
  fieldZ: string;
  altitude: string;
  webglActive: boolean;
}

const DEFAULT_TELEMETRY: TerrainTelemetry = {
  elevation: '1.65m',
  velocity: '0.00v',
  fieldX: '0.0',
  fieldZ: '16.0',
  altitude: '4.8m',
  webglActive: true,
};

let latestTelemetry: TerrainTelemetry = DEFAULT_TELEMETRY;
const telemetryListeners = new Set<(telemetry: TerrainTelemetry) => void>();

/** Subscribe only interested components (e.g. expanded FlightMinimap) without re-rendering App root. */
export function subscribeTerrainTelemetry(
  listener: (telemetry: TerrainTelemetry) => void
): () => void {
  telemetryListeners.add(listener);
  listener(latestTelemetry);
  return () => {
    telemetryListeners.delete(listener);
  };
}

export function hasTerrainTelemetryListeners(): boolean {
  return telemetryListeners.size > 0;
}

export function publishTerrainTelemetry(next: TerrainTelemetry) {
  latestTelemetry = next;
  telemetryListeners.forEach((listener) => listener(next));
}
