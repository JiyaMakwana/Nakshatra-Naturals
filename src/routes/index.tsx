// import { createFileRoute } from "@tanstack/react-router";
// import { useEffect, useRef, useState, type MouseEvent as ReactMouseEvent } from "react";
// import {
//   motion,
//   useMotionValue,
//   useSpring,
//   useScroll,
//   useTransform,
//   useReducedMotion,
//   AnimatePresence,
//   type Variants,
// } from "framer-motion";
// import Lenis from "lenis";

// import logoAsset from "@/assets/images/SVG/Primary Color Icon-only version.svg";
// import logoAssetName from "@/assets/images/PNG/Black version.png";
// import foodColorsImg from "@/assets/food-colors.jpg";
// import dehydratedImg from "@/assets/dehydrated-foods.jpg";

// export const Route = createFileRoute("/")({
//   component: LandingPage,
// });

// const FOOD_COLORS_URL = "/food-colors";
// const DEHYDRATED_URL = "#";

// // ---------- Loader ----------
// function Loader({ onDone }: { onDone: () => void }) {
//   const [progress, setProgress] = useState(0);
//   useEffect(() => {
//     const start = performance.now();
//     const dur = 1400;
//     let raf = 0;
//     const tick = (t: number) => {
//       const p = Math.min(1, (t - start) / dur);
//       setProgress(p);
//       if (p < 1) raf = requestAnimationFrame(tick);
//       else setTimeout(onDone, 250);
//     };
//     raf = requestAnimationFrame(tick);
//     return () => cancelAnimationFrame(raf);
//   }, [onDone]);

//   return (
//     <motion.div
//       className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-ivory"
//       exit={{ opacity: 0, transition: { duration: 0.6, ease: [0.65, 0, 0.35, 1] } }}
//     >
//       <motion.div
//         initial={{ opacity: 0, y: 8 }}
//         animate={{ opacity: 1, y: 0 }}
//         transition={{ duration: 0.6 }}
//         className="mb-10 h-8 w-40 sm:h-10 sm:w-52"
//       >
//         <img src={logoAssetName} alt="Nakshatra Natural" className="h-full w-full object-contain" />
//       </motion.div>
//       <div className="relative h-px w-[220px] overflow-hidden bg-charcoal/10">
//         <motion.div
//           className="absolute inset-y-0 left-0 bg-forest"
//           style={{ width: `${progress * 100}%` }}
//         />
//       </div>
//       <div className="mt-4 font-serif text-xs tracking-[0.3em] text-charcoal/50">
//         {String(Math.round(progress * 100)).padStart(2, "0")} — CRAFTING
//       </div>
//     </motion.div>
//   );
// }

// // ---------- Custom Cursor / Mouse Light ----------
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

// // ---------- Floating Particles ----------
// function Particles() {
//   const seeds = Array.from({ length: 22 }, (_, i) => i);
//   return (
//     <div aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden">
//       {seeds.map((i) => {
//         const size = 2 + ((i * 7) % 5);
//         const left = (i * 47) % 100;
//         const top = (i * 83) % 100;
//         const delay = (i % 7) * 0.6;
//         const dur = 8 + (i % 5) * 2;
//         return (
//           <motion.span
//             key={i}
//             className="absolute rounded-full"
//             style={{
//               width: size,
//               height: size,
//               left: `${left}%`,
//               top: `${top}%`,
//               background: i % 2 ? "var(--color-olive)" : "var(--color-champagne)",
//               opacity: 0.35,
//             }}
//             animate={{
//               y: [0, -40, 0],
//               x: [0, i % 2 ? 20 : -20, 0],
//               opacity: [0.15, 0.5, 0.15],
//             }}
//             transition={{ duration: dur, delay, repeat: Infinity, ease: "easeInOut" }}
//           />
//         );
//       })}
//     </div>
//   );
// }

// // ---------- Magnetic wrapper ----------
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
//     <motion.div
//       ref={ref}
//       onMouseMove={onMove}
//       onMouseLeave={reset}
//       style={{ x: sx, y: sy }}
//       className={className}
//     >
//       {children}
//     </motion.div>
//   );
// }

// // ---------- Reveal text word-by-word ----------
// const wordReveal: Variants = {
//   hidden: { y: "110%" },
//   visible: (i: number) => ({
//     y: "0%",
//     transition: { delay: 0.05 * i, duration: 0.8, ease: [0.22, 1, 0.36, 1] },
//   }),
// };

// function RevealHeading({ text, className }: { text: string; className?: string }) {
//   const words = text.split(" ");
//   return (
//     <h1 className={className}>
//       {words.map((w, i) => (
//         <span key={i} className="mr-[0.25em] inline-block overflow-hidden align-bottom">
//           <motion.span
//             className="inline-block"
//             custom={i}
//             initial="hidden"
//             animate="visible"
//             variants={wordReveal}
//           >
//             {w}
//           </motion.span>
//         </span>
//       ))}
//     </h1>
//   );
// }

// // ---------- Hero ----------
// function Hero() {
//   const ref = useRef<HTMLDivElement>(null);
//   const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
//   const y = useTransform(scrollYProgress, [0, 1], [0, 180]);
//   const opacity = useTransform(scrollYProgress, [0, 0.7], [1, 0]);
//   const scale = useTransform(scrollYProgress, [0, 1], [1, 0.94]);

