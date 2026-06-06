import { useEffect, useState } from "react";

const CACHE_KEY = "loc_banner_v1";
const CACHE_TTL = 1000 * 60 * 60 * 24; // 24h

type Loc = { city: string | null; state: string | null };

async function fetchLocation(): Promise<Loc | null> {
  // Try ipwho.is (no key, generous limits, https)
  try {
    const r = await fetch("https://ipwho.is/?fields=city,region_code,success");
    const d = await r.json();
    if (d?.success !== false && (d?.region_code || d?.city)) {
      return { city: d.city ?? null, state: d.region_code ?? null };
    }
  } catch {}
  // Fallback: ipapi.co
  try {
    const r = await fetch("https://ipapi.co/json/");
    const d = await r.json();
    if (d?.region_code || d?.city) {
      return { city: d.city ?? null, state: d.region_code ?? null };
    }
  } catch {}
  return null;
}

export function LocationBanner() {
  const [loc, setLoc] = useState<Loc | null>(null);
  const [fallback, setFallback] = useState(false);

  useEffect(() => {
    let cancelled = false;

    // Hydrate from cache
    try {
      const raw = localStorage.getItem(CACHE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw) as { ts: number; loc: Loc | null };
        if (Date.now() - parsed.ts < CACHE_TTL) {
          if (parsed.loc) setLoc(parsed.loc);
          else setFallback(true);
          return;
        }
      }
    } catch {}

    fetchLocation().then((result) => {
      if (cancelled) return;
      try {
        localStorage.setItem(CACHE_KEY, JSON.stringify({ ts: Date.now(), loc: result }));
      } catch {}
      if (result) setLoc(result);
      else setFallback(true);
    });

    return () => {
      cancelled = true;
    };
  }, []);

  if (!loc && !fallback) return null;

  return (
    <div className="bg-gold/10 border-b border-gold/20 px-6 py-2 text-center text-[11px] font-semibold uppercase tracking-widest text-gold">
      {loc
        ? `📍 Entregamos ${loc.city ? `em ${loc.city} — ` : "no estado de "}${loc.state ?? ""}`
        : "🚚 Entregamos para todo o Brasil"}
    </div>
  );
}
