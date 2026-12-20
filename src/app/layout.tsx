import type { Metadata } from "next";
import "@fontsource-variable/newsreader";
import "@fontsource-variable/plus-jakarta-sans";
import "@fontsource-variable/jetbrains-mono";
import "./globals.css";

export const metadata: Metadata = {
  title: "Project Retire — Financial Education & Retirement Readiness",
  description:
    "A calm, practical retirement readiness and financial education platform helping employees plan their future with clarity.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-background text-foreground selection:bg-primary/15 selection:text-foreground">
        {children}
      </body>
    </html>
  );
}
