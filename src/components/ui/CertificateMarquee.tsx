// src/components/CertificateMarquee.tsx
//
// Horizontal, auto-looping certificate strip. Duplicates the certificate list
// once so the track can scroll from 0 to -halfWidth and wrap seamlessly.
// Driven by useAnimationFrame + a motion value (not a keyframe `animate`)
// so hovering genuinely pauses it in place rather than jumping or restarting.
// Edges fade via a CSS mask; cards sit desaturated and lift into full color
// on hover.
//
// Usage: <CertificateMarquee /> — drop anywhere, e.g. inside your Quality
// Assurance section on the food-colors page.

import { useRef, useState } from "react";
import { motion, useMotionValue, useAnimationFrame } from "framer-motion";

import apeda from "../../assets/images/Certificates/apdanew.png";
import each from "../../assets/images/Certificates/EACH.png";
import eqalits from "../../assets/images/Certificates/Eqalits.png";
import fda from "../../assets/images/Certificates/FDA.png";
import fssai from "../../assets/images/Certificates/fssai.png";
import gmp from "../../assets/images/Certificates/GMP.webp";
import iso9000 from "../../assets/images/Certificates/isonew.png";
import kosher from "../../assets/images/Certificates/koshernew.png";
import pac from "../../assets/images/Certificates/PAC.png";
import spicesBoard from "../../assets/images/Certificates/spicies board.png";

type Certificate = {
  name: string;
  image: string;
};

const CERTIFICATES: Certificate[] = [
  { name: "APEDA", image: apeda },
  { name: "EACH", image: each },
  { name: "Eqalits", image: eqalits },
  { name: "FDA", image: fda },
  { name: "FSSAI", image: fssai },
  { name: "GMP", image: gmp },
  { name: "ISO 9000", image: iso9000 },
  { name: "Kosher", image: kosher },
  { name: "PAC", image: pac },
  { name: "Spices Board", image: spicesBoard },
];

// Duplicated once so the track can scroll a full "half width" and wrap —
// the eye never sees the reset because the duplicate lines up exactly.
const TRACK = [...CERTIFICATES, ...CERTIFICATES];

const CARD_WIDTH = 150;
const CARD_GAP = 18;
const PIXELS_PER_SECOND = 34; // scroll speed — tune to taste

export function CertificateMarquee() {
  const [paused, setPaused] = useState(false);
  const x = useMotionValue(0);
  const halfWidth = useRef(CERTIFICATES.length * (CARD_WIDTH + CARD_GAP));

  useAnimationFrame((_, delta) => {
    if (paused) return;
    const next = x.get() - (PIXELS_PER_SECOND * delta) / 1000;
    // Wrap seamlessly once we've scrolled past one full set.
    x.set(next <= -halfWidth.current ? next + halfWidth.current : next);
  });

  return (
    <div
      className="relative overflow-hidden"
      style={{
        maskImage: "linear-gradient(90deg, transparent 0%, black 8%, black 92%, transparent 100%)",
        WebkitMaskImage:
          "linear-gradient(90deg, transparent 0%, black 8%, black 92%, transparent 100%)",
      }}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      <motion.div className="flex w-max" style={{ x }}>
        {TRACK.map((cert, i) => (
          <div
            key={`${cert.name}-${i}`}
            className="flex h-[150px] w-[150px] shrink-0 flex-col items-center justify-center gap-3 rounded-2xl border  bg-white/80 p-6 backdrop-blur-sm transition-all duration-500 grayscale hover:grayscale-0 hover:border-forest/40 hover:shadow-[0_20px_50px_-30px_rgba(16,18,20,0.35)]"
            style={{ marginRight: CARD_GAP }}
          >
            <img
              src={cert.image}
              alt={`${cert.name} certification`}
              loading="lazy"
              className="h-16 w-full object-contain"
            />
            <span className="font-serif text-[10px] tracking-[0.2em] text-charcoal/60">
              {cert.name.toUpperCase()}
            </span>
          </div>
        ))}
      </motion.div>
    </div>
  );
}