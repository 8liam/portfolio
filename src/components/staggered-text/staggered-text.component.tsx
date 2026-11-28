"use client";

import { useEffect, useRef } from "react";

import { STAGGERED_TEXT_CONFIG as config } from "./staggered-text.config";
import type { StaggeredTextProps } from "./staggered-text.types";

export function StaggeredText({ children, className = "" }: StaggeredTextProps) {
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const root = ref.current;
    if (!root) return;
    const spans = Array.from(root.children) as HTMLElement[];
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry?.isIntersecting) return;
        spans.forEach((span, i) => {
          span.style.transitionDelay = `${i * config.staggerSeconds}s`;
          span.style.opacity = "1";
        });
        observer.disconnect();
      },
      { threshold: config.threshold },
    );
    observer.observe(root);
    return () => observer.disconnect();
  }, []);

  return (
    <span ref={ref} className={className}>
      {children.split("").map((char, i) => (
        <span
          key={i}
          style={{
            opacity: 0,
            display: "inline-block",
            transition: config.transition,
          }}
        >
          {char === " " ? config.space : char}
        </span>
      ))}
    </span>
  );
}
