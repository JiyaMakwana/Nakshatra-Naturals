import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { useState } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import {
  ArrowRight,
  Download,
  Sparkles,
  ShieldCheck,
  Beaker,
  Package,
  Factory,
  Leaf,
  Snowflake,
  Sun,
  Droplets,
  ChevronDown,
  Send,
} from "lucide-react";
import { useRef } from "react";

import {
  getProductBySlug,
  getRelatedProducts,
  foodColorProducts,
  type FoodColorProduct,
} from "@/data/food-color-products";
import {
  getDFCategoryBySlug,
  isDFCategorySlug,
} from "@/data/dehydrated-food-products";
import { Magnetic, ProductNav, ProductFooter, Swatch } from "@/components/food-colors/ProductChrome";
import { DFCategoryPage, dfCategoryHead } from "@/components/dehydrated-foods/DFCategoryPage";

const ORIGIN = "https://nakshatra-gateway-hub.lovable.app";

export const Route = createFileRoute("/products/$slug")({
  loader: ({ params }) => {
    if (isDFCategorySlug(params.slug)) {
      const category = getDFCategoryBySlug(params.slug)!;
      return { kind: "df" as const, category };
    }
    const product = getProductBySlug(params.slug);
    if (!product) throw notFound();
    return { kind: "fc" as const, product };
  },
  head: ({ loaderData, params }) => {
    if (!loaderData) {
      return {
        meta: [{ title: "Product not found | Nakshatra Natural" }, { name: "robots", content: "noindex" }],
      };
    }
    if (loaderData.kind === "df") {
      return dfCategoryHead(loaderData.category, params.slug);
    }
    const p = loaderData.product;
    const url = `${ORIGIN}/products/${params.slug}`;
    return {
      meta: [
        { title: p.seoTitle },
        { name: "description", content: p.seoDescription },
        { name: "keywords", content: p.keywords.join(", ") },
        { property: "og:title", content: p.seoTitle },
        { property: "og:description", content: p.seoDescription },
        { property: "og:type", content: "product" },
        { property: "og:url", content: url },
        { name: "twitter:card", content: "summary_large_image" },
        { name: "twitter:title", content: p.seoTitle },
        { name: "twitter:description", content: p.seoDescription },
      ],
      links: [{ rel: "canonical", href: url }],
      scripts: [
        {
          type: "application/ld+json",
          children: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Product",
            name: p.name,
            sku: p.code,
            description: p.seoDescription,
            category: p.category,
            brand: { "@type": "Brand", name: "Nakshatra Natural" },
            manufacturer: { "@type": "Organization", name: "Nakshatra Natural" },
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
              { "@type": "ListItem", position: 2, name: "Food Colours", item: `${ORIGIN}/food-colors` },
              { "@type": "ListItem", position: 3, name: "Products", item: `${ORIGIN}/products` },
              { "@type": "ListItem", position: 4, name: p.name, item: url },
            ],
          }),
        },
        {
          type: "application/ld+json",
          children: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "FAQPage",
            mainEntity: p.faqs.map((f) => ({
              "@type": "Question",
              name: f.q,
              acceptedAnswer: { "@type": "Answer", text: f.a },
            })),
          }),
        },
      ],
    };
  },
  notFoundComponent: ProductNotFound,
  component: ProductRouteComponent,
});

function ProductRouteComponent() {
  const data = Route.useLoaderData();
  if (data.kind === "df") return <DFCategoryPage category={data.category} />;
  return <ProductDetailPage />;
}

function ProductNotFound() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-ivory px-6 text-charcoal">
      <div className="max-w-md text-center">
        <div className="font-serif text-[10px] tracking-[0.3em] text-olive">— PRODUCT UNAVAILABLE</div>
        <h1 className="mt-4 font-serif text-5xl italic">Not in the catalogue.</h1>
        <p className="mt-4 text-charcoal/60">
          The product you're looking for isn't available. Browse our full range or request a bespoke shade from our colourists.
        </p>
        <div className="mt-8 flex justify-center gap-3">
          <Link to="/products" className="rounded-full bg-forest px-6 py-3 text-xs tracking-[0.25em] text-ivory">
            VIEW CATALOGUE
          </Link>
          <Link
            to="/food-colors"
            hash="contact"
            className="rounded-full border border-charcoal/15 px-6 py-3 text-xs tracking-[0.25em] text-charcoal"
          >
            CONTACT US
          </Link>
        </div>
      </div>
    </div>
  );
}

