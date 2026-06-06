import { createFileRoute } from "@tanstack/react-router";
import heroImg from "@/assets/hero-stickers.webp";
import heroSet from "@/assets/hero-stickers.webp?w=480;800;1200;1600&format=webp&as=srcset";
import packSingle from "@/assets/pacote-individual.png";
import packSingleSet from "@/assets/pacote-individual.png?w=240;400;600;800&format=webp&as=srcset";
import packBox from "@/assets/caixa-premium.png";
import packBoxSet from "@/assets/caixa-premium.png?w=240;400;600;800&format=webp&as=srcset";
import album from "@/assets/album-capa-dura.png";
import albumSet from "@/assets/album-capa-dura.png?w=240;400;600;800&format=webp&as=srcset";
import comboCopa from "@/assets/combo-torcedor.png";
import comboCopaSet from "@/assets/combo-torcedor.png?w=240;400;600;800&format=webp&as=srcset";
import kitAlbum70 from "@/assets/kit-album-70.png";
import kitAlbum70Set from "@/assets/kit-album-70.png?w=240;400;600;800&format=webp&as=srcset";
import { LocationBanner } from "@/components/LocationBanner";
import { UrgencyBar } from "@/components/UrgencyBar";
import { RecentPurchases } from "@/components/RecentPurchases";
import { StickyMobileCTA } from "@/components/StickyMobileCTA";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Copa26 — Edição Noir & Ouro | Figurinhas Oficiais 2026" },
      { name: "description", content: "Coleção oficial Copa do Mundo 2026 em edição Noir & Ouro. Combos, pacotes, caixas e álbum capa dura. Envio em 24h." },
      { property: "og:title", content: "Copa26 — Edição Noir & Ouro" },
      { property: "og:description", content: "Coleção oficial da Copa 2026 em preto e dourado." },
      { property: "og:image", content: heroImg },
    ],
    links: [
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "" },
      { rel: "stylesheet", href: "https://fonts.googleapis.com/css2?family=Archivo+Black&family=Hind:wght@400;500;600;700&display=swap" },
      { rel: "preload", as: "image", href: heroImg, fetchpriority: "high" } as any,
    ],
  }),
  component: Index,
});

type Product = {
  name: string;
  desc: string;
  price: string;
  oldPrice?: string;
  img: string;
  srcSet: string;
  tag: string;
  featured?: boolean;
  /**
   * 🔗 COLE AQUI O LINK DE CHECKOUT DE CADA PRODUTO
   * Ex: "https://pay.kiwify.com.br/abc123" — Kiwify, Hotmart, Yampi, Shopify, etc.
   * Enquanto estiver "", o botão rola para a seção de produtos.
   */
  checkoutUrl: string;
};

const products: Product[] = [
  {
    name: "Combo Torcedor",
    desc: "Camisa da Copa + Copo Stanley + 15 figurinhas surpresa.",
    price: "R$ 99,90",
    oldPrice: "R$ 179,90",
    img: comboCopa,
    srcSet: comboCopaSet,
    tag: "Oferta -44%",
    featured: true,
    checkoutUrl: "https://checkoutseguro.ru/checkout/cmplzyg9r02p801s49oespqxj?offer=9TG6SF3",
  },
  {
    name: "Pacote Individual",
    desc: "5 figurinhas surpresa por pacote lacrado.",
    price: "R$ 3,49",
    img: packSingle,
    srcSet: packSingleSet,
    tag: "Mais vendido",
    checkoutUrl: "https://checkoutseguro.ru/checkout/cmpm1t79d045i01mpazn6cv5s?offer=X5830SW",
  },
  {
    name: "Caixa Premium",
    desc: "100 pacotes lacrados — economize 40%.",
    price: "R$ 149,90",
    img: packBox,
    srcSet: packBoxSet,
    tag: "Economize",
    checkoutUrl: "https://checkoutseguro.ru/checkout/cmpm254p004k901mpstjwnfoy?offer=TJ2QXAV",
  },
  {
    name: "Álbum Capa Dura",
    desc: "Álbum oficial Noir & Ouro para sua coleção.",
    price: "R$ 26,79",
    img: album,
    srcSet: albumSet,
    tag: "Edição limitada",
    checkoutUrl: "https://checkoutseguro.ru/checkout/cmpm28it005y701s4tzxmin0q?offer=0A9F84Z",
  },
  {
    name: "Kit Álbum Capa Dura + 70 Figurinhas",
    desc: "Álbum oficial capa dura + 70 pacotes.",
    price: "R$ 57,90",
    oldPrice: "R$ 121,65",
    img: kitAlbum70,
    srcSet: kitAlbum70Set,
    tag: "Kit Completo",
    checkoutUrl: "https://checkoutseguro.ru/checkout/cmpm2wykr05ad01mpgtihsgjf?offer=3SXEVVJ",
  },
];

