import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { FLIGHT_STATIONS } from '../data/flightStations';

export type TerrainPreset = 'manifold' | 'seismic' | 'orbit';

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
export function subscribeTerrainTelemetry(listener: (telemetry: TerrainTelemetry) => void): () => void {
  telemetryListeners.add(listener);
  listener(latestTelemetry);
  return () => {
    telemetryListeners.delete(listener);
  };
}

function publishTerrainTelemetry(next: TerrainTelemetry) {
  latestTelemetry = next;
  telemetryListeners.forEach((listener) => listener(next));
}

interface TerrainCanvasProps {
  activeSection: string;
  flightProgress: number;
  serviceSubProgress?: number;
  isFlightMode: boolean;
  preset: TerrainPreset;
  motionEnabled: boolean;
  hoverPulse: number;
  shockTrigger: number;
  onTelemetry?: (telemetry: TerrainTelemetry) => void;
}

const PRESET_MODIFIERS: Record<
  TerrainPreset,
  { ampMul: number; freqMul: number; speed: number; contourDensity: number }
> = {
  manifold: { ampMul: 1.08, freqMul: 1.0, speed: 0.28, contourDensity: 5.4 },
  seismic: { ampMul: 1.48, freqMul: 1.32, speed: 0.45, contourDensity: 7.6 },
  orbit: { ampMul: 0.78, freqMul: 0.78, speed: 0.21, contourDensity: 3.9 },
};

const NOISE_GLSL = /* glsl */ `
  vec3 mod289(vec3 x) { return x - floor(x * (1.0 / 289.0)) * 289.0; }
  vec2 mod289(vec2 x) { return x - floor(x * (1.0 / 289.0)) * 289.0; }
  vec3 permute(vec3 x) { return mod289(((x * 34.0) + 1.0) * x); }

  float snoise(vec2 v) {
    const vec4 C = vec4(0.211324865405187, 0.366025403784439, -0.577350269189626, 0.024390243902439);
    vec2 i  = floor(v + dot(v, C.yy));
    vec2 x0 = v - i + dot(i, C.xx);
    vec2 i1 = (x0.x > x0.y) ? vec2(1.0, 0.0) : vec2(0.0, 1.0);
    vec4 x12 = x0.xyxy + C.xxzz;
    x12.xy -= i1;
    i = mod289(i);
    vec3 p = permute(permute(i.y + vec3(0.0, i1.y, 1.0)) + i.x + vec3(0.0, i1.x, 1.0));
    vec3 m = max(0.5 - vec3(dot(x0, x0), dot(x12.xy, x12.xy), dot(x12.zw, x12.zw)), 0.0);
    m = m * m;
    m = m * m;
    vec3 x = 2.0 * fract(p * C.www) - 1.0;
    vec3 h = abs(x) - 0.5;
    vec3 ox = floor(x + 0.5);
    vec3 a0 = x - ox;
    m *= 1.79284291400159 - 0.85373472095314 * (a0 * a0 + h * h);
    vec3 g;
    g.x = a0.x * x0.x + h.x * x0.y;
    g.yz = a0.yz * x12.xz + h.yz * x12.yw;
    return 130.0 * dot(m, g);
  }

  float fbm(vec2 p, float time, float scrollPhase) {
    float v = 0.0;
    float a = 0.52;
    vec2 shift = vec2(100.0 + scrollPhase * 1.1, 42.0 - scrollPhase * 0.6);
    for (int i = 0; i < 4; i++) {
      v += a * snoise(p + vec2(time * 0.32, -time * 0.2));
      p = p * 2.02 + shift;
      a *= 0.48;
    }
    return v;
  }

  float computeElevation(
    vec2 xz,
    float time,
    float amp,
    float freq,
    float scrollPhase,
    float scrollVel,
    vec2 mouseWorld,
    float mouseEnergy,
    float pulse,
    vec2 shockOrigin,
    float shockAge
  ) {
    float base = fbm(xz * freq, time, scrollPhase) * amp;
    float ridge = abs(snoise(xz * (freq * 1.6) - vec2(0.0, time * 0.4))) * (amp * 0.45);
    float dist = length(xz - mouseWorld);
    float ripple = sin(dist * 2.0 - time * 4.5) * exp(-dist * 0.21) * mouseEnergy * 0.82;
    float dome = exp(-dist * dist * 0.075) * mouseEnergy * 1.25;
    float velSurge = sin(xz.y * 0.4 + scrollPhase * 3.5) * clamp(scrollVel, -1.6, 1.6) * 0.25;
    float cardPulse = sin(length(xz - mouseWorld) * 0.5 - time * 3.0) * pulse * 0.35;

    // Expanding radial shockwave ring
    float shock = 0.0;
    if (shockAge >= 0.0 && shockAge < 3.5) {
      float shockRadius = shockAge * 12.5;
      float ringDist = abs(length(xz - shockOrigin) - shockRadius);
      float ringEnv = exp(-ringDist * 0.48) * exp(-shockAge * 0.85);
      shock = sin(ringDist * 1.4) * ringEnv * 1.85 + ringEnv * 1.15;
    }

    return base + ridge + ripple + dome + velSurge + cardPulse + shock;
  }
`;

