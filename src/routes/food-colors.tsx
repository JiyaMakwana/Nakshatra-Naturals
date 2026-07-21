// // // import { createFileRoute, Link } from "@tanstack/react-router";
// // // import {
// // //   useEffect,
// // //   useMemo,
// // //   useRef,
// // //   useState,
// // //   type MouseEvent as ReactMouseEvent,
// // // } from "react";
// // // import {
// // //   AnimatePresence,
// // //   motion,
// // //   useMotionValue,
// // //   useReducedMotion,
// // //   useScroll,
// // //   useSpring,
// // //   useTransform,
// // //   type Variants,
// // // } from "framer-motion";
// // // import Lenis from "lenis";

// // // import logoAsset from "@/assets/images/SVG/mainlogo.svg";
// // // import logoAssetName from "@/assets/images/PNG/Black-version.png";
// // // import logoAssetNames from "@/assets/images/PNG/Primary-Color-version.png";
// // // import heroImg from "@/assets/fc-hero.jpg";
// // // import naturalImg from "@/assets/fc-natural.jpg";
// // // import syntheticImg from "@/assets/fc-synthetic.jpg";
// // // import manufacturingImg from "@/assets/fc-manufacturing.jpg";
// // // import rndImg from "@/assets/fc-rnd.jpg";
// // // import applicationsImg from "@/assets/fc-applications.jpg";
// // // import qualityImg from "@/assets/fc-quality.jpg";
// // // import ingredientsImg from "@/assets/fc-ingredients.jpg";

// // // export const Route = createFileRoute("/food-colors")({
// // //   head: () => ({
// // //     meta: [
// // //       { title: "Food Colours Manufacturer & Global Supplier | Nakshatra Natural" },
// // //       {
// // //         name: "description",
// // //         content:
// // //           "Nakshatra Natural is a global manufacturer, exporter and supplier of premium natural and synthetic food colours. Powders, liquids and coloring solutions engineered for bakery, confectionery, dairy, beverages, nutraceuticals and more.",
// // //       },
// // //       { property: "og:title", content: "Food Colours Manufacturer & Global Supplier | Nakshatra Natural" },
// // //       {
// // //         property: "og:description",
// // //         content:
// // //           "Premium natural and synthetic food colour solutions. Manufactured in India, trusted across 40+ countries for consistency, purity and precision.",
// // //       },
// // //       { property: "og:type", content: "website" },
// // //       { property: "og:url", content: "https://nakshatra-gateway-hub.lovable.app/food-colors" },
// // //       { name: "twitter:card", content: "summary_large_image" },
// // //     ],
// // //     links: [
// // //       { rel: "canonical", href: "https://nakshatra-gateway-hub.lovable.app/food-colors" },
// // //     ],
// // //     scripts: [
// // //       {
// // //         type: "application/ld+json",
// // //         children: JSON.stringify({
// // //           "@context": "https://schema.org",
// // //           "@type": "Organization",
// // //           name: "Nakshatra Natural — Food Colours Division",
// // //           url: "https://nakshatra-gateway-hub.lovable.app/food-colors",
// // //           description:
// // //             "Global manufacturer, exporter and supplier of natural and synthetic food colours, powders, liquids and coloring solutions.",
// // //           areaServed: "Worldwide",
// // //           makesOffer: [
// // //             { "@type": "Offer", name: "Natural Food Colours" },
// // //             { "@type": "Offer", name: "Synthetic Food Colours" },
// // //             { "@type": "Offer", name: "Lake Colours" },
// // //             { "@type": "Offer", name: "Liquid Food Colours" },
// // //             { "@type": "Offer", name: "Blended Coloring Solutions" },
// // //           ],
// // //         }),
// // //       },
// // //     ],
// // //   }),
// // //   component: FoodColorsPage,
// // // });

// // // // ---------- Utilities (mirrors homepage design system) ----------
// // // function Magnetic({
// // //   children,
// // //   strength = 0.35,
// // //   className,
// // // }: {
// // //   children: React.ReactNode;
// // //   strength?: number;
// // //   className?: string;
// // // }) {
// // //   const ref = useRef<HTMLDivElement>(null);
// // //   const x = useMotionValue(0);
// // //   const y = useMotionValue(0);
// // //   const sx = useSpring(x, { damping: 15, stiffness: 200, mass: 0.3 });
// // //   const sy = useSpring(y, { damping: 15, stiffness: 200, mass: 0.3 });

// // //   const onMove = (e: ReactMouseEvent<HTMLDivElement>) => {
// // //     const el = ref.current;
// // //     if (!el) return;
// // //     const r = el.getBoundingClientRect();
// // //     const dx = e.clientX - (r.left + r.width / 2);
// // //     const dy = e.clientY - (r.top + r.height / 2);
// // //     x.set(dx * strength);
// // //     y.set(dy * strength);
// // //   };
// // //   const reset = () => {
// // //     x.set(0);
// // //     y.set(0);
// // //   };
// // //   return (
// // //     <motion.div ref={ref} onMouseMove={onMove} onMouseLeave={reset} style={{ x: sx, y: sy }} className={className}>
// // //       {children}
// // //     </motion.div>
// // //   );
// // // }

// // // function AmbientCursor() {
// // //   const x = useMotionValue(-500);
// // //   const y = useMotionValue(-500);
// // //   const sx = useSpring(x, { damping: 30, stiffness: 200, mass: 0.4 });
// // //   const sy = useSpring(y, { damping: 30, stiffness: 200, mass: 0.4 });
// // //   useEffect(() => {
// // //     const move = (e: MouseEvent) => {
// // //       x.set(e.clientX);
// // //       y.set(e.clientY);
// // //     };
// // //     window.addEventListener("mousemove", move);
// // //     return () => window.removeEventListener("mousemove", move);
// // //   }, [x, y]);
// // //   return (
// // //     <motion.div
// // //       aria-hidden
// // //       className="pointer-events-none fixed left-0 top-0 z-[60] hidden h-[520px] w-[520px] -translate-x-1/2 -translate-y-1/2 rounded-full md:block"
// // //       style={{
// // //         x: sx,
// // //         y: sy,
// // //         background:
// // //           "radial-gradient(circle, color-mix(in oklab, var(--color-olive) 22%, transparent) 0%, transparent 65%)",
// // //         mixBlendMode: "multiply",
// // //       }}
// // //     />
// // //   );
// // // }

// // // const wordReveal: Variants = {
// // //   hidden: { y: "110%" },
// // //   visible: (i: number) => ({
// // //     y: "0%",
// // //     transition: { delay: 0.04 * i, duration: 0.8, ease: [0.22, 1, 0.36, 1] },
// // //   }),
// // // };
// // // function RevealHeading({
// // //   text,
// // //   className,
// // //   as: Tag = "h1",
// // // }: {
// // //   text: string;
// // //   className?: string;
// // //   as?: "h1" | "h2" | "h3";
// // // }) {
// // //   const words = text.split(" ");
// // //   return (
// // //     <Tag className={className}>
// // //       {words.map((w, i) => (
// // //         <span key={i} className="mr-[0.25em] inline-block overflow-hidden align-bottom">
// // //           <motion.span
// // //             className="inline-block"
// // //             custom={i}
// // //             initial="hidden"
// // //             whileInView="visible"
// // //             viewport={{ once: true, margin: "-10%" }}
// // //             variants={wordReveal}
// // //           >
// // //             {w}
// // //           </motion.span>
// // //         </span>
// // //       ))}
// // //     </Tag>
// // //   );
// // // }

// // // function Counter({ to, suffix = "", duration = 1.8 }: { to: number; suffix?: string; duration?: number }) {
// // //   const [val, setVal] = useState(0);
// // //   const ref = useRef<HTMLSpanElement>(null);
// // //   useEffect(() => {
// // //     const el = ref.current;
// // //     if (!el) return;
// // //     const io = new IntersectionObserver(
// // //       ([e]) => {
// // //         if (!e.isIntersecting) return;
// // //         const start = performance.now();
// // //         let raf = 0;
// // //         const tick = (t: number) => {
// // //           const p = Math.min(1, (t - start) / (duration * 1000));
// // //           const eased = 1 - Math.pow(1 - p, 3);
// // //           setVal(Math.round(to * eased));
// // //           if (p < 1) raf = requestAnimationFrame(tick);
// // //         };
// // //         raf = requestAnimationFrame(tick);
// // //         io.disconnect();
// // //         return () => cancelAnimationFrame(raf);
// // //       },
// // //       { threshold: 0.4 },
// // //     );
// // //     io.observe(el);
// // //     return () => io.disconnect();
// // //   }, [to, duration]);
// // //   return (
// // //     <span ref={ref}>
// // //       {val}
// // //       {suffix}
// // //     </span>
// // //   );
// // // }

// // // // ---------- Nav ----------
// // // function TopNav() {
// // //   const [scrolled, setScrolled] = useState(false);
// // //   useEffect(() => {
// // //     const onScroll = () => setScrolled(window.scrollY > 40);
// // //     onScroll();
// // //     window.addEventListener("scroll", onScroll, { passive: true });
// // //     return () => window.removeEventListener("scroll", onScroll);
// // //   }, []);
// // //   return (
// // //     <motion.header
// // //       initial={{ y: -30, opacity: 0 }}
// // //       animate={{ y: 0, opacity: 1 }}
// // //       transition={{ duration: 0.9, delay: 0.2 }}
// // //       className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
// // //         scrolled ? "backdrop-blur-xl" : ""
// // //       }`}
// // //       style={{
// // //         backgroundColor: 
// // //           "color-mix(in oklab, var(--color-ivory) 78%, transparent)",
        
// // //         borderBottom: scrolled ? "1px solid color-mix(in oklab, var(--color-charcoal) 8%, transparent)" : "1px solid transparent",
// // //       }}
// // //     >
// // //       <div className="mx-auto flex max-w-[1400px] items-center justify-between px-6 py-4 sm:px-10">
// // //         <Link to="/" className="flex items-center gap-3">
// // //           <div className="flex items-center gap-1 sm:gap-2 md:gap-3">
// // //               <img
// // //                 src={logoAsset}
// // //                 alt="Nakshatra Natural"
// // //                 className="h-4 w-auto sm:h-9 md:h-10"
// // //               />

// // //               <img
// // //                 src={logoAssetName}
// // //                 alt="Nakshatra Natural"
// // //                 className="h-4 w-auto sm:h-6 md:h-8"
// // //               />
// // //             </div>
// // //         </Link>
// // //         <nav className="hidden items-center gap-8 font-serif text-[11px] tracking-[0.3em] text-forest md:flex">
// // //           <a href="#products" className="hover:text-forest">PRODUCTS</a>
// // //           <a href="#industries" className="hover:text-forest">INDUSTRIES</a>
// // //           <a href="#manufacturing" className="hover:text-forest">MANUFACTURING</a>
// // //           <a href="#global" className="hover:text-forest">GLOBAL</a>
// // //           <a href="#contact" className="hover:text-forest">CONTACT</a>
// // //         </nav>
// // //         {/* <Magnetic strength={0.3}> */}
// // //           <a
// // //             href="#contact"
// // //             className="hidden rounded-full bg-forest px-5 py-2.5 text-[11px] tracking-[0.25em] text-ivory transition-colors hover:bg-charcoal sm:inline-block"
// // //           >
// // //             REQUEST SAMPLE
// // //           </a>
// // //         {/* </Magnetic> */}
// // //       </div>
// // //     </motion.header>
// // //   );
// // // }

// // // // ---------- Hero ----------
// // // function Hero() {
// // //   const ref = useRef<HTMLDivElement>(null);
// // //   const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
// // //   const y = useTransform(scrollYProgress, [0, 1], [0, 200]);
// // //   const opacity = useTransform(scrollYProgress, [0, 0.75], [1, 0]);
// // //   const scale = useTransform(scrollYProgress, [0, 1], [1, 1.08]);

// // //   return (
// // //     <section
// // //       ref={ref}
// // //       className="relative flex h-[100svh] w-full items-center justify-center overflow-hidden bg-charcoal grain-overlay"
// // //     >
// // //       <motion.div style={{ scale, y }} className="absolute inset-0">
// // //         <img
// // //           src={heroImg}
// // //           alt="Premium natural food color pigments in laboratory glassware"
// // //           width={1920}
// // //           height={1280}
// // //           className="h-full w-full object-cover"
// // //         />
// // //         <div
// // //           aria-hidden
// // //           className="absolute inset-0"
// // //           style={{
// // //             background:
// // //               "linear-gradient(180deg, color-mix(in oklab, var(--color-charcoal) 40%, transparent) 0%, color-mix(in oklab, var(--color-charcoal) 25%, transparent) 40%, color-mix(in oklab, var(--color-charcoal) 85%, transparent) 100%)",
// // //           }}
// // //         />
// // //       </motion.div>

// // //       {/* Floating particles */}
// // //       <div aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden">
// // //         {Array.from({ length: 26 }).map((_, i) => {
// // //           const size = 2 + ((i * 7) % 5);
// // //           const left = (i * 47) % 100;
// // //           const top = (i * 83) % 100;
// // //           const dur = 9 + (i % 5) * 2;
// // //           return (
// // //             <motion.span
// // //               key={i}
// // //               className="absolute rounded-full"
// // //               style={{
// // //                 width: size,
// // //                 height: size,
// // //                 left: `${left}%`,
// // //                 top: `${top}%`,
// // //                 background: i % 2 ? "var(--color-champagne)" : "var(--color-olive)",
// // //                 opacity: 0.5,
// // //               }}
// // //               animate={{ y: [0, -50, 0], opacity: [0.2, 0.7, 0.2] }}
// // //               transition={{ duration: dur, repeat: Infinity, ease: "easeInOut", delay: (i % 6) * 0.5 }}
// // //             />
// // //           );
// // //         })}
// // //       </div>

// // //       <motion.div style={{ opacity }} className="relative z-10 mx-auto max-w-[1200px] px-6 text-center sm:px-10">
// // //         <motion.div
// // //           initial={{ opacity: 0, y: 10 }}
// // //           animate={{ opacity: 1, y: 0 }}
// // //           transition={{ delay: 0.4, duration: 0.8 }}
// // //           className="mb-8 flex items-center justify-center gap-3 font-serif text-[11px] tracking-[0.35em] text-champagne"
// // //         >
// // //           <span className="h-px w-8 bg-champagne/60" />
// // //           NAKSHATRA NATURAL · FOOD COLOURS DIVISION
// // //           <span className="h-px w-8 bg-champagne/60" />
// // //         </motion.div>

// // //         <RevealHeading
// // //           text="Coloring Innovation. Naturally. Globally."
// // //           className="mx-auto max-w-[16ch] text-balance text-[clamp(2.6rem,7.5vw,7rem)] font-light leading-[0.98] tracking-[-0.02em] text-ivory"
// // //         />

// // //         <motion.p
// // //           initial={{ opacity: 0, y: 12 }}
// // //           animate={{ opacity: 1, y: 0 }}
// // //           transition={{ delay: 1.2, duration: 0.9 }}
// // //           className="mx-auto mt-8 max-w-2xl font-serif text-lg italic leading-relaxed text-ivory/75 sm:text-xl"
// // //         >
// // //           A trusted manufacturer of premium food colouring solutions delivering
// // //           quality, consistency and innovation across global industries.
// // //         </motion.p>

// // //         <motion.div
// // //           initial={{ opacity: 0, y: 14 }}
// // //           animate={{ opacity: 1, y: 0 }}
// // //           transition={{ delay: 1.5, duration: 0.8 }}
// // //           className="mt-12 flex flex-col items-center justify-center gap-4 sm:flex-row sm:gap-6"
// // //         >
// // //           {/* <Magnetic strength={0.4}> */}
// // //             <a
// // //               href="#products"
// // //               className="group inline-flex items-center gap-4 rounded-full bg-champagne px-8 py-4 text-sm tracking-[0.2em] text-charcoal transition-colors hover:bg-ivory"
// // //             >
// // //               EXPLORE PRODUCTS
// // //               <span className="inline-block transition-transform duration-500 group-hover:translate-x-1">→</span>
// // //             </a>
// // //           {/* </Magnetic> */}
// // //           {/* <Magnetic strength={0.4}> */}
// // //             <a
// // //               href="#contact"
// // //               className="inline-flex items-center gap-4 rounded-full border border-ivory/40 px-8 py-4 text-sm tracking-[0.2em] text-ivory backdrop-blur-md transition-colors hover:border-champagne hover:text-champagne"
// // //             >
// // //               CONTACT SALES
// // //             </a>
// // //           {/* </Magnetic> */}
// // //         </motion.div>
// // //       </motion.div>

// // //       <motion.div
// // //         aria-hidden
// // //         initial={{ opacity: 0 }}
// // //         animate={{ opacity: 1 }}
// // //         transition={{ delay: 1.8, duration: 0.9 }}
// // //         className="absolute bottom-8 left-1/2 -translate-x-1/2 font-serif text-[10px] tracking-[0.35em] text-ivory/60"
// // //       >
// // //         {/* <motion.div
// // //           className="flex flex-col items-center gap-2"
// // //           animate={{ y: [0, 6, 0] }}
// // //           transition={{ duration: 2.4, repeat: Infinity, ease: "easeInOut" }}
// // //         >
// // //           SCROLL TO DISCOVER
// // //           <span className="h-8 w-px bg-ivory/40" />
// // //         </motion.div> */}
// // //       </motion.div>
// // //     </section>
// // //   );
// // // }

// // // // ---------- Section shell ----------
// // // function SectionKicker({ label }: { label: string }) {
// // //   return (
// // //     <div className=" flex items-center gap-3 font-serif text-[11px] tracking-[0.35em] text-forest/70">
// // //       <span className="h-px w-8 bg-forest/40" />
// // //       {label}
// // //     </div>
// // //   );
// // // }

// // // // ---------- Company Introduction ----------
// // // function IntroSection() {
// // //   return (
// // //     <section className="relative bg-ivory px-6 py-28 sm:px-10 sm:py-40 grain-overlay">
// // //       <div className="mx-auto grid max-w-[1400px] gap-14 lg:grid-cols-12 lg:gap-20">
// // //         <div className="lg:col-span-5">
// // //           <SectionKicker label="THE HOUSE OF COLOUR" />
// // //           <RevealHeading
// // //             as="h2"
// // //             text="A century of colour, engineered for the modern world."
// // //             className="text-[clamp(2rem,4.4vw,3.6rem)] font-light leading-[1.02] tracking-[-0.02em] text-charcoal"
// // //           />
// // //         </div>
// // //         <div className="space-y-6 text-base leading-relaxed text-charcoal/75 lg:col-span-6 lg:col-start-7 sm:text-lg">
// // //           <p>
// // //             Nakshatra Natural's Food Colours division is a global manufacturer, exporter
// // //             and supplier of premium <strong className="text-charcoal">natural food colours</strong>,
// // //             <strong className="text-charcoal"> synthetic food colours</strong>, lakes, blends and
// // //             liquid coloring solutions — engineered for the professionals who shape what the
// // //             world eats and drinks.
// // //           </p>
// // //           <p>
// // //             From our vertically integrated facility in India, we serve bakery,
// // //             confectionery, dairy, beverage, nutraceutical and pharmaceutical brands across
// // //             <strong className="text-charcoal"> 40+ countries</strong> with consistency, purity
// // //             and precision that meet the most demanding international standards.
// // //           </p>
// // //           <div className="mt-10 grid grid-cols-3 gap-6 border-t border-charcoal/10 pt-10">
// // //             {[
// // //               { n: 40, s: "+", l: "Countries served" },
// // //               { n: 250, s: "+", l: "Colour SKUs" },
// // //               { n: 30, s: "y", l: "Of colour science" },
// // //             ].map((s) => (
// // //               <div key={s.l}>
// // //                 <div className="text-3xl font-light tracking-tight text-forest sm:text-4xl">
// // //                   <Counter to={s.n} suffix={s.s} />
// // //                 </div>
// // //                 <div className="mt-2 font-serif text-[11px] tracking-[0.25em] text-charcoal/50">
// // //                   {s.l.toUpperCase()}
// // //                 </div>
// // //               </div>
// // //             ))}
// // //           </div>
// // //         </div>
// // //       </div>
// // //     </section>
// // //   );
// // // }

// // // // ---------- Why us ----------
// // // function WhySection() {
// // //   const items = [
// // //     {
// // //       k: "01",
// // //       t: "Uncompromising Purity",
// // //       d: "Food-grade raw materials, cleanroom processing and colour chemistry vetted by decades of practice.",
// // //     },
// // //     {
// // //       k: "02",
// // //       t: "Consistency at Scale",
// // //       d: "Batch-to-batch shade fidelity backed by spectrophotometric control and automated dosing.",
// // //     },
// // //     {
// // //       k: "03",
// // //       t: "Global Compliance",
// // //       d: "Formulations aligned with FDA, EU, FSSAI, JECFA and Halal, Kosher and organic frameworks.",
// // //     },
// // //     {
// // //       k: "04",
// // //       t: "Application-Led R&D",
// // //       d: "Custom shade matching and stability engineering tailored to your finished product.",
// // //     },
// // //     {
// // //       k: "05",
// // //       t: "Sustainable Sourcing",
// // //       d: "Traceable botanicals, low-waste processes and responsible partnerships with growers.",
// // //     },
// // //     {
// // //       k: "06",
// // //       t: "White-Glove Service",
// // //       d: "Dedicated technical account managers, rapid sampling and global logistics support.",
// // //     },
// // //   ];
// // //   return (
// // //     <section className="relative bg-charcoal px-6 py-24 sm:px-10 sm:py-28">
// // //       <div className="mx-auto max-w-[1400px]">
// // //         <div className=" max-w-3xl">
// // //           <div className=" flex items-center gap-3 font-serif text-[11px] tracking-[0.35em] text-champagne">
// // //             <span className="h-px w-8 bg-champagne/50" />
// // //             WHY NAKSHATRA NATURAL
// // //           </div>
// // //           <RevealHeading
// // //             as="h2"
// // //             text="Six standards. One uncompromising promise."
// // //             className="text-[clamp(2rem,4.4vw,3.6rem)]  leading-[1.02] tracking-[-0.02em] "
// // //           />
// // //         </div>
// // //         <div className="grid gap-px overflow-hidden rounded-3xl border border-ivory/10 bg-ivory/5 sm:grid-cols-2 lg:grid-cols-3">
// // //           {items.map((it, i) => (
// // //             <motion.div
// // //               key={it.k}
// // //               initial={{ opacity: 0, y: 24 }}
// // //               whileInView={{ opacity: 1, y: 0 }}
// // //               viewport={{ once: true, margin: "-10%" }}
// // //               transition={{ duration: 0.8, delay: i * 0.06, ease: [0.22, 1, 0.36, 1] }}
// // //               className="group relative bg-charcoal p-10 transition-colors hover:bg-forest/40"
// // //             >
// // //               <div className="mb-6 flex items-center justify-between font-serif text-[11px] tracking-[0.3em] text-champagne/70">
// // //                 <span>{it.k}</span>
// // //                 <span className="opacity-0 transition-opacity group-hover:opacity-100">→</span>
// // //               </div>
// // //               <h3 className="text-2xl font-light leading-tight text-ivory">{it.t}</h3>
// // //               <p className="mt-4 text-sm leading-relaxed text-ivory/60">{it.d}</p>
// // //             </motion.div>
// // //           ))}
// // //         </div>
// // //       </div>
// // //     </section>
// // //   );
// // // }

// // // // ---------- Products ----------
// // // // ---------- Products ----------
// // // type Product = {
// // //   id: string;
// // //   cat: "Synthetic" | "Pharma" | "Cosmetic" | "Personal Care" | "Inkjet";
// // //   title: string;
// // //   desc: string;
// // //   apps: string[];
// // //   forms: string[];
// // //   image: string;
// // //   accent: string;
// // // };
// // // const PRODUCTS: Product[] = [
// // //   {
// // //     id: "synthetic-food-colors",
// // //     cat: "Synthetic",
// // //     title: "Synthetic Food Colors",
// // //     desc: "High-strength, water-soluble dyes, lakes and granular colors engineered for consistent shade performance across food processing.",
// // //     apps: ["Desserts", "Beverages", "Confectionary", "Bakery Products", "Dairy & Pet Foods"],
// // //     forms: ["Water Soluble", "Lake Colors", "Granular"],
// // //     image: syntheticImg,
// // //     accent: "color-mix(in oklab, #f5c518 60%, transparent)",
// // //   },
// // //   {
// // //     id: "pharma-colors",
// // //     cat: "Pharma",
// // //     title: "Pharma Colors",
// // //     desc: "Water-soluble, organic and solvent-soluble colorants formulated for tablet coatings, capsules and liquid pharmaceuticals.",
// // //     apps: ["Syrups", "Ointment", "Tablet Coatings", "Compressed Tablets", "Gelatin Capsules"],
// // //     forms: ["Water Soluble", "Organic Colors", "Solvent Soluble"],
// // //     image: qualityImg,
// // //     accent: "color-mix(in oklab, #6b3fa0 55%, transparent)",
// // //   },
// // //   {
// // //     id: "cosmetic-pigments",
// // //     cat: "Cosmetic",
// // //     title: "Cosmetic Pigments",
// // //     desc: "Organic lakes and inorganic mineral pigments for color cosmetics, offering vibrant, stable shades across formats.",
// // //     apps: ["Lipstick", "Mascara", "Blush", "Nail Paint", "Foundation", "Eye Shadow"],
// // //     forms: ["Organic Pigments", "Inorganic Pigments", "EC Approved Lakes"],
// // //     image: rndImg,
// // //     accent: "color-mix(in oklab, #c1123b 55%, transparent)",
// // //   },
// // //   {
// // //     id: "personal-home-care",
// // //     cat: "Personal Care",
// // //     title: "Personal Care & Home Care Colors",
// // //     desc: "Water- and oil-soluble dyes formulated for personal care and home care products requiring skin-safe, stable color.",
// // //     apps: ["Shampoos", "Skin Creams", "Toothpaste", "Detergents", "Dish Wash Liquid"],
// // //     forms: ["Water Soluble Dyes", "Oil Soluble Dyes"],
// // //     image: naturalImg,
// // //     accent: "color-mix(in oklab, #2f4635 60%, transparent)",
// // //   },
// // //   {
// // //     id: "inkjet-inks-dyes",
// // //     cat: "Inkjet",
// // //     title: "Inkjet Inks & Dyes",
// // //     desc: "Salt-free and specialty dyes developed for inkjet, highlighter and marker ink applications requiring precise color stability.",
// // //     apps: ["Highlighters", "Markers", "Sketch-pens", "Stationery Inks", "Inkjet Inks"],
// // //     forms: ["Inkjet Ink Colors"],
// // //     image: ingredientsImg,
// // //     accent: "color-mix(in oklab, #b3AE63 60%, transparent)",
// // //   },
// // // ];

// // // const CATEGORIES = ["All", "Synthetic", "Pharma", "Cosmetic", "Personal Care", "Inkjet"] as const;
// // // function ProductCard({ p, i }: { p: Product; i: number }) {
// // //   const ref = useRef<HTMLDivElement>(null);
// // //   const rx = useMotionValue(0);
// // //   const ry = useMotionValue(0);
// // //   const srx = useSpring(rx, { damping: 20, stiffness: 180 });
// // //   const sry = useSpring(ry, { damping: 20, stiffness: 180 });
// // //   const [hover, setHover] = useState(false);

// // //   const onMove = (e: ReactMouseEvent<HTMLDivElement>) => {
// // //     const el = ref.current;
// // //     if (!el) return;
// // //     const r = el.getBoundingClientRect();
// // //     const px = (e.clientX - r.left) / r.width - 0.5;
// // //     const py = (e.clientY - r.top) / r.height - 0.5;
// // //     ry.set(px * 6);
// // //     rx.set(-py * 6);
// // //   };
// // //   const reset = () => {
// // //     rx.set(0);
// // //     ry.set(0);
// // //     setHover(false);
// // //   };

// // //   return (
// // //     <motion.div
// // //       ref={ref}
// // //       onMouseMove={onMove}
// // //       onMouseEnter={() => setHover(true)}
// // //       onMouseLeave={reset}
// // //       initial={{ opacity: 0, y: 40 }}
// // //       whileInView={{ opacity: 1, y: 0 }}
// // //       viewport={{ once: true, margin: "-10%" }}
// // //       transition={{ duration: 0.8, delay: (i % 3) * 0.08, ease: [0.22, 1, 0.36, 1] }}
// // //       style={{ rotateX: srx, rotateY: sry, transformPerspective: 1200 }}
// // //       className="group relative flex h-full flex-col overflow-hidden rounded-3xl border border-charcoal/8 bg-white/60 backdrop-blur-xl transition-shadow duration-500 hover:shadow-[0_30px_80px_-30px_rgba(20,25,20,0.25)]"
// // //     >
// // //       <div className="relative aspect-[4/2] overflow-hidden">
// // //         <motion.img
// // //           src={p.image}
// // //           alt={p.title}
// // //           loading="lazy"
// // //           className="h-full w-full object-cover"
// // //           animate={{ scale: hover ? 1.08 : 1.02 }}
// // //           transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
// // //         />
// // //         <div
// // //           aria-hidden
// // //           className="absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100"
// // //           style={{ background: `radial-gradient(60% 60% at 50% 100%, ${p.accent}, transparent 70%)` }}
// // //         />
// // //         <div className="absolute left-5 top-5 rounded-full bg-ivory/85 px-3 py-1 font-serif text-[10px] tracking-[0.25em] text-charcoal backdrop-blur-md">
// // //           {p.cat.toUpperCase()}
// // //         </div>
// // //       </div>
// // //       <div className="flex flex-1 flex-col p-4">
// // //         <h3 className="text-2xl font-light leading-tight text-charcoal">{p.title}</h3>
// // //         {/* <p className="mt-3 text-sm leading-relaxed text-charcoal/65">{p.desc}</p> */}
// // //         <div className="mt-2 space-y-3 border-t border-charcoal/10 pt-5 font-serif text-[10px] tracking-[0.25em] text-charcoal/50">
// // //           <div className="flex items-start gap-3">
// // //             <span className="w-20 shrink-0">APPLICATIONS</span>
// // //             <span className="text-charcoal/80">{p.apps.join(" · ")}</span>
// // //           </div>
// // //           <div className="flex items-start gap-3">
// // //             <span className="w-20 shrink-0">FORMS</span>
// // //             <span className="text-charcoal/80">{p.forms.join(" · ")}</span>
// // //           </div>
// // //         </div>
// // //         <div className="mt-6 flex items-center justify-between">
// // //           <a
// // //             href="/products/"
// // //             className="inline-flex items-center gap-2 text-xs tracking-[0.25em] text-forest transition-colors hover:text-charcoal"
// // //           >
// // //             VIEW DETAILS
// // //             <motion.span
// // //               aria-hidden
// // //               animate={{ x: hover ? 4 : 0 }}
// // //               transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
// // //             >
// // //               →
// // //             </motion.span>
// // //           </a>
// // //         </div>
// // //       </div>
// // //     </motion.div>
// // //   );
// // // }

