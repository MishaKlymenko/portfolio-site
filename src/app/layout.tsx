import type { Metadata, Viewport } from "next";
import { Playfair_Display, IBM_Plex_Sans } from "next/font/google";
import "./globals.css";
import { profile } from "@/data/profile";

const display = Playfair_Display({
  subsets: ["latin", "cyrillic"],
  variable: "--font-display",
  display: "swap",
  weight: ["400", "500", "600", "700"],
});

const sans = IBM_Plex_Sans({
  subsets: ["latin", "cyrillic"],
  variable: "--font-karla",
  display: "swap",
  weight: ["300", "400", "500", "600"],
});

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: `${profile.nameUk} — Full-Stack розробник та викладач`,
    template: `%s | ${profile.nameUk}`,
  },
  description:
    "Михайло Клименко — Full-Stack розробник та викладач. IT з 2020 року. ELEMENTICA, УжНУ. React, Next.js, Node.js, NestJS, WordPress, AI-інтеграції.",
  keywords: [
    "Михайло Клименко",
    "Mykhailo Klymenko",
    "Full-Stack Developer",
    "Next.js",
    "React",
    "NestJS",
    "WordPress",
    "Ужгород",
  ],
  authors: [{ name: profile.name, url: siteUrl }],
  creator: profile.name,
  openGraph: {
    type: "website",
    locale: "uk_UA",
    url: siteUrl,
    siteName: profile.nameUk,
    title: `${profile.nameUk} — Full-Stack розробник та викладач`,
    description:
      "Full-Stack розробник у ELEMENTICA та викладач кафедри ПЗС УжНУ. Досвід у IT з 2020 року. React, Next.js, Node.js, WordPress.",
    images: [{ url: "/profile.jpg", width: 1024, height: 681, alt: profile.nameUk }],
  },
  twitter: {
    card: "summary_large_image",
    title: `${profile.nameUk} — Full-Stack розробник`,
    description: "Next.js · NestJS · WordPress · AI-інтеграції",
    images: ["/profile.jpg"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  alternates: { canonical: siteUrl },
};

export const viewport: Viewport = {
  themeColor: "#4D28A9",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="uk"
      className={`${display.variable} ${sans.variable}`}
      suppressHydrationWarning
    >
      <body
        className="relative min-h-screen font-sans text-[#fcf7f0] antialiased"
        suppressHydrationWarning
      >
        {children}
      </body>
    </html>
  );
}
