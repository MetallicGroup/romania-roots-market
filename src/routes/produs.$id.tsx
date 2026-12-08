import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { getByProducer, getProduct, products as catalog, relatedProducts } from "@/lib/products";
import { SiteFooter } from "@/components/site-header";
import { useCart } from "@/lib/cart";
import { ProductListCard } from "@/components/product-list-card";
import { ChevronDown, RefreshCw, Search, Share, ShoppingBag } from "lucide-react";

function defaultWeight(weights: string[]) {
  return weights.find((w) => /1\s*kg/i.test(w)) ?? weights[weights.length - 1] ?? weights[0];
}

export const Route = createFileRoute("/produs/$id")({
  loader: ({ params }) => {
    const product = getProduct(params.id);
    if (!product) throw notFound();
    const fromProducer = getByProducer(product.producer, product.id);
    const related = relatedProducts(params.id, 12);
    const listing = fromProducer.length >= 2 ? fromProducer : related;
    return { product, listing };
  },
  head: ({ loaderData }) => {
    const p = loaderData?.product;
    if (!p) return { meta: [{ title: "Produs — nume site" }, { name: "robots", content: "noindex" }] };
    return {
      meta: [
        { title: `${p.name} — ${p.producer} · nume site` },
        { name: "description", content: p.description },
        { property: "og:title", content: `${p.name} — ${p.region}` },
        { property: "og:description", content: p.description },
      ],
    };
  },
  component: ProductPage,
});

function formatWeight(w: string) {
  return w.replace(/kg/i, "Kg").replace(/g\b/i, "g");
}

function RatingStars() {
  return (
    <div className="flex shrink-0 items-center gap-0.5" aria-label="5 stele">
      {Array.from({ length: 5 }).map((_, i) => (
        <svg key={i} viewBox="0 0 24 24" className="h-[18px] w-[18px]" aria-hidden="true">
          <path
            fill="#E8B923"
            d="M12 2.5l2.72 5.51 6.08.88-4.4 4.29 1.04 6.07L12 16.4l-5.44 2.85 1.04-6.07-4.4-4.29 6.08-.88L12 2.5z"
          />
        </svg>
      ))}
    </div>
  );
}

/** Fond tip pensulă / hârtie ruptă pentru CTA sticky. */
function BrushStrokeBg() {
  return (
    <svg
      className="pointer-events-none absolute inset-0 h-full w-full"
      viewBox="0 0 400 64"
      preserveAspectRatio="none"
      aria-hidden="true"
    >
      <path
        fill="#efc01a"
        d="M6 22
           C28 8 52 14 78 11
           C112 7 138 18 172 10
           C206 3 238 14 274 9
           C308 5 338 16 372 12
           C386 10 396 16 398 24
           L397 44
           C392 54 372 50 348 52
           C314 55 286 46 252 53
           C218 59 188 48 154 54
           C120 60 90 49 58 53
           C32 56 16 50 8 44
           C2 38 2 28 6 22
           Z"
      />
    </svg>
  );
}

