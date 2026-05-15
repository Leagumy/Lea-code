import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Longitude 7 — Instruments for the Considered Hour",
  description:
    "Longitude 7. Contemporary minimalist horology. Limited-production timepieces for the discerning collector.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,400;1,400&family=Inter:wght@300;400;500;700;900&display=swap"
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
