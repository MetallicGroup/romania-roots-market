import { createFileRoute, Link } from "@tanstack/react-router";
import { products as catalog } from "@/lib/products";
import { useCart } from "@/lib/cart";
import { useState, type ReactNode } from "react";
import {
  Search,
  Menu,
  User,
  Heart,
  ShoppingBag,
  Play,
  X,
  Share,
  Facebook,
  Youtube,
  Instagram,
} from "lucide-react";
import romaniaMap from "@/assets/romania-map-client.jpg";
import catAlimentare from "@/assets/categories/alimentare.jpg";
import catBauturi from "@/assets/categories/bauturi.jpg";
import catCasa from "@/assets/categories/casa-gradina.jpg";
import catCosmetice from "@/assets/categories/cosmetice.jpg";
import catImbracaminte from "@/assets/categories/imbracaminte.jpg";
import featHaine from "@/assets/home-below/haine.jpg";
import featUndite from "@/assets/home-below/undite.jpg";
import featOchelari from "@/assets/home-below/ochelari.jpg";
import bubbleOffice from "@/assets/home-below/bubbles/office.jpg";
import bubbleFarmers from "@/assets/home-below/bubbles/farmers.jpg";
import bubbleCouple from "@/assets/home-below/bubbles/couple.jpg";
import bubbleWorkers from "@/assets/home-below/bubbles/workers.jpg";
import bubbleEngineers from "@/assets/home-below/bubbles/engineers.jpg";

const FEATURED_CATS = [
  { name: "Haine", image: featHaine },
  { name: "Undițe", image: featUndite },
  { name: "Ochelari", image: featOchelari },
] as const;

const FOOTER_LINKS = [
  { label: "contul meu", to: "/" as const },
  { label: "formular de contact", to: "/despre" as const },
  { label: "returnarea produselor", to: "/despre" as const },
  { label: "reclamați", to: "/despre" as const },
  { label: "modalități de plată", to: "/despre" as const },
];

export const Route = createFileRoute("/")({
  component: Index,
});

type Cat = { name: string; icon: ReactNode };

const CATEGORY_ROWS: Cat[][] = [
  [
    { name: "Facturi", icon: <IconFacturi /> },
    { name: "Îmbrăcăminte", icon: <IconShirt /> },
    { name: "Cosmetice", icon: <IconCosmetice /> },
    { name: "Alimentare", icon: <IconAlimentare /> },
    { name: "Băuturi", icon: <IconBauturi /> },
  ],
  [
    { name: "Lectură", icon: <IconLectura /> },
    { name: "Farmaceutice", icon: <IconFarma /> },
    { name: "excursii", icon: <IconExcursii /> },
    { name: "Casă grădină", icon: <IconCasa /> },
    { name: "Bijuterii", icon: <IconBijuterii /> },
  ],
  [
    { name: "Auto", icon: <IconAuto /> },
    { name: "Bilete", icon: <IconBilete /> },
    { name: "Jucării", icon: <IconJucarii /> },
    { name: "Construcții", icon: <IconConstructii /> },
    { name: "Meșteșuguri", icon: <IconMestesuguri /> },
    { name: "Mobilă", icon: <IconMobila /> },
  ],
];

type MediaItem = {
  id: string;
  type: "video" | "foto";
  label: string;
  image: string;
};

const MEDIA_ITEMS: MediaItem[] = [
  { id: "video", type: "video", label: "Povestea noastră", image: catImbracaminte },
  { id: "foto-1", type: "foto", label: "Piața de legume", image: catAlimentare },
  { id: "foto-2", type: "foto", label: "Meșterul din Maramureș", image: catCasa },
  { id: "foto-3", type: "foto", label: "Galerie", image: catBauturi },
  { id: "foto-4", type: "foto", label: "Atelier", image: catCosmetice },
];

