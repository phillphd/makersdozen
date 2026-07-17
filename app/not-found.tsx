import Link from "next/link";
import Header from "@/components/Header";
import { ASSETS } from "@/lib/assets";
import styles from "./not-found.module.css";

export default function NotFound() {
  return (
    <>
      <Header ctaHref="/" ctaLabel="All Makers →" />
      <section className={styles.wrap}>
        <div className={styles.script}>uh oh…</div>
        <h1 className={styles.title}>
          This page
          <br />
          isn&apos;t in the box
        </h1>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={ASSETS.mascotBox}
          alt="Donut mascot holding an empty box"
          className={styles.mascot}
        />
        <p className={styles.copy}>
          Whatever you were craving, it&apos;s not on today&apos;s menu
          (error&nbsp;404). The good stuff is back at the archive.
        </p>
        <Link href="/" className={styles.cta}>
          Back to the makers →
        </Link>
      </section>
    </>
  );
}
