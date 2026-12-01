import type { Metadata } from "next";
import "./globals.css";
import { assetPath } from "@/data/storyData";

export const metadata: Metadata = {
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_SITE_URL || "https://tausifss.github.io/ottostory"
  ),
  title: "OTTO LBS — Automate. Innovate. Elevate.",
  description:
    "OTTO LBS interactive portfolio & storytelling studio. Websites, WhatsApp Automation, AI Automation, Business Software & Growth Solutions.",
  openGraph: {
    title: "OTTO LBS — Automate. Innovate. Elevate.",
    description:
      "Building Smart Solutions for Modern Businesses. Explore our interactive scrolling worlds: About, Expertise, Our Works, and Connect.",
    type: "website",
    images: [
      {
        url: assetPath("/assets/card.jpeg"),
        width: 1200,
        height: 630,
        alt: "OTTO LBS Studio — Automate. Innovate. Elevate.",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "OTTO LBS — Automate. Innovate. Elevate.",
    description:
      "Building Smart Solutions for Modern Businesses — Websites, WhatsApp & AI Automation.",
    images: [assetPath("/assets/card.jpeg")],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="icon" href={assetPath("/icon.svg")} type="image/svg+xml" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=JetBrains+Mono:wght@400;500;600&family=Space+Grotesk:wght@500;600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body
        suppressHydrationWarning
        className="bg-white text-[#0A0A0A] antialiased selection:bg-black selection:text-white"
      >
        {children}
      </body>
    </html>
  );
}
