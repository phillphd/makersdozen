"use client";

import { useState } from "react";
import { BUTTONDOWN_SUBSCRIBE_URL } from "@/lib/site";
import styles from "./NewsletterForm.module.css";

interface NewsletterFormProps {
  /** "dark" = on the ink band; "light" = on cream/pink surfaces */
  variant?: "dark" | "light";
}

type Status = "idle" | "sending" | "done";

/**
 * Newsletter signup, backed by Buttondown.
 *
 * Progressive enhancement: the markup is a real form POSTing straight to
 * the Buttondown embed endpoint (works without JS — navigates to their
 * confirmation page). With JS, we submit through our same-origin
 * /api/subscribe proxy so we can show a truthful inline success or
 * failure state.
 */
export default function NewsletterForm({ variant = "dark" }: NewsletterFormProps) {
  const [status, setStatus] = useState<Status>("idle");

  if (status === "done") {
    return (
      <p className={`${styles.thanks} ${variant === "dark" ? styles.thanksDark : ""}`}>
        You&apos;re on the list! A fresh maker lands in your inbox every
        morning.
      </p>
    );
  }

  return (
    <form
      className={styles.form}
      action={BUTTONDOWN_SUBSCRIBE_URL}
      method="post"
      onSubmit={(e) => {
        const form = e.currentTarget;
        const email = new FormData(form).get("email");
        if (typeof email !== "string" || !email) return;
        e.preventDefault();
        setStatus("sending");
        fetch("/api/subscribe", {
          method: "POST",
          body: new URLSearchParams({ email }),
        })
          .then((res) => {
            if (res.ok) {
              setStatus("done");
            } else {
              // Buttondown wants more than a bare POST for this address
              // (spam challenge, duplicate, etc.) — hand the user to its
              // own page via a classic form POST so that flow can finish.
              form.submit();
            }
          })
          .catch(() => {
            // Proxy unreachable — same classic form POST fallback.
            form.submit();
          });
      }}
    >
      <input
        type="email"
        name="email"
        required
        placeholder="you@example.com"
        aria-label="Email address"
        className={variant === "dark" ? styles.inputDark : styles.inputLight}
      />
      <button
        type="submit"
        disabled={status === "sending"}
        className={variant === "dark" ? styles.buttonDark : styles.buttonLight}
      >
        {status === "sending" ? "Adding…" : "Notify me"}
      </button>
    </form>
  );
}