function Index() {
  const { cartCount, setCartOpen } = useCart();
  const [videoOpen, setVideoOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [query, setQuery] = useState("");

  const q = query.trim().toLowerCase();
  const searchResults = q
    ? catalog.filter(
        (p) =>
          p.name.toLowerCase().includes(q) ||
          p.region.toLowerCase().includes(q) ||
          p.category.toLowerCase().includes(q) ||
          p.producer.toLowerCase().includes(q),
      )
    : [];

  const shareSite = async () => {
    const url = typeof window !== "undefined" ? window.location.origin : "";
    try {
      if (navigator.share) {
        await navigator.share({
          title: "ROMproducător",
          text: "Platforma producătorilor români",
          url,
        });
      } else {
        await navigator.clipboard.writeText(url);
      }
    } catch {
      /* cancelled */
    }
  };

  return (
    <div className="bg-white text-black">
      <div className="mx-auto flex w-full max-w-[430px] flex-col">
        {/* Header */}
        <header className="relative z-30 shrink-0 bg-white">
          <div className="px-3.5 pt-2.5">
            <div className="flex items-center justify-between">
              <Link to="/" className="font-serif text-[25px] font-semibold leading-none tracking-tight">
                <span className="text-[#CE1126]">R</span>
                <span className="text-[#F5B400]">O</span>
                <span className="text-[#002B7F]">M</span>
                <span className="text-black">producător</span>
              </Link>
              <div className="-mr-1.5 flex items-center">
                <IconBtn label="Cont">
                  <User className="h-[18px] w-[18px]" strokeWidth={1.5} />
                </IconBtn>
                <IconBtn label="Favorite">
                  <Heart className="h-[18px] w-[18px]" strokeWidth={1.5} />
                </IconBtn>
                <IconBtn label="Coș" badge={cartCount} onClick={() => setCartOpen(true)}>
                  <ShoppingBag className="h-[18px] w-[18px]" strokeWidth={1.5} />
                </IconBtn>
              </div>
            </div>
            <div className="-mx-1.5 flex items-center justify-between pb-1 pt-0.5">
              <Link
                to="/categorii"
                className="grid h-8 w-8 place-items-center text-black"
                aria-label="Meniu"
              >
                <Menu className="h-[18px] w-[18px]" strokeWidth={1.5} />
              </Link>
              <button
                type="button"
                onClick={() => setSearchOpen((v) => !v)}
                className="grid h-8 w-8 place-items-center text-black"
                aria-label="Caută"
              >
                {searchOpen ? (
                  <X className="h-[18px] w-[18px]" strokeWidth={1.5} />
                ) : (
                  <Search className="h-[18px] w-[18px]" strokeWidth={1.5} />
                )}
              </button>
            </div>
          </div>
          <div className="border-b border-black/30" />
          {searchOpen && (
            <div className="absolute inset-x-0 top-full z-40 border-b border-black/10 bg-white px-3.5 py-3 shadow-lg">
              <div className="flex items-center gap-2 rounded-full border border-black/15 px-3 py-2">
                <Search className="h-4 w-4 shrink-0 text-black/40" />
                <input
                  autoFocus
                  type="text"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Caută produse, regiuni, producători…"
                  className="min-w-0 flex-1 bg-transparent text-sm text-black placeholder:text-black/40 focus:outline-none"
                />
              </div>
              {q && (
                <ul className="mt-2 space-y-1">
                  {searchResults.length === 0 ? (
                    <li className="px-1 py-2 text-sm text-black/50">Niciun rezultat.</li>
                  ) : (
                    searchResults.slice(0, 5).map((p) => (
                      <li key={p.id}>
                        <Link
                          to="/produs/$id"
                          params={{ id: p.id }}
                          className="flex items-center gap-3 rounded-lg px-1 py-2 hover:bg-black/5"
                          onClick={() => setSearchOpen(false)}
                        >
                          <img src={p.image} alt="" className="h-9 w-9 rounded-md object-cover" />
                          <span className="font-serif text-sm">{p.name}</span>
                          <span className="ml-auto text-xs text-black/45">{p.region}</span>
                        </Link>
                      </li>
                    ))
                  )}
                </ul>
              )}
            </div>
          )}
        </header>

        {/* Hero map — fără spațiu alb sub hartă */}
        <section className="relative w-full shrink-0 bg-white">
          <div className="relative w-full leading-none">
            <p className="pointer-events-none absolute left-2 top-0.5 z-10 max-w-[7.2rem] font-serif text-[10px] font-medium leading-[1.1] text-black">
              Acțiuni pentru un magazin fizic
            </p>

            <img
              src={romaniaMap}
              alt="Hartă România"
              width={1024}
              height={730}
              className="pointer-events-none mx-auto block h-auto w-full object-contain object-top align-top"
            />
          </div>

          <div className="relative z-10 flex items-center justify-between gap-1.5 bg-white px-2 pb-0.5 pt-0">
            <p className="min-w-0 flex-1 whitespace-nowrap font-serif text-[19px] italic leading-none tracking-[-0.025em] text-black">
              Platforma producătorilor români
            </p>
            <button type="button" className="flex shrink-0 items-center gap-1 text-black">
              <span className="text-right font-serif text-[9.5px] leading-[1.05] tracking-tight">
                adaugă
                <br />
                producător
              </span>
              <svg viewBox="0 0 32 24" className="h-6 w-7" aria-hidden="true">
                <path d="M16 24L0 0h32L16 24z" fill="#000" />
              </svg>
            </button>
          </div>
        </section>

        {/* Media — ~3 carduri vizibile + peek */}
        <section className="w-full shrink-0 px-[3px] pt-1.5">
          <div
            className="flex gap-[2px] overflow-x-auto"
            style={{ scrollbarWidth: "none", WebkitOverflowScrolling: "touch" }}
          >
            {MEDIA_ITEMS.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => item.type === "video" && setVideoOpen(true)}
                className="relative aspect-[4/5] w-[32.5%] shrink-0 overflow-hidden rounded-[2px] bg-black/10"
                aria-label={item.label}
              >
                <img
                  src={item.image}
                  alt={item.label}
                  className="absolute inset-0 h-full w-full object-cover"
                  loading="lazy"
                />
                {item.type === "video" && (
                  <>
                    <div className="absolute inset-0 bg-black/15" />
                    <span className="absolute inset-0 grid place-items-center">
                      <span className="grid h-11 w-11 place-items-center rounded-full bg-white/92 shadow-md">
                        <Play className="ml-0.5 h-3.5 w-3.5 fill-black text-black" />
                      </span>
                    </span>
                  </>
                )}
              </button>
            ))}
          </div>
        </section>

        {/* Categorii — densitate ca în mockup */}
        <section className="w-full shrink-0 px-1.5 pt-2 pb-1">
          <div className="flex flex-col gap-y-[11px]">
            {CATEGORY_ROWS.map((row, i) => (
              <div
                key={i}
                className="grid items-start"
                style={{
                  gridTemplateColumns: `repeat(${row.length}, minmax(0, 1fr))`,
                }}
              >
                {row.map((c) => (
                  <Link
                    key={c.name}
                    to="/categorii"
                    className="flex flex-col items-center gap-[3px] text-center"
                  >
                    <span className="grid h-6 w-6 place-items-center text-black">{c.icon}</span>
                    <span className="max-w-[4.6rem] text-[10.5px] font-medium leading-[1.15] text-black">
                      {c.name}
                    </span>
                  </Link>
                ))}
              </div>
            ))}
          </div>
        </section>

        {/* Stats */}
        <section className="shrink-0 overflow-hidden bg-[#d6d6d6] text-black">
          <div className="flex animate-marquee whitespace-nowrap py-[7px]">
            {[0, 1].map((copy) => (
              <div key={copy} className="flex shrink-0 items-center gap-9 px-5">
                <Stat n="350" l="producători" />
                <Stat n="1500" l="produse" />
                <Stat n="30" l="zile retur" />
                <Stat n="350" l="producători" />
                <Stat n="1500" l="produse" />
                <Stat n="30" l="zile retur" />
              </div>
            ))}
          </div>
        </section>

        {/* Social + share */}
        <section className="flex w-full shrink-0 items-center justify-between gap-2 px-2.5 py-1.5">
          <div className="flex items-center gap-0.5">
            <SocialBtn label="Google">
              <GoogleG />
            </SocialBtn>
            <SocialBtn label="Instagram" className="text-[#E1306C]">
              <Instagram className="h-6 w-6" strokeWidth={1.7} />
            </SocialBtn>
            <SocialBtn label="TikTok" className="text-black">
              <TikTokIcon />
            </SocialBtn>
            <SocialBtn label="YouTube" className="text-[#FF0000]">
              <Youtube className="h-7 w-7" strokeWidth={1.5} />
            </SocialBtn>
            <SocialBtn label="X" className="text-black">
              <XIcon />
            </SocialBtn>
            <SocialBtn label="Facebook" className="text-[#1877F2]">
              <Facebook className="h-6 w-6 fill-current" strokeWidth={0} />
            </SocialBtn>
          </div>
          <button
            type="button"
            onClick={shareSite}
            className="flex items-center gap-1.5 text-left"
          >
            <span className="max-w-[7.5rem] font-serif text-[11.5px] leading-[1.15] text-black">
              Fă-ne cunoscuți și prietenilor tăi
            </span>
            <span className="grid h-7 w-7 shrink-0 place-items-center rounded-full border border-black/35">
              <Share className="h-3 w-3" strokeWidth={1.75} />
            </span>
          </button>
        </section>

        {/* —— Continuare după scroll (referință) —— */}
        <section className="w-full shrink-0 px-3 pt-5">
          <div className="grid grid-cols-3 gap-2">
            {FEATURED_CATS.map((c) => (
              <Link key={c.name} to="/categorii" className="flex flex-col items-center gap-1.5">
                <div className="aspect-square w-full overflow-hidden rounded-[16px] border border-black bg-[#f3f0e8]">
                  <img
                    src={c.image}
                    alt={c.name}
                    loading="lazy"
                    className="h-full w-full object-cover"
                  />
                </div>
                <span className="text-center text-[13px] font-semibold leading-none text-black">
                  {c.name}
                </span>
              </Link>
            ))}
          </div>

          <Link
            to="/categorii"
            className="mt-3.5 flex w-full items-center justify-center rounded-full border border-black px-4 py-[9px] text-[14px] font-medium text-black"
          >
            vezi mai multe
          </Link>
        </section>

        {/* Bubble collage */}
        <section className="relative w-full shrink-0 overflow-hidden px-1.5 pb-3 pt-5" aria-label="Impact">
          <div className="relative mx-auto h-[460px] w-full max-w-[400px]">
            {/* office — left */}
            <figure className="absolute left-0 top-[4%] z-[2] w-[40%]">
              <div className="aspect-square overflow-hidden rounded-full border border-black">
                <img src={bubbleOffice} alt="" className="h-full w-full object-cover" loading="lazy" />
              </div>
              <figcaption className="pointer-events-none absolute left-[78%] top-[-2%] z-[6] w-[6.8rem] font-serif text-[11.5px] italic leading-[1.12] text-black">
                loc de muncă
                <br />
                stabil și bine
                <br />
                organizat!
              </figcaption>
            </figure>

            {/* couple — top mid */}
            <figure className="absolute left-[42%] top-0 z-[3] w-[26%]">
              <div className="aspect-square overflow-hidden rounded-full border border-black">
                <img src={bubbleCouple} alt="" className="h-full w-full object-cover" loading="lazy" />
              </div>
              <figcaption className="pointer-events-none absolute left-[108%] top-[12%] w-[5.2rem] font-serif text-[11.5px] italic leading-[1.12] text-black">
                ne gândim
                <br />
                și la diaspora
              </figcaption>
            </figure>

            {/* engineers — right */}
            <figure className="absolute right-0 top-[18%] z-[3] w-[34%]">
              <div className="aspect-square overflow-hidden rounded-full border border-black">
                <img src={bubbleEngineers} alt="" className="h-full w-full object-cover" loading="lazy" />
              </div>
              <figcaption className="pointer-events-none absolute -left-[70%] top-[6%] z-[6] w-[5.8rem] text-right font-serif text-[11.5px] italic leading-[1.12] text-black">
                utilaje și
                <br />
                ingineri
                <br />
                români
              </figcaption>
            </figure>

            {/* workers — center */}
            <figure className="absolute left-[34%] top-[30%] z-[4] w-[38%]">
              <div className="aspect-square overflow-hidden rounded-full border border-black">
                <img src={bubbleWorkers} alt="" className="h-full w-full object-cover" loading="lazy" />
              </div>
              <figcaption className="pointer-events-none absolute -left-[48%] top-[68%] z-[6] w-[6.2rem] text-right font-serif text-[11px] italic leading-[1.12] text-black">
                pregătire
                <br />
                profesională și
                <br />
                contracte de
                <br />
                muncă
              </figcaption>
            </figure>

            {/* farmers — bottom left */}
            <figure className="absolute bottom-[14%] left-[4%] z-[2] w-[32%]">
              <div className="aspect-square overflow-hidden rounded-full border border-black">
                <img src={bubbleFarmers} alt="" className="h-full w-full object-cover" loading="lazy" />
              </div>
              <figcaption className="pointer-events-none absolute left-[4%] top-[104%] w-[8.5rem] font-serif text-[11.5px] italic leading-[1.12] text-black">
                reușim să nu mai
                <br />
                aruncăm producția
                <br />
                la gunoi!
              </figcaption>
            </figure>

            {/* share near collage */}
            <button
              type="button"
              onClick={shareSite}
              className="absolute bottom-[2%] right-[4%] z-[5] flex max-w-[9.5rem] items-center gap-1.5 text-left"
            >
              <span className="font-serif text-[12px] leading-[1.15] text-black">
                Fă-ne cunoscuți
                <br />
                și prietenilor
              </span>
              <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full border border-black/45">
                <Share className="h-3.5 w-3.5" strokeWidth={1.75} />
              </span>
            </button>
          </div>
        </section>

        {/* Brand footer */}
        <footer className="w-full shrink-0 px-3.5 pb-10 pt-4">
          <Link to="/" className="font-serif text-[28px] font-semibold leading-none tracking-tight">
            <span className="text-[#CE1126]">R</span>
            <span className="text-[#F5B400]">O</span>
            <span className="text-[#002B7F]">M</span>
            <span className="text-black">producător</span>
          </Link>
          <p className="mt-1.5 font-serif text-[15px] italic leading-snug text-black">
            Platforma producătorilor români
          </p>
          <nav className="mt-5 flex flex-col gap-2.5" aria-label="Link-uri utile">
            {FOOTER_LINKS.map((l) => (
              <Link
                key={l.label}
                to={l.to}
                className="text-[14px] font-medium leading-none text-black underline-offset-2 hover:underline"
              >
                {l.label}
              </Link>
            ))}
          </nav>
        </footer>
      </div>

      {videoOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-4 backdrop-blur-sm"
          onClick={() => setVideoOpen(false)}
        >
          <button
            className="absolute right-5 top-5 grid h-10 w-10 place-items-center rounded-full bg-white/95"
            onClick={() => setVideoOpen(false)}
            aria-label="Închide"
          >
            <X className="h-5 w-5" />
          </button>
          <div
            className="relative w-full max-w-sm overflow-hidden rounded-2xl bg-black shadow-2xl"
            style={{ aspectRatio: "9/16" }}
            onClick={(e) => e.stopPropagation()}
          >
            <img src={catImbracaminte} alt="" className="absolute inset-0 h-full w-full object-cover opacity-50" />
            <div className="absolute inset-0 flex items-center justify-center">
              <Play className="h-16 w-16 text-white/70" />
            </div>
            <p className="absolute bottom-4 left-5 font-serif text-white/90">Povestea ROMproducător</p>
          </div>
        </div>
      )}
    </div>
  );
}

