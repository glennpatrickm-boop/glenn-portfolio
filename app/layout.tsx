import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Glenn Mariano — Full-Stack Web Developer",
  description:
    "Fast, conversion-focused storefronts and web apps — Shopify, Next.js/React, and APIs. Built clean, shipped on time. Available for freelance and part-time work.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="antialiased">
      <body>{children}</body>
    </html>
  );
}
