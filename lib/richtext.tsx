import type { ReactNode } from "react";

/** Render `**bold**` spans in content strings as <strong>. */
export function bold(text: string): ReactNode[] {
  return text
    .split(/\*\*(.+?)\*\*/g)
    .map((part, i) => (i % 2 === 1 ? <strong key={i}>{part}</strong> : part));
}
