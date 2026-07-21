import { createFileRoute, Link } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight, LayoutGrid, Rows3, Search, SlidersHorizontal, X } from "lucide-react";

import {
  dehydratedFoodCategories,
  dfFamilies,
  dfAllForms,
  dfAllApplications,
  type DFCategory,
} from "@/data/dehydrated-food-products";
import { DFNav, DFFooter, DFMagnetic } from "@/components/dehydrated-foods/DFChrome";

const ORIGIN = "https://nakshatra-gateway-hub.lovable.app";

export const Route = createFileRoute("/dehydrated-foods/products")({
  head: () => ({
    meta: [
      { title: "Dehydrated Vegetables Catalogue — Onion, Garlic, Ginger, Carrot & More | Nakshatra Natural" },
      {
        name: "description",
        content:
          "Browse the complete Nakshatra Natural dehydrated foods catalogue — white, red and pink onion, garlic, ginger, carrot, beetroot, cabbage, green chilli, tomato, spinach and curry leaves. 100% vegetarian, bulk export supply.",
      },
      { property: "og:title", content: "Dehydrated Vegetables Catalogue | Nakshatra Natural" },
      { property: "og:description", content: "Independent product families across alliums, roots, greens, chillies and herbs — engineered for global food brands." },
      { property: "og:type", content: "website" },
      { property: "og:url", content: `${ORIGIN}/dehydrated-foods/products` },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "keywords", content: "dehydrated vegetables, dehydrated onion, dehydrated garlic, dehydrated ginger, dehydrated carrot, dehydrated beetroot, dehydrated cabbage, dehydrated green chilli, dehydrated tomato, dehydrated spinach, dehydrated curry leaves, manufacturer, exporter" },
    ],
    links: [{ rel: "canonical", href: `${ORIGIN}/dehydrated-foods/products` }],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          itemListElement: [
            { "@type": "ListItem", position: 1, name: "Home", item: ORIGIN },
            { "@type": "ListItem", position: 2, name: "Dehydrated Foods", item: `${ORIGIN}/dehydrated-foods` },
            { "@type": "ListItem", position: 3, name: "Products", item: `${ORIGIN}/dehydrated-foods/products` },
          ],
        }),
      },
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "ItemList",
          name: "Nakshatra Natural Dehydrated Foods Catalogue",
          itemListElement: dehydratedFoodCategories.map((c, i) => ({
            "@type": "ListItem",
            position: i + 1,
            url: `${ORIGIN}/products/${c.slug}`,
            name: c.name,
          })),
        }),
      },
    ],
  }),
  component: DFCataloguePage,
});

type SortKey = "featured" | "az" | "za" | "family";

