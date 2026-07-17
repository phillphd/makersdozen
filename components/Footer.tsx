import { ASSETS } from "@/lib/assets";
import styles from "./Footer.module.css";

export default function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer>
      <div className={styles.rule} />
      <div className={styles.inner}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={ASSETS.badgeBlack}
          alt="The Maker's Dozen badge"
          className={styles.badge}
        />
        <div className={styles.sprinkles} aria-hidden="true">
          <span style={{ background: "var(--blue)" }} />
          <span style={{ background: "var(--purple)" }} />
          <span style={{ background: "var(--green)" }} />
          <span style={{ background: "var(--gold)" }} />
        </div>
        <p className={styles.copyright}>
          © {year} The Maker&apos;s Dozen · Tasty bite-sized interviews, served
          fresh daily
        </p>
      </div>
    </footer>
  );
}
