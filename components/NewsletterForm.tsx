"use client";

import { useState } from "react";
import styles from "./NewsletterForm.module.css";

interface NewsletterFormProps {
  /** "dark" = on the ink band; "light" = on cream/pink surfaces */
  variant?: "dark" | "light";
}

/**
 * Newsletter signup — UI only for now. Submission is stubbed until a
 * provider (e.g. Buttondown) is wired up.
 */
export default function NewsletterForm({ variant = "dark" }: NewsletterFormProps) {
  const [done, setDone] = useState(false);

  if (done) {
    return (
      <p className={`${styles.thanks} ${variant === "dark" ? styles.thanksDark : ""}`}>
        Almost in the box! Signups open soon — check back for fresh makers in
        the meantime.
      </p>
    );
  }

  return (
    <form
      className={styles.form}
      onSubmit={(e) => {
        e.preventDefault();
        setDone(true);
      }}
    >
      <input
        type="email"
        required
        placeholder="you@example.com"
        aria-label="Email address"
        className={variant === "dark" ? styles.inputDark : styles.inputLight}
      />
      <button
        type="submit"
        className={variant === "dark" ? styles.buttonDark : styles.buttonLight}
      >
        Notify me
      </button>
    </form>
  );
}
