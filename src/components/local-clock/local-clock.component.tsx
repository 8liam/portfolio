"use client";

import { useEffect, useState } from "react";

import { LOCAL_CLOCK_CONFIG as config } from "./local-clock.config";

const formatter = new Intl.DateTimeFormat(config.locale, {
  ...config.format,
  timeZone: config.timeZone,
});

/** Renders nothing until mounted so server and client markup never disagree. */
export function LocalClock() {
  const [text, setText] = useState("");
  useEffect(() => {
    const tick = (): void => setText(formatter.format(new Date()));
    tick();
    const id = window.setInterval(tick, config.tickMs);
    return () => window.clearInterval(id);
  }, []);
  return <time suppressHydrationWarning>{text}</time>;
}