//   const scrollToDivisions = () => {
//     document.getElementById("divisions")?.scrollIntoView({ behavior: "smooth" });
//   };

//   return (
//     <section ref={ref} className="relative h-[100svh] w-full overflow-hidden bg-ivory grain-overlay">
//       {/* Organic gradient blooms */}
//       <div aria-hidden className="absolute inset-0">
//         <motion.div
//           className="absolute -left-40 top-1/3 h-[560px] w-[560px] rounded-full blur-3xl"
//           style={{
//             background:
//               "radial-gradient(circle, color-mix(in oklab, var(--color-olive) 45%, transparent), transparent 70%)",
//           }}
//           animate={{ x: [0, 40, 0], y: [0, -30, 0] }}
//           transition={{ duration: 14, repeat: Infinity, ease: "easeInOut" }}
//         />
//         <motion.div
//           className="absolute -right-40 bottom-0 h-[620px] w-[620px] rounded-full blur-3xl"
//           style={{
//             background:
//               "radial-gradient(circle, color-mix(in oklab, var(--color-forest) 30%, transparent), transparent 70%)",
//           }}
//           animate={{ x: [0, -30, 0], y: [0, 30, 0] }}
//           transition={{ duration: 18, repeat: Infinity, ease: "easeInOut" }}
//         />
//       </div>
//       <Particles />

//       <motion.div
//         style={{ y, opacity, scale }}
//         className="relative z-10 mx-auto flex h-full max-w-[1400px] flex-col  px-6 pb-10 pt-8 sm:px-10 sm:pt-10"
//       >
//         {/* Top bar */}
//     <div className="flex w-full items-center justify-between">
//   {/* Left */}
//   <motion.div
//     initial={{ opacity: 0, y: -12 }}
//     animate={{ opacity: 1, y: 0 }}
//     transition={{ delay: 0.2, duration: 0.8 }}
//   >
//     <div className="flex items-center gap-4">
//       <img
//         src={logoAsset}
//         alt="Nakshatra Natural"
//         className="h-10 w-auto"
//       />

//       <img
//         src={logoAssetName}
//         alt="Nakshatra Natural"
//         className="h-10 w-auto"
//       />
//     </div>
//   </motion.div>

//   {/* Right */}
//   <motion.div
//     initial={{ opacity: 0 }}
//     animate={{ opacity: 1 }}
//     transition={{ delay: 0.9, duration: 0.8 }}
//     className="hidden sm:flex items-center font-serif text-xs tracking-[0.3em] text-[var(--color-olive)]"
//   >
//     <span>EST · GLOBAL INGREDIENTS HOUSE</span>
//   </motion.div>
// </div>

//         {/* Center headline */}
//         <div className="flex flex-1 w-full flex-col items-center justify-center text-center">
//           <motion.div
//             initial={{ opacity: 0, y: 10 }}
//             animate={{ opacity: 1, y: 0 }}
//             transition={{ delay: 0.4, duration: 0.8 }}
//             className="mb-6 flex items-center gap-3 font-serif text-[12px] tracking-[0.55em] text-[var(--color-olive)] font-semibold "
//           >
//             <span className="h-px w-8 bg-forest/40" />
//             NAKSHATRA NATURAL
//             <span className="h-px w-8 bg-forest/40" />
//           </motion.div>

//           <RevealHeading
//             text="Crafting Excellence Across Two Industries"
//             className="max-w-[16ch] text-balance text-[clamp(2.4rem,7vw,6.5rem)] font-light leading-[0.98] tracking-[-0.02em] text-charcoal sm:max-w-[18ch]"
//           />

//           <motion.p
//             initial={{ opacity: 0, y: 12 }}
//             animate={{ opacity: 1, y: 0 }}
//             transition={{ delay: 1.1, duration: 0.9 }}
//             className="mt-8 max-w-md font-serif text-lg italic text-charcoal/60 sm:text-xl"
//           >
//             "Choose the world you wish to explore."
//           </motion.p>

//           <motion.div
//             initial={{ opacity: 0, y: 14 }}
//             animate={{ opacity: 1, y: 0 }}
//             transition={{ delay: 1.4, duration: 0.8 }}
//             className="mt-10"
//           >
//             {/* <Magnetic strength={0.4}> */}
//               <button
//                 onClick={scrollToDivisions}
//                 className="group relative inline-flex items-center gap-4 rounded-full bg-forest px-8 py-4 text-sm tracking-[0.2em] text-ivory transition-colors hover:bg-charcoal"
//               >
//                 <span
//                   aria-hidden
//                   className="absolute inset-0 -z-10 rounded-full opacity-0 blur-xl transition-opacity duration-500 group-hover:opacity-80"
//                   style={{
//                     background:
//                       "radial-gradient(circle, color-mix(in oklab, var(--color-olive) 70%, transparent), transparent 70%)",
//                   }}
//                 />
//                 EXPLORE
//                 <span className="relative inline-block h-px w-8 overflow-hidden">
//                   <span className="absolute inset-0 bg-ivory transition-transform duration-500 group-hover:translate-x-full" />
//                   <span className="absolute inset-0 -translate-x-full bg-champagne transition-transform duration-500 group-hover:translate-x-0" />
//                 </span>
//               </button>
//             {/* </Magnetic> */}
//           </motion.div>
//         </div>

