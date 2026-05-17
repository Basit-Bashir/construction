import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title:
    "New Path Construction & Consulting — The Nation's Leading Boutique Design/Build Firm",
  description:
    "New Path Construction is here to assist with all of your General Contracting, Real Estate Advisor, and Construction Management needs.",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className="grain">{children}</body>
    </html>
  );
}