// // // function ProductsSection() {
// // //   const [cat, setCat] = useState<(typeof CATEGORIES)[number]>("All");
// // //   const [q, setQ] = useState("");
// // //   const filtered = useMemo(
// // //     () =>
// // //       PRODUCTS.filter(
// // //         (p) =>
// // //           (cat === "All" || p.cat === cat) &&
// // //           (q === "" ||
// // //             p.title.toLowerCase().includes(q.toLowerCase()) ||
// // //             p.desc.toLowerCase().includes(q.toLowerCase()) ||
// // //             p.apps.some((a) => a.toLowerCase().includes(q.toLowerCase()))),
// // //       ),
// // //     [cat, q],
// // //   );

// // //   return (
// // //     <section id="products" className="relative bg-ivory px-6 py-20 sm:px-10 sm:py-28 grain-overlay">
// // //       <div className="mx-auto max-w-[1400px]">
// // //         <div className="mb-16 flex flex-col items-start justify-between gap-8 sm:flex-row sm:items-end">
// // //           <div>
// // //             <SectionKicker label="OUR PRODUCTS" />
// // //             <RevealHeading
// // //               as="h2"
// // //               text="A spectrum engineered for every craft."
// // //               className="max-w-[16ch] text-[clamp(2rem,4.4vw,3.6rem)] font-light leading-[1.02] tracking-[-0.02em] text-charcoal"
// // //             />
// // //           </div>
// // //           <p className="max-w-sm text-sm leading-relaxed text-charcoal/60">
// // //             Natural pigments, synthetic dyes, lakes, liquid systems and bespoke blends —
// // //             every formulation crafted to hold its hue from formulation to finished product.
// // //           </p>
// // //         </div>

// // //         {/* Filters */}
// // //         <div className="mb-12 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
// // //           <div className="flex flex-wrap gap-2">
// // //             {CATEGORIES.map((c) => (
// // //               <button
// // //                 key={c}
// // //                 onClick={() => setCat(c)}
// // //                 className={`rounded-full border px-4 py-2 text-[11px] tracking-[0.25em] transition-all ${
// // //                   cat === c
// // //                     ? "border-forest bg-forest text-ivory"
// // //                     : "border-charcoal/15 bg-white/50 text-charcoal/70 hover:border-forest/60 hover:text-forest"
// // //                 }`}
// // //               >
// // //                 {c.toUpperCase()}
// // //               </button>
// // //             ))}
// // //           </div>
// // //           <div className="relative w-full max-w-xs">
// // //             <input
// // //               value={q}
// // //               onChange={(e) => setQ(e.target.value)}
// // //               placeholder="Search colours, applications…"
// // //               className="w-full rounded-full border border-charcoal/15 bg-white/60 px-5 py-3 text-sm text-charcoal placeholder:text-charcoal/40 backdrop-blur-md focus:border-forest focus:outline-none"
// // //             />
// // //           </div>
// // //         </div>

// // //         <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
// // //           <AnimatePresence mode="popLayout">
// // //             {filtered.map((p, i) => (
// // //               <ProductCard key={p.id} p={p} i={i} />
// // //             ))}
// // //           </AnimatePresence>
// // //         </div>
// // //         {filtered.length === 0 && (
// // //           <div className="py-20 text-center font-serif text-sm tracking-[0.2em] text-charcoal/50">
// // //             NO PRODUCTS MATCH YOUR SEARCH.
// // //           </div>
// // //         )}
// // //       </div>
// // //     </section>
// // //   );
// // // }

// // // // ---------- Industries ----------
// // // function IndustriesSection() {
// // //   const items = [
// // //     { t: "Bakery", d: "Vibrant, bake-stable colours for creams, glazes and doughs." },
// // //     { t: "Confectionery", d: "High-strength shades for hard sweets, gums and gummies." },
// // //     { t: "Dairy", d: "Milk-protein compatible systems for yogurts, ice creams and cheese." },
// // //     { t: "Beverages", d: "pH- and light-stable colours for still, carbonated and functional drinks." },
// // //     { t: "Pharmaceutical", d: "Compliant colourants and lakes for tablets, capsules and syrups." },
// // //     { t: "Nutraceutical", d: "Clean-label pigments for gummies, powders and effervescents." },
// // //     { t: "Seasonings", d: "Free-flowing colour powders for spice blends and premixes." },
// // //     { t: "Pet Food", d: "Safe, appetite-forward hues formulated for animal nutrition." },
// // //     { t: "Processed Foods", d: "Cost-efficient blends for ready meals, sauces and snacks." },
// // //   ];
// // //   return (
// // //     <section id="industries" className="relative bg-ivory px-6 py-20 sm:px-10 sm:py-20">
// // //       <div className="mx-auto max-w-[1400px]">
// // //         <div className="mb-5 grid gap-10 lg:grid-cols-12">
// // //           <div className="lg:col-span-6">
// // //             <SectionKicker label="INDUSTRIES WE SERVE" />
// // //             <RevealHeading
// // //               as="h2"
// // //               text="Colour, tuned to the industries you know."
// // //               className="text-[clamp(2rem,4.4vw,3.6rem)] font-light leading-[1.02] tracking-[-0.02em] text-charcoal"
// // //             />
// // //           </div>
// // //           <p className="max-w-md text-base leading-relaxed text-charcoal/65 lg:col-span-5 lg:col-start-8">
// // //             Our application scientists work alongside your product teams to formulate
// // //             colour systems that survive processing, packaging and shelf life — without
// // //             compromising sensory quality.
// // //           </p>
// // //         </div>

// // //         <div className="grid grid-cols-1 gap-px overflow-hidden rounded-3xl border border-charcoal/10 bg-charcoal/10 sm:grid-cols-2 lg:grid-cols-3">
// // //           {items.map((it, i) => (
// // //             <motion.div
// // //               key={it.t}
// // //               initial={{ opacity: 0, y: 24 }}
// // //               whileInView={{ opacity: 1, y: 0 }}
// // //               viewport={{ once: true, margin: "-8%" }}
// // //               transition={{ duration: 0.7, delay: (i % 3) * 0.08 }}
// // //               className="group relative overflow-hidden bg-ivory p-5 transition-colors hover:bg-forest"
// // //             >
// // //               <div className="font-serif text-[11px] tracking-[0.3em] text-forest/60 transition-colors group-hover:text-champagne">
// // //                 0{i + 1}
// // //               </div>
// // //               <h3 className="mt-6 text-3xl font-light leading-tight text-charcoal transition-colors group-hover:text-ivory">
// // //                 {it.t}
// // //               </h3>
// // //               <p className="mt-3 text-sm leading-relaxed text-charcoal/60 transition-colors group-hover:text-ivory/75">
// // //                 {it.d}
// // //               </p>
// // //               <span
// // //                 aria-hidden
// // //                 className="absolute bottom-8 right-8 text-xl text-charcoal/40 transition-all duration-500 group-hover:translate-x-1 group-hover:text-champagne"
// // //               >
// // //                 →
// // //               </span>
// // //             </motion.div>
// // //           ))}
// // //         </div>
// // //       </div>
// // //     </section>
// // //   );
// // // }

// // // // ---------- Manufacturing ----------
// // // function ManufacturingSection() {
// // //   const steps = [
// // //     { n: "01", t: "Raw Material Sourcing", d: "Traceable botanicals and pharma-grade chemistry from vetted global growers and partners." },
// // //     { n: "02", t: "Extraction & Synthesis", d: "Advanced extraction, filtration and synthesis lines calibrated for maximum yield and purity." },
// // //     { n: "03", t: "Standardisation", d: "Spectrophotometric standardisation ensures shade fidelity to your reference in every batch." },
// // //     { n: "04", t: "Micronisation & Blending", d: "Precision milling and dry-blending under GMP conditions for uniform performance." },
// // //     { n: "05", t: "Quality Assurance", d: "Physical, chemical and microbiological testing before every release." },
// // //     { n: "06", t: "Packaging & Dispatch", d: "Moisture-safe, tamper-evident packing and global cold-chain-ready logistics." },
// // //   ];
// // //   const { scrollYProgress } = useScroll();
// // //   const parY = useTransform(scrollYProgress, [0, 1], [-40, 40]);

// // //   return (
// // //     <section id="manufacturing" className="relative overflow-hidden bg-charcoal px-6 py-20 sm:px-10 sm:py-20">
// // //       <motion.div style={{ y: parY }} className="absolute inset-0">
// // //         <img src={manufacturingImg} alt="" aria-hidden loading="lazy" className="h-full w-full object-cover opacity-25" />
// // //         <div className="absolute inset-0 bg-gradient-to-b from-charcoal via-charcoal/70 to-charcoal" />
// // //       </motion.div>

// // //       <div className="relative mx-auto max-w-[1400px]">
// // //         <div className="mb-15 max-w-3xl">
// // //           <div className=" flex items-center gap-3 font-serif text-[11px] tracking-[0.35em] text-champagne">
// // //             <span className="h-px w-8 bg-champagne/60" />
// // //             MANUFACTURING EXCELLENCE
// // //           </div>
// // //           <RevealHeading
// // //             as="h2"
// // //             text="Precision from raw ingredient to sealed pack."
// // //             className="text-[clamp(2rem,4.4vw,3.6rem)] font-light leading-[1.02] tracking-[-0.02em] text-ivory"
// // //           />
// // //           <p className=" max-w-xl text-base leading-relaxed text-ivory/70">
// // //             Our vertically integrated facility unites cleanroom processing, automated
// // //             controls and time-honoured colour craft under a single roof.
// // //           </p>
// // //         </div>

// // //         <div className="grid gap-14 lg:grid-cols-12">
// // //           <div className="lg:col-span-5">
// // //             <motion.div
// // //               initial={{ opacity: 0, scale: 0.96 }}
// // //               whileInView={{ opacity: 1, scale: 1 }}
// // //               viewport={{ once: true }}
// // //               transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
// // //               className="sticky top-32 overflow-hidden rounded-3xl"
// // //             >
// // //               <img
// // //                 src={manufacturingImg}
// // //                 alt="Modern food ingredient manufacturing facility"
// // //                 loading="lazy"
// // //                 className="h-[520px] w-full object-cover"
// // //               />
// // //               <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-charcoal to-transparent p-8">
// // //                 <div className="font-serif text-[11px] tracking-[0.3em] text-champagne">FACILITY · INDIA</div>
// // //                 <div className="mt-2 text-2xl font-light text-ivory">GMP · HACCP · ISO 22000</div>
// // //               </div>
// // //             </motion.div>
// // //           </div>
// // //           <ol className="relative space-y-2 lg:col-span-7">
// // //             {steps.map((s, i) => (
// // //               <motion.li
// // //                 key={s.n}
// // //                 initial={{ opacity: 0, x: 30 }}
// // //                 whileInView={{ opacity: 1, x: 0 }}
// // //                 viewport={{ once: true, margin: "-10%" }}
// // //                 transition={{ duration: 0.8, delay: i * 0.08 }}
// // //                 className="group relative border-b border-ivory/10 py-8"
// // //               >
// // //                 <div className="flex items-start gap-8">
// // //                   <span className="font-serif text-[11px] tracking-[0.3em] text-champagne/70">{s.n}</span>
// // //                   <div className="flex-1">
// // //                     <h3 className="text-2xl font-light text-ivory transition-colors group-hover:text-champagne">
// // //                       {s.t}
// // //                     </h3>
// // //                     <p className="mt-2 text-sm leading-relaxed text-ivory/60">{s.d}</p>
// // //                   </div>
// // //                 </div>
// // //               </motion.li>
// // //             ))}
// // //           </ol>
// // //         </div>
// // //       </div>
// // //     </section>
// // //   );
// // // }

// // // // ---------- R&D + Quality combined ----------
// // // function RndQualitySection() {
// // //   return (
// // //     <section className="relative bg-ivory px-6 py-20 sm:px-10 sm:py-20">
// // //       <div className="mx-auto grid max-w-[1400px] gap-16 lg:grid-cols-2 lg:gap-24">
// // //         {/* R&D */}
// // //         <div className="grid gap-8">
// // //           <motion.div
// // //             initial={{ opacity: 0, y: 30 }}
// // //             whileInView={{ opacity: 1, y: 0 }}
// // //             viewport={{ once: true }}
// // //             transition={{ duration: 0.9 }}
// // //             className="overflow-hidden rounded-3xl"
// // //           >
// // //             <img src={rndImg} alt="Colour research and development laboratory" loading="lazy" className="h-[420px] w-full object-cover" />
// // //           </motion.div>
// // //           <div>
// // //             <SectionKicker label="RESEARCH & DEVELOPMENT" />
// // //             <h2 className="mt-5 text-[clamp(1.8rem,3.4vw,2.6rem)] font-light leading-[1.05] tracking-[-0.02em] text-charcoal">
// // //               Colour science that begins in the laboratory and ends on your line.
// // //             </h2>
// // //             <p className="mt-5 text-base leading-relaxed text-charcoal/65">
// // //               Our R&D lab develops custom shades, tests stability across pH, temperature and
// // //               light, and reformulates traditional colours for cleaner labels — so your product
// // //               performs from prototype to peak shelf.
// // //             </p>
// // //             <ul className="mt-6 space-y-3 text-sm text-charcoal/70">
// // //               {[
// // //                 "Custom shade matching to any reference",
// // //                 "Accelerated stability & migration studies",
// // //                 "Clean-label reformulation programmes",
// // //                 "Application trials in bakery, dairy, beverage & pharma matrices",
// // //               ].map((t) => (
// // //                 <li key={t} className="flex gap-3">
// // //                   <span className="mt-2 h-px w-4 bg-forest/50" />
// // //                   {t}
// // //                 </li>
// // //               ))}
// // //             </ul>
// // //           </div>
// // //         </div>

// // //         {/* Quality */}
// // //         <div className="grid gap-8">
// // //           <motion.div
// // //             initial={{ opacity: 0, y: 30 }}
// // //             whileInView={{ opacity: 1, y: 0 }}
// // //             viewport={{ once: true }}
// // //             transition={{ duration: 0.9 }}
// // //             className="overflow-hidden rounded-3xl"
// // //           >
// // //             <img src={qualityImg} alt="Quality assurance testing of food colour" loading="lazy" className="h-[420px] w-full object-cover" />
// // //           </motion.div>
// // //           <div>
// // //             <SectionKicker label="QUALITY ASSURANCE" />
// // //             <h2 className="text-[clamp(1.8rem,3.4vw,2.6rem)] font-light leading-[1.05] tracking-[-0.02em] text-charcoal">
// // //               Every batch verified. Every shade defended.
// // //             </h2>
// // //             <p className="mt-5 text-base leading-relaxed text-charcoal/65">
// // //               A dedicated QA team applies spectrophotometric, chromatographic and microbiological
// // //               testing at every stage. Nothing leaves the facility without passing an audit trail
// // //               your regulatory team can trust.
// // //             </p>
// // //             <div className="mt-6 grid grid-cols-2 gap-4">
// // //               {["FSSAI", "ISO 22000", "HACCP", "GMP", "Halal", "Kosher"].map((c) => (
// // //                 <div key={c} className="rounded-2xl border border-charcoal/10 bg-white/60 px-5 py-4 text-center font-serif text-[11px] tracking-[0.25em] text-charcoal/75 backdrop-blur-md">
// // //                   {c.toUpperCase()}
// // //                 </div>
// // //               ))}
// // //             </div>
// // //           </div>
// // //         </div>
// // //       </div>
// // //     </section>
// // //   );
// // // }

// // // // ---------- Global Presence ----------
// // // function GlobalSection() {
// // //   const stats = [
// // //     { n: 40, s: "+", l: "Countries" },
// // //     { n: 6, s: "", l: "Continents" },
// // //     { n: 250, s: "+", l: "Global partners" },
// // //     { n: 99, s: "%", l: "On-time delivery" },
// // //   ];
// // //   const regions = ["North America", "Europe", "Middle East", "South East Asia", "Africa", "Latin America", "Oceania"];
// // //   return (
// // //     <section id="global" className="relative overflow-hidden bg-forest px-6 py-28 sm:px-10 sm:py-40">
// // //       <div className="absolute inset-0 opacity-20">
// // //         <svg viewBox="0 0 1200 500" className="h-full w-full">
// // //           <defs>
// // //             <radialGradient id="dot" cx="50%" cy="50%" r="50%">
// // //               <stop offset="0%" stopColor="var(--color-champagne)" stopOpacity="1" />
// // //               <stop offset="100%" stopColor="var(--color-champagne)" stopOpacity="0" />
// // //             </radialGradient>
// // //           </defs>
// // //           {Array.from({ length: 480 }).map((_, i) => {
// // //             const cx = (i * 53) % 1200;
// // //             const cy = ((i * 71) % 480) + 10;
// // //             return <circle key={i} cx={cx} cy={cy} r={1.3} fill="var(--color-champagne)" opacity={0.55} />;
// // //           })}
// // //           {/* highlight points */}
// // //           {[
// // //             [180, 160],
// // //             [340, 200],
// // //             [560, 240],
// // //             [720, 200],
// // //             [900, 260],
// // //             [980, 340],
// // //             [420, 320],
// // //           ].map(([x, y], i) => (
// // //             <g key={i}>
// // //               <circle cx={x} cy={y} r={18} fill="url(#dot)" />
// // //               <circle cx={x} cy={y} r={4} fill="var(--color-champagne)" />
// // //             </g>
// // //           ))}
// // //         </svg>
// // //       </div>

// // //       <div className="relative mx-auto max-w-[1400px]">
// // //         <div className="mb-20 max-w-3xl">
// // //           <div className="mb-6 flex items-center gap-3 font-serif text-[11px] tracking-[0.35em] text-champagne">
// // //             <span className="h-px w-8 bg-champagne/60" />
// // //             GLOBAL PRESENCE
// // //           </div>
// // //           <RevealHeading
// // //             as="h2"
// // //             text="Made in India. Trusted across the world."
// // //             className="text-[clamp(2rem,4.4vw,3.6rem)] font-light leading-[1.02] tracking-[-0.02em] text-ivory"
// // //           />
// // //         </div>

// // //         <div className="grid gap-10 border-y border-ivory/15 py-14 sm:grid-cols-2 lg:grid-cols-4">
// // //           {stats.map((s) => (
// // //             <div key={s.l}>
// // //               <div className="text-5xl font-light tracking-tight text-champagne sm:text-6xl">
// // //                 <Counter to={s.n} suffix={s.s} />
// // //               </div>
// // //               <div className="mt-3 font-serif text-[11px] tracking-[0.3em] text-ivory/60">
// // //                 {s.l.toUpperCase()}
// // //               </div>
// // //             </div>
// // //           ))}
// // //         </div>

// // //         <div className="mt-14 flex flex-wrap gap-3">
// // //           {regions.map((r) => (
// // //             <span
// // //               key={r}
// // //               className="rounded-full border border-ivory/25 px-5 py-2 text-xs tracking-[0.2em] text-ivory/80 backdrop-blur-md"
// // //             >
// // //               {r.toUpperCase()}
// // //             </span>
// // //           ))}
// // //         </div>
// // //       </div>
// // //     </section>
// // //   );
// // // }

// // // // ---------- Applications ----------
// // // function ApplicationsSection() {
// // //   return (
// // //     <section className="relative bg-ivory px-6 py-28 sm:px-10 sm:py-40">
// // //       <div className="mx-auto grid max-w-[1400px] gap-16 lg:grid-cols-12 lg:items-center">
// // //         <div className="lg:col-span-5">
// // //           <SectionKicker label="APPLICATIONS" />
// // //           <RevealHeading
// // //             as="h2"
// // //             text="From the first sip to the final bite."
// // //             className="text-[clamp(2rem,4.4vw,3.6rem)] font-light leading-[1.02] tracking-[-0.02em] text-charcoal"
// // //           />
// // //           <p className="mt-6 text-base leading-relaxed text-charcoal/65">
// // //             Our food colouring solutions bring quiet luxury to everyday products —
// // //             baked goods, ice creams, gummies, syrups, sauces, sports drinks,
// // //             supplements, tablets, pet food and beyond.
// // //           </p>
// // //           <a
// // //             href="#products"
// // //             className="mt-8 inline-flex items-center gap-3 text-sm tracking-[0.25em] text-forest hover:text-charcoal"
// // //           >
// // //             SEE PRODUCT CATALOGUE
// // //             <span aria-hidden>→</span>
// // //           </a>
// // //         </div>
// // //         <motion.div
// // //           initial={{ opacity: 0, scale: 0.95 }}
// // //           whileInView={{ opacity: 1, scale: 1 }}
// // //           viewport={{ once: true }}
// // //           transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
// // //           className="overflow-hidden rounded-3xl lg:col-span-7"
// // //         >
// // //           <img src={applicationsImg} alt="Colourful food applications across bakery, confectionery and beverages" loading="lazy" className="h-[540px] w-full object-cover" />
// // //         </motion.div>
// // //       </div>
// // //     </section>
// // //   );
// // // }

// // // // ---------- Sustainability ----------
// // // function SustainabilitySection() {
// // //   const items = [
// // //     { t: "Responsible Sourcing", d: "Long-term partnerships with growers who honour soil, water and community." },
// // //     { t: "Low-Impact Processing", d: "Energy-efficient extraction, closed-loop water systems and waste minimisation." },
// // //     { t: "Cleaner Labels", d: "Progressive shift toward plant-based, allergen-free and traceable ingredients." },
// // //   ];
// // //   return (
// // //     <section className="relative bg-ivory px-6 py-20 sm:px-10 sm:py-20 grain-overlay">
// // //       <div className="mx-auto max-w-[1400px]">
// // //         <div className=" max-w-3xl">
// // //           <SectionKicker label="SUSTAINABILITY" />
// // //           <RevealHeading
// // //             as="h2"
// // //             text="Colour today, without compromising tomorrow."
// // //             className="text-[clamp(2rem,4.4vw,3.6rem)] font-light leading-[1.02] tracking-[-0.02em] text-charcoal"
// // //           />
// // //         </div>
// // //         <div className="grid gap-6 md:grid-cols-3">
// // //           {items.map((it, i) => (
// // //             <motion.div
// // //               key={it.t}
// // //               initial={{ opacity: 0, y: 24 }}
// // //               whileInView={{ opacity: 1, y: 0 }}
// // //               viewport={{ once: true, margin: "-10%" }}
// // //               transition={{ duration: 0.7, delay: i * 0.1 }}
// // //               className="rounded-3xl border border-charcoal/10 bg-white/60 p-8 backdrop-blur-md"
// // //             >
// // //               <div className="font-serif text-[11px] tracking-[0.3em] text-forest/70">0{i + 1}</div>
// // //               <h3 className="mt-4 text-2xl font-light text-charcoal">{it.t}</h3>
// // //               <p className="mt-3 text-sm leading-relaxed text-charcoal/65">{it.d}</p>
// // //             </motion.div>
// // //           ))}
// // //         </div>
// // //       </div>
// // //     </section>
// // //   );
// // // }

// // // // ---------- FAQ ----------
// // // function FaqSection() {
// // //   const faqs = [
// // //     {
// // //       q: "Do you supply both natural and synthetic food colours?",
// // //       a: "Yes. Our portfolio includes plant-derived natural pigments, high-strength synthetic dyes, aluminium lakes, liquid systems and bespoke blends for every application.",
// // //     },
// // //     {
// // //       q: "Which regulatory certifications do you hold?",
// // //       a: "Our facility is FSSAI, ISO 22000 and HACCP certified with product-level approvals covering FDA, EU, JECFA, Halal and Kosher frameworks.",
// // //     },
// // //     {
// // //       q: "Do you offer custom shade development?",
// // //       a: "Absolutely. Share a physical reference or Pantone/spectral data and our R&D lab will engineer a shade that matches your finished product performance.",
// // //     },
// // //     {
// // //       q: "What are typical order quantities and lead times?",
// // //       a: "MOQs start at 25 kg for standard SKUs and 100 kg for custom blends. Global lead times range from 2 to 6 weeks depending on formulation and destination.",
// // //     },
// // //     {
// // //       q: "Can you support export documentation and logistics?",
// // //       a: "Yes. Our export team manages COA, MSDS, phytosanitary paperwork and coordinates door-to-door logistics across 40+ countries.",
// // //     },
// // //   ];
// // //   const [open, setOpen] = useState<number | null>(0);
// // //   return (
// // //     <section className="relative bg-charcoal px-6 py-20 sm:px-10 sm:py-20">
// // //       <div className="mx-auto grid max-w-[1400px] gap-14 lg:grid-cols-12">
// // //         <div className="lg:col-span-4">
// // //           <div className="mb-6 flex items-center gap-3 font-serif text-[11px] tracking-[0.35em] text-champagne">
// // //             <span className="h-px w-8 bg-champagne/60" />
// // //             FREQUENTLY ASKED
// // //           </div>
// // //           <RevealHeading
// // //             as="h2"
// // //             text="Answers, honestly."
// // //             className="text-[clamp(2rem,4vw,3.2rem)] font-light leading-[1.02] tracking-[-0.02em] text-ivory"
// // //           />
// // //           <p className="mt-5 max-w-sm text-sm leading-relaxed text-ivory/60">
// // //             Everything B2B teams typically ask before we begin a technical
// // //             conversation.
// // //           </p>
// // //         </div>
// // //         <div className="lg:col-span-8">
// // //           {faqs.map((f, i) => {
// // //             const isOpen = open === i;
// // //             return (
// // //               <div key={f.q} className="border-b border-ivory/15">
// // //                 <button
// // //                   onClick={() => setOpen(isOpen ? null : i)}
// // //                   className="flex w-full items-center justify-between gap-6 py-6 text-left transition-colors hover:text-champagne"
// // //                 >
// // //                   <span className="text-lg font-light text-ivory sm:text-xl">{f.q}</span>
// // //                   <motion.span
// // //                     aria-hidden
// // //                     animate={{ rotate: isOpen ? 45 : 0 }}
// // //                     className="text-2xl font-light text-champagne"
// // //                   >
// // //                     +
// // //                   </motion.span>
// // //                 </button>
// // //                 <AnimatePresence initial={false}>
// // //                   {isOpen && (
// // //                     <motion.div
// // //                       initial={{ height: 0, opacity: 0 }}
// // //                       animate={{ height: "auto", opacity: 1 }}
// // //                       exit={{ height: 0, opacity: 0 }}
// // //                       transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
// // //                       className="overflow-hidden"
// // //                     >
// // //                       <p className="pb-6 pr-10 text-sm leading-relaxed text-ivory/65 sm:text-base">
// // //                         {f.a}
// // //                       </p>
// // //                     </motion.div>
// // //                   )}
// // //                 </AnimatePresence>
// // //               </div>
// // //             );
// // //           })}
// // //         </div>
// // //       </div>
// // //     </section>
// // //   );
// // // }

