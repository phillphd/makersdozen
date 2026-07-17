"use client";

import { useEffect, useState } from "react";
import styles from "./ProgressPill.module.css";

const CYCLE = ["#01a6c4", "#b380b9", "#19be55", "#e7b031"];

/**
 * Fixed "Q 07/13" pill driven by scroll position across [data-qnum] sections.
 */
export default function ProgressPill({ total = 13 }: { total?: number }) {
  const [q, setQ] = useState(0);

  useEffect(() => {
    const els = Array.from(
      document.querySelectorAll<HTMLElement>("[data-qnum]")
    );
    let raf = 0;
    const onScroll = () => {
      if (raf) return;
      raf = requestAnimationFrame(() => {
        raf = 0;
        const line = window.innerHeight * 0.7;
        let current = 0;
        for (const el of els) {
          if (el.getBoundingClientRect().top < line) {
            current = Math.max(current, Number(el.dataset.qnum));
          }
        }
        setQ(current);
      });
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => {
      window.removeEventListener("scroll", onScroll);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <div className={styles.pill}>
      <span className={styles.label}>
        Q {String(q).padStart(2, "0")} / {total}
      </span>
      <span className={styles.dots}>
        {Array.from({ length: total }, (_, i) => (
          <span
            key={i}
            className={styles.dot}
            style={{ background: i < q ? CYCLE[i % 4] : "transparent" }}
          />
        ))}
      </span>
    </div>
  );
}
