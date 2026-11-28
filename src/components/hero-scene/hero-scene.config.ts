export const HERO_SCENE_CONFIG = {
  copy: { loading: "Entering Experience" },
  timing: {
    canvasReadyMs: 100,
    textFadeMs: 100,
    loadingEndMs: 500,
    backgroundFadeMs: 800,
  },
  orbit: {
    baseAzimuth: 1.6,
    basePolar: 1.65,
    mouseAmplitude: 0.3,
    autoRotateSpeed: -0.2,
    minPolarAngle: 1.4,
    maxPolarAngle: 1.9,
    minAzimuthAngle: 1.3,
    maxAzimuthAngle: 1.9,
  },
  ascii: {
    characters: ".:-+*=%@# ",
    fgColor: "#000000",
    bgColor: "#FFFFFF",
    resolution: 0.2,
  },
  camera: { position: [-48, 14, 20] },
  model: {
    scale: 0.05,
    rotation: [(8 * Math.PI) / 180, 0, (64 * Math.PI) / 180],
    position: [18, -11, 3],
  },
  lights: {
    ambientIntensity: 2,
    directional: [
      { position: [100, 100, 100], intensity: 0.5 },
      { position: [-100, -100, -100], intensity: 0.5 },
    ],
  },
  transparentColor: "transparent",
} as const;
