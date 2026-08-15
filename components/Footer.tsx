import { ASSETS } from "@/lib/assets";
import styles from "./Footer.module.css";

export default function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer>
      <div className={styles.rule} />
      <div className={styles.inner}>
        <div
          className={styles.rainbow}
          style={{ backgroundImage: `url(${ASSETS.rainbow})` }}
          aria-hidden="true"
        />
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={ASSETS.logoBadge}
          alt="The Maker's Dozen badge"
          className={styles.badge}
        />
        <p className={styles.copyright}>
          {`© ${year} The Maker's Dozen · Tasty bite-sized interviews, served fresh daily`}
        </p>
      </div>
    </footer>
  );
}
