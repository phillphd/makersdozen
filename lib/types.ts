export type Accent = "blue" | "purple" | "green" | "gold";

export type Discipline =
  | "Illustration"
  | "Design"
  | "Music"
  | "Video"
  | "Photography";

export interface MenuItem {
  label: string;
}

export interface SocialLink {
  label: string;
  url: string;
}

export interface GalleryItem {
  src?: string;
  caption: string;
  /** CSS aspect-ratio, e.g. "4/5" or "1/1" */
  ratio?: string;
}

export type Answer =
  | { q: number; type: "text"; body: string }
  | {
      q: number;
      type: "moment";
      accent?: Accent;
      /** "script" = giant Yellowtail quote, "headline" = mega Oswald type */
      style?: "script" | "headline";
      quote: string;
      kicker?: string;
      detail?: string;
    }
  | {
      q: number;
      type: "audio";
      variant?: "dark" | "light";
      src?: string;
      duration?: string;
      lead?: string;
      note?: string;
    }
  | {
      q: number;
      type: "menu";
      title?: string;
      subtitle?: string;
      items: MenuItem[];
      footnote?: string;
    }
  | {
      q: number;
      type: "lightning";
      /** "block" = Oswald caps, "script" = Yellowtail */
      style?: "block" | "script";
      body: string;
    }
  | {
      q: number;
      type: "social";
      links: SocialLink[];
      note?: string;
    };

export interface Interview {
  name: string;
  slug: string;
  volume: number;
  /** ISO date, e.g. 2026-07-15 */
  date: string;
  discipline: Discipline;
  accent: Accent;
  bio: string;
  location?: string;
  portrait?: string;
  gallery?: GalleryItem[];
  galleryTitle?: string;
  answers: Answer[];
}

/** Interview plus fields derived at build time. */
export interface InterviewMeta extends Interview {
  initials: string;
  hasAudio: boolean;
  /** deterministic card tilt, e.g. "-0.8deg" */
  tilt: string;
  /** e.g. "087" */
  volumeLabel: string;
  /** e.g. "JULY 15, 2026" */
  dateLong: string;
  /** e.g. "Jul 15" */
  dateShort: string;
}