function DFCataloguePage() {
  const [query, setQuery] = useState("");
  const [family, setFamily] = useState<string>("All");
  const [form, setForm] = useState<string>("All");
  const [application, setApplication] = useState<string>("All");
  const [view, setView] = useState<"grid" | "list">("grid");
  const [sort, setSort] = useState<SortKey>("featured");
  const [filtersOpen, setFiltersOpen] = useState(false);

  const filtered = useMemo(() => {
    let list = dehydratedFoodCategories.slice();
    if (family !== "All") list = list.filter((c) => c.family === family);
    if (form !== "All") list = list.filter((c) => c.cuts.includes(form as never));
    if (application !== "All") list = list.filter((c) => c.applications.includes(application));
    if (query.trim()) {
      const q = query.toLowerCase();
      list = list.filter(
        (c) =>
          c.name.toLowerCase().includes(q) ||
          c.short.toLowerCase().includes(q) ||
          c.family.toLowerCase().includes(q) ||
          c.applications.some((a) => a.toLowerCase().includes(q)),
      );
    }
    if (sort === "az") list.sort((a, b) => a.name.localeCompare(b.name));
    else if (sort === "za") list.sort((a, b) => b.name.localeCompare(a.name));
    else if (sort === "family") list.sort((a, b) => a.family.localeCompare(b.family));
    return list;
  }, [query, family, form, application, sort]);

  const activeCount = (family !== "All" ? 1 : 0) + (form !== "All" ? 1 : 0) + (application !== "All" ? 1 : 0);

  const clear = () => {
    setFamily("All");
    setForm("All");
    setApplication("All");
    setQuery("");
  };

  return (
    <div className="min-h-screen bg-ivory text-charcoal grain-overlay">
      <DFNav />

      {/* Hero */}
      <section className="relative overflow-hidden pt-40 pb-20 sm:pt-48 sm:pb-28">
        <div
          aria-hidden
          className="absolute inset-x-0 top-0 h-[680px]"
          style={{
            background:
              "radial-gradient(60% 55% at 50% 0%, color-mix(in oklab, var(--color-champagne) 45%, transparent) 0%, transparent 70%)",
          }}
        />
        <div className="relative mx-auto max-w-[1400px] px-6 sm:px-10">
          <nav aria-label="Breadcrumb" className="mb-8 font-serif text-[11px] tracking-[0.28em] text-charcoal/50">
            <Link to="/" className="hover:text-forest">HOME</Link>
            <span className="mx-3">/</span>
            <Link to="/dehydrated-foods" className="hover:text-forest">DEHYDRATED FOODS</Link>
            <span className="mx-3">/</span>
            <span className="text-charcoal">PRODUCTS</span>
          </nav>

          <div className="grid gap-12 md:grid-cols-[1.4fr_1fr] md:items-end">
            <div>
              <div className="font-serif text-[11px] tracking-[0.35em] text-olive">— THE CATALOGUE</div>
              <h1 className="mt-6 font-serif text-5xl leading-[0.95] tracking-tight text-charcoal sm:text-6xl md:text-7xl">
                <span className="italic">Every ingredient</span> — an <span className="text-forest">independent</span> product family.
              </h1>
              <p className="mt-8 max-w-2xl text-base leading-relaxed text-charcoal/70 sm:text-lg">
                {dehydratedFoodCategories.length} distinct dehydrated categories across alliums, roots, leafy greens, chillies, herbs and vegetables. Every family is a full landing page with its own variations, specs and inquiry flow.
              </p>
            </div>
            <div className="flex flex-wrap items-end gap-8 md:justify-end">
              <Stat label="Categories" value={String(dehydratedFoodCategories.length)} />
              <Stat label="Variations" value={String(dehydratedFoodCategories.reduce((n, c) => n + c.variants.length, 0))} />
              <Stat label="Countries" value="40+" />
            </div>
          </div>
        </div>
      </section>

      {/* Toolbar */}
      <section className="sticky top-[68px] z-40 border-y border-charcoal/10 bg-ivory/85 backdrop-blur-xl">
        <div className="mx-auto flex max-w-[1400px] flex-wrap items-center gap-3 px-6 py-4 sm:px-10">
          <label className="relative flex-1 min-w-[220px]">
            <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-charcoal/40" />
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search onion, garlic, chilli, tomato…"
              className="w-full rounded-full border border-charcoal/10 bg-ivory pl-11 pr-4 py-2.5 text-sm text-charcoal placeholder:text-charcoal/40 focus:border-olive focus:outline-none"
            />
          </label>
          <button
            onClick={() => setFiltersOpen((v) => !v)}
            className="inline-flex items-center gap-2 rounded-full border border-charcoal/15 px-4 py-2.5 text-xs tracking-[0.2em] text-charcoal hover:border-forest hover:text-forest"
          >
            <SlidersHorizontal className="h-4 w-4" />
            FILTERS
            {activeCount > 0 && (
              <span className="ml-1 inline-flex h-5 min-w-5 items-center justify-center rounded-full bg-forest px-1.5 text-[10px] text-ivory">
                {activeCount}
              </span>
            )}
          </button>
          <select
            value={sort}
            onChange={(e) => setSort(e.target.value as SortKey)}
            className="rounded-full border border-charcoal/15 bg-ivory px-4 py-2.5 text-xs tracking-[0.15em] text-charcoal hover:border-forest focus:outline-none"
          >
            <option value="featured">SORT: FEATURED</option>
            <option value="az">NAME: A → Z</option>
            <option value="za">NAME: Z → A</option>
            <option value="family">FAMILY</option>
          </select>
          <div className="ml-auto inline-flex overflow-hidden rounded-full border border-charcoal/15">
            <button
              onClick={() => setView("grid")}
              aria-label="Grid view"
              className={`px-3 py-2.5 transition-colors ${view === "grid" ? "bg-forest text-ivory" : "text-charcoal hover:text-forest"}`}
            >
              <LayoutGrid className="h-4 w-4" />
            </button>
            <button
              onClick={() => setView("list")}
              aria-label="List view"
              className={`px-3 py-2.5 transition-colors ${view === "list" ? "bg-forest text-ivory" : "text-charcoal hover:text-forest"}`}
            >
              <Rows3 className="h-4 w-4" />
            </button>
          </div>
        </div>

        <AnimatePresence>
          {filtersOpen && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
              className="overflow-hidden border-t border-charcoal/10"
            >
              <div className="mx-auto grid max-w-[1400px] gap-6 px-6 py-6 sm:px-10 md:grid-cols-3">
                <FilterGroup title="Family" value={family} options={["All", ...dfFamilies]} onChange={setFamily} />
                <FilterGroup title="Form" value={form} options={["All", ...dfAllForms]} onChange={setForm} />
                <FilterGroup title="Application" value={application} options={["All", ...dfAllApplications]} onChange={setApplication} />
              </div>
              {activeCount > 0 && (
                <div className="mx-auto flex max-w-[1400px] items-center gap-2 px-6 pb-5 sm:px-10">
                  <button onClick={clear} className="inline-flex items-center gap-1.5 text-xs tracking-[0.2em] text-charcoal/60 hover:text-forest">
                    <X className="h-3.5 w-3.5" /> CLEAR ALL
                  </button>
                </div>
              )}
            </motion.div>
          )}
        </AnimatePresence>
      </section>

      {/* Results */}
      <section className="mx-auto max-w-[1400px] px-6 py-16 sm:px-10 sm:py-20">
        <div className="mb-8 flex items-baseline justify-between">
          <p className="text-sm text-charcoal/60">
            Showing <span className="font-medium text-charcoal">{filtered.length}</span> of {dehydratedFoodCategories.length} categories
          </p>
        </div>

        {filtered.length === 0 ? (
          <div className="rounded-3xl border border-dashed border-charcoal/15 p-16 text-center">
            <p className="font-serif text-2xl italic text-charcoal">No categories match your search.</p>
            <button onClick={clear} className="mt-6 rounded-full bg-forest px-6 py-2.5 text-xs tracking-[0.25em] text-ivory hover:bg-charcoal">
              RESET
            </button>
          </div>
        ) : view === "grid" ? (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {filtered.map((c, i) => (
              <CategoryCard key={c.slug} c={c} index={i} />
            ))}
          </div>
        ) : (
          <div className="divide-y divide-charcoal/10 rounded-3xl border border-charcoal/10 bg-card">
            {filtered.map((c) => (
              <CategoryRow key={c.slug} c={c} />
            ))}
          </div>
        )}
      </section>

      {/* CTA */}
      <section className="mx-auto max-w-[1400px] px-6 pb-24 sm:px-10">
        <div className="relative overflow-hidden rounded-[2rem] bg-forest px-8 py-16 text-ivory sm:px-16 sm:py-20">
          <div
            aria-hidden
            className="absolute inset-0 opacity-40"
            style={{
              background:
                "radial-gradient(60% 100% at 100% 0%, color-mix(in oklab, var(--color-olive) 60%, transparent) 0%, transparent 60%)",
            }}
          />
          <div className="relative grid gap-8 md:grid-cols-[1.4fr_1fr] md:items-end">
            <div>
              <div className="font-serif text-[11px] tracking-[0.35em] text-olive">— DON'T SEE WHAT YOU NEED?</div>
              <h2 className="mt-4 font-serif text-4xl italic leading-[1.05] sm:text-5xl">
                Custom cuts, blends and packaging on request.
              </h2>
              <p className="mt-6 max-w-xl text-ivory/70">
                Share your grade, volume and destination market. We'll respond within one business day.
              </p>
            </div>
            <DFMagnetic strength={0.3} className="md:justify-self-end">
              <a
                href="/dehydrated-foods#contact"
                className="inline-flex items-center gap-3 rounded-full bg-ivory px-7 py-4 text-xs tracking-[0.3em] text-forest hover:bg-champagne"
              >
                CONTACT SALES <ArrowRight className="h-4 w-4" />
              </a>
            </DFMagnetic>
          </div>
        </div>
      </section>

      <DFFooter />
    </div>
  );
}

