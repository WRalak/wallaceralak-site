"use client";

import { useEffect, useState } from "react";

/** Live Mombasa/Nairobi time (EAT). Renders a placeholder on the server to avoid a hydration mismatch. */
export default function Clock({ seconds = false }: { seconds?: boolean }) {
  const [time, setTime] = useState(seconds ? "--:--:--" : "--:--");

  useEffect(() => {
    const fmt = new Intl.DateTimeFormat("en-GB", {
      timeZone: "Africa/Nairobi",
      hour: "2-digit",
      minute: "2-digit",
      second: seconds ? "2-digit" : undefined,
      hour12: false,
    });
    const tick = () => setTime(fmt.format(new Date()));
    tick();
    const id = setInterval(tick, seconds ? 1000 : 15_000);
    return () => clearInterval(id);
  }, [seconds]);

  return (
    <time className="tabular-nums" suppressHydrationWarning>
      {time}
    </time>
  );
}
