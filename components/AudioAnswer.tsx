"use client";

import { useEffect, useRef, useState } from "react";
import styles from "./AudioAnswer.module.css";

interface AudioAnswerProps {
  variant: "dark" | "light";
  src?: string;
  /** e.g. "2:38" — used as the total label and for the simulated fallback */
  duration?: string;
}

function parseDuration(d?: string): number {
  if (!d) return 90;
  const [m, s] = d.split(":").map(Number);
  return (m || 0) * 60 + (s || 0);
}

function fmt(seconds: number): string {
  const m = Math.floor(seconds / 60);
  const s = String(Math.floor(seconds % 60)).padStart(2, "0");
  return `${m}:${s}`;
}

/** Deterministic wave-bar geometry (stable between server and client). */
function bars(count: number, seed: number) {
  return Array.from({ length: count }, (_, i) => ({
    h: Math.round(10 + Math.abs(Math.sin(i * 1.7 + seed)) * 42),
    d: ((i * 37) % 9) * 0.08,
  }));
}

export default function AudioAnswer({ variant, src, duration }: AudioAnswerProps) {
  const total = parseDuration(duration);
  const [playing, setPlaying] = useState(false);
  const [time, setTime] = useState(0);
  const audioRef = useRef<HTMLAudioElement>(null);
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);

  useEffect(() => {
    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, []);

  const toggle = () => {
    const audio = audioRef.current;
    if (audio) {
      if (playing) {
        audio.pause();
      } else {
        void audio.play();
      }
      setPlaying(!playing);
      return;
    }
    // No audio file yet — simulate playback so the design still demos.
    if (playing) {
      if (timerRef.current) clearInterval(timerRef.current);
      timerRef.current = null;
      setPlaying(false);
    } else {
      timerRef.current = setInterval(() => {
        setTime((t) => (t + 0.5) % total);
      }, 500);
      setPlaying(true);
    }
  };

  const waveBars = bars(variant === "dark" ? 34 : 30, variant === "dark" ? 5 : 11);

  return (
    <div className={variant === "dark" ? styles.playerDark : styles.playerLight}>
      {src && (
        <audio
          ref={audioRef}
          src={src}
          preload="metadata"
          onTimeUpdate={(e) => setTime(e.currentTarget.currentTime)}
          onEnded={() => {
            setPlaying(false);
            setTime(0);
          }}
        />
      )}
      <button
        type="button"
        onClick={toggle}
        aria-label={playing ? "Pause audio answer" : "Play audio answer"}
        className={variant === "dark" ? styles.buttonDark : styles.buttonLight}
      >
        {playing ? "❚❚" : "▶"}
      </button>
      <div className={styles.wave}>
        {waveBars.map((b, i) => (
          <span
            key={i}
            className={variant === "dark" ? styles.barDark : styles.barLight}
            style={{
              height: `${b.h}px`,
              animationDelay: `${b.d}s`,
              animationPlayState: playing ? "running" : "paused",
            }}
          />
        ))}
      </div>
      <span className={styles.time}>
        {fmt(time)} / {duration ?? fmt(total)}
      </span>
    </div>
  );
}