// // // // ---------- Contact ----------
// // // function ContactSection() {
// // //   const [sent, setSent] = useState(false);
// // //   return (
// // //     <section id="contact" className="relative bg-ivory px-6 py-20 sm:px-10 sm:py-20 grain-overlay">
// // //       <div className="mx-auto grid max-w-[1400px] gap-16 lg:grid-cols-12">
// // //         <div className="lg:col-span-6">
// // //           <SectionKicker label="LET'S TALK COLOUR" />
// // //           <RevealHeading
// // //             as="h2"
// // //             text="Bring your product to life. Start with a sample."
// // //             className="text-[clamp(2.2rem,5vw,4.4rem)] font-light leading-[0.98] tracking-[-0.02em] text-charcoal"
// // //           />
// // //           <p className=" max-w-md text-base leading-relaxed text-charcoal/65">
// // //             Tell us about your application and we'll send a technical dossier and
// // //             colour sample within 48 hours.
// // //           </p>
// // //           <div className="mt-12 space-y-5 font-serif text-sm tracking-[0.15em] text-charcoal/70">
// // //             <div>
// // //               <div className="text-[10px] tracking-[0.3em] text-charcoal/45">EMAIL</div>
// // //               <a href="mailto:foodcolors@nakshatranatural.com" className="mt-1 block text-lg text-charcoal hover:text-forest">
// // //                 Info@nakshatranatural.com
// // //               </a>
// // //             </div>
// // //             <div>
// // //               <div className="text-[10px] tracking-[0.3em] text-charcoal/45">SALES</div>
// // //               <a href="tel:+910000000000" className="mt-1 block text-lg text-charcoal hover:text-forest">
// // //                 +91 97734 04147
// // //               </a>
// // //             </div>
// // //             <div>
// // //               <div className="text-[10px] tracking-[0.3em] text-charcoal/45">FACILITY</div>
// // //               <div className="mt-1 text-lg text-charcoal">Ahmedabad, Gujarat · India</div>
// // //             </div>
// // //           </div>
// // //         </div>
// // //         <form
// // //           onSubmit={(e) => {
// // //             e.preventDefault();
// // //             setSent(true);
// // //           }}
// // //           className="rounded-3xl border border-charcoal/10 bg-white/60 p-8 backdrop-blur-xl lg:col-span-6 sm:p-10"
// // //         >
// // //           {sent ? (
// // //             <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="flex h-full min-h-[400px] flex-col items-center justify-center text-center">
// // //               <div className="text-6xl">✽</div>
// // //               <h3 className="mt-6 text-2xl font-light text-charcoal">Thank you.</h3>
// // //               <p className="mt-3 max-w-xs text-sm text-charcoal/60">
// // //                 Our technical team will be in touch within 48 hours with samples and a dossier.
// // //               </p>
// // //             </motion.div>
// // //           ) : (
// // //             <div className="grid gap-5">
// // //               <div className="grid gap-5 sm:grid-cols-2">
// // //                 <Field label="Full name" name="name" />
// // //                 <Field label="Company" name="company" />
// // //               </div>
// // //               <div className="grid gap-5 sm:grid-cols-2">
// // //                 <Field label="Email" name="email" type="email" />
// // //                 <Field label="Country" name="country" />
// // //               </div>
// // //               <Field label="Application / industry" name="industry" />
// // //               <div>
// // //                 <label className="mb-2 block font-serif text-[10px] tracking-[0.3em] text-charcoal/50">
// // //                   YOUR PROJECT
// // //                 </label>
// // //                 <textarea
// // //                   name="message"
// // //                   rows={5}
// // //                   className="w-full resize-none rounded-2xl border border-charcoal/15 bg-white/60 px-5 py-4 text-sm text-charcoal placeholder:text-charcoal/40 focus:border-forest focus:outline-none"
// // //                   placeholder="Tell us about the product, target shade and volumes…"
// // //                 />
// // //               </div>
// // //               {/* <Magnetic strength={0.3}> */}
// // //                 <button
// // //                   type="submit"
// // //                   className="mt-2 w-full rounded-full bg-forest px-8 py-4 text-sm tracking-[0.25em] text-ivory transition-colors hover:bg-charcoal sm:w-auto"
// // //                 >
// // //                   REQUEST SAMPLE
// // //                 </button>
// // //               {/* </Magnetic> */}
// // //             </div>
// // //           )}
// // //         </form>
// // //       </div>
// // //     </section>
// // //   );
// // // }

// // // function Field({ label, name, type = "text" }: { label: string; name: string; type?: string }) {
// // //   return (
// // //     <div>
// // //       <label className="mb-2 block font-serif text-[10px] tracking-[0.3em] text-charcoal/50">
// // //         {label.toUpperCase()}
// // //       </label>
// // //       <input
// // //         type={type}
// // //         name={name}
// // //         className="w-full rounded-2xl border border-charcoal/15 bg-white/60 px-5 py-3 text-sm text-charcoal placeholder:text-charcoal/40 focus:border-forest focus:outline-none"
// // //       />
// // //     </div>
// // //   );
// // // }

// // // // ---------- Footer ----------
// // // function Footer() {
// // //   const year = new Date().getFullYear();
// // //   return (
// // //     <footer className="relative bg-charcoal px-6 py-20 sm:px-10 sm:py-24">
// // //       <div className="mx-auto grid max-w-[1400px] gap-14 lg:grid-cols-12">
// // //         <div className="lg:col-span-4">
// // //           {/* <img src={logoAsset} alt="Nakshatra Natural" className="h-10 brightness-0 invert" /> */}
// // //       <div className="flex items-center gap-2 sm:gap-3 md:gap-4">
// // //               <img
// // //                 src={logoAsset}
// // //                 alt="Nakshatra Natural"
// // //                 className="h-7 w-auto sm:h-9 md:h-10"
// // //               />

// // //               <img
// // //                 src={logoAssetNames}
// // //                 alt="Nakshatra Natural"
// // //                 className="h-6 w-auto sm:h-8 md:h-10"
// // //               />
// // //             </div>
// // //           <p className="mt-6 max-w-xs text-sm leading-relaxed text-ivory/60">
// // //             A global ingredients house crafting premium food colouring solutions with
// // //             quality, consistency and innovation.
// // //           </p>
// // //           <form onSubmit={(e) => e.preventDefault()} className="mt-8 flex overflow-hidden rounded-full border border-ivory/20">
// // //             <input
// // //               type="email"
// // //               placeholder="Email for updates"
// // //               className="flex-1 bg-transparent px-5 py-3 text-sm text-ivory placeholder:text-ivory/40 focus:outline-none"
// // //             />
// // //             <button className="bg-champagne px-5 text-xs tracking-[0.2em] text-charcoal transition-colors hover:bg-ivory">
// // //               JOIN
// // //             </button>
// // //           </form>
// // //         </div>
// // //         <FooterCol
// // //           title="Products"
// // //           links={["Natural Colours", "Synthetic Colours", "Lake Colours", "Liquid Systems", "Bespoke Blends"]}
// // //         />
// // //         <FooterCol
// // //           title="Industries"
// // //           links={["Bakery", "Confectionery", "Dairy", "Beverages", "Pharmaceutical", "Nutraceutical"]}
// // //         />
// // //         <FooterCol
// // //           title="Company"
// // //           links={["About", "Manufacturing", "R&D", "Sustainability", "Careers", "Contact"]}
// // //         />
// // //       </div>
// // //       <div className="mx-auto mt-16 flex max-w-[1400px] flex-col-reverse items-start justify-between gap-6 border-t border-ivory/10 pt-8 text-xs text-ivory/50 sm:flex-row sm:items-center">
// // //         <span>© {year} Nakshatra Natural. All rights reserved.</span>
// // //         <div className="flex flex-wrap items-center gap-x-6 gap-y-2 font-serif tracking-[0.25em]">
// // //           <Link to="/" className="hover:text-champagne">BACK TO GATEWAY</Link>
// // //           <a href="#" className="hover:text-champagne">PRIVACY</a>
// // //           <a href="#" className="hover:text-champagne">TERMS</a>
// // //         </div>
// // //       </div>
// // //     </footer>
// // //   );
// // // }
// // // function FooterCol({ title, links }: { title: string; links: string[] }) {
// // //   return (
// // //     <div className="lg:col-span-2">
// // //       <div className="mb-5 font-serif text-[11px] tracking-[0.3em] text-champagne/80">
// // //         {title.toUpperCase()}
// // //       </div>
// // //       <ul className="space-y-3 text-sm text-ivory/70">
// // //         {links.map((l) => (
// // //           <li key={l}>
// // //             <a href="#" className="transition-colors hover:text-champagne">{l}</a>
// // //           </li>
// // //         ))}
// // //       </ul>
// // //     </div>
// // //   );
// // // }

// // // // ---------- Page ----------
// // // function FoodColorsPage() {
// // //   const reduced = useReducedMotion();
// // //   useEffect(() => {
// // //     if (reduced) return;
// // //     const lenis = new Lenis({
// // //       duration: 1.2,
// // //       easing: (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
// // //       smoothWheel: true,
// // //     });
// // //     let raf = 0;
// // //     const loop = (time: number) => {
// // //       lenis.raf(time);
// // //       raf = requestAnimationFrame(loop);
// // //     };
// // //     raf = requestAnimationFrame(loop);
// // //     return () => {
// // //       cancelAnimationFrame(raf);
// // //       lenis.destroy();
// // //     };
// // //   }, [reduced]);

// // //   return (
// // //     <main className="relative min-h-screen bg-ivory text-charcoal">
// // //       <AmbientCursor />
// // //       <TopNav />
// // //       <Hero />
// // //       <IntroSection />
// // //       <WhySection />
// // //       <ProductsSection />
// // //       <IndustriesSection />
// // //       <ManufacturingSection />
// // //       <RndQualitySection />
// // //       <GlobalSection />
// // //       <ApplicationsSection />
// // //       <SustainabilitySection />
// // //       <FaqSection />
// // //       <ContactSection />
// // //       <Footer />
// // //     </main>
// // //   );
// // // }


// // import { createFileRoute, Link } from "@tanstack/react-router";
// // import {
// //   useEffect,
// //   useMemo,
// //   useRef,
// //   useState,
// //   type MouseEvent as ReactMouseEvent,
// // } from "react";
// // import {
// //   AnimatePresence,
// //   motion,
// //   useMotionValue,
// //   useReducedMotion,
// //   useScroll,
// //   useSpring,
// //   useTransform,
// //   type Variants,
// // } from "framer-motion";
// // import Lenis from "lenis";

// // import logoAsset from "@/assets/images/SVG/mainlogo.svg";
// // import logoAssetName from "@/assets/images/PNG/Black-version.png";
// // import logoAssetNames from "@/assets/images/PNG/Primary-Color-version.png";
// // import heroImg from "@/assets/fc-hero.jpg";
// // import naturalImg from "@/assets/fc-natural.jpg";
// // import syntheticImg from "@/assets/fc-synthetic.jpg";
// // import manufacturingImg from "@/assets/fc-manufacturing.jpg";
// // import rndImg from "@/assets/fc-rnd.jpg";
// // import applicationsImg from "@/assets/fc-applications.jpg";
// // import qualityImg from "@/assets/fc-quality.jpg";
// // import ingredientsImg from "@/assets/fc-ingredients.jpg";

// // import {
// //   foodColorProducts,
// //   productCategories,
// //   type ProductCategory,
// // } from "@/data/food-color-products";

// // export const Route = createFileRoute("/food-colors")({
// //   head: () => ({
// //     meta: [
// //       { title: "Food Colours Manufacturer & Global Supplier | Nakshatra Natural" },
// //       {
// //         name: "description",
// //         content:
// //           "Nakshatra Natural is a global manufacturer, exporter and supplier of premium natural and synthetic food colours. Powders, liquids and coloring solutions engineered for bakery, confectionery, dairy, beverages, nutraceuticals and more.",
// //       },
// //       { property: "og:title", content: "Food Colours Manufacturer & Global Supplier | Nakshatra Natural" },
// //       {
// //         property: "og:description",
// //         content:
// //           "Premium natural and synthetic food colour solutions. Manufactured in India, trusted across 40+ countries for consistency, purity and precision.",
// //       },
// //       { property: "og:type", content: "website" },
// //       { property: "og:url", content: "https://nakshatra-gateway-hub.lovable.app/food-colors" },
// //       { name: "twitter:card", content: "summary_large_image" },
// //     ],
// //     links: [
// //       { rel: "canonical", href: "https://nakshatra-gateway-hub.lovable.app/food-colors" },
// //     ],
// //     scripts: [
// //       {
// //         type: "application/ld+json",
// //         children: JSON.stringify({
// //           "@context": "https://schema.org",
// //           "@type": "Organization",
// //           name: "Nakshatra Natural — Food Colours Division",
// //           url: "https://nakshatra-gateway-hub.lovable.app/food-colors",
// //           description:
// //             "Global manufacturer, exporter and supplier of natural and synthetic food colours, powders, liquids and coloring solutions.",
// //           areaServed: "Worldwide",
// //           makesOffer: [
// //             { "@type": "Offer", name: "Natural Food Colours" },
// //             { "@type": "Offer", name: "Synthetic Food Colours" },
// //             { "@type": "Offer", name: "Lake Colours" },
// //             { "@type": "Offer", name: "Liquid Food Colours" },
// //             { "@type": "Offer", name: "Blended Coloring Solutions" },
// //           ],
// //         }),
// //       },
// //     ],
// //   }),
// //   component: FoodColorsPage,
// // });

// // // Anchor id used to deep-link from a category card into its section on
// // // /products — keep this in sync with the same helper in
// // // src/routes/products/index.tsx.
// // function categoryAnchor(cat: string): string {
// //   return cat.toLowerCase().replace(/\s+/g, "-");
// // }

// // // ---------- Utilities (mirrors homepage design system) ----------
// // function Magnetic({
// //   children,
// //   strength = 0.35,
// //   className,
// // }: {
// //   children: React.ReactNode;
// //   strength?: number;
// //   className?: string;
// // }) {
// //   const ref = useRef<HTMLDivElement>(null);
// //   const x = useMotionValue(0);
// //   const y = useMotionValue(0);
// //   const sx = useSpring(x, { damping: 15, stiffness: 200, mass: 0.3 });
// //   const sy = useSpring(y, { damping: 15, stiffness: 200, mass: 0.3 });

// //   const onMove = (e: ReactMouseEvent<HTMLDivElement>) => {
// //     const el = ref.current;
// //     if (!el) return;
// //     const r = el.getBoundingClientRect();
// //     const dx = e.clientX - (r.left + r.width / 2);
// //     const dy = e.clientY - (r.top + r.height / 2);
// //     x.set(dx * strength);
// //     y.set(dy * strength);
// //   };
// //   const reset = () => {
// //     x.set(0);
// //     y.set(0);
// //   };
// //   return (
// //     <motion.div ref={ref} onMouseMove={onMove} onMouseLeave={reset} style={{ x: sx, y: sy }} className={className}>
// //       {children}
// //     </motion.div>
// //   );
// // }

// // function AmbientCursor() {
// //   const x = useMotionValue(-500);
// //   const y = useMotionValue(-500);
// //   const sx = useSpring(x, { damping: 30, stiffness: 200, mass: 0.4 });
// //   const sy = useSpring(y, { damping: 30, stiffness: 200, mass: 0.4 });
// //   useEffect(() => {
// //     const move = (e: MouseEvent) => {
// //       x.set(e.clientX);
// //       y.set(e.clientY);
// //     };
// //     window.addEventListener("mousemove", move);
// //     return () => window.removeEventListener("mousemove", move);
// //   }, [x, y]);
// //   return (
// //     <motion.div
// //       aria-hidden
// //       className="pointer-events-none fixed left-0 top-0 z-[60] hidden h-[520px] w-[520px] -translate-x-1/2 -translate-y-1/2 rounded-full md:block"
// //       style={{
// //         x: sx,
// //         y: sy,
// //         background:
// //           "radial-gradient(circle, color-mix(in oklab, var(--color-olive) 22%, transparent) 0%, transparent 65%)",
// //         mixBlendMode: "multiply",
// //       }}
// //     />
// //   );
// // }

// // const wordReveal: Variants = {
// //   hidden: { y: "110%" },
// //   visible: (i: number) => ({
// //     y: "0%",
// //     transition: { delay: 0.04 * i, duration: 0.8, ease: [0.22, 1, 0.36, 1] },
// //   }),
// // };
// // function RevealHeading({
// //   text,
// //   className,
// //   as: Tag = "h1",
// // }: {
// //   text: string;
// //   className?: string;
// //   as?: "h1" | "h2" | "h3";
// // }) {
// //   const words = text.split(" ");
// //   return (
// //     <Tag className={className}>
// //       {words.map((w, i) => (
// //         <span key={i} className="mr-[0.25em] inline-block overflow-hidden align-bottom">
// //           <motion.span
// //             className="inline-block"
// //             custom={i}
// //             initial="hidden"
// //             whileInView="visible"
// //             viewport={{ once: true, margin: "-10%" }}
// //             variants={wordReveal}
// //           >
// //             {w}
// //           </motion.span>
// //         </span>
// //       ))}
// //     </Tag>
// //   );
// // }

// // function Counter({ to, suffix = "", duration = 1.8 }: { to: number; suffix?: string; duration?: number }) {
// //   const [val, setVal] = useState(0);
// //   const ref = useRef<HTMLSpanElement>(null);
// //   useEffect(() => {
// //     const el = ref.current;
// //     if (!el) return;
// //     const io = new IntersectionObserver(
// //       ([e]) => {
// //         if (!e.isIntersecting) return;
// //         const start = performance.now();
// //         let raf = 0;
// //         const tick = (t: number) => {
// //           const p = Math.min(1, (t - start) / (duration * 1000));
// //           const eased = 1 - Math.pow(1 - p, 3);
// //           setVal(Math.round(to * eased));
// //           if (p < 1) raf = requestAnimationFrame(tick);
// //         };
// //         raf = requestAnimationFrame(tick);
// //         io.disconnect();
// //         return () => cancelAnimationFrame(raf);
// //       },
// //       { threshold: 0.4 },
// //     );
// //     io.observe(el);
// //     return () => io.disconnect();
// //   }, [to, duration]);
// //   return (
// //     <span ref={ref}>
// //       {val}
// //       {suffix}
// //     </span>
// //   );
// // }

// // // ---------- Nav ----------
// // function TopNav() {
// //   const [scrolled, setScrolled] = useState(false);
// //   useEffect(() => {
// //     const onScroll = () => setScrolled(window.scrollY > 40);
// //     onScroll();
// //     window.addEventListener("scroll", onScroll, { passive: true });
// //     return () => window.removeEventListener("scroll", onScroll);
// //   }, []);
// //   return (
// //     // <motion.header
// //     //   initial={{ y: -30, opacity: 0 }}
// //     //   animate={{ y: 0, opacity: 1 }}
// //     //   transition={{ duration: 0.9, delay: 0.2 }}
// //     //   className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
// //     //     scrolled ? "backdrop-blur-xl" : ""
// //     //   }`}
// //     //   style={{
// //     //     backgroundColor: 
// //     //       "color-mix(in oklab, var(--color-ivory) 78%, transparent)",
        
// //     //     borderBottom: scrolled ? "1px solid color-mix(in oklab, var(--color-charcoal) 8%, transparent)" : "1px solid transparent",
// //     //   }}
// //     // >
// //    <>
// //    <div className=" mx-auto flex max-w-[1400px] items-center justify-between px-6 py-4 sm:px-10">
// //         <Link to="/" className="flex items-center gap-3">
// //           <div className="flex items-center gap-1 sm:gap-2 md:gap-3">
// //               <img
// //                 src={logoAsset}
// //                 alt="Nakshatra Natural"
// //                 className="h-4 w-auto sm:h-9 md:h-10"
// //               />

// //               <img
// //                 src={logoAssetName}
// //                 alt="Nakshatra Natural"
// //                 className="h-4 w-auto sm:h-6 md:h-8"
// //               />
// //             </div>
// //         </Link>
// //         <nav className="hidden items-center gap-8 font-serif text-[11px] tracking-[0.3em] text-forest md:flex">
// //           <a href="#products" className="hover:text-forest">PRODUCTS</a>
// //           <a href="#industries" className="hover:text-forest">INDUSTRIES</a>
// //           <a href="#manufacturing" className="hover:text-forest">MANUFACTURING</a>
// //           <a href="#global" className="hover:text-forest">GLOBAL</a>
// //           <a href="#contact" className="hover:text-forest">CONTACT</a>
// //         </nav>
// //         {/* <Magnetic strength={0.3}> */}
// //           <a
// //             href="#contact"
// //             className="hidden rounded-full bg-forest px-5 py-2.5 text-[11px] tracking-[0.25em] text-ivory transition-colors hover:bg-charcoal sm:inline-block"
// //           >
// //             REQUEST SAMPLE
// //           </a>
// //         {/* </Magnetic> */}
// //       </div>
// //    </>
// //     // </motion.header>
// //   );
// // }

// // // ---------- Hero ----------
// // function Hero() {
// //   const ref = useRef<HTMLDivElement>(null);
// //   const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
// //   const y = useTransform(scrollYProgress, [0, 1], [0, 200]);
// //   const opacity = useTransform(scrollYProgress, [0, 0.75], [1, 0]);
// //   const scale = useTransform(scrollYProgress, [0, 1], [1, 1.08]);

// //   return (
// //     <section
// //       ref={ref}
// //       className="relative flex h-[100svh] w-full items-center justify-center overflow-hidden bg-charcoal grain-overlay"
// //     >
// //       <motion.div style={{ scale, y }} className="absolute inset-0">
// //         <img
// //           src={heroImg}
// //           alt="Premium natural food color pigments in laboratory glassware"
// //           width={1920}
// //           height={1280}
// //           className="h-full w-full object-cover"
// //         />
// //         <div
// //           aria-hidden
// //           className="absolute inset-0"
// //           style={{
// //             background:
// //               "linear-gradient(180deg, color-mix(in oklab, var(--color-charcoal) 40%, transparent) 0%, color-mix(in oklab, var(--color-charcoal) 25%, transparent) 40%, color-mix(in oklab, var(--color-charcoal) 85%, transparent) 100%)",
// //           }}
// //         />
// //       </motion.div>

// //       {/* Floating particles */}
// //       <div aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden">
// //         {Array.from({ length: 26 }).map((_, i) => {
// //           const size = 2 + ((i * 7) % 5);
// //           const left = (i * 47) % 100;
// //           const top = (i * 83) % 100;
// //           const dur = 9 + (i % 5) * 2;
// //           return (
// //             <motion.span
// //               key={i}
// //               className="absolute rounded-full"
// //               style={{
// //                 width: size,
// //                 height: size,
// //                 left: `${left}%`,
// //                 top: `${top}%`,
// //                 background: i % 2 ? "var(--color-champagne)" : "var(--color-olive)",
// //                 opacity: 0.5,
// //               }}
// //               animate={{ y: [0, -50, 0], opacity: [0.2, 0.7, 0.2] }}
// //               transition={{ duration: dur, repeat: Infinity, ease: "easeInOut", delay: (i % 6) * 0.5 }}
// //             />
// //           );
// //         })}
// //       </div>

// //       <motion.div style={{ opacity }} className="relative z-10 mx-auto max-w-[1200px] px-6 text-center sm:px-10">
// //         <motion.div
// //           initial={{ opacity: 0, y: 10 }}
// //           animate={{ opacity: 1, y: 0 }}
// //           transition={{ delay: 0.4, duration: 0.8 }}
// //           className="mb-8 flex items-center justify-center gap-3 font-serif text-[11px] tracking-[0.35em] text-champagne"
// //         >
// //           <span className="h-px w-8 bg-champagne/60" />
// //           NAKSHATRA NATURAL · FOOD COLOURS DIVISION
// //           <span className="h-px w-8 bg-champagne/60" />
// //         </motion.div>

// //         <RevealHeading
// //           text="Coloring Innovation. Naturally. Globally."
// //           className="mx-auto max-w-[16ch] text-balance text-[clamp(2.6rem,7.5vw,7rem)] font-light leading-[0.98] tracking-[-0.02em] text-ivory"
// //         />

// //         <motion.p
// //           initial={{ opacity: 0, y: 12 }}
// //           animate={{ opacity: 1, y: 0 }}
// //           transition={{ delay: 1.2, duration: 0.9 }}
// //           className="mx-auto mt-8 max-w-2xl font-serif text-lg italic leading-relaxed text-ivory/75 sm:text-xl"
// //         >
// //           A trusted manufacturer of premium food colouring solutions delivering
// //           quality, consistency and innovation across global industries.
// //         </motion.p>

// //         <motion.div
// //           initial={{ opacity: 0, y: 14 }}
// //           animate={{ opacity: 1, y: 0 }}
// //           transition={{ delay: 1.5, duration: 0.8 }}
// //           className="mt-12 flex flex-col items-center justify-center gap-4 sm:flex-row sm:gap-6"
// //         >
// //           {/* <Magnetic strength={0.4}> */}
// //             <a
// //               href="#products"
// //               className="group inline-flex items-center gap-4 rounded-full bg-champagne px-8 py-4 text-sm tracking-[0.2em] text-charcoal transition-colors hover:bg-ivory"
// //             >
// //               EXPLORE PRODUCTS
// //               <span className="inline-block transition-transform duration-500 group-hover:translate-x-1">→</span>
// //             </a>
// //           {/* </Magnetic> */}
// //           {/* <Magnetic strength={0.4}> */}
// //             <a
// //               href="#contact"
// //               className="inline-flex items-center gap-4 rounded-full border border-ivory/40 px-8 py-4 text-sm tracking-[0.2em] text-ivory backdrop-blur-md transition-colors hover:border-champagne hover:text-champagne"
// //             >
// //               CONTACT SALES
// //             </a>
// //           {/* </Magnetic> */}
// //         </motion.div>
// //       </motion.div>

// //       <motion.div
// //         aria-hidden
// //         initial={{ opacity: 0 }}
// //         animate={{ opacity: 1 }}
// //         transition={{ delay: 1.8, duration: 0.9 }}
// //         className="absolute bottom-8 left-1/2 -translate-x-1/2 font-serif text-[10px] tracking-[0.35em] text-ivory/60"
// //       >
// //         {/* <motion.div
// //           className="flex flex-col items-center gap-2"
// //           animate={{ y: [0, 6, 0] }}
// //           transition={{ duration: 2.4, repeat: Infinity, ease: "easeInOut" }}
// //         >
// //           SCROLL TO DISCOVER
// //           <span className="h-8 w-px bg-ivory/40" />
// //         </motion.div> */}
// //       </motion.div>
// //     </section>
// //   );
// // }

// // // ---------- Section shell ----------
// // function SectionKicker({ label }: { label: string }) {
// //   return (
// //     <div className=" flex items-center gap-3 font-serif text-[11px] tracking-[0.35em] text-forest/70">
// //       <span className="h-px w-8 bg-forest/40" />
// //       {label}
// //     </div>
// //   );
// // }

// // // ---------- Company Introduction ----------
// // function IntroSection() {
// //   return (
// //     <section className="relative bg-ivory px-6 py-28 sm:px-10 sm:py-40 grain-overlay">
// //       <div className="mx-auto grid max-w-[1400px] gap-14 lg:grid-cols-12 lg:gap-20">
// //         <div className="lg:col-span-5">
// //           <SectionKicker label="THE HOUSE OF COLOUR" />
// //           <RevealHeading
// //             as="h2"
// //             text="A century of colour, engineered for the modern world."
// //             className="text-[clamp(2rem,4.4vw,3.6rem)] font-light leading-[1.02] tracking-[-0.02em] text-charcoal"
// //           />
// //         </div>
// //         <div className="space-y-6 text-base leading-relaxed text-charcoal/75 lg:col-span-6 lg:col-start-7 sm:text-lg">
// //           <p>
// //             Nakshatra Natural's Food Colours division is a global manufacturer, exporter
// //             and supplier of premium <strong className="text-charcoal">natural food colours</strong>,
// //             <strong className="text-charcoal"> synthetic food colours</strong>, lakes, blends and
// //             liquid coloring solutions — engineered for the professionals who shape what the
// //             world eats and drinks.
// //           </p>
// //           <p>
// //             From our vertically integrated facility in India, we serve bakery,
// //             confectionery, dairy, beverage, nutraceutical and pharmaceutical brands across
// //             <strong className="text-charcoal"> 40+ countries</strong> with consistency, purity
// //             and precision that meet the most demanding international standards.
// //           </p>
// //           <div className="mt-10 grid grid-cols-3 gap-6 border-t border-charcoal/10 pt-10">
// //             {[
// //               { n: 40, s: "+", l: "Countries served" },
// //               { n: 250, s: "+", l: "Colour SKUs" },
// //               { n: 30, s: "y", l: "Of colour science" },
// //             ].map((s) => (
// //               <div key={s.l}>
// //                 <div className="text-3xl font-light tracking-tight text-forest sm:text-4xl">
// //                   <Counter to={s.n} suffix={s.s} />
// //                 </div>
// //                 <div className="mt-2 font-serif text-[11px] tracking-[0.25em] text-charcoal/50">
// //                   {s.l.toUpperCase()}
// //                 </div>
// //               </div>
// //             ))}
// //           </div>
// //         </div>
// //       </div>
// //     </section>
// //   );
// // }

// // // ---------- Why us ----------
// // function WhySection() {
// //   const items = [
// //     {
// //       k: "01",
// //       t: "Uncompromising Purity",
// //       d: "Food-grade raw materials, cleanroom processing and colour chemistry vetted by decades of practice.",
// //     },
// //     {
// //       k: "02",
// //       t: "Consistency at Scale",
// //       d: "Batch-to-batch shade fidelity backed by spectrophotometric control and automated dosing.",
// //     },
// //     {
// //       k: "03",
// //       t: "Global Compliance",
// //       d: "Formulations aligned with FDA, EU, FSSAI, JECFA and Halal, Kosher and organic frameworks.",
// //     },
// //     {
// //       k: "04",
// //       t: "Application-Led R&D",
// //       d: "Custom shade matching and stability engineering tailored to your finished product.",
// //     },
// //     {
// //       k: "05",
// //       t: "Sustainable Sourcing",
// //       d: "Traceable botanicals, low-waste processes and responsible partnerships with growers.",
// //     },
// //     {
// //       k: "06",
// //       t: "White-Glove Service",
// //       d: "Dedicated technical account managers, rapid sampling and global logistics support.",
// //     },
// //   ];
// //   return (
// //     <section className="relative bg-charcoal px-6 py-24 sm:px-10 sm:py-28">
// //       <div className="mx-auto max-w-[1400px]">
// //         <div className=" max-w-3xl">
// //           <div className=" flex items-center gap-3 font-serif text-[11px] tracking-[0.35em] text-champagne">
// //             <span className="h-px w-8 bg-champagne/50" />
// //             WHY NAKSHATRA NATURAL
// //           </div>
// //           <RevealHeading
// //             as="h2"
// //             text="Six standards. One uncompromising promise."
// //             className="text-[clamp(2rem,4.4vw,3.6rem)]  leading-[1.02] tracking-[-0.02em] "
// //           />
// //         </div>
// //         <div className="grid gap-px overflow-hidden rounded-3xl border border-ivory/10 bg-ivory/5 sm:grid-cols-2 lg:grid-cols-3">
// //           {items.map((it, i) => (
// //             <motion.div
// //               key={it.k}
// //               initial={{ opacity: 0, y: 24 }}
// //               whileInView={{ opacity: 1, y: 0 }}
// //               viewport={{ once: true, margin: "-10%" }}
// //               transition={{ duration: 0.8, delay: i * 0.06, ease: [0.22, 1, 0.36, 1] }}
// //               className="group relative bg-charcoal p-10 transition-colors hover:bg-forest/40"
// //             >
// //               <div className="mb-6 flex items-center justify-between font-serif text-[11px] tracking-[0.3em] text-champagne/70">
// //                 <span>{it.k}</span>
// //                 <span className="opacity-0 transition-opacity group-hover:opacity-100">→</span>
// //               </div>
// //               <h3 className="text-2xl font-light leading-tight text-ivory">{it.t}</h3>
// //               <p className="mt-4 text-sm leading-relaxed text-ivory/60">{it.d}</p>
// //             </motion.div>
// //           ))}
// //         </div>
// //       </div>
// //     </section>
// //   );
// // }

