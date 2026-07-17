import Link from "next/link";
import styles from "./MakerCard.module.css";

/** Serializable card summary — safe to pass into client components. */
export interface CardData {
  slug: string;
  name: string;
  initials: string;
  volumeLabel: string;
  dateShort: string;
  discipline: string;
  colorHex: string;
  tilt: string;
  hasAudio: boolean;
}

export default function MakerCard({ card }: { card: CardData }) {
  return (
    <Link
      href={`/interviews/${card.slug}`}
      className={styles.card}
      style={
        {
          "--card-color": card.colorHex,
          "--card-tilt": card.tilt,
        } as React.CSSProperties
      }
    >
      <div className={styles.cover}>
        <span className={styles.initials}>{card.initials}</span>
        <span className={styles.vol}>VOL. {card.volumeLabel}</span>
        {card.hasAudio && <span className={styles.audio}>▶ AUDIO</span>}
        <span className={`${styles.sprinkle} ${styles.sprinkleA}`} />
        <span className={`${styles.sprinkle} ${styles.sprinkleB}`} />
        <span className={`${styles.sprinkle} ${styles.sprinkleC}`} />
      </div>
      <div className={styles.body}>
        <span className={styles.name}>{card.name}</span>
        <span className={styles.meta}>
          <span className={styles.metaText}>
            <strong style={{ color: card.colorHex }}>{card.discipline}</strong>{" "}
            · {card.dateShort}
          </span>
          <span className={styles.arrow}>→</span>
        </span>
      </div>
    </Link>
  );
}
