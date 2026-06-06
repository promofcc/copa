export function StickyMobileCTA() {
  return (
    <div className="fixed inset-x-0 bottom-0 z-50 border-t border-gold/30 bg-noir/95 px-4 py-3 backdrop-blur md:hidden">
      <a
        href="#produtos"
        className="flex w-full items-center justify-center gap-2 rounded-md bg-gold py-3 text-sm font-black uppercase tracking-wider text-noir shadow-glow active:scale-95"
      >
        ⚡ Garantir minha coleção
      </a>
    </div>
  );
}