// // // ---------- Products ----------
// // // Each of the 5 real catalogue categories becomes one card here, sourced
// // // live from food-color-products.ts (counts, applications and forms are
// // // computed from the actual product data, not hardcoded).
// // type CategoryCard = {
// //   id: string; // anchor id — matches the section id on /products
// //   cat: ProductCategory;
// //   title: string;
// //   desc: string;
// //   apps: string[];
// //   forms: string[];
// //   image: string;
// //   accent: string;
// //   count: number;
// // };

// // const CATEGORY_META: Record<ProductCategory, { image: string; description: string; accent: string }> = {
// //   "Natural Colours": {
// //     image: naturalImg,
// //     description:
// //       "Plant-derived pigments — turmeric, beetroot, spirulina and chlorophyll — formulated for clean-label bakery, dairy and beverage applications.",
// //     accent: "color-mix(in oklab, #2f4635 60%, transparent)",
// //   },
// //   "Synthetic Colours": {
// //     image: syntheticImg,
// //     description:
// //       "High-strength, water-soluble dyes and granular colours engineered for consistent shade performance across food processing.",
// //     accent: "color-mix(in oklab, #f5c518 60%, transparent)",
// //   },
// //   "Lake Colours": {
// //     image: qualityImg,
// //     description:
// //       "Oil-dispersible aluminium lakes for fat-based, low-moisture systems — chocolate coatings, dry mixes and tablet coatings.",
// //     accent: "color-mix(in oklab, #6b3fa0 55%, transparent)",
// //   },
// //   "Liquid Colours": {
// //     image: rndImg,
// //     description:
// //       "Ready-to-dose liquid concentrates for high-throughput beverage, dairy and bakery lines — no pre-dispersion required.",
// //     accent: "color-mix(in oklab, #c1123b 55%, transparent)",
// //   },
// //   "Blended Solutions": {
// //     image: ingredientsImg,
// //     description:
// //       "Custom-blended shades developed and validated in our R&D lab to match your target hue and processing conditions.",
// //     accent: "color-mix(in oklab, #b3AE63 60%, transparent)",
// //   },
// // };

// // const PRODUCTS: CategoryCard[] = productCategories.map((cat) => {
// //   const items = foodColorProducts.filter((p) => p.category === cat);
// //   const apps = Array.from(new Set(items.flatMap((p) => p.applications))).slice(0, 5);
// //   const forms = Array.from(new Set(items.flatMap((p) => p.forms)));
// //   const meta = CATEGORY_META[cat];
// //   return {
// //     id: categoryAnchor(cat),
// //     cat,
// //     title: cat,
// //     desc: meta.description,
// //     apps,
// //     forms,
// //     image: meta.image,
// //     accent: meta.accent,
// //     count: items.length,
// //   };
// // });

// // const CATEGORIES = ["All", ...productCategories] as const;

// // function ProductCard({ p, i }: { p: CategoryCard; i: number }) {
// //   const ref = useRef<HTMLDivElement>(null);
// //   const rx = useMotionValue(0);
// //   const ry = useMotionValue(0);
// //   const srx = useSpring(rx, { damping: 20, stiffness: 180 });
// //   const sry = useSpring(ry, { damping: 20, stiffness: 180 });
// //   const [hover, setHover] = useState(false);

// //   const onMove = (e: ReactMouseEvent<HTMLDivElement>) => {
// //     const el = ref.current;
// //     if (!el) return;
// //     const r = el.getBoundingClientRect();
// //     const px = (e.clientX - r.left) / r.width - 0.5;
// //     const py = (e.clientY - r.top) / r.height - 0.5;
// //     ry.set(px * 6);
// //     rx.set(-py * 6);
// //   };
// //   const reset = () => {
// //     rx.set(0);
// //     ry.set(0);
// //     setHover(false);
// //   };

// //   return (
// //     <motion.div
// //       ref={ref}
// //       onMouseMove={onMove}
// //       onMouseEnter={() => setHover(true)}
// //       onMouseLeave={reset}
// //       initial={{ opacity: 0, y: 40 }}
// //       whileInView={{ opacity: 1, y: 0 }}
// //       viewport={{ once: true, margin: "-10%" }}
// //       transition={{ duration: 0.8, delay: (i % 3) * 0.08, ease: [0.22, 1, 0.36, 1] }}
// //       style={{ rotateX: srx, rotateY: sry, transformPerspective: 1200 }}
// //       className="group relative flex h-full flex-col overflow-hidden rounded-3xl border border-charcoal/8 bg-white/60 backdrop-blur-xl transition-shadow duration-500 hover:shadow-[0_30px_80px_-30px_rgba(20,25,20,0.25)]"
// //     >
// //       <div className="relative aspect-[4/2] overflow-hidden">
// //         <motion.img
// //           src={p.image}
// //           alt={p.title}
// //           loading="lazy"
// //           className="h-full w-full object-cover"
// //           animate={{ scale: hover ? 1.08 : 1.02 }}
// //           transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
// //         />
// //         <div
// //           aria-hidden
// //           className="absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100"
// //           style={{ background: `radial-gradient(60% 60% at 50% 100%, ${p.accent}, transparent 70%)` }}
// //         />
// //         <div className="absolute left-5 top-5 rounded-full bg-ivory/85 px-3 py-1 font-serif text-[10px] tracking-[0.25em] text-charcoal backdrop-blur-md">
// //           {p.title.toUpperCase()}
// //         </div>
// //         <div className="absolute bottom-5 right-5 rounded-full bg-charcoal/70 px-3 py-1 font-serif text-[10px] tracking-[0.2em] text-ivory backdrop-blur-md">
// //           {p.count} {p.count === 1 ? "COLOUR" : "COLOURS"}
// //         </div>
// //       </div>
// //       <div className="flex flex-1 flex-col p-4">
// //         <h3 className="text-2xl font-light leading-tight text-charcoal">{p.title}</h3>
// //         {/* <p className="mt-3 text-sm leading-relaxed text-charcoal/65">{p.desc}</p> */}
// //         <div className="mt-2 space-y-3 border-t border-charcoal/10 pt-5 font-serif text-[10px] tracking-[0.25em] text-charcoal/50">
// //           <div className="flex items-start gap-3">
// //             <span className="w-20 shrink-0">APPLICATIONS</span>
// //             <span className="text-charcoal/80">{p.apps.join(" · ")}</span>
// //           </div>
// //           <div className="flex items-start gap-3">
// //             <span className="w-20 shrink-0">FORMS</span>
// //             <span className="text-charcoal/80">{p.forms.join(" · ")}</span>
// //           </div>
// //         </div>
// //         <div className="mt-6 flex items-center justify-between">
// //           <Link
// //             to="/products/"
// //             search={{ category: p.cat }}
// //             hash={p.id}
// //             className="inline-flex items-center gap-2 text-xs tracking-[0.25em] text-forest transition-colors hover:text-charcoal"
// //           >
// //             VIEW DETAILS
// //             <motion.span
// //               aria-hidden
// //               animate={{ x: hover ? 4 : 0 }}
// //               transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
// //             >
// //               →
// //             </motion.span>
// //           </Link>
// //         </div>
// //       </div>
// //     </motion.div>
// //   );
// // }

// // function ProductsSection() {
// //   const [cat, setCat] = useState<(typeof CATEGORIES)[number]>("All");
// //   const [q, setQ] = useState("");
// //   const filtered = useMemo(
// //     () =>
// //       PRODUCTS.filter(
// //         (p) =>
// //           (cat === "All" || p.cat === cat) &&
// //           (q === "" ||
// //             p.title.toLowerCase().includes(q.toLowerCase()) ||
// //             p.desc.toLowerCase().includes(q.toLowerCase()) ||
// //             p.apps.some((a) => a.toLowerCase().includes(q.toLowerCase()))),
// //       ),
// //     [cat, q],
// //   );

// //   return (
// //     <section id="products" className="relative bg-ivory px-6 py-20 sm:px-10 sm:py-28 grain-overlay">
// //       <div className="mx-auto max-w-[1400px]">
// //         <div className="mb-16 flex flex-col items-start justify-between gap-8 sm:flex-row sm:items-end">
// //           <div>
// //             <SectionKicker label="OUR PRODUCTS" />
// //             <RevealHeading
// //               as="h2"
// //               text="A spectrum engineered for every craft."
// //               className="max-w-[16ch] text-[clamp(2rem,4.4vw,3.6rem)] font-light leading-[1.02] tracking-[-0.02em] text-charcoal"
// //             />
// //           </div>
// //           <p className="max-w-sm text-sm leading-relaxed text-charcoal/60">
// //             Natural pigments, synthetic dyes, lakes, liquid systems and bespoke blends —
// //             every formulation crafted to hold its hue from formulation to finished product.
// //           </p>
// //         </div>

// //         {/* Filters */}
// //         <div className="mb-12 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
// //           <div className="flex flex-wrap gap-2">
// //             {CATEGORIES.map((c) => (
// //               <button
// //                 key={c}
// //                 onClick={() => setCat(c)}
// //                 className={`rounded-full border px-4 py-2 text-[11px] tracking-[0.25em] transition-all ${
// //                   cat === c
// //                     ? "border-forest bg-forest text-ivory"
// //                     : "border-charcoal/15 bg-white/50 text-charcoal/70 hover:border-forest/60 hover:text-forest"
// //                 }`}
// //               >
// //                 {c.toUpperCase()}
// //               </button>
// //             ))}
// //           </div>
// //           <div className="relative w-full max-w-xs">
// //             <input
// //               value={q}
// //               onChange={(e) => setQ(e.target.value)}
// //               placeholder="Search colours, applications…"
// //               className="w-full rounded-full border border-charcoal/15 bg-white/60 px-5 py-3 text-sm text-charcoal placeholder:text-charcoal/40 backdrop-blur-md focus:border-forest focus:outline-none"
// //             />
// //           </div>
// //         </div>

// //         <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
// //           <AnimatePresence mode="popLayout">
// //             {filtered.map((p, i) => (
// //               <ProductCard key={p.id} p={p} i={i} />
// //             ))}
// //           </AnimatePresence>
// //         </div>
// //         {filtered.length === 0 && (
// //           <div className="py-20 text-center font-serif text-sm tracking-[0.2em] text-charcoal/50">
// //             NO PRODUCTS MATCH YOUR SEARCH.
// //           </div>
// //         )}
// //       </div>
// //     </section>
// //   );
// // }

// // // ---------- Industries ----------
// // function IndustriesSection() {
// //   const items = [
// //     { t: "Bakery", d: "Vibrant, bake-stable colours for creams, glazes and doughs." },
// //     { t: "Confectionery", d: "High-strength shades for hard sweets, gums and gummies." },
// //     { t: "Dairy", d: "Milk-protein compatible systems for yogurts, ice creams and cheese." },
// //     { t: "Beverages", d: "pH- and light-stable colours for still, carbonated and functional drinks." },
// //     { t: "Pharmaceutical", d: "Compliant colourants and lakes for tablets, capsules and syrups." },
// //     { t: "Nutraceutical", d: "Clean-label pigments for gummies, powders and effervescents." },
// //     { t: "Seasonings", d: "Free-flowing colour powders for spice blends and premixes." },
// //     { t: "Pet Food", d: "Safe, appetite-forward hues formulated for animal nutrition." },
// //     { t: "Processed Foods", d: "Cost-efficient blends for ready meals, sauces and snacks." },
// //   ];
// //   return (
// //     <section id="industries" className="relative bg-ivory px-6 py-20 sm:px-10 sm:py-20">
// //       <div className="mx-auto max-w-[1400px]">
// //         <div className="mb-5 grid gap-10 lg:grid-cols-12">
// //           <div className="lg:col-span-6">
// //             <SectionKicker label="INDUSTRIES WE SERVE" />
// //             <RevealHeading
// //               as="h2"
// //               text="Colour, tuned to the industries you know."
// //               className="text-[clamp(2rem,4.4vw,3.6rem)] font-light leading-[1.02] tracking-[-0.02em] text-charcoal"
// //             />
// //           </div>
// //           <p className="max-w-md text-base leading-relaxed text-charcoal/65 lg:col-span-5 lg:col-start-8">
// //             Our application scientists work alongside your product teams to formulate
// //             colour systems that survive processing, packaging and shelf life — without
// //             compromising sensory quality.
// //           </p>
// //         </div>

// //         <div className="grid grid-cols-1 gap-px overflow-hidden rounded-3xl border border-charcoal/10 bg-charcoal/10 sm:grid-cols-2 lg:grid-cols-3">
// //           {items.map((it, i) => (
// //             <motion.div
// //               key={it.t}
// //               initial={{ opacity: 0, y: 24 }}
// //               whileInView={{ opacity: 1, y: 0 }}
// //               viewport={{ once: true, margin: "-8%" }}
// //               transition={{ duration: 0.7, delay: (i % 3) * 0.08 }}
// //               className="group relative overflow-hidden bg-ivory p-5 transition-colors hover:bg-forest"
// //             >
// //               <div className="font-serif text-[11px] tracking-[0.3em] text-forest/60 transition-colors group-hover:text-champagne">
// //                 0{i + 1}
// //               </div>
// //               <h3 className="mt-6 text-3xl font-light leading-tight text-charcoal transition-colors group-hover:text-ivory">
// //                 {it.t}
// //               </h3>
// //               <p className="mt-3 text-sm leading-relaxed text-charcoal/60 transition-colors group-hover:text-ivory/75">
// //                 {it.d}
// //               </p>
// //               <span
// //                 aria-hidden
// //                 className="absolute bottom-8 right-8 text-xl text-charcoal/40 transition-all duration-500 group-hover:translate-x-1 group-hover:text-champagne"
// //               >
// //                 →
// //               </span>
// //             </motion.div>
// //           ))}
// //         </div>
// //       </div>
// //     </section>
// //   );
// // }

// // // ---------- Manufacturing ----------
// // function ManufacturingSection() {
// //   const steps = [
// //     { n: "01", t: "Raw Material Sourcing", d: "Traceable botanicals and pharma-grade chemistry from vetted global growers and partners." },
// //     { n: "02", t: "Extraction & Synthesis", d: "Advanced extraction, filtration and synthesis lines calibrated for maximum yield and purity." },
// //     { n: "03", t: "Standardisation", d: "Spectrophotometric standardisation ensures shade fidelity to your reference in every batch." },
// //     { n: "04", t: "Micronisation & Blending", d: "Precision milling and dry-blending under GMP conditions for uniform performance." },
// //     { n: "05", t: "Quality Assurance", d: "Physical, chemical and microbiological testing before every release." },
// //     { n: "06", t: "Packaging & Dispatch", d: "Moisture-safe, tamper-evident packing and global cold-chain-ready logistics." },
// //   ];
// //   const { scrollYProgress } = useScroll();
// //   const parY = useTransform(scrollYProgress, [0, 1], [-40, 40]);

// //   return (
// //     <section id="manufacturing" className="relative overflow-hidden bg-charcoal px-6 py-20 sm:px-10 sm:py-20">
// //       <motion.div style={{ y: parY }} className="absolute inset-0">
// //         <img src={manufacturingImg} alt="" aria-hidden loading="lazy" className="h-full w-full object-cover opacity-25" />
// //         <div className="absolute inset-0 bg-gradient-to-b from-charcoal via-charcoal/70 to-charcoal" />
// //       </motion.div>

// //       <div className="relative mx-auto max-w-[1400px]">
// //         <div className="mb-15 max-w-3xl">
// //           <div className=" flex items-center gap-3 font-serif text-[11px] tracking-[0.35em] text-champagne">
// //             <span className="h-px w-8 bg-champagne/60" />
// //             MANUFACTURING EXCELLENCE
// //           </div>
// //           <RevealHeading
// //             as="h2"
// //             text="Precision from raw ingredient to sealed pack."
// //             className="text-[clamp(2rem,4.4vw,3.6rem)] font-light leading-[1.02] tracking-[-0.02em] text-ivory"
// //           />
// //           <p className=" max-w-xl text-base leading-relaxed text-ivory/70">
// //             Our vertically integrated facility unites cleanroom processing, automated
// //             controls and time-honoured colour craft under a single roof.
// //           </p>
// //         </div>

// //         <div className="grid gap-14 lg:grid-cols-12">
// //           <div className="lg:col-span-5">
// //             <motion.div
// //               initial={{ opacity: 0, scale: 0.96 }}
// //               whileInView={{ opacity: 1, scale: 1 }}
// //               viewport={{ once: true }}
// //               transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
// //               className="sticky top-32 overflow-hidden rounded-3xl"
// //             >
// //               <img
// //                 src={manufacturingImg}
// //                 alt="Modern food ingredient manufacturing facility"
// //                 loading="lazy"
// //                 className="h-[520px] w-full object-cover"
// //               />
// //               <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-charcoal to-transparent p-8">
// //                 <div className="font-serif text-[11px] tracking-[0.3em] text-champagne">FACILITY · INDIA</div>
// //                 <div className="mt-2 text-2xl font-light text-ivory">GMP · HACCP · ISO 22000</div>
// //               </div>
// //             </motion.div>
// //           </div>
// //           <ol className="relative space-y-2 lg:col-span-7">
// //             {steps.map((s, i) => (
// //               <motion.li
// //                 key={s.n}
// //                 initial={{ opacity: 0, x: 30 }}
// //                 whileInView={{ opacity: 1, x: 0 }}
// //                 viewport={{ once: true, margin: "-10%" }}
// //                 transition={{ duration: 0.8, delay: i * 0.08 }}
// //                 className="group relative border-b border-ivory/10 py-8"
// //               >
// //                 <div className="flex items-start gap-8">
// //                   <span className="font-serif text-[11px] tracking-[0.3em] text-champagne/70">{s.n}</span>
// //                   <div className="flex-1">
// //                     <h3 className="text-2xl font-light text-ivory transition-colors group-hover:text-champagne">
// //                       {s.t}
// //                     </h3>
// //                     <p className="mt-2 text-sm leading-relaxed text-ivory/60">{s.d}</p>
// //                   </div>
// //                 </div>
// //               </motion.li>
// //             ))}
// //           </ol>
// //         </div>
// //       </div>
// //     </section>
// //   );
// // }

// // // ---------- R&D + Quality combined ----------
// // function RndQualitySection() {
// //   return (
// //     <section className="relative bg-ivory px-6 py-20 sm:px-10 sm:py-20">
// //       <div className="mx-auto grid max-w-[1400px] gap-16 lg:grid-cols-2 lg:gap-24">
// //         {/* R&D */}
// //         <div className="grid gap-8">
// //           <motion.div
// //             initial={{ opacity: 0, y: 30 }}
// //             whileInView={{ opacity: 1, y: 0 }}
// //             viewport={{ once: true }}
// //             transition={{ duration: 0.9 }}
// //             className="overflow-hidden rounded-3xl"
// //           >
// //             <img src={rndImg} alt="Colour research and development laboratory" loading="lazy" className="h-[420px] w-full object-cover" />
// //           </motion.div>
// //           <div>
// //             <SectionKicker label="RESEARCH & DEVELOPMENT" />
// //             <h2 className="mt-5 text-[clamp(1.8rem,3.4vw,2.6rem)] font-light leading-[1.05] tracking-[-0.02em] text-charcoal">
// //               Colour science that begins in the laboratory and ends on your line.
// //             </h2>
// //             <p className="mt-5 text-base leading-relaxed text-charcoal/65">
// //               Our R&D lab develops custom shades, tests stability across pH, temperature and
// //               light, and reformulates traditional colours for cleaner labels — so your product
// //               performs from prototype to peak shelf.
// //             </p>
// //             {/* <ul className="mt-6 space-y-3 text-sm text-charcoal/70">
// //               {[
// //                 "Custom shade matching to any reference",
// //                 "Accelerated stability & migration studies",
// //                 "Clean-label reformulation programmes",
// //                 "Application trials in bakery, dairy, beverage & pharma matrices",
// //               ].map((t) => (
// //                 <li key={t} className="flex gap-3">
// //                   <span className="mt-2 h-px w-4 bg-forest/50" />
// //                   {t}
// //                 </li>
// //               ))}
// //             </ul> */}
// //           </div>
// //         </div>

// //         {/* Quality */}
// //         <div className="grid gap-8">
// //           <motion.div
// //             initial={{ opacity: 0, y: 30 }}
// //             whileInView={{ opacity: 1, y: 0 }}
// //             viewport={{ once: true }}
// //             transition={{ duration: 0.9 }}
// //             className="overflow-hidden rounded-3xl"
// //           >
// //             <img src={qualityImg} alt="Quality assurance testing of food colour" loading="lazy" className="h-[420px] w-full object-cover" />
// //           </motion.div>
// //           <div>
// //             <SectionKicker label="QUALITY ASSURANCE" />
// //             <h2 className="text-[clamp(1.8rem,3.4vw,2.6rem)] font-light leading-[1.05] tracking-[-0.02em] text-charcoal">
// //               Every batch verified. Every shade defended.
// //             </h2>
// //             <p className="mt-5 text-base leading-relaxed text-charcoal/65">
// //               A dedicated QA team applies spectrophotometric, chromatographic and microbiological
// //               testing at every stage. Nothing leaves the facility without passing an audit trail
// //               your regulatory team can trust.
// //             </p>
           
// //           </div>
// //         </div>
// //       </div>
// //     </section>
// //   );
// // }

// // // ---------- Global Presence ----------
// // function GlobalSection() {
// //   const stats = [
// //     { n: 40, s: "+", l: "Countries" },
// //     { n: 6, s: "", l: "Continents" },
// //     { n: 250, s: "+", l: "Global partners" },
// //     { n: 99, s: "%", l: "On-time delivery" },
// //   ];
// //   // const regions = ["North America", "Europe", "Middle East", "South East Asia", "Africa", "Latin America", "Oceania"];
// //   const regions = [ "India", "China", "Germany", "Netharlands", "France", "Peru"];
// //   return (
// //     <section id="global" className="relative overflow-hidden bg-forest px-6 py-28 sm:px-10 sm:py-40">
// //       <div className="absolute inset-0 opacity-20">
// //         <svg viewBox="0 0 1200 500" className="h-full w-full">
// //           <defs>
// //             <radialGradient id="dot" cx="50%" cy="50%" r="50%">
// //               <stop offset="0%" stopColor="var(--color-champagne)" stopOpacity="1" />
// //               <stop offset="100%" stopColor="var(--color-champagne)" stopOpacity="0" />
// //             </radialGradient>
// //           </defs>
// //           {Array.from({ length: 480 }).map((_, i) => {
// //             const cx = (i * 53) % 1200;
// //             const cy = ((i * 71) % 480) + 10;
// //             return <circle key={i} cx={cx} cy={cy} r={1.3} fill="var(--color-champagne)" opacity={0.55} />;
// //           })}
// //           {/* highlight points */}
// //           {[
// //             [180, 160],
// //             [340, 200],
// //             [560, 240],
// //             [720, 200],
// //             [900, 260],
// //             [980, 340],
// //             [420, 320],
// //           ].map(([x, y], i) => (
// //             <g key={i}>
// //               <circle cx={x} cy={y} r={18} fill="url(#dot)" />
// //               <circle cx={x} cy={y} r={4} fill="var(--color-champagne)" />
// //             </g>
// //           ))}
// //         </svg>
// //       </div>

// //       <div className="relative mx-auto max-w-[1400px]">
// //         <div className="mb-20 max-w-3xl">
// //           <div className="mb-6 flex items-center gap-3 font-serif text-[11px] tracking-[0.35em] text-champagne">
// //             <span className="h-px w-8 bg-champagne/60" />
// //             GLOBAL PRESENCE
// //           </div>
// //           <RevealHeading
// //             as="h2"
// //             text="Made in India. Trusted across the world."
// //             className="text-[clamp(2rem,4.4vw,3.6rem)] font-light leading-[1.02] tracking-[-0.02em] text-ivory"
// //           />
// //         </div>

// //         <div className="grid gap-10 border-y border-ivory/15 py-14 sm:grid-cols-2 lg:grid-cols-4">
// //           {stats.map((s) => (
// //             <div key={s.l}>
// //               <div className="text-5xl font-light tracking-tight text-champagne sm:text-6xl">
// //                 <Counter to={s.n} suffix={s.s} />
// //               </div>
// //               <div className="mt-3 font-serif text-[11px] tracking-[0.3em] text-ivory/60">
// //                 {s.l.toUpperCase()}
// //               </div>
// //             </div>
// //           ))}
// //         </div>

// //         <div className="mt-14 flex flex-wrap gap-3">
// //           {regions.map((r) => (
// //             <span
// //               key={r}
// //               className="rounded-full border border-ivory/25 px-5 py-2 text-xs tracking-[0.2em] text-ivory/80 backdrop-blur-md"
// //             >
// //               {r.toUpperCase()}
// //             </span>
// //           ))}
// //         </div>
// //       </div>
// //     </section>
// //   );
// // }

// // // ---------- Applications ----------
// // function ApplicationsSection() {
// //   return (
// //     <section className="relative bg-ivory px-6 py-28 sm:px-10 sm:py-40">
// //       <div className="mx-auto grid max-w-[1400px] gap-16 lg:grid-cols-12 lg:items-center">
// //         <div className="lg:col-span-5">
// //           <SectionKicker label="APPLICATIONS" />
// //           <RevealHeading
// //             as="h2"
// //             text="From the first sip to the final bite."
// //             className="text-[clamp(2rem,4.4vw,3.6rem)] font-light leading-[1.02] tracking-[-0.02em] text-charcoal"
// //           />
// //           <p className="mt-6 text-base leading-relaxed text-charcoal/65">
// //             Our food colouring solutions bring quiet luxury to everyday products —
// //             baked goods, ice creams, gummies, syrups, sauces, sports drinks,
// //             supplements, tablets, pet food and beyond.
// //           </p>
// //           <a
// //             href="#products"
// //             className="mt-8 inline-flex items-center gap-3 text-sm tracking-[0.25em] text-forest hover:text-charcoal"
// //           >
// //             SEE PRODUCT CATALOGUE
// //             <span aria-hidden>→</span>
// //           </a>
// //         </div>
// //         <motion.div
// //           initial={{ opacity: 0, scale: 0.95 }}
// //           whileInView={{ opacity: 1, scale: 1 }}
// //           viewport={{ once: true }}
// //           transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
// //           className="overflow-hidden rounded-3xl lg:col-span-7"
// //         >
// //           <img src={applicationsImg} alt="Colourful food applications across bakery, confectionery and beverages" loading="lazy" className="h-[540px] w-full object-cover" />
// //         </motion.div>
// //       </div>
// //     </section>
// //   );
// // }

// // // ---------- Sustainability ----------
// // function SustainabilitySection() {
// //   const items = [
// //     { t: "Responsible Sourcing", d: "Long-term partnerships with growers who honour soil, water and community." },
// //     { t: "Low-Impact Processing", d: "Energy-efficient extraction, closed-loop water systems and waste minimisation." },
// //     { t: "Cleaner Labels", d: "Progressive shift toward plant-based, allergen-free and traceable ingredients." },
// //   ];
// //   return (
// //     <section className="relative bg-ivory px-6 py-20 sm:px-10 sm:py-20 grain-overlay">
// //       <div className="mx-auto max-w-[1400px]">
// //         <div className=" max-w-3xl">
// //           <SectionKicker label="SUSTAINABILITY" />
// //           <RevealHeading
// //             as="h2"
// //             text="Colour today, without compromising tomorrow."
// //             className="text-[clamp(2rem,4.4vw,3.6rem)] font-light leading-[1.02] tracking-[-0.02em] text-charcoal"
// //           />
// //         </div>
// //         <div className="grid gap-6 md:grid-cols-3">
// //           {items.map((it, i) => (
// //             <motion.div
// //               key={it.t}
// //               initial={{ opacity: 0, y: 24 }}
// //               whileInView={{ opacity: 1, y: 0 }}
// //               viewport={{ once: true, margin: "-10%" }}
// //               transition={{ duration: 0.7, delay: i * 0.1 }}
// //               className="rounded-3xl border border-charcoal/10 bg-white/60 p-8 backdrop-blur-md"
// //             >
// //               <div className="font-serif text-[11px] tracking-[0.3em] text-forest/70">0{i + 1}</div>
// //               <h3 className="mt-4 text-2xl font-light text-charcoal">{it.t}</h3>
// //               <p className="mt-3 text-sm leading-relaxed text-charcoal/65">{it.d}</p>
// //             </motion.div>
// //           ))}
// //         </div>
// //       </div>
// //     </section>
// //   );
// // }

