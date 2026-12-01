import { products as catalog } from "@/lib/products";
import { useCart } from "@/lib/cart";
import { Minus, Plus, X } from "lucide-react";
import { Link } from "@tanstack/react-router";

function formatLei(n: number) {
  return `${n.toLocaleString("ro-RO")} Lei`;
}

export function CartDrawer() {
  const { cart, cartOpen, setCartOpen, setQty, addToCart, cartCount } = useCart();

  const cartIds = new Set(cart.map((c) => c.id));
  const suggested = catalog.filter((p) => !cartIds.has(p.id)).slice(0, 8);

  if (!cartOpen) return null;

  return (
    <div className="fixed inset-0 z-50" onClick={() => setCartOpen(false)}>
      <div className="absolute inset-0 bg-black/35" />
      <aside
        className="absolute right-0 top-0 flex h-full w-full max-w-md flex-col bg-white shadow-2xl"
        onClick={(e) => e.stopPropagation()}
        role="dialog"
        aria-modal="true"
        aria-label="Coșul tău"
      >
        <div className="flex items-center gap-3 px-4 pb-3 pt-4">
          <button
            type="button"
            onClick={() => setCartOpen(false)}
            className="grid h-9 w-9 place-items-center text-black transition-colors hover:bg-black/5"
            aria-label="Închide"
          >
            <X className="h-6 w-6" strokeWidth={1.75} />
          </button>
          <h3 className="font-sans text-[1.35rem] font-bold tracking-tight text-black">
            Coșul tău ({cartCount})
          </h3>
        </div>

        <div className="flex-1 overflow-y-auto">
          {cart.length === 0 ? (
            <p className="px-5 pt-10 text-center text-sm text-black/50">
              Coșul e gol. Adaugă produse din magazin.
            </p>
          ) : (
            <ul>
              {cart.map((item) => {
                const p = catalog.find((x) => x.id === item.id);
                if (!p) return null;
                return (
                  <li
                    key={item.id}
                    className="flex items-center gap-3 border-b border-black/10 px-4 py-3.5"
                  >
                    <Link
                      to="/produs/$id"
                      params={{ id: p.id }}
                      onClick={() => setCartOpen(false)}
                      className="h-14 w-14 shrink-0 overflow-hidden rounded-md bg-[#f3f0e8]"
                    >
                      <img src={p.image} alt="" className="h-full w-full object-cover" />
                    </Link>
                    <div className="min-w-0 flex-1">
                      <Link
                        to="/produs/$id"
                        params={{ id: p.id }}
                        onClick={() => setCartOpen(false)}
                        className="block truncate text-[0.95rem] font-bold text-black"
                      >
                        {p.name}
                      </Link>
                      <p className="mt-0.5 text-[0.95rem] font-bold text-black">
                        {formatLei(p.price)}
                      </p>
                    </div>
                    <div className="flex shrink-0 items-center gap-3 text-[1.05rem] font-medium text-black">
                      <button
                        type="button"
                        onClick={() => setQty(item.id, item.qty - 1)}
                        className="grid h-8 w-8 place-items-center text-black/70 transition-colors hover:text-black"
                        aria-label="Scade"
                      >
                        <Minus className="h-4 w-4" strokeWidth={2} />
                      </button>
                      <span className="min-w-4 text-center tabular-nums">{item.qty}</span>
                      <button
                        type="button"
                        onClick={() => setQty(item.id, item.qty + 1)}
                        className="grid h-8 w-8 place-items-center text-black/70 transition-colors hover:text-black"
                        aria-label="Crește"
                      >
                        <Plus className="h-4 w-4" strokeWidth={2} />
                      </button>
                    </div>
                  </li>
                );
              })}
            </ul>
          )}

          {cart.length > 0 && (
            <div className="px-4 pt-5">
              <button
                type="button"
                className="w-full rounded-xl bg-[#e8b41c] py-3.5 text-[1.05rem] font-medium lowercase tracking-wide text-white transition-transform hover:brightness-105 active:scale-[0.99]"
              >
                finalizează comanda
              </button>
            </div>
          )}

          {suggested.length > 0 && (
            <section className="px-4 pb-8 pt-7">
              <h4 className="mb-3 font-sans text-[1.05rem] font-bold text-black">V-ar interesa și...</h4>
              <div className="-mx-1 flex gap-2.5 overflow-x-auto px-1 pb-2">
                {suggested.map((p) => (
                  <div
                    key={p.id}
                    className="relative w-[7.5rem] shrink-0 overflow-hidden rounded-xl border border-black/80 bg-white"
                  >
                    <Link
                      to="/produs/$id"
                      params={{ id: p.id }}
                      onClick={() => setCartOpen(false)}
                      className="block"
                    >
                      <div className="aspect-square overflow-hidden bg-[#f3f0e8]">
                        <img
                          src={p.image}
                          alt={p.name}
                          className="h-full w-full object-cover"
                          loading="lazy"
                        />
                      </div>
                      <div className="border-t border-black/80 px-2 pb-2.5 pt-1.5">
                        <p className="truncate text-[0.72rem] font-semibold leading-tight text-black">
                          {p.name}
                        </p>
                        <p className="mt-0.5 text-[0.72rem] font-semibold text-black">
                          {formatLei(p.price)}
                        </p>
                      </div>
                    </Link>
                    <button
                      type="button"
                      onClick={() => addToCart(p.id)}
                      aria-label={`Adaugă ${p.name} în coș`}
                      className="absolute bottom-2 right-1.5 grid h-6 w-6 place-items-center rounded-full bg-[#e8b41c] text-black shadow-sm transition-transform hover:scale-110 active:scale-95"
                    >
                      <Plus className="h-3.5 w-3.5" strokeWidth={2.5} />
                    </button>
                  </div>
                ))}
              </div>
            </section>
          )}
        </div>
      </aside>
    </div>
  );
}
