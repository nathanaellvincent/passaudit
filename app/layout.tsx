import type { Metadata } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import { AnimatedBackground } from "./components/animated-bg";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "PassAudit — Password Strength & Breach Lab",
  description:
    "Client-side password audit: entropy score, crack-time estimate, and a privacy-preserving k-anonymity breach check. Your password never leaves your browser.",
  authors: [{ name: "Vincent Nathanael" }],
  keywords: [
    "Password Audit",
    "Password Strength",
    "HIBP",
    "Have I Been Pwned",
    "k-anonymity",
    "zxcvbn",
    "Cybersecurity",
    "Vincent Nathanael",
  ],
  openGraph: {
    title: "PassAudit — Password Strength & Breach Lab",
    description:
      "Audit a password without sending it anywhere. Client-side strength score + anonymised breach check.",
    siteName: "PassAudit",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${jetbrainsMono.variable} antialiased`}
    >
      <body className="min-h-screen bg-bg text-ink">
        <AnimatedBackground />
        {children}
      </body>
    </html>
  );
}
