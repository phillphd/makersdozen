import Link from "next/link";
import Header from "@/components/Header";
import Ticker from "@/components/Ticker";
import Reveal from "@/components/Reveal";
import FilterableGrid from "@/components/FilterableGrid";
import NewsletterForm from "@/components/NewsletterForm";
import { type CardData } from "@/components/MakerCard";
import { ACCENT_HEX, getAllInterviews } from "@/lib/content";
import { ASSETS } from "@/lib/assets";
import { bold } from "@/lib/richtext";
import styles from "./page.module.css";

export default function ArchivePage() {
  const interviews = getAllInterviews();
  const featured = interviews[0];
  const catalog = interviews.slice(1);
  const sinceYear = interviews[interviews.length - 1].date.slice(0, 4);
  const isFreshToday =
    featured.date === new Date().toISOString().slice(0, 10);

  const cards: CardData[] = catalog.map((i) => ({
    slug: i.slug,
    name: i.name,
    initials: i.initials,
    volumeLabel: i.volumeLabel,
    dateShort: i.dateShort,
    discipline: i.discipline,
    colorHex: ACCENT_HEX[i.accent],
    tilt: i.tilt,
    hasAudio: i.hasAudio,
  }));

  const disciplines = [...new Set(catalog.map((i) => i.discipline))];

  const ticker = [
    `${interviews.length} MAKERS AND COUNTING`,
    "13 QUESTIONS",
    "13 ANSWERS",
    "ALWAYS FRESH!",
    "SERVED DAILY",
    "TASTY BITE-SIZED INTERVIEWS",
  ];

  return (
    <>
      <Header
        ctaHref={`/interviews/${featured.slug}`}
        ctaLabel="Latest interview →"
      />

      <section className={styles.hero}>
        <div className={styles.heroScript}>the archive</div>
        <h1 className={styles.heroTitle}>
          Every maker.
          <br />
          Every dozen.
        </h1>
        <p className={styles.heroLede}>
          {`${interviews.length} interviews served fresh since ${sinceYear} — the same thirteen questions, a brand-new maker every time.`}
        </p>
        <div className={styles.heroArt}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={ASSETS.tags13}
            alt="13 questions, 13 answers"
            className={styles.heroTags}
          />
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={ASSETS.mascotPencil}
            alt="Dozey the donut mascot strolling with a pencil"
            className={styles.heroMascot}
          />
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={ASSETS.pencil} alt="" className={styles.heroPencil} />
        </div>
      </section>

      <Ticker items={ticker} />

      <section className={styles.featuredSection}>
        <Reveal>
          <Link href={`/interviews/${featured.slug}`} className={styles.featured}>
            <div className={styles.featuredPortraitWrap}>
              <div className={styles.featuredPortrait}>
                {featured.portrait ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    src={featured.portrait}
                    alt={`${featured.name} — portrait`}
                    className={styles.portraitImg}
                  />
                ) : (
                  <span
                    className={styles.portraitFallback}
                    style={{ background: ACCENT_HEX[featured.accent] }}
                  >
                    {featured.initials}
                  </span>
                )}
              </div>
              <span className={styles.freshBadge}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={ASSETS.badgeFresh} alt="Always fresh!" />
              </span>
            </div>
            <div className={styles.featuredBody}>
              <div className={styles.featuredMeta}>
                <span className={styles.volBadge}>
                  VOL. {featured.volumeLabel}
                </span>
                <span className={styles.freshDate}>
                  {`${isFreshToday ? "FRESH TODAY" : "LATEST DOZEN"} — ${featured.dateLong}`}
                </span>
              </div>
              <p className={styles.sayHello}>say hello to</p>
              <p className={styles.featuredName}>{featured.name}</p>
              <p className={styles.featuredBio}>{bold(featured.bio)}</p>
              <span className={styles.readCta}>Read the dozen →</span>
            </div>
          </Link>
        </Reveal>
      </section>

      <FilterableGrid cards={cards} disciplines={disciplines} />

      <section className={styles.newsletter}>
        <div className={styles.newsletterInner}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={ASSETS.mascotJump}
            alt="Dozey the donut mascot jumping for joy"
            className={styles.newsletterMascot}
          />
          <div className={styles.newsletterCopy}>
            <p className={styles.newsletterScript}>Served fresh to your inbox</p>
            <p className={styles.newsletterLede}>
              A new maker every morning. Sign up and never miss a tasty
              interview.
            </p>
            <NewsletterForm variant="dark" />
          </div>
        </div>
      </section>
    </>
  );
}
