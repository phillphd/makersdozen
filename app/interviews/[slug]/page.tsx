import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Header from "@/components/Header";
import Ticker from "@/components/Ticker";
import InterviewBody from "@/components/InterviewBody";
import ProgressPill from "@/components/ProgressPill";
import { ACCENT_HEX, getAllInterviews, getInterview } from "@/lib/content";
import { ASSETS } from "@/lib/assets";
import { bold } from "@/lib/richtext";
import styles from "./page.module.css";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return getAllInterviews().map((i) => ({ slug: i.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const interview = getInterview(slug);
  if (!interview) return {};
  const title = `${interview.name} — Vol. ${interview.volumeLabel}`;
  const description = interview.bio.replace(/\*\*/g, "");
  return {
    title,
    description,
    openGraph: {
      title,
      description,
      type: "article",
      publishedTime: `${interview.date}T08:00:00Z`,
    },
  };
}

export default async function InterviewPage({ params }: PageProps) {
  const { slug } = await params;
  const interview = getInterview(slug);
  if (!interview) notFound();

  const ticker = [
    "13 QUESTIONS",
    "13 ANSWERS",
    "TASTY BITE-SIZED INTERVIEWS",
    "ALWAYS FRESH!",
    "SERVED DAILY",
    "MEET THE MAKERS",
  ];

  return (
    <>
      <Header ctaHref="/" ctaLabel="All Makers →" />

      <section className={styles.hero}>
        <div>
          <div className={styles.heroMeta}>
            <span className={styles.volBadge}>
              VOL. {interview.volumeLabel}
            </span>
            <span className={styles.heroDate}>{interview.dateLong}</span>
          </div>
          <div className={styles.heroScript}>featuring</div>
          <h1 className={styles.heroName}>
            {interview.name.split(" ").map((word, i) => (
              <span key={i}>
                {i > 0 && <br />}
                {word}
              </span>
            ))}
          </h1>
          <p className={styles.heroBio}>{bold(interview.bio)}</p>
          <div className={styles.heroArt}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={ASSETS.tags13}
              alt="13 questions, 13 answers"
              className={styles.heroTags}
            />
            <span className={styles.heroBadgeWrap}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={ASSETS.badgeFresh}
                alt="Always fresh!"
                className={styles.heroBadge}
              />
            </span>
          </div>
        </div>
        <div className={styles.portraitWrap}>
          <div className={styles.portraitFrame}>
            {interview.portrait ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                src={interview.portrait}
                alt={`${interview.name} — portrait`}
                className={styles.portraitImg}
              />
            ) : (
              <span
                className={styles.portraitFallback}
                style={{ background: ACCENT_HEX[interview.accent] }}
              >
                {interview.initials}
              </span>
            )}
          </div>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={ASSETS.pennant} alt="" className={styles.pennant} />
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={ASSETS.mascotGesture}
            alt="Dozey, The Maker's Dozen donut mascot"
            className={styles.heroMascot}
          />
        </div>
      </section>

      <Ticker items={ticker} />

      <InterviewBody interview={interview} />

      <ProgressPill />
    </>
  );
}
