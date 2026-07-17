"use client";

import { useEffect, useRef, type CSSProperties, type ReactNode } from "react";

interface RevealProps {
  children: ReactNode;
  /** "pop" scales in with a slight twist; default slides up */
  pop?: boolean;
  className?: string;
  style?: CSSProperties;
}

/**
 * Scroll-reveal wrapper. Content renders visible on the server (no-JS and
 * reduced-motion users never see it hidden); the effect only hides it
 * immediately before the IntersectionObserver reveals it.
 */
export default function Reveal({ children, pop = false, className, style }: RevealProps) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (!("IntersectionObserver" in window)) return;

    el.style.opacity = "0";
    el.style.transform = pop ? "scale(.93) rotate(-1.5deg)" : "translateY(28px)";
    el.style.transition =
      "opacity .7s ease, transform .8s cubic-bezier(.16,.8,.3,1)";

    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            const target = entry.target as HTMLElement;
            target.style.opacity = "1";
            target.style.transform = "none";
            io.unobserve(target);
          }
        }
      },
      { threshold: 0.15 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, [pop]);

  return (
    <div ref={ref} className={className} style={style}>
      {children}
    </div>
  );
}
