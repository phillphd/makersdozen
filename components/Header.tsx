import Link from "next/link";
import { ASSETS } from "@/lib/assets";
import styles from "./Header.module.css";

interface HeaderProps {
  ctaHref: string;
  ctaLabel: string;
}

export default function Header({ ctaHref, ctaLabel }: HeaderProps) {
  return (
    <>
      <div
        className={styles.awning}
        style={{ backgroundImage: `url(${ASSETS.awning})` }}
        aria-hidden="true"
      />
      <header className={styles.header}>
        <Link href="/" className={styles.logoLink}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={ASSETS.logoWordmarkShort}
            alt="The Maker's Dozen — tasty bite-sized interviews"
            className={styles.logo}
          />
        </Link>
        <Link href={ctaHref} className={styles.cta}>
          {ctaLabel}
        </Link>
      </header>
    </>
  );
}
