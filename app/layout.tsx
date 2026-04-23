import type { Metadata } from "next";

import "./globals.css";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: "Jay Panchal | Full-Stack Web Developer",
  description:
    "Frontend-focused full-stack web developer building modern, responsive, and recruiter-friendly digital experiences.",
  keywords: [
    "Jay Panchal",
    "Full-Stack Web Developer",
    "Frontend Developer",
    "Next.js Portfolio",
    "React Developer",
    "Software Engineer"
  ],
  openGraph: {
    title: "Jay Panchal | Full-Stack Web Developer",
    description:
      "Explore Jay Panchal's portfolio featuring polished front-end work, full-stack projects, and recruiter-friendly case studies.",
    url: siteUrl,
    siteName: "Jay Panchal Portfolio",
    images: [
      {
        url: "/opengraph-image",
        width: 1200,
        height: 630,
        alt: "Jay Panchal portfolio preview"
      }
    ],
    locale: "en_CA",
    type: "website"
  },
  twitter: {
    card: "summary_large_image",
    title: "Jay Panchal | Full-Stack Web Developer",
    description:
      "Frontend-focused full-stack web developer building modern, responsive, and recruiter-friendly digital experiences.",
    images: ["/opengraph-image"]
  }
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="font-sans">{children}</body>
    </html>
  );
}
