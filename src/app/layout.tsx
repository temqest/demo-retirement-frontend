import type { Metadata } from "next";
import "@fontsource-variable/newsreader";
import "@fontsource-variable/plus-jakarta-sans";
import "@fontsource-variable/jetbrains-mono";
import "./globals.css";

export const metadata: Metadata = {
  title: "Project Retire — Employee Financial Readiness & Cloud Security Prototype",
  description:
    "Technology-enabled financial education and retirement readiness prototype for Emperor City Unit – Oakwood NBO, demonstrating 3-tier AWS architecture, RBAC, and AES-256-GCM privacy controls with synthetic data.",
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