//         {/* Bottom scroll indicator */}
//         {/* <motion.div
//           initial={{ opacity: 0 }}
//           animate={{ opacity: 1 }}
//           transition={{ delay: 1.6, duration: 0.8 }}
//           className="flex w-full items-end justify-between font-serif text-[11px] tracking-[0.3em] text-charcoal/50"
//         >
//           <span className="hidden sm:inline">MMXXVI</span>
//           <motion.div
//             className="flex flex-col items-center gap-2"
//             animate={{ y: [0, 6, 0] }}
//             transition={{ duration: 2.4, repeat: Infinity, ease: "easeInOut" }}
//           >
//             SCROLL
//             <span className="h-8 w-px bg-charcoal/40" />
//           </motion.div>
//           <span className="hidden sm:inline">TWO WORLDS · ONE HOUSE</span>
//         </motion.div> */}
//       </motion.div>
//     </section>
//   );
// }

// // ---------- Division Card ----------
// type Division = {
//   index: string;
//   title: string;
//   subtitle: string;
//   tagline: string;
//   href: string;
//   image: string;
//   imageAlt: string;
//   accent: string;
// };

// function DivisionCard({ d, i }: { d: Division; i: number }) {
//   const ref = useRef<HTMLAnchorElement>(null);
//   const rx = useMotionValue(0);
//   const ry = useMotionValue(0);
//   const srx = useSpring(rx, { damping: 20, stiffness: 180 });
//   const sry = useSpring(ry, { damping: 20, stiffness: 180 });
//   const [hover, setHover] = useState(false);

//   const onMove = (e: ReactMouseEvent<HTMLAnchorElement>) => {
//     const el = ref.current;
//     if (!el) return;
//     const r = el.getBoundingClientRect();
//     const px = (e.clientX - r.left) / r.width - 0.5;
//     const py = (e.clientY - r.top) / r.height - 0.5;
//     ry.set(px * 8);
//     rx.set(-py * 8);
//   };
//   const reset = () => {
//     rx.set(0);
//     ry.set(0);
//     setHover(false);
//   };

//   return (
//     <motion.a
//       ref={ref}
//       href={d.href}
//       target={d.href.startsWith("http") ? "_blank" : undefined}
//       rel="noreferrer"
//       onMouseMove={onMove}
//       onMouseEnter={() => setHover(true)}
//       onMouseLeave={reset}
//       initial={{ opacity: 0, y: 60 }}
//       whileInView={{ opacity: 1, y: 0 }}
//       viewport={{ once: true, margin: "-15%" }}
//       transition={{ duration: 1, ease: [0.22, 1, 0.36, 1], delay: i * 0.12 }}
//       style={{ rotateX: srx, rotateY: sry, transformPerspective: 1200 }}
//       className="group relative block h-[50vh] min-h-[500px] w-[70vh] min-w-[40vh] overflow-hidden rounded-[28px] bg-charcoal will-change-transform"
//     >
//       {/* Image */}
//       <motion.div
//         className="absolute inset-0"
//         animate={{ scale: hover ? 1.08 : 1.02 }}
//         transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
//       >
//         <img
//           src={d.image}
//           alt={d.imageAlt}
//           loading="lazy"
//           width={1408}
//           height={1600}
//           className="h-full w-full object-cover"
//         />
//       </motion.div>

//       {/* Gradient */}
//       <div
//         aria-hidden
//         className="absolute inset-0"
//         style={{
//           background:
//             "linear-gradient(180deg, color-mix(in oklab, var(--color-charcoal) 20%, transparent) 0%, transparent 35%, color-mix(in oklab, var(--color-charcoal) 78%, transparent) 100%)",
//         }}
//       />

//       {/* Hover glow */}
//       <motion.div
//         aria-hidden
//         className="absolute inset-0 opacity-0 transition-opacity duration-700 group-hover:opacity-100"
//         style={{
//           background: `radial-gradient(60% 50% at 50% 100%, ${d.accent}, transparent 70%)`,
//           mixBlendMode: "screen",
//         }}
//       />

//       {/* Content */}
//       <div className="relative flex h-full flex-col justify-between p-6 sm:p-8">
//         <div className="flex items-start justify-between font-serif text-[11px] tracking-[0.35em] text-ivory">
//           <span>DIVISION {d.index}</span>
//           <span className="hidden sm:inline">{d.tagline}</span>
//         </div>

//         <div>
//           <motion.div
//             className="mb-4 h-px origin-left bg-champagne/60"
//             initial={{ scaleX: 0 }}
//             whileInView={{ scaleX: 1 }}
//             viewport={{ once: true }}
//             transition={{ duration: 1, delay: 0.3 + i * 0.12, ease: [0.22, 1, 0.36, 1] }}
//           />
//           <h3 className="text-[clamp(2.4rem,5.5vw,4rem)] font-light leading-[0.95] tracking-[-0.02em] text-ivory">
//             {d.title}
//           </h3>
//           <p className="mt-4 max-w-md font-serif text-lg italic text-ivory/80 sm:text-xl">
//             {d.subtitle}
//           </p>

