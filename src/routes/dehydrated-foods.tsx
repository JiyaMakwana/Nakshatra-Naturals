import { createFileRoute, Link } from "@tanstack/react-router";
import {
  useEffect,
  useRef,
  useState,
  type MouseEvent as ReactMouseEvent,
  type ReactNode,
} from "react";
import {
  AnimatePresence,
  motion,
  useMotionValue,
  useScroll,
  useSpring,
  useTransform,
  type Variants,
} from "framer-motion";
import Lenis from "lenis";

import logoAsset from "@/assets/nakshatra-logo.jpeg.asset.json";
import heroImg from "@/assets/df-hero.jpg";
import farmImg from "@/assets/df-farm.jpg";
import mfgImg from "@/assets/df-manufacturing.jpg";
import qualityImg from "@/assets/df-quality.jpg";
import applicationsImg from "@/assets/df-applications.jpg";
import { dehydratedFoodCategories } from "@/data/dehydrated-food-products";

export const Route = createFileRoute("/dehydrated-foods")({
  head: () => ({
    meta: [
      {
        title:
          "Dehydrated Vegetables & Food Ingredients Manufacturer | Nakshatra Natural",
      },
      {
        name: "description",
        content:
          "Nakshatra Natural is a global manufacturer, supplier and exporter of premium dehydrated onion, garlic, vegetables, herbs and spice ingredients — engineered for food, seasoning and export industries worldwide.",
      },
      {
        property: "og:title",
        content:
          "Dehydrated Vegetables & Food Ingredients Manufacturer | Nakshatra Natural",
      },
      {
        property: "og:description",
        content:
          "Premium dehydrated onion, garlic, vegetables and herbs. Farm-selected, precision-processed, exported to 40+ countries.",
      },
      { property: "og:type", content: "website" },
      {
        property: "og:url",
        content: "https://nakshatra-gateway-hub.lovable.app/dehydrated-foods",
      },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [
      {
        rel: "canonical",
        href: "https://nakshatra-gateway-hub.lovable.app/dehydrated-foods",
      },
    ],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "Organization",
          name: "Nakshatra Natural — Dehydrated Foods Division",
          url: "https://nakshatra-gateway-hub.lovable.app/dehydrated-foods",
          description:
            "Global manufacturer, supplier and exporter of dehydrated onion, garlic, vegetables, herbs and spice ingredients.",
          areaServed: "Worldwide",
          makesOffer: [
            { "@type": "Offer", name: "Dehydrated Onion" },
            { "@type": "Offer", name: "Dehydrated Garlic" },
            { "@type": "Offer", name: "Dehydrated Vegetables" },
            { "@type": "Offer", name: "Dehydrated Herbs" },
            { "@type": "Offer", name: "Spice Ingredients" },
          ],
        }),
      },
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: [
            {
              "@type": "Question",
              name: "What are dehydrated vegetables?",
              acceptedAnswer: {
                "@type": "Answer",
                text: "Dehydrated vegetables are fresh vegetables with their moisture removed under controlled conditions, preserving flavour, colour and nutrition for extended shelf life.",
              },
            },
            {
              "@type": "Question",
              name: "How are your dehydrated products manufactured?",
              acceptedAnswer: {
                "@type": "Answer",
                text: "Farm-selected produce is cleaned, sorted, cut and dried using controlled hot-air dehydration, then inspected, milled to spec and packed for global export.",
              },
            },
            {
              "@type": "Question",
              name: "What is the shelf life of dehydrated foods?",
              acceptedAnswer: {
                "@type": "Answer",
                text: "In sealed, moisture-barrier packaging our dehydrated vegetables and herbs maintain quality for 18–24 months from date of manufacture.",
              },
            },
            {
              "@type": "Question",
              name: "Do you export internationally and offer bulk supply?",
              acceptedAnswer: {
                "@type": "Answer",
                text: "Yes — we supply food manufacturers, seasoning houses and retailers across 40+ countries with container-load and custom-packed quantities.",
              },
            },
          ],
        }),
      },
    ],
  }),
  component: DehydratedFoodsPage,
});

