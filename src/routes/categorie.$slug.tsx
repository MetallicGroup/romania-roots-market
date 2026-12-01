import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { categories, getByCategory } from "@/lib/products";
import { SiteHeader, SiteFooter } from "@/components/site-header";
import { ProductListCard } from "@/components/product-list-card";

export const Route = createFileRoute("/categorie/$slug")({
  loader: ({ params }) => {
    const category = categories.find((c) => c.slug === params.slug);
    if (!category) throw notFound();
    return { category, items: getByCategory(params.slug) };
  },
  head: ({ loaderData }) => {
    const name = loaderData?.category.name ?? "Categorie";
    return {
      meta: [
        { title: `${name} — nume site` },
        { name: "description", content: loaderData?.category.description ?? "Produse tradiționale românești." },
        { property: "og:title", content: `${name} — Produse tradiționale` },
        { property: "og:description", content: loaderData?.category.description ?? "" },
      ],
    };
  },
  component: CategoryPage,
});

function CategoryPage() {
  const { category, items } = Route.useLoaderData();
  return (
    <div className="min-h-screen bg-[#f5f5f5] text-forest">
      <SiteHeader />
      <main className="mx-auto max-w-6xl px-3 py-8 sm:px-4 sm:py-12">
        <Link to="/categorii" className="text-xs uppercase tracking-wider text-forest-soft hover:text-terracotta">
          ← Toate categoriile
        </Link>
        <h1 className="mt-2 font-serif text-4xl md:text-5xl">{category.name}</h1>
        <p className="mt-2 max-w-xl text-forest-soft">{category.description}</p>

        <div className="mt-8 grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
          {items.map((p) => (
            <ProductListCard key={p.id} product={p} />
          ))}
        </div>
      </main>
      <SiteFooter />
    </div>
  );
}