//           <div className="mt-8 flex items-center gap-4">
//             {/* <Magnetic strength={0.3}> */}
//               <span className="inline-flex items-center gap-3 rounded-full border border-ivory/30 bg-ivory/5 px-5 py-3 text-xs tracking-[0.25em] text-ivory backdrop-blur-md transition-colors group-hover:border-champagne group-hover:text-champagne">
//                 EXPLORE DIVISION
//                 <motion.span
//                   aria-hidden
//                   animate={{ x: hover ? 6 : 0 }}
//                   transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
//                   className="inline-block"
//                 >
//                   →
//                 </motion.span>
//               </span>
//             {/* </Magnetic> */}
//           </div>
//         </div>
//       </div>

//       {/* Glass reflection sweep */}
//       <motion.span
//         aria-hidden
//         className="pointer-events-none absolute inset-y-0 -left-1/3 w-1/3 skew-x-[-18deg]"
//         style={{
//           background:
//             "linear-gradient(90deg, transparent, color-mix(in oklab, white 25%, transparent), transparent)",
//         }}
//         animate={{ x: hover ? "420%" : "-40%" }}
//         transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
//       />
//     </motion.a>
//   );
// }

// function DivisionsSection() {
//   const divisions: Division[] = [
//     {
//       index: "01",
//       title: "Food Colors",
//       subtitle: "Premium food coloring solutions.",
//       tagline: "PIGMENT · PURITY · PRECISION",
//       href: FOOD_COLORS_URL,
//       image: foodColorsImg,
//       imageAlt: "Natural food color pigments in elegant arrangement",
//       accent: "color-mix(in oklab, #B3AE63 55%, transparent)",
//     },
//     {
//       index: "02",
//       title: "Dehydrated Foods",
//       subtitle: "Advanced dehydrated food solutions.",
//       tagline: "HARVEST · CRAFT · PRESERVATION",
//       href: DEHYDRATED_URL,
//       image: dehydratedImg,
//       imageAlt: "Premium dehydrated fruits, vegetables and herbs",
//       accent: "color-mix(in oklab, #2F4635 65%, transparent)",
//     },
//   ];

//   return (
//     <section id="divisions" className="relative bg-ivory px-6 py-24 sm:px-10 sm:py-32">
//       <div className="mx-auto max-w-[1400px]">
//         <div className="mb-16 flex flex-col items-start justify-between gap-6 sm:mb-20 sm:flex-row sm:items-end">
//           <div>
//             <motion.div
//               initial={{ opacity: 0, y: 10 }}
//               whileInView={{ opacity: 1, y: 0 }}
//               viewport={{ once: true }}
//               transition={{ duration: 0.8 }}
//               className="mb-5 flex items-center gap-3 font-serif text-[12px] tracking-[0.35em] text-forest/90"
//             >
//               <span className="h-px w-6 bg-forest/40 " />
//               TWO WORLDS
//             </motion.div>
//             <motion.h2
//               initial={{ opacity: 0, y: 20 }}
//               whileInView={{ opacity: 1, y: 0 }}
//               viewport={{ once: true }}
//               transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
//               className="max-w-[14ch] text-[clamp(2rem,4.5vw,4rem)] font-light leading-[1] tracking-[-0.02em] text-charcoal"
//             >
//               Select the world <span className="font-serif italic text-forest">you inhabit</span>.
//             </motion.h2>
//           </div>
//           <motion.p
//             initial={{ opacity: 0 }}
//             whileInView={{ opacity: 1 }}
//             viewport={{ once: true }}
//             transition={{ duration: 0.9, delay: 0.2 }}
//             className="max-w-sm text-sm leading-relaxed text-charcoal/60"
//           >
//             Two dedicated divisions — one uncompromising standard. Each craft has its own home,
//             engineered for the professionals who work with it.
//           </motion.p>
//         </div>

//         <div className="grid gap-6 lg:grid-cols-2 lg:gap-8">
//           {divisions.map((d, i) => (
//             <DivisionCard key={d.title} d={d} i={i} />
//           ))}
//         </div>
//       </div>
//     </section>
//   );
// }

// // ---------- Footer ----------
// function Footer() {
//   const year = new Date().getFullYear();
//   return (
//     <footer className="relative border-t border-charcoal/10 bg-ivory px-6 py-14 sm:px-10 sm:py-16">
//       <div className="mx-auto flex max-w-[1400px] flex-col gap-10">
//         <div className="flex flex-col items-start justify-between gap-8 sm:flex-row sm:items-center">
//           {/* <div className="h-7 w-40">
//             <img
//               src={logoAsset}
//               alt="Nakshatra Natural"
//               className="h-full w-full object-contain object-left"
//             />
//           </div> */}
//             <div className="flex items-center gap-4">
//       <img
//         src={logoAsset}
//         alt="Nakshatra Natural"
//         className="h-10 w-auto"
//       />

//       <img
//         src={logoAssetName}
//         alt="Nakshatra Natural"
//         className="h-10 w-auto"
//       />
//     </div>
//           <div className="flex flex-wrap items-center gap-x-8 gap-y-3 font-serif text-[11px] tracking-[0.3em] text-[var(--color-olive)]">
//             <a href="mailto:hello@nakshatranatural.com" className="hover:text-forest">
//               HELLO@NAKSHATRANATURAL.COM
//             </a>
//             <a href="tel:+910000000000" className="hover:text-forest">
//               +91 · 00 0000 0000
//             </a>
//           </div>
//         </div>

//         <div className="h-px w-full bg-charcoal/10" />