const SKY_VERTEX = /* glsl */ `
  varying vec3 vWorldDir;
  void main() {
    vec4 wp = modelMatrix * vec4(position, 1.0);
    vWorldDir = normalize(position);
    gl_Position = projectionMatrix * viewMatrix * wp;
  }
`;

const SKY_FRAGMENT = /* glsl */ `
  uniform float uTime;
  uniform float uAmberBias;
  varying vec3 vWorldDir;

  void main() {
    float h = clamp(vWorldDir.y, -0.3, 1.0);
    vec3 zenith = vec3(0.02, 0.025, 0.045);
    vec3 horizon = mix(vec3(0.055, 0.11, 0.22), vec3(0.18, 0.085, 0.05), uAmberBias * 0.65);

    float band = exp(-abs(h - 0.04) * 5.2);
    float glowWave = 0.85 + 0.15 * sin(vWorldDir.x * 3.5 + uTime * 0.7);
    vec3 col = mix(zenith, horizon * glowWave, band * 0.85);

    // Subtle upper atmospheric aurora arc
    float arc = exp(-pow((h - 0.22 - 0.04 * sin(vWorldDir.x * 2.2 + uTime * 0.4)) * 7.5, 2.0));
    col += vec3(0.12, 0.28, 0.52) * arc * 0.28;

    gl_FragColor = vec4(col, 0.9);
  }
`;

const TERRAIN_VERTEX = /* glsl */ `
  uniform float uTime;
  uniform float uAmplitude;
  uniform float uFrequency;
  uniform float uScrollPhase;
  uniform float uScrollVelocity;
  uniform vec2 uMouseWorld;
  uniform float uMouseEnergy;
  uniform float uHoverPulse;
  uniform vec2 uCameraXZ;
  uniform vec2 uShockOrigin;
  uniform float uShockAge;

  varying float vElevation;
  varying float vDistToMouse;
  varying float vShockRing;
  varying vec2 vWorldXZ;
  varying float vEdgeFade;
  varying vec3 vNormalEst;

  ${NOISE_GLSL}

  void main() {
    vec4 worldBase = modelMatrix * vec4(position, 1.0);
    vec2 xz = worldBase.xz;

    float elev = computeElevation(
      xz, uTime, uAmplitude, uFrequency, uScrollPhase, uScrollVelocity,
      uMouseWorld, uMouseEnergy, uHoverPulse, uShockOrigin, uShockAge
    );

    // Central finite differences for sculptural directional normal lighting
    float eps = 0.35;
    float ex = computeElevation(
      xz + vec2(eps, 0.0), uTime, uAmplitude, uFrequency, uScrollPhase, uScrollVelocity,
      uMouseWorld, uMouseEnergy, uHoverPulse, uShockOrigin, uShockAge
    );
    float ez = computeElevation(
      xz + vec2(0.0, eps), uTime, uAmplitude, uFrequency, uScrollPhase, uScrollVelocity,
      uMouseWorld, uMouseEnergy, uHoverPulse, uShockOrigin, uShockAge
    );
    vNormalEst = normalize(vec3(elev - ex, eps, elev - ez));

    vec3 displaced = position;
    displaced.z += elev;

    vec4 finalWorld = modelMatrix * vec4(displaced, 1.0);
    vElevation = elev;
    vWorldXZ = finalWorld.xz;
    vDistToMouse = length(finalWorld.xz - uMouseWorld);

    float shockRing = 0.0;
    if (uShockAge >= 0.0 && uShockAge < 3.5) {
      float r = uShockAge * 12.5;
      shockRing = exp(-abs(length(finalWorld.xz - uShockOrigin) - r) * 0.55) * exp(-uShockAge * 0.75);
    }
    vShockRing = shockRing;

    float distFromCam = length(finalWorld.xz - uCameraXZ);
    vEdgeFade = 1.0 - smoothstep(22.0, 50.0, distFromCam);

    gl_Position = projectionMatrix * viewMatrix * finalWorld;
  }
`;

