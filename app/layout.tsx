import type { Metadata } from "next";
import type { ReactNode } from "react";
import "./globals.css";
import { Navbar } from "@/components/Navbar";

export const metadata: Metadata = {
  title: "Bags Creator Copilot",
  description: "AI launch assistant for non-Web3 creators building Bags-ready tokenized projects."
};

export default function RootLayout({
  children
}: Readonly<{
  children: ReactNode;
}>) {
  return (
    <html lang="en" translate="no" className="notranslate" suppressHydrationWarning>
      <body className="min-h-screen antialiased" translate="no">
        <Navbar />
        <main>{children}</main>
      </body>
    </html>
  );
}