//         <div className="flex flex-col-reverse items-start justify-between gap-6 text-xs text-charcoal/50 sm:flex-row sm:items-center">
//           <span>© {year} Nakshatra Natural. All rights reserved.</span>
//           <div className="flex flex-wrap items-center gap-x-6 gap-y-2 font-serif tracking-[0.25em]">
//             <a href="#" className="hover:text-forest">
//               PRIVACY POLICY
//             </a>
//             <a href="#" className="hover:text-forest">
//               TERMS & CONDITIONS
//             </a>
//             {/* <div className="flex items-center gap-3">
//               {["IG", "LI", "X"].map((s) => (
//                 <a
//                   key={s}
//                   href="#"
//                   aria-label={s}
//                   className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-charcoal/15 text-[10px] transition-colors hover:border-forest hover:text-forest"
//                 >
//                   {s}
//                 </a>
//               ))}
//             </div> */}
//           </div>
//         </div>
//       </div>
//     </footer>
//   );
// }

// // ---------- Page ----------
// function LandingPage() {
//   const reduced = useReducedMotion();
//   const [loading, setLoading] = useState(true);

//   // Smooth scroll with Lenis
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
//       <AnimatePresence>{loading && <Loader onDone={() => setLoading(false)} />}</AnimatePresence>
//       <AmbientCursor />
//       <Hero />
//       <DivisionsSection />
//       <Footer />
//     </main>
//   );
// }
import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useRef, useState, type MouseEvent as ReactMouseEvent } from "react";
import {
  motion,
  useMotionValue,
  useSpring,
  useScroll,
  useTransform,
  useReducedMotion,
  AnimatePresence,
  type Variants,
} from "framer-motion";
import Lenis from "lenis";

import logoAsset from "@/assets/images/SVG/mainlogo.svg";
import logoAssetName from "@/assets/images/PNG/Black-version.png";
import foodColorsImg from "@/assets/food-colors.jpg";
import dehydratedImg from "@/assets/dehydrated-foods.jpg";
import { CertificateMarquee } from "@/components/ui/CertificateMarquee";

export const Route = createFileRoute("/")({
  component: LandingPage,
});

const FOOD_COLORS_URL = "/food-colors";
const DEHYDRATED_URL = "#";