const TERRAIN_FRAGMENT = /* glsl */ `
  uniform float uContourDensity;
  uniform float uAmberBias;
  uniform float uMouseEnergy;
  uniform float uHoverPulse;

  varying float vElevation;
  varying float vDistToMouse;
  varying float vShockRing;
  varying vec2 vWorldXZ;
  varying float vEdgeFade;
  varying vec3 vNormalEst;

  void main() {
    float contourCoord = vElevation * uContourDensity;
    float contourDist = abs(fract(contourCoord - 0.5) - 0.5) / max(fwidth(contourCoord), 0.0001);
    float contourLine = 1.0 - min(contourDist, 1.0);

    vec2 gridCoord = vWorldXZ * 0.65;
    vec2 gridDeriv = max(fwidth(gridCoord), vec2(0.0001));
    vec2 gridDist = abs(fract(gridCoord - 0.5) - 0.5) / gridDeriv;
    float gridLine = 1.0 - min(min(gridDist.x, gridDist.y), 1.0);

    // Dual-key directional lighting across the volcanic relief
    vec3 warmKeyDir = normalize(vec3(0.65, 0.58, 0.45));
    vec3 coolFillDir = normalize(vec3(-0.7, 0.45, -0.5));
    float warmDiff = max(dot(vNormalEst, warmKeyDir), 0.0);
    float coolDiff = max(dot(vNormalEst, coolFillDir), 0.0);

    vec3 deepObsidian = vec3(0.025, 0.033, 0.06);
    vec3 cobalt = vec3(0.384, 0.714, 1.0);
    vec3 amber = vec3(1.0, 0.494, 0.212);

    float elevNorm = clamp((vElevation + 0.8) / 2.9, 0.0, 1.0);
    float mouseWake = exp(-vDistToMouse * 0.24) * uMouseEnergy;

    vec3 ridgeColor = mix(cobalt, amber, clamp(elevNorm * 0.85 + uAmberBias * 0.35 + mouseWake * 0.5, 0.0, 1.0));
    vec3 litBody = deepObsidian + amber * warmDiff * 0.16 + cobalt * coolDiff * 0.12;
    vec3 surfaceColor = mix(litBody, ridgeColor * 0.34, elevNorm * 0.7);

    surfaceColor += ridgeColor * contourLine * (0.58 + elevNorm * 0.62 + uHoverPulse * 0.25);
    surfaceColor += cobalt * gridLine * 0.11;
    surfaceColor += amber * mouseWake * contourLine * 0.75;
    surfaceColor += mix(cobalt, amber, 0.65) * vShockRing * (0.85 + contourLine * 0.65);

    float alpha = (0.2 + contourLine * 0.76 + gridLine * 0.15 + mouseWake * 0.25 + vShockRing * 0.45) * vEdgeFade;
    gl_FragColor = vec4(surfaceColor, clamp(alpha, 0.0, 0.96));
  }
`;

const PARTICLES_VERTEX = /* glsl */ `
  attribute float aSeed;
  attribute float aLift;

  uniform float uTime;
  uniform float uAmplitude;
  uniform float uFrequency;
  uniform float uScrollPhase;
  uniform float uScrollVelocity;
  uniform vec2 uMouseWorld;
  uniform float uMouseEnergy;
  uniform float uHoverPulse;
  uniform float uPixelRatio;
  uniform vec2 uCameraXZ;
  uniform vec2 uShockOrigin;
  uniform float uShockAge;

  varying float vElevation;
  varying float vWake;
  varying float vFade;

  ${NOISE_GLSL}

  void main() {
    vec2 xz = position.xz;
    float elev = computeElevation(
      xz, uTime, uAmplitude, uFrequency, uScrollPhase, uScrollVelocity,
      uMouseWorld, uMouseEnergy, uHoverPulse, uShockOrigin, uShockAge
    );

    float floatY = sin(uTime * 0.95 + aSeed * 6.2831) * 0.26 + aLift;
    float dist = length(xz - uMouseWorld);
    float wake = exp(-dist * 0.24) * uMouseEnergy;

    float shockLift = 0.0;
    if (uShockAge >= 0.0 && uShockAge < 3.5) {
      float r = uShockAge * 12.5;
      shockLift = exp(-abs(length(xz - uShockOrigin) - r) * 0.5) * exp(-uShockAge * 0.7) * 1.4;
    }

    vec3 finalPos = vec3(xz.x, elev + floatY + wake * 0.9 + shockLift, xz.y);
    vec4 mvPos = modelViewMatrix * vec4(finalPos, 1.0);

    vElevation = elev;
    vWake = max(wake, shockLift * 0.75);
    float distFromCam = length(xz - uCameraXZ);
    vFade = 1.0 - smoothstep(18.0, 44.0, distFromCam);

    float baseSize = (18.0 + aSeed * 20.0 + vWake * 20.0) * uPixelRatio;
    gl_PointSize = clamp(baseSize / max(-mvPos.z, 1.0), 1.8, 10.5);
    gl_Position = projectionMatrix * mvPos;
  }
`;

const PARTICLES_FRAGMENT = /* glsl */ `
  uniform float uAmberBias;

  varying float vElevation;
  varying float vWake;
  varying float vFade;

  void main() {
    float d = length(gl_PointCoord - vec2(0.5));
    if (d > 0.5) discard;
    float glow = pow(1.0 - d * 2.0, 1.65);

    vec3 cobalt = vec3(0.384, 0.714, 1.0);
    vec3 amber = vec3(1.0, 0.52, 0.23);
    float mixFactor = clamp((vElevation + 0.45) * 0.44 + uAmberBias * 0.28 + vWake * 0.8, 0.0, 1.0);
    vec3 color = mix(cobalt, amber, mixFactor);

    gl_FragColor = vec4(color, glow * 0.9 * vFade);
  }
`;

