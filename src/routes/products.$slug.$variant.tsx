import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { useState } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { ArrowRight, Download, Send, ShieldCheck, Package, Beaker } from "lucide-react";

import { getDFVariant, type DFCategory, type DFVariant } from "@/data/dehydrated-food-products";
import { DFMagnetic, DFNav, DFFooter, StickyInquiry } from "@/components/dehydrated-foods/DFChrome";

const ORIGIN = "https://nakshatra-gateway-hub.lovable.app";

export const Route = createFileRoute("/products/$slug/$variant")({
  loader: ({ params }) => {
    const found = getDFVariant(params.slug, params.variant);
    if (!found) throw notFound();
    return found;
  },
  head: ({ loaderData, params }) => {
    if (!loaderData) {
      return { meta: [{ title: "Variation not found | Nakshatra Natural" }, { name: "robots", content: "noindex" }] };
    }
    const { category, variant } = loaderData;
    const url = `${ORIGIN}/products/${params.slug}/${params.variant}`;
    const image = category.image;
    return {
      meta: [
        { title: variant.seoTitle },
        { name: "description", content: variant.seoDescription },
        { name: "keywords", content: variant.keywords.join(", ") },
        { property: "og:title", content: variant.seoTitle },
        { property: "og:description", content: variant.seoDescription },
        { property: "og:type", content: "product" },
        { property: "og:url", content: url },
        { property: "og:image", content: `${ORIGIN}${image}` },
        { name: "twitter:card", content: "summary_large_image" },
      ],
      links: [{ rel: "canonical", href: url }],
      scripts: [
        {
          type: "application/ld+json",
          children: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Product",
            name: `${category.name} — ${variant.name}`,
            description: variant.seoDescription,
            category: category.family,
            brand: { "@type": "Brand", name: "Nakshatra Natural" },
            image: `${ORIGIN}${image}`,
            url,
          }),
        },
        {
          type: "application/ld+json",
          children: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "BreadcrumbList",
            itemListElement: [
              { "@type": "ListItem", position: 1, name: "Home", item: ORIGIN },
              { "@type": "ListItem", position: 2, name: "Dehydrated Foods", item: `${ORIGIN}/dehydrated-foods` },
              { "@type": "ListItem", position: 3, name: "Products", item: `${ORIGIN}/dehydrated-foods/products` },
              { "@type": "ListItem", position: 4, name: category.name, item: `${ORIGIN}/products/${params.slug}` },
              { "@type": "ListItem", position: 5, name: variant.name, item: url },
            ],
          }),
        },
      ],
    };
  },
  notFoundComponent: () => (
    <div className="flex min-h-screen items-center justify-center bg-ivory text-charcoal">
      <div className="text-center">
        <h1 className="font-serif text-4xl italic">Variation unavailable</h1>
        <Link to="/dehydrated-foods/products" className="mt-6 inline-block rounded-full bg-forest px-6 py-3 text-xs tracking-[0.25em] text-ivory">BROWSE CATALOGUE</Link>
      </div>
    </div>
  ),
  component: VariantPage,
});

function VariantPage() {
  const { category, variant } = Route.useLoaderData();
  const related = category.variants.filter((x: DFVariant) => x.slug !== variant.slug);

  return (
    <div className="min-h-screen bg-ivory text-charcoal grain-overlay">
      <DFNav />
      <Hero c={category} v={variant} />
      <SpecsAndApps c={category} v={variant} />
      <Gallery c={category} v={variant} />
      <BenefitsPacking v={variant} />
      <Inquiry c={category} v={variant} />
      <RelatedVariants slug={category.slug} related={related} />
      <RelatedCategoriesBar />
      <DFFooter />
      <StickyInquiry productName={`${category.name} · ${variant.name}`} />
    </div>
  );
}