// ---------- Loader ----------
function Loader({ onDone }: { onDone: () => void }) {
  const [progress, setProgress] = useState(0);
  useEffect(() => {
    const start = performance.now();
    const dur = 1400;
    let raf = 0;
    const tick = (t: number) => {
      const p = Math.min(1, (t - start) / dur);
      setProgress(p);
      if (p < 1) raf = requestAnimationFrame(tick);
      else setTimeout(onDone, 250);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [onDone]);

  return (
    <motion.div
      className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-ivory"
      exit={{ opacity: 0, transition: { duration: 0.6, ease: [0.65, 0, 0.35, 1] } }}
    >
      <motion.div
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="mb-6 h-6 w-32 sm:mb-8 sm:h-8 sm:w-40 md:mb-10 md:h-10 md:w-52"
      >
        <img src={logoAssetName} alt="Nakshatra Natural" className="h-full w-full object-contain" />
      </motion.div>
      <div className="relative h-px w-[160px] overflow-hidden bg-charcoal/10 sm:w-[200px] md:w-[220px]">
        <motion.div
          className="absolute inset-y-0 left-0 bg-forest"
          style={{ width: `${progress * 100}%` }}
        />
      </div>
      <div className="mt-3 font-serif text-[9px] tracking-[0.3em] text-charcoal/50 sm:mt-4 sm:text-xs">
        {String(Math.round(progress * 100)).padStart(2, "0")} — CRAFTING
      </div>
    </motion.div>
  );
}

// ---------- Custom Cursor / Mouse Light ----------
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
      className="pointer-events-none fixed left-0 top-0 z-[60] hidden h-[520px] w-[520px] -translate-x-1/2 -translate-y-1/2 rounded-full lg:block"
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

// ---------- Floating Particles ----------
function Particles() {
  const seeds = Array.from({ length: 22 }, (_, i) => i);
  return (
    <div aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden">
      {seeds.map((i) => {
        const size = 2 + ((i * 7) % 5);
        const left = (i * 47) % 100;
        const top = (i * 83) % 100;
        const delay = (i % 7) * 0.6;
        const dur = 8 + (i % 5) * 2;
        return (
          <motion.span
            key={i}
            className="absolute rounded-full"
            style={{
              width: size,
              height: size,
              left: `${left}%`,
              top: `${top}%`,
              background: i % 2 ? "var(--color-olive)" : "var(--color-champagne)",
              opacity: 0.35,
            }}
            animate={{
              y: [0, -40, 0],
              x: [0, i % 2 ? 20 : -20, 0],
              opacity: [0.15, 0.5, 0.15],
            }}
            transition={{ duration: dur, delay, repeat: Infinity, ease: "easeInOut" }}
          />
        );
      })}
    </div>
  );
}

// ---------- Magnetic wrapper ----------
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

// ---------- Reveal text word-by-word ----------
const wordReveal: Variants = {
  hidden: { y: "110%" },
  visible: (i: number) => ({
    y: "0%",
    transition: { delay: 0.05 * i, duration: 0.8, ease: [0.22, 1, 0.36, 1] },
  }),
};

function RevealHeading({ text, className }: { text: string; className?: string }) {
  const words = text.split(" ");
  return (
    <h1 className={className}>
      {words.map((w, i) => (
        <span key={i} className="mr-[0.25em] inline-block overflow-hidden align-bottom">
          <motion.span
            className="inline-block"
            custom={i}
            initial="hidden"
            animate="visible"
            variants={wordReveal}
          >
            {w}
          </motion.span>
        </span>
      ))}
    </h1>
  );
}

// ---------- Hero ----------
function Hero() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], [0, 180]);
  const opacity = useTransform(scrollYProgress, [0, 0.7], [1, 0]);
  const scale = useTransform(scrollYProgress, [0, 1], [1, 0.94]);

  const scrollToDivisions = () => {
    document.getElementById("divisions")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section ref={ref} className="relative min-h-screen w-full overflow-hidden bg-ivory grain-overlay sm:h-[100svh]">
      {/* Organic gradient blooms */}
      <div aria-hidden className="absolute inset-0">
        <motion.div
          className="absolute -left-40 top-1/3 h-[560px] w-[560px] rounded-full blur-3xl"
          style={{
            background:
              "radial-gradient(circle, color-mix(in oklab, var(--color-olive) 45%, transparent), transparent 70%)",
          }}
          animate={{ x: [0, 40, 0], y: [0, -30, 0] }}
          transition={{ duration: 14, repeat: Infinity, ease: "easeInOut" }}
        />
        <motion.div
          className="absolute -right-40 bottom-0 h-[620px] w-[620px] rounded-full blur-3xl"
          style={{
            background:
              "radial-gradient(circle, color-mix(in oklab, var(--color-forest) 30%, transparent), transparent 70%)",
          }}
          animate={{ x: [0, -30, 0], y: [0, 30, 0] }}
          transition={{ duration: 18, repeat: Infinity, ease: "easeInOut" }}
        />
      </div>
      <Particles />

      <motion.div
        style={{ y, opacity, scale }}
        className="relative z-10 mx-auto flex min-h-screen w-full max-w-[1400px] flex-col px-4 py-6 sm:px-6 sm:py-8 md:px-10 md:py-10 lg:h-full"
      >
        {/* Top bar */}
        <div className="flex w-full items-center justify-between">
          {/* Left */}
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.8 }}
          >
            <div className="flex items-center gap-2 sm:gap-3 md:gap-4">
              <img
                src={logoAsset}
                alt="Nakshatra Natural"
                className="h-7 w-auto sm:h-9 md:h-10"
              />

              <img
                src={logoAssetName}
                alt="Nakshatra Natural"
                className="h-6 w-auto sm:h-8 md:h-10"
              />
            </div>
          </motion.div>

          {/* Right */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.9, duration: 0.8 }}
            className="hidden text-[9px] tracking-[0.3em] text-[var(--color-olive)] md:flex md:items-center md:font-serif md:text-xs"
          >
            <span>EST · GLOBAL INGREDIENTS HOUSE</span>
          </motion.div>
        </div>

        {/* Center headline */}
        <div className="flex flex-1 w-full flex-col items-center justify-center text-center">
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, duration: 0.8 }}
            className="mb-3 flex items-center gap-2 font-serif text-[9px] tracking-[0.55em] text-[var(--color-olive)] font-semibold sm:mb-5 sm:gap-3 sm:text-[11px] md:mb-6 md:text-[12px]"
          >
            <span className="h-px w-5 bg-forest/40 sm:w-6 md:w-8" />
            NAKSHATRA NATURAL
            <span className="h-px w-5 bg-forest/40 sm:w-6 md:w-8" />
          </motion.div>

          <RevealHeading
            text="Crafting Excellence Across Two Industries"
            className="max-w-[18ch] text-balance text-[clamp(1.75rem,5.5vw,6.5rem)] font-light leading-[0.98] tracking-[-0.02em] text-charcoal"
          />

          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.1, duration: 0.9 }}
            className="mt-4 max-w-sm px-2 font-serif text-sm italic text-charcoal/60 sm:mt-6 sm:text-base md:mt-8 md:text-lg lg:text-xl"
          >
            "Choose the world you wish to explore."
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.4, duration: 0.8 }}
            className="mt-6 sm:mt-8 md:mt-10"
          >
            <button
              onClick={scrollToDivisions}
              className="group relative inline-flex items-center gap-2 rounded-full bg-forest px-5 py-2.5 text-xs tracking-[0.2em] text-ivory transition-colors hover:bg-charcoal sm:gap-3 sm:px-6 sm:py-3 sm:text-[13px] md:gap-4 md:px-8 md:py-4 md:text-sm"
            >
              <span
                aria-hidden
                className="absolute inset-0 -z-10 rounded-full opacity-0 blur-xl transition-opacity duration-500 group-hover:opacity-80"
                style={{
                  background:
                    "radial-gradient(circle, color-mix(in oklab, var(--color-olive) 70%, transparent), transparent 70%)",
                }}
              />
              EXPLORE
              <span className="relative inline-block h-px w-5 overflow-hidden sm:w-6 md:w-8">
                <span className="absolute inset-0 bg-ivory transition-transform duration-500 group-hover:translate-x-full" />
                <span className="absolute inset-0 -translate-x-full bg-champagne transition-transform duration-500 group-hover:translate-x-0" />
              </span>
            </button>
          </motion.div>
        </div>
      </motion.div>
    </section>
  );
}