const testimonials = [
  {
    name: "Lucas M.",
    city: "São Paulo — SP",
    text: "Chegou em 3 dias, embalagem impecável. Já comprei a caixa premium pra completar o álbum!",
  },
  {
    name: "Mariana R.",
    city: "Belo Horizonte — MG",
    text: "Veio uma figurinha dourada do Vini Jr. no primeiro pacote. Meu filho amou demais.",
  },
  {
    name: "Rafael T.",
    city: "Curitiba — PR",
    text: "Atendimento rápido e produto original. Recomendo de olhos fechados.",
  },
];

const teams = ["BRASIL", "ARGENTINA", "FRANÇA", "ALEMANHA", "INGLATERRA", "PORTUGAL", "ESPANHA", "MÉXICO", "EUA", "CANADÁ", "JAPÃO", "MARROCOS"];

const faqs: [string, string][] = [
  ["Quanto tempo demora a entrega?", "Despachamos em até 24h úteis. Chegada de 2 a 7 dias dependendo da região."],
  ["As figurinhas são oficiais?", "Sim — produto licenciado da edição 2026 com selo de autenticidade."],
  ["Quais formas de pagamento vocês aceitam?", "Trabalhamos exclusivamente com Pix — aprovação imediata e 100% seguro. Você recebe o QR Code logo após finalizar o pedido."],
  ["Por que apenas Pix?", "Para manter o preço baixo e o envio em 24h, eliminamos taxas de cartão e repassamos a economia para você."],
  ["Posso trocar repetidas?", "Em breve lançaremos nossa plataforma de trocas para colecionadores."],
  ["Frete grátis?", "Sim! Frete grátis para todo o Brasil em qualquer pedido."],
  ["E se eu não gostar?", "Você tem 7 dias após o recebimento para devolver e receber 100% do seu dinheiro de volta. Sem perguntas."],
];