// // // ---------- FAQ ----------
// // function FaqSection() {
// //   const faqs = [
// //     {
// //       q: "Do you supply both natural and synthetic food colours?",
// //       a: "Yes. Our portfolio includes plant-derived natural pigments, high-strength synthetic dyes, aluminium lakes, liquid systems and bespoke blends for every application.",
// //     },
// //     {
// //       q: "Which regulatory certifications do you hold?",
// //       a: "Our facility is FSSAI, ISO 22000 and HACCP certified with product-level approvals covering FDA, EU, JECFA, Halal and Kosher frameworks.",
// //     },
// //     {
// //       q: "Do you offer custom shade development?",
// //       a: "Absolutely. Share a physical reference or Pantone/spectral data and our R&D lab will engineer a shade that matches your finished product performance.",
// //     },
// //     {
// //       q: "What are typical order quantities and lead times?",
// //       a: "MOQs start at 25 kg for standard SKUs and 100 kg for custom blends. Global lead times range from 2 to 6 weeks depending on formulation and destination.",
// //     },
// //     {
// //       q: "Can you support export documentation and logistics?",
// //       a: "Yes. Our export team manages COA, MSDS, phytosanitary paperwork and coordinates door-to-door logistics across 40+ countries.",
// //     },
// //   ];
// //   const [open, setOpen] = useState<number | null>(0);
// //   return (
// //     <section className="relative bg-charcoal px-6 py-20 sm:px-10 sm:py-20">
// //       <div className="mx-auto grid max-w-[1400px] gap-14 lg:grid-cols-12">
// //         <div className="lg:col-span-4">
// //           <div className="mb-6 flex items-center gap-3 font-serif text-[11px] tracking-[0.35em] text-champagne">
// //             <span className="h-px w-8 bg-champagne/60" />
// //             FREQUENTLY ASKED
// //           </div>
// //           <RevealHeading
// //             as="h2"
// //             text="Answers, honestly."
// //             className="text-[clamp(2rem,4vw,3.2rem)] font-light leading-[1.02] tracking-[-0.02em] text-ivory"
// //           />
// //           <p className="mt-5 max-w-sm text-sm leading-relaxed text-ivory/60">
// //             Everything B2B teams typically ask before we begin a technical
// //             conversation.
// //           </p>
// //         </div>
// //         <div className="lg:col-span-8">
// //           {faqs.map((f, i) => {
// //             const isOpen = open === i;
// //             return (
// //               <div key={f.q} className="border-b border-ivory/15">
// //                 <button
// //                   onClick={() => setOpen(isOpen ? null : i)}
// //                   className="flex w-full items-center justify-between gap-6 py-6 text-left transition-colors hover:text-champagne"
// //                 >
// //                   <span className="text-lg font-light text-ivory sm:text-xl">{f.q}</span>
// //                   <motion.span
// //                     aria-hidden
// //                     animate={{ rotate: isOpen ? 45 : 0 }}
// //                     className="text-2xl font-light text-champagne"
// //                   >
// //                     +
// //                   </motion.span>
// //                 </button>
// //                 <AnimatePresence initial={false}>
// //                   {isOpen && (
// //                     <motion.div
// //                       initial={{ height: 0, opacity: 0 }}
// //                       animate={{ height: "auto", opacity: 1 }}
// //                       exit={{ height: 0, opacity: 0 }}
// //                       transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
// //                       className="overflow-hidden"
// //                     >
// //                       <p className="pb-6 pr-10 text-sm leading-relaxed text-ivory/65 sm:text-base">
// //                         {f.a}
// //                       </p>
// //                     </motion.div>
// //                   )}
// //                 </AnimatePresence>
// //               </div>
// //             );
// //           })}
// //         </div>
// //       </div>
// //     </section>
// //   );
// // }

// // // ---------- Contact ----------
// // function ContactSection() {
// //   const [sent, setSent] = useState(false);
// //   return (
// //     <section id="contact" className="relative bg-ivory px-6 py-20 sm:px-10 sm:py-20 grain-overlay">
// //       <div className="mx-auto grid max-w-[1400px] gap-16 lg:grid-cols-12">
// //         <div className="lg:col-span-6">
// //           <SectionKicker label="LET'S TALK COLOUR" />
// //           <RevealHeading
// //             as="h2"
// //             text="Bring your product to life. Start with a sample."
// //             className="text-[clamp(2.2rem,5vw,4.4rem)] font-light leading-[0.98] tracking-[-0.02em] text-charcoal"
// //           />
// //           <p className=" max-w-md text-base leading-relaxed text-charcoal/65">
// //             Tell us about your application and we'll send a technical dossier and
// //             colour sample within 48 hours.
// //           </p>
// //           <div className="mt-12 space-y-5 font-serif text-sm tracking-[0.15em] text-charcoal/70">
// //             <div>
// //               <div className="text-[10px] tracking-[0.3em] text-charcoal/45">EMAIL</div>
// //               <a href="mailto:foodcolors@nakshatranatural.com" className="mt-1 block text-lg text-charcoal hover:text-forest">
// //                 Info@nakshatranatural.com
// //               </a>
// //             </div>
// //             <div>
// //               <div className="text-[10px] tracking-[0.3em] text-charcoal/45">SALES</div>
// //               <a href="tel:+910000000000" className="mt-1 block text-lg text-charcoal hover:text-forest">
// //                 +91 97734 04147
// //               </a>
// //             </div>
// //             <div>
// //               <div className="text-[10px] tracking-[0.3em] text-charcoal/45">FACILITY</div>
// //               <div className="mt-1 text-lg text-charcoal">Ahmedabad, Gujarat · India</div>
// //             </div>
// //           </div>
// //         </div>
// //         <form
// //           onSubmit={(e) => {
// //             e.preventDefault();
// //             setSent(true);
// //           }}
// //           className="rounded-3xl border border-charcoal/10 bg-white/60 p-8 backdrop-blur-xl lg:col-span-6 sm:p-10"
// //         >
// //           {sent ? (
// //             <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="flex h-full min-h-[400px] flex-col items-center justify-center text-center">
// //               <div className="text-6xl">✽</div>
// //               <h3 className="mt-6 text-2xl font-light text-charcoal">Thank you.</h3>
// //               <p className="mt-3 max-w-xs text-sm text-charcoal/60">
// //                 Our technical team will be in touch within 48 hours with samples and a dossier.
// //               </p>
// //             </motion.div>
// //           ) : (
// //             <div className="grid gap-5">
// //               <div className="grid gap-5 sm:grid-cols-2">
// //                 <Field label="Full name" name="name" />
// //                 <Field label="Company" name="company" />
// //               </div>
// //               <div className="grid gap-5 sm:grid-cols-2">
// //                 <Field label="Email" name="email" type="email" />
// //                 <Field label="Country" name="country" />
// //               </div>
// //               <Field label="Application / industry" name="industry" />
// //               <div>
// //                 <label className="mb-2 block font-serif text-[10px] tracking-[0.3em] text-charcoal/50">
// //                   YOUR PROJECT
// //                 </label>
// //                 <textarea
// //                   name="message"
// //                   rows={5}
// //                   className="w-full resize-none rounded-2xl border border-charcoal/15 bg-white/60 px-5 py-4 text-sm text-charcoal placeholder:text-charcoal/40 focus:border-forest focus:outline-none"
// //                   placeholder="Tell us about the product, target shade and volumes…"
// //                 />
// //               </div>
// //               {/* <Magnetic strength={0.3}> */}
// //                 <button
// //                   type="submit"
// //                   className="mt-2 w-full rounded-full bg-forest px-8 py-4 text-sm tracking-[0.25em] text-ivory transition-colors hover:bg-charcoal sm:w-auto"
// //                 >
// //                   REQUEST SAMPLE
// //                 </button>
// //               {/* </Magnetic> */}
// //             </div>
// //           )}
// //         </form>
// //       </div>
// //     </section>
// //   );
// // }

// // function Field({ label, name, type = "text" }: { label: string; name: string; type?: string }) {
// //   return (
// //     <div>
// //       <label className="mb-2 block font-serif text-[10px] tracking-[0.3em] text-charcoal/50">
// //         {label.toUpperCase()}
// //       </label>
// //       <input
// //         type={type}
// //         name={name}
// //         className="w-full rounded-2xl border border-charcoal/15 bg-white/60 px-5 py-3 text-sm text-charcoal placeholder:text-charcoal/40 focus:border-forest focus:outline-none"
// //       />
// //     </div>
// //   );
// // }

// // // ---------- Footer ----------
// // function Footer() {
// //   const year = new Date().getFullYear();
// //   return (
// //     <footer className="relative bg-charcoal px-6 py-20 sm:px-10 sm:py-24">
// //       <div className="mx-auto grid max-w-[1400px] gap-14 lg:grid-cols-12">
// //         <div className="lg:col-span-4">
// //           {/* <img src={logoAsset} alt="Nakshatra Natural" className="h-10 brightness-0 invert" /> */}
// //       <div className="flex items-center gap-2 sm:gap-3 md:gap-4">
// //               <img
// //                 src={logoAsset}
// //                 alt="Nakshatra Natural"
// //                 className="h-7 w-auto sm:h-9 md:h-10"
// //               />

// //               <img
// //                 src={logoAssetNames}
// //                 alt="Nakshatra Natural"
// //                 className="h-6 w-auto sm:h-8 md:h-10"
// //               />
// //             </div>
// //           <p className="mt-6 max-w-xs text-sm leading-relaxed text-ivory/60">
// //             A global ingredients house crafting premium food colouring solutions with
// //             quality, consistency and innovation.
// //           </p>
// //           <form onSubmit={(e) => e.preventDefault()} className="mt-8 flex overflow-hidden rounded-full border border-ivory/20">
// //             <input
// //               type="email"
// //               placeholder="Email for updates"
// //               className="flex-1 bg-transparent px-5 py-3 text-sm text-ivory placeholder:text-ivory/40 focus:outline-none"
// //             />
// //             <button className="bg-champagne px-5 text-xs tracking-[0.2em] text-charcoal transition-colors hover:bg-ivory">
// //               JOIN
// //             </button>
// //           </form>
// //         </div>
// //         <FooterCol
// //           title="Products"
// //           links={["Natural Colours", "Synthetic Colours", "Lake Colours", "Liquid Colours", "Blended Solutions"]}
// //         />
// //         <FooterCol
// //           title="Industries"
// //           links={["Bakery", "Confectionery", "Dairy", "Beverages", "Pharmaceutical", "Nutraceutical"]}
// //         />
// //         <FooterCol
// //           title="Company"
// //           links={["About", "Manufacturing", "R&D", "Sustainability", "Careers", "Contact"]}
// //         />
// //       </div>
// //       <div className="mx-auto mt-16 flex max-w-[1400px] flex-col-reverse items-start justify-between gap-6 border-t border-ivory/10 pt-8 text-xs text-ivory/50 sm:flex-row sm:items-center">
// //         <span>© {year} Nakshatra Natural. All rights reserved.</span>
// //         <div className="flex flex-wrap items-center gap-x-6 gap-y-2 font-serif tracking-[0.25em]">
// //           <Link to="/" className="hover:text-champagne">BACK TO GATEWAY</Link>
// //           <a href="#" className="hover:text-champagne">PRIVACY</a>
// //           <a href="#" className="hover:text-champagne">TERMS</a>
// //         </div>
// //       </div>
// //     </footer>
// //   );
// // }
// // function FooterCol({ title, links }: { title: string; links: string[] }) {
// //   return (
// //     <div className="lg:col-span-2">
// //       <div className="mb-5 font-serif text-[11px] tracking-[0.3em] text-champagne/80">
// //         {title.toUpperCase()}
// //       </div>
// //       <ul className="space-y-3 text-sm text-ivory/70">
// //         {links.map((l) => (
// //           <li key={l}>
// //             <a href="#" className="transition-colors hover:text-champagne">{l}</a>
// //           </li>
// //         ))}
// //       </ul>
// //     </div>
// //   );
// // }

// // // ---------- Page ----------
// // function FoodColorsPage() {
// //   const reduced = useReducedMotion();
// //   useEffect(() => {
// //     if (reduced) return;
// //     const lenis = new Lenis({
// //       duration: 1.2,
// //       easing: (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
// //       smoothWheel: true,
// //     });
// //     let raf = 0;
// //     const loop = (time: number) => {
// //       lenis.raf(time);
// //       raf = requestAnimationFrame(loop);
// //     };
// //     raf = requestAnimationFrame(loop);
// //     return () => {
// //       cancelAnimationFrame(raf);
// //       lenis.destroy();
// //     };
// //   }, [reduced]);

// //   return (
// //     <main className="relative min-h-screen bg-ivory text-charcoal">
// //       <AmbientCursor />
// //       <TopNav />
// //       <Hero />
// //       <IntroSection />
// //       <WhySection />
// //       <ProductsSection />
// //       <IndustriesSection />
// //       <ManufacturingSection />
// //       <RndQualitySection />
// //       <GlobalSection />
// //       <ApplicationsSection />
// //       <SustainabilitySection />
// //       <FaqSection />
// //       <ContactSection />
// //       <Footer />
// //     </main>
// //   );
// // }
// import { createFileRoute, Link } from "@tanstack/react-router";
// import {
//   useEffect,
//   useMemo,
//   useRef,
//   useState,
//   type MouseEvent as ReactMouseEvent,
// } from "react";
// import {
//   AnimatePresence,
//   motion,
//   useMotionValue,
//   useReducedMotion,
//   useScroll,
//   useSpring,
//   useTransform,
//   type Variants,
// } from "framer-motion";
// import Lenis from "lenis";

// import logoAsset from "@/assets/images/SVG/mainlogo.svg";
// import logoAssetName from "@/assets/images/PNG/Black-version.png";
// import logoAssetNames from "@/assets/images/PNG/Primary-Color-version.png";
// import heroImg from "@/assets/fc-hero.jpg";
// import naturalImg from "@/assets/fc-natural.jpg";
// import syntheticImg from "@/assets/fc-synthetic.jpg";
// import manufacturingImg from "@/assets/fc-manufacturing.jpg";
// import rndImg from "@/assets/fc-rnd.jpg";
// import applicationsImg from "@/assets/fc-applications.jpg";
// import qualityImg from "@/assets/fc-quality.jpg";
// import ingredientsImg from "@/assets/fc-ingredients.jpg";

// import {
//   foodColorProducts,
//   productCategories,
//   type ProductCategory,
// } from "@/data/food-color-products";

// export const Route = createFileRoute("/food-colors")({
//   head: () => ({
//     meta: [
//       { title: "Food Colours Manufacturer & Global Supplier | Nakshatra Natural" },
//       {
//         name: "description",
//         content:
//           "Nakshatra Natural is a global manufacturer, exporter and supplier of premium natural and synthetic food colours. Powders, liquids and coloring solutions engineered for bakery, confectionery, dairy, beverages, nutraceuticals and more.",
//       },
//       { property: "og:title", content: "Food Colours Manufacturer & Global Supplier | Nakshatra Natural" },
//       {
//         property: "og:description",
//         content:
//           "Premium natural and synthetic food colour solutions. Manufactured in India, trusted across 40+ countries for consistency, purity and precision.",
//       },
//       { property: "og:type", content: "website" },
//       { property: "og:url", content: "https://nakshatra-gateway-hub.lovable.app/food-colors" },
//       { name: "twitter:card", content: "summary_large_image" },
//     ],
//     links: [
//       { rel: "canonical", href: "https://nakshatra-gateway-hub.lovable.app/food-colors" },
//     ],
//     scripts: [
//       {
//         type: "application/ld+json",
//         children: JSON.stringify({
//           "@context": "https://schema.org",
//           "@type": "Organization",
//           name: "Nakshatra Natural — Food Colours Division",
//           url: "https://nakshatra-gateway-hub.lovable.app/food-colors",
//           description:
//             "Global manufacturer, exporter and supplier of natural and synthetic food colours, powders, liquids and coloring solutions.",
//           areaServed: "Worldwide",
//           makesOffer: [
//             { "@type": "Offer", name: "Natural Food Colours" },
//             { "@type": "Offer", name: "Synthetic Food Colours" },
//             { "@type": "Offer", name: "Lake Colours" },
//             { "@type": "Offer", name: "Liquid Food Colours" },
//             { "@type": "Offer", name: "Blended Coloring Solutions" },
//           ],
//         }),
//       },
//     ],
//   }),
//   component: FoodColorsPage,
// });

// // Anchor id used to deep-link from a category card into its section on
// // /products — keep this in sync with the same helper in
// // src/routes/products/index.tsx.
// function categoryAnchor(cat: string): string {
//   return cat.toLowerCase().replace(/\s+/g, "-");
// }

// // ---------- Utilities (mirrors homepage design system) ----------
// function Magnetic({
//   children,
//   strength = 0.35,
//   className,
// }: {
//   children: React.ReactNode;
//   strength?: number;
//   className?: string;
// }) {
//   const ref = useRef<HTMLDivElement>(null);
//   const x = useMotionValue(0);
//   const y = useMotionValue(0);
//   const sx = useSpring(x, { damping: 15, stiffness: 200, mass: 0.3 });
//   const sy = useSpring(y, { damping: 15, stiffness: 200, mass: 0.3 });

//   const onMove = (e: ReactMouseEvent<HTMLDivElement>) => {
//     const el = ref.current;
//     if (!el) return;
//     const r = el.getBoundingClientRect();
//     const dx = e.clientX - (r.left + r.width / 2);
//     const dy = e.clientY - (r.top + r.height / 2);
//     x.set(dx * strength);
//     y.set(dy * strength);
//   };
//   const reset = () => {
//     x.set(0);
//     y.set(0);
//   };
//   return (
//     <motion.div ref={ref} onMouseMove={onMove} onMouseLeave={reset} style={{ x: sx, y: sy }} className={className}>
//       {children}
//     </motion.div>
//   );
// }

// function AmbientCursor() {
//   const x = useMotionValue(-500);
//   const y = useMotionValue(-500);
//   const sx = useSpring(x, { damping: 30, stiffness: 200, mass: 0.4 });
//   const sy = useSpring(y, { damping: 30, stiffness: 200, mass: 0.4 });
//   useEffect(() => {
//     const move = (e: MouseEvent) => {
//       x.set(e.clientX);
//       y.set(e.clientY);
//     };
//     window.addEventListener("mousemove", move);
//     return () => window.removeEventListener("mousemove", move);
//   }, [x, y]);
//   return (
//     <motion.div
//       aria-hidden
//       className="pointer-events-none fixed left-0 top-0 z-[60] hidden h-[520px] w-[520px] -translate-x-1/2 -translate-y-1/2 rounded-full md:block"
//       style={{
//         x: sx,
//         y: sy,
//         background:
//           "radial-gradient(circle, color-mix(in oklab, var(--color-olive) 22%, transparent) 0%, transparent 65%)",
//         mixBlendMode: "multiply",
//       }}
//     />
//   );
// }

// const wordReveal: Variants = {
//   hidden: { y: "110%" },
//   visible: (i: number) => ({
//     y: "0%",
//     transition: { delay: 0.04 * i, duration: 0.8, ease: [0.22, 1, 0.36, 1] },
//   }),
// };
// function RevealHeading({
//   text,
//   className,
//   as: Tag = "h1",
// }: {
//   text: string;
//   className?: string;
//   as?: "h1" | "h2" | "h3";
// }) {
//   const words = text.split(" ");
//   return (
//     <Tag className={className}>
//       {words.map((w, i) => (
//         <span key={i} className="mr-[0.25em] inline-block overflow-hidden align-bottom">
//           <motion.span
//             className="inline-block"
//             custom={i}
//             initial="hidden"
//             whileInView="visible"
//             viewport={{ once: true, margin: "-10%" }}
//             variants={wordReveal}
//           >
//             {w}
//           </motion.span>
//         </span>
//       ))}
//     </Tag>
//   );
// }

// function Counter({ to, suffix = "", duration = 1.8 }: { to: number; suffix?: string; duration?: number }) {
//   const [val, setVal] = useState(0);
//   const ref = useRef<HTMLSpanElement>(null);
//   useEffect(() => {
//     const el = ref.current;
//     if (!el) return;
//     const io = new IntersectionObserver(
//       ([e]) => {
//         if (!e.isIntersecting) return;
//         const start = performance.now();
//         let raf = 0;
//         const tick = (t: number) => {
//           const p = Math.min(1, (t - start) / (duration * 1000));
//           const eased = 1 - Math.pow(1 - p, 3);
//           setVal(Math.round(to * eased));
//           if (p < 1) raf = requestAnimationFrame(tick);
//         };
//         raf = requestAnimationFrame(tick);
//         io.disconnect();
//         return () => cancelAnimationFrame(raf);
//       },
//       { threshold: 0.4 },
//     );
//     io.observe(el);
//     return () => io.disconnect();
//   }, [to, duration]);
//   return (
//     <span ref={ref}>
//       {val}
//       {suffix}
//     </span>
//   );
// }

// // ---------- Nav ----------
// function TopNav() {
//   const [scrolled, setScrolled] = useState(false);
//   useEffect(() => {
//     const onScroll = () => setScrolled(window.scrollY > 40);
//     onScroll();
//     window.addEventListener("scroll", onScroll, { passive: true });
//     return () => window.removeEventListener("scroll", onScroll);
//   }, []);
//   return (
//     <motion.header
//       initial={{ y: -30, opacity: 0 }}
//       animate={{ y: 0, opacity: 1 }}
//       transition={{ duration: 0.9, delay: 0.2 }}
//       className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
//         scrolled ? "backdrop-blur-xl" : ""
//       }`}
//       style={{
//         backgroundColor: 
//           "color-mix(in oklab, var(--color-ivory) 78%, transparent)",
        
//         borderBottom: scrolled ? "1px solid color-mix(in oklab, var(--color-charcoal) 8%, transparent)" : "1px solid transparent",
//       }}
//     >
//       <div className="mx-auto flex max-w-[1400px] items-center justify-between px-6 py-4 sm:px-10">
//         <Link to="/" className="flex items-center gap-3">
//           <div className="flex items-center gap-1 sm:gap-2 md:gap-3">
//               <img
//                 src={logoAsset}
//                 alt="Nakshatra Natural"
//                 className="h-4 w-auto sm:h-9 md:h-10"
//               />

//               <img
//                 src={logoAssetName}
//                 alt="Nakshatra Natural"
//                 className="h-4 w-auto sm:h-6 md:h-8"
//               />
//             </div>
//         </Link>
//         <nav className="hidden items-center gap-8 font-serif text-[11px] tracking-[0.3em] text-forest md:flex">
//           <a href="#products" className="hover:text-forest">PRODUCTS</a>
//           <a href="#industries" className="hover:text-forest">INDUSTRIES</a>
//           <a href="#manufacturing" className="hover:text-forest">MANUFACTURING</a>
//           <a href="#global" className="hover:text-forest">GLOBAL</a>
//           <a href="#contact" className="hover:text-forest">CONTACT</a>
//         </nav>
//         {/* <Magnetic strength={0.3}> */}
//           <a
//             href="#contact"
//             className="hidden rounded-full bg-forest px-5 py-2.5 text-[11px] tracking-[0.25em] text-ivory transition-colors hover:bg-charcoal sm:inline-block"
//           >
//             REQUEST SAMPLE
//           </a>
//         {/* </Magnetic> */}
//       </div>
//     </motion.header>
//   );
// }

// // ---------- Hero ----------
// function Hero() {
//   const ref = useRef<HTMLDivElement>(null);
//   const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
//   const y = useTransform(scrollYProgress, [0, 1], [0, 200]);
//   const opacity = useTransform(scrollYProgress, [0, 0.75], [1, 0]);
//   const scale = useTransform(scrollYProgress, [0, 1], [1, 1.08]);

//   return (
//     <section
//       ref={ref}
//       className="relative flex h-[100svh] w-full items-center justify-center overflow-hidden bg-charcoal grain-overlay"
//     >
//       <motion.div style={{ scale, y }} className="absolute inset-0">
//         <img
//           src={heroImg}
//           alt="Premium natural food color pigments in laboratory glassware"
//           width={1920}
//           height={1280}
//           className="h-full w-full object-cover"
//         />
//         <div
//           aria-hidden
//           className="absolute inset-0"
//           style={{
//             background:
//               "linear-gradient(180deg, color-mix(in oklab, var(--color-charcoal) 40%, transparent) 0%, color-mix(in oklab, var(--color-charcoal) 25%, transparent) 40%, color-mix(in oklab, var(--color-charcoal) 85%, transparent) 100%)",
//           }}
//         />
//       </motion.div>

//       {/* Floating particles */}
//       <div aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden">
//         {Array.from({ length: 26 }).map((_, i) => {
//           const size = 2 + ((i * 7) % 5);
//           const left = (i * 47) % 100;
//           const top = (i * 83) % 100;
//           const dur = 9 + (i % 5) * 2;
//           return (
//             <motion.span
//               key={i}
//               className="absolute rounded-full"
//               style={{
//                 width: size,
//                 height: size,
//                 left: `${left}%`,
//                 top: `${top}%`,
//                 background: i % 2 ? "var(--color-champagne)" : "var(--color-olive)",
//                 opacity: 0.5,
//               }}
//               animate={{ y: [0, -50, 0], opacity: [0.2, 0.7, 0.2] }}
//               transition={{ duration: dur, repeat: Infinity, ease: "easeInOut", delay: (i % 6) * 0.5 }}
//             />
//           );
//         })}
//       </div>

//       <motion.div style={{ opacity }} className="relative z-10 mx-auto max-w-[1200px] px-6 text-center sm:px-10">
//         <motion.div
//           initial={{ opacity: 0, y: 10 }}
//           animate={{ opacity: 1, y: 0 }}
//           transition={{ delay: 0.4, duration: 0.8 }}
//           className="mb-8 flex items-center justify-center gap-3 font-serif text-[11px] tracking-[0.35em] text-champagne"
//         >
//           <span className="h-px w-8 bg-champagne/60" />
//           NAKSHATRA NATURAL · FOOD COLOURS DIVISION
//           <span className="h-px w-8 bg-champagne/60" />
//         </motion.div>

//         <RevealHeading
//           text="Coloring Innovation. Naturally. Globally."
//           className="mx-auto max-w-[16ch] text-balance text-[clamp(2.6rem,7.5vw,7rem)] font-light leading-[0.98] tracking-[-0.02em] text-ivory"
//         />

//         <motion.p
//           initial={{ opacity: 0, y: 12 }}
//           animate={{ opacity: 1, y: 0 }}
//           transition={{ delay: 1.2, duration: 0.9 }}
//           className="mx-auto mt-8 max-w-2xl font-serif text-lg italic leading-relaxed text-ivory/75 sm:text-xl"
//         >
//           A trusted manufacturer of premium food colouring solutions delivering
//           quality, consistency and innovation across global industries.
//         </motion.p>

//         <motion.div
//           initial={{ opacity: 0, y: 14 }}
//           animate={{ opacity: 1, y: 0 }}
//           transition={{ delay: 1.5, duration: 0.8 }}
//           className="mt-12 flex flex-col items-center justify-center gap-4 sm:flex-row sm:gap-6"
//         >
//           {/* <Magnetic strength={0.4}> */}
//             <a
//               href="#products"
//               className="group inline-flex items-center gap-4 rounded-full bg-champagne px-8 py-4 text-sm tracking-[0.2em] text-charcoal transition-colors hover:bg-ivory"
//             >
//               EXPLORE PRODUCTS
//               <span className="inline-block transition-transform duration-500 group-hover:translate-x-1">→</span>
//             </a>
//           {/* </Magnetic> */}
//           {/* <Magnetic strength={0.4}> */}
//             <a
//               href="#contact"
//               className="inline-flex items-center gap-4 rounded-full border border-ivory/40 px-8 py-4 text-sm tracking-[0.2em] text-ivory backdrop-blur-md transition-colors hover:border-champagne hover:text-champagne"
//             >
//               CONTACT SALES
//             </a>
//           {/* </Magnetic> */}
//         </motion.div>
//       </motion.div>

//       <motion.div
//         aria-hidden
//         initial={{ opacity: 0 }}
//         animate={{ opacity: 1 }}
//         transition={{ delay: 1.8, duration: 0.9 }}
//         className="absolute bottom-8 left-1/2 -translate-x-1/2 font-serif text-[10px] tracking-[0.35em] text-ivory/60"
//       >
//         {/* <motion.div
//           className="flex flex-col items-center gap-2"
//           animate={{ y: [0, 6, 0] }}
//           transition={{ duration: 2.4, repeat: Infinity, ease: "easeInOut" }}
//         >
//           SCROLL TO DISCOVER
//           <span className="h-8 w-px bg-ivory/40" />
//         </motion.div> */}
//       </motion.div>
//     </section>
//   );
// }

// // ---------- Section shell ----------
// function SectionKicker({ label }: { label: string }) {
//   return (
//     <div className=" flex items-center gap-3 font-serif text-[11px] tracking-[0.35em] text-forest/70">
//       <span className="h-px w-8 bg-forest/40" />
//       {label}
//     </div>
//   );
// }

