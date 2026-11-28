"use client";

import { useEffect, useRef, type RefObject } from "react";

import { SCRAMBLE_TEXT_CONFIG as config } from "./scramble-text.config";
import type { ScrambleTextProps } from "./scramble-text.types";

export function ScrambleText({
  text = "",
  duration = config.defaultDuration,
  as: Tag = "span",
  className = "",
}: ScrambleTextProps) {
  const elementRef = useRef<HTMLElement>(null);
  const rafIdRef = useRef<number | null>(null);
  const previousTextRef = useRef("");

  useEffect(() => {
    const element = elementRef.current;
    if (!element) return;

    const from = previousTextRef.current;
    const to = text;

    if (from === to) {
      element.textContent = to;
      return;
    }

    const maxLen = Math.max(from.length, to.length);
    const revealThresholds = Array.from({ length: maxLen }, () => Math.random());
    let startTime = 0;

    const step = (time: number) => {
      if (!startTime) startTime = time;
      const elapsed = (time - startTime) / (duration * config.msPerSecond);
      const t = Math.min(Math.max(elapsed, 0), 1);

      let output = "";
      for (let i = 0; i < maxLen; i++) {
        if (t >= (revealThresholds[i] ?? 0)) {
          output += to[i] ?? "";
        } else {
          output += config.characters[
            Math.floor(Math.random() * config.characters.length)
          ];
        }
      }
      element.textContent = output;

      if (t < 1) {
        rafIdRef.current = requestAnimationFrame(step);
      } else {
        element.textContent = to;
        previousTextRef.current = to;
      }
    };

    if (rafIdRef.current !== null) cancelAnimationFrame(rafIdRef.current);
    rafIdRef.current = requestAnimationFrame(step);

    return () => {
      if (rafIdRef.current !== null) cancelAnimationFrame(rafIdRef.current);
    };
  }, [text, duration]);

  return (
    <Tag
      ref={elementRef as RefObject<never>}
      className={className}
      aria-label={text}
    >
      {text}
    </Tag>
  );
}
