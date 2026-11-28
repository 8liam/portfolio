"use client";

import { useEffect, useRef } from "react";

import { SCROLL_BOUNDS_CONFIG as config } from "./scroll-bounds.config";
import type { ScrollBoundsProps } from "./scroll-bounds.types";

export function ScrollBounds({
  children,
  onScroll,
  lockScroll = false,
}: ScrollBoundsProps) {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const handleScroll = () => onScroll?.(container.scrollTop);
    const handleWheel = (event: WheelEvent) => {
      if (lockScroll) event.preventDefault();
    };

    container.addEventListener("scroll", handleScroll, { passive: true });
    container.addEventListener("wheel", handleWheel, { passive: false });

    return () => {
      container.removeEventListener("scroll", handleScroll);
      container.removeEventListener("wheel", handleWheel);
    };
  }, [onScroll, lockScroll]);

  return (
    <div
      ref={containerRef}
      className={config.containerClass}
      style={{ scrollBehavior: config.scrollBehavior }}
    >
      {children}
    </div>
  );
}
