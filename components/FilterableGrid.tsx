"use client";

import { useState } from "react";
import MakerCard, { type CardData } from "./MakerCard";
import styles from "./FilterableGrid.module.css";

const PAGE_SIZE = 12;

interface FilterableGridProps {
  cards: CardData[];
  disciplines: string[];
}

export default function FilterableGrid({ cards, disciplines }: FilterableGridProps) {
  const [filter, setFilter] = useState("All");
  const [visible, setVisible] = useState(PAGE_SIZE);

  const chips = ["All", ...disciplines];
  const filtered =
    filter === "All" ? cards : cards.filter((c) => c.discipline === filter);
  const shown = filtered.slice(0, visible);

  return (
    <>
      <section className={styles.section}>
        <div className={styles.head}>
          <h2 className={styles.title}>The back catalog</h2>
          <div className={styles.chips}>
            {chips.map((label) => (
              <button
                key={label}
                type="button"
                className={`${styles.chip} ${filter === label ? styles.chipActive : ""}`}
                onClick={() => {
                  setFilter(label);
                  setVisible(PAGE_SIZE);
                }}
              >
                {label}
              </button>
            ))}
          </div>
        </div>
        <div className={styles.grid}>
          {shown.map((card) => (
            <MakerCard key={card.slug} card={card} />
          ))}
        </div>
      </section>
      <section className={styles.loadMore}>
        {shown.length < filtered.length && (
          <button
            type="button"
            className={styles.loadButton}
            onClick={() => setVisible((v) => v + PAGE_SIZE)}
          >
            Grab another dozen ↓
          </button>
        )}
        <p className={styles.count}>
          Showing {shown.length} of {filtered.length} makers
        </p>
      </section>
    </>
  );
}