function Hero({ c, v }: { c: DFCategory; v: DFVariant }) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], [0, 120]);
  return (
    <section ref={ref} className="relative overflow-hidden pt-36 pb-24 sm:pt-44 sm:pb-32">
      <div className="mx-auto max-w-[1400px] px-6 sm:px-10">
        <nav aria-label="Breadcrumb" className="mb-10 font-serif text-[11px] tracking-[0.28em] text-charcoal/50">
          <Link to="/" className="hover:text-forest">HOME</Link>
          <span className="mx-3">/</span>
          <Link to="/dehydrated-foods/products" className="hover:text-forest">PRODUCTS</Link>
          <span className="mx-3">/</span>
          <Link to="/products/$slug" params={{ slug: c.slug }} className="hover:text-forest">{c.name.toUpperCase()}</Link>
          <span className="mx-3">/</span>
          <span className="text-charcoal">{v.name.toUpperCase()}</span>
        </nav>
        <div className="grid gap-14 md:grid-cols-2 md:items-center">
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.9 }}>
            <div className="font-serif text-[11px] tracking-[0.35em] text-olive">— {v.form.toUpperCase()} · {c.name.toUpperCase()}</div>
            <h1 className="mt-5 font-serif text-5xl leading-[0.98] tracking-tight sm:text-6xl md:text-7xl">
              {v.name}
            </h1>
            <p className="mt-6 max-w-xl text-base leading-relaxed text-charcoal/70 sm:text-lg">
              {v.appearance}. Particle size {v.particleSize}. Moisture {v.moisture}. Colour {v.colour.toLowerCase()}.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <DFMagnetic strength={0.25}>
                <a href="#inquiry" className="inline-flex items-center gap-3 rounded-full bg-forest px-7 py-4 text-xs tracking-[0.3em] text-ivory hover:bg-charcoal">
                  REQUEST QUOTE <ArrowRight className="h-4 w-4" />
                </a>
              </DFMagnetic>
              <button type="button" className="inline-flex items-center gap-2 rounded-full border border-charcoal/15 px-6 py-4 text-xs tracking-[0.3em] text-charcoal hover:border-forest hover:text-forest">
                <Download className="h-4 w-4" /> SPEC SHEET
              </button>
            </div>
          </motion.div>
          <motion.div style={{ y }} className="relative mx-auto aspect-square w-full max-w-[560px] overflow-hidden rounded-[2rem]">
            <img src={c.image} alt={v.name} width={1600} height={1200} className="h-full w-full object-cover" />
            <div aria-hidden className="absolute inset-0" style={{ background: `linear-gradient(180deg, transparent 55%, color-mix(in oklab, ${c.accent} 55%, transparent) 100%)` }} />
            <div className="absolute bottom-6 left-6 rounded-full bg-ivory/90 px-4 py-2 font-serif text-[10px] tracking-[0.25em] text-charcoal backdrop-blur">
              {v.form.toUpperCase()}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

