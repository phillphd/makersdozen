import { ACCENT_CYCLE, ACCENT_HEX } from "@/lib/content";
import styles from "./Ticker.module.css";

interface TickerProps {
  items: string[];
}

export default function Ticker({ items }: TickerProps) {
  const doubled = [...items, ...items];
  return (
    <div className={styles.bar} aria-hidden="true">
      <div className={styles.track}>
        {doubled.map((label, i) => (
          <span key={i} className={styles.item}>
            <span className={styles.label}>{label}</span>
            <span
              className={styles.dot}
              style={{ background: ACCENT_HEX[ACCENT_CYCLE[i % 4]] }}
            />
          </span>
        ))}
      </div>
    </div>
  );
}
