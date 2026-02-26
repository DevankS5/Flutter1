import type { Metadata } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { SmoothScroll } from "@/components/smooth-scroll";
import { CustomCursor } from "@/components/custom-cursor";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Flutter Byte — Premium Flutter App Development Agency",
  description:
    "We craft AI-powered Flutter apps that help startups and SMEs move faster and grow smarter. Book a free consultation today.",
  keywords: ["Flutter", "mobile app development", "iOS", "Android", "cross-platform", "startup MVP"],
  openGraph: {
    title: "Flutter Byte — Premium Flutter App Development Agency",
    description: "We craft AI-powered Flutter apps that help startups and SMEs move faster and grow smarter.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning className={`${inter.variable} ${jetbrainsMono.variable}`}>
      <body className="antialiased bg-[#FAFBFE] text-slate-900 font-sans">
        <SmoothScroll>
          <CustomCursor />
          <div className="noise-overlay" />
          {children}
        </SmoothScroll>
      </body>
    </html>
  );
}