function ProductPage() {
  const { product, listing } = Route.useLoaderData();
  const { addToCart, setCartOpen, cartCount } = useCart();
  const weight = defaultWeight(product.weights);
  const [detailsOpen, setDetailsOpen] = useState(false);
  const [tab, setTab] = useState<"info" | "producer">("producer");
  const [searchOpen, setSearchOpen] = useState(false);
  const [query, setQuery] = useState("");

  useEffect(() => {
    setDetailsOpen(false);
    setTab("producer");
    setSearchOpen(false);
    setQuery("");
  }, [product.id]);

  const share = async () => {
    const url = typeof window !== "undefined" ? window.location.href : "";
    try {
      if (navigator.share) {
        await navigator.share({ title: product.name, text: product.description, url });
      } else {
        await navigator.clipboard.writeText(url);
      }
    } catch {
      /* user cancelled */
    }
  };

  const add = () => {
    addToCart(product.id, 1);
    setCartOpen(true);
  };

  const delivery = product.delivery ?? "in 2 zile";
  const compareAt = product.compareAtPrice;
  const producerLabel = product.producer.replace(/^./, (c) => c.toLowerCase());
  const q = query.trim().toLowerCase();
  const results = q
    ? catalog
        .filter(
          (p) =>
            p.name.toLowerCase().includes(q) ||
            p.producer.toLowerCase().includes(q) ||
            p.region.toLowerCase().includes(q),
        )
        .slice(0, 6)
    : [];

  return (
    <div className="min-h-screen bg-white text-forest">
      <header className="sticky top-0 z-30 bg-white">
        <div className="mx-auto flex max-w-lg items-center justify-between px-4 pb-0.5 pt-2.5">
          <Link to="/" className="font-serif text-[1.05rem] font-semibold tracking-tight text-black">
            nume site<span className="text-black">.</span>
          </Link>
          <div className="flex items-center gap-0.5">
            <button
              type="button"
              className="grid h-8 w-8 place-items-center rounded-full text-black hover:bg-black/5"
              aria-label="Caută"
              aria-expanded={searchOpen}
              onClick={() => setSearchOpen((v) => !v)}
            >
              <Search className="h-[18px] w-[18px]" strokeWidth={1.5} />
            </button>
            <button
              type="button"
              className="relative grid h-8 w-8 place-items-center rounded-full text-black hover:bg-black/5"
              aria-label="Coș"
              onClick={() => setCartOpen(true)}
            >
              <ShoppingBag className="h-[18px] w-[18px]" strokeWidth={1.5} />
              {cartCount > 0 && (
                <span className="absolute -right-0.5 -top-0.5 grid h-3.5 min-w-3.5 place-items-center rounded-full bg-[#e07080] px-0.5 text-[9px] font-semibold text-white">
                  {cartCount}
                </span>
              )}
            </button>
          </div>
        </div>
        <p className="mx-auto max-w-lg px-4 pb-2 pt-0.5 font-serif text-[0.82rem] italic leading-tight tracking-tight text-black/75">
          produs in {product.region} de {producerLabel}
        </p>
        {searchOpen && (
          <div className="border-t border-black/5 bg-white px-4 py-2.5">
            <div className="mx-auto flex max-w-lg items-center gap-2 rounded-full border border-black/15 bg-[#fafafa] px-3 py-2">
              <Search className="h-4 w-4 shrink-0 text-black/40" />
              <input
                autoFocus
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Caută produse…"
                className="w-full bg-transparent text-sm outline-none placeholder:text-black/35"
              />
            </div>
            {results.length > 0 && (
              <ul className="mx-auto mt-2 max-w-lg divide-y divide-black/5 overflow-hidden rounded-xl border border-black/8 bg-white">
                {results.map((p) => (
                  <li key={p.id}>
                    <Link
                      to="/produs/$id"
                      params={{ id: p.id }}
                      onClick={() => {
                        setSearchOpen(false);
                        setQuery("");
                      }}
                      className="flex items-center gap-3 px-3 py-2.5 text-sm hover:bg-black/[0.03]"
                    >
                      <img src={p.image} alt="" className="h-10 w-10 rounded object-cover" />
                      <span className="min-w-0 flex-1 truncate font-medium text-black">{p.name}</span>
                      <span className="shrink-0 text-black/45">{p.price} Lei</span>
                    </Link>
                  </li>
                ))}
              </ul>
            )}
          </div>
        )}
      </header>

      <main className="pb-20">
        <article className="mx-auto w-full max-w-lg">
          <div className="relative aspect-[4/5] w-full overflow-hidden bg-[#f3f0e8]">
            <img
              src={product.image}
              alt={product.name}
              width={1024}
              height={1280}
              className="h-full w-full object-cover"
            />
          </div>

          <div className="px-5 pb-6 pt-5">
            <div className="flex items-start justify-between gap-3">
              <h1 className="font-sans text-[1.65rem] font-bold leading-tight tracking-tight text-black md:text-[1.85rem]">
                {product.name}
              </h1>
              <RatingStars />
            </div>

            <p className="mt-3 font-serif text-[1.05rem] italic leading-snug text-black/85 md:text-[1.15rem]">
              {product.description}
            </p>

            <p className="mt-4 text-[0.95rem] font-medium lowercase tracking-wide text-[#6fad6a]">
              livrare: {delivery}
            </p>
            <p className="mt-1.5 text-[0.95rem] text-black">
              Vândut și livrat de: <span className="font-medium">{producerLabel}</span>
            </p>

            <div className="mt-7 flex items-center justify-between gap-4">
              <div className="flex flex-wrap items-baseline gap-x-2.5 gap-y-0.5">
                {compareAt != null && (
                  <span className="text-[1.15rem] text-black/45 line-through">{compareAt} Lei</span>
                )}
                <span className="text-[1.35rem] font-bold text-[#e07080]">{product.price} Lei</span>
                <span className="text-[0.95rem] text-black/40">{formatWeight(weight)}</span>
              </div>
              <button
                type="button"
                onClick={share}
                aria-label="Distribuie"
                className="grid h-11 w-11 shrink-0 place-items-center rounded-full border border-black/20 text-black transition-colors hover:bg-black/5"
              >
                <Share className="h-5 w-5" strokeWidth={1.75} />
              </button>
            </div>
          </div>
        </article>

        <section className="border-t border-black/5 bg-[#f5f5f5]">
          <div className="mx-auto w-full max-w-lg">
            <button
              type="button"
              onClick={() => setDetailsOpen((o) => !o)}
              className="flex w-full items-center justify-between gap-3 border-b border-black/10 bg-white px-4 py-3.5 text-left"
            >
              <span className="text-[0.95rem] font-medium text-[#1a1a2e]">
                Întrebări și detalii despre produs
              </span>
              <span className="flex shrink-0 items-center gap-2 text-black/50">
                <ChevronDown
                  className={`h-5 w-5 transition-transform ${detailsOpen ? "rotate-180" : ""}`}
                />
                <RefreshCw className="h-4 w-4" strokeWidth={1.75} />
              </span>
            </button>
            {detailsOpen && (
              <div className="border-b border-black/10 bg-white px-4 py-4 text-sm leading-relaxed text-black/70">
                <p>
                  Produs artizanal de la {product.producer}, din {product.region}. Gramaje disponibile:{" "}
                  {product.weights.map(formatWeight).join(", ")}.
                </p>
                <p className="mt-2">{product.description}</p>
              </div>
            )}

            <div className="flex items-stretch border-b border-black/10 bg-white text-center text-[0.8rem] sm:text-[0.85rem]">
              <button
                type="button"
                onClick={() => setTab("info")}
                className={`flex-1 border-b-2 px-2 py-3.5 leading-snug transition-colors ${
                  tab === "info"
                    ? "border-[#1a1a2e] font-semibold text-[#1a1a2e]"
                    : "border-transparent font-medium text-black/45"
                }`}
              >
                informații despre produs
              </button>
              <span className="w-px self-stretch bg-black/15" aria-hidden="true" />
              <button
                type="button"
                onClick={() => setTab("producer")}
                className={`flex-1 border-b-2 px-2 py-3.5 leading-snug transition-colors ${
                  tab === "producer"
                    ? "border-[#1a1a2e] font-semibold text-[#1a1a2e]"
                    : "border-transparent font-medium text-black/45"
                }`}
              >
                produse {producerLabel}
              </button>
            </div>

            <div className="px-2 py-3">
              {tab === "info" ? (
                <div className="rounded-xl bg-white px-4 py-5 text-sm leading-relaxed text-black/75 shadow-[0_2px_10px_rgba(0,0,0,0.06)]">
                  <p className="font-medium text-[#1a1a2e]">{product.name}</p>
                  <p className="mt-2">{product.description}</p>
                  <p className="mt-3">Regiune: {product.region}</p>
                  <p>Producător: {product.producer}</p>
                  <p>Livrare: {delivery}</p>
                </div>
              ) : (
                <div className="grid grid-cols-2 gap-[7px]">
                  {listing.slice(0, 8).map((p) => (
                    <ProductListCard key={p.id} product={p} />
                  ))}
                </div>
              )}
            </div>
          </div>
        </section>
      </main>

      <div className="pointer-events-none fixed inset-x-0 bottom-0 z-40 flex justify-center pb-[max(0.2rem,env(safe-area-inset-bottom))]">
        <button
          type="button"
          onClick={add}
          className="pointer-events-auto relative mx-auto flex h-14 w-[min(100%,32rem)] items-center justify-center px-3 transition-transform active:scale-[0.99]"
        >
          <BrushStrokeBg />
          <span
            className="relative z-10 -mt-0.5 text-[1.7rem] font-semibold leading-none tracking-wide text-white drop-shadow-[0_1px_0_rgba(0,0,0,0.08)]"
            style={{ fontFamily: '"Caveat", cursive' }}
          >
            adaugă în coș
          </span>
        </button>
      </div>

      <SiteFooter />
    </div>
  );
}
