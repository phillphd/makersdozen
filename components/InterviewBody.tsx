import type { ReactNode } from "react";
import { questionText } from "@/content/questions";
import { ACCENT_HEX } from "@/lib/content";
import { ASSETS } from "@/lib/assets";
import { bold } from "@/lib/richtext";
import type { Accent, Answer, InterviewMeta } from "@/lib/types";
import AudioAnswer from "./AudioAnswer";
import NewsletterForm from "./NewsletterForm";
import Reveal from "./Reveal";
import styles from "./Interview.module.css";

const BITE_ACCENTS: Accent[] = ["blue", "gold", "green", "purple"];
const BITE_TILTS = [-6, 5, -4, 6];
const GALLERY_TILTS = [
  { rotate: "-2.5deg", offset: 0 },
  { rotate: "1.8deg", offset: 26 },
  { rotate: "-1.4deg", offset: 0 },
  { rotate: "2.6deg", offset: 18 },
];

function QuestionBadge({ q, bite }: { q: number; bite: number }) {
  const accent = BITE_ACCENTS[bite % 4];
  const tilt = BITE_TILTS[bite % 4];
  return (
    <div
      className={styles.badge}
      style={{ background: ACCENT_HEX[accent], transform: `rotate(${tilt}deg)` }}
    >
      <span className={styles.badgeNum}>{String(q).padStart(2, "0")}</span>
      <span className={styles.badgeWord}>QUESTION</span>
    </div>
  );
}

function SprinkleDivider() {
  return (
    <div className={styles.divider} aria-hidden="true">
      <span style={{ background: "var(--blue)", transform: "rotate(-24deg)" }} />
      <span style={{ background: "var(--purple)", transform: "rotate(14deg)" }} />
      <span style={{ background: "var(--green)", transform: "rotate(-10deg)" }} />
      <span style={{ background: "var(--gold)", transform: "rotate(22deg)" }} />
    </div>
  );
}