function Stat({ n, l }: { n: string; l: string }) {
  return (
    <p className="whitespace-nowrap text-[12px] font-bold uppercase leading-none tracking-wide">
      {n} {l}
    </p>
  );
}

function IconBtn({
  children,
  badge,
  onClick,
  label,
}: {
  children: ReactNode;
  badge?: number;
  onClick?: () => void;
  label: string;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={label}
      className="relative grid h-8 w-8 place-items-center text-black"
    >
      {children}
      {badge !== undefined && badge > 0 && (
        <span className="absolute right-0 top-0 grid h-3.5 min-w-3.5 place-items-center rounded-full bg-[#CE1126] px-0.5 text-[9px] font-semibold text-white">
          {badge}
        </span>
      )}
    </button>
  );
}

function SocialBtn({
  children,
  label,
  className,
}: {
  children: ReactNode;
  label: string;
  className?: string;
}) {
  return (
    <button
      type="button"
      aria-label={label}
      className={`grid h-8 w-8 place-items-center ${className ?? ""}`}
    >
      {children}
    </button>
  );
}

/* —— Iconițe linie subțire, stil mockup —— */
function iconCls() {
  return "h-[22px] w-[22px]";
}

function IconFacturi() {
  return (
    <svg viewBox="0 0 24 24" className={iconCls()} fill="none" stroke="currentColor" strokeWidth="1.35">
      <path d="M7 3.5h8.5L19 7v13.5H7z" />
      <path d="M15.5 3.5V7H19" />
      <path d="M10 11h6M10 14.5h6M10 18h4" />
    </svg>
  );
}
function IconShirt() {
  return (
    <svg viewBox="0 0 24 24" className={iconCls()} fill="none" stroke="currentColor" strokeWidth="1.35">
      <path d="M9 4.5 12 7l3-2.5 4 2-2 3.5V19.5H7V9.5L5 6z" />
    </svg>
  );
}
function IconCosmetice() {
  return (
    <svg viewBox="0 0 24 24" className={iconCls()} fill="none" stroke="currentColor" strokeWidth="1.35">
      <circle cx="12" cy="12" r="3.2" />
      <path d="M12 3.5v2.2M12 18.3v2.2M3.5 12h2.2M18.3 12h2.2M6.2 6.2l1.6 1.6M16.2 16.2l1.6 1.6M17.8 6.2l-1.6 1.6M7.8 16.2l-1.6 1.6" />
    </svg>
  );
}
function IconAlimentare() {
  return (
    <svg viewBox="0 0 24 24" className={iconCls()} fill="none" stroke="currentColor" strokeWidth="1.35">
      <path d="M8 4.5v7M6 4.5v4a2 2 0 0 0 4 0v-4M10 11.5V19.5M15 4.5c0 3 2 4.5 2 7v8" />
    </svg>
  );
}
function IconBauturi() {
  return (
    <svg viewBox="0 0 24 24" className={iconCls()} fill="none" stroke="currentColor" strokeWidth="1.35">
      <path d="M8 4.5h8l-1.2 10.2a2.8 2.8 0 0 1-5.6 0L8 4.5zM12 14.7V19.5M9.5 19.5h5" />
    </svg>
  );
}
function IconLectura() {
  return (
    <svg viewBox="0 0 24 24" className={iconCls()} fill="none" stroke="currentColor" strokeWidth="1.35">
      <path d="M5 6.5c2.2-1 4.3-.7 7 .8 2.7-1.5 4.8-1.8 7-.8v11c-2.2-1-4.3-.7-7 .8-2.7-1.5-4.8-1.8-7-.8z" />
      <path d="M12 7.3v11" />
    </svg>
  );
}
function IconFarma() {
  return (
    <svg viewBox="0 0 24 24" className={iconCls()} fill="none" stroke="currentColor" strokeWidth="1.35">
      <rect x="8.5" y="3.5" width="7" height="17" rx="3.5" />
      <path d="M8.5 12h7" />
    </svg>
  );
}
function IconExcursii() {
  return (
    <svg viewBox="0 0 24 24" className={iconCls()} fill="none" stroke="currentColor" strokeWidth="1.35">
      <path d="m4 17.5 5.5-8 3.2 4.2L16 8.5l4 9" />
    </svg>
  );
}
function IconCasa() {
  return (
    <svg viewBox="0 0 24 24" className={iconCls()} fill="none" stroke="currentColor" strokeWidth="1.35">
      <path d="M4.5 11.5 12 5l7.5 6.5" />
      <path d="M7 10.5V19h10v-8.5" />
      <path d="M10.5 19v-5h3v5" />
    </svg>
  );
}
function IconBijuterii() {
  return (
    <svg viewBox="0 0 24 24" className={iconCls()} fill="none" stroke="currentColor" strokeWidth="1.35">
      <path d="M8 6.5h8l3 4.5-7 8-7-8z" />
      <path d="M5 11h14M12 6.5 9.5 11 12 19l2.5-8L12 6.5z" />
    </svg>
  );
}
function IconAuto() {
  return (
    <svg viewBox="0 0 24 24" className={iconCls()} fill="none" stroke="currentColor" strokeWidth="1.35">
      <path d="M4 14.5h16v3.5H4z" />
      <path d="M6 14.5 8 9h8l2 5.5" />
      <circle cx="7.5" cy="18" r="1.2" />
      <circle cx="16.5" cy="18" r="1.2" />
    </svg>
  );
}
function IconBilete() {
  return (
    <svg viewBox="0 0 24 24" className={iconCls()} fill="none" stroke="currentColor" strokeWidth="1.35">
      <path d="M4.5 8.5h15v3a1.8 1.8 0 0 0 0 3.5v3h-15v-3a1.8 1.8 0 0 0 0-3.5z" />
      <path d="M10 9v9" strokeDasharray="1.5 2" />
    </svg>
  );
}
function IconJucarii() {
  return (
    <svg viewBox="0 0 24 24" className={iconCls()} fill="none" stroke="currentColor" strokeWidth="1.35">
      <rect x="6" y="9" width="12" height="9" rx="1.5" />
      <path d="M9 9V7.5a3 3 0 0 1 6 0V9M4.5 12.5H6M18 12.5h1.5M9.5 13.5h.01M14.5 13.5h.01" />
    </svg>
  );
}
function IconConstructii() {
  return (
    <svg viewBox="0 0 24 24" className={iconCls()} fill="none" stroke="currentColor" strokeWidth="1.35">
      <path d="M5 19.5V10l7-5.5 7 5.5v9.5" />
      <path d="M10 19.5v-5h4v5" />
    </svg>
  );
}
function IconMestesuguri() {
  return (
    <svg viewBox="0 0 24 24" className={iconCls()} fill="none" stroke="currentColor" strokeWidth="1.35">
      <circle cx="8" cy="8" r="2.5" />
      <circle cx="16" cy="8" r="2.5" />
      <path d="M8 10.5 12 19l4-8.5" />
    </svg>
  );
}
function IconMobila() {
  return (
    <svg viewBox="0 0 24 24" className={iconCls()} fill="none" stroke="currentColor" strokeWidth="1.35">
      <path d="M5 13.5h14v4H5z" />
      <path d="M7 13.5V9.5a2 2 0 0 1 2-2h6a2 2 0 0 1 2 2v4M7 17.5v2M17 17.5v2" />
    </svg>
  );
}

