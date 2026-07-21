import { Link } from "@tanstack/react-router";
import { useEffect, useRef, useState, type MouseEvent as ReactMouseEvent, type ReactNode } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";
import logoAsset from "@/assets/images/SVG/mainlogo.svg";
import logoAssetName from "@/assets/images/PNG/Black-version.png";

export function Magnetic({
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

export function ProductNav() {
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
    <>
      <div className="mx-auto flex max-w-[1400px] items-center justify-between px-6 py-4 sm:px-10">
        <Link to="/" className="flex items-center gap-3">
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
        </Link>
        <nav className="hidden items-center gap-8 font-serif text-[11px] tracking-[0.3em] text-charcoal/70 md:flex">
          <Link to="/food-colors" className="hover:text-forest">DIVISION</Link>
          <Link to="/products" className="hover:text-forest" activeProps={{ className: "text-forest" }}>PRODUCTS</Link>
          <a href="/food-colors#industries" className="hover:text-forest">INDUSTRIES</a>
          <a href="/food-colors#global" className="hover:text-forest">GLOBAL</a>
          <a href="/food-colors#contact" className="hover:text-forest">CONTACT</a>
        </nav>
        <Magnetic strength={0.3}>
          <a
            href="/food-colors#contact"
            className="hidden rounded-full bg-forest px-5 py-2.5 text-[11px] tracking-[0.25em] text-ivory transition-colors hover:bg-charcoal sm:inline-block"
          >
            REQUEST SAMPLE
          </a>
        </Magnetic>
      </div>
    </>
    </motion.header>
  );
}

export function ProductFooter() {
  return (
    <footer className="border-t border-charcoal/10 bg-ivory px-6 py-14 sm:px-10">
      <div className="mx-auto grid max-w-[1400px] gap-10 md:grid-cols-4">
        <div>
          <img src={logoAsset} alt="Nakshatra Natural" className="h-8 w-auto" />
          <p className="mt-4 max-w-xs text-sm leading-relaxed text-charcoal/60">
            Global manufacturer of premium natural and synthetic food colours engineered for the world's most demanding brands.
          </p>
        </div>
        <div>
          <div className="font-serif text-[10px] tracking-[0.3em] text-charcoal/50">EXPLORE</div>
          <ul className="mt-4 space-y-2 text-sm text-charcoal/80">
            <li><Link to="/food-colors" className="hover:text-forest">Food Colours Division</Link></li>
            <li><Link to="/products" className="hover:text-forest">Product Catalogue</Link></li>
            <li><a href="/food-colors#manufacturing" className="hover:text-forest">Manufacturing</a></li>
            <li><a href="/food-colors#global" className="hover:text-forest">Global Presence</a></li>
          </ul>
        </div>
        <div>
          <div className="font-serif text-[10px] tracking-[0.3em] text-charcoal/50">CONTACT</div>
          <ul className="mt-4 space-y-2 text-sm text-charcoal/80">
            <li>Info@nakshatranatural.com</li>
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
        <span className="font-serif tracking-[0.3em]">CRAFTED WITH CARE</span>
      </div>
    </footer>
  );
}

export function Swatch({ color, accent, className = "" }: { color: string; accent?: string; className?: string }) {
  const bg = accent
    ? `radial-gradient(circle at 30% 30%, ${accent}, ${color} 60%, ${color} 100%)`
    : color;
  return (
    <span
      aria-hidden
      className={`inline-block rounded-full ring-1 ring-charcoal/10 ${className}`}
      style={{ background: bg }}
    />
  );
}
