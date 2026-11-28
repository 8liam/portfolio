import { Html, useProgress } from "@react-three/drei";

import { CANVAS_LOADER_CONFIG as config } from "./canvas-loader.config";

export function CanvasLoader() {
  const { progress } = useProgress();
  return (
    <Html as="div" center style={config.containerStyle}>
      <span className={config.spinnerClass} />
      <p style={config.labelStyle}>
        {progress !== 0 ? `${progress.toFixed(0)}%` : config.loadingLabel}
      </p>
    </Html>
  );
}
