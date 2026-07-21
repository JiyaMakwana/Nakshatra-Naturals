import { Link } from "@tanstack/react-router";
import { useEffect, useRef, useState, type MouseEvent as ReactMouseEvent, type ReactNode } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";

import logoAsset from "@/assets/images/SVG/mainlogo.svg";
import logoAssetName from "@/assets/images/PNG/Black-version.png";
import logoAssetNames from "@/assets/images/PNG/Primary-Color-version.png";

export function DFMagnetic({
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
    <motion.div ref={ref} onMouseMove={onMove} onMouseLeave={reset} style={{ x: sx, y: sy }} className={className}>
      {children}
    </motion.div>
  );
}

export function DFNav() {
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

export function DFFooter() {
  return (
    <footer className="border-t border-charcoal/10 bg-ivory px-6 py-14 sm:px-10">
      <div className="mx-auto grid max-w-[1400px] gap-10 md:grid-cols-4">
        <div>
        <div className="flex items-center gap-2 sm:gap-3 md:gap-4">
            <img src={logoAsset} alt="Nakshatra Natural" className="h-7 w-auto sm:h-9 md:h-10" />
            <img src={logoAssetNames} alt="Nakshatra Natural" className="h-6 w-auto sm:h-8 md:h-10" />
          </div>
          <p className="mt-4 max-w-xs text-sm leading-relaxed text-charcoal/60">
            Global manufacturer of premium dehydrated vegetables, herbs and spice ingredients — 100% vegetarian, exported to 40+ countries.
          </p>
        </div>
        <div>
          <div className="font-serif text-[10px] tracking-[0.3em] text-charcoal/50">EXPLORE</div>
          <ul className="mt-4 space-y-2 text-sm text-charcoal/80">
            <li><Link to="/dehydrated-foods" className="hover:text-forest">Dehydrated Foods Division</Link></li>
            <li><Link to="/dehydrated-foods/products" className="hover:text-forest">Product Catalogue</Link></li>
            <li><a href="/dehydrated-foods#process" className="hover:text-forest">Manufacturing</a></li>
            <li><a href="/dehydrated-foods#global" className="hover:text-forest">Global Presence</a></li>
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
            <li>FSSAI · ISO 22000 · HACCP</li>
            <li>Halal · Kosher · GMP</li>
            <li>FDA · EU · JECFA aligned</li>
          </ul>
        </div>
      </div>
      <div className="mx-auto mt-10 flex max-w-[1400px] flex-col items-start justify-between gap-3 border-t border-charcoal/10 pt-6 text-xs text-charcoal/50 sm:flex-row">
        <span>© {new Date().getFullYear()} Nakshatra Natural. All rights reserved.</span>
        <span className="font-serif tracking-[0.3em]">100% VEGETARIAN</span>
      </div>
    </footer>
  );
}

/** Sticky floating inquiry pill, bottom-right */
export function StickyInquiry({ productName }: { productName: string }) {
  return (
    <a
      href={`#inquiry`}
      className="fixed bottom-6 right-6 z-40 inline-flex items-center gap-2 rounded-full bg-forest px-5 py-3 text-[11px] tracking-[0.25em] text-ivory shadow-[0_20px_60px_-20px_rgba(47,70,53,0.6)] transition-all hover:bg-charcoal"
      aria-label={`Enquire about ${productName}`}
    >
      <span className="h-2 w-2 rounded-full bg-champagne" /> ENQUIRE · {productName.toUpperCase()}
    </a>
  );
}
