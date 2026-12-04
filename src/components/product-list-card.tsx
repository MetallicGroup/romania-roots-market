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
    <article className="flex flex-col overflow-hidden rounded-[12px] bg-white shadow-[0_1px_3px_rgba(0,0,0,0.1)]">
      <Link
        to="/produs/$id"
        params={{ id: product.id }}
        className="block aspect-square overflow-hidden bg-[#f3f0e8]"
      >
        <img
          src={product.image}
          alt={product.name}
          loading="lazy"
          width={512}
          height={512}
          className="h-full w-full object-cover"
        />
      </Link>

      <div className="flex flex-1 flex-col px-2.5 pb-2.5 pt-1">
        {/* carousel dots — under image, on white */}
        <div className="mb-1.5 flex justify-center gap-[5px]" aria-hidden="true">
          <span className="h-[5px] w-[5px] rounded-full bg-[#222]" />
          <span className="box-border h-[5px] w-[5px] rounded-full border-[1.5px] border-[#222] bg-transparent" />
          <span className="box-border h-[5px] w-[5px] rounded-full border-[1.5px] border-[#222] bg-transparent" />
        </div>

        <Link to="/produs/$id" params={{ id: product.id }}>
          <h3 className="font-sans text-[15px] font-bold leading-[1.15] tracking-tight text-[#111]">
            {product.name}
          </h3>
        </Link>

        {/* stars + reviews …… heart */}
        <div className="mt-[5px] flex items-center justify-between gap-1">
          <div className="flex min-w-0 items-center gap-1">
            <MiniStars />
            <span className="truncate font-sans text-[11px] leading-none text-black/40">
              ({reviews} recenzii)
            </span>
          </div>
          <button
            type="button"
            onClick={() => setSaved((s) => !s)}
            aria-label={saved ? "Scoate din favorite" : "Salvează la favorite"}
            className="grid h-7 w-7 shrink-0 place-items-center rounded-full border border-black/30 bg-white text-black transition-colors hover:bg-black/5"
          >
            <Heart
              className={`h-3.5 w-3.5 ${saved ? "fill-[#e07080] text-[#e07080]" : ""}`}
              strokeWidth={1.7}
            />
          </button>
        </div>

        {/* price + weight …… add to cart */}
        <div className="mt-auto flex items-center justify-between gap-1 pt-2">
          <p className="min-w-0 font-sans leading-none">
            <span className="text-[16px] font-bold text-[#111]">{product.price} Lei</span>
            <span className="ml-1 text-[12px] text-black/40">{formatWeight(weight)}</span>
          </p>
          <button
            type="button"
            onClick={() => {
              addToCart(product.id);
              setCartOpen(true);
            }}
            className="shrink-0 rounded-full bg-[#e8b41c] px-2.5 py-[7px] font-sans text-[10px] font-semibold leading-none text-[#111] transition-transform hover:brightness-105 active:scale-[0.98]"
          >
            adaugă în coș
          </button>
        </div>
      </div>
    </article>
  );
}