function ProductDetailPage() {
  const data = Route.useLoaderData();
  if (data.kind !== "fc") return null;
  const { product } = data;
  const related = getRelatedProducts(product.slug, 3);

  return (
    <div className="min-h-screen bg-ivory text-charcoal grain-overlay">
      <ProductNav />

      <ProductHero product={product} />
      <ProductOverviewSection product={product} />
      <KeyFeaturesSection product={product} />
      <SpecificationsSection product={product} />
      <ApplicationsSection product={product} />
      <GallerySection product={product} />
      <BenefitsSection product={product} />
      <PackagingSection product={product} />
      <CertificationsSection product={product} />
      <FAQSection product={product} />
      <InquirySection product={product} />
      <RelatedSection products={related} />

      <ProductFooter />
    </div>
  );
}

// ---------------- Sections ----------------

function ProductHero({ product }: { product: FoodColorProduct }) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const orbY = useTransform(scrollYProgress, [0, 1], [0, 120]);
  const orbScale = useTransform(scrollYProgress, [0, 1], [1, 1.15]);

  return (
    <section ref={ref} className="relative overflow-hidden pt-36 pb-24 sm:pt-44 sm:pb-32">
      <div className="mx-auto max-w-[1400px] px-6 sm:px-10">
        <nav aria-label="Breadcrumb" className="mb-10 font-serif text-[11px] tracking-[0.28em] text-charcoal/50">
          <Link to="/" className="hover:text-forest">HOME</Link>
          <span className="mx-3">/</span>
          <Link to="/food-colors" className="hover:text-forest">FOOD COLOURS</Link>
          <span className="mx-3">/</span>
          <Link to="/products" className="hover:text-forest">PRODUCTS</Link>
          <span className="mx-3">/</span>
          <span className="text-charcoal">{product.name.toUpperCase()}</span>
        </nav>

        <div className="grid gap-14 md:grid-cols-2 md:items-center">
          {/* Left: text */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="font-serif text-[11px] tracking-[0.35em] text-olive">
              — {product.category.toUpperCase()}
            </div>
            <h1 className="mt-5 font-serif text-5xl leading-[0.98] tracking-tight sm:text-6xl md:text-7xl">
              {product.name.split(" ").map((w, i, arr) => (
                <span key={i} className={i === arr.length - 1 ? "italic text-forest" : undefined}>
                  {w}
                  {i < arr.length - 1 ? " " : ""}
                </span>
              ))}
            </h1>
            {product.code && (
              <div className="mt-4 font-mono text-xs tracking-[0.2em] text-charcoal/50">
                CODE · {product.code}
              </div>
            )}
            <p className="mt-8 max-w-xl text-base leading-relaxed text-charcoal/70 sm:text-lg">
              {product.shortDescription}
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <Magnetic strength={0.25}>
                <a
                  href="#inquiry"
                  className="inline-flex items-center gap-3 rounded-full bg-forest px-7 py-4 text-xs tracking-[0.3em] text-ivory transition-colors hover:bg-charcoal"
                >
                  REQUEST A QUOTE <ArrowRight className="h-4 w-4" />
                </a>
              </Magnetic>
              <button
                type="button"
                className="inline-flex items-center gap-2 rounded-full border border-charcoal/15 px-6 py-4 text-xs tracking-[0.3em] text-charcoal hover:border-forest hover:text-forest"
              >
                <Download className="h-4 w-4" /> TECHNICAL SHEET
              </button>
            </div>

            <dl className="mt-10 grid grid-cols-3 gap-6 border-t border-charcoal/10 pt-8">
              <MetaItem label="Shade" value={product.colorShade} />
              <MetaItem label="Forms" value={product.forms.join(" · ")} />
              <MetaItem label="Certifications" value={`${product.certifications.length}+`} />
            </dl>
          </motion.div>

          {/* Right: colour orb */}
          <motion.div
            style={{ y: orbY, scale: orbScale }}
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
            className="relative mx-auto aspect-square w-full max-w-[560px]"
          >
            <div
              className="absolute inset-0 rounded-full"
              style={{
                background: `radial-gradient(circle at 32% 28%, ${product.swatchAccent ?? product.swatch}, ${product.swatch} 55%, color-mix(in oklab, ${product.swatch} 55%, black) 100%)`,
                boxShadow: `0 60px 140px -30px color-mix(in oklab, ${product.swatch} 55%, transparent)`,
              }}
            />
            <div
              aria-hidden
              className="absolute inset-0 rounded-full mix-blend-overlay opacity-60"
              style={{
                background:
                  "radial-gradient(60% 40% at 40% 30%, rgba(255,255,255,0.6) 0%, transparent 70%)",
              }}
            />
            <div
              aria-hidden
              className="absolute -inset-16 rounded-full opacity-40"
              style={{
                background: `radial-gradient(circle, color-mix(in oklab, ${product.swatch} 25%, transparent) 0%, transparent 70%)`,
              }}
            />
            <div className="absolute bottom-6 left-6 rounded-full bg-ivory/85 px-4 py-2 font-serif text-[10px] tracking-[0.25em] text-charcoal backdrop-blur">
              {product.colorShade.toUpperCase()}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

function MetaItem({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <dt className="font-serif text-[10px] tracking-[0.3em] text-charcoal/40">{label.toUpperCase()}</dt>
      <dd className="mt-2 text-sm text-charcoal">{value}</dd>
    </div>
  );
}

function SectionHeader({ eyebrow, title, note }: { eyebrow: string; title: string; note?: string }) {
  return (
    <div className="mb-12 max-w-3xl">
      <div className="font-serif text-[11px] tracking-[0.35em] text-olive">— {eyebrow.toUpperCase()}</div>
      <h2 className="mt-5 font-serif text-4xl leading-[1.05] tracking-tight sm:text-5xl">{title}</h2>
      {note && <p className="mt-5 text-base leading-relaxed text-charcoal/60">{note}</p>}
    </div>
  );
}

function ProductOverviewSection({ product }: { product: FoodColorProduct }) {
  return (
    <section className="border-t border-charcoal/10 py-24 sm:py-32">
      <div className="mx-auto grid max-w-[1400px] gap-14 px-6 sm:px-10 md:grid-cols-[1fr_1.4fr]">
        <SectionHeader eyebrow="Product Overview" title="Engineered for consistency, safety and cinematic shade." />
        <div className="space-y-6 text-base leading-relaxed text-charcoal/75 sm:text-lg">
          {product.overview.map((p, i) => (
            <motion.p
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-10%" }}
              transition={{ duration: 0.7, delay: i * 0.1 }}
            >
              {p}
            </motion.p>
          ))}
        </div>
      </div>
    </section>
  );
}

const featureIcons = [Sparkles, ShieldCheck, Beaker, Leaf, Sun, Snowflake, Droplets, Factory];

function KeyFeaturesSection({ product }: { product: FoodColorProduct }) {
  return (
    <section className="bg-charcoal py-24 text-ivory sm:py-32">
      <div className="mx-auto max-w-[1400px] px-6 sm:px-10">
        <div className="mb-12 max-w-3xl">
          <div className="font-serif text-[11px] tracking-[0.35em] text-olive">— KEY FEATURES</div>
          <h2 className="mt-5 font-serif text-4xl leading-[1.05] tracking-tight text-ivory sm:text-5xl">
            The technical backbone.
          </h2>
        </div>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {product.keyFeatures.map((f, i) => {
            const Icon = featureIcons[i % featureIcons.length];
            return (
              <motion.div
                key={f.title}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-10%" }}
                transition={{ duration: 0.7, delay: i * 0.08 }}
                className="group relative overflow-hidden rounded-3xl border border-ivory/10 bg-ivory/[0.04] p-8 transition-colors hover:border-olive/50"
              >
                <div className="mb-6 inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-olive/15 text-olive">
                  <Icon className="h-5 w-5" />
                </div>
                <h3 className="font-serif text-xl text-ivory">{f.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-ivory/60">{f.description}</p>
                <div
                  aria-hidden
                  className="absolute -bottom-16 -right-16 h-40 w-40 rounded-full opacity-0 blur-3xl transition-opacity duration-500 group-hover:opacity-40"
                  style={{ background: product.swatchAccent ?? product.swatch }}
                />
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

function SpecificationsSection({ product }: { product: FoodColorProduct }) {
  return (
    <section id="specifications" className="border-t border-charcoal/10 py-24 sm:py-32">
      <div className="mx-auto max-w-[1400px] px-6 sm:px-10">
        <SectionHeader
          eyebrow="Technical Specifications"
          title="Verified in-house. Documented per batch."
          note="Every dispatch ships with a certificate of analysis, MSDS and stability data supporting the values below."
        />
        <div className="overflow-hidden rounded-3xl border border-charcoal/10">
          <table className="w-full text-left">
            <tbody>
              {product.specifications.map((s, i) => (
                <tr
                  key={s.label}
                  className={`transition-colors ${i % 2 === 0 ? "bg-card" : "bg-muted/40"} hover:bg-champagne/20`}
                >
                  <th className="w-1/3 px-6 py-5 align-top font-serif text-[11px] tracking-[0.25em] text-charcoal/60 sm:px-8">
                    {s.label.toUpperCase()}
                  </th>
                  <td className="px-6 py-5 text-sm text-charcoal sm:px-8 sm:text-base">{s.value}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}

const applicationEmojis: Record<string, string> = {
  Bakery: "🥖",
  Dairy: "🥛",
  Confectionery: "🍬",
  Beverages: "🥤",
  "Ice Cream": "🍨",
  Sauces: "🥫",
  Snacks: "🍿",
  Pharmaceuticals: "💊",
  Nutraceuticals: "🌿",
  "Pet Food": "🐾",
};

function ApplicationsSection({ product }: { product: FoodColorProduct }) {
  return (
    <section className="bg-champagne/25 py-24 sm:py-32">
      <div className="mx-auto max-w-[1400px] px-6 sm:px-10">
        <SectionHeader
          eyebrow="Applications"
          title="Purpose-built for the categories that shape modern shelves."
        />
        <div className="grid gap-4 sm:grid-cols-3 lg:grid-cols-5">
          {product.applications.map((a, i) => (
            <motion.div
              key={a}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-10%" }}
              transition={{ duration: 0.5, delay: i * 0.05 }}
              className="group flex flex-col items-start rounded-3xl border border-charcoal/10 bg-ivory p-6 transition-transform hover:-translate-y-1"
            >
              <div className="text-3xl">{applicationEmojis[a] ?? "✦"}</div>
              <h3 className="mt-5 font-serif text-lg text-charcoal">{a}</h3>
              <div className="mt-2 font-serif text-[10px] tracking-[0.25em] text-charcoal/40">USE CASE {String(i + 1).padStart(2, "0")}</div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function GallerySection({ product }: { product: FoodColorProduct }) {
  const tiles = [
    { label: "Powder Form", tone: 0 },
    { label: "Liquid Concentrate", tone: 1 },
    { label: "Packaging", tone: 2 },
    { label: "Food Application", tone: 3 },
    { label: "Laboratory QC", tone: 4 },
    { label: "Manufacturing", tone: 5 },
  ];
  return (
    <section className="border-t border-charcoal/10 py-24 sm:py-32">
      <div className="mx-auto max-w-[1400px] px-6 sm:px-10">
        <SectionHeader eyebrow="Gallery" title="From raw pigment to finished shelf." />
        <div className="grid grid-cols-2 gap-4 md:grid-cols-3">
          {tiles.map((t, i) => (
            <motion.div
              key={t.label}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-10%" }}
              transition={{ duration: 0.7, delay: (i % 3) * 0.06 }}
              className={`group relative overflow-hidden rounded-3xl ${i === 0 || i === 3 ? "md:row-span-2 md:aspect-auto md:min-h-[420px]" : "aspect-[4/3]"}`}
              style={{
                background:
                  t.tone === 2
                    ? "linear-gradient(135deg, #1a1c1e 0%, #101214 100%)"
                    : `radial-gradient(circle at ${20 + t.tone * 12}% ${25 + t.tone * 8}%, ${product.swatchAccent ?? product.swatch} 0%, ${product.swatch} 55%, color-mix(in oklab, ${product.swatch} ${40 + t.tone * 8}%, black) 100%)`,
              }}
            >
              <div
                aria-hidden
                className="absolute inset-0 mix-blend-overlay opacity-30 transition-opacity duration-500 group-hover:opacity-60"
                style={{
                  background:
                    "radial-gradient(80% 60% at 50% 100%, rgba(255,255,255,0.35) 0%, transparent 70%)",
                }}
              />
              <div className="absolute bottom-5 left-5 rounded-full bg-ivory/90 px-3 py-1 font-serif text-[10px] tracking-[0.25em] text-charcoal backdrop-blur">
                {t.label.toUpperCase()}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function BenefitsSection({ product }: { product: FoodColorProduct }) {
  return (
    <section className="bg-muted/40 py-24 sm:py-32">
      <div className="mx-auto max-w-[1400px] px-6 sm:px-10">
        <SectionHeader eyebrow="Benefits" title="Why formulators choose it." />
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {product.benefits.map((b, i) => (
            <motion.div
              key={b}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-10%" }}
              transition={{ duration: 0.6, delay: (i % 3) * 0.06 }}
              className="group flex items-start gap-4 rounded-3xl border border-charcoal/10 bg-ivory p-6 transition-all hover:border-forest hover:shadow-[0_20px_50px_-30px_rgba(16,18,20,0.35)]"
            >
              <div className="mt-1 flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-forest/10 text-forest transition-colors group-hover:bg-forest group-hover:text-ivory">
                <span className="font-serif text-sm">{String(i + 1).padStart(2, "0")}</span>
              </div>
              <div>
                <h3 className="font-serif text-lg text-charcoal">{b}</h3>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function PackagingSection({ product }: { product: FoodColorProduct }) {
  return (
    <section className="border-t border-charcoal/10 py-24 sm:py-32">
      <div className="mx-auto max-w-[1400px] px-6 sm:px-10">
        <SectionHeader
          eyebrow="Packaging"
          title="Formats sized for the lab bench and the production line."
          note="Every unit is packed in food-grade, tamper-evident materials with inner LDPE liners. Custom formats available on request."
        />
        <div className="grid gap-4 sm:grid-cols-3 lg:grid-cols-5">
          {product.packaging.map((pkg, i) => (
            <motion.div
              key={pkg}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-10%" }}
              transition={{ duration: 0.6, delay: i * 0.05 }}
              className="group flex flex-col items-center rounded-3xl border border-charcoal/10 bg-ivory p-6 text-center transition-transform hover:-translate-y-1"
            >
              <div className="relative flex h-24 w-16 items-end justify-center">
                <div
                  className="h-full w-full rounded-md rounded-t-sm"
                  style={{
                    background: `linear-gradient(180deg, ${product.swatchAccent ?? product.swatch} 0%, ${product.swatch} 100%)`,
                    boxShadow: `0 12px 30px -14px color-mix(in oklab, ${product.swatch} 55%, transparent)`,
                  }}
                />
                <div className="absolute top-3 left-1/2 h-6 w-10 -translate-x-1/2 rounded-sm bg-ivory/90" />
                <Package className="absolute top-4 left-1/2 h-3 w-3 -translate-x-1/2 text-charcoal/60" />
              </div>
              <div className="mt-5 font-serif text-xl text-charcoal">{pkg}</div>
              <div className="mt-1 font-serif text-[10px] tracking-[0.25em] text-charcoal/40">FOOD GRADE</div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function CertificationsSection({ product }: { product: FoodColorProduct }) {
  return (
    <section className="bg-forest py-20 text-ivory sm:py-24">
      <div className="mx-auto max-w-[1400px] px-6 sm:px-10">
        <div className="grid gap-10 md:grid-cols-[1fr_2fr] md:items-center">
          <div>
            <div className="font-serif text-[11px] tracking-[0.35em] text-olive">— CERTIFICATIONS</div>
            <h2 className="mt-4 font-serif text-3xl italic leading-tight sm:text-4xl">
              Compliant. Certified. Trusted globally.
            </h2>
          </div>
          <div className="flex flex-wrap gap-3">
            {product.certifications.map((c) => (
              <div
                key={c}
                className="inline-flex items-center gap-2 rounded-full border border-ivory/25 bg-ivory/5 px-5 py-3 font-serif text-[11px] tracking-[0.3em] text-ivory backdrop-blur"
              >
                <ShieldCheck className="h-4 w-4 text-olive" />
                {c.toUpperCase()}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function FAQSection({ product }: { product: FoodColorProduct }) {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <section id="faqs" className="border-t border-charcoal/10 py-24 sm:py-32">
      <div className="mx-auto grid max-w-[1400px] gap-14 px-6 sm:px-10 md:grid-cols-[1fr_1.6fr]">
        <SectionHeader eyebrow="Frequently Asked" title="Everything a formulator needs to know." />
        <div className="divide-y divide-charcoal/10 rounded-3xl border border-charcoal/10 bg-card">
          {product.faqs.map((f, i) => {
            const isOpen = open === i;
            return (
              <div key={f.q}>
                <button
                  onClick={() => setOpen(isOpen ? null : i)}
                  className="flex w-full items-center justify-between gap-6 px-6 py-6 text-left sm:px-8"
                  aria-expanded={isOpen}
                >
                  <span className="font-serif text-lg leading-snug text-charcoal sm:text-xl">{f.q}</span>
                  <ChevronDown
                    className={`h-5 w-5 shrink-0 text-charcoal/50 transition-transform duration-300 ${isOpen ? "rotate-180 text-forest" : ""}`}
                  />
                </button>
                <motion.div
                  initial={false}
                  animate={{ height: isOpen ? "auto" : 0, opacity: isOpen ? 1 : 0 }}
                  transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                  className="overflow-hidden"
                >
                  <p className="px-6 pb-6 text-sm leading-relaxed text-charcoal/70 sm:px-8 sm:text-base">
                    {f.a}
                  </p>
                </motion.div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

function InquirySection({ product }: { product: FoodColorProduct }) {
  const [sent, setSent] = useState(false);
  return (
    <section id="inquiry" className="bg-charcoal py-24 text-ivory sm:py-32">
      <div className="mx-auto grid max-w-[1400px] gap-14 px-6 sm:px-10 md:grid-cols-[1fr_1.4fr]">
        <div>
          <div className="font-serif text-[11px] tracking-[0.35em] text-olive">— REQUEST A QUOTE</div>
          <h2 className="mt-4 font-serif text-4xl italic leading-[1.05] text-ivory sm:text-5xl">
            Get {product.name} in your hands.
          </h2>
          <p className="mt-6 max-w-md leading-relaxed text-ivory/70">
            Share your requirement and our specialists will respond within 24 business hours with pricing, lead time and a certified sample dispatch plan.
          </p>
          <ul className="mt-8 space-y-3 text-sm text-ivory/70">
            <li>· Free technical consultation</li>
            <li>· Certified samples shipped worldwide</li>
            <li>· NDA and formulation support on request</li>
          </ul>
        </div>

        <form
          onSubmit={(e) => {
            e.preventDefault();
            setSent(true);
          }}
          className="rounded-3xl border border-ivory/10 bg-ivory/[0.03] p-6 backdrop-blur sm:p-8"
        >
          {sent ? (
            <div className="flex min-h-[380px] flex-col items-center justify-center text-center">
              <div className="inline-flex h-14 w-14 items-center justify-center rounded-full bg-olive text-charcoal">
                <Send className="h-5 w-5" />
              </div>
              <h3 className="mt-6 font-serif text-3xl italic text-ivory">Enquiry received.</h3>
              <p className="mt-3 max-w-sm text-sm text-ivory/60">
                Thank you — a member of the Nakshatra Natural team will reach out with pricing and next steps shortly.
              </p>
            </div>
          ) : (
            <div className="grid gap-4 sm:grid-cols-2">
              <Field label="Name" name="name" required />
              <Field label="Company" name="company" required />
              <Field label="Country" name="country" />
              <Field label="Email" name="email" type="email" required />
              <Field label="Phone" name="phone" type="tel" />
              <Field label="Quantity Required" name="quantity" placeholder="e.g. 500 kg / month" />
              <Field label="Product" name="product" defaultValue={product.name} readOnly className="sm:col-span-2" />
              <div className="sm:col-span-2">
                <label className="mb-2 block font-serif text-[10px] tracking-[0.3em] text-ivory/50">MESSAGE</label>
                <textarea
                  name="message"
                  rows={4}
                  placeholder={`Tell us about your application for ${product.name}…`}
                  className="w-full resize-none rounded-2xl border border-ivory/15 bg-transparent px-4 py-3 text-sm text-ivory placeholder:text-ivory/30 focus:border-olive focus:outline-none"
                />
              </div>
              <button
                type="submit"
                className="sm:col-span-2 mt-2 inline-flex items-center justify-center gap-3 rounded-full bg-olive px-8 py-4 text-xs tracking-[0.3em] text-charcoal transition-colors hover:bg-champagne"
              >
                SEND ENQUIRY <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          )}
        </form>
      </div>
    </section>
  );
}

function Field({
  label,
  name,
  type = "text",
  required,
  placeholder,
  defaultValue,
  readOnly,
  className = "",
}: {
  label: string;
  name: string;
  type?: string;
  required?: boolean;
  placeholder?: string;
  defaultValue?: string;
  readOnly?: boolean;
  className?: string;
}) {
  return (
    <div className={className}>
      <label className="mb-2 block font-serif text-[10px] tracking-[0.3em] text-ivory/50">
        {label.toUpperCase()}
        {required && <span className="ml-1 text-olive">*</span>}
      </label>
      <input
        name={name}
        type={type}
        required={required}
        placeholder={placeholder}
        defaultValue={defaultValue}
        readOnly={readOnly}
        maxLength={200}
        className={`w-full rounded-2xl border border-ivory/15 bg-transparent px-4 py-3 text-sm text-ivory placeholder:text-ivory/30 focus:border-olive focus:outline-none ${readOnly ? "opacity-70" : ""}`}
      />
    </div>
  );
}

function RelatedSection({ products }: { products: FoodColorProduct[] }) {
  if (products.length === 0) return null;
  return (
    <section className="border-t border-charcoal/10 py-24 sm:py-32">
      <div className="mx-auto max-w-[1400px] px-6 sm:px-10">
        <div className="mb-12 flex items-end justify-between gap-6">
          <SectionHeader eyebrow="Related Products" title="You may also consider." />
          <Link
            to="/products"
            className="hidden shrink-0 items-center gap-2 font-serif text-[11px] tracking-[0.3em] text-forest hover:text-charcoal sm:inline-flex"
          >
            VIEW CATALOGUE <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {products.map((p) => (
            <Link
              key={p.slug}
              to="/products/$slug"
              params={{ slug: p.slug }}
              className="group relative flex flex-col overflow-hidden rounded-3xl border border-charcoal/10 bg-card transition-all duration-500 hover:-translate-y-1 hover:shadow-[0_30px_80px_-40px_rgba(16,18,20,0.35)]"
            >
              <div
                className="relative aspect-[16/10]"
                style={{
                  background: `radial-gradient(circle at 30% 25%, ${p.swatchAccent ?? p.swatch}, ${p.swatch} 55%, color-mix(in oklab, ${p.swatch} 55%, black) 100%)`,
                }}
              >
                <div className="absolute left-5 top-5 rounded-full bg-ivory/85 px-3 py-1 font-serif text-[10px] tracking-[0.25em] text-charcoal backdrop-blur">
                  {p.category.toUpperCase()}
                </div>
              </div>
              <div className="flex flex-1 flex-col p-6">
                <h3 className="font-serif text-2xl text-charcoal">{p.name}</h3>
                <p className="mt-2 line-clamp-2 text-sm text-charcoal/60">{p.shortDescription}</p>
                <div className="mt-4 flex items-center gap-2">
                  <Swatch color={p.swatch} accent={p.swatchAccent} className="h-4 w-4" />
                  <span className="text-xs text-charcoal/60">{p.colorShade}</span>
                </div>
                <div className="mt-auto inline-flex items-center gap-2 pt-6 font-serif text-[11px] tracking-[0.3em] text-forest transition-colors group-hover:text-charcoal">
                  VIEW PRODUCT <ArrowRight className="h-4 w-4" />
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

// Keep bundler-friendly reference so ItemList type isn't dead-code eliminated for TS.
void foodColorProducts;