// // ---------- Company Introduction ----------
// function IntroSection() {
//   return (
//     <section className="relative bg-ivory px-6 py-28 sm:px-10 sm:py-40 grain-overlay">
//       <div className="mx-auto grid max-w-[1400px] gap-14 lg:grid-cols-12 lg:gap-20">
//         <div className="lg:col-span-5">
//           <SectionKicker label="THE HOUSE OF COLOUR" />
//           <RevealHeading
//             as="h2"
//             text="A century of colour, engineered for the modern world."
//             className="text-[clamp(2rem,4.4vw,3.6rem)] font-light leading-[1.02] tracking-[-0.02em] text-charcoal"
//           />
//         </div>
//         <div className="space-y-6 text-base leading-relaxed text-charcoal/75 lg:col-span-6 lg:col-start-7 sm:text-lg">
//           <p>
//             Nakshatra Natural's Food Colours division is a global manufacturer, exporter
//             and supplier of premium <strong className="text-charcoal">natural food colours</strong>,
//             <strong className="text-charcoal"> synthetic food colours</strong>, lakes, blends and
//             liquid coloring solutions — engineered for the professionals who shape what the
//             world eats and drinks.
//           </p>
//           <p>
//             From our vertically integrated facility in India, we serve bakery,
//             confectionery, dairy, beverage, nutraceutical and pharmaceutical brands across
//             <strong className="text-charcoal"> 40+ countries</strong> with consistency, purity
//             and precision that meet the most demanding international standards.
//           </p>
//           <div className="mt-10 grid grid-cols-3 gap-6 border-t border-charcoal/10 pt-10">
//             {[
//               { n: 40, s: "+", l: "Countries served" },
//               { n: 250, s: "+", l: "Colour SKUs" },
//               { n: 30, s: "y", l: "Of colour science" },
//             ].map((s) => (
//               <div key={s.l}>
//                 <div className="text-3xl font-light tracking-tight text-forest sm:text-4xl">
//                   <Counter to={s.n} suffix={s.s} />
//                 </div>
//                 <div className="mt-2 font-serif text-[11px] tracking-[0.25em] text-charcoal/50">
//                   {s.l.toUpperCase()}
//                 </div>
//               </div>
//             ))}
//           </div>
//         </div>
//       </div>
//     </section>
//   );
// }

// // ---------- Why us ----------
// function WhySection() {
//   const items = [
//     {
//       k: "01",
//       t: "Uncompromising Purity",
//       d: "Food-grade raw materials, cleanroom processing and colour chemistry vetted by decades of practice.",
//     },
//     {
//       k: "02",
//       t: "Consistency at Scale",
//       d: "Batch-to-batch shade fidelity backed by spectrophotometric control and automated dosing.",
//     },
//     {
//       k: "03",
//       t: "Global Compliance",
//       d: "Formulations aligned with FDA, EU, FSSAI, JECFA and Halal, Kosher and organic frameworks.",
//     },
//     {
//       k: "04",
//       t: "Application-Led R&D",
//       d: "Custom shade matching and stability engineering tailored to your finished product.",
//     },
//     {
//       k: "05",
//       t: "Sustainable Sourcing",
//       d: "Traceable botanicals, low-waste processes and responsible partnerships with growers.",
//     },
//     {
//       k: "06",
//       t: "White-Glove Service",
//       d: "Dedicated technical account managers, rapid sampling and global logistics support.",
//     },
//   ];
//   return (
//     <section className="relative bg-charcoal px-6 py-24 sm:px-10 sm:py-28">
//       <div className="mx-auto max-w-[1400px]">
//         <div className=" max-w-3xl">
//           <div className=" flex items-center gap-3 font-serif text-[11px] tracking-[0.35em] text-champagne">
//             <span className="h-px w-8 bg-champagne/50" />
//             WHY NAKSHATRA NATURAL
//           </div>
//           <RevealHeading
//             as="h2"
//             text="Six standards. One uncompromising promise."
//             className="text-[clamp(2rem,4.4vw,3.6rem)]  leading-[1.02] tracking-[-0.02em] "
//           />
//         </div>
//         <div className="grid gap-px overflow-hidden rounded-3xl border border-ivory/10 bg-ivory/5 sm:grid-cols-2 lg:grid-cols-3">
//           {items.map((it, i) => (
//             <motion.div
//               key={it.k}
//               initial={{ opacity: 0, y: 24 }}
//               whileInView={{ opacity: 1, y: 0 }}
//               viewport={{ once: true, margin: "-10%" }}
//               transition={{ duration: 0.8, delay: i * 0.06, ease: [0.22, 1, 0.36, 1] }}
//               className="group relative bg-charcoal p-10 transition-colors hover:bg-forest/40"
//             >
//               <div className="mb-6 flex items-center justify-between font-serif text-[11px] tracking-[0.3em] text-champagne/70">
//                 <span>{it.k}</span>
//                 <span className="opacity-0 transition-opacity group-hover:opacity-100">→</span>
//               </div>
//               <h3 className="text-2xl font-light leading-tight text-ivory">{it.t}</h3>
//               <p className="mt-4 text-sm leading-relaxed text-ivory/60">{it.d}</p>
//             </motion.div>
//           ))}
//         </div>
//       </div>
//     </section>
//   );
// }

// // ---------- Products ----------
// // Each of the 5 real catalogue categories becomes one card here, sourced
// // live from food-color-products.ts (counts, applications and forms are
// // computed from the actual product data, not hardcoded).
// type CategoryCard = {
//   id: string; // anchor id — matches the section id on /products
//   cat: ProductCategory;
//   title: string;
//   desc: string;
//   apps: string[];
//   forms: string[];
//   image: string;
//   accent: string;
//   count: number;
// };

// const CATEGORY_META: Record<ProductCategory, { image: string; description: string; accent: string }> = {
//   "Natural Colours": {
//     image: naturalImg,
//     description:
//       "Plant-derived pigments — turmeric, beetroot, spirulina and chlorophyll — formulated for clean-label bakery, dairy and beverage applications.",
//     accent: "color-mix(in oklab, #2f4635 60%, transparent)",
//   },
//   "Synthetic Colours": {
//     image: syntheticImg,
//     description:
//       "High-strength, water-soluble dyes and granular colours engineered for consistent shade performance across food processing.",
//     accent: "color-mix(in oklab, #f5c518 60%, transparent)",
//   },
//   "Lake Colours": {
//     image: qualityImg,
//     description:
//       "Oil-dispersible aluminium lakes for fat-based, low-moisture systems — chocolate coatings, dry mixes and tablet coatings.",
//     accent: "color-mix(in oklab, #6b3fa0 55%, transparent)",
//   },
//   "Liquid Colours": {
//     image: rndImg,
//     description:
//       "Ready-to-dose liquid concentrates for high-throughput beverage, dairy and bakery lines — no pre-dispersion required.",
//     accent: "color-mix(in oklab, #c1123b 55%, transparent)",
//   },
//   "Hiiii": {
//     image: ingredientsImg,
//     description:
//       "Custom-blended shades developed and validated in our R&D lab to match your target hue and processing conditions.",
//     accent: "color-mix(in oklab, #b3AE63 60%, transparent)",
//   },
// };

// const PRODUCTS: CategoryCard[] = productCategories.map((cat) => {
//   const items = foodColorProducts.filter((p) => p.category === cat);
//   const apps = Array.from(new Set(items.flatMap((p) => p.applications))).slice(0, 5);
//   const forms = Array.from(new Set(items.flatMap((p) => p.forms)));
//   const meta = CATEGORY_META[cat];
//   return {
//     id: categoryAnchor(cat),
//     cat,
//     title: cat,
//     desc: meta.description,
//     apps,
//     forms,
//     image: meta.image,
//     accent: meta.accent,
//     count: items.length,
//   };
// });

// const CATEGORIES = ["All", ...productCategories] as const;

// function ProductCard({ p, i }: { p: CategoryCard; i: number }) {
//   const ref = useRef<HTMLDivElement>(null);
//   const rx = useMotionValue(0);
//   const ry = useMotionValue(0);
//   const srx = useSpring(rx, { damping: 20, stiffness: 180 });
//   const sry = useSpring(ry, { damping: 20, stiffness: 180 });
//   const [hover, setHover] = useState(false);

//   const onMove = (e: ReactMouseEvent<HTMLDivElement>) => {
//     const el = ref.current;
//     if (!el) return;
//     const r = el.getBoundingClientRect();
//     const px = (e.clientX - r.left) / r.width - 0.5;
//     const py = (e.clientY - r.top) / r.height - 0.5;
//     ry.set(px * 6);
//     rx.set(-py * 6);
//   };
//   const reset = () => {
//     rx.set(0);
//     ry.set(0);
//     setHover(false);
//   };

//   return (
//     <motion.div
//       ref={ref}
//       onMouseMove={onMove}
//       onMouseEnter={() => setHover(true)}
//       onMouseLeave={reset}
//       initial={{ opacity: 0, y: 40 }}
//       whileInView={{ opacity: 1, y: 0 }}
//       viewport={{ once: true, margin: "-10%" }}
//       transition={{ duration: 0.8, delay: (i % 3) * 0.08, ease: [0.22, 1, 0.36, 1] }}
//       style={{ rotateX: srx, rotateY: sry, transformPerspective: 1200 }}
//       className="group relative flex h-full flex-col overflow-hidden rounded-3xl border border-charcoal/8 bg-white/60 backdrop-blur-xl transition-shadow duration-500 hover:shadow-[0_30px_80px_-30px_rgba(20,25,20,0.25)]"
//     >
//       <div className="relative aspect-[4/2] overflow-hidden">
//         <motion.img
//           src={p.image}
//           alt={p.title}
//           loading="lazy"
//           className="h-full w-full object-cover"
//           animate={{ scale: hover ? 1.08 : 1.02 }}
//           transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
//         />
//         <div
//           aria-hidden
//           className="absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100"
//           style={{ background: `radial-gradient(60% 60% at 50% 100%, ${p.accent}, transparent 70%)` }}
//         />
//         <div className="absolute left-5 top-5 rounded-full bg-ivory/85 px-3 py-1 font-serif text-[10px] tracking-[0.25em] text-charcoal backdrop-blur-md">
//           {p.title.toUpperCase()}
//         </div>
//         <div className="absolute bottom-5 right-5 rounded-full bg-charcoal/70 px-3 py-1 font-serif text-[10px] tracking-[0.2em] text-ivory backdrop-blur-md">
//           {p.count} {p.count === 1 ? "COLOUR" : "COLOURS"}
//         </div>
//       </div>
//       <div className="flex flex-1 flex-col p-4">
//         <h3 className="text-2xl font-light leading-tight text-charcoal">{p.title}</h3>
//         {/* <p className="mt-3 text-sm leading-relaxed text-charcoal/65">{p.desc}</p> */}
//         <div className="mt-2 space-y-3 border-t border-charcoal/10 pt-5 font-serif text-[10px] tracking-[0.25em] text-charcoal/50">
//           <div className="flex items-start gap-3">
//             <span className="w-20 shrink-0">APPLICATIONS</span>
//             <span className="text-charcoal/80">{p.apps.join(" · ")}</span>
//           </div>
//           <div className="flex items-start gap-3">
//             <span className="w-20 shrink-0">FORMS</span>
//             <span className="text-charcoal/80">{p.forms.join(" · ")}</span>
//           </div>
//         </div>
//         <div className="mt-6 flex items-center justify-between">
//           <Link
//             to="/products/"
//             search={{ category: p.cat }}
//             hash={p.id}
//             className="inline-flex items-center gap-2 text-xs tracking-[0.25em] text-forest transition-colors hover:text-charcoal"
//           >
//             VIEW DETAILS
//             <motion.span
//               aria-hidden
//               animate={{ x: hover ? 4 : 0 }}
//               transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
//             >
//               →
//             </motion.span>
//           </Link>
//         </div>
//       </div>
//     </motion.div>
//   );
// }

// function ProductsSection() {
//   const [cat, setCat] = useState<(typeof CATEGORIES)[number]>("All");
//   const [q, setQ] = useState("");
//   const filtered = useMemo(
//     () =>
//       PRODUCTS.filter(
//         (p) =>
//           (cat === "All" || p.cat === cat) &&
//           (q === "" ||
//             p.title.toLowerCase().includes(q.toLowerCase()) ||
//             p.desc.toLowerCase().includes(q.toLowerCase()) ||
//             p.apps.some((a) => a.toLowerCase().includes(q.toLowerCase()))),
//       ),
//     [cat, q],
//   );

//   return (
//     <section id="products" className="relative bg-ivory px-6 py-20 sm:px-10 sm:py-28 grain-overlay">
//       <div className="mx-auto max-w-[1400px]">
//         <div className="mb-16 flex flex-col items-start justify-between gap-8 sm:flex-row sm:items-end">
//           <div>
//             <SectionKicker label="OUR PRODUCTS" />
//             <RevealHeading
//               as="h2"
//               text="A spectrum engineered for every craft."
//               className="max-w-[16ch] text-[clamp(2rem,4.4vw,3.6rem)] font-light leading-[1.02] tracking-[-0.02em] text-charcoal"
//             />
//           </div>
//           <p className="max-w-sm text-sm leading-relaxed text-charcoal/60">
//             Natural pigments, synthetic dyes, lakes, liquid systems and bespoke blends —
//             every formulation crafted to hold its hue from formulation to finished product.
//           </p>
//         </div>

//         {/* Filters */}
//         <div className="mb-12 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
//           <div className="flex flex-wrap gap-2">
//             {CATEGORIES.map((c) => (
//               <button
//                 key={c}
//                 onClick={() => setCat(c)}
//                 className={`rounded-full border px-4 py-2 text-[11px] tracking-[0.25em] transition-all ${
//                   cat === c
//                     ? "border-forest bg-forest text-ivory"
//                     : "border-charcoal/15 bg-white/50 text-charcoal/70 hover:border-forest/60 hover:text-forest"
//                 }`}
//               >
//                 {c.toUpperCase()}
//               </button>
//             ))}
//           </div>
//           <div className="relative w-full max-w-xs">
//             <input
//               value={q}
//               onChange={(e) => setQ(e.target.value)}
//               placeholder="Search colours, applications…"
//               className="w-full rounded-full border border-charcoal/15 bg-white/60 px-5 py-3 text-sm text-charcoal placeholder:text-charcoal/40 backdrop-blur-md focus:border-forest focus:outline-none"
//             />
//           </div>
//         </div>

//         <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
//           <AnimatePresence mode="popLayout">
//             {filtered.map((p, i) => (
//               <ProductCard key={p.id} p={p} i={i} />
//             ))}
//           </AnimatePresence>
//         </div>
//         {filtered.length === 0 && (
//           <div className="py-20 text-center font-serif text-sm tracking-[0.2em] text-charcoal/50">
//             NO PRODUCTS MATCH YOUR SEARCH.
//           </div>
//         )}
//       </div>
//     </section>
//   );
// }

// // ---------- Industries ----------
// function IndustriesSection() {
//   const items = [
//     { t: "Bakery", d: "Vibrant, bake-stable colours for creams, glazes and doughs." },
//     { t: "Confectionery", d: "High-strength shades for hard sweets, gums and gummies." },
//     { t: "Dairy", d: "Milk-protein compatible systems for yogurts, ice creams and cheese." },
//     { t: "Beverages", d: "pH- and light-stable colours for still, carbonated and functional drinks." },
//     { t: "Pharmaceutical", d: "Compliant colourants and lakes for tablets, capsules and syrups." },
//     { t: "Nutraceutical", d: "Clean-label pigments for gummies, powders and effervescents." },
//     { t: "Seasonings", d: "Free-flowing colour powders for spice blends and premixes." },
//     { t: "Pet Food", d: "Safe, appetite-forward hues formulated for animal nutrition." },
//     { t: "Processed Foods", d: "Cost-efficient blends for ready meals, sauces and snacks." },
//   ];
//   return (
//     <section id="industries" className="relative bg-ivory px-6 py-20 sm:px-10 sm:py-20">
//       <div className="mx-auto max-w-[1400px]">
//         <div className="mb-5 grid gap-10 lg:grid-cols-12">
//           <div className="lg:col-span-6">
//             <SectionKicker label="INDUSTRIES WE SERVE" />
//             <RevealHeading
//               as="h2"
//               text="Colour, tuned to the industries you know."
//               className="text-[clamp(2rem,4.4vw,3.6rem)] font-light leading-[1.02] tracking-[-0.02em] text-charcoal"
//             />
//           </div>
//           <p className="max-w-md text-base leading-relaxed text-charcoal/65 lg:col-span-5 lg:col-start-8">
//             Our application scientists work alongside your product teams to formulate
//             colour systems that survive processing, packaging and shelf life — without
//             compromising sensory quality.
//           </p>
//         </div>

//         <div className="grid grid-cols-1 gap-px overflow-hidden rounded-3xl border border-charcoal/10 bg-charcoal/10 sm:grid-cols-2 lg:grid-cols-3">
//           {items.map((it, i) => (
//             <motion.div
//               key={it.t}
//               initial={{ opacity: 0, y: 24 }}
//               whileInView={{ opacity: 1, y: 0 }}
//               viewport={{ once: true, margin: "-8%" }}
//               transition={{ duration: 0.7, delay: (i % 3) * 0.08 }}
//               className="group relative overflow-hidden bg-ivory p-5 transition-colors hover:bg-forest"
//             >
//               <div className="font-serif text-[11px] tracking-[0.3em] text-forest/60 transition-colors group-hover:text-champagne">
//                 0{i + 1}
//               </div>
//               <h3 className="mt-6 text-3xl font-light leading-tight text-charcoal transition-colors group-hover:text-ivory">
//                 {it.t}
//               </h3>
//               <p className="mt-3 text-sm leading-relaxed text-charcoal/60 transition-colors group-hover:text-ivory/75">
//                 {it.d}
//               </p>
//               <span
//                 aria-hidden
//                 className="absolute bottom-8 right-8 text-xl text-charcoal/40 transition-all duration-500 group-hover:translate-x-1 group-hover:text-champagne"
//               >
//                 →
//               </span>
//             </motion.div>
//           ))}
//         </div>
//       </div>
//     </section>
//   );
// }

// // ---------- Manufacturing ----------
// function ManufacturingSection() {
//   const steps = [
//     { n: "01", t: "Raw Material Sourcing", d: "Traceable botanicals and pharma-grade chemistry from vetted global growers and partners." },
//     { n: "02", t: "Extraction & Synthesis", d: "Advanced extraction, filtration and synthesis lines calibrated for maximum yield and purity." },
//     { n: "03", t: "Standardisation", d: "Spectrophotometric standardisation ensures shade fidelity to your reference in every batch." },
//     { n: "04", t: "Micronisation & Blending", d: "Precision milling and dry-blending under GMP conditions for uniform performance." },
//     { n: "05", t: "Quality Assurance", d: "Physical, chemical and microbiological testing before every release." },
//     { n: "06", t: "Packaging & Dispatch", d: "Moisture-safe, tamper-evident packing and global cold-chain-ready logistics." },
//   ];
//   const { scrollYProgress } = useScroll();
//   const parY = useTransform(scrollYProgress, [0, 1], [-40, 40]);

//   return (
//     <section id="manufacturing" className="relative overflow-hidden bg-charcoal px-6 py-20 sm:px-10 sm:py-20">
//       <motion.div style={{ y: parY }} className="absolute inset-0">
//         <img src={manufacturingImg} alt="" aria-hidden loading="lazy" className="h-full w-full object-cover opacity-25" />
//         <div className="absolute inset-0 bg-gradient-to-b from-charcoal via-charcoal/70 to-charcoal" />
//       </motion.div>

//       <div className="relative mx-auto max-w-[1400px]">
//         <div className="mb-15 max-w-3xl">
//           <div className=" flex items-center gap-3 font-serif text-[11px] tracking-[0.35em] text-champagne">
//             <span className="h-px w-8 bg-champagne/60" />
//             MANUFACTURING EXCELLENCE
//           </div>
//           <RevealHeading
//             as="h2"
//             text="Precision from raw ingredient to sealed pack."
//             className="text-[clamp(2rem,4.4vw,3.6rem)] font-light leading-[1.02] tracking-[-0.02em] text-ivory"
//           />
//           <p className=" max-w-xl text-base leading-relaxed text-ivory/70">
//             Our vertically integrated facility unites cleanroom processing, automated
//             controls and time-honoured colour craft under a single roof.
//           </p>
//         </div>

//         <div className="grid gap-14 lg:grid-cols-12">
//           <div className="lg:col-span-5">
//             <motion.div
//               initial={{ opacity: 0, scale: 0.96 }}
//               whileInView={{ opacity: 1, scale: 1 }}
//               viewport={{ once: true }}
//               transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
//               className="sticky top-32 overflow-hidden rounded-3xl"
//             >
//               <img
//                 src={manufacturingImg}
//                 alt="Modern food ingredient manufacturing facility"
//                 loading="lazy"
//                 className="h-[520px] w-full object-cover"
//               />
//               <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-charcoal to-transparent p-8">
//                 <div className="font-serif text-[11px] tracking-[0.3em] text-champagne">FACILITY · INDIA</div>
//                 <div className="mt-2 text-2xl font-light text-ivory">GMP · HACCP · ISO 22000</div>
//               </div>
//             </motion.div>
//           </div>
//           <ol className="relative space-y-2 lg:col-span-7">
//             {steps.map((s, i) => (
//               <motion.li
//                 key={s.n}
//                 initial={{ opacity: 0, x: 30 }}
//                 whileInView={{ opacity: 1, x: 0 }}
//                 viewport={{ once: true, margin: "-10%" }}
//                 transition={{ duration: 0.8, delay: i * 0.08 }}
//                 className="group relative border-b border-ivory/10 py-8"
//               >
//                 <div className="flex items-start gap-8">
//                   <span className="font-serif text-[11px] tracking-[0.3em] text-champagne/70">{s.n}</span>
//                   <div className="flex-1">
//                     <h3 className="text-2xl font-light text-ivory transition-colors group-hover:text-champagne">
//                       {s.t}
//                     </h3>
//                     <p className="mt-2 text-sm leading-relaxed text-ivory/60">{s.d}</p>
//                   </div>
//                 </div>
//               </motion.li>
//             ))}
//           </ol>
//         </div>
//       </div>
//     </section>
//   );
// }

// // ---------- R&D + Quality combined ----------
// function RndQualitySection() {
//   return (
//     <section className="relative bg-ivory px-6 py-20 sm:px-10 sm:py-20">
//       <div className="mx-auto grid max-w-[1400px] gap-16 lg:grid-cols-2 lg:gap-24">
//         {/* R&D */}
//         <div className="grid gap-8">
//           <motion.div
//             initial={{ opacity: 0, y: 30 }}
//             whileInView={{ opacity: 1, y: 0 }}
//             viewport={{ once: true }}
//             transition={{ duration: 0.9 }}
//             className="overflow-hidden rounded-3xl"
//           >
//             <img src={rndImg} alt="Colour research and development laboratory" loading="lazy" className="h-[420px] w-full object-cover" />
//           </motion.div>
//           <div>
//             <SectionKicker label="RESEARCH & DEVELOPMENT" />
//             <h2 className="mt-5 text-[clamp(1.8rem,3.4vw,2.6rem)] font-light leading-[1.05] tracking-[-0.02em] text-charcoal">
//               Colour science that begins in the laboratory and ends on your line.
//             </h2>
//             <p className="mt-5 text-base leading-relaxed text-charcoal/65">
//               Our R&D lab develops custom shades, tests stability across pH, temperature and
//               light, and reformulates traditional colours for cleaner labels — so your product
//               performs from prototype to peak shelf.
//             </p>
//             <ul className="mt-6 space-y-3 text-sm text-charcoal/70">
//               {[
//                 "Custom shade matching to any reference",
//                 "Accelerated stability & migration studies",
//                 "Clean-label reformulation programmes",
//                 "Application trials in bakery, dairy, beverage & pharma matrices",
//               ].map((t) => (
//                 <li key={t} className="flex gap-3">
//                   <span className="mt-2 h-px w-4 bg-forest/50" />
//                   {t}
//                 </li>
//               ))}
//             </ul>
//           </div>
//         </div>

//         {/* Quality */}
//         <div className="grid gap-8">
//           <motion.div
//             initial={{ opacity: 0, y: 30 }}
//             whileInView={{ opacity: 1, y: 0 }}
//             viewport={{ once: true }}
//             transition={{ duration: 0.9 }}
//             className="overflow-hidden rounded-3xl"
//           >
//             <img src={qualityImg} alt="Quality assurance testing of food colour" loading="lazy" className="h-[420px] w-full object-cover" />
//           </motion.div>
//           <div>
//             <SectionKicker label="QUALITY ASSURANCE" />
//             <h2 className="text-[clamp(1.8rem,3.4vw,2.6rem)] font-light leading-[1.05] tracking-[-0.02em] text-charcoal">
//               Every batch verified. Every shade defended.
//             </h2>
//             <p className="mt-5 text-base leading-relaxed text-charcoal/65">
//               A dedicated QA team applies spectrophotometric, chromatographic and microbiological
//               testing at every stage. Nothing leaves the facility without passing an audit trail
//               your regulatory team can trust.
//             </p>
//             <div className="mt-6 grid grid-cols-2 gap-4">
//               {["FSSAI", "ISO 22000", "HACCP", "GMP", "Halal", "Kosher"].map((c) => (
//                 <div key={c} className="rounded-2xl border border-charcoal/10 bg-white/60 px-5 py-4 text-center font-serif text-[11px] tracking-[0.25em] text-charcoal/75 backdrop-blur-md">
//                   {c.toUpperCase()}
//                 </div>
//               ))}
//             </div>
//           </div>
//         </div>
//       </div>
//     </section>
//   );
// }

// // ---------- Global Presence ----------
// function GlobalSection() {
//   const stats = [
//     { n: 40, s: "+", l: "Countries" },
//     { n: 6, s: "", l: "Continents" },
//     { n: 250, s: "+", l: "Global partners" },
//     { n: 99, s: "%", l: "On-time delivery" },
//   ];
//   const regions = ["North America", "Europe", "Middle East", "South East Asia", "Africa", "Latin America", "Oceania"];
//   return (
//     <section id="global" className="relative overflow-hidden bg-forest px-6 py-28 sm:px-10 sm:py-40">
//       <div className="absolute inset-0 opacity-20">
//         <svg viewBox="0 0 1200 500" className="h-full w-full">
//           <defs>
//             <radialGradient id="dot" cx="50%" cy="50%" r="50%">
//               <stop offset="0%" stopColor="var(--color-champagne)" stopOpacity="1" />
//               <stop offset="100%" stopColor="var(--color-champagne)" stopOpacity="0" />
//             </radialGradient>
//           </defs>
//           {Array.from({ length: 480 }).map((_, i) => {
//             const cx = (i * 53) % 1200;
//             const cy = ((i * 71) % 480) + 10;
//             return <circle key={i} cx={cx} cy={cy} r={1.3} fill="var(--color-champagne)" opacity={0.55} />;
//           })}
//           {/* highlight points */}
//           {[
//             [180, 160],
//             [340, 200],
//             [560, 240],
//             [720, 200],
//             [900, 260],
//             [980, 340],
//             [420, 320],
//           ].map(([x, y], i) => (
//             <g key={i}>
//               <circle cx={x} cy={y} r={18} fill="url(#dot)" />
//               <circle cx={x} cy={y} r={4} fill="var(--color-champagne)" />
//             </g>
//           ))}
//         </svg>
//       </div>

//       <div className="relative mx-auto max-w-[1400px]">
//         <div className="mb-20 max-w-3xl">
//           <div className="mb-6 flex items-center gap-3 font-serif text-[11px] tracking-[0.35em] text-champagne">
//             <span className="h-px w-8 bg-champagne/60" />
//             GLOBAL PRESENCE
//           </div>
//           <RevealHeading
//             as="h2"
//             text="Made in India. Trusted across the world."
//             className="text-[clamp(2rem,4.4vw,3.6rem)] font-light leading-[1.02] tracking-[-0.02em] text-ivory"
//           />
//         </div>

//         <div className="grid gap-10 border-y border-ivory/15 py-14 sm:grid-cols-2 lg:grid-cols-4">
//           {stats.map((s) => (
//             <div key={s.l}>
//               <div className="text-5xl font-light tracking-tight text-champagne sm:text-6xl">
//                 <Counter to={s.n} suffix={s.s} />
//               </div>
//               <div className="mt-3 font-serif text-[11px] tracking-[0.3em] text-ivory/60">
//                 {s.l.toUpperCase()}
//               </div>
//             </div>
//           ))}
//         </div>

//         <div className="mt-14 flex flex-wrap gap-3">
//           {regions.map((r) => (
//             <span
//               key={r}
//               className="rounded-full border border-ivory/25 px-5 py-2 text-xs tracking-[0.2em] text-ivory/80 backdrop-blur-md"
//             >
//               {r.toUpperCase()}
//             </span>
//           ))}
//         </div>
//       </div>
//     </section>
//   );
// }

// // ---------- Applications ----------
// function ApplicationsSection() {
//   return (
//     <section className="relative bg-ivory px-6 py-28 sm:px-10 sm:py-40">
//       <div className="mx-auto grid max-w-[1400px] gap-16 lg:grid-cols-12 lg:items-center">
//         <div className="lg:col-span-5">
//           <SectionKicker label="APPLICATIONS" />
//           <RevealHeading
//             as="h2"
//             text="From the first sip to the final bite."
//             className="text-[clamp(2rem,4.4vw,3.6rem)] font-light leading-[1.02] tracking-[-0.02em] text-charcoal"
//           />
//           <p className="mt-6 text-base leading-relaxed text-charcoal/65">
//             Our food colouring solutions bring quiet luxury to everyday products —
//             baked goods, ice creams, gummies, syrups, sauces, sports drinks,
//             supplements, tablets, pet food and beyond.
//           </p>
//           <a
//             href="#products"
//             className="mt-8 inline-flex items-center gap-3 text-sm tracking-[0.25em] text-forest hover:text-charcoal"
//           >
//             SEE PRODUCT CATALOGUE
//             <span aria-hidden>→</span>
//           </a>
//         </div>
//         <motion.div
//           initial={{ opacity: 0, scale: 0.95 }}
//           whileInView={{ opacity: 1, scale: 1 }}
//           viewport={{ once: true }}
//           transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
//           className="overflow-hidden rounded-3xl lg:col-span-7"
//         >
//           <img src={applicationsImg} alt="Colourful food applications across bakery, confectionery and beverages" loading="lazy" className="h-[540px] w-full object-cover" />
//         </motion.div>
//       </div>
//     </section>
//   );
// }

