import { useEffect, useState } from "react";

const PURCHASES: { name: string; city: string; product: string }[] = [
  { name: "João", city: "São Paulo — SP", product: "Combo Torcedor" },
  { name: "Mariana", city: "Rio de Janeiro — RJ", product: "Kit Álbum + 70 Figurinhas" },
  { name: "Carlos", city: "Belo Horizonte — MG", product: "Caixa Premium" },
  { name: "Ana", city: "Porto Alegre — RS", product: "Álbum Capa Dura" },
  { name: "Pedro", city: "Salvador — BA", product: "Combo Torcedor" },
  { name: "Beatriz", city: "Curitiba — PR", product: "Caixa Premium" },
  { name: "Rafael", city: "Fortaleza — CE", product: "Pacote Individual" },
  { name: "Camila", city: "Recife — PE", product: "Kit Álbum + 70 Figurinhas" },
  { name: "Lucas", city: "Brasília — DF", product: "Álbum Capa Dura" },
  { name: "Juliana", city: "Manaus — AM", product: "Combo Torcedor" },
];

export function RecentPurchases() {
  const [idx, setIdx] = useState(0);
  const [show, setShow] = useState(false);

  useEffect(() => {
    let mounted = true;
    const first = setTimeout(() => mounted && setShow(true), 6000);
    const loop = setInterval(() => {
      if (!mounted) return;
      setShow(false);
      setTimeout(() => {
        if (!mounted) return;
        setIdx((i) => (i + 1) % PURCHASES.length);
        setShow(true);
      }, 500);
    }, 9000);
    return () => {
      mounted = false;
      clearTimeout(first);
      clearInterval(loop);
    };
  }, []);

  const p = PURCHASES[idx];
  const mins = 2 + ((idx * 3) % 28);

  return (
    <div
      className={`pointer-events-none fixed bottom-20 left-4 z-40 max-w-[280px] transition-all duration-500 md:bottom-6 ${
        show ? "translate-y-0 opacity-100" : "translate-y-4 opacity-0"
      }`}
      role="status"
      aria-live="polite"
    >
      <div className="flex items-start gap-3 rounded-md border border-gold/30 bg-noir-elevated/95 px-3 py-2.5 shadow-card backdrop-blur">
        <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-gold text-noir">
          <span className="text-base">✓</span>
        </div>
        <div className="min-w-0">
          <p className="truncate text-xs font-bold text-white">
            {p.name} de {p.city.split(" — ")[0]}
          </p>
          <p className="truncate text-[11px] text-white/60">
            comprou <span className="text-gold">{p.product}</span>
          </p>
          <p className="mt-0.5 text-[10px] uppercase tracking-wider text-white/40">há {mins} min</p>
        </div>
      </div>
    </div>
  );
}