function SpecsAndApps({ c, v }: { c: DFCategory; v: DFVariant }) {
  const specs = [
    { label: "Form", value: v.form },
    { label: "Particle size", value: v.particleSize },
    { label: "Moisture", value: v.moisture },
    { label: "Appearance", value: v.appearance },
    { label: "Colour", value: v.colour },
    { label: "Shelf life", value: v.shelfLife },
  ];
  return (
    <section className="border-t border-charcoal/10 py-24 sm:py-32">
      <div className="mx-auto grid max-w-[1400px] gap-14 px-6 sm:px-10 md:grid-cols-2">
        <div>
          <div className="font-serif text-[11px] tracking-[0.35em] text-olive">— TECHNICAL SPECS</div>
          <h2 className="mt-5 font-serif text-4xl leading-[1.05] tracking-tight sm:text-5xl">Precision-milled to spec.</h2>
          <div className="mt-8 overflow-hidden rounded-3xl border border-charcoal/10">
            <table className="w-full text-left">
              <tbody>
                {specs.map((s, i) => (
                  <tr key={s.label} className={i % 2 === 0 ? "bg-card" : "bg-muted/40"}>
                    <th className="w-1/2 px-6 py-4 font-serif text-[10px] tracking-[0.25em] text-charcoal/60">
                      {s.label.toUpperCase()}
                    </th>
                    <td className="px-6 py-4 text-sm text-charcoal">{s.value}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
        <div>
          <div className="font-serif text-[11px] tracking-[0.35em] text-olive">— APPLICATIONS</div>
          <h2 className="mt-5 font-serif text-4xl leading-[1.05] tracking-tight sm:text-5xl">Where {v.name.toLowerCase()} performs.</h2>
          <ul className="mt-8 grid gap-3 sm:grid-cols-2">
            {v.applications.map((a, i) => (
              <li key={a} className="flex items-start gap-3 rounded-2xl border border-charcoal/10 bg-card px-4 py-3 text-sm text-charcoal">
                <span className="mt-1 h-2 w-2 shrink-0 rounded-full" style={{ background: c.accent }} />
                {a}
                <span className="ml-auto font-serif text-[10px] tracking-[0.25em] text-charcoal/40">{String(i + 1).padStart(2, "0")}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

function Gallery({ c, v }: { c: DFCategory; v: DFVariant }) {
  return (
    <section className="bg-champagne/20 py-24 sm:py-32">
      <div className="mx-auto max-w-[1400px] px-6 sm:px-10">
        <div className="mb-12">
          <div className="font-serif text-[11px] tracking-[0.35em] text-olive">— GALLERY</div>
          <h2 className="mt-5 font-serif text-4xl leading-[1.05] tracking-tight sm:text-5xl">{v.name} in detail.</h2>
        </div>
        <div className="grid grid-cols-2 gap-4 md:grid-cols-3">
          {[0, 1, 2, 3, 4, 5].map((i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-10%" }}
              transition={{ duration: 0.7, delay: (i % 3) * 0.06 }}
              className={`overflow-hidden rounded-3xl ${i === 0 ? "md:row-span-2 md:aspect-auto md:min-h-[420px]" : "aspect-[4/3]"}`}
            >
              <img
                src={c.image}
                alt={`${v.name} view ${i + 1}`}
                loading="lazy"
                className="h-full w-full object-cover"
                style={{
                  filter: i === 1 ? "saturate(1.2)" : i === 2 ? "brightness(0.9)" : i === 4 ? "contrast(1.1)" : undefined,
                }}
              />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function BenefitsPacking({ v }: { v: DFVariant }) {
  return (
    <section className="border-t border-charcoal/10 py-24 sm:py-32">
      <div className="mx-auto grid max-w-[1400px] gap-14 px-6 sm:px-10 md:grid-cols-2">
        <div>
          <div className="font-serif text-[11px] tracking-[0.35em] text-olive">— BENEFITS</div>
          <h2 className="mt-5 font-serif text-4xl leading-[1.05] sm:text-5xl">Why formulators pick this cut.</h2>
          <ul className="mt-8 space-y-3">
            {v.benefits.map((b, i) => (
              <li key={b} className="flex items-start gap-3 rounded-2xl border border-charcoal/10 bg-card p-4">
                <span className="font-serif text-forest">{String(i + 1).padStart(2, "0")}</span>
                <span className="text-sm text-charcoal">{b}</span>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <div className="font-serif text-[11px] tracking-[0.35em] text-olive">— PACKAGING</div>
          <h2 className="mt-5 font-serif text-4xl leading-[1.05] sm:text-5xl">Sized for every scale.</h2>
          <div className="mt-8 grid gap-3">
            {v.packaging.map((p) => (
              <div key={p} className="flex items-center gap-3 rounded-2xl border border-charcoal/10 bg-card p-5">
                <Package className="h-5 w-5 text-forest" />
                <span className="text-sm text-charcoal">{p}</span>
              </div>
            ))}
            <div className="flex items-center gap-3 rounded-2xl border border-charcoal/10 bg-muted/40 p-5">
              <ShieldCheck className="h-5 w-5 text-forest" />
              <span className="text-sm text-charcoal">Storage: cool, dry conditions below 25°C. Shelf life {v.shelfLife.toLowerCase()}</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Inquiry({ c, v }: { c: DFCategory; v: DFVariant }) {
  const [sent, setSent] = useState(false);
  const productLabel = `${c.name} — ${v.name}`;
  return (
    <section id="inquiry" className="bg-charcoal py-24 text-ivory sm:py-32">
      <div className="mx-auto grid max-w-[1400px] gap-14 px-6 sm:px-10 md:grid-cols-[1fr_1.4fr]">
        <div>
          <div className="font-serif text-[11px] tracking-[0.35em] text-olive">— REQUEST QUOTE</div>
          <h2 className="mt-5 font-serif text-4xl leading-[1.05] sm:text-5xl">Enquire — <span className="italic text-olive">{v.name.toLowerCase()}</span>.</h2>
          <p className="mt-6 max-w-md text-ivory/70">Auto-filled with your selected variation. Our team confirms pricing and dispatch within one business day.</p>
          <ul className="mt-8 space-y-3 text-sm text-ivory/70">
            <li className="flex items-center gap-3"><Beaker className="h-4 w-4 text-olive" /> Sample dispatched free of charge</li>
            <li className="flex items-center gap-3"><ShieldCheck className="h-4 w-4 text-olive" /> Full COA & export documents</li>
          </ul>
        </div>
        {sent ? (
          <div className="flex flex-col items-start justify-center rounded-3xl border border-ivory/10 bg-ivory/[0.04] p-10">
            <div className="font-serif text-[11px] tracking-[0.3em] text-olive">— REQUEST RECEIVED</div>
            <h3 className="mt-4 font-serif text-3xl italic">We'll be in touch shortly.</h3>
          </div>
        ) : (
          <form onSubmit={(e) => { e.preventDefault(); setSent(true); }} className="grid gap-4 rounded-3xl border border-ivory/10 bg-ivory/[0.04] p-8 sm:grid-cols-2">
            <input required placeholder="Full name" className="rounded-lg border border-ivory/15 bg-transparent px-4 py-3 text-sm text-ivory placeholder:text-ivory/40" />
            <input required type="email" placeholder="Email" className="rounded-lg border border-ivory/15 bg-transparent px-4 py-3 text-sm text-ivory placeholder:text-ivory/40" />
            <input placeholder="Company" className="rounded-lg border border-ivory/15 bg-transparent px-4 py-3 text-sm text-ivory placeholder:text-ivory/40" />
            <input placeholder="Country" className="rounded-lg border border-ivory/15 bg-transparent px-4 py-3 text-sm text-ivory placeholder:text-ivory/40" />
            <input readOnly value={productLabel} className="rounded-lg border border-olive/40 bg-olive/10 px-4 py-3 text-sm text-ivory sm:col-span-2" />
            <textarea rows={4} placeholder="Target volume, delivery port, timeline…" className="resize-none rounded-lg border border-ivory/15 bg-transparent px-4 py-3 text-sm text-ivory placeholder:text-ivory/40 sm:col-span-2" />
            <div className="sm:col-span-2">
              <button type="submit" className="inline-flex items-center gap-3 rounded-full bg-olive px-7 py-4 text-xs tracking-[0.3em] text-charcoal hover:bg-champagne">
                SEND REQUEST <Send className="h-4 w-4" />
              </button>
            </div>
          </form>
        )}
      </div>
    </section>
  );
}

function RelatedVariants({ slug, related }: { slug: string; related: DFVariant[] }) {
  if (related.length === 0) return null;
  return (
    <section className="bg-ivory py-24 sm:py-32">
      <div className="mx-auto max-w-[1400px] px-6 sm:px-10">
        <div className="mb-12">
          <div className="font-serif text-[11px] tracking-[0.35em] text-olive">— RELATED VARIATIONS</div>
          <h2 className="mt-5 font-serif text-4xl leading-[1.05] sm:text-5xl">Other cuts in this category.</h2>
        </div>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {related.map((r) => (
            <Link
              key={r.slug}
              to="/products/$slug/$variant"
              params={{ slug, variant: r.slug }}
              className="group flex flex-col rounded-3xl border border-charcoal/10 bg-card p-6 transition-all hover:-translate-y-1 hover:border-forest"
            >
              <span className="font-serif text-[10px] tracking-[0.3em] text-charcoal/50">{r.form.toUpperCase()}</span>
              <h3 className="mt-3 font-serif text-2xl text-charcoal">{r.name}</h3>
              <p className="mt-2 text-sm text-charcoal/60">Particle size {r.particleSize} · Moisture {r.moisture}</p>
              <div className="mt-6 inline-flex items-center gap-2 font-serif text-[10px] tracking-[0.3em] text-forest">
                EXPLORE <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

function RelatedCategoriesBar() {
  return (
    <section className="border-t border-charcoal/10 bg-forest py-16 text-ivory">
      <div className="mx-auto flex max-w-[1400px] flex-wrap items-center justify-between gap-6 px-6 sm:px-10">
        <div>
          <div className="font-serif text-[11px] tracking-[0.3em] text-olive">— BROWSE MORE</div>
          <h3 className="mt-2 font-serif text-2xl italic">Explore every dehydrated category.</h3>
        </div>
        <Link
          to="/dehydrated-foods/products"
          className="inline-flex items-center gap-3 rounded-full bg-ivory px-6 py-3 text-xs tracking-[0.25em] text-forest hover:bg-champagne"
        >
          VIEW CATALOGUE <ArrowRight className="h-4 w-4" />
        </Link>
      </div>
    </section>
  );
}