// // ---------- Sustainability ----------
// function SustainabilitySection() {
//   const items = [
//     { t: "Responsible Sourcing", d: "Long-term partnerships with growers who honour soil, water and community." },
//     { t: "Low-Impact Processing", d: "Energy-efficient extraction, closed-loop water systems and waste minimisation." },
//     { t: "Cleaner Labels", d: "Progressive shift toward plant-based, allergen-free and traceable ingredients." },
//   ];
//   return (
//     <section className="relative bg-ivory px-6 py-20 sm:px-10 sm:py-20 grain-overlay">
//       <div className="mx-auto max-w-[1400px]">
//         <div className=" max-w-3xl">
//           <SectionKicker label="SUSTAINABILITY" />
//           <RevealHeading
//             as="h2"
//             text="Colour today, without compromising tomorrow."
//             className="text-[clamp(2rem,4.4vw,3.6rem)] font-light leading-[1.02] tracking-[-0.02em] text-charcoal"
//           />
//         </div>
//         <div className="grid gap-6 md:grid-cols-3">
//           {items.map((it, i) => (
//             <motion.div
//               key={it.t}
//               initial={{ opacity: 0, y: 24 }}
//               whileInView={{ opacity: 1, y: 0 }}
//               viewport={{ once: true, margin: "-10%" }}
//               transition={{ duration: 0.7, delay: i * 0.1 }}
//               className="rounded-3xl border border-charcoal/10 bg-white/60 p-8 backdrop-blur-md"
//             >
//               <div className="font-serif text-[11px] tracking-[0.3em] text-forest/70">0{i + 1}</div>
//               <h3 className="mt-4 text-2xl font-light text-charcoal">{it.t}</h3>
//               <p className="mt-3 text-sm leading-relaxed text-charcoal/65">{it.d}</p>
//             </motion.div>
//           ))}
//         </div>
//       </div>
//     </section>
//   );
// }

// // ---------- FAQ ----------
// function FaqSection() {
//   const faqs = [
//     {
//       q: "Do you supply both natural and synthetic food colours?",
//       a: "Yes. Our portfolio includes plant-derived natural pigments, high-strength synthetic dyes, aluminium lakes, liquid systems and bespoke blends for every application.",
//     },
//     {
//       q: "Which regulatory certifications do you hold?",
//       a: "Our facility is FSSAI, ISO 22000 and HACCP certified with product-level approvals covering FDA, EU, JECFA, Halal and Kosher frameworks.",
//     },
//     {
//       q: "Do you offer custom shade development?",
//       a: "Absolutely. Share a physical reference or Pantone/spectral data and our R&D lab will engineer a shade that matches your finished product performance.",
//     },
//     {
//       q: "What are typical order quantities and lead times?",
//       a: "MOQs start at 25 kg for standard SKUs and 100 kg for custom blends. Global lead times range from 2 to 6 weeks depending on formulation and destination.",
//     },
//     {
//       q: "Can you support export documentation and logistics?",
//       a: "Yes. Our export team manages COA, MSDS, phytosanitary paperwork and coordinates door-to-door logistics across 40+ countries.",
//     },
//   ];
//   const [open, setOpen] = useState<number | null>(0);
//   return (
//     <section className="relative bg-charcoal px-6 py-20 sm:px-10 sm:py-20">
//       <div className="mx-auto grid max-w-[1400px] gap-14 lg:grid-cols-12">
//         <div className="lg:col-span-4">
//           <div className="mb-6 flex items-center gap-3 font-serif text-[11px] tracking-[0.35em] text-champagne">
//             <span className="h-px w-8 bg-champagne/60" />
//             FREQUENTLY ASKED
//           </div>
//           <RevealHeading
//             as="h2"
//             text="Answers, honestly."
//             className="text-[clamp(2rem,4vw,3.2rem)] font-light leading-[1.02] tracking-[-0.02em] text-ivory"
//           />
//           <p className="mt-5 max-w-sm text-sm leading-relaxed text-ivory/60">
//             Everything B2B teams typically ask before we begin a technical
//             conversation.
//           </p>
//         </div>
//         <div className="lg:col-span-8">
//           {faqs.map((f, i) => {
//             const isOpen = open === i;
//             return (
//               <div key={f.q} className="border-b border-ivory/15">
//                 <button
//                   onClick={() => setOpen(isOpen ? null : i)}
//                   className="flex w-full items-center justify-between gap-6 py-6 text-left transition-colors hover:text-champagne"
//                 >
//                   <span className="text-lg font-light text-ivory sm:text-xl">{f.q}</span>
//                   <motion.span
//                     aria-hidden
//                     animate={{ rotate: isOpen ? 45 : 0 }}
//                     className="text-2xl font-light text-champagne"
//                   >
//                     +
//                   </motion.span>
//                 </button>
//                 <AnimatePresence initial={false}>
//                   {isOpen && (
//                     <motion.div
//                       initial={{ height: 0, opacity: 0 }}
//                       animate={{ height: "auto", opacity: 1 }}
//                       exit={{ height: 0, opacity: 0 }}
//                       transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
//                       className="overflow-hidden"
//                     >
//                       <p className="pb-6 pr-10 text-sm leading-relaxed text-ivory/65 sm:text-base">
//                         {f.a}
//                       </p>
//                     </motion.div>
//                   )}
//                 </AnimatePresence>
//               </div>
//             );
//           })}
//         </div>
//       </div>
//     </section>
//   );
// }

// // ---------- Contact ----------
// function ContactSection() {
//   const [sent, setSent] = useState(false);
//   return (
//     <section id="contact" className="relative bg-ivory px-6 py-20 sm:px-10 sm:py-20 grain-overlay">
//       <div className="mx-auto grid max-w-[1400px] gap-16 lg:grid-cols-12">
//         <div className="lg:col-span-6">
//           <SectionKicker label="LET'S TALK COLOUR" />
//           <RevealHeading
//             as="h2"
//             text="Bring your product to life. Start with a sample."
//             className="text-[clamp(2.2rem,5vw,4.4rem)] font-light leading-[0.98] tracking-[-0.02em] text-charcoal"
//           />
//           <p className=" max-w-md text-base leading-relaxed text-charcoal/65">
//             Tell us about your application and we'll send a technical dossier and
//             colour sample within 48 hours.
//           </p>
//           <div className="mt-12 space-y-5 font-serif text-sm tracking-[0.15em] text-charcoal/70">
//             <div>
//               <div className="text-[10px] tracking-[0.3em] text-charcoal/45">EMAIL</div>
//               <a href="mailto:foodcolors@nakshatranatural.com" className="mt-1 block text-lg text-charcoal hover:text-forest">
//                 Info@nakshatranatural.com
//               </a>
//             </div>
//             <div>
//               <div className="text-[10px] tracking-[0.3em] text-charcoal/45">SALES</div>
//               <a href="tel:+910000000000" className="mt-1 block text-lg text-charcoal hover:text-forest">
//                 +91 97734 04147
//               </a>
//             </div>
//             <div>
//               <div className="text-[10px] tracking-[0.3em] text-charcoal/45">FACILITY</div>
//               <div className="mt-1 text-lg text-charcoal">Ahmedabad, Gujarat · India</div>
//             </div>
//           </div>
//         </div>
//         <form
//           onSubmit={(e) => {
//             e.preventDefault();
//             setSent(true);
//           }}
//           className="rounded-3xl border border-charcoal/10 bg-white/60 p-8 backdrop-blur-xl lg:col-span-6 sm:p-10"
//         >
//           {sent ? (
//             <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="flex h-full min-h-[400px] flex-col items-center justify-center text-center">
//               <div className="text-6xl">✽</div>
//               <h3 className="mt-6 text-2xl font-light text-charcoal">Thank you.</h3>
//               <p className="mt-3 max-w-xs text-sm text-charcoal/60">
//                 Our technical team will be in touch within 48 hours with samples and a dossier.
//               </p>
//             </motion.div>
//           ) : (
//             <div className="grid gap-5">
//               <div className="grid gap-5 sm:grid-cols-2">
//                 <Field label="Full name" name="name" />
//                 <Field label="Company" name="company" />
//               </div>
//               <div className="grid gap-5 sm:grid-cols-2">
//                 <Field label="Email" name="email" type="email" />
//                 <Field label="Country" name="country" />
//               </div>
//               <Field label="Application / industry" name="industry" />
//               <div>
//                 <label className="mb-2 block font-serif text-[10px] tracking-[0.3em] text-charcoal/50">
//                   YOUR PROJECT
//                 </label>
//                 <textarea
//                   name="message"
//                   rows={5}
//                   className="w-full resize-none rounded-2xl border border-charcoal/15 bg-white/60 px-5 py-4 text-sm text-charcoal placeholder:text-charcoal/40 focus:border-forest focus:outline-none"
//                   placeholder="Tell us about the product, target shade and volumes…"
//                 />
//               </div>
//               {/* <Magnetic strength={0.3}> */}
//                 <button
//                   type="submit"
//                   className="mt-2 w-full rounded-full bg-forest px-8 py-4 text-sm tracking-[0.25em] text-ivory transition-colors hover:bg-charcoal sm:w-auto"
//                 >
//                   REQUEST SAMPLE
//                 </button>
//               {/* </Magnetic> */}
//             </div>
//           )}
//         </form>
//       </div>
//     </section>
//   );
// }

// function Field({ label, name, type = "text" }: { label: string; name: string; type?: string }) {
//   return (
//     <div>
//       <label className="mb-2 block font-serif text-[10px] tracking-[0.3em] text-charcoal/50">
//         {label.toUpperCase()}
//       </label>
//       <input
//         type={type}
//         name={name}
//         className="w-full rounded-2xl border border-charcoal/15 bg-white/60 px-5 py-3 text-sm text-charcoal placeholder:text-charcoal/40 focus:border-forest focus:outline-none"
//       />
//     </div>
//   );
// }

// // ---------- Footer ----------
// function Footer() {
//   const year = new Date().getFullYear();
//   return (
//     <footer className="relative bg-charcoal px-6 py-20 sm:px-10 sm:py-24">
//       <div className="mx-auto grid max-w-[1400px] gap-14 lg:grid-cols-12">
//         <div className="lg:col-span-4">
//           {/* <img src={logoAsset} alt="Nakshatra Natural" className="h-10 brightness-0 invert" /> */}
//       <div className="flex items-center gap-2 sm:gap-3 md:gap-4">
//               <img
//                 src={logoAsset}
//                 alt="Nakshatra Natural"
//                 className="h-7 w-auto sm:h-9 md:h-10"
//               />

//               <img
//                 src={logoAssetNames}
//                 alt="Nakshatra Natural"
//                 className="h-6 w-auto sm:h-8 md:h-10"
//               />
//             </div>
//           <p className="mt-6 max-w-xs text-sm leading-relaxed text-ivory/60">
//             A global ingredients house crafting premium food colouring solutions with
//             quality, consistency and innovation.
//           </p>
//           <form onSubmit={(e) => e.preventDefault()} className="mt-8 flex overflow-hidden rounded-full border border-ivory/20">
//             <input
//               type="email"
//               placeholder="Email for updates"
//               className="flex-1 bg-transparent px-5 py-3 text-sm text-ivory placeholder:text-ivory/40 focus:outline-none"
//             />
//             <button className="bg-champagne px-5 text-xs tracking-[0.2em] text-charcoal transition-colors hover:bg-ivory">
//               JOIN
//             </button>
//           </form>
//         </div>
//         <FooterCol
//           title="Products"
//           links={["Natural Colours", "Synthetic Colours", "Lake Colours", "Liquid Colours", "Blended Solutions"]}
//         />
//         <FooterCol
//           title="Industries"
//           links={["Bakery", "Confectionery", "Dairy", "Beverages", "Pharmaceutical", "Nutraceutical"]}
//         />
//         <FooterCol
//           title="Company"
//           links={["About", "Manufacturing", "R&D", "Sustainability", "Careers", "Contact"]}
//         />
//       </div>
//       <div className="mx-auto mt-16 flex max-w-[1400px] flex-col-reverse items-start justify-between gap-6 border-t border-ivory/10 pt-8 text-xs text-ivory/50 sm:flex-row sm:items-center">
//         <span>© {year} Nakshatra Natural. All rights reserved.</span>
//         <div className="flex flex-wrap items-center gap-x-6 gap-y-2 font-serif tracking-[0.25em]">
//           <Link to="/" className="hover:text-champagne">BACK TO GATEWAY</Link>
//           <a href="#" className="hover:text-champagne">PRIVACY</a>
//           <a href="#" className="hover:text-champagne">TERMS</a>
//         </div>
//       </div>
//     </footer>
//   );
// }
// function FooterCol({ title, links }: { title: string; links: string[] }) {
//   return (
//     <div className="lg:col-span-2">
//       <div className="mb-5 font-serif text-[11px] tracking-[0.3em] text-champagne/80">
//         {title.toUpperCase()}
//       </div>
//       <ul className="space-y-3 text-sm text-ivory/70">
//         {links.map((l) => (
//           <li key={l}>
//             <a href="#" className="transition-colors hover:text-champagne">{l}</a>
//           </li>
//         ))}
//       </ul>
//     </div>
//   );
// }

// // ---------- Page ----------
// function FoodColorsPage() {
//   const reduced = useReducedMotion();
//   useEffect(() => {
//     if (reduced) return;
//     const lenis = new Lenis({
//       duration: 1.2,
//       easing: (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
//       smoothWheel: true,
//     });
//     let raf = 0;
//     const loop = (time: number) => {
//       lenis.raf(time);
//       raf = requestAnimationFrame(loop);
//     };
//     raf = requestAnimationFrame(loop);
//     return () => {
//       cancelAnimationFrame(raf);
//       lenis.destroy();
//     };
//   }, [reduced]);

//   return (
//     <main className="relative min-h-screen bg-ivory text-charcoal">
//       <AmbientCursor />
//       <TopNav />
//       <Hero />
//       <IntroSection />
//       <WhySection />
//       <ProductsSection />
//       <IndustriesSection />
//       <ManufacturingSection />
//       <RndQualitySection />
//       <GlobalSection />
//       <ApplicationsSection />
//       <SustainabilitySection />
//       <FaqSection />
//       <ContactSection />
//       <Footer />
//     </main>
//   );
// }
import { createFileRoute, Link } from "@tanstack/react-router";
import {
  useEffect,
  useMemo,
  useRef,
  useState,
  type MouseEvent as ReactMouseEvent,
} from "react";
import {
  AnimatePresence,
  motion,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
  type Variants,
} from "framer-motion";
import Lenis from "lenis";

import logoAsset from "@/assets/images/SVG/mainlogo.svg";
import logoAssetName from "@/assets/images/PNG/Black-version.png";
import logoAssetNames from "@/assets/images/PNG/Primary-Color-version.png";
import heroImg from "@/assets/fc-hero.jpg";
import manufacturingImg from "@/assets/fc-manufacturing.jpg";
import rndImg from "@/assets/fc-rnd.jpg";
import applicationsImg from "@/assets/fc-applications.jpg";
import qualityImg from "@/assets/fc-quality.jpg";

import { colorCategories, type ColorCategory } from "@/data/color-categories";

export const Route = createFileRoute("/food-colors")({
  head: () => ({
    meta: [
      { title: "Food Colours Manufacturer & Global Supplier | Nakshatra Natural" },
      {
        name: "description",
        content:
          "Nakshatra Natural is a global manufacturer, exporter and supplier of premium natural and synthetic food colours. Powders, liquids and coloring solutions engineered for bakery, confectionery, dairy, beverages, nutraceuticals and more.",
      },
      { property: "og:title", content: "Food Colours Manufacturer & Global Supplier | Nakshatra Natural" },
      {
        property: "og:description",
        content:
          "Premium natural and synthetic food colour solutions. Manufactured in India, trusted across 40+ countries for consistency, purity and precision.",
      },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "https://nakshatra-gateway-hub.lovable.app/food-colors" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [
      { rel: "canonical", href: "https://nakshatra-gateway-hub.lovable.app/food-colors" },
    ],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "Organization",
          name: "Nakshatra Natural — Food Colours Division",
          url: "https://nakshatra-gateway-hub.lovable.app/food-colors",
          description:
            "Global manufacturer, exporter and supplier of natural and synthetic food colours, powders, liquids and coloring solutions.",
          areaServed: "Worldwide",
          makesOffer: colorCategories.map((c) => ({ "@type": "Offer", name: c.name })),
        }),
      },
    ],
  }),
  component: FoodColorsPage,
});