function GoogleG() {
  return (
    <svg viewBox="0 0 48 48" className="h-6 w-6" aria-hidden="true">
      <path fill="#EA4335" d="M24 9.5c3.5 0 6.6 1.2 9 3.5l6.7-6.7C35.6 2.6 30.2 0 24 0 14.6 0 6.5 5.4 2.6 13.3l7.8 6C12.3 13.5 17.7 9.5 24 9.5z" />
      <path fill="#4285F4" d="M46.5 24.5c0-1.6-.1-3.1-.4-4.5H24v9h12.7c-.6 3-2.3 5.5-4.8 7.2l7.5 5.8c4.4-4.1 7.1-10.1 7.1-17.5z" />
      <path fill="#FBBC05" d="M10.4 28.7A14.5 14.5 0 0 1 9.5 24c0-1.6.3-3.2.8-4.7l-7.8-6A24 24 0 0 0 0 24c0 3.9.9 7.5 2.6 10.7l7.8-6z" />
      <path fill="#34A853" d="M24 48c6.5 0 11.9-2.1 15.9-5.8l-7.5-5.8c-2.1 1.4-4.9 2.3-8.4 2.3-6.3 0-11.7-4-13.6-9.8l-7.8 6C6.5 42.6 14.6 48 24 48z" />
    </svg>
  );
}

function XIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-[15px] w-[15px]" fill="currentColor" aria-hidden="true">
      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-4.714-6.231-5.401 6.231H2.74l7.727-8.835L1.254 2.25H8.08l4.253 5.622L18.244 2.25zm-1.161 17.52h1.833L7.084 4.126H5.117L17.083 19.77z" />
    </svg>
  );
}

function TikTokIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-6 w-6" fill="currentColor" aria-hidden="true">
      <path d="M16.6 5.82A4.28 4.28 0 0 1 15.54 3h-3.09v12.4a2.59 2.59 0 0 1-2.59 2.5 2.59 2.59 0 0 1-2.59-2.59 2.59 2.59 0 0 1 3.38-2.47V9.66a5.7 5.7 0 0 0-.79-.05 5.68 5.68 0 0 0-5.68 5.68A5.68 5.68 0 0 0 9.86 21a5.68 5.68 0 0 0 5.68-5.68V9.01a7.35 7.35 0 0 0 4.3 1.38V7.3a4.3 4.3 0 0 1-3.24-1.48z" />
    </svg>
  );
}
