import type { Metadata } from "next";
import { Yellowtail, Oswald, Karla } from "next/font/google";
import Footer from "@/components/Footer";
import "./globals.css";

const yellowtail = Yellowtail({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-yellowtail",
});

const oswald = Oswald({
  weight: ["400", "500", "600", "700"],
  subsets: ["latin"],
  variable: "--font-oswald",
});

const karla = Karla({
  weight: ["400", "600", "800"],
  style: ["normal", "italic"],
  subsets: ["latin"],
  variable: "--font-karla",
});

export const metadata: Metadata = {
  title: {
    default: "The Maker's Dozen — Tasty bite-sized interviews",
    template: "%s · The Maker's Dozen",
  },
  description:
    "Tasty bite-sized interviews with creatives, served fresh daily. The same thirteen questions, a brand-new maker every day.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${yellowtail.variable} ${oswald.variable} ${karla.variable}`}
    >
      <body>
        {children}
        <Footer />
      </body>
    </html>
  );
}
