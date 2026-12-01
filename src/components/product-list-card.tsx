import { useState } from "react";
import { Link } from "@tanstack/react-router";
import { Heart } from "lucide-react";
import type { Product } from "@/lib/products";
import { useCart } from "@/lib/cart";

function formatWeight(w: string) {
  return w.replace(/kg/i, "Kg").replace(/g\b/i, "g");
}

function defaultWeight(weights: string[]) {
  return weights.find((w) => /1\s*kg/i.test(w)) ?? weights[weights.length - 1] ?? weights[0];
}

function MiniStars() {
  return (
    <div className="flex items-center gap-px" aria-hidden="true">
      {Array.from({ length: 5 }).map((_, i) => (
        <svg key={i} viewBox="0 0 24 24" className="h-3 w-3">
          <path
            fill="#E8B923"
            d="M12 2.5l2.72 5.51 6.08.88-4.4 4.29 1.04 6.07L12 16.4l-5.44 2.85 1.04-6.07-4.4-4.29 6.08-.88L12 2.5z"
          />
        </svg>
      ))}
    </div>
  );
}

export function ProductListCard({ product }: { product: Product }) {
  const { addToCart, setCartOpen } = useCart();
  const [saved, setSaved] = useState(false);
  const weight = defaultWeight(product.weights);
  const reviews = product.reviewCount ?? 18;

  return (
    <article className="flex flex-col overflow-hidden rounded-xl bg-white shadow-[0_2px_10px_rgba(0,0,0,0.08)]">
      <Link to="/produs/$id" params={{ id: product.id }} className="relative block aspect-square overflow-hidden bg-[#f3f0e8]">
        <img
          src={product.image}
          alt={product.name}
          loading="lazy"
          width={512}
          height={512}
          className="h-full w-full object-cover transition-transform duration-300 hover:scale-[1.03]"
        />
        <div className="pointer-events-none absolute inset-x-0 bottom-2.5 flex justify-center gap-1.5" aria-hidden="true">
          <span className="h-1.5 w-1.5 rounded-full bg-black/55" />
          <span className="h-1.5 w-1.5 rounded-full bg-black/25" />
          <span className="h-1.5 w-1.5 rounded-full bg-black/25" />
        </div>
      </Link>

      <div className="flex flex-1 flex-col px-2.5 pb-2.5 pt-2">
        <Link to="/produs/$id" params={{ id: product.id }}>
          <h3 className="text-[0.95rem] font-bold leading-snug tracking-tight text-[#1a1a2e]">{product.name}</h3>
        </Link>

        <div className="mt-1 flex items-center justify-between gap-1">
          <div className="flex min-w-0 items-center gap-1">
            <MiniStars />
            <span className="truncate text-[0.7rem] text-black/45">({reviews} recenzii)</span>
          </div>
          <button
            type="button"
            onClick={() => setSaved((s) => !s)}
            aria-label={saved ? "Scoate din favorite" : "Salvează la favorite"}
            className="grid h-7 w-7 shrink-0 place-items-center rounded-full border border-black/20 text-black transition-colors hover:bg-black/5"
          >
            <Heart className={`h-3.5 w-3.5 ${saved ? "fill-[#e07080] text-[#e07080]" : ""}`} strokeWidth={1.75} />
          </button>
        </div>

        <div className="mt-auto flex items-end justify-between gap-1.5 pt-2.5">
          <p className="leading-none">
            <span className="text-[1.05rem] font-bold text-[#1a1a2e]">{product.price} Lei</span>
            <span className="ml-1 text-[0.75rem] text-black/40">{formatWeight(weight)}</span>
          </p>
          <button
            type="button"
            onClick={() => {
              addToCart(product.id);
              setCartOpen(true);
            }}
            className="shrink-0 rounded-full bg-[#e8b41c] px-2.5 py-1.5 text-[0.65rem] font-semibold leading-none text-[#1a1a2e] transition-transform hover:brightness-105 active:scale-[0.98]"
          >
            adaugă în coș
          </button>
        </div>
      </div>
    </article>
  );
}
