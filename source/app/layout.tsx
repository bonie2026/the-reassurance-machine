import type { Metadata } from "next";

import { abcRepro, abcReproMono } from "./fonts/fonts";
import "./globals.css";



export const metadata: Metadata = {
  title: "Nova · Simli Partner",
  description: "create-simli-app (Gemini): a Gemini Live API voice agent with a Simli avatar",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${abcReproMono.variable} ${abcRepro.variable}`}>
      <body className="">{children}</body>
    </html>
  );
}