function Index() {
  return (
    <div className="min-h-screen bg-noir pb-20 text-foreground md:pb-0">
      <UrgencyBar />
      <LocationBanner />
      <RecentPurchases />
      <StickyMobileCTA />
      {/* NAV */}
      <header className="sticky top-0 z-50 border-b border-gold/10 bg-noir/80 backdrop-blur-md">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5 md:px-8">
          <a href="#" className="font-display text-2xl tracking-tighter uppercase">
            COPA<span className="text-gold"> 26</span>
          </a>
          <nav className="hidden gap-8 text-xs font-semibold uppercase tracking-[0.2em] text-white/70 md:flex">
            <a href="#produtos" className="transition-colors hover:text-gold">Produtos</a>
            <a href="#colecao" className="transition-colors hover:text-gold">Coleção</a>
            <a href="#faq" className="transition-colors hover:text-gold">FAQ</a>
          </nav>
          <a href="#produtos" className="rounded-full bg-gold px-5 py-2 text-[11px] font-bold uppercase tracking-tighter text-noir transition-all hover:bg-gold-light">
            Comprar Agora
          </a>
        </div>
      </header>

      {/* HERO */}
      <section className="relative overflow-hidden px-6 pt-20 pb-16 md:px-8 md:pt-28">
        <div className="absolute top-0 left-1/2 h-[400px] w-[600px] -translate-x-1/2 rounded-full bg-gold/5 blur-[120px]" aria-hidden />
        <div className="relative mx-auto flex max-w-5xl flex-col items-center text-center">
          <div className="mb-6 inline-block rounded-full border border-gold/30 px-4 py-1">
            <span className="text-[10px] font-bold uppercase tracking-[0.25em] text-gold">⚽ Edição Oficial 2026</span>
          </div>
          <h1 className="font-display text-6xl uppercase leading-[0.9] tracking-tighter md:text-8xl">
            COMPLETE<br />
            <span className="text-gradient-gold">SUA COPA.</span>
          </h1>
          <p className="mt-8 max-w-xl text-base leading-relaxed text-white/60 md:text-lg">
            Figurinhas, pacotes e álbuns da Copa do Mundo 2026. O prestígio do maior torneio do planeta em suas mãos.
          </p>
          <div className="mt-10 flex flex-wrap justify-center gap-4">
            <a href="#produtos" className="bg-gold px-8 py-4 text-sm font-bold uppercase tracking-wider text-noir shadow-glow transition-transform hover:scale-105">
              Ver Pacotes
            </a>
            <a href="#colecao" className="border border-gold/40 px-8 py-4 text-sm font-bold uppercase tracking-wider text-gold transition-colors hover:bg-gold/10">
              Como Funciona
            </a>
          </div>
          <div className="mt-16 flex w-full justify-center gap-8 border-y border-white/5 py-8 md:gap-12">
            <div>
              <p className="font-display text-3xl text-white">670+</p>
              <p className="mt-1 text-[10px] uppercase tracking-widest text-white/40">Figurinhas</p>
            </div>
            <div className="h-10 w-px bg-white/10" />
            <div>
              <p className="font-display text-3xl text-white">48</p>
              <p className="mt-1 text-[10px] uppercase tracking-widest text-white/40">Seleções</p>
            </div>
            <div className="h-10 w-px bg-white/10" />
            <div>
              <p className="font-display text-3xl text-white">24h</p>
              <p className="mt-1 text-[10px] uppercase tracking-widest text-white/40">Envio</p>
            </div>
          </div>

          {/* Hero image as showcase */}
          <div className="mt-16 w-full overflow-hidden border border-gold/20 p-1">
            <img
              src={heroImg}
              srcSet={heroSet}
              sizes="(min-width: 1024px) 1024px, 100vw"
              alt="Pacotes de figurinhas da Copa 2026"
              width={1536}
              height={1280}
              loading="eager"
              fetchPriority="high"
              decoding="async"
              className="w-full"
            />
          </div>
        </div>
      </section>

      {/* TICKER */}
      <div className="overflow-hidden whitespace-nowrap bg-gold py-3">
        <div className="flex w-max animate-marquee gap-8 font-display text-xs uppercase tracking-widest text-noir">
          {[...teams, ...teams].map((t, i) => (
            <span key={i}>★ {t}</span>
          ))}
        </div>
      </div>

      {/* PRODUCTS */}
      <section id="produtos" className="bg-noir-elevated px-6 py-24 md:px-8">
        <div className="mx-auto max-w-7xl">
          {/* Mini social proof bar */}
          <div className="mb-12 rounded-lg border-2 border-gold/40 bg-gradient-to-r from-gold/10 via-gold/5 to-gold/10 px-4 py-5 shadow-[0_0_30px_-10px] shadow-gold/30">
            <div className="flex flex-wrap items-center justify-center gap-x-8 gap-y-3 text-center">
              <div className="flex items-center gap-2">
                <span className="text-gold text-2xl leading-none drop-shadow-[0_0_8px_rgba(212,175,55,0.6)]">★★★★★</span>
                <span className="text-sm font-bold uppercase tracking-wider text-white">4,9/5</span>
              </div>
              <span className="hidden h-6 w-px bg-gold/30 md:block" />
              <div className="flex items-center gap-2">
                <span className="font-display text-2xl text-gold">+12.000</span>
                <span className="text-xs font-bold uppercase tracking-widest text-white/90">colecionadores</span>
              </div>
              <span className="hidden h-6 w-px bg-gold/30 md:block" />
              <span className="rounded bg-gold px-3 py-1.5 text-xs font-bold uppercase tracking-widest text-noir">✓ Produto oficial</span>
            </div>
          </div>


          <div className="mb-16 flex flex-col items-start justify-between gap-4 md:flex-row md:items-end">
            <div>
              <p className="mb-4 text-xs font-bold uppercase tracking-[0.3em] text-gold">Loja</p>
              <h2 className="font-display text-4xl uppercase leading-none md:text-5xl">
                ESCOLHA SEU PACOTE
              </h2>
            </div>
            <p className="max-w-[240px] text-sm text-white/40 md:text-right">
              Frete grátis para todo o Brasil. Envio em 24 horas úteis.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
            {products.map((p) => (
              <article
                key={p.name}
                className={`group relative flex flex-col bg-noir p-6 transition-colors ${
                  p.featured ? "border border-gold/30 hover:border-gold" : "border border-white/5 hover:border-gold/40"
                }`}
              >
                <div
                  className={`absolute -top-3 right-4 z-10 px-3 py-1 text-[10px] font-bold uppercase tracking-tighter ${
                    p.featured ? "bg-gold text-noir" : "bg-white/10 text-white"
                  }`}
                >
                  {p.tag}
                </div>
                <div className="mb-6 aspect-square overflow-hidden bg-noir-elevated">
                  <img
                    src={p.img}
                    srcSet={p.srcSet}
                    sizes="(min-width: 1024px) 280px, (min-width: 768px) 45vw, 92vw"
                    alt={p.name}
                    width={800}
                    height={800}
                    loading="lazy"
                    className="h-full w-full object-contain transition-transform duration-500 active:scale-105"
                  />
                </div>
                <h3 className="mb-2 font-display text-xl uppercase">{p.name}</h3>
                <p className="mb-6 text-xs text-white/50">{p.desc}</p>
                <div className="mt-auto flex items-end justify-between gap-3">
                  <div>
                    {p.oldPrice && (
                      <p className="text-xs font-bold text-white/30 line-through">{p.oldPrice}</p>
                    )}
                    <p className={`font-display text-2xl ${p.featured ? "text-gold" : "text-white"}`}>{p.price}</p>
                  </div>
                  <a
                    href={p.checkoutUrl || "#produtos"}
                    target={p.checkoutUrl ? "_blank" : undefined}
                    rel={p.checkoutUrl ? "noopener noreferrer" : undefined}
                    aria-label={`Comprar ${p.name}`}
                    className={`flex h-10 items-center justify-center px-4 text-[11px] font-bold uppercase tracking-tighter transition-colors ${
                      p.featured
                        ? "bg-gold text-noir hover:bg-gold-light"
                        : "border border-gold/40 text-gold hover:bg-gold hover:text-noir"
                    }`}
                  >
                    Comprar
                  </a>
                </div>
              </article>
            ))}
          </div>

          {/* TRUST / PAYMENT SEALS */}
          <div className="mt-16 flex flex-col items-center gap-6 border-t border-white/5 pt-12">
            <div className="flex flex-wrap items-center justify-center gap-x-8 gap-y-4 text-center">
              <div className="flex items-center gap-2 text-xs uppercase tracking-widest text-white/60">
                <span className="text-gold">🔒</span> Compra 100% segura
              </div>
              <div className="flex items-center gap-2 text-xs uppercase tracking-widest text-white/60">
                <span className="text-gold">✓</span> Garantia de 7 dias
              </div>
              <div className="flex items-center gap-2 text-xs uppercase tracking-widest text-white/60">
                <span className="text-gold">🚚</span> Frete grátis Brasil
              </div>
            </div>
            <div className="flex flex-wrap items-center justify-center gap-3 text-[10px] font-bold uppercase tracking-widest text-white/50">
              <span className="rounded border border-white/10 bg-white/5 px-3 py-1.5">PIX</span>
            </div>
          </div>
        </div>
      </section>

      {/* SOCIAL PROOF */}
      <section className="bg-noir px-6 py-24 md:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="mb-12 text-center">
            <p className="mb-4 text-xs font-bold uppercase tracking-[0.3em] text-gold">Quem comprou aprovou</p>
            <h2 className="font-display text-3xl uppercase leading-none md:text-5xl">
              +12.000 COLECIONADORES <span className="text-gold">JÁ GARANTIRAM</span>
            </h2>
            <div className="mt-6 flex items-center justify-center gap-3">
              <div className="flex gap-1 text-gold text-xl">★★★★★</div>
              <p className="text-sm text-white/60">4,9 / 5 — baseado em 2.341 avaliações</p>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {testimonials.map((t) => (
              <div key={t.name} className="border border-white/5 bg-noir-elevated p-6 transition-colors hover:border-gold/30">
                <div className="mb-3 text-gold">★★★★★</div>
                <p className="mb-6 text-sm leading-relaxed text-white/80">"{t.text}"</p>
                <div className="border-t border-white/5 pt-4">
                  <p className="font-display text-sm uppercase">{t.name}</p>
                  <p className="text-[10px] uppercase tracking-widest text-white/40">{t.city}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>


      {/* COLECAO */}
      <section id="colecao" className="bg-noir px-6 py-24 md:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="mb-16 max-w-3xl">
            <p className="mb-4 text-xs font-bold uppercase tracking-[0.3em] text-gold">A Coleção</p>
            <h2 className="mb-8 font-display text-4xl uppercase leading-tight md:text-5xl">
              MAIS QUE FIGURINHAS.<br />
              <span className="text-gold">É HISTÓRIA.</span>
            </h2>
            <p className="text-base leading-relaxed text-white/50 md:text-lg">
              Cada pacote traz craques, estádios, escudos e momentos lendários. Troque com amigos, complete o álbum e guarde um pedaço da Copa 2026 para sempre.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-4">
            {[
              ["01", "Compre", "Pacotes, caixas ou álbum direto pelo site com segurança."],
              ["02", "Abra", "Surpresa garantida — pode vir uma lendária dourada exclusiva."],
              ["03", "Cole", "Organize tudo no álbum oficial de luxo em capa dura."],
              ["04", "Troque", "Encontre outros colecionadores na nossa comunidade VIP."],
            ].map(([n, t, d]) => (
              <div key={n} className="group">
                <div className="mb-4 font-display text-4xl text-gold/20 transition-colors group-hover:text-gold">{n}</div>
                <h4 className="mb-2 text-lg font-bold uppercase">{t}</h4>
                <p className="text-sm leading-relaxed text-white/40">{d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className="bg-noir-elevated px-6 py-24 md:px-8">
        <div className="mx-auto max-w-2xl">
          <h2 className="mb-12 text-center font-display text-3xl uppercase">Perguntas Frequentes</h2>
          <div className="space-y-4">
            {faqs.map(([q, a]) => (
              <details key={q} className="group border-b border-white/5 py-4 transition-colors hover:border-gold/30">
                <summary className="flex cursor-pointer list-none items-center justify-between font-bold text-white/80 transition-colors group-hover:text-gold">
                  {q}
                  <span className="text-xl text-gold transition-transform group-open:rotate-45">+</span>
                </summary>
                <p className="mt-3 text-sm leading-relaxed text-white/50">{a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-gold px-6 py-24 text-center text-noir md:px-8">
        <div className="mx-auto max-w-4xl">
          <h2 className="mb-6 font-display text-5xl uppercase leading-none md:text-6xl">PRONTO PRA COLAR?</h2>
          <p className="mb-10 text-base font-bold uppercase tracking-widest opacity-80 md:text-lg">
            Garanta sua coleção antes que esgote.
          </p>
          <a
            href="#produtos"
            className="mx-auto inline-flex items-center gap-4 bg-noir px-12 py-5 text-sm font-black uppercase tracking-widest text-white transition-transform hover:scale-105"
          >
            Comprar agora
            <svg className="h-4 w-4" fill="currentColor" viewBox="0 0 24 24" aria-hidden>
              <path d="M14 5l7 7m0 0l-7 7m7-7H3" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" fill="none" />
            </svg>
          </a>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="bg-noir px-6 py-12 md:px-8">
        <div className="mx-auto flex max-w-7xl flex-col items-center gap-4 text-center">
          <a href="#" className="font-display text-2xl uppercase tracking-tighter">
            COPA<span className="text-gold"> 26</span>
          </a>
          <nav className="flex flex-wrap justify-center gap-x-6 gap-y-2 text-xs text-white/60">
            <a href="#produtos" className="hover:text-gold">Produtos</a>
            <a href="#colecao" className="hover:text-gold">Coleção</a>
            <a href="#faq" className="hover:text-gold">FAQ</a>
          </nav>
          <p className="text-[10px] font-bold uppercase tracking-[0.3em] text-white/40">
            © 2026 Copa26 Stickers. Edição Noir & Ouro.
          </p>
        </div>
      </footer>

    </div>
  );
}