// ---------- Division Card ----------
type Division = {
  index: string;
  title: string;
  subtitle: string;
  tagline: string;
  href: string;
  image: string;
  imageAlt: string;
  accent: string;
};

function DivisionCard({ d, i }: { d: Division; i: number }) {
  const ref = useRef<HTMLAnchorElement>(null);
  const rx = useMotionValue(0);
  const ry = useMotionValue(0);
  const srx = useSpring(rx, { damping: 20, stiffness: 180 });
  const sry = useSpring(ry, { damping: 20, stiffness: 180 });
  const [hover, setHover] = useState(false);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const checkMobile = () => setIsMobile(window.innerWidth < 768);
    checkMobile();
    window.addEventListener("resize", checkMobile);
    return () => window.removeEventListener("resize", checkMobile);
  }, []);

  const onMove = (e: ReactMouseEvent<HTMLAnchorElement>) => {
    if (isMobile) return;
    const el = ref.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    const px = (e.clientX - r.left) / r.width - 0.5;
    const py = (e.clientY - r.top) / r.height - 0.5;
    ry.set(px * 8);
    rx.set(-py * 8);
  };
  const reset = () => {
    rx.set(0);
    ry.set(0);
    setHover(false);
  };

  return (
    <motion.a
      ref={ref}
      href={d.href}
      target={d.href.startsWith("http") ? "_blank" : undefined}
      rel="noreferrer"
      onMouseMove={onMove}
      onMouseEnter={() => !isMobile && setHover(true)}
      onMouseLeave={reset}
      initial={{ opacity: 0, y: 60 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-15%" }}
      transition={{ duration: 1, ease: [0.22, 1, 0.36, 1], delay: i * 0.12 }}
      style={{
        rotateX: isMobile ? 0 : srx,
        rotateY: isMobile ? 0 : sry,
        transformPerspective: 1200,
      }}
      className="group relative block h-[40vh] w-full min-h-[260px] overflow-hidden rounded-[12px] bg-charcoal will-change-transform sm:h-[20vh] sm:min-h-[200px] sm:rounded-[16px] md:h-[50vh] md:min-h-[400px] md:rounded-[20px] lg:min-h-[500px] lg:rounded-[28px]"
    >
      {/* Image */}
      <motion.div
        className="absolute inset-0"
        animate={{ scale: hover ? 1.08 : 1.02 }}
        transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
      >
        <img
          src={d.image}
          alt={d.imageAlt}
          loading="lazy"
          width={1408}
          height={1600}
          className="h-full w-full object-cover"
        />
      </motion.div>

      {/* Gradient */}
      <div
        aria-hidden
        className="absolute inset-0"
        style={{
          background:
            "linear-gradient(180deg, color-mix(in oklab, var(--color-charcoal) 20%, transparent) 0%, transparent 35%, color-mix(in oklab, var(--color-charcoal) 78%, transparent) 100%)",
        }}
      />

      {/* Hover glow */}
      <motion.div
        aria-hidden
        className="absolute inset-0 opacity-0 transition-opacity duration-700 group-hover:opacity-100"
        style={{
          background: `radial-gradient(60% 50% at 50% 100%, ${d.accent}, transparent 70%)`,
          mixBlendMode: "screen",
        }}
      />

      {/* Content */}
      <div className="relative flex h-full flex-col justify-between p-3 sm:p-4 md:p-6 lg:p-8">
        <div className="flex items-start justify-between font-serif text-[8px] tracking-[0.35em] text-ivory sm:text-[9px] md:text-[10px] lg:text-[11px]">
          <span>DIVISION {d.index}</span>
          <span className="hidden sm:inline">{d.tagline}</span>
        </div>

        <div>
          <motion.div
            className="mb-2 h-px origin-left bg-champagne/60 sm:mb-3 md:mb-4"
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1, delay: 0.3 + i * 0.12, ease: [0.22, 1, 0.36, 1] }}
          />
          <h3 className="text-[clamp(1.2rem,4.5vw,4rem)] font-light leading-[0.95] tracking-[-0.02em] text-ivory">
            {d.title}
          </h3>
          <p className="mt-2 max-w-md font-serif text-xs italic text-ivory/80 sm:text-sm md:mt-4 md:text-lg lg:text-xl">
            {d.subtitle}
          </p>

          <div className="mt-4 flex items-center gap-2 sm:mt-5 md:mt-8 md:gap-4">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-ivory/30 bg-ivory/5 px-3 py-1.5 text-[8px] tracking-[0.25em] text-ivory backdrop-blur-md transition-colors group-hover:border-champagne group-hover:text-champagne sm:gap-2 sm:px-4 sm:py-2 sm:text-[9px] md:gap-3 md:px-5 md:py-3 md:text-xs lg:text-xs">
              EXPLORE DIVISION
              <motion.span
                aria-hidden
                animate={{ x: hover ? 3 : 0 }}
                transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                className="inline-block text-[10px] sm:text-[11px] md:text-[12px]"
              >
                →
              </motion.span>
            </span>
          </div>
        </div>
      </div>

      {/* Glass reflection sweep */}
      <motion.span
        aria-hidden
        className="pointer-events-none absolute inset-y-0 -left-1/3 w-1/3 skew-x-[-18deg]"
        style={{
          background:
            "linear-gradient(90deg, transparent, color-mix(in oklab, white 25%, transparent), transparent)",
        }}
        animate={{ x: hover ? "420%" : "-40%" }}
        transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
      />
    </motion.a>
  );
}

