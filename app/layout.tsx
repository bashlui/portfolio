import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geist = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://ntonio.vercel.app"),
  title: "Antonio Bolaina — Software engineer",
  description:
    "Antonio Bolaina is a software engineer in Monterrey who builds with AI: coding agents in the workflow, on-device models in the product.",
  openGraph: {
    title: "Antonio Bolaina — Software engineer",
    description:
      "I build software with AI, and AI into software.",
    url: "https://ntonio.vercel.app",
    siteName: "Antonio Bolaina",
    type: "website",
  },
  twitter: {
    card: "summary",
    title: "Antonio Bolaina — Software engineer",
    description:
      "I build software with AI, and AI into software.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${geist.variable} ${geistMono.variable} antialiased`}>
        {children}
      </body>
    </html>
  );
}