function sampleStationBlend(progress: number) {
  const clamped = Math.max(0, Math.min(FLIGHT_STATIONS.length - 1, progress));
  const i0 = Math.floor(clamped);
  const i1 = Math.min(FLIGHT_STATIONS.length - 1, i0 + 1);
  const t = clamped - i0;
  const s0 = FLIGHT_STATIONS[i0];
  const s1 = FLIGHT_STATIONS[i1];
  return {
    amp: THREE.MathUtils.lerp(s0.amp, s1.amp, t),
    freq: THREE.MathUtils.lerp(s0.freq, s1.freq, t),
    amberBias: THREE.MathUtils.lerp(s0.amberBias, s1.amberBias, t),
  };
}

export function TerrainCanvas({
  activeSection,
  flightProgress,
  serviceSubProgress = 0,
  isFlightMode,
  preset,
  motionEnabled,
  hoverPulse,
  shockTrigger,
  onTelemetry,
}: TerrainCanvasProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [webglReady, setWebglReady] = useState(true);

  const stateRef = useRef({
    activeSection,
    flightProgress,
    serviceSubProgress,
    isFlightMode,
    preset,
    motionEnabled,
    hoverPulse,
    shockTrigger,
    onTelemetry,
  });

  useEffect(() => {
    stateRef.current = {
      activeSection,
      flightProgress,
      serviceSubProgress,
      isFlightMode,
      preset,
      motionEnabled,
      hoverPulse,
      shockTrigger,
      onTelemetry,
    };
  }, [
    activeSection,
    flightProgress,
    serviceSubProgress,
    isFlightMode,
    preset,
    motionEnabled,
    hoverPulse,
    shockTrigger,
    onTelemetry,
  ]);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: true,
        powerPreference: 'high-performance',
      });
    } catch {
      setWebglReady(false);
      const fallback: TerrainTelemetry = {
        elevation: '0.00m',
        velocity: '0.00v',
        fieldX: '0.0',
        fieldZ: '0.0',
        altitude: '0.0m',
        webglActive: false,
      };
      publishTerrainTelemetry(fallback);
      onTelemetry?.(fallback);
      return;
    }

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    renderer.setPixelRatio(dpr);
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setClearColor(0x06070b, 1);
    renderer.domElement.style.width = '100%';
    renderer.domElement.style.height = '100%';
    renderer.domElement.style.display = 'block';
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    scene.fog = new THREE.FogExp2(0x06070b, 0.017);

    const camera = new THREE.PerspectiveCamera(
      48,
      window.innerWidth / window.innerHeight,
      0.1,
      160
    );
    camera.position.set(...FLIGHT_STATIONS[0].camPos);

    // 0. Atmospheric Horizon Sky Dome (follows camera position)
    const skyGeo = new THREE.SphereGeometry(82, 32, 20);
    const skyUniforms = {
      uTime: { value: 1.8 },
      uAmberBias: { value: 0.58 },
    };
    const skyMat = new THREE.ShaderMaterial({
      vertexShader: SKY_VERTEX,
      fragmentShader: SKY_FRAGMENT,
      uniforms: skyUniforms,
      side: THREE.BackSide,
      depthWrite: false,
    });
    const skyDome = new THREE.Mesh(skyGeo, skyMat);
    scene.add(skyDome);

    // 1. Flight Splines (Camera + LookAt + Highway Ribbon)
    const camCurve = new THREE.CatmullRomCurve3(
      FLIGHT_STATIONS.map((s) => new THREE.Vector3(...s.camPos)),
      false,
      'catmullrom',
      0.5
    );
    const lookCurve = new THREE.CatmullRomCurve3(
      FLIGHT_STATIONS.map((s) => new THREE.Vector3(...s.lookAt)),
      false,
      'catmullrom',
      0.5
    );

    const ribbonPoints = lookCurve.getPoints(160).map((p) => new THREE.Vector3(p.x, -0.92, p.z));
    const ribbonCurve = new THREE.CatmullRomCurve3(ribbonPoints);
    const ribbonGeo = new THREE.TubeGeometry(ribbonCurve, 180, 0.05, 6, false);
    const ribbonMat = new THREE.MeshBasicMaterial({
      color: 0x62b6ff,
      transparent: true,
      opacity: 0.3,
      wireframe: true,
    });
    const ribbonMesh = new THREE.Mesh(ribbonGeo, ribbonMat);
    scene.add(ribbonMesh);

    const splinePulseCount = 120;
    const splinePulseGeo = new THREE.BufferGeometry();
    const splinePulsePos = new Float32Array(splinePulseCount * 3);
    const splinePulseOffsets = Array.from({ length: splinePulseCount }, (_, i) => i / splinePulseCount);
    splinePulseGeo.setAttribute('position', new THREE.BufferAttribute(splinePulsePos, 3));
    const splinePulseMat = new THREE.PointsMaterial({
      color: 0xff7e36,
      size: 0.22,
      transparent: true,
      opacity: 0.92,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });
    const splinePulses = new THREE.Points(splinePulseGeo, splinePulseMat);
    scene.add(splinePulses);

    // 2. Sculpted Generative Shader Terrain Plane
    const terrainGeo = new THREE.PlaneGeometry(96, 142, 156, 216);
    const cameraXZ = new THREE.Vector2(FLIGHT_STATIONS[0].camPos[0], FLIGHT_STATIONS[0].camPos[2]);

    const terrainUniforms = {
      uTime: { value: 1.8 },
      uAmplitude: { value: 1.65 },
      uFrequency: { value: 0.22 },
      uScrollPhase: { value: 0 },
      uScrollVelocity: { value: 0 },
      uMouseWorld: { value: new THREE.Vector2(0, 16) },
      uMouseEnergy: { value: 0.25 },
      uHoverPulse: { value: 0 },
      uContourDensity: { value: 5.4 },
      uAmberBias: { value: 0.58 },
      uCameraXZ: { value: cameraXZ },
      uShockOrigin: { value: new THREE.Vector2(0, 16) },
      uShockAge: { value: 0.65 },
    };

    const terrainMat = new THREE.ShaderMaterial({
      vertexShader: TERRAIN_VERTEX,
      fragmentShader: TERRAIN_FRAGMENT,
      uniforms: terrainUniforms,
      transparent: true,
      depthWrite: false,
      side: THREE.DoubleSide,
    });

    const terrainMesh = new THREE.Mesh(terrainGeo, terrainMat);
    terrainMesh.rotation.x = -Math.PI / 2;
    terrainMesh.position.set(0, -1.7, -14);
    scene.add(terrainMesh);

    // 3. Interactive Particle Manifold
    const particleCount = 3400;
    const pPositions = new Float32Array(particleCount * 3);
    const pSeeds = new Float32Array(particleCount);
    const pLifts = new Float32Array(particleCount);

    for (let i = 0; i < particleCount; i++) {
      const px = (Math.random() - 0.5) * 76;
      const pz = 35 - Math.random() * 105;
      pPositions[i * 3] = px;
      pPositions[i * 3 + 1] = -1.7;
      pPositions[i * 3 + 2] = pz;
      pSeeds[i] = Math.random();
      pLifts[i] = 0.25 + Math.random() * 1.65;
    }

    const particleGeo = new THREE.BufferGeometry();
    particleGeo.setAttribute('position', new THREE.BufferAttribute(pPositions, 3));
    particleGeo.setAttribute('aSeed', new THREE.BufferAttribute(pSeeds, 1));
    particleGeo.setAttribute('aLift', new THREE.BufferAttribute(pLifts, 1));

    const particleUniforms = {
      uTime: terrainUniforms.uTime,
      uAmplitude: terrainUniforms.uAmplitude,
      uFrequency: terrainUniforms.uFrequency,
      uScrollPhase: terrainUniforms.uScrollPhase,
      uScrollVelocity: terrainUniforms.uScrollVelocity,
      uMouseWorld: terrainUniforms.uMouseWorld,
      uMouseEnergy: terrainUniforms.uMouseEnergy,
      uHoverPulse: terrainUniforms.uHoverPulse,
      uAmberBias: terrainUniforms.uAmberBias,
      uCameraXZ: terrainUniforms.uCameraXZ,
      uShockOrigin: terrainUniforms.uShockOrigin,
      uShockAge: terrainUniforms.uShockAge,
      uPixelRatio: { value: dpr },
    };

    const particleMat = new THREE.ShaderMaterial({
      vertexShader: PARTICLES_VERTEX,
      fragmentShader: PARTICLES_FRAGMENT,
      uniforms: particleUniforms,
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    });

    const particles = new THREE.Points(particleGeo, particleMat);
    particles.position.y = -1.6;
    scene.add(particles);

    // 4. Six Physical 3D Spatial Station Beacons with Gyroscopes + Vertex Nodes
    const disposableGeos: THREE.BufferGeometry[] = [];
    const disposableMats: THREE.Material[] = [];

    const artifactFactories = [
      () => new THREE.IcosahedronGeometry(1.3, 1),
      () => new THREE.OctahedronGeometry(1.25, 1),
      () => new THREE.DodecahedronGeometry(1.18, 0),
      () => new THREE.OctahedronGeometry(1.15, 0),
      () => new THREE.TorusKnotGeometry(0.82, 0.24, 64, 10),
      () => new THREE.IcosahedronGeometry(1.25, 0),
    ];

    const stationBeacons = FLIGHT_STATIONS.map((station, idx) => {
      const group = new THREE.Group();
      group.position.set(...station.beaconPos);

      const primaryColor = idx % 2 === 0 ? 0xff7e36 : 0x62b6ff;
      const secondaryColor = idx % 2 === 0 ? 0x62b6ff : 0xff7e36;

      // Grounding pylon light beam
      const pylonGeo = new THREE.CylinderGeometry(0.025, 0.025, 4.6, 8);
      const pylonMat = new THREE.MeshBasicMaterial({
        color: primaryColor,
        transparent: true,
        opacity: 0.34,
      });
      const pylon = new THREE.Mesh(pylonGeo, pylonMat);
      pylon.position.y = -2.0;
      group.add(pylon);

      // Faceted wireframe core + glowing vertex points
      const coreGeo = artifactFactories[idx]();
      const coreEdges = new THREE.EdgesGeometry(coreGeo);
      const coreMat = new THREE.LineBasicMaterial({
        color: primaryColor,
        transparent: true,
        opacity: 0.65,
      });
      const coreWire = new THREE.LineSegments(coreEdges, coreMat);
      group.add(coreWire);

      const nodePtsMat = new THREE.PointsMaterial({
        color: secondaryColor,
        size: 0.14,
        transparent: true,
        opacity: 0.9,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
      });
      const nodePts = new THREE.Points(coreGeo, nodePtsMat);
      group.add(nodePts);

      // Dual counter-rotating gyroscope rings
      const ringGeo1 = new THREE.TorusGeometry(2.0, 0.018, 8, 84);
      const ringMat1 = new THREE.MeshBasicMaterial({
        color: secondaryColor,
        transparent: true,
        opacity: 0.42,
      });
      const ring1 = new THREE.Mesh(ringGeo1, ringMat1);
      ring1.rotation.x = Math.PI * 0.38;
      group.add(ring1);

      const ringGeo2 = new THREE.TorusGeometry(2.38, 0.012, 8, 84);
      const ringMat2 = new THREE.MeshBasicMaterial({
        color: primaryColor,
        transparent: true,
        opacity: 0.28,
      });
      const ring2 = new THREE.Mesh(ringGeo2, ringMat2);
      ring2.rotation.y = Math.PI * 0.3;
      ring2.rotation.x = -Math.PI * 0.2;
      group.add(ring2);

      disposableGeos.push(pylonGeo, coreGeo, coreEdges, ringGeo1, ringGeo2);
      disposableMats.push(pylonMat, coreMat, nodePtsMat, ringMat1, ringMat2);
      scene.add(group);

      return {
        group,
        coreWire,
        nodePts,
        ring1,
        ring2,
        baseY: station.beaconPos[1],
        coreMat,
        ringMat1,
        ringMat2,
      };
    });

    // Pointer, Shockwave & Flight state
    const pointerNdc = new THREE.Vector2(0, 0);
    const smoothPointerNdc = new THREE.Vector2(0, 0);
    const targetMouseWorld = new THREE.Vector2(0, 16);
    const raycaster = new THREE.Raycaster();
    const groundPlane = new THREE.Plane(new THREE.Vector3(0, 1, 0), 1.7);
    const intersectPt = new THREE.Vector3();

    let smoothFlight = stateRef.current.flightProgress;
    let prevTargetFlight = stateRef.current.flightProgress;
    let flightVelocity = 0;
    let mouseEnergyTarget = 0.28;
    let currentHoverPulse = 0;
    let shockAge = 0.65;

    const camPt = new THREE.Vector3();
    const lookPt = new THREE.Vector3();
    const tmpSplinePt = new THREE.Vector3();

    const triggerShockwaveAtPointer = () => {
      terrainUniforms.uShockOrigin.value.copy(terrainUniforms.uMouseWorld.value);
      shockAge = 0.0;
    };

    const handlePointerMove = (e: PointerEvent) => {
      pointerNdc.x = (e.clientX / window.innerWidth) * 2 - 1;
      pointerNdc.y = -(e.clientY / window.innerHeight) * 2 + 1;
      mouseEnergyTarget = 1.0;

      raycaster.setFromCamera(pointerNdc, camera);
      if (raycaster.ray.intersectPlane(groundPlane, intersectPt)) {
        targetMouseWorld.set(intersectPt.x, intersectPt.z);
      }
    };

    const handlePointerDown = (e: PointerEvent) => {
      const target = e.target as HTMLElement | null;
      if (target?.closest('a, button, input, textarea, select')) return;
      triggerShockwaveAtPointer();
    };

    const handleResize = () => {
      const w = window.innerWidth;
      const h = window.innerHeight;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
      renderer.setSize(w, h);
      particleUniforms.uPixelRatio.value = Math.min(window.devicePixelRatio || 1, 2);
      if (!stateRef.current.motionEnabled) {
        renderer.render(scene, camera);
      }
    };

    window.addEventListener('pointermove', handlePointerMove, { passive: true });
    window.addEventListener('pointerdown', handlePointerDown, { passive: true });
    window.addEventListener('resize', handleResize);

    let rafId = 0;
    let lastTime = performance.now();
    let simTime = 1.8;
    let lastTelemetryTime = 0;
    let lastHoverPulseTrigger = stateRef.current.hoverPulse;
    let lastShockTrigger = stateRef.current.shockTrigger;

    const renderFrame = (now: number, forceStatic = false) => {
      const dt = Math.min((now - lastTime) / 1000, 0.05);
      lastTime = now;

      const {
        activeSection: sec,
        flightProgress: targetFlight,
        serviceSubProgress: subProg,
        isFlightMode: flightMode,
        preset: activePreset,
        motionEnabled: liveMotion,
        hoverPulse: pulseId,
        shockTrigger: shockId,
      } = stateRef.current;

      if (pulseId !== lastHoverPulseTrigger) {
        lastHoverPulseTrigger = pulseId;
        currentHoverPulse = 1.0;
      }

      if (shockId !== lastShockTrigger) {
        lastShockTrigger = shockId;
        const stIdx = Math.round(smoothFlight);
        const st = FLIGHT_STATIONS[stIdx] || FLIGHT_STATIONS[0];
        terrainUniforms.uShockOrigin.value.set(st.lookAt[0], st.lookAt[2]);
        shockAge = 0.0;
      }

      const mod = PRESET_MODIFIERS[activePreset];
      if (liveMotion && !forceStatic) {
        simTime += dt * mod.speed;
        if (shockAge < 4.0) {
          shockAge += dt * 1.35;
        }
      }

      const deltaFlight = targetFlight - prevTargetFlight;
      prevTargetFlight = targetFlight;
      flightVelocity = THREE.MathUtils.lerp(
        flightVelocity,
        THREE.MathUtils.clamp(deltaFlight * 22, -2.2, 2.2),
        0.16
      );

      const maxIdx = FLIGHT_STATIONS.length - 1;
      const sectionIdx = Math.max(
        0,
        FLIGHT_STATIONS.findIndex((s) => s.id === sec)
      );
      const effectiveTarget = flightMode ? targetFlight : sectionIdx;
      const lerpAmt = forceStatic ? 1 : 0.065;
      smoothFlight = THREE.MathUtils.lerp(smoothFlight, effectiveTarget, lerpAmt);

      const u = THREE.MathUtils.clamp(smoothFlight / maxIdx, 0, 1);
      camCurve.getPointAt(u, camPt);
      lookCurve.getPointAt(u, lookPt);

      smoothPointerNdc.lerp(pointerNdc, lerpAmt);
      terrainUniforms.uMouseWorld.value.lerp(targetMouseWorld, 0.09);
      mouseEnergyTarget = THREE.MathUtils.lerp(mouseEnergyTarget, 0.25, 0.015);
      terrainUniforms.uMouseEnergy.value = THREE.MathUtils.lerp(
        terrainUniforms.uMouseEnergy.value,
        mouseEnergyTarget,
        0.08
      );
      currentHoverPulse = THREE.MathUtils.lerp(currentHoverPulse, 0, 0.06);

      const parallaxScale = flightMode ? 0.78 : 0.45;
      const serviceOrbitX = flightMode ? Math.sin(subProg * Math.PI) * 1.9 : 0;
      const serviceOrbitZ = flightMode ? -subProg * 2.2 : 0;
      camera.position.set(
        camPt.x + smoothPointerNdc.x * parallaxScale + serviceOrbitX,
        camPt.y + smoothPointerNdc.y * (parallaxScale * 0.5),
        camPt.z + serviceOrbitZ
      );
      camera.lookAt(
        lookPt.x + smoothPointerNdc.x * 0.28,
        lookPt.y,
        lookPt.z
      );
      skyDome.position.copy(camera.position);

      const targetFov = 48 + Math.min(9.5, Math.abs(flightVelocity) * 4.5);
      if (Math.abs(camera.fov - targetFov) > 0.05) {
        camera.fov = THREE.MathUtils.lerp(camera.fov, targetFov, 0.12);
        camera.updateProjectionMatrix();
      }

      const blended = sampleStationBlend(smoothFlight);
      terrainUniforms.uTime.value = simTime;
      skyUniforms.uTime.value = simTime;
      skyUniforms.uAmberBias.value = blended.amberBias;
      terrainUniforms.uAmplitude.value = THREE.MathUtils.lerp(
        terrainUniforms.uAmplitude.value,
        blended.amp * mod.ampMul,
        lerpAmt
      );
      terrainUniforms.uFrequency.value = THREE.MathUtils.lerp(
        terrainUniforms.uFrequency.value,
        blended.freq * mod.freqMul,
        lerpAmt
      );
      terrainUniforms.uScrollPhase.value = smoothFlight * 0.9;
      terrainUniforms.uScrollVelocity.value = flightVelocity;
      terrainUniforms.uContourDensity.value = THREE.MathUtils.lerp(
        terrainUniforms.uContourDensity.value,
        mod.contourDensity,
        lerpAmt
      );
      terrainUniforms.uAmberBias.value = THREE.MathUtils.lerp(
        terrainUniforms.uAmberBias.value,
        blended.amberBias,
        lerpAmt
      );
      terrainUniforms.uHoverPulse.value = currentHoverPulse;
      terrainUniforms.uShockAge.value = shockAge;
      terrainUniforms.uCameraXZ.value.set(camera.position.x, camera.position.z);

      const pulseAttr = splinePulseGeo.getAttribute('position') as THREE.BufferAttribute;
      for (let i = 0; i < splinePulseCount; i++) {
        const t = (splinePulseOffsets[i] + simTime * 0.09) % 1;
        ribbonCurve.getPointAt(t, tmpSplinePt);
        pulseAttr.setXYZ(i, tmpSplinePt.x, tmpSplinePt.y + 0.08, tmpSplinePt.z);
      }
      pulseAttr.needsUpdate = true;

      const isCompact = window.innerWidth < 1024;
      stationBeacons.forEach((b, idx) => {
        const proximity = Math.max(0, 1 - Math.abs(smoothFlight - idx));
        const targetScale = (isCompact ? 0.68 : 0.9) + proximity * 0.48;
        b.group.scale.setScalar(THREE.MathUtils.lerp(b.group.scale.x, targetScale, 0.1));
        b.group.position.y = b.baseY + Math.sin(simTime * 1.3 + idx) * 0.18;
        b.coreMat.opacity = 0.35 + proximity * 0.58;
        b.ringMat1.opacity = 0.22 + proximity * 0.38;
        b.ringMat2.opacity = 0.15 + proximity * 0.32;

        if (liveMotion && !forceStatic) {
          b.coreWire.rotation.y += dt * (0.26 + proximity * 0.25);
          b.coreWire.rotation.x += dt * 0.12;
          b.nodePts.rotation.copy(b.coreWire.rotation);
          b.ring1.rotation.z += dt * (0.2 + proximity * 0.22);
          b.ring2.rotation.z -= dt * (0.16 + proximity * 0.18);
        }
      });

      renderer.render(scene, camera);

      if (now - lastTelemetryTime > 120 && (telemetryListeners.size > 0 || stateRef.current.onTelemetry)) {
        lastTelemetryTime = now;
        const snapshot: TerrainTelemetry = {
          elevation: `${terrainUniforms.uAmplitude.value.toFixed(2)}m`,
          velocity: `${Math.abs(flightVelocity).toFixed(2)}v`,
          fieldX: terrainUniforms.uMouseWorld.value.x.toFixed(1),
          fieldZ: terrainUniforms.uMouseWorld.value.y.toFixed(1),
          altitude: `${camera.position.y.toFixed(1)}m`,
          webglActive: true,
        };
        publishTerrainTelemetry(snapshot);
        stateRef.current.onTelemetry?.(snapshot);
      }

      if (liveMotion) {
        rafId = requestAnimationFrame((t) => renderFrame(t, false));
      }
    };

    renderFrame(performance.now(), !stateRef.current.motionEnabled);

    let prevMotion = stateRef.current.motionEnabled;
    let prevPreset = stateRef.current.preset;
    let prevSection = stateRef.current.activeSection;
    let prevFlight = stateRef.current.flightProgress;

    const watcher = window.setInterval(() => {
      const cur = stateRef.current;
      if (cur.motionEnabled && !prevMotion) {
        lastTime = performance.now();
        rafId = requestAnimationFrame((t) => renderFrame(t, false));
      } else if (!cur.motionEnabled && prevMotion) {
        cancelAnimationFrame(rafId);
        renderFrame(performance.now(), true);
      } else if (
        !cur.motionEnabled &&
        (cur.preset !== prevPreset ||
          cur.activeSection !== prevSection ||
          Math.abs(cur.flightProgress - prevFlight) > 0.01)
      ) {
        renderFrame(performance.now(), true);
      }
      prevMotion = cur.motionEnabled;
      prevPreset = cur.preset;
      prevSection = cur.activeSection;
      prevFlight = cur.flightProgress;
    }, 100);

    return () => {
      window.clearInterval(watcher);
      cancelAnimationFrame(rafId);
      window.removeEventListener('pointermove', handlePointerMove);
      window.removeEventListener('pointerdown', handlePointerDown);
      window.removeEventListener('resize', handleResize);
      skyGeo.dispose();
      skyMat.dispose();
      terrainGeo.dispose();
      terrainMat.dispose();
      particleGeo.dispose();
      particleMat.dispose();
      ribbonGeo.dispose();
      ribbonMat.dispose();
      splinePulseGeo.dispose();
      splinePulseMat.dispose();
      disposableGeos.forEach((g) => g.dispose());
      disposableMats.forEach((m) => m.dispose());
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className={`pointer-events-none fixed inset-0 z-0 overflow-hidden ${
        webglReady ? '' : 'terrain-fallback-bg'
      }`}
    >
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse 95% 75% at 50% 45%, transparent 36%, rgba(6, 7, 11, 0.58) 100%)',
        }}
      />
    </div>
  );
}