function Stat({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <div className="font-serif text-4xl text-forest sm:text-5xl">{value}</div>
      <div className="mt-1 font-serif text-[10px] tracking-[0.3em] text-charcoal/50">{label.toUpperCase()}</div>
    </div>
  );
}

function FilterGroup({ title, value, options, onChange }: { title: string; value: string; options: string[]; onChange: (v: string) => void }) {
  return (
    <div>
      <div className="mb-3 font-serif text-[10px] tracking-[0.3em] text-charcoal/50">{title.toUpperCase()}</div>
      <div className="flex flex-wrap gap-2">
        {options.map((opt) => {
          const active = value === opt;
          return (
            <button
              key={opt}
              onClick={() => onChange(opt)}
              className={`rounded-full px-3.5 py-1.5 text-xs transition-all ${
                active ? "bg-forest text-ivory" : "border border-charcoal/15 text-charcoal/70 hover:border-forest hover:text-forest"
              }`}
            >
              {opt}
            </button>
          );
        })}
      </div>
    </div>
  );
}

function CategoryCard({ c, index }: { c: DFCategory; index: number }) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-10%" }}
      transition={{ duration: 0.7, delay: (index % 6) * 0.05, ease: [0.22, 1, 0.36, 1] }}
    >
      <Link
        to="/products/$slug"
        params={{ slug: c.slug }}
        className="group flex h-full flex-col overflow-hidden rounded-3xl border border-charcoal/10 bg-card transition-all duration-500 hover:-translate-y-1 hover:shadow-[0_30px_80px_-40px_rgba(16,18,20,0.35)]"
      >
        <div className="relative aspect-[4/3] w-full overflow-hidden">
          <img
            src={c.image}
            alt={c.name}
            loading="lazy"
            className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
          />
          <div className="absolute left-5 top-5 rounded-full bg-ivory/85 px-3 py-1 font-serif text-[10px] tracking-[0.25em] text-charcoal backdrop-blur">
            {c.family.toUpperCase()}
          </div>
          <div className="absolute bottom-5 right-5 rounded-full bg-charcoal/70 px-3 py-1 font-serif text-[10px] tracking-[0.2em] text-ivory backdrop-blur">
            {c.variants.length} VARIATIONS
          </div>
        </div>
        <div className="flex flex-1 flex-col p-6">
          <h3 className="font-serif text-2xl leading-tight text-charcoal">{c.name}</h3>
          <p className="mt-3 line-clamp-3 text-sm leading-relaxed text-charcoal/60">{c.short}</p>
          <div className="mt-5 flex flex-wrap gap-1.5">
            {c.cuts.slice(0, 4).map((f) => (
              <span key={f} className="rounded-full border border-charcoal/10 px-2.5 py-1 text-[10px] tracking-[0.2em] text-charcoal/60">
                {f.toUpperCase()}
              </span>
            ))}
          </div>
          <div className="mt-6 inline-flex items-center gap-2 font-serif text-[10px] tracking-[0.3em] text-forest">
            EXPLORE CATEGORY <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
          </div>
        </div>
      </Link>
    </motion.article>
  );
}

function CategoryRow({ c }: { c: DFCategory }) {
  return (
    <Link
      to="/products/$slug"
      params={{ slug: c.slug }}
      className="group flex items-center gap-6 p-6 transition-colors hover:bg-champagne/20 sm:p-8"
    >
      <div
        aria-hidden
        className="h-16 w-16 shrink-0 overflow-hidden rounded-2xl ring-1 ring-charcoal/10"
      >
        <img src={c.image} alt="" className="h-full w-full object-cover" />
      </div>
      <div className="flex-1">
        <div className="flex items-center gap-3">
          <span className="font-serif text-[10px] tracking-[0.3em] text-charcoal/50">{c.family.toUpperCase()}</span>
          <span className="text-charcoal/20">·</span>
          <span className="text-xs text-charcoal/50">{c.variants.length} variations</span>
        </div>
        <h3 className="mt-1 font-serif text-xl text-charcoal">{c.name}</h3>
        <p className="mt-1 line-clamp-1 text-sm text-charcoal/60">{c.short}</p>
      </div>
      <ArrowRight className="h-4 w-4 text-forest transition-transform group-hover:translate-x-1" />
    </Link>
  );
}