// ---------- Utilities (mirrors homepage design system) ----------
function Magnetic({
  children,
  strength = 0.35,
  className,
}: {
  children: React.ReactNode;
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
    const dx = e.clientX - (r.left + r.width / 2);
    const dy = e.clientY - (r.top + r.height / 2);
    x.set(dx * strength);
    y.set(dy * strength);
  };
  const reset = () => {
    x.set(0);
    y.set(0);
  };
  return (
    <motion.div ref={ref} onMouseMove={onMove} onMouseLeave={reset} style={{ x: sx, y: sy }} className={className}>
      {children}
    </motion.div>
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

const wordReveal: Variants = {
  hidden: { y: "110%" },
  visible: (i: number) => ({
    y: "0%",
    transition: { delay: 0.04 * i, duration: 0.8, ease: [0.22, 1, 0.36, 1] },
  }),
};
function RevealHeading({
  text,
  className,
  as: Tag = "h1",
}: {
  text: string;
  className?: string;
  as?: "h1" | "h2" | "h3";
}) {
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

function Counter({ to, suffix = "", duration = 1.8 }: { to: number; suffix?: string; duration?: number }) {
  const [val, setVal] = useState(0);
  const ref = useRef<HTMLSpanElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([e]) => {
        if (!e.isIntersecting) return;
        const start = performance.now();
        let raf = 0;
        const tick = (t: number) => {
          const p = Math.min(1, (t - start) / (duration * 1000));
          const eased = 1 - Math.pow(1 - p, 3);
          setVal(Math.round(to * eased));
          if (p < 1) raf = requestAnimationFrame(tick);
        };
        raf = requestAnimationFrame(tick);
        io.disconnect();
        return () => cancelAnimationFrame(raf);
      },
      { threshold: 0.4 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [to, duration]);
  return (
    <span ref={ref}>
      {val}
      {suffix}
    </span>
  );
}

// ---------- Nav ----------
function TopNav() {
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
      transition={{ duration: 0.9, delay: 0.2 }}
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
        scrolled ? "backdrop-blur-xl" : ""
      }`}
      style={{
        backgroundColor:
          "color-mix(in oklab, var(--color-ivory) 78%, transparent)",
        borderBottom: scrolled ? "1px solid color-mix(in oklab, var(--color-charcoal) 8%, transparent)" : "1px solid transparent",
      }}
    >
      <div className="mx-auto flex max-w-[1400px] items-center justify-between px-6 py-4 sm:px-10">
        <Link to="/" className="flex items-center gap-3">
          <div className="flex items-center gap-1 sm:gap-2 md:gap-3">
            <img src={logoAsset} alt="Nakshatra Natural" className="h-4 w-auto sm:h-9 md:h-10" />
            <img src={logoAssetName} alt="Nakshatra Natural" className="h-4 w-auto sm:h-6 md:h-8" />
          </div>
        </Link>
        <nav className="hidden items-center gap-8 font-serif text-[11px] tracking-[0.3em] text-forest md:flex">
          <a href="#products" className="hover:text-forest">PRODUCTS</a>
          <a href="#industries" className="hover:text-forest">INDUSTRIES</a>
          <a href="#manufacturing" className="hover:text-forest">MANUFACTURING</a>
          <a href="#global" className="hover:text-forest">GLOBAL</a>
          <a href="#contact" className="hover:text-forest">CONTACT</a>
        </nav>
        <a
          href="#contact"
          className="hidden rounded-full bg-forest px-5 py-2.5 text-[11px] tracking-[0.25em] text-ivory transition-colors hover:bg-charcoal sm:inline-block"
        >
          REQUEST SAMPLE
        </a>
      </div>
    </motion.header>
  );
}

// ---------- Hero ----------
function Hero() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], [0, 200]);
  const opacity = useTransform(scrollYProgress, [0, 0.75], [1, 0]);
  const scale = useTransform(scrollYProgress, [0, 1], [1, 1.08]);

  return (
    <section
      ref={ref}
      className="relative flex h-[100svh] w-full items-center justify-center overflow-hidden bg-charcoal grain-overlay"
    >
      <motion.div style={{ scale, y }} className="absolute inset-0">
        <img
          src={heroImg}
          alt="Premium natural food color pigments in laboratory glassware"
          width={1920}
          height={1280}
          className="h-full w-full object-cover"
        />
        <div
          aria-hidden
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(180deg, color-mix(in oklab, var(--color-charcoal) 40%, transparent) 0%, color-mix(in oklab, var(--color-charcoal) 25%, transparent) 40%, color-mix(in oklab, var(--color-charcoal) 85%, transparent) 100%)",
          }}
        />
      </motion.div>

      <div aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden">
        {Array.from({ length: 26 }).map((_, i) => {
          const size = 2 + ((i * 7) % 5);
          const left = (i * 47) % 100;
          const top = (i * 83) % 100;
          const dur = 9 + (i % 5) * 2;
          return (
            <motion.span
              key={i}
              className="absolute rounded-full"
              style={{
                width: size,
                height: size,
                left: `${left}%`,
                top: `${top}%`,
                background: i % 2 ? "var(--color-champagne)" : "var(--color-olive)",
                opacity: 0.5,
              }}
              animate={{ y: [0, -50, 0], opacity: [0.2, 0.7, 0.2] }}
              transition={{ duration: dur, repeat: Infinity, ease: "easeInOut", delay: (i % 6) * 0.5 }}
            />
          );
        })}
      </div>

      <motion.div style={{ opacity }} className="relative z-10 mx-auto max-w-[1200px] px-6 text-center sm:px-10">
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4, duration: 0.8 }}
          className="mb-8 flex items-center justify-center gap-3 font-serif text-[11px] tracking-[0.35em] text-champagne"
        >
          <span className="h-px w-8 bg-champagne/60" />
          NAKSHATRA NATURAL · FOOD COLOURS DIVISION
          <span className="h-px w-8 bg-champagne/60" />
        </motion.div>

        <RevealHeading
          text="Coloring Innovation. Naturally. Globally."
          className="mx-auto max-w-[16ch] text-balance text-[clamp(2.6rem,7.5vw,7rem)] font-light leading-[0.98] tracking-[-0.02em] text-ivory"
        />

        <motion.p
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.2, duration: 0.9 }}
          className="mx-auto mt-8 max-w-2xl font-serif text-lg italic leading-relaxed text-ivory/75 sm:text-xl"
        >
          A trusted manufacturer of premium food colouring solutions delivering
          quality, consistency and innovation across global industries.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.5, duration: 0.8 }}
          className="mt-12 flex flex-col items-center justify-center gap-4 sm:flex-row sm:gap-6"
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
            className="inline-flex items-center gap-4 rounded-full border border-ivory/40 px-8 py-4 text-sm tracking-[0.2em] text-ivory backdrop-blur-md transition-colors hover:border-champagne hover:text-champagne"
          >
            CONTACT SALES
          </a>
        </motion.div>
      </motion.div>
    </section>
  );
}

// ---------- Section shell ----------
function SectionKicker({ label }: { label: string }) {
  return (
    <div className=" flex items-center gap-3 font-serif text-[11px] tracking-[0.35em] text-forest/70">
      <span className="h-px w-8 bg-forest/40" />
      {label}
    </div>
  );
}

// ---------- Company Introduction ----------
function IntroSection() {
  return (
    <section className="relative bg-ivory px-6 py-28 sm:px-10 sm:py-40 grain-overlay">
      <div className="mx-auto grid max-w-[1400px] gap-14 lg:grid-cols-12 lg:gap-20">
        <div className="lg:col-span-5">
          <SectionKicker label="THE HOUSE OF COLOUR" />
          <RevealHeading
            as="h2"
            text="A century of colour, engineered for the modern world."
            className="text-[clamp(2rem,4.4vw,3.6rem)] font-light leading-[1.02] tracking-[-0.02em] text-charcoal"
          />
        </div>
        <div className="space-y-6 text-base leading-relaxed text-charcoal/75 lg:col-span-6 lg:col-start-7 sm:text-lg">
          <p>
            Nakshatra Natural's Food Colours division is a global manufacturer, exporter
            and supplier of premium <strong className="text-charcoal">natural food colours</strong>,
            <strong className="text-charcoal"> synthetic food colours</strong>, lakes, blends and
            liquid coloring solutions — engineered for the professionals who shape what the
            world eats and drinks.
          </p>
          <p>
            From our vertically integrated facility in India, we serve bakery,
            confectionery, dairy, beverage, nutraceutical and pharmaceutical brands across
            <strong className="text-charcoal"> 40+ countries</strong> with consistency, purity
            and precision that meet the most demanding international standards.
          </p>
          <div className="mt-10 grid grid-cols-3 gap-6 border-t border-charcoal/10 pt-10">
            {[
              { n: 40, s: "+", l: "Countries served" },
              { n: 250, s: "+", l: "Colour SKUs" },
              { n: 30, s: "y", l: "Of colour science" },
            ].map((s) => (
              <div key={s.l}>
                <div className="text-3xl font-light tracking-tight text-forest sm:text-4xl">
                  <Counter to={s.n} suffix={s.s} />
                </div>
                <div className="mt-2 font-serif text-[11px] tracking-[0.25em] text-charcoal/50">
                  {s.l.toUpperCase()}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

// ---------- Why us ----------
function WhySection() {
  const items = [
    { k: "01", t: "Uncompromising Purity", d: "Food-grade raw materials, cleanroom processing and colour chemistry vetted by decades of practice." },
    { k: "02", t: "Consistency at Scale", d: "Batch-to-batch shade fidelity backed by spectrophotometric control and automated dosing." },
    { k: "03", t: "Global Compliance", d: "Formulations aligned with FDA, EU, FSSAI, JECFA and Halal, Kosher and organic frameworks." },
    { k: "04", t: "Application-Led R&D", d: "Custom shade matching and stability engineering tailored to your finished product." },
    { k: "05", t: "Sustainable Sourcing", d: "Traceable botanicals, low-waste processes and responsible partnerships with growers." },
    { k: "06", t: "White-Glove Service", d: "Dedicated technical account managers, rapid sampling and global logistics support." },
  ];
  return (
    <section className="relative bg-charcoal px-6 py-24 sm:px-10 sm:py-28">
      <div className="mx-auto max-w-[1400px]">
        <div className=" max-w-3xl">
          <div className=" flex items-center gap-3 font-serif text-[11px] tracking-[0.35em] text-champagne">
            <span className="h-px w-8 bg-champagne/50" />
            WHY NAKSHATRA NATURAL
          </div>
          <RevealHeading
            as="h2"
            text="Six standards. One uncompromising promise."
            className="text-[clamp(2rem,4.4vw,3.6rem)]  leading-[1.02] tracking-[-0.02em] "
          />
        </div>
        <div className="grid gap-px overflow-hidden rounded-3xl border border-ivory/10 bg-ivory/5 sm:grid-cols-2 lg:grid-cols-3">
          {items.map((it, i) => (
            <motion.div
              key={it.k}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-10%" }}
              transition={{ duration: 0.8, delay: i * 0.06, ease: [0.22, 1, 0.36, 1] }}
              className="group relative bg-charcoal p-10 transition-colors hover:bg-forest/40"
            >
              <div className="mb-6 flex items-center justify-between font-serif text-[11px] tracking-[0.3em] text-champagne/70">
                <span>{it.k}</span>
                <span className="opacity-0 transition-opacity group-hover:opacity-100">→</span>
              </div>
              <h3 className="text-2xl font-light leading-tight text-ivory">{it.t}</h3>
              <p className="mt-4 text-sm leading-relaxed text-ivory/60">{it.d}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ---------- Products ----------
// Sourced directly from `colorCategories` (src/data/color-categories.ts),
// which mirrors the real Aryan Chemicals catalogue: 5 categories, each with
// a name + a flat list of applications. No more synthetic placeholder
// categories, no more per-item colour arrays feeding card counts.

const CATEGORY_NAMES = colorCategories.map((c) => c.name);
const CATEGORIES = ["All", ...CATEGORY_NAMES] as const;
const APPLICATIONS_SHOWN = 6; // cap so cards stay a consistent height

function ProductCard({ category, i }: { category: ColorCategory; i: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const rx = useMotionValue(0);
  const ry = useMotionValue(0);
  const srx = useSpring(rx, { damping: 20, stiffness: 180 });
  const sry = useSpring(ry, { damping: 20, stiffness: 180 });
  const [hover, setHover] = useState(false);

  const onMove = (e: ReactMouseEvent<HTMLDivElement>) => {
    const el = ref.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    const px = (e.clientX - r.left) / r.width - 0.5;
    const py = (e.clientY - r.top) / r.height - 0.5;
    ry.set(px * 6);
    rx.set(-py * 6);
  };
  const reset = () => {
    rx.set(0);
    ry.set(0);
    setHover(false);
  };

  const shownApplications = category.applications.slice(0, APPLICATIONS_SHOWN);

  return (
    <motion.div
      ref={ref}
      onMouseMove={onMove}
      onMouseEnter={() => setHover(true)}
      onMouseLeave={reset}
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-10%" }}
      transition={{ duration: 0.8, delay: (i % 3) * 0.08, ease: [0.22, 1, 0.36, 1] }}
      style={{ rotateX: srx, rotateY: sry, transformPerspective: 1200 }}
      className="group relative flex h-full flex-col overflow-hidden rounded-3xl border border-charcoal/8 bg-white/60 backdrop-blur-xl transition-shadow duration-500 hover:shadow-[0_30px_80px_-30px_rgba(20,25,20,0.25)]"
    >
      <div className="relative aspect-[4/2] overflow-hidden">
        <motion.img
          src={category.image}
          alt={category.name}
          loading="lazy"
          className="h-full w-full object-cover"
          animate={{ scale: hover ? 1.08 : 1.02 }}
          transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
        />
        <div
          aria-hidden
          className="absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100"
          style={{ background: `radial-gradient(60% 60% at 50% 100%, ${category.accent}, transparent 70%)` }}
        />
      </div>
      <div className="flex flex-1 flex-col p-4">
        <h3 className="text-2xl font-light leading-tight text-charcoal">{category.name}</h3>
        <div className="mt-2 space-y-3 border-t border-charcoal/10 pt-5 font-serif text-[10px] tracking-[0.25em] text-charcoal/50">
          <div className="flex items-start gap-3">
            <span className="w-20 shrink-0">APPLICATIONS</span>
            <span className="text-charcoal/80">{shownApplications.join(" · ")}</span>
          </div>
        </div>
        <div className="mt-6 flex items-center justify-between">
          <Link
            to="/products/"
            search={{ category: category.name }}
            hash={category.id}
            className="inline-flex items-center gap-2 text-xs tracking-[0.25em] text-forest transition-colors hover:text-charcoal"
          >
            VIEW DETAILS
            <motion.span
              aria-hidden
              animate={{ x: hover ? 4 : 0 }}
              transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
            >
              →
            </motion.span>
          </Link>
        </div>
      </div>
    </motion.div>
  );
}

function ProductsSection() {
  const [cat, setCat] = useState<(typeof CATEGORIES)[number]>("All");
  const [q, setQ] = useState("");
  const filtered = useMemo(
    () =>
      colorCategories.filter(
        (c) =>
          (cat === "All" || c.name === cat) &&
          (q === "" ||
            c.name.toLowerCase().includes(q.toLowerCase()) ||
            c.applications.some((a) => a.toLowerCase().includes(q.toLowerCase()))),
      ),
    [cat, q],
  );

  return (
    <section id="products" className="relative bg-ivory px-6 py-20 sm:px-10 sm:py-28 grain-overlay">
      <div className="mx-auto max-w-[1400px]">
        <div className="mb-16 flex flex-col items-start justify-between gap-8 sm:flex-row sm:items-end">
          <div>
            <SectionKicker label="OUR PRODUCTS" />
            <RevealHeading
              as="h2"
              text="A spectrum engineered for every craft."
              className="max-w-[16ch] text-[clamp(2rem,4.4vw,3.6rem)] font-light leading-[1.02] tracking-[-0.02em] text-charcoal"
            />
          </div>
          <p className="max-w-sm text-sm leading-relaxed text-charcoal/60">
            Food, pharma, cosmetic, personal/home care and stationery colour systems —
            every formulation crafted to hold its hue from formulation to finished product.
          </p>
        </div>

        {/* Filters */}
        <div className="mb-12 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex flex-wrap gap-2">
            {CATEGORIES.map((c) => (
              <button
                key={c}
                onClick={() => setCat(c)}
                className={`rounded-full border px-4 py-2 text-[11px] tracking-[0.25em] transition-all ${
                  cat === c
                    ? "border-forest bg-forest text-ivory"
                    : "border-charcoal/15 bg-white/50 text-charcoal/70 hover:border-forest/60 hover:text-forest"
                }`}
              >
                {c.toUpperCase()}
              </button>
            ))}
          </div>
          <div className="relative w-full max-w-xs">
            <input
              value={q}
              onChange={(e) => setQ(e.target.value)}
              placeholder="Search colours, applications…"
              className="w-full rounded-full border border-charcoal/15 bg-white/60 px-5 py-3 text-sm text-charcoal placeholder:text-charcoal/40 backdrop-blur-md focus:border-forest focus:outline-none"
            />
          </div>
        </div>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          <AnimatePresence mode="popLayout">
            {filtered.map((c, i) => (
              <ProductCard key={c.id} category={c} i={i} />
            ))}
          </AnimatePresence>
        </div>
        {filtered.length === 0 && (
          <div className="py-20 text-center font-serif text-sm tracking-[0.2em] text-charcoal/50">
            NO PRODUCTS MATCH YOUR SEARCH.
          </div>
        )}
      </div>
    </section>
  );
}

// ---------- Industries ----------
function IndustriesSection() {
  const items = [
    { t: "Bakery", d: "Vibrant, bake-stable colours for creams, glazes and doughs." },
    { t: "Confectionery", d: "High-strength shades for hard sweets, gums and gummies." },
    { t: "Dairy", d: "Milk-protein compatible systems for yogurts, ice creams and cheese." },
    { t: "Beverages", d: "pH- and light-stable colours for still, carbonated and functional drinks." },
    { t: "Pharmaceutical", d: "Compliant colourants and lakes for tablets, capsules and syrups." },
    { t: "Cosmetics", d: "Approved pigments and lakes for lip, eye, nail and face colour." },
    { t: "Personal & Home Care", d: "Water- and oil-soluble dyes for wash, cleaning and grooming products." },
    { t: "Stationery & Inks", d: "Salt-free, stable colours for highlighters, markers and inkjet inks." },
    { t: "Processed Foods", d: "Cost-efficient blends for ready meals, sauces and snacks." },
  ];
  return (
    <section id="industries" className="relative bg-ivory px-6 py-20 sm:px-10 sm:py-20">
      <div className="mx-auto max-w-[1400px]">
        <div className="mb-5 grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <SectionKicker label="INDUSTRIES WE SERVE" />
            <RevealHeading
              as="h2"
              text="Colour, tuned to the industries you know."
              className="text-[clamp(2rem,4.4vw,3.6rem)] font-light leading-[1.02] tracking-[-0.02em] text-charcoal"
            />
          </div>
          <p className="max-w-md text-base leading-relaxed text-charcoal/65 lg:col-span-5 lg:col-start-8">
            Our application scientists work alongside your product teams to formulate
            colour systems that survive processing, packaging and shelf life — without
            compromising sensory quality.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-px overflow-hidden rounded-3xl border border-charcoal/10 bg-charcoal/10 sm:grid-cols-2 lg:grid-cols-3">
          {items.map((it, i) => (
            <motion.div
              key={it.t}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-8%" }}
              transition={{ duration: 0.7, delay: (i % 3) * 0.08 }}
              className="group relative overflow-hidden bg-ivory p-5 transition-colors hover:bg-forest"
            >
              <div className="font-serif text-[11px] tracking-[0.3em] text-forest/60 transition-colors group-hover:text-champagne">
                0{i + 1}
              </div>
              <h3 className="mt-6 text-3xl font-light leading-tight text-charcoal transition-colors group-hover:text-ivory">
                {it.t}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-charcoal/60 transition-colors group-hover:text-ivory/75">
                {it.d}
              </p>
              <span
                aria-hidden
                className="absolute bottom-8 right-8 text-xl text-charcoal/40 transition-all duration-500 group-hover:translate-x-1 group-hover:text-champagne"
              >
                →
              </span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ---------- Manufacturing ----------
function ManufacturingSection() {
  const steps = [
    { n: "01", t: "Raw Material Sourcing", d: "Traceable botanicals and pharma-grade chemistry from vetted global growers and partners." },
    { n: "02", t: "Extraction & Synthesis", d: "Advanced extraction, filtration and synthesis lines calibrated for maximum yield and purity." },
    { n: "03", t: "Standardisation", d: "Spectrophotometric standardisation ensures shade fidelity to your reference in every batch." },
    { n: "04", t: "Micronisation & Blending", d: "Precision milling and dry-blending under GMP conditions for uniform performance." },
    { n: "05", t: "Quality Assurance", d: "Physical, chemical and microbiological testing before every release." },
    { n: "06", t: "Packaging & Dispatch", d: "Moisture-safe, tamper-evident packing and global cold-chain-ready logistics." },
  ];
  const { scrollYProgress } = useScroll();
  const parY = useTransform(scrollYProgress, [0, 1], [-40, 40]);

  return (
    <section id="manufacturing" className="relative overflow-hidden bg-charcoal px-6 py-20 sm:px-10 sm:py-20">
      <motion.div style={{ y: parY }} className="absolute inset-0">
        <img src={manufacturingImg} alt="" aria-hidden loading="lazy" className="h-full w-full object-cover opacity-25" />
        <div className="absolute inset-0 bg-gradient-to-b from-charcoal via-charcoal/70 to-charcoal" />
      </motion.div>

      <div className="relative mx-auto max-w-[1400px]">
        <div className="mb-15 max-w-3xl">
          <div className=" flex items-center gap-3 font-serif text-[11px] tracking-[0.35em] text-champagne">
            <span className="h-px w-8 bg-champagne/60" />
            MANUFACTURING EXCELLENCE
          </div>
          <RevealHeading
            as="h2"
            text="Precision from raw ingredient to sealed pack."
            className="text-[clamp(2rem,4.4vw,3.6rem)] font-light leading-[1.02] tracking-[-0.02em] text-ivory"
          />
          <p className=" max-w-xl text-base leading-relaxed text-ivory/70">
            Our vertically integrated facility unites cleanroom processing, automated
            controls and time-honoured colour craft under a single roof.
          </p>
        </div>

        <div className="grid gap-14 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <motion.div
              initial={{ opacity: 0, scale: 0.96 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
              className="sticky top-32 overflow-hidden rounded-3xl"
            >
              <img
                src={manufacturingImg}
                alt="Modern food ingredient manufacturing facility"
                loading="lazy"
                className="h-[520px] w-full object-cover"
              />
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-charcoal to-transparent p-8">
                <div className="font-serif text-[11px] tracking-[0.3em] text-champagne">FACILITY · INDIA</div>
                <div className="mt-2 text-2xl font-light text-ivory">GMP · HACCP · ISO 22000</div>
              </div>
            </motion.div>
          </div>
          <ol className="relative space-y-2 lg:col-span-7">
            {steps.map((s, i) => (
              <motion.li
                key={s.n}
                initial={{ opacity: 0, x: 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-10%" }}
                transition={{ duration: 0.8, delay: i * 0.08 }}
                className="group relative border-b border-ivory/10 py-8"
              >
                <div className="flex items-start gap-8">
                  <span className="font-serif text-[11px] tracking-[0.3em] text-champagne/70">{s.n}</span>
                  <div className="flex-1">
                    <h3 className="text-2xl font-light text-ivory transition-colors group-hover:text-champagne">
                      {s.t}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-ivory/60">{s.d}</p>
                  </div>
                </div>
              </motion.li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}

// ---------- R&D + Quality combined ----------
function RndQualitySection() {
  return (
    <section className="relative bg-ivory px-6 py-20 sm:px-10 sm:py-20">
      <div className="mx-auto grid max-w-[1400px] gap-16 lg:grid-cols-2 lg:gap-24">
        {/* R&D */}
        <div className="grid gap-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.9 }}
            className="overflow-hidden rounded-3xl"
          >
            <img src={rndImg} alt="Colour research and development laboratory" loading="lazy" className="h-[420px] w-full object-cover" />
          </motion.div>
          <div>
            <SectionKicker label="RESEARCH & DEVELOPMENT" />
            <h2 className="mt-5 text-[clamp(1.8rem,3.4vw,2.6rem)] font-light leading-[1.05] tracking-[-0.02em] text-charcoal">
              Colour science that begins in the laboratory and ends on your line.
            </h2>
            <p className="mt-5 text-base leading-relaxed text-charcoal/65">
              Our R&D lab develops custom shades, tests stability across pH, temperature and
              light, and reformulates traditional colours for cleaner labels — so your product
              performs from prototype to peak shelf.
            </p>
            <ul className="mt-6 space-y-3 text-sm text-charcoal/70">
              {[
                "Custom shade matching to any reference",
                "Accelerated stability & migration studies",
                "Clean-label reformulation programmes",
                "Application trials in bakery, dairy, beverage & pharma matrices",
              ].map((t) => (
                <li key={t} className="flex gap-3">
                  <span className="mt-2 h-px w-4 bg-forest/50" />
                  {t}
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Quality */}
        <div className="grid gap-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.9 }}
            className="overflow-hidden rounded-3xl"
          >
            <img src={qualityImg} alt="Quality assurance testing of food colour" loading="lazy" className="h-[420px] w-full object-cover" />
          </motion.div>
          <div>
            <SectionKicker label="QUALITY ASSURANCE" />
            <h2 className="text-[clamp(1.8rem,3.4vw,2.6rem)] font-light leading-[1.05] tracking-[-0.02em] text-charcoal">
              Every batch verified. Every shade defended.
            </h2>
            <p className="mt-5 text-base leading-relaxed text-charcoal/65">
              A dedicated QA team applies spectrophotometric, chromatographic and microbiological
              testing at every stage. Nothing leaves the facility without passing an audit trail
              your regulatory team can trust.
            </p>
            <div className="mt-6 grid grid-cols-2 gap-4">
              {["FSSAI", "ISO 22000", "HACCP", "GMP", "Halal", "Kosher"].map((c) => (
                <div key={c} className="rounded-2xl border border-charcoal/10 bg-white/60 px-5 py-4 text-center font-serif text-[11px] tracking-[0.25em] text-charcoal/75 backdrop-blur-md">
                  {c.toUpperCase()}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

// ---------- Global Presence ----------
function GlobalSection() {
  const stats = [
    { n: 40, s: "+", l: "Countries" },
    { n: 6, s: "", l: "Continents" },
    { n: 250, s: "+", l: "Global partners" },
    { n: 99, s: "%", l: "On-time delivery" },
  ];
  const regions = ["North America", "Europe", "Middle East", "South East Asia", "Africa", "Latin America", "Oceania"];
  return (
    <section id="global" className="relative overflow-hidden bg-forest px-6 py-28 sm:px-10 sm:py-40">
      <div className="absolute inset-0 opacity-20">
        <svg viewBox="0 0 1200 500" className="h-full w-full">
          <defs>
            <radialGradient id="dot" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="var(--color-champagne)" stopOpacity="1" />
              <stop offset="100%" stopColor="var(--color-champagne)" stopOpacity="0" />
            </radialGradient>
          </defs>
          {Array.from({ length: 480 }).map((_, i) => {
            const cx = (i * 53) % 1200;
            const cy = ((i * 71) % 480) + 10;
            return <circle key={i} cx={cx} cy={cy} r={1.3} fill="var(--color-champagne)" opacity={0.55} />;
          })}
          {[
            [180, 160],
            [340, 200],
            [560, 240],
            [720, 200],
            [900, 260],
            [980, 340],
            [420, 320],
          ].map(([x, y], i) => (
            <g key={i}>
              <circle cx={x} cy={y} r={18} fill="url(#dot)" />
              <circle cx={x} cy={y} r={4} fill="var(--color-champagne)" />
            </g>
          ))}
        </svg>
      </div>

      <div className="relative mx-auto max-w-[1400px]">
        <div className="mb-20 max-w-3xl">
          <div className="mb-6 flex items-center gap-3 font-serif text-[11px] tracking-[0.35em] text-champagne">
            <span className="h-px w-8 bg-champagne/60" />
            GLOBAL PRESENCE
          </div>
          <RevealHeading
            as="h2"
            text="Made in India. Trusted across the world."
            className="text-[clamp(2rem,4.4vw,3.6rem)] font-light leading-[1.02] tracking-[-0.02em] text-ivory"
          />
        </div>

        <div className="grid gap-10 border-y border-ivory/15 py-14 sm:grid-cols-2 lg:grid-cols-4">
          {stats.map((s) => (
            <div key={s.l}>
              <div className="text-5xl font-light tracking-tight text-champagne sm:text-6xl">
                <Counter to={s.n} suffix={s.s} />
              </div>
              <div className="mt-3 font-serif text-[11px] tracking-[0.3em] text-ivory/60">
                {s.l.toUpperCase()}
              </div>
            </div>
          ))}
        </div>

        <div className="mt-14 flex flex-wrap gap-3">
          {regions.map((r) => (
            <span
              key={r}
              className="rounded-full border border-ivory/25 px-5 py-2 text-xs tracking-[0.2em] text-ivory/80 backdrop-blur-md"
            >
              {r.toUpperCase()}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}

// ---------- Applications ----------
function ApplicationsSection() {
  return (
    <section className="relative bg-ivory px-6 py-28 sm:px-10 sm:py-40">
      <div className="mx-auto grid max-w-[1400px] gap-16 lg:grid-cols-12 lg:items-center">
        <div className="lg:col-span-5">
          <SectionKicker label="APPLICATIONS" />
          <RevealHeading
            as="h2"
            text="From the first sip to the final bite."
            className="text-[clamp(2rem,4.4vw,3.6rem)] font-light leading-[1.02] tracking-[-0.02em] text-charcoal"
          />
          <p className="mt-6 text-base leading-relaxed text-charcoal/65">
            Our colouring solutions bring quiet luxury to everyday products —
            baked goods, ice creams, gummies, syrups, sauces, cosmetics, personal
            and home care products, stationery inks and beyond.
          </p>
          <a
            href="#products"
            className="mt-8 inline-flex items-center gap-3 text-sm tracking-[0.25em] text-forest hover:text-charcoal"
          >
            SEE PRODUCT CATALOGUE
            <span aria-hidden>→</span>
          </a>
        </div>
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
          className="overflow-hidden rounded-3xl lg:col-span-7"
        >
          <img src={applicationsImg} alt="Colourful applications across food, pharma and cosmetics" loading="lazy" className="h-[540px] w-full object-cover" />
        </motion.div>
      </div>
    </section>
  );
}

// ---------- Sustainability ----------
function SustainabilitySection() {
  const items = [
    { t: "Responsible Sourcing", d: "Long-term partnerships with growers who honour soil, water and community." },
    { t: "Low-Impact Processing", d: "Energy-efficient extraction, closed-loop water systems and waste minimisation." },
    { t: "Cleaner Labels", d: "Progressive shift toward plant-based, allergen-free and traceable ingredients." },
  ];
  return (
    <section className="relative bg-ivory px-6 py-20 sm:px-10 sm:py-20 grain-overlay">
      <div className="mx-auto max-w-[1400px]">
        <div className=" max-w-3xl">
          <SectionKicker label="SUSTAINABILITY" />
          <RevealHeading
            as="h2"
            text="Colour today, without compromising tomorrow."
            className="text-[clamp(2rem,4.4vw,3.6rem)] font-light leading-[1.02] tracking-[-0.02em] text-charcoal"
          />
        </div>
        <div className="grid gap-6 md:grid-cols-3">
          {items.map((it, i) => (
            <motion.div
              key={it.t}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-10%" }}
              transition={{ duration: 0.7, delay: i * 0.1 }}
              className="rounded-3xl border border-charcoal/10 bg-white/60 p-8 backdrop-blur-md"
            >
              <div className="font-serif text-[11px] tracking-[0.3em] text-forest/70">0{i + 1}</div>
              <h3 className="mt-4 text-2xl font-light text-charcoal">{it.t}</h3>
              <p className="mt-3 text-sm leading-relaxed text-charcoal/65">{it.d}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ---------- FAQ ----------
function FaqSection() {
  const faqs = [
    {
      q: "Do you supply colours across food, pharma, cosmetics and beyond?",
      a: "Yes. Our portfolio spans synthetic food colours, pharma colours, cosmetic pigments, personal & home care dyes, and inkjet/stationery inks.",
    },
    {
      q: "Which regulatory certifications do you hold?",
      a: "Our facility is FSSAI, ISO 22000 and HACCP certified with product-level approvals covering FDA, EU, JECFA, Halal and Kosher frameworks.",
    },
    {
      q: "Do you offer custom shade development?",
      a: "Absolutely. Share a physical reference or Pantone/spectral data and our R&D lab will engineer a shade that matches your finished product performance.",
    },
    {
      q: "What are typical order quantities and lead times?",
      a: "MOQs start at 25 kg for standard SKUs and 100 kg for custom blends. Global lead times range from 2 to 6 weeks depending on formulation and destination.",
    },
    {
      q: "Can you support export documentation and logistics?",
      a: "Yes. Our export team manages COA, MSDS, phytosanitary paperwork and coordinates door-to-door logistics across 40+ countries.",
    },
  ];
  const [open, setOpen] = useState<number | null>(0);
  return (
    <section className="relative bg-charcoal px-6 py-20 sm:px-10 sm:py-20">
      <div className="mx-auto grid max-w-[1400px] gap-14 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <div className="mb-6 flex items-center gap-3 font-serif text-[11px] tracking-[0.35em] text-champagne">
            <span className="h-px w-8 bg-champagne/60" />
            FREQUENTLY ASKED
          </div>
          <RevealHeading
            as="h2"
            text="Answers, honestly."
            className="text-[clamp(2rem,4vw,3.2rem)] font-light leading-[1.02] tracking-[-0.02em] text-ivory"
          />
          <p className="mt-5 max-w-sm text-sm leading-relaxed text-ivory/60">
            Everything B2B teams typically ask before we begin a technical
            conversation.
          </p>
        </div>
        <div className="lg:col-span-8">
          {faqs.map((f, i) => {
            const isOpen = open === i;
            return (
              <div key={f.q} className="border-b border-ivory/15">
                <button
                  onClick={() => setOpen(isOpen ? null : i)}
                  className="flex w-full items-center justify-between gap-6 py-6 text-left transition-colors hover:text-champagne"
                >
                  <span className="text-lg font-light text-ivory sm:text-xl">{f.q}</span>
                  <motion.span
                    aria-hidden
                    animate={{ rotate: isOpen ? 45 : 0 }}
                    className="text-2xl font-light text-champagne"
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
                      transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                      className="overflow-hidden"
                    >
                      <p className="pb-6 pr-10 text-sm leading-relaxed text-ivory/65 sm:text-base">
                        {f.a}
                      </p>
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
function ContactSection() {
  const [sent, setSent] = useState(false);
  return (
    <section id="contact" className="relative bg-ivory px-6 py-20 sm:px-10 sm:py-20 grain-overlay">
      <div className="mx-auto grid max-w-[1400px] gap-16 lg:grid-cols-12">
        <div className="lg:col-span-6">
          <SectionKicker label="LET'S TALK COLOUR" />
          <RevealHeading
            as="h2"
            text="Bring your product to life. Start with a sample."
            className="text-[clamp(2.2rem,5vw,4.4rem)] font-light leading-[0.98] tracking-[-0.02em] text-charcoal"
          />
          <p className=" max-w-md text-base leading-relaxed text-charcoal/65">
            Tell us about your application and we'll send a technical dossier and
            colour sample within 48 hours.
          </p>
          <div className="mt-12 space-y-5 font-serif text-sm tracking-[0.15em] text-charcoal/70">
            <div>
              <div className="text-[10px] tracking-[0.3em] text-charcoal/45">EMAIL</div>
              <a href="mailto:foodcolors@nakshatranatural.com" className="mt-1 block text-lg text-charcoal hover:text-forest">
                Info@nakshatranatural.com
              </a>
            </div>
            <div>
              <div className="text-[10px] tracking-[0.3em] text-charcoal/45">SALES</div>
              <a href="tel:+910000000000" className="mt-1 block text-lg text-charcoal hover:text-forest">
                +91 97734 04147
              </a>
            </div>
            <div>
              <div className="text-[10px] tracking-[0.3em] text-charcoal/45">FACILITY</div>
              <div className="mt-1 text-lg text-charcoal">Ahmedabad, Gujarat · India</div>
            </div>
          </div>
        </div>
        <form
          onSubmit={(e) => {
            e.preventDefault();
            setSent(true);
          }}
          className="rounded-3xl border border-charcoal/10 bg-white/60 p-8 backdrop-blur-xl lg:col-span-6 sm:p-10"
        >
          {sent ? (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="flex h-full min-h-[400px] flex-col items-center justify-center text-center">
              <div className="text-6xl">✽</div>
              <h3 className="mt-6 text-2xl font-light text-charcoal">Thank you.</h3>
              <p className="mt-3 max-w-xs text-sm text-charcoal/60">
                Our technical team will be in touch within 48 hours with samples and a dossier.
              </p>
            </motion.div>
          ) : (
            <div className="grid gap-5">
              <div className="grid gap-5 sm:grid-cols-2">
                <Field label="Full name" name="name" />
                <Field label="Company" name="company" />
              </div>
              <div className="grid gap-5 sm:grid-cols-2">
                <Field label="Email" name="email" type="email" />
                <Field label="Country" name="country" />
              </div>
              <Field label="Application / industry" name="industry" />
              <div>
                <label className="mb-2 block font-serif text-[10px] tracking-[0.3em] text-charcoal/50">
                  YOUR PROJECT
                </label>
                <textarea
                  name="message"
                  rows={5}
                  className="w-full resize-none rounded-2xl border border-charcoal/15 bg-white/60 px-5 py-4 text-sm text-charcoal placeholder:text-charcoal/40 focus:border-forest focus:outline-none"
                  placeholder="Tell us about the product, target shade and volumes…"
                />
              </div>
              <button
                type="submit"
                className="mt-2 w-full rounded-full bg-forest px-8 py-4 text-sm tracking-[0.25em] text-ivory transition-colors hover:bg-charcoal sm:w-auto"
              >
                REQUEST SAMPLE
              </button>
            </div>
          )}
        </form>
      </div>
    </section>
  );
}

function Field({ label, name, type = "text" }: { label: string; name: string; type?: string }) {
  return (
    <div>
      <label className="mb-2 block font-serif text-[10px] tracking-[0.3em] text-charcoal/50">
        {label.toUpperCase()}
      </label>
      <input
        type={type}
        name={name}
        className="w-full rounded-2xl border border-charcoal/15 bg-white/60 px-5 py-3 text-sm text-charcoal placeholder:text-charcoal/40 focus:border-forest focus:outline-none"
      />
    </div>
  );
}

// ---------- Footer ----------
function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="relative bg-charcoal px-6 py-20 sm:px-10 sm:py-24">
      <div className="mx-auto grid max-w-[1400px] gap-14 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <div className="flex items-center gap-2 sm:gap-3 md:gap-4">
            <img src={logoAsset} alt="Nakshatra Natural" className="h-7 w-auto sm:h-9 md:h-10" />
            <img src={logoAssetNames} alt="Nakshatra Natural" className="h-6 w-auto sm:h-8 md:h-10" />
          </div>
          <p className="mt-6 max-w-xs text-sm leading-relaxed text-ivory/60">
            A global ingredients house crafting premium food colouring solutions with
            quality, consistency and innovation.
          </p>
          <form onSubmit={(e) => e.preventDefault()} className="mt-8 flex overflow-hidden rounded-full border border-ivory/20">
            <input
              type="email"
              placeholder="Email for updates"
              className="flex-1 bg-transparent px-5 py-3 text-sm text-ivory placeholder:text-ivory/40 focus:outline-none"
            />
            <button className="bg-champagne px-5 text-xs tracking-[0.2em] text-charcoal transition-colors hover:bg-ivory">
              JOIN
            </button>
          </form>
        </div>
        <FooterCol title="Products" links={CATEGORY_NAMES} />
        <FooterCol
          title="Industries"
          links={["Bakery", "Confectionery", "Dairy", "Beverages", "Pharmaceutical", "Cosmetics"]}
        />
        <FooterCol
          title="Company"
          links={["About", "Manufacturing", "R&D", "Sustainability", "Careers", "Contact"]}
        />
      </div>
      <div className="mx-auto mt-16 flex max-w-[1400px] flex-col-reverse items-start justify-between gap-6 border-t border-ivory/10 pt-8 text-xs text-ivory/50 sm:flex-row sm:items-center">
        <span>© {year} Nakshatra Natural. All rights reserved.</span>
        <div className="flex flex-wrap items-center gap-x-6 gap-y-2 font-serif tracking-[0.25em]">
          <Link to="/" className="hover:text-champagne">BACK TO GATEWAY</Link>
          <a href="#" className="hover:text-champagne">PRIVACY</a>
          <a href="#" className="hover:text-champagne">TERMS</a>
        </div>
      </div>
    </footer>
  );
}
function FooterCol({ title, links }: { title: string; links: string[] }) {
  return (
    <div className="lg:col-span-2">
      <div className="mb-5 font-serif text-[11px] tracking-[0.3em] text-champagne/80">
        {title.toUpperCase()}
      </div>
      <ul className="space-y-3 text-sm text-ivory/70">
        {links.map((l) => (
          <li key={l}>
            <a href="#" className="transition-colors hover:text-champagne">{l}</a>
          </li>
        ))}
      </ul>
    </div>
  );
}

// ---------- Page ----------
function FoodColorsPage() {
  const reduced = useReducedMotion();
  useEffect(() => {
    if (reduced) return;
    const lenis = new Lenis({
      duration: 1.2,
      easing: (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    });
    let raf = 0;
    const loop = (time: number) => {
      lenis.raf(time);
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);
    return () => {
      cancelAnimationFrame(raf);
      lenis.destroy();
    };
  }, [reduced]);

  return (
    <main className="relative min-h-screen bg-ivory text-charcoal">
      <AmbientCursor />
      <TopNav />
      <Hero />
      <IntroSection />
      <WhySection />
      <ProductsSection />
      <IndustriesSection />
      <ManufacturingSection />
      <RndQualitySection />
      <GlobalSection />
      <ApplicationsSection />
      <SustainabilitySection />
      <FaqSection />
      <ContactSection />
      <Footer />
    </main>
  );
}