// ---------- Design-system primitives ----------
function Magnetic({
  children,
  strength = 0.3,
  className,
}: {
  children: ReactNode;
  strength?: number;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const sx = useSpring(x, { damping: 15, stiffness: 200, mass: 0.3 });
  const sy = useSpring(y, { damping: 15, stiffness: 200, mass: 0.3 });
  const onMove = (e: ReactMouseEvent<HTMLDivElement>) => {
    const el = ref.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    x.set((e.clientX - (r.left + r.width / 2)) * strength);
    y.set((e.clientY - (r.top + r.height / 2)) * strength);
  };
  const reset = () => {
    x.set(0);
    y.set(0);
  };
  return (
    <motion.div
      ref={ref}
      onMouseMove={onMove}
      onMouseLeave={reset}
      style={{ x: sx, y: sy }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

const wordReveal: Variants = {
  hidden: { y: "110%" },
  visible: (i: number) => ({
    y: "0%",
    transition: { delay: 0.05 * i, duration: 0.9, ease: [0.22, 1, 0.36, 1] },
  }),
};

function RevealHeading({
  text,
  className,
  as = "h2",
}: {
  text: string;
  className?: string;
  as?: "h1" | "h2" | "h3";
}) {
  const Tag = as as any;
  const words = text.split(" ");
  return (
    <Tag className={className}>
      {words.map((w, i) => (
        <span key={i} className="mr-[0.25em] inline-block overflow-hidden align-bottom">
          <motion.span
            className="inline-block"
            custom={i}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-10%" }}
            variants={wordReveal}
          >
            {w}
          </motion.span>
        </span>
      ))}
    </Tag>
  );
}

function AmbientCursor() {
  const x = useMotionValue(-500);
  const y = useMotionValue(-500);
  const sx = useSpring(x, { damping: 30, stiffness: 200, mass: 0.4 });
  const sy = useSpring(y, { damping: 30, stiffness: 200, mass: 0.4 });
  useEffect(() => {
    const move = (e: MouseEvent) => {
      x.set(e.clientX);
      y.set(e.clientY);
    };
    window.addEventListener("mousemove", move);
    return () => window.removeEventListener("mousemove", move);
  }, [x, y]);
  return (
    <motion.div
      aria-hidden
      className="pointer-events-none fixed left-0 top-0 z-[60] hidden h-[520px] w-[520px] -translate-x-1/2 -translate-y-1/2 rounded-full md:block"
      style={{
        x: sx,
        y: sy,
        background:
          "radial-gradient(circle, color-mix(in oklab, var(--color-olive) 22%, transparent) 0%, transparent 65%)",
        mixBlendMode: "multiply",
      }}
    />
  );
}

// ---------- Nav / Footer ----------
function Nav() {
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  return (
    <motion.header
      initial={{ y: -30, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.9, delay: 0.15 }}
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${scrolled ? "backdrop-blur-xl" : ""}`}
      style={{
        backgroundColor: scrolled
          ? "color-mix(in oklab, var(--color-ivory) 82%, transparent)"
          : "color-mix(in oklab, var(--color-ivory) 40%, transparent)",
        borderBottom: scrolled
          ? "1px solid color-mix(in oklab, var(--color-charcoal) 8%, transparent)"
          : "1px solid transparent",
      }}
    >
      <div className="mx-auto flex max-w-[1400px] items-center justify-between px-6 py-4 sm:px-10">
        <Link to="/" className="flex items-center gap-3">
          <img src={logoAsset.url} alt="Nakshatra Natural" className="h-7 w-auto sm:h-8" />
        </Link>
        <nav className="hidden items-center gap-8 font-serif text-[11px] tracking-[0.3em] text-charcoal/70 md:flex">
          <a href="#products" className="hover:text-forest">PRODUCTS</a>
          <a href="#process" className="hover:text-forest">PROCESS</a>
          <a href="#industries" className="hover:text-forest">INDUSTRIES</a>
          <a href="#global" className="hover:text-forest">GLOBAL</a>
          <a href="#contact" className="hover:text-forest">CONTACT</a>
        </nav>
        <Magnetic strength={0.3}>
          <a
            href="#contact"
            className="hidden rounded-full bg-forest px-5 py-2.5 text-[11px] tracking-[0.25em] text-ivory transition-colors hover:bg-charcoal sm:inline-block"
          >
            REQUEST QUOTE
          </a>
        </Magnetic>
      </div>
    </motion.header>
  );
}

function Footer() {
  return (
    <footer className="border-t border-charcoal/10 bg-ivory px-6 py-14 sm:px-10">
      <div className="mx-auto grid max-w-[1400px] gap-10 md:grid-cols-4">
        <div>
          <img src={logoAsset.url} alt="Nakshatra Natural" className="h-8 w-auto" />
          <p className="mt-4 max-w-xs text-sm leading-relaxed text-charcoal/60">
            Global manufacturer of premium dehydrated food ingredients — crafted with precision, quality and sustainability.
          </p>
        </div>
        <div>
          <div className="font-serif text-[10px] tracking-[0.3em] text-charcoal/50">EXPLORE</div>
          <ul className="mt-4 space-y-2 text-sm text-charcoal/80">
            <li><a href="#products" className="hover:text-forest">Product Categories</a></li>
            <li><a href="#process" className="hover:text-forest">Manufacturing</a></li>
            <li><a href="#quality" className="hover:text-forest">Quality Assurance</a></li>
            <li><a href="#global" className="hover:text-forest">Global Presence</a></li>
          </ul>
        </div>
        <div>
          <div className="font-serif text-[10px] tracking-[0.3em] text-charcoal/50">CONTACT</div>
          <ul className="mt-4 space-y-2 text-sm text-charcoal/80">
            <li>hello@nakshatranatural.com</li>
            <li>+91 00000 00000</li>
            <li>Ahmedabad, Gujarat, India</li>
          </ul>
        </div>
        <div>
          <div className="font-serif text-[10px] tracking-[0.3em] text-charcoal/50">COMPLIANCE</div>
          <ul className="mt-4 space-y-2 text-sm text-charcoal/80">
            <li>FSSAI · ISO 22000 · HACCP · BRC</li>
            <li>Halal · Kosher · GMP</li>
            <li>FDA · EU · JECFA aligned</li>
          </ul>
        </div>
      </div>
      <div className="mx-auto mt-10 flex max-w-[1400px] flex-col items-start justify-between gap-3 border-t border-charcoal/10 pt-6 text-xs text-charcoal/50 sm:flex-row">
        <span>© {new Date().getFullYear()} Nakshatra Natural. All rights reserved.</span>
        <span className="font-serif tracking-[0.3em]">PRESERVING NATURE · DELIVERING FRESHNESS</span>
      </div>
    </footer>
  );
}

// ---------- Hero ----------
function Hero() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], [0, 180]);
  const opacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);
  const scale = useTransform(scrollYProgress, [0, 1], [1.05, 1.15]);

  return (
    <section ref={ref} className="relative h-[100svh] w-full overflow-hidden bg-ivory grain-overlay">
      <motion.div className="absolute inset-0" style={{ scale }}>
        <img
          src={heroImg}
          alt="Fresh vegetables, herbs and dehydrated ingredients"
          className="h-full w-full object-cover"
        />
        <div
          aria-hidden
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(180deg, color-mix(in oklab, var(--color-ivory) 60%, transparent) 0%, transparent 30%, color-mix(in oklab, var(--color-charcoal) 55%, transparent) 100%)",
          }}
        />
      </motion.div>

      <motion.div
        style={{ y, opacity }}
        className="relative z-10 mx-auto flex h-full max-w-[1400px] flex-col justify-between px-6 pb-12 pt-28 sm:px-10 sm:pt-32"
      >
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6, duration: 0.9 }}
          className="flex items-center gap-3 font-serif text-[13px] tracking-[0.35em] text-forest"
        >
          <span className="h-px w-8 bg-forest/50" />
          DIVISION 02 · DEHYDRATED FOODS
        </motion.div>

        {/* <div className="max-w-[22ch]"> */}
          <RevealHeading
            as="h1"
            text="Preserving Nature. Delivering Freshness Worldwide."
            className="text-balance text-[clamp(2.4rem,6.6vw,6rem)] font-light leading-[0.98] tracking-[-0.02em] text-ivory drop-shadow-[0_2px_20px_rgba(0,0,0,0.25)]"
          />
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.2, duration: 0.9 }}
            className="mt-8 max-w-xl font-serif text-lg italic leading-relaxed text-ivory/85 sm:text-xl"
          >
            Premium dehydrated food ingredients crafted with precision, quality and sustainability for the world&rsquo;s food industries.
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.5, duration: 0.9 }}
            className="mt-10 flex flex-wrap items-center gap-4"
          >
              <a
                href="#products"
                className="group inline-flex items-center gap-4 rounded-full bg-champagne px-8 py-4 text-sm tracking-[0.2em] text-charcoal transition-colors hover:bg-ivory"
              >
                EXPLORE PRODUCTS
                <span className="inline-block transition-transform duration-500 group-hover:translate-x-1">→</span>
              </a>
              <a
                href="#contact"
                className="inline-flex items-center gap-4 rounded-full border border-ivory/40 bg-ivory/5 px-8 py-4 text-sm tracking-[0.2em] text-ivory backdrop-blur-md transition-colors hover:border-champagne hover:text-champagne"
              >
                CONTACT SALES
              </a>
          </motion.div>
        {/* </div> */}

      </motion.div>
    </section>
  );
}

// ---------- Marquee ----------
function Marquee() {
  const items = [
    "Dehydrated Onion", "Dehydrated Garlic", "Vegetable Flakes",
    "Herb Blends", "Spice Ingredients", "Tomato Powder",
    "Custom Formulations", "Global Export", "ISO · HACCP · BRC",
  ];
  return (
    <div className="border-y border-charcoal/10 bg-ivory py-6 overflow-hidden">
      <motion.div
        className="flex gap-16 whitespace-nowrap font-serif text-sm tracking-[0.3em] text-charcoal/60"
        animate={{ x: ["0%", "-50%"] }}
        transition={{ duration: 40, repeat: Infinity, ease: "linear" }}
      >
        {[...items, ...items, ...items].map((it, i) => (
          <span key={i} className="flex items-center gap-16">
            {it}
            <span className="inline-block h-1 w-1 rounded-full bg-olive" />
          </span>
        ))}
      </motion.div>
    </div>
  );
}

// ---------- About ----------
function About() {
  return (
    <section id="about" className="relative bg-ivory px-6 py-28 sm:px-10 sm:py-36 grain-overlay">
      <div className="mx-auto grid max-w-[1400px] gap-16 md:grid-cols-12">
        <div className="md:col-span-5">
          <div className="font-serif text-[11px] tracking-[0.35em] text-forest/70">01 — OUR STORY</div>
          <RevealHeading
            text="From fertile fields to the world's most demanding kitchens."
            className="mt-6 text-balance text-[clamp(2rem,4vw,3.6rem)] font-light leading-[1.02] tracking-[-0.01em] text-charcoal"
          />
        </div>
        <div className="md:col-span-6 md:col-start-7 space-y-6 text-lg leading-relaxed text-charcoal/75">
          <motion.p initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.9 }}>
            Nakshatra Natural&rsquo;s Dehydrated Foods division exists to preserve the essence of nature — capturing peak-season vegetables and herbs at their freshest, then transforming them into ingredients of exceptional purity and shelf stability.
          </motion.p>
          <motion.p initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.9, delay: 0.1 }}>
            Every batch is a partnership between careful farming, scientific precision and generations of craft — engineered for food manufacturers, seasoning houses and culinary brands who refuse to compromise.
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.9, delay: 0.2 }}
            className="grid grid-cols-3 gap-6 pt-4"
          >
            {[
              { k: "MISSION", v: "Preserve. Elevate. Deliver." },
              { k: "VISION", v: "The world&rsquo;s trusted dehydration house." },
              { k: "VALUES", v: "Purity · Precision · Partnership." },
            ].map((c) => (
              <div key={c.k} className="border-l border-olive/40 pl-4">
                <div className="font-serif text-[10px] tracking-[0.3em] text-forest/60">{c.k}</div>
                <div
                  className="mt-2 text-sm text-charcoal/80"
                  dangerouslySetInnerHTML={{ __html: c.v }}
                />
              </div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}

// ---------- Why us (metrics + cards) ----------
function WhyUs() {
  const cards = [
    { n: "01", t: "Farm-Selected Sourcing", d: "Long-term partnerships with growers across India&rsquo;s most fertile belts." },
    { n: "02", t: "Precision Dehydration", d: "Multi-stage hot-air drying protects color, flavor and micronutrients." },
    { n: "03", t: "Global Food Safety", d: "ISO 22000, HACCP, BRC and FSSAI systems across every touch-point." },
    { n: "04", t: "Consistent Supply", d: "Year-round availability backed by strategic inventory and logistics." },
    { n: "05", t: "Custom Packaging", d: "Retail sachets, bulk bags, food-service tins — engineered to your spec." },
    { n: "06", t: "Sustainable Practice", d: "Water-lean processing, biomass energy and eco packaging systems." },
  ];
  const stats = [
    { v: "25+", l: "Years of Expertise" },
    { v: "40+", l: "Countries Served" },
    { v: "60+", l: "Products & Grades" },
    { v: "10K+", l: "Metric Tons / Year" },
  ];
  return (
    <section className="bg-forest px-6 py-28 text-ivory sm:px-10 sm:py-36 grain-overlay">
      <div className="mx-auto max-w-[1400px]">
        <div className="flex flex-col justify-between gap-8 md:flex-row md:items-end">
          <div>
            <div className="font-serif text-[11px] tracking-[0.35em] text-champagne/80">02 — WHY NAKSHATRA</div>
            <RevealHeading
              text="Engineered for the world's most demanding food brands."
              className="mt-6 max-w-[18ch] text-balance text-[clamp(2rem,4.2vw,3.8rem)] font-light leading-[1.02] tracking-[-0.01em]"
            />
          </div>
          <p className="max-w-md font-serif text-lg italic text-ivory/70">
            Ten disciplines. One standard. Every gram accountable — from field to formulation.
          </p>
        </div>

        <div className="mt-16 grid grid-cols-2 gap-8 border-y border-ivory/15 py-10 md:grid-cols-4">
          {stats.map((s, i) => (
            <motion.div
              key={s.l}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: i * 0.08 }}
            >
              <div className="text-4xl font-light text-champagne sm:text-5xl">{s.v}</div>
              <div className="mt-2 font-serif text-[11px] tracking-[0.3em] text-ivory/60">{s.l}</div>
            </motion.div>
          ))}
        </div>

        <div className="mt-16 grid gap-px overflow-hidden rounded-2xl bg-ivory/10 md:grid-cols-3">
          {cards.map((c, i) => (
            <motion.div
              key={c.n}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-10%" }}
              transition={{ duration: 0.8, delay: (i % 3) * 0.08 }}
              className="group relative bg-forest p-8 transition-colors duration-500 hover:bg-charcoal"
            >
              <div className="font-serif text-[11px] tracking-[0.3em] text-champagne/70">{c.n}</div>
              <div className="mt-4 text-2xl font-light">{c.t}</div>
              <p
                className="mt-3 text-sm leading-relaxed text-ivory/65"
                dangerouslySetInnerHTML={{ __html: c.d }}
              />
              <motion.div
                aria-hidden
                className="absolute inset-x-8 bottom-6 h-px origin-left bg-champagne/50"
                initial={{ scaleX: 0 }}
                whileInView={{ scaleX: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.9, delay: 0.3 + (i % 3) * 0.08 }}
              />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ---------- Products ----------
// ---------- Products (each category = independent landing page) ----------
function Products() {
  const [filter, setFilter] = useState<string>("All");
  const families = ["All", ...Array.from(new Set(dehydratedFoodCategories.map((c) => c.family)))];
  const list = filter === "All"
    ? dehydratedFoodCategories
    : dehydratedFoodCategories.filter((c) => c.family === filter);

  return (
    <section id="products" className="bg-ivory px-6 py-28 sm:px-10 sm:py-36 grain-overlay">
      <div className="mx-auto max-w-[1400px]">
        <div className="flex flex-col justify-between gap-8 md:flex-row md:items-end">
          <div>
            <div className="font-serif text-[11px] tracking-[0.35em] text-forest/70">03 — CATALOGUE</div>
            <RevealHeading
              text="Every product family, its own landing page."
              className="mt-6 max-w-[22ch] text-balance text-[clamp(2rem,4.2vw,3.8rem)] font-light leading-[1.02] tracking-[-0.01em] text-charcoal"
            />
            <p className="mt-6 max-w-xl text-charcoal/60">
              {dehydratedFoodCategories.length} independent categories — white onion, red onion, pink onion, garlic, ginger, carrot, beetroot, cabbage, green chilli, tomato, spinach and curry leaves — each with its own variations, specs and inquiry flow.
            </p>
          </div>
          <div className="flex flex-wrap gap-2">
            {families.map((f) => (
              <button
                key={f}
                onClick={() => setFilter(f)}
                className={`rounded-full border px-4 py-2 text-[11px] tracking-[0.25em] transition-all ${
                  filter === f
                    ? "border-forest bg-forest text-ivory"
                    : "border-charcoal/15 text-charcoal/70 hover:border-forest hover:text-forest"
                }`}
              >
                {f.toUpperCase()}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          <AnimatePresence mode="popLayout">
            {list.map((c, i) => (
              <motion.div
                key={c.slug}
                layout
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.6, delay: (i % 6) * 0.05, ease: [0.22, 1, 0.36, 1] }}
              >
                <Link
                  to="/products/$slug"
                  params={{ slug: c.slug }}
                  className="group relative flex h-full flex-col overflow-hidden rounded-3xl bg-charcoal text-left"
                >
                  <div className="relative aspect-[4/5] overflow-hidden h-[35vh]">
                    <motion.img
                      src={c.image}
                      alt={c.name}
                      loading="lazy"
                      className="h-full w-full object-cover"
                      initial={{ scale: 1.02 }}
                      whileHover={{ scale: 1.08 }}
                      transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
                    />
                    <div
                      aria-hidden
                      className="absolute inset-0"
                      style={{
                        background:
                          "linear-gradient(180deg, transparent 40%, color-mix(in oklab, var(--color-charcoal) 90%, transparent) 100%)",
                      }}
                    />
                    <div className="absolute left-5 top-5 rounded-full border border-ivory/30 bg-ivory/10 px-3 py-1 font-serif text-[10px] tracking-[0.3em] text-ivory backdrop-blur">
                      {c.family.toUpperCase()}
                    </div>
                    <div className="absolute right-5 top-5 rounded-full bg-ivory/90 px-3 py-1 font-serif text-[10px] tracking-[0.25em] text-charcoal backdrop-blur">
                      {c.variants.length} VARIATIONS
                    </div>
                    <div className="absolute inset-x-5 bottom-5">
                      <div className="text-2xl font-light text-ivory sm:text-3xl">{c.name}</div>
                      <div className="mt-2 flex flex-wrap gap-1.5">
                        {c.cuts.slice(0, 4).map((f) => (
                          <span
                            key={f}
                            className="rounded-full bg-ivory/10 px-2.5 py-1 text-[10px] tracking-[0.2em] text-ivory/80"
                          >
                            {f.toUpperCase()}
                          </span>
                        ))}
                      </div>
                    </div>
                    <motion.span
                      aria-hidden
                      className="pointer-events-none absolute inset-y-0 -left-1/3 w-1/3 skew-x-[-18deg]"
                      style={{
                        background:
                          "linear-gradient(90deg, transparent, color-mix(in oklab, white 25%, transparent), transparent)",
                      }}
                      initial={{ x: "-40%" }}
                      whileHover={{ x: "420%" }}
                      transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
                    />
                  </div>
                  <div className="flex items-center justify-between p-3.5">
                    <span className="font-serif text-[11px] tracking-[0.3em] text-ivory/60">
                      EXPLORE CATEGORY
                    </span>
                    <span className="text-ivory transition-transform duration-500 group-hover:translate-x-1">→</span>
                  </div>
                </Link>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

        <div className="mt-16 flex justify-center">
          <Link
            to="/dehydrated-foods/products"
            className="inline-flex items-center gap-3 rounded-full border border-charcoal/15 px-7 py-4 text-xs tracking-[0.3em] text-charcoal hover:border-forest hover:text-forest"
          >
            VIEW FULL CATALOGUE →
          </Link>
        </div>
      </div>
    </section>
  );
}


// ---------- Process (Farm to Factory) ----------
function Process() {
  const steps = [
    {
      n: "01",
      t: "Farm Selection",
      d: "Contract farming with vetted growers across peak-yield regions.",
    },
    {
      n: "02",
      t: "Cleaning",
      d: "Multi-stage washing, air-jet cleaning and metal detection.",
    },
    {
      n: "03",
      t: "Sorting",
      d: "Optical and manual sorting to a defined color and size specification.",
    },
    {
      n: "04",
      t: "Cutting",
      d: "Precision knife-cutting into flakes, dice or granules per grade.",
    },
    {
      n: "05",
      t: "Dehydration",
      d: "Controlled hot-air drying that locks in flavor, aroma and nutrition.",
    },
    {
      n: "06",
      t: "Quality Inspection",
      d: "Moisture, microbial, particle-size and sensory validation.",
    },
    {
      n: "07",
      t: "Packaging",
      d: "Moisture-barrier laminates, nitrogen flush and tamper-evident seals.",
    },
    {
      n: "08",
      t: "Global Export",
      d: "Container-load logistics with full traceability documentation.",
    },
  ];

  return (
    <section
      id="process"
      className="relative overflow-hidden bg-charcoal px-6 py-20 text-ivory sm:px-10 sm:py-36 grain-overlay"
    >
      {/* Background */}
      <div aria-hidden className="absolute inset-0 opacity-30">
        <img src={mfgImg} alt="" className="h-full w-full object-cover" />
        <div className="absolute inset-0 bg-charcoal/70" />
      </div>

      <div className="relative mx-auto max-w-[1400px]">
        {/* Heading */}
        <div className="text-left">
          <div className="font-serif text-[11px] tracking-[0.35em] text-champagne/80">
            04 — FARM TO FACTORY
          </div>

          <RevealHeading
            text="Eight disciplined steps, from soil to shipping container."
            className="mx-auto mt-6 max-w-[18ch] text-balance text-[clamp(2rem,4.2vw,3.8rem)] font-light leading-[1.02] tracking-[-0.01em]"
          />
        </div>

        {/* Steps */}
        <div className="mx-auto mt-2 grid max-w-5xl gap-x-26 gap-y-10 md:grid-cols-2">
          {steps.map((s, i) => (
            <motion.div
              key={s.n}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-10%" }}
              transition={{
                duration: 0.9,
                delay: (i % 2) * 0.1,
              }}
              className="relative flex gap-6 border-l border-champagne/30 pl-8"
            >
              <motion.span
                aria-hidden
                className="absolute -left-[9px] top-2 h-4 w-4 rounded-full bg-champagne"
                initial={{ scale: 0 }}
                whileInView={{ scale: 1 }}
                viewport={{ once: true }}
                transition={{
                  duration: 0.5,
                  delay: 0.2 + (i % 2) * 0.1,
                }}
              />

              <div>
                <div className="font-serif text-[11px] tracking-[0.35em] text-champagne/80">
                  STEP {s.n}
                </div>

                <div className="mt-2 text-2xl font-light">{s.t}</div>

                <p className="mt-3 max-w-md text-sm leading-relaxed text-ivory/65">
                  {s.d}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ---------- Quality ----------
function Quality() {
  const metrics = [
    { v: "≤ 6%", l: "Moisture Content" },
    { v: "100%", l: "Batch Traceability" },
    { v: "24 hr", l: "QC Turnaround" },
    { v: "Zero", l: "Adulteration Tolerance" },
  ];
  return (
    <section id="quality" className="bg-ivory px-6 py-28 sm:px-10 sm:py-36 grain-overlay">
      <div className="mx-auto grid max-w-[1400px] items-center gap-16 md:grid-cols-12">
        <motion.div
          initial={{ opacity: 0, x: -40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-15%" }}
          transition={{ duration: 1 }}
          className="relative md:col-span-6 overflow-hidden rounded-3xl"
        >
          <img
            src={qualityImg}
            alt="Laboratory testing of dehydrated ingredients"
            className="aspect-[4/5] w-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-charcoal/40 via-transparent" />
        </motion.div>
        <div className="md:col-span-6">
          <div className="font-serif text-[11px] tracking-[0.35em] text-forest/70">05 — QUALITY ASSURANCE</div>
          <RevealHeading
            text="Every batch, laboratory-verified. Every shipment, fully traceable."
            className="mt-6 text-balance text-[clamp(2rem,4vw,3.4rem)] font-light leading-[1.02] tracking-[-0.01em] text-charcoal"
          />
          <p className="mt-1 max-w-lg leading-relaxed text-charcoal/70">
            Our in-house laboratory validates moisture, microbial load, particle size, colour, aroma and pesticide residue on every incoming and outgoing batch — aligned with international food safety standards.
          </p>
          <div className="mt-10 grid grid-cols-2 gap-4">
            {metrics.map((m) => (
              <div key={m.l} className="border-t border-charcoal/15 pt-4">
                <div className="text-4xl font-light text-forest">{m.v}</div>
                <div className="mt-2 font-serif text-[11px] tracking-[0.3em] text-charcoal/60">{m.l}</div>
              </div>
            ))}
          </div>
          <div className="mt-10 flex flex-wrap gap-2">
            {["ISO 22000", "HACCP", "FSSAI", "GMP", "BRC", "HALAL", "KOSHER", "FDA"].map((c) => (
              <span
                key={c}
                className="rounded-full border border-forest/20 bg-forest/5 px-3 py-1.5 text-[10px] tracking-[0.3em] text-forest"
              >
                {c}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

// ---------- Global Presence ----------
function Global() {
  const dots = Array.from({ length: 220 }, (_, i) => i);
  return (
    <section id="global" className="relative overflow-hidden bg-forest px-6 py-28 text-ivory sm:px-10 sm:py-36 grain-overlay">
      <div className="mx-auto max-w-[1400px]">
        <div className="flex flex-col justify-between gap-8 md:flex-row md:items-end">
          <div>
            <div className="font-serif text-[11px] tracking-[0.35em] text-champagne/80">06 — GLOBAL PRESENCE</div>
            <RevealHeading
              text="Trusted across six continents."
              className="mt-6 max-w-[16ch] text-balance text-[clamp(2rem,4.2vw,3.8rem)] font-light leading-[1.02] tracking-[-0.01em]"
            />
          </div>
          <div className="grid grid-cols-3 gap-8">
            {[
              { v: "40+", l: "Countries" },
              { v: "500+", l: "Clients" },
              { v: "10K+", l: "MT / Year" },
            ].map((s) => (
              <div key={s.l}>
                <div className="text-3xl font-light text-champagne sm:text-4xl">{s.v}</div>
                <div className="mt-2 font-serif text-[10px] tracking-[0.3em] text-ivory/60">{s.l}</div>
              </div>
            ))}
          </div>
        </div>

        <div className="relative mt-16 aspect-[16/8] w-full overflow-hidden rounded-3xl border border-ivory/10 bg-forest/60">
          <div className="absolute inset-0 grid grid-cols-[repeat(22,1fr)] grid-rows-[repeat(10,1fr)] gap-2 p-8">
            {dots.map((i) => {
              const active = [12, 34, 45, 58, 77, 89, 112, 134, 156, 178, 190, 201].includes(i);
              return (
                <motion.span
                  key={i}
                  className="h-1.5 w-1.5 rounded-full"
                  style={{
                    backgroundColor: active ? "var(--color-champagne)" : "color-mix(in oklab, var(--color-ivory) 20%, transparent)",
                  }}
                  animate={active ? { opacity: [0.3, 1, 0.3], scale: [1, 1.6, 1] } : {}}
                  transition={{ duration: 2 + (i % 4), repeat: Infinity, ease: "easeInOut" }}
                />
              );
            })}
          </div>
          <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_40%,color-mix(in_oklab,var(--color-forest)_70%,transparent)_100%)]" />
        </div>

        <div className="mt-10 flex flex-wrap gap-x-8 gap-y-3 font-serif text-sm text-ivory/70">
          {["North America", "Latin America", "Europe", "Middle East", "Africa", "South-East Asia", "Oceania"].map((r) => (
            <span key={r} className="flex items-center gap-2">
              <span className="h-1.5 w-1.5 rounded-full bg-champagne" />
              {r}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}

// ---------- Industries ----------
function Industries() {
  const items = [
    { t: "Food Processing", d: "Bulk ingredients for ready meals and industrial kitchens." },
    { t: "Ready-to-Eat Meals", d: "Rehydratable vegetables for instant and shelf-stable formats." },
    { t: "Seasoning Manufacturers", d: "Carrier-friendly powders and free-flowing granules." },
    { t: "Snacks & Instant Foods", d: "Consistent flavor loading and vivid natural colour." },
    { t: "Sauces & Condiments", d: "Umami-rich tomato, garlic and herb concentrates." },
    { t: "Hotels & Restaurants", d: "Chef-grade herbs, blends and vegetable ingredients." },
    { t: "Retail Packaging", d: "Private-label ready ingredients in consumer formats." },
    { t: "Nutraceuticals & Wellness", d: "Clean-label botanicals and functional food bases." },
  ];
  return (
    <section id="industries" className="bg-ivory px-6 py-28 sm:px-10 sm:py-36 grain-overlay">
      <div className="mx-auto max-w-[1400px]">
        <div className="grid gap-16 md:grid-cols-12">
          <div className="md:col-span-5">
            <div className="font-serif text-[11px] tracking-[0.35em] text-forest/70">07 — INDUSTRIES</div>
            <RevealHeading
              text="Serving the categories that feed the world."
              className="mt-6 text-balance text-[clamp(2rem,4vw,3.4rem)] font-light leading-[1.02] tracking-[-0.01em] text-charcoal"
            />
            <p className="mt-6 max-w-md text-charcoal/70">
              From industrial ready-meal producers to boutique culinary brands, our ingredients slot seamlessly into the systems that make modern food possible.
            </p>
          </div>
          <div className="md:col-span-7 grid gap-px overflow-hidden rounded-2xl bg-charcoal/10">
            {items.map((it, i) => (
              <motion.div
                key={it.t}
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-10%" }}
                transition={{ duration: 0.7, delay: i * 0.05 }}
                className="group flex items-baseline justify-between gap-6 bg-ivory p-6 transition-colors hover:bg-champagne/20"
              >
                <div>
                  <div className="text-xl font-light text-charcoal sm:text-2xl">{it.t}</div>
                  <div className="mt-1 text-sm text-charcoal/60">{it.d}</div>
                </div>
                <span className="font-serif text-[10px] tracking-[0.3em] text-forest/70 transition-transform duration-500 group-hover:translate-x-1">
                  →
                </span>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

// ---------- Sustainability ----------
function Sustainability() {
  const pillars = [
    {
      t: "Responsible Farming",
      d: "Long-term grower partnerships with fair-price contracts.",
    },
    {
      t: "Water Conservation",
      d: "Closed-loop washing recycles up to 70% of process water.",
    },
    {
      t: "Energy Efficiency",
      d: "Biomass and solar-assisted dehydration cuts fossil-fuel load.",
    },
    {
      t: "Reduced Food Waste",
      d: "Peak-harvest processing rescues surplus and cosmetically-rejected crops.",
    },
    {
      t: "Eco Packaging",
      d: "Recyclable laminates and biodegradable bulk options.",
    },
    {
      t: "Community",
      d: "Skills training and healthcare for farming and factory communities.",
    },
  ];

  return (
    <section className="relative overflow-hidden bg-ivory px-6 py-20 sm:px-10 sm:py-20 grain-overlay">
      {/* Background */}
      {/* <div aria-hidden className="absolute inset-0 opacity-40">
        <img src={farmImg} alt="" className="h-full w-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-b from-ivory via-ivory/85 to-ivory" />
      </div> */}

      <div className="relative mx-auto max-w-[1400px]">
        {/* Heading */}
        <div className="max-w-[24ch]">
          <div className="font-serif text-[11px] tracking-[0.35em] text-forest/70">
            08 — SUSTAINABILITY
          </div>

          {/* <RevealHeading
            text="A gentler footprint, from field to finished ingredient."
            className="mt-1 mb-0 text-balance text-[clamp(2rem,4vw,3.4rem)] font-light leading-tight tracking-[-0.01em] text-charcoal"
          /> */}
        </div>

        {/* Cards */}
        <div className="mt-30 grid gap-8 md:grid-cols-3">
          {pillars.map((p, i) => (
            <motion.div
              key={p.t}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-10%" }}
              transition={{
                duration: 0.8,
                delay: (i % 3) * 0.08,
              }}
              className="rounded-2xl border border-forest/15 bg-ivory/70 p-8 backdrop-blur-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl"
            >
              <div className="h-10 w-10 rounded-full bg-forest/10 ring-1 ring-forest/20" />

              <div className="mt-4 text-xl font-light text-charcoal">
                {p.t}
              </div>

              <p className="mt-3 text-sm leading-relaxed text-charcoal/65">
                {p.d}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ---------- Applications Editorial ----------
function Applications() {
  return (
    <section className="bg-charcoal px-6 py-28 text-ivory sm:px-10 sm:py-36 grain-overlay">
      <div className="mx-auto grid max-w-[1400px] items-center gap-16 md:grid-cols-12">
        <div className="md:col-span-5">
          <div className="font-serif text-[11px] tracking-[0.35em] text-champagne/80">09 — APPLICATIONS</div>
          <RevealHeading
            text="Ingredients that disappear into extraordinary food."
            className="mt-6 text-balance text-[clamp(2rem,4vw,3.4rem)] font-light leading-[1.02] tracking-[-0.01em]"
          />
          <p className="mt-6 max-w-md text-ivory/70">
            Soups. Sauces. Snack seasonings. Ready meals. Bakery. Marinades. Meat preparations. Whichever category you build in, we&rsquo;re engineered to elevate it.
          </p>
        </div>
        <div className="md:col-span-7">
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, margin: "-10%" }}
            transition={{ duration: 1 }}
            className="overflow-hidden rounded-3xl"
          >
            <img
              src={applicationsImg}
              alt="Finished culinary applications using dehydrated ingredients"
              className="h-full w-full object-cover"
            />
          </motion.div>
        </div>
      </div>
    </section>
  );
}

// ---------- FAQ ----------
function FAQ() {
  const items = [
    { q: "What are dehydrated vegetables?", a: "Fresh vegetables with their natural moisture removed under controlled low-temperature conditions, preserving flavor, color and nutrition for extended shelf life." },
    { q: "How are your dehydrated products manufactured?", a: "Farm-selected produce is cleaned, sorted, cut and dried using controlled hot-air dehydration, then inspected, milled and packed for global export." },
    { q: "What is the shelf life?", a: "In sealed moisture-barrier packaging our dehydrated vegetables and herbs maintain quality for 18–24 months from date of manufacture." },
    { q: "How should the products be stored?", a: "Cool, dry conditions below 25°C in original sealed packaging, away from direct sunlight and strong odours." },
    { q: "Do you export internationally?", a: "Yes — we ship container-load volumes to 40+ countries with complete documentation, phytosanitary certification and full traceability." },
    { q: "What packaging options are available?", a: "From 25 kg bulk kraft bags to nitrogen-flushed retail sachets, we tailor packaging to your channel, brand and regulatory requirements." },
    { q: "Can you provide bulk and custom formulations?", a: "Absolutely. Our R&D team develops private-label blends, particle-size specifications and custom cuts against your brief." },
  ];
  const [open, setOpen] = useState<number | null>(0);
  return (
    <section className="bg-ivory px-6 py-28 sm:px-10 sm:py-36 grain-overlay">
      <div className="mx-auto max-w-[1100px]">
        <div className="text-center">
          <div className="font-serif text-[11px] tracking-[0.35em] text-forest/70">10 — FREQUENTLY ASKED</div>
          <RevealHeading
            text="What buyers and formulators ask us most."
            className="mt-6 text-balance text-[clamp(2rem,4vw,3.4rem)] font-light leading-[1.02] tracking-[-0.01em] text-charcoal"
          />
        </div>
        <div className="mt-16 divide-y divide-charcoal/10 border-y border-charcoal/10">
          {items.map((it, i) => {
            const isOpen = open === i;
            return (
              <div key={it.q}>
                <button
                  onClick={() => setOpen(isOpen ? null : i)}
                  className="flex w-full items-center justify-between gap-6 py-6 text-left"
                >
                  <span className="text-lg font-light text-charcoal sm:text-xl">{it.q}</span>
                  <motion.span
                    animate={{ rotate: isOpen ? 45 : 0 }}
                    transition={{ duration: 0.4 }}
                    className="text-2xl text-forest"
                  >
                    +
                  </motion.span>
                </button>
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                      className="overflow-hidden"
                    >
                      <p className="max-w-3xl pb-6 leading-relaxed text-charcoal/70">{it.a}</p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

// ---------- Contact ----------
function Contact() {
  const [sent, setSent] = useState(false);
  return (
    <section id="contact" className="bg-forest px-6 py-28 text-ivory sm:px-10 sm:py-36 grain-overlay">
      <div className="mx-auto grid max-w-[1400px] gap-16 md:grid-cols-12">
        <div className="md:col-span-5">
          <div className="font-serif text-[11px] tracking-[0.35em] text-champagne/80">11 — CONTACT</div>
          <RevealHeading
            text="Let's build your next ingredient specification."
            className="mt-6 text-balance text-[clamp(2rem,4vw,3.4rem)] font-light leading-[1.02] tracking-[-0.01em]"
          />
          <p className="mt-6 max-w-md text-ivory/70">
            Share a brief and our sales team will respond within one business day with a sample plan, technical documentation and pricing.
          </p>
          <div className="mt-10 space-y-4 font-serif text-sm text-ivory/80">
            <div>
              <div className="text-[10px] tracking-[0.3em] text-champagne/70">EMAIL</div>
              <div className="mt-1">sales@nakshatranatural.com</div>
            </div>
            <div>
              <div className="text-[10px] tracking-[0.3em] text-champagne/70">PHONE</div>
              <div className="mt-1">+91 00000 00000</div>
            </div>
            <div>
              <div className="text-[10px] tracking-[0.3em] text-champagne/70">HEADQUARTERS</div>
              <div className="mt-1">Ahmedabad, Gujarat, India</div>
            </div>
          </div>
        </div>
        <form
          onSubmit={(e) => {
            e.preventDefault();
            setSent(true);
          }}
          className="md:col-span-7 rounded-3xl border border-ivory/15 bg-ivory/[0.04] p-8 backdrop-blur-md sm:p-10"
        >
          <AnimatePresence mode="wait">
            {sent ? (
              <motion.div
                key="sent"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                className="py-20 text-center"
              >
                <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-champagne text-charcoal">
                  ✓
                </div>
                <div className="mt-6 text-2xl font-light">Inquiry received.</div>
                <p className="mt-3 text-ivory/70">Our team will be in touch within one business day.</p>
              </motion.div>
            ) : (
              <motion.div
                key="form"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="grid gap-6 sm:grid-cols-2"
              >
                {[
                  { l: "Full name", n: "name", type: "text" },
                  { l: "Company", n: "company", type: "text" },
                  { l: "Work email", n: "email", type: "email" },
                  { l: "Country", n: "country", type: "text" },
                ].map((f) => (
                  <label key={f.n} className="block">
                    <span className="font-serif text-[10px] tracking-[0.3em] text-champagne/70">
                      {f.l.toUpperCase()}
                    </span>
                    <input
                      required
                      type={f.type}
                      name={f.n}
                      className="mt-2 w-full border-b border-ivory/25 bg-transparent py-3 text-ivory placeholder:text-ivory/40 focus:border-champagne focus:outline-none"
                    />
                  </label>
                ))}
                <label className="block sm:col-span-2">
                  <span className="font-serif text-[10px] tracking-[0.3em] text-champagne/70">
                    PRODUCT INTEREST
                  </span>
                  <input
                    required
                    type="text"
                    name="product"
                    placeholder="e.g. dehydrated white onion granules, 500 kg trial"
                    className="mt-2 w-full border-b border-ivory/25 bg-transparent py-3 text-ivory placeholder:text-ivory/40 focus:border-champagne focus:outline-none"
                  />
                </label>
                <label className="block sm:col-span-2">
                  <span className="font-serif text-[10px] tracking-[0.3em] text-champagne/70">MESSAGE</span>
                  <textarea
                    rows={4}
                    name="message"
                    className="mt-2 w-full resize-none border-b border-ivory/25 bg-transparent py-3 text-ivory placeholder:text-ivory/40 focus:border-champagne focus:outline-none"
                  />
                </label>
                <div className="sm:col-span-2">
                    <button
                      type="submit"
                      className="inline-flex items-center gap-4 rounded-full bg-champagne px-8 py-4 text-xs tracking-[0.25em] text-charcoal transition-colors hover:bg-ivory"
                    >
                      SUBMIT INQUIRY →
                    </button> 
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </form>
      </div>
    </section>
  );
}

// ---------- Page shell ----------
function DehydratedFoodsPage() {
  useEffect(() => {
    const lenis = new Lenis({ duration: 1.2, smoothWheel: true });
    let raf = 0;
    const tick = (t: number) => {
      lenis.raf(t);
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(raf);
      lenis.destroy();
    };
  }, []);

  return (
    <div className="relative bg-ivory text-charcoal">
      <AmbientCursor />
      <Nav />
      <Hero />
      <Marquee />
      <About />
      <WhyUs />
      <Products />
      <Process />
      <Quality />
      <Global />
      <Industries />
      <Sustainability />
      <Applications />
      <FAQ />
      <Contact />
      <Footer />
    </div>
  );
}
