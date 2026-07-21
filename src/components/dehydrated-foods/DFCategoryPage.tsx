import { Link } from "@tanstack/react-router";
import { useRef, useState } from "react";
import { AnimatePresence, motion, useScroll, useTransform } from "framer-motion";
import {
  ArrowRight,
  ChevronDown,
  Download,
  Leaf,
  Package,
  ShieldCheck,
  Sparkles,
  Send,
  Beaker,
  Factory,
  X,
  MapPin,
  Droplet,
  Palette,
  Ruler,
} from "lucide-react";

import {
  type DFCategory,
  type DFVariant,
  dehydratedFoodCategories,
  getRelatedDFCategories,
  hasVariantDetails,
} from "@/data/dehydrated-food-products";
import { DFMagnetic, DFNav, DFFooter, StickyInquiry } from "./DFChrome";

const ORIGIN = "https://nakshatra-gateway-hub.lovable.app";

export function dfCategoryHead(c: DFCategory, slug: string) {
  const url = `${ORIGIN}/products/${slug}`;
  const image = c.image;
  return {
    meta: [
      { title: c.seoTitle },
      { name: "description", content: c.seoDescription },
      { name: "keywords", content: c.keywords.join(", ") },
      { property: "og:title", content: c.seoTitle },
      { property: "og:description", content: c.seoDescription },
      { property: "og:type", content: "product" },
      { property: "og:url", content: url },
      { property: "og:image", content: `${ORIGIN}${image}` },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: c.seoTitle },
      { name: "twitter:description", content: c.seoDescription },
      { name: "twitter:image", content: `${ORIGIN}${image}` },
    ],
    links: [{ rel: "canonical", href: url }],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "Product",
          name: c.name,
          description: c.seoDescription,
          category: c.family,
          brand: { "@type": "Brand", name: "Nakshatra Natural" },
          manufacturer: { "@type": "Organization", name: "Nakshatra Natural" },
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
            { "@type": "ListItem", position: 4, name: c.name, item: url },
          ],
        }),
      },
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: c.faqs.map((f) => ({
            "@type": "Question",
            name: f.q,
            acceptedAnswer: { "@type": "Answer", text: f.a },
          })),
        }),
      },
    ],
  };
}

// ============================================================
// The full category landing page
// ============================================================

export function DFCategoryPage({ category }: { category: DFCategory }) {
  const related = getRelatedDFCategories(category.slug, 3);
  return (
    <div className="min-h-screen bg-ivory text-charcoal grain-overlay">
      <DFNav />

      <Hero c={category} />
      <Overview c={category} />
      <VariantsSection c={category} />
      <ManufacturingSection c={category} />
      <ApplicationsSection c={category} />
      <BenefitsSection c={category} />
      <PackagingSection c={category} />
      <GallerySection c={category} />
      <FAQSection c={category} />
      <InquirySection c={category} />
      <RelatedSection related={related} />

      <DFFooter />
      <StickyInquiry productName={category.name} />
    </div>
  );
}

