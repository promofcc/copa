import { useEffect, useState } from "react";

// Countdown to FIFA World Cup 2026 opening match: June 11, 2026
const TARGET = new Date("2026-06-11T20:00:00-04:00").getTime();

function diff() {
  const ms = Math.max(0, TARGET - Date.now());
  const d = Math.floor(ms / 86400000);
  const h = Math.floor((ms % 86400000) / 3600000);
  const m = Math.floor((ms % 3600000) / 60000);
  const s = Math.floor((ms % 60000) / 1000);
  return { d, h, m, s };
}

export function UrgencyBar() {
  const [t, setT] = useState<ReturnType<typeof diff> | null>(null);
  useEffect(() => {
    setT(diff());
    const id = setInterval(() => setT(diff()), 1000);
    return () => clearInterval(id);
  }, []);
  return (
    <div className="bg-gradient-gold px-4 py-2 text-center text-noir">
      <p className="text-[11px] font-bold uppercase tracking-wider md:text-xs">
        ⚡ Oferta por tempo limitado — Copa começa em{" "}
        <span className="font-display tabular-nums" suppressHydrationWarning>
          {t
            ? `${t.d}d ${String(t.h).padStart(2, "0")}h ${String(t.m).padStart(2, "0")}m ${String(t.s).padStart(2, "0")}s`
            : "—"}
        </span>
      </p>
    </div>
  );
}
