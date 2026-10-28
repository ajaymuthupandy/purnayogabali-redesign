import type { Metadata, Viewport } from "next";
import { Tenor_Sans } from "next/font/google";
import "./globals.css";

const tenor = Tenor_Sans({
  weight: "400",
  subsets: ["latin", "latin-ext"],
  variable: "--font-tenor",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Purna Yoga Bali | Ashtanga Yoga Retreats & Teacher Trainings",
  description:
    "Ashtanga yoga retreats, 200h teacher trainings and online courses in Bali with Rohil and Ewelina. Purna in Sanskrit means complete.",
  icons: { icon: "/images/brand/logo-320.png" },
  openGraph: {
    title: "Purna Yoga Bali",
    description: "Ashtanga yoga retreats, teacher trainings and online courses in Bali.",
    images: ["/images/hero/hero.avif"],
  },
};

export const viewport: Viewport = {
  themeColor: "#fffdfa",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={tenor.variable}>
      <body>{children}</body>
    </html>
  );
}
