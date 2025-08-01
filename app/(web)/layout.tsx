import "tailwindcss";
import "tw-animate-css";

import "../globals.css";

import type { Metadata } from "next";
import { Inter, Playfair_Display, Raleway, Roboto } from "next/font/google";
import React from "react";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

const roboto = Roboto({
  weight: ["400", "700"],
  subsets: ["latin"],
  variable: "--font-roboto",
});

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
});

const raleway = Raleway({
  weight: ["400", "500", "600", "700"],
  subsets: ["latin"],
  variable: "--font-raleway",
});

export const metadata: Metadata = {
  title: "Fleur Jolie",
  description: "Fleur Jolie Coaching",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${playfair.variable} ${roboto.variable} ${raleway.variable}`}
    >
      <body>{children}</body>
    </html>
  );
}
