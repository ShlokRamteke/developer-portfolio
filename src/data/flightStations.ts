export interface FlightStation {
  index: number;
  id: string;
  label: string;
  shortLabel: string;
  sectorCode: string;
  /** Camera position in 3D world space at this station */
  camPos: [number, number, number];
  /** Camera look-at target in 3D world space */
  lookAt: [number, number, number];
  /** Physical 3D beacon/artifact position grounded on the terrain */
  beaconPos: [number, number, number];
  amp: number;
  freq: number;
  amberBias: number;
}

export const FLIGHT_STATIONS: FlightStation[] = [
  {
    index: 0,
    id: 'hero',
    label: 'Identity',
    shortLabel: 'Identity',
    sectorCode: 'SEC-00 // ORIGIN',
    camPos: [0, 4.8, 30],
    lookAt: [1.2, 0.8, 16],
    beaconPos: [6.5, 1.4, 15],
    amp: 1.55,
    freq: 0.22,
    amberBias: 0.58,
  },
  {
    index: 1,
    id: 'capabilities',
    label: 'Capabilities',
    shortLabel: 'Stack',
    sectorCode: 'SEC-01 // MATRIX',
    camPos: [-6.5, 6.4, 15],
    lookAt: [-2.0, 0.2, 2],
    beaconPos: [-10.5, 1.8, 1],
    amp: 1.2,
    freq: 0.32,
    amberBias: 0.3,
  },
  {
    index: 2,
    id: 'experience',
    label: 'Experience',
    shortLabel: 'Work',
    sectorCode: 'SEC-02 // LOGS',
    camPos: [5.5, 4.4, 0],
    lookAt: [1.0, 0.5, -13],
    beaconPos: [10.0, 1.5, -12],
    amp: 1.42,
    freq: 0.2,
    amberBias: 0.7,
  },
  {
    index: 3,
    id: 'auxiliary-modules',
    label: 'Academic',
    shortLabel: 'Academic',
    sectorCode: 'SEC-03 // CREDENTIALS',
    camPos: [-4.5, 5.8, -14],
    lookAt: [-0.8, 0.4, -27],
    beaconPos: [-8.8, 1.6, -26],
    amp: 0.95,
    freq: 0.27,
    amberBias: 0.24,
  },
  {
    index: 4,
    id: 'services',
    label: 'AI Systems',
    shortLabel: 'Systems',
    sectorCode: 'SEC-04 // DEPLOYMENTS',
    camPos: [4.2, 5.2, -28],
    lookAt: [0.5, 0.7, -41],
    beaconPos: [9.5, 2.0, -40],
    amp: 1.82,
    freq: 0.29,
    amberBias: 0.78,
  },
  {
    index: 5,
    id: 'contact',
    label: 'Contact',
    shortLabel: 'Contact',
    sectorCode: 'SEC-05 // UPLINK',
    camPos: [0, 3.8, -42],
    lookAt: [0, 1.2, -56],
    beaconPos: [0, 1.8, -56],
    amp: 0.88,
    freq: 0.16,
    amberBias: 0.48,
  },
];
