"use client";

import { Canvas, useFrame } from "@react-three/fiber";
import {
  AsciiRenderer,
  OrbitControls,
  PerspectiveCamera,
} from "@react-three/drei";
import { Suspense, useEffect, useRef, useState } from "react";
import type { OrbitControls as OrbitControlsImpl } from "three-stdlib";

import { CanvasLoader } from "@/src/components/canvas-loader/canvas-loader.component";
import { GridModel } from "@/src/components/grid-model/grid-model.component";
import { useLoading } from "@/src/components/loading-provider/loading-provider.component";

import { HERO_SCENE_CONFIG as config } from "./hero-scene.config";
import type {
  MouseOrbitControlsProps,
  MousePosition,
} from "./hero-scene.types";

function MouseOrbitControls({ mouse }: MouseOrbitControlsProps) {
  const controlsRef = useRef<OrbitControlsImpl>(null);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    setIsMobile("ontouchstart" in window || navigator.maxTouchPoints > 0);
  }, []);

  useFrame(() => {
    const controls = controlsRef.current;
    if (!controls) return;

    if (isMobile) {
      controls.autoRotate = true;
      controls.autoRotateSpeed = config.orbit.autoRotateSpeed;
    } else {
      controls.autoRotate = false;
      controls.setAzimuthalAngle(
        config.orbit.baseAzimuth + mouse.current.x * config.orbit.mouseAmplitude,
      );
      controls.setPolarAngle(
        config.orbit.basePolar + mouse.current.y * config.orbit.mouseAmplitude,
      );
    }
  });

  return (
    <OrbitControls
      ref={controlsRef}
      enablePan={false}
      enableZoom={false}
      enableRotate={!isMobile}
      minPolarAngle={config.orbit.minPolarAngle}
      maxPolarAngle={config.orbit.maxPolarAngle}
      minAzimuthAngle={config.orbit.minAzimuthAngle}
      maxAzimuthAngle={config.orbit.maxAzimuthAngle}
    />
  );
}

export function HeroScene() {
  const { isLoading, setIsLoading } = useLoading();
  const [isCanvasReady, setIsCanvasReady] = useState(false);
  const [textFaded, setTextFaded] = useState(false);
  const [bgFaded, setBgFaded] = useState(false);
  const mouse = useRef<MousePosition>({ x: 0, y: 0 });

  useEffect(() => {
    const handleMouseMove = (event: MouseEvent) => {
      mouse.current = {
        x: (event.clientX / window.innerWidth) * 2 - 1,
        y: -(event.clientY / window.innerHeight) * 2 + 1,
      };
    };
    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  useEffect(() => {
    const timer = setTimeout(
      () => setIsCanvasReady(true),
      config.timing.canvasReadyMs,
    );
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    if (!isCanvasReady) return;
    const t1 = setTimeout(() => setTextFaded(true), config.timing.textFadeMs);
    const t2 = setTimeout(() => setIsLoading(false), config.timing.loadingEndMs);
    const t3 = setTimeout(
      () => setBgFaded(true),
      config.timing.backgroundFadeMs,
    );
    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
      clearTimeout(t3);
    };
  }, [isCanvasReady, setIsLoading]);

  return (
    <div className="w-screen h-screen relative">
      <div
        className={`absolute inset-0 bg-white z-10 transition-opacity duration-700 ease-out ${bgFaded ? "opacity-0 pointer-events-none" : "opacity-100"}`}
      />
      <div
        className={`absolute bottom-0 left-0 right-0 z-10 p-8 transition-opacity duration-500 ease-out ${textFaded ? "opacity-0 pointer-events-none" : "opacity-100"}`}
      >
        <p className="text-black uppercase font-bold lg:text-8xl text-4xl text-left">
          {config.copy.loading}
        </p>
      </div>

      <Canvas className="w-full h-full absolute inset-0 select-none">
        <Suspense fallback={<CanvasLoader />}>
          {isCanvasReady && (
            <AsciiRenderer
              characters={config.ascii.characters}
              fgColor={config.ascii.fgColor}
              bgColor={config.ascii.bgColor}
              resolution={config.ascii.resolution}
            />
          )}
          <color
            attach="transparent"
            args={[config.transparentColor]}
          />
          <PerspectiveCamera makeDefault position={config.camera.position} />
          <group visible={!isLoading}>
            <GridModel
              scale={config.model.scale}
              rotation={config.model.rotation}
              position={config.model.position}
            />
          </group>
          <MouseOrbitControls mouse={mouse} />
          <ambientLight intensity={config.lights.ambientIntensity} />
          {config.lights.directional.map((light) => (
            <directionalLight
              key={light.position.join(",")}
              position={light.position}
              intensity={light.intensity}
            />
          ))}
        </Suspense>
      </Canvas>
    </div>
  );
}
