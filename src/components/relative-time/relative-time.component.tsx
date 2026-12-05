"use client";

import { useEffect, useState } from "react";

import { RELATIVE_TIME_CONFIG as config } from "./relative-time.config";
import type { RelativeTimeProps } from "./relative-time.types";

function format(iso: string): string {
  const elapsed = Math.max(0, Date.now() - new Date(iso).getTime());
  const unit = config.units.find((u) => elapsed >= u.ms);
  if (unit === undefined) return config.justNow;
  return `${Math.floor(elapsed / unit.ms)}${unit.label}${config.suffix}`;
}

/** Renders nothing until mounted so server and client markup never disagree. */
export function RelativeTime({ iso }: RelativeTimeProps) {
  const [text, setText] = useState("");
  useEffect(() => {
    setText(format(iso));
    const id = window.setInterval(() => setText(format(iso)), config.refreshMs);
    return () => window.clearInterval(id);
  }, [iso]);
  return <time dateTime={iso}>{text}</time>;
}