// ---------- Hero ----------
function Hero({ c }: { c: DFCategory }) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], [0, 120]);
  const scale = useTransform(scrollYProgress, [0, 1], [1, 1.1]);

  return (
    <section ref={ref} className="relative overflow-hidden pt-36 pb-24 sm:pt-44 sm:pb-32">
      <div className="mx-auto max-w-[1400px] px-6 sm:px-10">
        {/* Breadcrumb */}
        <nav aria-label="Breadcrumb" className="mb-10 font-serif text-[11px] tracking-[0.28em] text-charcoal/50">
          <Link to="/" className="hover:text-forest">HOME</Link>
          <span className="mx-3">/</span>
          <Link to="/dehydrated-foods" className="hover:text-forest">DEHYDRATED FOODS</Link>
          <span className="mx-3">/</span>
          <Link to="/dehydrated-foods/products" className="hover:text-forest">PRODUCTS</Link>
          <span className="mx-3">/</span>
          <span className="text-charcoal">{c.name.toUpperCase()}</span>
        </nav>

        <div className="grid gap-14 md:grid-cols-2 md:items-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="font-serif text-[11px] tracking-[0.35em] text-olive">
              — {c.family.toUpperCase()}
            </div>
            <h1 className="mt-5 font-serif text-5xl leading-[0.98] tracking-tight sm:text-6xl md:text-7xl">
              {c.name}
            </h1>
            <p className="mt-6 font-serif text-xl italic text-forest">{c.heroTagline}</p>
            <p className="mt-6 max-w-xl text-base leading-relaxed text-charcoal/70 sm:text-lg">
              {c.short}
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <DFMagnetic strength={0.25}>
                <a
                  href="#inquiry"
                  className="inline-flex items-center gap-3 rounded-full bg-forest px-7 py-4 text-xs tracking-[0.3em] text-ivory transition-colors hover:bg-charcoal"
                >
                  REQUEST A QUOTE <ArrowRight className="h-4 w-4" />
                </a>
              </DFMagnetic>
              <button
                type="button"
                className="inline-flex items-center gap-2 rounded-full border border-charcoal/15 px-6 py-4 text-xs tracking-[0.3em] text-charcoal hover:border-forest hover:text-forest"
              >
                <Download className="h-4 w-4" /> TECHNICAL SHEET
              </button>
            </div>

            <dl className="mt-10 grid grid-cols-3 gap-6 border-t border-charcoal/10 pt-8">
              <Meta label="Family" value={c.family} />
              <Meta label="Cuts" value={String(c.cuts.length)} />
              <Meta label="Certifications" value={`${c.certifications.length}+`} />
            </dl>
          </motion.div>

          {/* Image */}
          <motion.div
            style={{ y, scale }}
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
            className="relative mx-auto aspect-square w-full max-w-[560px] overflow-hidden rounded-[2rem]"
          >
            <img
              src={c.image}
              alt={c.name}
              width={1600}
              height={1200}
              className="h-full w-full object-cover"
            />
            <div
              aria-hidden
              className="absolute inset-0"
              style={{
                background: `linear-gradient(180deg, transparent 55%, color-mix(in oklab, ${c.accent} 55%, transparent) 100%)`,
              }}
            />
            <div className="absolute bottom-6 left-6 rounded-full bg-ivory/90 px-4 py-2 font-serif text-[10px] tracking-[0.25em] text-charcoal backdrop-blur">
              100% VEGETARIAN
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

function Meta({ label, value }: { label: string; value: string }) {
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

// ---------- Overview ----------
function Overview({ c }: { c: DFCategory }) {
  return (
    <section className="border-t border-charcoal/10 py-24 sm:py-32">
      <div className="mx-auto grid max-w-[1400px] gap-14 px-6 sm:px-10 md:grid-cols-[1fr_1.4fr]">
        <SectionHeader eyebrow="Overview" title={`Why ${c.name} matters on your line.`} />
        <div className="space-y-6 text-base leading-relaxed text-charcoal/75 sm:text-lg">
          {c.overview.map((p, i) => (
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

// ---------- Variants (subcategory cards + conditional detail modal) ----------
// Cards always show an image background + title. The detail modal only opens
// for variants that actually carry real, published spec data
// (hasVariantDetails === true). Variants with no confirmed specs render as a
// plain, non-interactive image+title card.
//
// When a category has more than 6 variants, the grid is split into
// swiper-style pages (6 cards per page: 3 columns × 2 rows on desktop) with
// pagination dots + prev/next arrows underneath, instead of one long grid.
const VARIANTS_PER_PAGE = 6;

function VariantCard({
  v,
  c,
  index,
  onOpen,
}: {
  v: DFVariant;
  c: DFCategory;
  index: number;
  onOpen: (v: DFVariant) => void;
}) {
  const detailed = hasVariantDetails(v);
  const cardImage = v.image ?? c.image;

  const cardInner = (
    <>
      <img
        src={cardImage}
        alt={v.name}
        loading="lazy"
        className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
      />
      <div
        aria-hidden
        className="absolute inset-0"
        style={{
          background: `linear-gradient(180deg, transparent 35%, color-mix(in oklab, ${c.accent} 25%, transparent) 65%, rgba(16,18,20,0.82) 100%)`,
        }}
      />

      <div className="relative z-10 flex h-full min-h-[220px] flex-col p-6">
        <div className="flex items-center gap-3">
          <span
            aria-hidden
            className="inline-block h-3 w-3 rounded-full ring-1 ring-ivory/40"
            style={{ background: c.accent }}
          />
          {v.size && (
            <span className="font-serif text-[10px] tracking-[0.3em] text-ivory/80">
              {v.size.toUpperCase()}
            </span>
          )}
        </div>

        <h3 className="mt-auto font-serif text-2xl leading-tight text-ivory drop-shadow-sm">
          {v.name}
        </h3>

        {v.qualities && v.qualities.length > 0 && (
          <div className="mt-3 flex flex-wrap gap-2">
            {v.qualities.map((q) => (
              <span
                key={q}
                className="rounded-full border border-ivory/30 bg-ivory/10 px-3 py-1 font-serif text-[10px] tracking-[0.2em] text-ivory backdrop-blur"
              >
                {q.toUpperCase()}
              </span>
            ))}
          </div>
        )}

        <div className="mt-4 flex items-center justify-between">
          {detailed && (
            <>
              <span className="font-serif text-[10px] tracking-[0.3em] text-ivory/90">
                VIEW DETAILS
              </span>
              <ArrowRight className="h-4 w-4 text-ivory transition-transform group-hover:translate-x-1" />
            </>
          )}
        </div>
      </div>
    </>
  );

  const cardClasses =
    "group relative flex h-full min-h-[220px] w-full overflow-hidden rounded-3xl border border-charcoal/10 text-left transition-all";

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-10%" }}
      transition={{ duration: 0.7, delay: (index % 3) * 0.06 }}
    >
      {detailed ? (
        <button
          type="button"
          onClick={() => onOpen(v)}
          className={`${cardClasses} hover:-translate-y-1 hover:border-forest hover:shadow-[0_20px_60px_-30px_rgba(16,18,20,0.5)]`}
        >
          {cardInner}
        </button>
      ) : (
        <div className={`${cardClasses} cursor-default`}>{cardInner}</div>
      )}
    </motion.div>
  );
}

function VariantsSection({ c }: { c: DFCategory }) {
  const [activeVariant, setActiveVariant] = useState<DFVariant | null>(null);
  const [page, setPage] = useState(0);

  const paginated = c.variants.length > VARIANTS_PER_PAGE;
  const pageCount = Math.ceil(c.variants.length / VARIANTS_PER_PAGE);
  const currentPage = Math.min(page, pageCount - 1);

  const visibleVariants = paginated
    ? c.variants.slice(
        currentPage * VARIANTS_PER_PAGE,
        currentPage * VARIANTS_PER_PAGE + VARIANTS_PER_PAGE,
      )
    : c.variants;

  const goTo = (next: number) => {
    if (pageCount <= 1) return;
    setPage(((next % pageCount) + pageCount) % pageCount);
  };

  return (
    <section id="variants" className="bg-champagne/20 py-24 sm:py-32">
      <div className="mx-auto max-w-[1400px] px-6 sm:px-10">
        <SectionHeader
          eyebrow="Available Cuts & Forms"
          title="Every grade, its own page."
          note="Each variation is milled and packed to spec — tap a card for the full breakdown where details are available."
        />

        <AnimatePresence mode="wait">
          <motion.div
            key={currentPage}
            initial={{ opacity: 0, x: 24 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -24 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3"
          >
            {visibleVariants.map((v, i) => (
              <VariantCard key={v.slug} v={v} c={c} index={i} onOpen={setActiveVariant} />
            ))}
          </motion.div>
        </AnimatePresence>

        {paginated && (
          <div className="mt-10 flex items-center justify-center gap-6">
            <button
              type="button"
              aria-label="Previous page"
              onClick={() => goTo(currentPage - 1)}
              className="flex h-10 w-10 items-center justify-center rounded-full border border-charcoal/15 text-charcoal transition-colors hover:border-forest hover:text-forest"
            >
              <ArrowRight className="h-4 w-4 rotate-180" />
            </button>

            <div className="flex items-center gap-2">
              {Array.from({ length: pageCount }).map((_, i) => (
                <button
                  key={i}
                  type="button"
                  aria-label={`Go to page ${i + 1}`}
                  aria-current={i === currentPage}
                  onClick={() => goTo(i)}
                  className={`h-2.5 rounded-full transition-all ${
                    i === currentPage ? "w-7 bg-forest" : "w-2.5 bg-charcoal/20 hover:bg-charcoal/40"
                  }`}
                />
              ))}
            </div>

            <button
              type="button"
              aria-label="Next page"
              onClick={() => goTo(currentPage + 1)}
              className="flex h-10 w-10 items-center justify-center rounded-full border border-charcoal/15 text-charcoal transition-colors hover:border-forest hover:text-forest"
            >
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        )}
      </div>

      <VariantModal
        category={c}
        variant={activeVariant}
        onClose={() => setActiveVariant(null)}
      />
    </section>
  );
}

// ---------- Variant detail modal ----------
// Only ever opened for a variant with hasVariantDetails === true, so every
// spec row below can assume its value is real rather than a fallback.
function VariantModal({
  category,
  variant,
  onClose,
}: {
  category: DFCategory;
  variant: DFVariant | null;
  onClose: () => void;
}) {
  return (
    <AnimatePresence>
      {variant && (
        <motion.div
          className="fixed inset-0 z-[100] flex items-end justify-center p-0 sm:items-center sm:p-6"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
        >
          <motion.div
            aria-hidden
            onClick={onClose}
            className="absolute inset-0 bg-charcoal/60 backdrop-blur-sm"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          />

          <motion.div
            role="dialog"
            aria-modal="true"
            aria-labelledby="variant-modal-title"
            initial={{ opacity: 0, y: 40, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 24, scale: 0.98 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className="relative z-10 grid max-h-[90vh] w-full max-w-4xl grid-cols-1 overflow-y-auto rounded-t-3xl bg-ivory shadow-2xl sm:rounded-3xl md:grid-cols-2 md:overflow-hidden"
          >
            <button
              type="button"
              onClick={onClose}
              aria-label="Close"
              className="absolute right-6 top-6 z-20 flex h-10 w-10 items-center justify-center rounded-full border border-charcoal/10 bg-ivory/80 text-charcoal/60 backdrop-blur transition-colors hover:border-forest hover:text-forest"
            >
              <X className="h-4 w-4" />
            </button>

            {/* Left — image */}
            <div className="relative aspect-[4/3] w-full overflow-hidden md:aspect-auto md:h-full">
              <img
                src={variant.image ?? category.image}
                alt={variant.name}
                className="h-full w-full object-cover"
              />
              <div
                aria-hidden
                className="absolute inset-0"
                style={{
                  background: `linear-gradient(180deg, transparent 55%, color-mix(in oklab, ${category.accent} 55%, transparent) 100%)`,
                }}
              />
            </div>

            {/* Right — content */}
            <div className="overflow-y-auto p-8 sm:p-10 md:max-h-[90vh]">
              <span className="font-serif text-[10px] tracking-[0.3em] text-charcoal/50">
                {category.name.toUpperCase()}
              </span>

              <h3 id="variant-modal-title" className="mt-4 pr-10 font-serif text-3xl leading-tight text-charcoal sm:text-4xl">
                {variant.name}
              </h3>

              {variant.qualities && variant.qualities.length > 0 && (
                <div className="mt-5 flex flex-wrap gap-2">
                  {variant.qualities.map((q) => (
                    <span
                      key={q}
                      className="rounded-full border border-forest/20 bg-forest/5 px-3 py-1.5 font-serif text-[10px] tracking-[0.2em] text-forest"
                    >
                      {q.toUpperCase()}
                    </span>
                  ))}
                </div>
              )}

              {/* Spec grid — only real, published fields are rendered */}
              <dl className="mt-8 grid grid-cols-2 gap-5 border-t border-charcoal/10 pt-8">
                {variant.size && <ModalSpec icon={Ruler} label="Size" value={variant.size} />}
                {variant.colour && <ModalSpec icon={Palette} label="Colour" value={variant.colour} />}
                {variant.origin && <ModalSpec icon={MapPin} label="Place of Origin" value={variant.origin} />}
                {variant.aroma && <ModalSpec icon={Droplet} label="Aroma" value={variant.aroma} />}
                {variant.packing && <ModalSpec icon={Package} label="Packing" value={variant.packing} />}
              </dl>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

function ModalSpec({
  icon: Icon,
  label,
  value,
}: {
  icon: React.ComponentType<{ className?: string }>;
  label: string;
  value: string;
}) {
  return (
    <div>
      <dt className="flex items-center gap-2 font-serif text-[10px] tracking-[0.25em] text-charcoal/40">
        <Icon className="h-3.5 w-3.5" /> {label.toUpperCase()}
      </dt>
      <dd className="mt-2 text-sm text-charcoal">{value}</dd>
    </div>
  );
}

// ---------- Manufacturing ----------
function ManufacturingSection({ c }: { c: DFCategory }) {
  return (
    <section id="manufacturing" className="bg-charcoal py-24 text-ivory sm:py-32">
      <div className="mx-auto max-w-[1400px] px-6 sm:px-10">
        <div className="mb-12 max-w-3xl">
          <div className="font-serif text-[11px] tracking-[0.35em] text-olive">— MANUFACTURING</div>
          <h2 className="mt-5 font-serif text-4xl leading-[1.05] tracking-tight text-ivory sm:text-5xl">
            Farm to finished ingredient.
          </h2>
        </div>
        <ol className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {c.manufacturing.map((s, i) => (
            <motion.li
              key={s.step}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-10%" }}
              transition={{ duration: 0.7, delay: i * 0.06 }}
              className="rounded-3xl border border-ivory/10 bg-ivory/[0.04] p-6"
            >
              <div className="font-serif text-2xl text-olive">{s.step}</div>
              <h3 className="mt-4 font-serif text-lg text-ivory">{s.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-ivory/60">{s.description}</p>
            </motion.li>
          ))}
        </ol>
      </div>
    </section>
  );
}

// ---------- Applications ----------
function ApplicationsSection({ c }: { c: DFCategory }) {
  return (
    <section className="bg-ivory py-24 sm:py-32">
      <div className="mx-auto max-w-[1400px] px-6 sm:px-10">
        <SectionHeader
          eyebrow="Applications"
          title="Where formulators put it to work."
          note="100% vegetarian applications only. Every use case listed is validated in our applications kitchen."
        />
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {c.applications.map((a, i) => (
            <motion.div
              key={a}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-10%" }}
              transition={{ duration: 0.5, delay: i * 0.05 }}
              className="group flex flex-col items-start rounded-3xl border border-charcoal/10 bg-card p-6 transition-transform hover:-translate-y-1"
            >
              <Leaf className="h-5 w-5 text-forest" />
              <h3 className="mt-5 font-serif text-lg text-charcoal">{a}</h3>
              <div className="mt-2 font-serif text-[10px] tracking-[0.25em] text-charcoal/40">
                USE CASE {String(i + 1).padStart(2, "0")}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ---------- Benefits ----------
function BenefitsSection({ c }: { c: DFCategory }) {
  return (
    <section className="bg-muted/40 py-24 sm:py-32">
      <div className="mx-auto max-w-[1400px] px-6 sm:px-10">
        <SectionHeader eyebrow="Benefits" title="Why brands choose Nakshatra." />
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {c.benefits.map((b, i) => (
            <motion.div
              key={b.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-10%" }}
              transition={{ duration: 0.6, delay: (i % 4) * 0.06 }}
              className="rounded-3xl border border-charcoal/10 bg-ivory p-6 transition-all hover:border-forest"
            >
              <Sparkles className="h-5 w-5 text-olive" />
              <h3 className="mt-4 font-serif text-lg text-charcoal">{b.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-charcoal/60">{b.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ---------- Packaging ----------
function PackagingSection({ c }: { c: DFCategory }) {
  return (
    <section className="bg-ivory py-24 sm:py-32">
      <div className="mx-auto max-w-[1400px] px-6 sm:px-10">
        <SectionHeader
          eyebrow="Packaging"
          title="Formats for the lab and the container."
          note="All formats are food-grade, moisture-barrier and tamper-evident. Custom packing available on request."
        />
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {c.packaging.map((p, i) => (
            <motion.div
              key={p}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-10%" }}
              transition={{ duration: 0.6, delay: i * 0.05 }}
              className="flex flex-col items-center rounded-3xl border border-charcoal/10 bg-card p-8 text-center"
            >
              <Package className="h-8 w-8 text-forest" />
              <div className="mt-4 font-serif text-lg text-charcoal">{p}</div>
              <div className="mt-1 font-serif text-[10px] tracking-[0.25em] text-charcoal/40">FOOD GRADE</div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ---------- Gallery ----------
function GallerySection({ c }: { c: DFCategory }) {
  const tiles = [
    { label: "Raw Ingredient" },
    { label: "Processed" },
    { label: "Packaging" },
    { label: "Application" },
    { label: "Laboratory" },
    { label: "Farm Source" },
  ];
  return (
    <section className="border-t border-charcoal/10 py-24 sm:py-32">
      <div className="mx-auto max-w-[1400px] px-6 sm:px-10">
        <SectionHeader eyebrow="Gallery" title="From farm to finished ingredient." />
        <div className="grid grid-cols-2 gap-4 md:grid-cols-3">
          {tiles.map((t, i) => (
            <motion.div
              key={t.label}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-10%" }}
              transition={{ duration: 0.7, delay: (i % 3) * 0.06 }}
              className={`group relative overflow-hidden rounded-3xl ${i === 0 || i === 3 ? "md:row-span-2 md:aspect-auto md:min-h-[420px]" : "aspect-[4/3]"}`}
            >
              <img
                src={c.image}
                alt={`${c.name} — ${t.label}`}
                loading="lazy"
                className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                style={{
                  filter: i === 1 ? "saturate(1.15)" : i === 4 ? "brightness(0.95) contrast(1.05)" : undefined,
                }}
              />
              <div
                aria-hidden
                className="absolute inset-0"
                style={{
                  background:
                    "linear-gradient(180deg, transparent 55%, color-mix(in oklab, var(--color-charcoal) 65%, transparent) 100%)",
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

// ---------- FAQ ----------
function FAQSection({ c }: { c: DFCategory }) {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <section id="faqs" className="border-t border-charcoal/10 py-24 sm:py-32">
      <div className="mx-auto grid max-w-[1400px] gap-14 px-6 sm:px-10 md:grid-cols-[1fr_1.6fr]">
        <SectionHeader eyebrow="Frequently Asked" title="What buyers ask before ordering." />
        <div className="divide-y divide-charcoal/10 rounded-3xl border border-charcoal/10 bg-card">
          {c.faqs.map((f, i) => {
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
                  <p className="px-6 pb-6 text-charcoal/70 sm:px-8">{f.a}</p>
                </motion.div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

// ---------- Inquiry ----------
function InquirySection({ c }: { c: DFCategory }) {
  const [sent, setSent] = useState(false);
  return (
    <section id="inquiry" className="bg-charcoal py-24 text-ivory sm:py-32">
      <div className="mx-auto grid max-w-[1400px] gap-14 px-6 sm:px-10 md:grid-cols-[1fr_1.4fr]">
        <div>
          <div className="font-serif text-[11px] tracking-[0.35em] text-olive">— REQUEST QUOTE</div>
          <h2 className="mt-5 font-serif text-4xl leading-[1.05] sm:text-5xl">
            Enquire about <span className="italic text-olive">{c.name.toLowerCase()}</span>.
          </h2>
          <p className="mt-6 max-w-md text-ivory/70">
            Tell us your target grade, volume and market. Our team responds within one business day with pricing, lead time and a sample offer.
          </p>
          <ul className="mt-8 space-y-3 text-sm text-ivory/70">
            <li className="flex items-center gap-3"><Beaker className="h-4 w-4 text-olive" /> Free 250g sample dispatched worldwide</li>
            <li className="flex items-center gap-3"><Factory className="h-4 w-4 text-olive" /> Container-load and part-container supply</li>
            <li className="flex items-center gap-3"><ShieldCheck className="h-4 w-4 text-olive" /> Complete export documentation</li>
          </ul>
        </div>
        {sent ? (
          <div className="flex flex-col items-start justify-center rounded-3xl border border-ivory/10 bg-ivory/[0.04] p-10">
            <div className="font-serif text-[11px] tracking-[0.3em] text-olive">— REQUEST RECEIVED</div>
            <h3 className="mt-4 font-serif text-3xl italic">Sample request on its way.</h3>
            <p className="mt-4 text-ivory/70">Our team will confirm your dispatch details within one business day.</p>
          </div>
        ) : (
          <form
            onSubmit={(e) => {
              e.preventDefault();
              setSent(true);
            }}
            className="grid gap-4 rounded-3xl border border-ivory/10 bg-ivory/[0.04] p-8 sm:grid-cols-2"
          >
            <label className="flex flex-col gap-2 sm:col-span-1">
              <span className="font-serif text-[10px] tracking-[0.3em] text-ivory/50">FULL NAME</span>
              <input required className="rounded-lg border border-ivory/15 bg-transparent px-4 py-3 text-sm text-ivory focus:border-olive focus:outline-none" />
            </label>
            <label className="flex flex-col gap-2 sm:col-span-1">
              <span className="font-serif text-[10px] tracking-[0.3em] text-ivory/50">EMAIL</span>
              <input required type="email" className="rounded-lg border border-ivory/15 bg-transparent px-4 py-3 text-sm text-ivory focus:border-olive focus:outline-none" />
            </label>
            <label className="flex flex-col gap-2 sm:col-span-1">
              <span className="font-serif text-[10px] tracking-[0.3em] text-ivory/50">COMPANY</span>
              <input className="rounded-lg border border-ivory/15 bg-transparent px-4 py-3 text-sm text-ivory focus:border-olive focus:outline-none" />
            </label>
            <label className="flex flex-col gap-2 sm:col-span-1">
              <span className="font-serif text-[10px] tracking-[0.3em] text-ivory/50">COUNTRY</span>
              <input className="rounded-lg border border-ivory/15 bg-transparent px-4 py-3 text-sm text-ivory focus:border-olive focus:outline-none" />
            </label>
            <label className="flex flex-col gap-2 sm:col-span-2">
              <span className="font-serif text-[10px] tracking-[0.3em] text-ivory/50">PRODUCT INTEREST</span>
              <input
                readOnly
                value={c.name}
                className="rounded-lg border border-olive/40 bg-olive/10 px-4 py-3 text-sm text-ivory focus:outline-none"
              />
            </label>
            <label className="flex flex-col gap-2 sm:col-span-2">
              <span className="font-serif text-[10px] tracking-[0.3em] text-ivory/50">MESSAGE / VOLUME</span>
              <textarea rows={4} placeholder="Target grade, monthly volume, delivery port…" className="resize-none rounded-lg border border-ivory/15 bg-transparent px-4 py-3 text-sm text-ivory focus:border-olive focus:outline-none" />
            </label>
            <div className="sm:col-span-2">
              <button
                type="submit"
                className="inline-flex items-center gap-3 rounded-full bg-olive px-7 py-4 text-xs tracking-[0.3em] text-charcoal transition-colors hover:bg-champagne"
              >
                SEND REQUEST <Send className="h-4 w-4" />
              </button>
            </div>
          </form>
        )}
      </div>
    </section>
  );
}

// ---------- Related ----------
function RelatedSection({ related }: { related: DFCategory[] }) {
  if (related.length === 0) return null;
  return (
    <section className="bg-ivory py-24 sm:py-32">
      <div className="mx-auto max-w-[1400px] px-6 sm:px-10">
        <SectionHeader eyebrow="Related Categories" title="You may also be interested in." />
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {related.map((r) => (
            <Link
              key={r.slug}
              to="/products/$slug"
              params={{ slug: r.slug }}
              className="group flex flex-col overflow-hidden rounded-3xl border border-charcoal/10 bg-card transition-all hover:-translate-y-1 hover:shadow-[0_30px_80px_-40px_rgba(16,18,20,0.35)]"
            >
              <div className="relative aspect-[4/3] overflow-hidden">
                <img src={r.image} alt={r.name} loading="lazy" className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105" />
                <div className="absolute left-4 top-4 rounded-full bg-ivory/90 px-3 py-1 font-serif text-[10px] tracking-[0.25em] text-charcoal backdrop-blur">
                  {r.family.toUpperCase()}
                </div>
              </div>
              <div className="flex flex-1 flex-col p-6">
                <h3 className="font-serif text-2xl text-charcoal">{r.name}</h3>
                <p className="mt-3 line-clamp-2 text-sm text-charcoal/60">{r.short}</p>
                <div className="mt-6 inline-flex items-center gap-2 font-serif text-[10px] tracking-[0.3em] text-forest">
                  VIEW CATEGORY <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

// Re-exported convenience (not currently used but useful for import ergonomics)
export const _all = dehydratedFoodCategories;