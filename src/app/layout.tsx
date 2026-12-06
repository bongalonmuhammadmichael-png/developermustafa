import type { Metadata } from "next";
import type { ReactNode } from "react";
import Script from "next/script";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    default: "Mustafa | Designer & Web Developer",
    template: "%s | Mustafa",
  },
  description:
    "I'm Mustafa, a designer and web developer creating thoughtful digital experiences through design, technology, and problem-solving.",
};


export default function RootLayout({
  children,
}: {
  children: ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
      suppressHydrationWarning
    >
      <body className="flex min-h-full flex-col bg-background text-foreground">
        <Script id="theme-initialization" strategy="beforeInteractive">
          {`
            try {
              const savedTheme = localStorage.getItem("portfolio-theme");
              const theme = savedTheme === "dark" ? "dark" : "light";
              document.documentElement.dataset.theme = theme;
            } catch {
              document.documentElement.dataset.theme = "light";
            }
          `}
        </Script>

        {children}
      </body>
    </html>
  );
}