function Gallery({ interview }: { interview: InterviewMeta }) {
  if (!interview.gallery?.length) return null;
  const firstName = interview.name.split(" ")[0];
  return (
    <section className={styles.gallery}>
      <div className={styles.galleryInner}>
        <div className={styles.galleryHead}>
          <div>
            <p className={styles.galleryScript}>
              {interview.galleryTitle ?? "Fresh out of the box"}
            </p>
            <p className={styles.gallerySub}>
              A taste of {firstName}&apos;s work
            </p>
          </div>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={ASSETS.pinkbox}
            alt="Open pink donut box"
            className={styles.galleryBox}
          />
        </div>
        <div className={styles.galleryGrid}>
          {interview.gallery.map((item, i) => {
            const t = GALLERY_TILTS[i % 4];
            return (
              <Reveal key={i}>
                <figure
                  className={styles.galleryFigure}
                  style={{
                    transform: `rotate(${t.rotate}) translateY(${t.offset}px)`,
                  }}
                >
                  <div
                    className={styles.galleryFrame}
                    style={{ aspectRatio: item.ratio ?? (i % 2 ? "1/1" : "4/5") }}
                  >
                    {item.src ? (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img src={item.src} alt="" className={styles.galleryImg} />
                    ) : (
                      <div
                        className={styles.galleryPlaceholder}
                        style={{
                          background:
                            ACCENT_HEX[
                              (["blue", "purple", "green", "gold"] as Accent[])[
                                i % 4
                              ]
                            ],
                        }}
                      />
                    )}
                  </div>
                  <figcaption className={styles.galleryCaption}>
                    {bold(item.caption)}
                  </figcaption>
                </figure>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}

function TextBite({ answer, bite }: { answer: Extract<Answer, { type: "text" }>; bite: number }) {
  return (
    <section className={styles.bite} data-qnum={answer.q}>
      <QuestionBadge q={answer.q} bite={bite} />
      <Reveal>
        <h2 className={styles.biteQuestion}>{questionText(answer.q)}</h2>
        <p className={styles.biteBody}>{bold(answer.body)}</p>
      </Reveal>
    </section>
  );
}

function Moment({ answer }: { answer: Extract<Answer, { type: "moment" }> }) {
  const accent = answer.accent ?? "purple";
  const parts = answer.style === "headline" ? answer.quote.split(" & ") : null;
  return (
    <section
      className={styles.moment}
      data-qnum={answer.q}
      style={{ background: ACCENT_HEX[accent] }}
    >
      <Reveal pop>
        <span className={styles.momentPill}>
          QUESTION {String(answer.q).padStart(2, "0")}
        </span>
        <h2 className={styles.momentQuestion}>{questionText(answer.q)}</h2>
        {parts && parts.length > 1 ? (
          <>
            <p className={styles.momentHeadline}>{parts[0]}</p>
            <p className={styles.momentAmp}>&amp;</p>
            <p className={styles.momentHeadline}>{parts.slice(1).join(" & ")}</p>
          </>
        ) : answer.style === "headline" ? (
          <p className={styles.momentHeadline}>{answer.quote}</p>
        ) : (
          <p className={styles.momentQuote}>“{answer.quote}”</p>
        )}
        {answer.kicker && <p className={styles.momentKicker}>{answer.kicker}</p>}
        {answer.detail && <p className={styles.momentDetail}>{bold(answer.detail)}</p>}
      </Reveal>
    </section>
  );
}

function AudioDark({ answer }: { answer: Extract<Answer, { type: "audio" }> }) {
  return (
    <section className={styles.audioDark} data-qnum={answer.q}>
      <Reveal>
        <div className={styles.audioDarkMeta}>
          <span className={styles.audioDarkPill}>
            QUESTION {String(answer.q).padStart(2, "0")}
          </span>
          <span className={styles.audioDarkTag}>AUDIO ANSWER</span>
        </div>
        <h2 className={styles.audioDarkQuestion}>{questionText(answer.q)}</h2>
        <p className={styles.audioDarkLead}>
          {answer.lead ?? "press play, it's worth it"}
        </p>
        <AudioAnswer variant="dark" src={answer.src} duration={answer.duration} />
        {answer.note && <p className={styles.audioDarkNote}>{answer.note}</p>}
      </Reveal>
    </section>
  );
}

function AudioLight({
  answer,
  bite,
}: {
  answer: Extract<Answer, { type: "audio" }>;
  bite: number;
}) {
  return (
    <section className={styles.bite} data-qnum={answer.q}>
      <QuestionBadge q={answer.q} bite={bite} />
      <Reveal>
        <h2 className={styles.biteQuestion}>{questionText(answer.q)}</h2>
        <p className={styles.audioLightLead}>
          {answer.lead ?? "answered out loud"}
        </p>
        <AudioAnswer variant="light" src={answer.src} duration={answer.duration} />
        {answer.note && <p className={styles.audioLightNote}>{answer.note}</p>}
      </Reveal>
    </section>
  );
}

function MenuTicket({ answer }: { answer: Extract<Answer, { type: "menu" }> }) {
  return (
    <section className={styles.menu} data-qnum={answer.q}>
      <div className={styles.menuInner}>
        <span className={styles.menuPill}>
          QUESTION {String(answer.q).padStart(2, "0")}
        </span>
        <h2 className={styles.menuQuestion}>{questionText(answer.q)}</h2>
        <Reveal pop>
          <div className={styles.ticket}>
            <p className={styles.ticketScript}>{answer.title ?? "Order up!"}</p>
            <p className={styles.ticketSub}>
              {answer.subtitle ?? "THE FINAL MEAL — TABLE 13"}
            </p>
            <div className={styles.ticketItems}>
              {answer.items.map((item, i) => (
                <div key={i} className={styles.ticketItem}>
                  <span>{bold(item.label)}</span>
                  <span className={styles.ticketLeader} />
                  <span className={styles.ticketPrice}>∞</span>
                </div>
              ))}
            </div>
            <p className={styles.ticketFoot}>
              {answer.footnote ?? "NO SUBSTITUTIONS ∙ KEEP THE CARD ON GREEN"}
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

function LightningRound({
  answers,
}: {
  answers: Extract<Answer, { type: "lightning" }>[];
}) {
  return (
    <section className={styles.lightning}>
      <div className={styles.lightningInner}>
        <div className={styles.lightningHead}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={ASSETS.pennant}
            alt=""
            className={styles.pennantLeft}
          />
          <h2 className={styles.lightningTitle}>The Lightning Round</h2>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={ASSETS.pennant}
            alt=""
            className={styles.pennantRight}
          />
        </div>
        {answers.map((a, i) => {
          const script = a.style ? a.style === "script" : i % 2 === 1;
          return (
            <Reveal key={a.q}>
              <div className={styles.lightningItem} data-qnum={a.q}>
                <p className={styles.lightningKicker}>
                  Q{a.q} — {questionText(a.q)}
                </p>
                <p className={script ? styles.lightningScript : styles.lightningBlock}>
                  {a.body}
                </p>
              </div>
            </Reveal>
          );
        })}
      </div>
    </section>
  );
}

function Social({ answer }: { answer: Extract<Answer, { type: "social" }> }) {
  return (
    <section className={styles.social} data-qnum={answer.q}>
      <div className={styles.socialInner}>
        <div>
          <p className={styles.socialScript}>go say hi</p>
          <h2 className={styles.socialQuestion}>
            Q{answer.q} — {questionText(answer.q)}
          </h2>
          <div className={styles.socialLinks}>
            {answer.links.map((link, i) => (
              <a
                key={i}
                href={link.url}
                target="_blank"
                rel="noopener noreferrer"
                className={i % 2 ? styles.socialLinkAlt : styles.socialLink}
              >
                <span>{link.label}</span>
                <span className={styles.socialArrow}>↗</span>
              </a>
            ))}
            {answer.note && <div className={styles.socialNote}>{answer.note}</div>}
          </div>
        </div>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={ASSETS.mascotPennant}
          alt="Dozey the donut mascot marching with a MAKER pennant"
          className={styles.socialMascot}
        />
      </div>
    </section>
  );
}

function Outro() {
  return (
    <section className={styles.outro}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={ASSETS.mascotBox}
        alt="Donut mascot holding an empty box"
        className={styles.outroMascot}
      />
      <h2 className={styles.outroTitle}>
        You&apos;ve reached the bottom of today&apos;s box
      </h2>
      <p className={styles.outroLede}>Check back tomorrow for more tasty treats.</p>
      <div className={styles.outroCard}>
        <p className={styles.outroScript}>Served fresh to your inbox</p>
        <p className={styles.outroCopy}>
          Sign up and never miss a tasty interview.
        </p>
        <NewsletterForm variant="light" />
      </div>
    </section>
  );
}

export default function InterviewBody({ interview }: { interview: InterviewMeta }) {
  const sorted = [...interview.answers].sort((a, b) => a.q - b.q);
  const blocks: ReactNode[] = [];
  let bite = 0;

  for (let i = 0; i < sorted.length; i++) {
    const answer = sorted[i];

    switch (answer.type) {
      case "text":
        blocks.push(<TextBite key={answer.q} answer={answer} bite={bite++} />);
        break;
      case "moment":
        blocks.push(<Moment key={answer.q} answer={answer} />);
        break;
      case "audio":
        if ((answer.variant ?? "dark") === "dark") {
          blocks.push(<AudioDark key={answer.q} answer={answer} />);
        } else {
          blocks.push(<AudioLight key={answer.q} answer={answer} bite={bite++} />);
        }
        break;
      case "menu":
        blocks.push(<MenuTicket key={answer.q} answer={answer} />);
        break;
      case "lightning": {
        const group: Extract<Answer, { type: "lightning" }>[] = [answer];
        while (i + 1 < sorted.length && sorted[i + 1].type === "lightning") {
          group.push(sorted[++i] as Extract<Answer, { type: "lightning" }>);
        }
        blocks.push(<LightningRound key={answer.q} answers={group} />);
        break;
      }
      case "social":
        blocks.push(<Social key={answer.q} answer={answer} />);
        break;
    }

    if (answer.q === 2) {
      blocks.push(<SprinkleDivider key="divider" />);
    }
    if (answer.q === 4 && interview.gallery?.length) {
      blocks.push(<Gallery key="gallery" interview={interview} />);
    }
  }

  return (
    <>
      {blocks}
      <Outro />
    </>
  );
}