function DivisionsSection() {
  const divisions: Division[] = [
    {
      index: "01",
      title: "Food Colors",
      subtitle: "Premium food coloring solutions.",
      tagline: "PIGMENT · PURITY · PRECISION",
      href: FOOD_COLORS_URL,
      image: foodColorsImg,
      imageAlt: "Natural food color pigments in elegant arrangement",
      accent: "color-mix(in oklab, #B3AE63 55%, transparent)",
    },
    {
      index: "02",
      title: "Dehydrated Foods",
      subtitle: "Advanced dehydrated food solutions.",
      tagline: "HARVEST · CRAFT · PRESERVATION",
      href: DEHYDRATED_URL,
      image: dehydratedImg,
      imageAlt: "Premium dehydrated fruits, vegetables and herbs",
      accent: "color-mix(in oklab, #2F4635 65%, transparent)",
    },
  ];

  return (
    <section id="divisions" className="relative bg-ivory px-4 py-16 sm:px-6 sm:py-24 md:px-10 md:py-32">
      <div className="mx-auto max-w-[1400px]">
        <div className="mb-10 flex flex-col items-start justify-between gap-4 sm:mb-14 sm:gap-6 md:mb-20 lg:flex-row lg:items-end">
          <div className="w-full lg:w-auto">
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="mb-2 flex items-center gap-2 font-serif text-[9px] tracking-[0.35em] text-forest/90 sm:mb-4 sm:gap-3 sm:text-[11px] md:mb-5 md:text-[12px]"
            >
              <span className="h-px w-4 bg-forest/40 sm:w-5 md:w-6" />
              TWO WORLDS
            </motion.div>
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
              className="max-w-[16ch] text-[clamp(1.5rem,4.5vw,4rem)] font-light leading-[1.1] tracking-[-0.02em] text-charcoal sm:max-w-[18ch] sm:leading-[1]"
            >
              Select the world <span className="font-serif italic text-forest">you inhabit</span>.
            </motion.h2>
          </div>
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.9, delay: 0.2 }}
            className="max-w-sm text-xs leading-relaxed text-charcoal/60 sm:text-sm md:text-base"
          >
            Two dedicated divisions — one uncompromising standard. Each craft has its own home,
            engineered for the professionals who work with it.
          </motion.p>
        </div>

        <div className="grid gap-3 sm:gap-4 md:gap-6 lg:grid-cols-2 lg:gap-8">
          {divisions.map((d, i) => (
            <DivisionCard key={d.title} d={d} i={i} />
          ))}
        </div>
      </div>
    </section>
  );
}

// ---------- Footer ----------
function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="relative border-t border-charcoal/10 bg-ivory px-4 py-8 sm:px-6 sm:py-12 md:px-10 md:py-16">
      <div className="mx-auto flex max-w-[1400px] flex-col gap-6 sm:gap-8 md:gap-10">
        <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center sm:gap-6 md:gap-8">
          <div className="flex items-center gap-2 sm:gap-3 md:gap-4">
            <img src={logoAsset} alt="Nakshatra Natural" className="h-7 w-auto sm:h-9 md:h-10" />
            <img src={logoAssetName} alt="Nakshatra Natural" className="h-6 w-auto sm:h-8 md:h-10" />
          </div>
          <div className="flex flex-col items-start gap-2 font-serif text-[8px] tracking-[0.3em] text-[var(--color-olive)] sm:flex-row sm:items-center sm:gap-6 sm:text-[10px] md:gap-8 md:text-[11px]">
            <a href="mailto:hello@nakshatranatural.com" className="hover:text-forest transition-colors break-all">
             Info@nakshatranatural.com
            </a>
            <a href="tel:+910000000000" className="hover:text-forest transition-colors">
              +91 97734 04147
            </a>
          </div>
        </div>

        <div className="h-px w-full bg-charcoal/10" />

        <div className="flex flex-col-reverse items-start justify-between gap-3 text-[9px] text-charcoal/50 sm:flex-row sm:items-center sm:gap-4 md:gap-6 md:text-[10px]">
          <span>© {year} Nakshatra Natural. All rights reserved.</span>
          <div className="flex flex-col items-start gap-2 font-serif tracking-[0.25em] sm:flex-row sm:items-center sm:gap-4 md:gap-6">
            <a href="#" className="hover:text-forest transition-colors text-[8px] sm:text-[9px] md:text-[10px]">
              PRIVACY POLICY
            </a>
            <a href="#" className="hover:text-forest transition-colors text-[8px] sm:text-[9px] md:text-[10px]">
              TERMS & CONDITIONS
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}

// ---------- Page ----------
function LandingPage() {
  const reduced = useReducedMotion();
  const [loading, setLoading] = useState(true);

  // Smooth scroll with Lenis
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
      <AnimatePresence>{loading && <Loader onDone={() => setLoading(false)} />}</AnimatePresence>
      <AmbientCursor />
      <Hero />
      <DivisionsSection />
      <CertificateMarquee />
      <Footer />
    </main>
  );
}