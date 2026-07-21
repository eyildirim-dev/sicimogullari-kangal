import { useEffect, useMemo, useRef, useState } from "react";
import { ZITATE } from "@/lib/zitate";

const INTERVAL_MS = 8000;
const FADE_MS = 600;

function prefersReducedMotion() {
  if (typeof window === "undefined" || !window.matchMedia) return false;
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

export function ZitatRotator() {
  const order = useMemo(() => {
    const indices = ZITATE.map((_, i) => i);
    for (let i = indices.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [indices[i], indices[j]] = [indices[j], indices[i]];
    }
    return indices;
  }, []);

  const [pos, setPos] = useState(0);
  const [visible, setVisible] = useState(true);
  const swapTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    if (prefersReducedMotion()) return;

    const interval = setInterval(() => {
      setVisible(false);
      swapTimeoutRef.current = setTimeout(() => {
        setPos((p) => (p + 1) % order.length);
        setVisible(true);
      }, FADE_MS);
    }, INTERVAL_MS);

    return () => {
      clearInterval(interval);
      if (swapTimeoutRef.current) {
        clearTimeout(swapTimeoutRef.current);
        swapTimeoutRef.current = null;
      }
    };
  }, [order.length]);

  const zitat = ZITATE[order[pos]];

  return (
    <div
      className="zitat-container relative max-w-[600px] mx-auto px-6 py-5 border border-gold/60 bg-transparent text-center overflow-hidden"
      data-testid="zitat-rotator"
    >
      <span
        aria-hidden="true"
        className="absolute top-1 left-3 font-display text-[60px] leading-none text-gold pointer-events-none select-none"
        style={{ opacity: 0.08 }}
      >
        ❝
      </span>
      <div
        className="relative transition-opacity ease-in-out"
        style={{ transitionDuration: `${FADE_MS}ms`, opacity: visible ? 1 : 0 }}
      >
        <p
          className="italic text-gold text-[14px] leading-relaxed mb-2"
          data-testid="zitat-text"
        >
          „{zitat.text}"
        </p>
        <p
          className={`text-[11px] tracking-wider ${zitat.istErguen ? "text-gold font-semibold" : "text-white/85"}`}
          data-testid="zitat-autor"
        >
          — {zitat.autor}
        </p>
      </div>
    </div>
  );
}
